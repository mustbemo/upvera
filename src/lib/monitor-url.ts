import { lookup } from "node:dns/promises";
import http from "node:http";
import https from "node:https";
import { BlockList, isIP, type LookupFunction } from "node:net";

const MAX_REDIRECTS = 5;
const DEFAULT_TIMEOUT_MS = 10_000;

// Keep IPv4 and IPv6 rules in separate BlockLists. Node treats mixed-family
// lists as one set, so an IPv4 check can match unrelated IPv6 subnets.
const blockedIpv4Addresses = new BlockList();
const blockedIpv6Addresses = new BlockList();

[
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.0.2.0", 24],
  ["192.88.99.0", 24],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["198.51.100.0", 24],
  ["203.0.113.0", 24],
  ["224.0.0.0", 4],
  ["240.0.0.0", 4],
].forEach(([address, prefix]) =>
  blockedIpv4Addresses.addSubnet(address as string, prefix as number, "ipv4"),
);

[
  ["::", 128],
  ["::1", 128],
  ["::ffff:0:0", 96],
  ["64:ff9b:1::", 48],
  ["100::", 64],
  ["2001::", 32],
  ["2001:db8::", 32],
  ["2002::", 16],
  ["fc00::", 7],
  ["fe80::", 10],
  ["ff00::", 8],
].forEach(([address, prefix]) =>
  blockedIpv6Addresses.addSubnet(address as string, prefix as number, "ipv6"),
);

type ResolvedAddress = {
  address: string;
  family: 4 | 6;
};

type ValidatedMonitorUrl = {
  url: URL;
  addresses: ResolvedAddress[];
};

export class MonitorUrlError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MonitorUrlError";
  }
}

function normalizeHostname(hostname: string) {
  return hostname.replace(/^\[|\]$/g, "").replace(/\.$/, "").toLowerCase();
}

function isBlockedAddress(address: ResolvedAddress) {
  if (address.family === 4) {
    return blockedIpv4Addresses.check(address.address, "ipv4");
  }

  return blockedIpv6Addresses.check(address.address, "ipv6");
}

async function resolvePublicAddresses(hostname: string): Promise<ResolvedAddress[]> {
  const normalizedHostname = normalizeHostname(hostname);
  const literalFamily = isIP(normalizedHostname);

  const addresses = literalFamily
    ? [{ address: normalizedHostname, family: literalFamily as 4 | 6 }]
    : ((await lookup(normalizedHostname, { all: true, verbatim: true })) as ResolvedAddress[]);

  if (addresses.length === 0) {
    throw new MonitorUrlError("The monitor hostname could not be resolved.");
  }

  if (addresses.some(isBlockedAddress)) {
    throw new MonitorUrlError(
      "Monitor URLs cannot target localhost, private, reserved, or link-local networks.",
    );
  }

  return addresses;
}

export async function validateMonitorUrl(input: string): Promise<ValidatedMonitorUrl> {
  let url: URL;

  try {
    url = new URL(input.trim());
  } catch {
    throw new MonitorUrlError("Enter a valid URL, such as https://example.com.");
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new MonitorUrlError("Only HTTP and HTTPS monitor URLs are supported.");
  }

  if (url.username || url.password) {
    throw new MonitorUrlError("Credentials are not allowed in monitor URLs.");
  }

  const hostname = normalizeHostname(url.hostname);
  if (
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".internal") ||
    hostname.endsWith(".home.arpa")
  ) {
    throw new MonitorUrlError("Local network hostnames cannot be monitored.");
  }

  let addresses: ResolvedAddress[];
  try {
    addresses = await resolvePublicAddresses(hostname);
  } catch (error) {
    if (error instanceof MonitorUrlError) throw error;
    throw new MonitorUrlError("The monitor hostname could not be resolved.");
  }

  return { url, addresses };
}

function requestHeaders(
  target: ValidatedMonitorUrl,
  timeoutMs: number,
): Promise<{ status: number; location?: string }> {
  return new Promise((resolve, reject) => {
    const lookupPinnedAddress: LookupFunction = (_hostname, options, callback) => {
      let lookupOptions = options;
      let lookupCallback = callback;

      if (typeof lookupOptions === "function") {
        lookupCallback = lookupOptions;
        lookupOptions = {};
      }

      const normalizedOptions =
        typeof lookupOptions === "number" ? { family: lookupOptions } : lookupOptions ?? {};
      const requestedFamily = Number(normalizedOptions.family || 0);
      const matchingAddresses = target.addresses.filter(
        (candidate) => !requestedFamily || candidate.family === requestedFamily,
      );
      const addresses = matchingAddresses.length > 0 ? matchingAddresses : target.addresses;

      if (addresses.length === 0) {
        lookupCallback(
          new Error("No resolved addresses available") as NodeJS.ErrnoException,
          "",
        );
        return;
      }

      if (normalizedOptions.all) {
        lookupCallback(null, addresses);
        return;
      }

      const [address] = addresses;
      lookupCallback(null, address.address, address.family);
    };

    const client = target.url.protocol === "https:" ? https : http;
    const request = client.request(
      target.url,
      {
        method: "GET",
        lookup: lookupPinnedAddress,
        headers: {
          Accept: "text/html,application/xhtml+xml,application/json,*/*;q=0.8",
          "User-Agent": "Upvera-Monitor/1.0 (+https://upvera-delta.vercel.app)",
        },
      },
      (response) => {
        const status = response.statusCode ?? 0;
        const location = response.headers.location;

        // Monitoring only needs response headers; do not download unbounded bodies.
        response.on("error", () => undefined);
        response.destroy();
        resolve({ status, location });
      },
    );

    request.setTimeout(timeoutMs, () => {
      request.destroy(new Error("Monitor request timed out."));
    });
    request.once("error", reject);
    request.end();
  });
}

export async function probeMonitorUrl(
  input: string,
  options: { timeoutMs?: number; maxRedirects?: number } = {},
) {
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const maxRedirects = options.maxRedirects ?? MAX_REDIRECTS;
  const deadline = Date.now() + timeoutMs;
  let currentUrl = input;

  for (let redirectCount = 0; redirectCount <= maxRedirects; redirectCount += 1) {
    const target = await validateMonitorUrl(currentUrl);
    const remainingMs = deadline - Date.now();
    if (remainingMs <= 0) throw new Error("Monitor request timed out.");

    const response = await requestHeaders(target, remainingMs);
    const isRedirect =
      response.status >= 300 && response.status < 400 && response.location;

    if (!isRedirect) {
      return { status: response.status, finalUrl: target.url.toString() };
    }

    if (redirectCount === maxRedirects) {
      throw new Error("Monitor URL exceeded the redirect limit.");
    }

    currentUrl = new URL(response.location!, target.url).toString();
  }

  throw new Error("Monitor URL exceeded the redirect limit.");
}
