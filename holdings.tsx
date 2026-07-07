import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { enrichedHoldings, currency, currencyCompact } from "@/lib/mock-data";
import { TrendingUp, TrendingDown, Search } from "lucide-react";

export const Route = createFileRoute("/holdings")({
  head: () => ({ meta: [{ title: "Holdings — FinVerse AI" }] }),
  component: HoldingsPage,
});

const TYPES = ["All", "Stock", "Mutual Fund", "ETF", "REIT", "InvIT", "Gold ETF", "Bond", "FD", "NPS", "PPF", "SGB"] as const;

function HoldingsPage() {
  const [filter, setFilter] = useState<(typeof TYPES)[number]>("All");
  const [q, setQ] = useState("");

  const filtered = useMemo(
    () =>
      enrichedHoldings.filter((h) => {
        if (filter !== "All" && h.type !== filter) return false;
        if (q && !`${h.name} ${h.symbol}`.toLowerCase().includes(q.toLowerCase())) return false;
        return true;
      }).sort((a, b) => b.current - a.current),
    [filter, q]
  );

  const totals = filtered.reduce(
    (acc, h) => {
      acc.invested += h.invested;
      acc.current += h.current;
      return acc;
    },
    { invested: 0, current: 0 }
  );
  const pnl = totals.current - totals.invested;
  const pnlPct = totals.invested ? (pnl / totals.invested) * 100 : 0;

  return (
    <AppShell title="Holdings">
      <div className="space-y-6">
        <div className="glass-strong grid gap-4 p-5 sm:grid-cols-4">
          <Metric label="Positions" value={filtered.length.toString()} />
          <Metric label="Invested" value={currencyCompact(totals.invested)} />
          <Metric label="Current value" value={currencyCompact(totals.current)} />
          <Metric label="P&L" value={`${pnl >= 0 ? "+" : ""}${pnlPct.toFixed(2)}%`} tone={pnl >= 0 ? "success" : "danger"} />
        </div>

        <div className="glass p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm w-full sm:max-w-xs">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search holdings…"
                className="w-full bg-transparent outline-none placeholder:text-muted-foreground"
              />
            </div>
            <div className="flex flex-wrap gap-1.5 overflow-x-auto">
              {TYPES.map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    filter === t
                      ? "bg-primary text-primary-foreground"
                      : "border border-white/10 bg-white/5 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((h) => (
            <div key={h.id} className="glass group p-5 transition hover:-translate-y-0.5 hover:border-primary/40">
              <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/5 text-xl">{h.logo}</div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{h.name}</p>
                  <p className="text-[11px] text-muted-foreground">{h.symbol} • {h.type}</p>
                </div>
                <span className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                  h.risk === "Low" ? "bg-accent/15 text-accent" :
                  h.risk === "Medium" ? "bg-warning/15 text-warning" :
                  "bg-destructive/15 text-destructive"
                }`}>{h.risk}</span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
                <Cell label="Qty" value={h.qty.toString()} />
                <Cell label="Avg" value={currency(h.avgPrice)} />
                <Cell label="LTP" value={currency(h.currentPrice)} />
              </div>
              <div className="mt-4 flex items-end justify-between border-t border-white/5 pt-4">
                <div>
                  <p className="text-[11px] text-muted-foreground">Current value</p>
                  <p className="font-display text-lg font-bold">{currencyCompact(h.current)}</p>
                </div>
                <div className={`flex items-center gap-1 text-sm font-semibold ${h.pnl >= 0 ? "text-accent" : "text-destructive"}`}>
                  {h.pnl >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                  {h.pnl >= 0 ? "+" : ""}{h.pnlPct.toFixed(1)}%
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
                <span>{h.broker}</span>
                <span>{h.sector}</span>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="glass col-span-full grid place-items-center p-12 text-sm text-muted-foreground">
              No holdings match your filter.
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}

function Metric({ label, value, tone }: { label: string; value: string; tone?: "success" | "danger" }) {
  const t = tone === "success" ? "text-accent" : tone === "danger" ? "text-destructive" : "text-foreground";
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={`mt-1 font-display text-xl font-bold ${t}`}>{value}</p>
    </div>
  );
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/5 bg-white/[0.03] p-2">
      <p className="text-[10px] text-muted-foreground">{label}</p>
      <p className="mt-0.5 font-medium">{value}</p>
    </div>
  );
}
