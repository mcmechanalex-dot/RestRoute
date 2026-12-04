import { BadgePercent, Eye, MousePointerClick, Percent, ShieldCheck, Ticket, Wallet } from "lucide-react";

const KPIS = [
  { label: "Ad spend", value: "$1,240", change: "↑ 12% vs last month", icon: Wallet },
  { label: "Impressions", value: "18,420", change: "↑ 15% vs last month", icon: Eye },
  { label: "Clicks", value: "642", change: "↑ 18% vs last month", icon: MousePointerClick },
  { label: "Discount claims", value: "187", change: "↑ 14% vs last month", icon: Ticket },
  { label: "Est. revenue generated", value: "$4,860", change: "↑ 22% vs last month", icon: BadgePercent },
  { label: "ROI", value: "292%", change: "↑ 21% vs last month", icon: Percent },
];

const ROWS = [
  ["Spring into Savings", "I-95", "$420", "218", "63", "$1,642", "3.91×"],
  ["Travel More, Pay Less", "I-5", "$380", "196", "58", "$1,512", "3.98×"],
  ["Weekend Getaway Deal", "I-10", "$240", "128", "37", "$946", "3.94×"],
  ["Fuel Your Adventure", "I-75", "$200", "100", "29", "$760", "3.80×"],
];

export function Dashboard({ onLock, claims = [] }: { onLock?: () => void; claims?: { id: string; name: string; offer: string; at: string }[] }) {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-paper">
      <div className="mx-auto grid max-w-6xl gap-4 p-4 lg:grid-cols-[220px_1fr]">
        <aside className="rounded-card border border-line bg-card p-3">
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-muted">Business</p>
          {["Overview", "Campaigns", "Discount claims", "Revenue & ROAS", "Tracking"].map((item, index) => (
            <p
              key={item}
              className={`rounded-xl px-3 py-2 text-sm font-medium ${index === 0 ? "bg-mint text-teal-deep" : "text-ink"}`}
            >
              {item}
            </p>
          ))}
          <div className="mt-6 rounded-xl bg-mint p-3 text-xs text-teal-deep">
            <ShieldCheck className="mb-1 size-4" />
            For business use only. Traveler routes stay on their own devices.
          </div>
        </aside>
        <section>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">Business Revenue Dashboard</h2>
              <p className="mt-1 text-sm text-muted">Only on this browser. Travelers and advertisers do not see these totals.</p>
            </div>
            {onLock ? (
              <button type="button" onClick={onLock} className="rounded-xl border border-line px-3 py-2 text-sm font-semibold">
                Hide this tab
              </button>
            ) : null}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {KPIS.map((kpi) => {
              const isClaims = kpi.label === "Discount claims";
              return (
              <article key={kpi.label} className="rounded-card border border-line bg-card p-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-mint text-teal-deep">
                    <kpi.icon className="size-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-muted">{kpi.label}</p>
                    <p className="text-2xl font-extrabold tracking-tight">{isClaims ? String(claims.length) : kpi.value}</p>
                  </div>
                </div>
                <p className={`mt-2 text-xs font-medium ${isClaims ? "text-muted" : "text-good"}`}>
                  {isClaims ? "Use offer taps on this phone" : kpi.change}
                </p>
              </article>
              );
            })}
          </div>
          <div className="mt-4 overflow-x-auto rounded-card border border-line bg-card">
            <div className="px-4 pt-4">
              <h3 className="font-bold">Performance by campaign</h3>
              <p className="text-sm text-muted">Illustrative numbers, not live billing.</p>
            </div>
            <table className="mt-2 w-full min-w-[640px] text-left text-sm">
              <thead className="text-xs uppercase text-muted">
                <tr>
                  {["Campaign", "Highway", "Spend", "Clicks", "Claims", "Revenue", "ROAS"].map((head) => (
                    <th key={head} className="px-4 py-2 font-semibold">
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row[0]} className="border-t border-line">
                    {row.map((cell, index) => (
                      <td key={cell} className="px-4 py-3">
                        {index === 6 ? (
                          <span className="rounded-full bg-mint px-2 py-1 text-xs font-bold text-good">{cell}</span>
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded-card border border-line bg-card p-4">
            <h3 className="font-bold">Offers used</h3>
            <p className="text-sm text-muted">Real taps from this phone. Travelers do not see this list.</p>
            {claims.length === 0 ? (
              <p className="mt-3 text-sm text-muted">No offers used yet.</p>
            ) : (
              <ul className="mt-3 divide-y divide-line text-sm">
                {claims.map((claim) => (
                  <li key={`${claim.id}-${claim.at}`} className="flex items-center justify-between gap-3 py-2">
                    <span>
                      <span className="font-semibold">{claim.name}</span>
                      <span className="text-muted"> · {claim.offer}</span>
                    </span>
                    <span className="shrink-0 text-xs text-muted">
                      {new Date(claim.at).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
