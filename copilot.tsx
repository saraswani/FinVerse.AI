import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Bot, Send, Sparkles, User, Mic } from "lucide-react";

export const Route = createFileRoute("/copilot")({
  head: () => ({ meta: [{ title: "AI Copilot — FinVerse AI" }] }),
  component: CopilotPage,
});

type Msg = { role: "user" | "ai"; text: string };

const SUGGESTIONS = [
  "Where is my money?",
  "Why is my portfolio down today?",
  "How much dividend will I receive this quarter?",
  "Should I add bonds?",
  "Explain REITs to me",
  "Best tax-saving options for me?",
];

const CANNED: Record<string, string> = {
  "where is my money":
    "Your ₹26.1L is spread across: Stocks 42% (mainly TCS, INFY, HDFCB), Mutual Funds & ETFs 31% (Parag Parikh, Mirae, Nifty BeES), REITs & InvITs 8%, Gold & SGB 6%, and Debt/FD/NPS/PPF 13%. Your largest single holding is Reliance at 4.4%.",
  "why is my portfolio down today":
    "You're actually slightly up today (+0.36%). TCS pulled you down (-0.42%) after Q3 guidance, but Tata Motors (+2.14%) and ICICI Bank (+1.72%) more than compensated. Nifty 50 is +0.28% for comparison.",
  "how much dividend will i receive this quarter":
    "Based on announced record dates, you should receive ~₹14,800 over the next 90 days: Reliance (₹1,400), HDFC Bank (₹6,825), TCS (₹4,500), HUL (₹1,530), Embassy REIT (₹560).",
  "should i add bonds":
    "Yes — your debt allocation is 13%, below the 20-25% suggested for your risk profile. Consider Bharat Bond ETF April 2033 (7.5% YTM) for tax-efficient long-duration exposure. Even a ₹2L addition would improve your risk-adjusted returns.",
  "explain reits":
    "REITs (Real Estate Investment Trusts) let you own income-generating commercial real estate without buying property. In India, Embassy, Mindspace and Brookfield are listed. They must distribute 90% of income as dividends, and yields are typically 6-7%. You already hold Embassy and Mindspace — a solid start.",
  "best tax-saving options for me":
    "You have ₹1,20,000 of unused 80C limit. Options: 1) Increase your ELSS SIP (Axis Long Term) by ₹10,000/month, 2) Top up PPF by ₹50,000 before March 31, 3) Contribute ₹50,000 to NPS for extra 80CCD(1B) benefit. Combined, this could save you ~₹56,160 in taxes.",
};

function reply(q: string): string {
  const key = q.toLowerCase().trim().replace(/[?.!]+$/, "");
  return (
    CANNED[key] ??
    "Great question. Based on your current portfolio structure and Indian market context, I'd suggest reviewing your allocation with the AI Doctor first — it will highlight the most impactful moves for your goals. Want me to open it?"
  );
}

function CopilotPage() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "ai",
      text: "Hi Arjun 👋 I'm your FinVerse AI Copilot. Ask me anything about your portfolio, taxes, markets, or specific investments.",
    },
  ]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, streaming]);

  const send = (text: string) => {
    if (!text.trim() || streaming) return;
    const answer = reply(text);
    setMessages((m) => [...m, { role: "user", text }, { role: "ai", text: "" }]);
    setInput("");
    setStreaming(true);
    let i = 0;
    const iv = setInterval(() => {
      i += 3;
      setMessages((m) => {
        const copy = [...m];
        copy[copy.length - 1] = { role: "ai", text: answer.slice(0, i) };
        return copy;
      });
      if (i >= answer.length) {
        clearInterval(iv);
        setStreaming(false);
      }
    }, 22);
  };

  return (
    <AppShell title="AI Copilot">
      <div className="mx-auto flex h-[calc(100dvh-8rem)] max-w-4xl flex-col">
        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto pb-6">
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
                m.role === "user" ? "bg-white/10" : "bg-gradient-to-br from-primary to-accent"
              }`}>
                {m.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </div>
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                m.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "glass"
              }`}>
                {m.text || <span className="inline-flex gap-1"><Dot /><Dot /><Dot /></span>}
              </div>
            </div>
          ))}
        </div>

        {messages.length <= 1 && (
          <div className="mb-4 grid gap-2 sm:grid-cols-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="glass flex items-center gap-2 p-3 text-left text-xs transition hover:border-primary/40"
              >
                <Sparkles className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>{s}</span>
              </button>
            ))}
          </div>
        )}

        <form
          onSubmit={(e) => { e.preventDefault(); send(input); }}
          className="glass-strong flex items-center gap-2 p-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your portfolio anything…"
            className="flex-1 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground"
          />
          <button type="button" className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-muted-foreground hover:text-foreground">
            <Mic className="h-4 w-4" />
          </button>
          <button
            type="submit"
            disabled={!input.trim() || streaming}
            className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </AppShell>
  );
}

function Dot() {
  return <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground" />;
}
