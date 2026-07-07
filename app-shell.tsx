import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  LayoutDashboard,
  Briefcase,
  Stethoscope,
  MessageSquare,
  Radar,
  Sparkles,
  Bell,
  Search,
} from "lucide-react";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/holdings", label: "Holdings", icon: Briefcase },
  { to: "/doctor", label: "AI Doctor", icon: Stethoscope },
  { to: "/copilot", label: "AI Copilot", icon: MessageSquare },
  { to: "/risk", label: "Risk Radar", icon: Radar },
] as const;

export function AppShell({ children, title }: { children: ReactNode; title: string }) {
  return (
    <div className="min-h-dvh bg-grid">
      <div className="flex min-h-dvh">
        {/* Sidebar */}
        <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-white/5 bg-black/20 backdrop-blur-xl">
          <Link to="/" className="flex items-center gap-2 px-6 py-6">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="font-display text-lg font-semibold tracking-tight">FinVerse<span className="text-primary">.AI</span></span>
          </Link>
          <nav className="flex flex-1 flex-col gap-1 px-3 py-2">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-all hover:bg-white/5 hover:text-foreground data-[status=active]:bg-gradient-to-r data-[status=active]:from-primary/20 data-[status=active]:to-transparent data-[status=active]:text-foreground"
                activeOptions={{ exact: false }}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="m-4 rounded-2xl border border-white/10 bg-gradient-to-br from-primary/20 to-accent/10 p-4">
            <p className="text-xs font-medium text-foreground">Portfolio Health</p>
            <p className="mt-1 text-2xl font-bold text-gradient">A+</p>
            <p className="mt-1 text-[11px] text-muted-foreground">Score 87 / 100</p>
          </div>
        </aside>

        {/* Main */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-white/5 bg-background/60 px-4 py-3 backdrop-blur-xl sm:px-8">
            <h1 className="min-w-0 flex-1 truncate font-display text-lg font-semibold sm:text-xl">{title}</h1>
            <div className="hidden md:flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-muted-foreground w-72">
              <Search className="h-4 w-4" />
              <span className="text-xs">Search stocks, funds, insights…</span>
              <span className="ml-auto rounded-md border border-white/10 px-1.5 py-0.5 text-[10px]">⌘K</span>
            </div>
            <button className="relative grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/5 text-muted-foreground hover:text-foreground">
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
            </button>
            <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-xs font-semibold">AR</div>
          </header>
          <main className="flex-1 px-4 py-6 sm:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
