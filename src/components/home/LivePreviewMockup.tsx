"use client";

const monitors = [
  { name: "Web application", url: "app.upvera.dev/health", uptime: "99.99%", latency: "86 ms", bars: [62, 48, 55, 41, 68, 52, 47, 58, 44, 50] },
  { name: "Public API", url: "api.upvera.dev/v1/status", uptime: "99.96%", latency: "112 ms", bars: [48, 54, 44, 64, 70, 58, 51, 66, 55, 62] },
  { name: "Authentication", url: "auth.upvera.dev/ping", uptime: "100%", latency: "73 ms", bars: [35, 40, 32, 45, 39, 37, 42, 34, 38, 36] },
];

export default function LivePreviewMockup() {
  return (
    <section id="live-preview" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 grid gap-6 lg:grid-cols-[.75fr_1.25fr] lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#163300]">The signal desk</p>
            <h2 className="mt-4 max-w-xl font-heading text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#163300] sm:text-5xl">
              The whole incident, in one view.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-[#56705D] lg:justify-self-end">
            See current health, response-time movement, and service history without jumping between tools. Every monitor stays readable when the pressure is on.
          </p>
        </div>

        <div className="overflow-hidden rounded-[1.75rem] border border-[#163300]/10 bg-[#163300] shadow-[0_28px_75px_rgba(22,51,0,.2)]">
          <div className="flex flex-col gap-4 border-b border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#163300] font-heading text-sm font-bold text-white">U</div>
              <div>
                <p className="text-sm font-semibold text-white">Upvera workspace</p>
                <p className="font-mono text-[10px] text-[#B8CFAF]">LIVE · UPDATED JUST NOW</p>
              </div>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#9FE870]/10 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#9FE870]">
              <span className="h-2 w-2 rounded-full bg-[#9FE870]" /> All systems operational
            </div>
          </div>

          <div className="grid gap-px bg-white/10 sm:grid-cols-3">
            {[
              ["Monitors online", "03 / 03", "No active outages"],
              ["Average latency", "90 ms", "12% faster this hour"],
              ["Last 30 days", "99.98%", "Availability"],
            ].map(([label, value, detail]) => (
              <div key={label} className="bg-[#163300] px-6 py-7">
                <p className="text-xs text-[#B8CFAF]">{label}</p>
                <p className="mt-2 font-mono text-2xl font-semibold text-white">{value}</p>
                <p className="mt-1 text-[11px] text-[#9FE870]">{detail}</p>
              </div>
            ))}
          </div>

          <div className="p-4 sm:p-7">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#254D0E]">
              <div className="hidden grid-cols-[1.4fr_.6fr_.7fr_.7fr] border-b border-white/10 px-5 py-3 font-mono text-[10px] uppercase tracking-[.12em] text-[#B8CFAF] sm:grid">
                <span>Service</span><span>Status</span><span>24h signal</span><span className="text-right">Response</span>
              </div>
              <div className="divide-y divide-white/10">
                {monitors.map((monitor) => (
                  <div key={monitor.name} className="grid gap-4 px-5 py-5 sm:grid-cols-[1.4fr_.6fr_.7fr_.7fr] sm:items-center">
                    <div>
                      <p className="text-sm font-semibold text-white">{monitor.name}</p>
                      <p className="mt-1 truncate font-mono text-[10px] text-[#B8CFAF]">{monitor.url}</p>
                    </div>
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#9FE870]/10 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase text-[#9FE870]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#9FE870]" /> Online
                    </span>
                    <div className="flex h-8 items-end gap-1" aria-label={`${monitor.name} latency history`}>
                      {monitor.bars.map((height, index) => (
                        <span key={index} className="w-1.5 rounded-full bg-[#49A010]" style={{ height: `${height}%` }} />
                      ))}
                    </div>
                    <div className="flex items-baseline justify-between gap-3 sm:block sm:text-right">
                      <span className="font-mono text-xs text-[#B8CFAF] sm:hidden">{monitor.uptime} uptime</span>
                      <span className="font-mono text-sm font-semibold text-white">{monitor.latency}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
