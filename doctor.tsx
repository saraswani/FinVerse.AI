import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { sectorAllocation, portfolioSummary } from "@/lib/mock-data";
import { Sparkles, AlertTriangle, TrendingUp, ShieldCheck, Target, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/doctor")({
  head: () => ({ meta: [{ title: "AI Portfolio Doctor — FinVerse AI" }] }),
  component: DoctorPage,
});

function DoctorPage() {
  const healthScore = 87;
  const grade = "A+";
  const topSector = sectorAllocation[0];

  const insights = [
    { icon: AlertTriangle, tone: "warning", title: "IT sector concentration is high", body: `${topSector.name} makes up ${topSector.pct.toFixed(0)}% of your portfolio. A 15% reduction can lower expected volatility by ~18%.` },
    { icon: TrendingUp, tone: "success", title: "Strong long-term compounding", body: "Your equity mutual funds are delivering an XIRR of 17.2% — well above your benchmark of 12%." },
    { icon: ShieldCheck, tone: "primary", title: "Add Healthcare exposure", body: "You have 0% Pharma/Healthcare allocation. Consider adding an ETF (e.g. Healthy Bees) at 5-8%." },
    { icon: Target, tone: "accent", title: "REIT allocation looks healthy", body: "REIT + InvIT together = 8.4% — a good hedge against equity drawdowns." },
  ];

  const grades = [
    { k: "Diversification", v: 72 },
    { k: "Risk-adjusted returns", v: 84 },
    { k: "Liquidity", v: 91 },
    { k: "Cost efficiency", v: 78 },
    { k: "Tax efficiency", v: 66 },
  ];

  const recommendations = [
    "Trim TCS + INFY combined position by ₹2,10,000 (15%).",
    "Add Nippon India Healthy Bees ETF: SIP ₹5,000/month.",
    "Move ₹1,00,000 from savings to Bharat Bond ETF April 2033.",
    "Rebalance quarterly — next check-in in 47 days.",
  ];

  return (
    <AppShell title="AI Portfolio Doctor">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        {/* Score */}
        <div className="glass-strong flex flex-col items-center p-8 text-center">
          <p className="text-xs uppercase tracking-widest text-primary">Portfolio Health</p>
          <div className="relative mt-6">
            <svg viewBox="0 0 200 200" className="h-56 w-56 -rotate-90">
              <circle cx="100" cy="100" r="82" strokeWidth="14" stroke="rgba(255,255,255,0.06)" fill="none" />
              <circle
                cx="100" cy="100" r="82" strokeWidth="14" strokeLinecap="round"
                stroke="url(#healthGradient)" fill="none"
                strokeDasharray={2 * Math.PI * 82}
                strokeDashoffset={2 * Math.PI * 82 * (1 - healthScore / 100)}
              />
              <defs>
                <linearGradient id="healthGradient" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.62 0.19 258)" />
                  <stop offset="100%" stopColor="oklch(0.72 0.17 155)" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <div>
                <p className="font-display text-6xl font-bold text-gradient">{grade}</p>
                <p className="mt-1 text-xs text-muted-foreground">Score {healthScore}/100</p>
              </div>
            </div>
          </div>
          <p className="mt-6 max-w-xs text-sm text-muted-foreground">
            Your portfolio is <span className="text-accent font-medium">healthy and growing</span>, but has minor concentration risks.
          </p>

          <div className="mt-6 w-full space-y-3">
            {grades.map((g) => (
              <div key={g.k}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{g.k}</span>
                  <span className="font-semibold">{g.v}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                  <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${g.v}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Insights + Recs */}
        <div className="space-y-4">
          <div className="glass p-5">
            <div className="mb-4 flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold">AI diagnostic</h3>
                <p className="text-xs text-muted-foreground">Live analysis of your ₹{(portfolioSummary.totalCurrent / 100000).toFixed(1)}L portfolio</p>
              </div>
            </div>
            <div className="space-y-3">
              {insights.map((i) => (
                <div key={i.title} className="flex gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition hover:border-white/15">
                  <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${
                    i.tone === "warning" ? "bg-warning/15 text-warning" :
                    i.tone === "success" ? "bg-accent/15 text-accent" :
                    i.tone === "accent" ? "bg-accent/15 text-accent" :
                    "bg-primary/15 text-primary"
                  }`}>
                    <i.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{i.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{i.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <h3 className="text-sm font-semibold">Recommended actions</h3>
            <p className="text-xs text-muted-foreground">Applying these could lift your score to <span className="text-accent">94</span>.</p>
            <ul className="mt-4 space-y-2">
              {recommendations.map((r, i) => (
                <li key={i} className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm transition hover:border-primary/30">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary/20 text-[11px] font-semibold text-primary">{i + 1}</span>
                  <span className="flex-1">{r}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
