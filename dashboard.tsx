import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import {
  enrichedHoldings,
  portfolioSummary,
  portfolioGrowth,
  sectorAllocation,
  brokerDistribution,
  monthlyCashflow,
  currencyCompact,
  currency,
} from "@/lib/mock-data";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  PiggyBank,
  Receipt,
  ShieldAlert,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — FinVerse AI" }] }),
  component: DashboardPage,
});

const CHART_COLORS = [
  "oklch(0.62 0.19 258)",
  "oklch(0.72 0.17 155)",
  "oklch(0.78 0.15 75)",
  "oklch(0.68 0.19 320)",
  "oklch(0.65 0.22 25)",
  "oklch(0.7 0.15 200)",
  "oklch(0.6 0.18 20)",
  "oklch(0.75 0.14 100)",
];

function DashboardPage() {
  const s = portfolioSummary;
  const gainPositive = s.totalPnL >= 0;
  const dayPositive = s.dayChange >= 0;

  const stats = [
    { label: "Total Portfolio", value: currencyCompact(s.totalCurrent), sub: `Invested ${currencyCompact(s.totalInvested)}`, icon: Wallet, tone: "primary" },
    { label: "Today's Gain/Loss", value: `${dayPositive ? "+" : ""}${currencyCompact(s.dayChange)}`, sub: `${s.dayChangePct.toFixed(2)}% today`, icon: dayPositive ? TrendingUp : TrendingDown, tone: dayPositive ? "success" : "danger" },
    { label: "Net Worth", value: currencyCompact(s.netWorth), sub: "Incl. cash & deposits", icon: PiggyBank, tone: "primary" },
    { label: "Total Returns", value: `${gainPositive ? "+" : ""}${s.totalPnLPct.toFixed(1)}%`, sub: `${currencyCompact(s.totalPnL)} lifetime`, icon: TrendingUp, tone: "success" },
    { label: "Dividend YTD", value: currencyCompact(s.dividendYTD), sub: "12 payouts received", icon: ArrowUpRight, tone: "accent" },
    { label: "Tax Estimate", value: currencyCompact(s.taxEstimate), sub: "FY 24-25 (est.)", icon: Receipt, tone: "warning" },
    { label: "Risk Score", value: `${s.riskScore}/100`, sub: "Moderate", icon: ShieldAlert, tone: "warning" },
    { label: "AI Health Grade", value: "A+", sub: "87 / 100", icon: Sparkles, tone: "accent" },
  ];

  return (
    <AppShell title="Dashboard">
      <div className="space-y-6">
        {/* AI banner */}
        <div className="glass-strong flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent animate-pulse-glow">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">AI weekly insight</p>
              <p className="text-xs text-muted-foreground">Your portfolio outperformed Nifty 50 by <span className="text-accent">4.3%</span> this month. IT exposure remains elevated at 61%.</p>
            </div>
          </div>
          <Link to="/doctor" className="inline-flex items-center gap-2 self-start rounded-xl bg-gradient-to-r from-primary to-accent px-4 py-2 text-xs font-semibold sm:self-auto">
            Open AI Doctor <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Stat grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((st) => (
            <div key={st.label} className="glass group p-5 transition hover:-translate-y-0.5 hover:border-primary/30">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">{st.label}</p>
                <st.icon className={`h-4 w-4 ${toneClass(st.tone)}`} />
              </div>
              <p className="mt-3 font-display text-2xl font-bold">{st.value}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">{st.sub}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="glass p-5 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold">Portfolio growth</h3>
                <p className="text-xs text-muted-foreground">vs Nifty 50 — last 12 months</p>
              </div>
              <div className="flex gap-2 text-xs">
                <Legend2 color="oklch(0.62 0.19 258)" label="Portfolio" />
                <Legend2 color="oklch(0.72 0.17 155)" label="Nifty 50" />
              </div>
            </div>
            <div className="mt-4 h-72">
              <ResponsiveContainer>
                <AreaChart data={portfolioGrowth}>
                  <defs>
                    <linearGradient id="pfGrad" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.62 0.19 258)" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="oklch(0.62 0.19 258)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="niGrad" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.72 0.17 155)" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="oklch(0.72 0.17 155)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(255,255,255,.04)" vertical={false} />
                  <XAxis dataKey="month" stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v / 100000).toFixed(1)}L`} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => currency(v)} />
                  <Area type="monotone" dataKey="nifty" stroke="oklch(0.72 0.17 155)" strokeWidth={2} fill="url(#niGrad)" />
                  <Area type="monotone" dataKey="value" stroke="oklch(0.62 0.19 258)" strokeWidth={2.5} fill="url(#pfGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass p-5">
            <h3 className="text-sm font-semibold">Sector allocation</h3>
            <p className="text-xs text-muted-foreground">Where your money lives</p>
            <div className="mt-2 h-56">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={sectorAllocation}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {sectorAllocation.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => currency(v)} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 text-[11px]">
              {sectorAllocation.slice(0, 6).map((s, i) => (
                <div key={s.name} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ background: CHART_COLORS[i % CHART_COLORS.length] }} />
                  <span className="truncate text-muted-foreground">{s.name}</span>
                  <span className="ml-auto font-medium">{s.pct.toFixed(0)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="glass p-5">
            <h3 className="text-sm font-semibold">Broker distribution</h3>
            <p className="text-xs text-muted-foreground">Assets across your connected brokers</p>
            <div className="mt-4 h-56">
              <ResponsiveContainer>
                <BarChart data={brokerDistribution} layout="vertical" margin={{ left: 20 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} width={100} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => currency(v)} />
                  <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                    {brokerDistribution.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass p-5 lg:col-span-2">
            <h3 className="text-sm font-semibold">Monthly cashflow</h3>
            <p className="text-xs text-muted-foreground">Dividends received vs SIP outflow</p>
            <div className="mt-4 h-56">
              <ResponsiveContainer>
                <BarChart data={monthlyCashflow}>
                  <CartesianGrid stroke="rgba(255,255,255,.04)" vertical={false} />
                  <XAxis dataKey="month" stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => currency(Math.abs(v))} />
                  <Bar dataKey="dividend" fill="oklch(0.72 0.17 155)" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="sip" fill="oklch(0.62 0.19 258)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Top holdings preview */}
        <div className="glass p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold">Top holdings</h3>
              <p className="text-xs text-muted-foreground">Highest-value positions across your portfolio</p>
            </div>
            <Link to="/holdings" className="text-xs text-primary hover:underline">View all →</Link>
          </div>
          <div className="mt-4 divide-y divide-white/5">
            {enrichedHoldings.slice(0, 6).sort((a, b) => b.current - a.current).map((h) => (
              <div key={h.id} className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-4 py-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/5 text-lg">{h.logo}</div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{h.name}</p>
                  <p className="text-[11px] text-muted-foreground">{h.type} • {h.broker}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{currencyCompact(h.current)}</p>
                  <p className="text-[11px] text-muted-foreground">{h.qty} × {currency(h.currentPrice)}</p>
                </div>
                <div className={`text-right text-xs font-semibold ${h.pnl >= 0 ? "text-accent" : "text-destructive"}`}>
                  {h.pnl >= 0 ? "+" : ""}{h.pnlPct.toFixed(1)}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

const tooltipStyle = {
  background: "rgba(15,18,32,.95)",
  border: "1px solid rgba(255,255,255,.1)",
  borderRadius: 12,
  fontSize: 12,
};

function Legend2({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="h-2 w-2 rounded-full" style={{ background: color }} />
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
}

function toneClass(tone: string) {
  switch (tone) {
    case "success": return "text-accent";
    case "danger": return "text-destructive";
    case "warning": return "text-warning";
    case "accent": return "text-accent";
    default: return "text-primary";
  }
}
