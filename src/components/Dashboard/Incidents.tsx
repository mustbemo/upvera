"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Alert01Icon as AlertTriangle,
  ArrowRight01Icon as ArrowRight,
  CheckmarkCircle02Icon as CheckCircle,
  Clock01Icon as Clock,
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
}

interface Incident {
  id: string;
  status: string;
  description: string | null;
  startedAt: string;
  resolvedAt: string | null;
  monitor: Monitor;
}

const formatDuration = (start: string, end: string | null) => {
  const diffMinutes = Math.max(
    0,
    Math.floor(((end ? new Date(end) : new Date()).getTime() - new Date(start).getTime()) / 60000),
  );
  if (diffMinutes < 60) return `${diffMinutes}m`;
  const hours = Math.floor(diffMinutes / 60);
  if (hours < 24) return `${hours}h ${diffMinutes % 60}m`;
  return `${Math.floor(hours / 24)}d ${hours % 24}h`;
};

export function Incidents() {
  const { status } = useSession();
  const router = useRouter();
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login?callbackUrl=/dashboard/incidents");
  }, [status, router]);

  const fetchIncidents = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    try {
      const response = await fetch("/api/incidents");
      if (!response.ok) {
        if (response.status === 401) {
          router.push("/login");
          return;
        }
        throw new Error("Failed to fetch incidents");
      }
      const payload = await response.json();
      setIncidents(payload.incidents || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load incidents.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [router]);

  useEffect(() => {
    if (status === "authenticated") fetchIncidents();
  }, [status, fetchIncidents]);

  if (status === "loading" || loading) {
    return <div className="flex min-h-[420px] items-center justify-center bg-white"><Loader className="h-6 w-6 animate-spin text-[#163300]" /></div>;
  }

  const ongoing = incidents.filter((incident) => incident.status === "ONGOING");
  const resolved = incidents.filter((incident) => incident.status === "RESOLVED");

  return (
    <main className="min-h-full bg-white text-[#0E0F0C]">
      <div className="wise-dashboard-container w-full pb-20">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-[32px] font-semibold leading-tight tracking-[-0.04em]">Incidents</h1>
            <p className="mt-2 text-[15px] text-[#5D5F5D]">A complete history of downtime and recovery.</p>
          </div>
          <button onClick={() => fetchIncidents(true)} disabled={refreshing} className="inline-flex h-12 w-fit items-center justify-center gap-2 rounded-full bg-[#F2F4F2] px-5 text-[15px] font-semibold text-[#163300] transition hover:bg-[#E7EAE7] disabled:opacity-50">
            <Refresh className={`h-5 w-5 ${refreshing ? "animate-spin" : ""}`} /> Refresh
          </button>
        </header>

        <section className="mt-12 grid overflow-hidden rounded-[28px] bg-[#F2F4F2] sm:grid-cols-3">
          {[
            ["Total incidents", incidents.length, "All recorded events"],
            ["Active now", ongoing.length, ongoing.length ? "Needs attention" : "No active outages"],
            ["Resolved", resolved.length, "Services recovered"],
          ].map(([label, value, detail], index) => (
            <div key={String(label)} className={`p-7 ${index ? "border-t border-[#D8DAD8] sm:border-l sm:border-t-0" : ""}`}>
              <p className="text-[14px] text-[#5D5F5D]">{label}</p>
              <p className={`mt-3 text-[44px] font-semibold leading-none tracking-[-0.05em] ${index === 1 && ongoing.length ? "text-[#B42318]" : "text-[#163300]"}`}>{value}</p>
              <p className="mt-5 text-[14px] text-[#5D5F5D]">{detail}</p>
            </div>
          ))}
        </section>

        {ongoing.length > 0 && (
          <div className="mt-8 flex items-center gap-3 border-y border-[#F2B8B5] bg-[#FFF4F3] px-5 py-4 text-[#8F1D18]">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#D92D20]" />
            <p className="text-sm font-medium">{ongoing.length} active incident{ongoing.length === 1 ? "" : "s"}. Telegram alerts are sent when notifications are connected.</p>
          </div>
        )}

        <section className="mt-14">
          <h2 className="text-[22px] font-semibold tracking-[-0.025em]">Incident history</h2>
          <p className="mt-1 text-[14px] text-[#5D5F5D]">Latest events appear first.</p>

          {incidents.length === 0 ? (
            <div className="mt-6 flex min-h-[300px] flex-col justify-between rounded-[28px] bg-[#9FE870] p-7 text-[#163300] sm:max-w-[520px]">
              <div>
                <CheckCircle className="h-10 w-10" />
                <h3 className="mt-6 max-w-xs text-[28px] font-semibold leading-tight tracking-[-0.04em]">Everything is running smoothly</h3>
                <p className="mt-3 max-w-sm text-[15px] leading-6">No incidents have been recorded. New downtime events will appear here automatically.</p>
              </div>
              <Link href="/dashboard" className="mt-10 inline-flex w-fit items-center gap-2 text-[15px] font-semibold hover:underline">View monitors <ArrowRight className="h-5 w-5" /></Link>
            </div>
          ) : (
            <div className="mt-6 overflow-hidden rounded-[28px] bg-[#F2F4F2]">
              <div className="divide-y divide-[#D8DAD8]">
                {incidents.map((incident) => {
                  const isOngoing = incident.status === "ONGOING";
                  return (
                    <article key={incident.id} className="p-5 transition hover:bg-[#E9ECE9] sm:p-7">
                      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex min-w-0 gap-4">
                          <span className={`mt-1 h-3 w-3 shrink-0 rounded-full ${isOngoing ? "bg-[#D92D20]" : "bg-[#163300]"}`} />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <Link href={`/dashboard/monitor/${incident.monitor.id}`} className="truncate text-base font-semibold hover:underline">{incident.monitor.name}</Link>
                              <a href={incident.monitor.url} target="_blank" rel="noreferrer" aria-label={`Open ${incident.monitor.name}`} className="text-[#5D5F5D] hover:text-[#163300]"><ExternalLink className="h-4 w-4" /></a>
                            </div>
                            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5D5F5D]">{incident.description || "The service did not return a successful response."}</p>
                            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#5D5F5D]">
                              <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{new Date(incident.startedAt).toLocaleString()}</span>
                              <span className="inline-flex items-center gap-1.5"><AlertTriangle className="h-3.5 w-3.5" />{formatDuration(incident.startedAt, incident.resolvedAt)}</span>
                            </div>
                          </div>
                        </div>
                        <span className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold ${isOngoing ? "bg-[#FFE4E1] text-[#8F1D18]" : "bg-white text-[#163300]"}`}>{isOngoing ? "Active" : "Resolved"}</span>
                      </div>
                    </article>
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
