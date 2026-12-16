"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Activity01Icon as Activity,
  CheckmarkCircle02Icon as CheckCircle,
  Clock01Icon as Clock,
  Copy01Icon as Copy,
  LinkSquare01Icon as ExternalLink,
  Loading01Icon as Loader,
  RefreshIcon as Refresh,
} from "hugeicons-react";
import { useSession } from "@/lib/auth/client";

interface Monitor {
  id: number;
  name: string;
  url: string;
  status: string;
  uptimePercent: number;
  responseTime: number;
  lastChecked: string | null;
  interval: number;
}

interface StatusData {
  user: { id: string; name: string | null };
  monitors: Monitor[];
}

export function DashboardStatus() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [data, setData] = useState<StatusData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login?callbackUrl=/dashboard/status");
  }, [status, router]);

  const fetchStatus = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    try {
      const response = await fetch("/api/status");
      if (!response.ok) {
        if (response.status === 401) {
          router.push("/login");
          return;
        }
        throw new Error("Failed to fetch status data");
      }
      setData(await response.json());
    } catch {
      toast.error("Failed to load status data.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [router]);

  useEffect(() => {
    if (status === "authenticated") fetchStatus();
  }, [status, fetchStatus]);

  const publicUrl = typeof window !== "undefined" && session?.user?.id
    ? `${window.location.origin}/status/${session.user.id}`
    : "";

  const copyLink = async () => {
    if (!publicUrl) return;
    await navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    toast.success("Public status link copied.");
    setTimeout(() => setCopied(false), 2000);
  };

  if (status === "loading" || loading) {
    return <div className="flex min-h-[420px] items-center justify-center bg-white"><Loader className="h-6 w-6 animate-spin text-[#222222]" /></div>;
  }

  const monitors = data?.monitors ?? [];
  const online = monitors.filter((monitor) => monitor.status === "UP").length;
  const offline = monitors.filter((monitor) => monitor.status === "DOWN").length;
  const statusTitle = monitors.length === 0 ? "Ready to publish" : offline ? "Some services need attention" : "All systems operational";
  const statusDetail = monitors.length === 0 ? "Add a monitor to begin showing live service health." : `${online} of ${monitors.length} services online`;

  return (
    <main className="min-h-full bg-white text-[#0E0F0C]">
      <div className="wise-dashboard-container w-full pb-20">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-[32px] font-semibold leading-tight tracking-[-0.04em]">Status page</h1>
            <p className="mt-2 text-[15px] text-[#5D5F5D]">Share a live view of your services with anyone.</p>
          </div>
          {publicUrl && (
            <a href={publicUrl} target="_blank" rel="noreferrer" className="inline-flex h-12 w-fit items-center justify-center gap-2 rounded-full bg-[#0071E3] px-5 text-[15px] font-semibold text-white transition hover:bg-[#0077ED]">
              Open public page <ExternalLink className="h-5 w-5" />
            </a>
          )}
        </header>

        <section className={`mt-12 rounded-[28px] p-7 sm:p-9 ${offline ? "bg-[#FFE4E1] text-[#8F1D18]" : "bg-[#0071E3] text-white"}`}>
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className={`block h-3 w-3 rounded-full ${offline ? "bg-[#D92D20]" : "bg-white"}`} />
              <h2 className="mt-8 max-w-xl text-[32px] font-semibold leading-tight tracking-[-0.045em] sm:text-[40px]">{statusTitle}</h2>
              <p className="mt-3 text-[15px]">{statusDetail}</p>
            </div>
            <button onClick={() => fetchStatus(true)} disabled={refreshing} className="inline-flex h-11 w-fit items-center gap-2 rounded-full bg-white/90 px-4 text-sm font-semibold text-[#222222] disabled:opacity-50">
              <Refresh className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} /> Refresh
            </button>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-[22px] font-semibold tracking-[-0.025em]">Share your page</h2>
          <p className="mt-1 text-[14px] text-[#5D5F5D]">This link is public and does not require an account.</p>
          <div className="mt-6 flex flex-col gap-3 rounded-[24px] bg-[#f7f7f7] p-4 sm:flex-row sm:items-center sm:p-5">
            <code className="min-w-0 flex-1 truncate rounded-[14px] bg-white px-4 py-3.5 text-sm text-[#222222]">{publicUrl || "Public URL unavailable"}</code>
            <button onClick={copyLink} disabled={!publicUrl} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#222222] px-5 text-sm font-semibold text-white disabled:opacity-40">
              {copied ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied ? "Copied" : "Copy link"}
            </button>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-[22px] font-semibold tracking-[-0.025em]">Live status preview</h2>
          <p className="mt-1 text-[14px] text-[#5D5F5D]">The same service information visitors can see.</p>

          {monitors.length === 0 ? (
            <div className="mt-6 flex min-h-[190px] items-center justify-center rounded-[28px] bg-[#f7f7f7] px-6 text-center">
              <div><Activity className="mx-auto h-8 w-8 text-[#222222]" /><p className="mt-4 font-semibold">No services to show yet</p><p className="mt-2 text-sm text-[#5D5F5D]">Add your first monitor from the dashboard.</p></div>
            </div>
          ) : (
            <div className="mt-6 overflow-hidden rounded-[28px] bg-[#f7f7f7]">
              <div className="divide-y divide-[#D8DAD8]">
                {monitors.map((monitor) => {
                  const isUp = monitor.status === "UP";
                  const isDown = monitor.status === "DOWN";
                  return (
                    <div key={monitor.id} className="flex flex-col gap-4 p-5 transition hover:bg-[#E9ECE9] sm:flex-row sm:items-center sm:justify-between sm:p-7">
                      <div className="flex min-w-0 items-center gap-4">
                        <span className={`h-3 w-3 shrink-0 rounded-full ${isUp ? "bg-[#222222]" : isDown ? "bg-[#D92D20]" : "bg-[#8B8D8B]"}`} />
                        <div className="min-w-0"><div className="flex items-center gap-2"><span className="truncate font-semibold">{monitor.name}</span><a href={monitor.url} target="_blank" rel="noreferrer" className="text-[#5D5F5D] hover:text-[#222222]"><ExternalLink className="h-4 w-4" /></a></div><p className="mt-1 truncate text-sm text-[#5D5F5D]">{monitor.url}</p></div>
                      </div>
                      <div className="flex items-center gap-5 pl-7 text-sm text-[#5D5F5D] sm:pl-0"><span className="inline-flex items-center gap-1.5"><Activity className="h-4 w-4" />{monitor.uptimePercent?.toFixed(2) ?? "100.00"}%</span><span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" />{monitor.responseTime ?? 0}ms</span></div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
