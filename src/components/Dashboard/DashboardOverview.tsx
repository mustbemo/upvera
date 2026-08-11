"use client";

import Link from "next/link";
import {
  ArrowRight01Icon as ArrowRight,
  Clock01Icon as Clock,
  Delete02Icon as Trash,
  Edit02Icon as Edit,
  Globe02Icon as Globe,
  LinkSquare01Icon as ExternalLink,
  Loading01Icon as Loader,
  PlusSignIcon as Plus,
  RefreshIcon as Refresh,
  StopCircleIcon as Pause,
} from "hugeicons-react";

type Monitor = {
  id: number;
  name: string;
  url: string;
  status: string;
  lastChecked: string | null;
  createdAt: string;
  isActive: boolean;
  interval: number;
  responseTime: number;
  uptimePercent: number;
};

type Props = {
  monitors: Monitor[];
  loading: boolean;
  checkingId: number | null;
  deletingId: number | null;
  togglingId: number | null;
  onAdd: () => void;
  onRefresh: () => void;
  onCheck: (id: number) => void;
  onToggle: (monitor: Monitor) => void;
  onEdit: (monitor: Monitor) => void;
  onDelete: (id: number, name: string) => void;
};

export function DashboardOverview({
  monitors,
  loading,
  checkingId,
  deletingId,
  togglingId,
  onAdd,
  onRefresh,
  onCheck,
  onToggle,
  onEdit,
  onDelete,
}: Props) {
  const active = monitors.filter((monitor) => monitor.isActive);
  const up = active.filter((monitor) => monitor.status === "UP").length;
  const down = active.filter((monitor) => monitor.status === "DOWN").length;
  const health = active.length ? Math.round((up / active.length) * 100) : 100;
  const averageLatency = active.length
    ? Math.round(active.reduce((sum, monitor) => sum + (monitor.responseTime || 0), 0) / active.length)
    : 0;

  return (
    <div className="min-h-full bg-white text-[#0E0F0C]">
      <div className="wise-dashboard-container w-full pb-20">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-[32px] font-semibold leading-tight tracking-[-0.04em]">Overview</h1>
            <p className="mt-2 text-[15px] text-[#5D5F5D]">Monitor the services your customers depend on.</p>
          </div>
          <button onClick={onAdd} className="inline-flex h-12 w-fit items-center justify-center gap-2 rounded-full bg-[#9FE870] px-5 text-[15px] font-semibold text-[#163300] transition hover:bg-[#8EE260] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-2">
            <Plus className="h-5 w-5" /> Add monitor
          </button>
        </header>

        {monitors.length === 0 ? (
          <section className="mt-12">
            <h2 className="text-[22px] font-semibold tracking-[-0.025em]">Getting started</h2>
            <button onClick={onAdd} className="group mt-6 flex h-[260px] w-full max-w-[300px] flex-col justify-between rounded-[24px] bg-[#9FE870] p-6 text-left text-[#163300] transition hover:-translate-y-0.5 hover:bg-[#8EE260] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-3">
              <span className="max-w-[190px] text-[24px] font-semibold leading-[1.12] tracking-[-0.035em]">Add your first monitor</span>
              <span className="flex items-end justify-between">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/55"><Globe className="h-10 w-10" /></span>
                <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
              </span>
            </button>

            <div className="mt-12 border-t border-[#E2E4E2] pt-8">
              <p className="text-[15px] text-[#5D5F5D]">Service health</p>
              <div className="mt-2 flex items-end gap-3"><span className="text-[40px] font-semibold leading-none tracking-[-0.05em]">100%</span><span className="pb-1 text-sm text-[#5D5F5D]">Ready to monitor</span></div>
            </div>
          </section>
        ) : (
          <section className="mt-12 grid gap-6 md:grid-cols-2">
            <article className="min-h-[220px] rounded-[28px] bg-[#F2F4F2] p-7">
              <div className="flex items-start justify-between">
                <div><p className="text-[15px] text-[#5D5F5D]">Service health</p><p className="mt-3 text-[48px] font-semibold leading-none tracking-[-0.055em] text-[#163300]">{health}%</p></div>
                <span className={`mt-1 h-3 w-3 rounded-full ${down ? "bg-[#D92D20]" : "bg-[#163300]"}`} />
              </div>
              <p className="mt-16 text-[15px] font-medium">{down ? `${down} service${down === 1 ? "" : "s"} need attention` : "All monitored services are operational"}</p>
            </article>
            <article className="min-h-[220px] rounded-[28px] bg-[#F2F4F2] p-7">
              <p className="text-[15px] text-[#5D5F5D]">Monitoring now</p>
              <div className="mt-3 flex items-baseline gap-3"><p className="text-[48px] font-semibold leading-none tracking-[-0.055em] text-[#163300]">{active.length}</p><span className="text-[15px] text-[#5D5F5D]">active</span></div>
              <div className="mt-16 flex gap-5 text-[15px]"><span><strong className="font-semibold text-[#163300]">{up}</strong> online</span><span><strong className="font-semibold text-[#163300]">{averageLatency}ms</strong> avg response</span></div>
            </article>
          </section>
        )}

        <section className="mt-14">
          <div className="flex items-center justify-between">
            <div><h2 className="text-[22px] font-semibold tracking-[-0.025em]">Your monitors</h2><p className="mt-1 text-[14px] text-[#5D5F5D]">Websites and APIs checked by Upvera.</p></div>
            <button onClick={onRefresh} disabled={loading} aria-label="Refresh monitors" className="flex h-10 w-10 items-center justify-center rounded-full text-[#163300] transition hover:bg-[#F2F4F2] disabled:opacity-50"><Refresh className={`h-5 w-5 ${loading ? "animate-spin" : ""}`} /></button>
          </div>

          <div className="mt-6 overflow-hidden rounded-[28px] bg-[#F2F4F2]">
            {loading && monitors.length === 0 ? (
              <div className="flex min-h-[180px] items-center justify-center"><Loader className="h-6 w-6 animate-spin text-[#163300]" /></div>
            ) : monitors.length === 0 ? (
              <div className="flex min-h-[180px] flex-col items-center justify-center px-6 text-center"><p className="text-base font-semibold">No monitors yet</p><p className="mt-2 max-w-sm text-sm leading-6 text-[#5D5F5D]">Add a website, API, or health endpoint to begin tracking uptime.</p></div>
            ) : (
              <div className="divide-y divide-[#D8DAD8]">
                {monitors.map((monitor) => {
                  const isUp = monitor.isActive && monitor.status === "UP";
                  const isDown = monitor.isActive && monitor.status === "DOWN";
                  return (
                    <div key={monitor.id} className="group flex flex-col gap-4 px-5 py-5 transition hover:bg-[#E9ECE9] sm:flex-row sm:items-center sm:justify-between sm:px-7">
                      <div className="flex min-w-0 items-center gap-4">
                        <span className={`h-3 w-3 shrink-0 rounded-full ${isUp ? "bg-[#163300]" : isDown ? "bg-[#D92D20]" : "bg-[#8B8D8B]"}`} />
                        <div className="min-w-0"><Link href={`/dashboard/monitor/${monitor.id}`} className="truncate text-base font-semibold text-[#0E0F0C] hover:underline">{monitor.name}</Link><a href={monitor.url} target="_blank" rel="noreferrer" className="mt-1 flex max-w-md items-center gap-1 truncate text-sm text-[#5D5F5D] hover:text-[#163300]">{monitor.url}<ExternalLink className="h-3.5 w-3.5 shrink-0" /></a></div>
                      </div>
                      <div className="flex items-center justify-between gap-3 pl-7 sm:justify-end sm:pl-0">
                        <span className="hidden items-center gap-1.5 text-sm text-[#5D5F5D] lg:flex"><Clock className="h-4 w-4" />{monitor.lastChecked ? new Date(monitor.lastChecked).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "Not checked"}</span>
                        <button onClick={() => onCheck(monitor.id)} disabled={checkingId === monitor.id || !monitor.isActive} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white disabled:opacity-40" title="Check now"><Refresh className={`h-4 w-4 ${checkingId === monitor.id ? "animate-spin" : ""}`} /></button>
                        <button onClick={() => onToggle(monitor)} disabled={togglingId === monitor.id} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white disabled:opacity-40" title={monitor.isActive ? "Pause" : "Resume"}>{togglingId === monitor.id ? <Loader className="h-4 w-4 animate-spin" /> : <Pause className="h-4 w-4" />}</button>
                        <button onClick={() => onEdit(monitor)} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white" title="Edit"><Edit className="h-4 w-4" /></button>
                        <button onClick={() => onDelete(monitor.id, monitor.name)} disabled={deletingId === monitor.id} className="flex h-9 w-9 items-center justify-center rounded-full text-[#8B2E28] hover:bg-white disabled:opacity-40" title="Delete">{deletingId === monitor.id ? <Loader className="h-4 w-4 animate-spin" /> : <Trash className="h-4 w-4" />}</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
