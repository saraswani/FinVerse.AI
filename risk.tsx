import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { riskRadar, sectorAllocation, currencyCompact } from "@/lib/mock-data";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { AlertTriangle, ShieldCheck, Activity, Droplet, TrendingUp, Coins } from "lucide-react";

export const Route = createFileRoute("/risk")({
  head: () => ({ meta: [{ title: "Risk Radar — FinVerse AI" }] }),
  component: RiskPage,
});

function RiskPage() {
  const scenarios = [
    { name: "Market crash −20%", impact: -18.2, tone: "danger" },
    { name: "Interest rate +100 bps", impact: -3.4, tone: "warning" },
    { name: "Gold rally +15%", impact: +2.1, tone: "success" },
    { name: "INR depreciates 5%", impact: -1.6, tone: "warning" },
    { name: "IT sector correction −10%", impact: -6.1, tone: "warning" },
  ];

  const drivers = [
    { icon: Activity, label: "Volatility", value: "Moderate", body: "12-month rolling σ = 14.2%. Higher than benchmark 11.4%." },
    { icon: Droplet, label: "Liquidity", value: "High", body: "82% of holdings can be exited within 2 trading days." },
    { icon: TrendingUp, label: "Concentration", value: "Elevated", body: `${sectorAllocation[0].name} = ${sectorAllocation[0].pct.toFixed(0)}%. Consider trimming.` },
    { icon: Coins, label: "Debt cushion", value: "Below target", body: "Only 13% in debt vs recommended 22% for your profile." },
  ];

  return (
    <AppShell title="Risk Radar">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="glass-strong p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-xl font-semibold">Risk profile</h2>
              <p className="text-xs text-muted-foreground">A multi-dimensional view of your portfolio's risk posture</p>
            </div>
            <span className="rounded-full border border-warning/30 bg-warning/10 px-3 py-1 text-xs font-semibold text-warning">
              Moderate 68/100
            </span>
          </div>
          <div className="mt-4 h-[380px]">
            <ResponsiveContainer>
              <RadarChart data={riskRadar} outerRadius="80%">
                <PolarGrid stroke="rgba(255,255,255,.08)" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "rgba(15,18,32,.95)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 12, fontSize: 12 }} />
                <Radar name="You" dataKey="value" stroke="oklch(0.62 0.19 258)" fill="oklch(0.62 0.19 258)" fillOpacity={0.4} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass p-5">
            <h3 className="text-sm font-semibold">Risk drivers</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {drivers.map((d) => (
                <div key={d.label} className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-2 text-primary">
                    <d.icon className="h-4 w-4" />
                    <p className="text-xs font-semibold text-foreground">{d.label}</p>
                  </div>
                  <p className="mt-2 font-display text-lg font-bold">{d.value}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{d.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold">Scenario simulator</h3>
            </div>
            <p className="text-xs text-muted-foreground">Projected portfolio impact under stress events</p>
            <div className="mt-4 space-y-2">
              {scenarios.map((s) => (
                <div key={s.name} className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
                  <div className="flex items-center justify-between text-sm">
                    <span>{s.name}</span>
                    <span className={`font-semibold ${s.impact >= 0 ? "text-accent" : "text-destructive"}`}>
                      {s.impact >= 0 ? "+" : ""}{s.impact.toFixed(1)}% ({currencyCompact(2612480 * s.impact / 100)})
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/5">
                    <div
                      className={`h-full rounded-full ${s.impact >= 0 ? "bg-accent" : "bg-destructive"}`}
                      style={{ width: `${Math.min(100, Math.abs(s.impact) * 4)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass flex items-start gap-3 border-warning/30 bg-warning/5 p-5">
            <AlertTriangle className="h-4 w-4 shrink-0 text-warning" />
            <div className="text-xs">
              <p className="font-semibold text-warning">Concentration alert</p>
              <p className="mt-1 text-muted-foreground">Your top 3 holdings account for over 40% of portfolio value. A single-name shock could impact returns significantly.</p>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
