import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Brain,
  LineChart as LineChartIcon,
  Wallet,
  Zap,
  Lock,
  ChartArea,
  Bot,
  Bell,
  Radar,

} from "lucide-react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { portfolioGrowth } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FinVerse AI — One Dashboard. Every Investment. Powered by AI." },
      {
        name: "description",
        content:
          "India's intelligent unified investment platform. Track stocks, mutual funds, bonds, REITs, InvITs, ETFs and more across every broker in one AI-powered dashboard.",
      },
      { property: "og:title", content: "FinVerse AI — India's Intelligent Investment Super App" },
      { property: "og:description", content: "Unify every investment. Get AI insights. Grow smarter." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="relative overflow-hidden">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/4 h-[500px] w-[500px] rounded-full bg-primary/30 blur-[140px]" />
        <div className="absolute top-40 right-0 h-[400px] w-[400px] rounded-full bg-accent/20 blur-[140px]" />
      </div>

      {/* Nav */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="font-display text-lg font-semibold">
            FinVerse<span className="text-primary">.AI</span>
          </span>
        </div>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground">Features</a>
          <a href="#how" className="hover:text-foreground">How it works</a>
          <a href="#security" className="hover:text-foreground">Security</a>
          <a href="#faq" className="hover:text-foreground">FAQ</a>
        </nav>
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium backdrop-blur hover:bg-white/10"
        >
          Open App <ArrowRight className="h-4 w-4" />
        </Link>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pt-12 pb-24 sm:pt-20">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-accent/20 text-accent">
                <Zap className="h-2.5 w-2.5" />
              </span>
              New — AI Portfolio Doctor is live
            </div>
            <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              One Dashboard.
              <br />
              Every Investment.
              <br />
              <span className="text-gradient">Powered by AI.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Track stocks, mutual funds, bonds, REITs, InvITs, ETFs and more across every Indian broker
              in one intelligent platform.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/dashboard"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-5 py-3 text-sm font-semibold glow-primary transition hover:scale-[1.02]"
              >
                Connect Portfolio
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              <button className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium backdrop-blur hover:bg-white/10">
                Watch Demo
              </button>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/5 pt-6 text-sm">
              <Stat value="₹1,240 Cr+" label="Assets tracked" />
              <Stat value="18k+" label="Investors" />
              <Stat value="7" label="Brokers integrated" />
            </div>
          </div>

          {/* Hero card */}
          <div className="relative">
            <div className="glass-strong animate-float relative overflow-hidden p-6 glow-primary">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Total Portfolio</p>
                  <p className="font-display text-3xl font-bold">₹26,12,480</p>
                </div>
                <span className="rounded-lg bg-accent/15 px-2.5 py-1 text-xs font-semibold text-accent">
                  +18.4% YTD
                </span>
              </div>
              <div className="mt-4 h-40">
                <ResponsiveContainer>
                  <AreaChart data={portfolioGrowth}>
                    <defs>
                      <linearGradient id="heroGrad" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="oklch(0.62 0.19 258)" stopOpacity={0.6} />
                        <stop offset="100%" stopColor="oklch(0.62 0.19 258)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Tooltip
                      contentStyle={{
                        background: "rgba(20,20,35,.9)",
                        border: "1px solid rgba(255,255,255,.1)",
                        borderRadius: 12,
                        fontSize: 12,
                      }}
                      labelStyle={{ color: "#9CA3AF" }}
                    />
                    <Area type="monotone" dataKey="value" stroke="oklch(0.62 0.19 258)" strokeWidth={2.5} fill="url(#heroGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { l: "Stocks", v: "42%", c: "bg-primary" },
                  { l: "MF/ETF", v: "31%", c: "bg-accent" },
                  { l: "Debt", v: "27%", c: "bg-amber" },
                ].map((a) => (
                  <div key={a.l} className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <div className={`mb-1 h-1.5 w-8 rounded-full ${a.c}`} />
                    <p className="text-[11px] text-muted-foreground">{a.l}</p>
                    <p className="text-sm font-semibold">{a.v}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating AI card */}
            <div className="glass absolute -bottom-6 -left-6 max-w-[260px] p-4 animate-float" style={{ animationDelay: "1.5s" }}>
              <div className="flex items-center gap-2">
                <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent">
                  <Bot className="h-4 w-4" />
                </div>
                <p className="text-xs font-semibold">AI Doctor</p>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Your IT exposure is <span className="text-warning font-semibold">61%</span>. Reduce by 15% for better balance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading eyebrow="How it works" title="From scattered accounts to one intelligent view." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            { n: "01", i: Wallet, t: "Connect your brokers", d: "Link Zerodha, Groww, Upstox, Angel One, ICICI Direct and more in seconds." },
            { n: "02", i: Brain, t: "AI analyses everything", d: "We decode allocation, risk, tax exposure and hidden concentration." },
            { n: "03", i: ChartArea, t: "Act on insights", d: "Personalised recommendations, alerts and simulations — right when you need them." },
          ].map((s) => (
            <div key={s.n} className="glass group relative p-6 transition hover:-translate-y-1">
              <span className="font-display text-4xl font-bold text-muted-foreground/40">{s.n}</span>
              <s.i className="mt-4 h-6 w-6 text-primary" />
              <h3 className="mt-3 text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading eyebrow="Features" title="Everything an Indian investor actually needs." />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            { i: Brain, t: "AI Portfolio Doctor", d: "Grade, score and diagnose your portfolio in seconds." },
            { i: Bot, t: "AI Copilot", d: "Chat with your money. Ask anything, get instant answers." },
            { i: Radar, t: "Risk Radar", d: "Visualise volatility, liquidity, diversification and more." },
            { i: LineChartIcon, t: "Live Holdings", d: "Stocks, MFs, REITs, InvITs, Bonds, Gold, NPS & PPF." },
            { i: Bell, t: "Smart Alerts", d: "Get notified on dividends, drawdowns and rebalance moments." },
            { i: ShieldCheck, t: "Bank-grade Security", d: "Read-only access, AES-256 encryption, SOC 2 aligned." },
          ].map((f) => (
            <div key={f.t} className="glass group p-6 transition hover:border-primary/30 hover:bg-white/[0.07]">
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/10">
                <f.i className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">{f.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Security */}
      <section id="security" className="mx-auto max-w-7xl px-6 py-20">
        <div className="glass-strong grid gap-8 p-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-widest text-primary">Security</p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Your data. Your control. Always.</h2>
            <p className="mt-4 text-muted-foreground">
              FinVerse uses read-only broker permissions, end-to-end encryption and continuous monitoring. We never
              store your broker passwords, and no order can ever be placed through us.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { i: Lock, t: "AES-256 encryption" },
              { i: ShieldCheck, t: "Read-only access" },
              { i: Zap, t: "Real-time monitoring" },
              { i: Brain, t: "On-device AI privacy" },
            ].map((s) => (
              <div key={s.t} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                <s.i className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium">{s.t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-6 py-20">
        <SectionHeading eyebrow="FAQ" title="Everything else you're wondering." />
        <div className="mt-10 space-y-3">
          {[
            { q: "Which brokers do you support?", a: "Zerodha, Groww, Upstox, Angel One, ICICI Direct, Kotak Securities and HDFC Sky — with more added monthly." },
            { q: "Is FinVerse free?", a: "The core dashboard is free forever. AI-powered advanced insights are part of our Pro plan." },
            { q: "Do you store my broker password?", a: "Never. We use official read-only APIs and session tokens that you can revoke anytime." },
            { q: "Can I try without connecting?", a: "Yes — open the app in Demo mode and explore realistic Indian portfolios instantly." },
          ].map((f) => (
            <details key={f.q} className="glass group p-5">
              <summary className="cursor-pointer list-none text-sm font-semibold">
                <div className="flex items-center justify-between">
                  {f.q}
                  <span className="text-muted-foreground group-open:rotate-45 transition">+</span>
                </div>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="glass-strong relative overflow-hidden p-12 text-center">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-primary/25 via-transparent to-accent/20" />
          <h2 className="font-display text-3xl font-bold sm:text-5xl">Ready to unify your wealth?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Join thousands of Indian investors who see their entire portfolio — and its future — in one place.
          </p>
          <Link
            to="/dashboard"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-semibold glow-primary"
          >
            Launch FinVerse <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/5 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} FinVerse AI — Built for Indian investors.</p>
          <p>Made with intent. Powered by AI.</p>
        </div>
      </footer>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-2xl font-bold">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs uppercase tracking-widest text-primary">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">{title}</h2>
    </div>
  );
}
