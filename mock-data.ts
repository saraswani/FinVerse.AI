// Realistic Indian investment mock data for FinVerse AI demo.

export type Holding = {
  id: string;
  symbol: string;
  name: string;
  type: "Stock" | "Mutual Fund" | "ETF" | "REIT" | "InvIT" | "Gold ETF" | "Bond" | "FD" | "NPS" | "PPF" | "SGB";
  sector: string;
  broker: string;
  qty: number;
  avgPrice: number;
  currentPrice: number;
  dayChangePct: number;
  logo: string; // emoji fallback
  risk: "Low" | "Medium" | "High";
};

export const holdings: Holding[] = [
  { id: "1", symbol: "RELIANCE", name: "Reliance Industries", type: "Stock", sector: "Energy", broker: "Zerodha", qty: 40, avgPrice: 2180, currentPrice: 2895.4, dayChangePct: 1.24, logo: "🛢️", risk: "Medium" },
  { id: "2", symbol: "TCS", name: "Tata Consultancy Services", type: "Stock", sector: "IT", broker: "Zerodha", qty: 25, avgPrice: 3120, currentPrice: 3820.15, dayChangePct: -0.42, logo: "💼", risk: "Low" },
  { id: "3", symbol: "INFY", name: "Infosys", type: "Stock", sector: "IT", broker: "Groww", qty: 60, avgPrice: 1420, currentPrice: 1785.9, dayChangePct: 0.88, logo: "🧠", risk: "Low" },
  { id: "4", symbol: "HDFCBANK", name: "HDFC Bank", type: "Stock", sector: "Banking", broker: "Upstox", qty: 35, avgPrice: 1520, currentPrice: 1685.3, dayChangePct: 0.32, logo: "🏦", risk: "Low" },
  { id: "5", symbol: "ICICIBANK", name: "ICICI Bank", type: "Stock", sector: "Banking", broker: "ICICI Direct", qty: 55, avgPrice: 890, currentPrice: 1195.6, dayChangePct: 1.72, logo: "🏛️", risk: "Low" },
  { id: "6", symbol: "HINDUNILVR", name: "Hindustan Unilever", type: "Stock", sector: "FMCG", broker: "Zerodha", qty: 18, avgPrice: 2410, currentPrice: 2612.8, dayChangePct: -0.18, logo: "🧴", risk: "Low" },
  { id: "7", symbol: "TATAMOTORS", name: "Tata Motors", type: "Stock", sector: "Auto", broker: "Angel One", qty: 80, avgPrice: 620, currentPrice: 985.5, dayChangePct: 2.14, logo: "🚗", risk: "Medium" },
  { id: "8", symbol: "PARAGPARIKH", name: "Parag Parikh Flexi Cap Fund", type: "Mutual Fund", sector: "Diversified", broker: "Groww", qty: 1250, avgPrice: 62, currentPrice: 78.4, dayChangePct: 0.56, logo: "📈", risk: "Medium" },
  { id: "9", symbol: "MIRAEEMERG", name: "Mirae Asset Emerging Bluechip", type: "Mutual Fund", sector: "Large & Mid Cap", broker: "Groww", qty: 480, avgPrice: 95, currentPrice: 128.7, dayChangePct: 0.42, logo: "🚀", risk: "Medium" },
  { id: "10", symbol: "AXISLONG", name: "Axis Long Term Equity (ELSS)", type: "Mutual Fund", sector: "ELSS", broker: "Zerodha", qty: 620, avgPrice: 58, currentPrice: 82.15, dayChangePct: 0.28, logo: "💰", risk: "Medium" },
  { id: "11", symbol: "NIFTYBEES", name: "Nippon India ETF Nifty 50", type: "ETF", sector: "Index", broker: "Zerodha", qty: 150, avgPrice: 195, currentPrice: 258.9, dayChangePct: 0.62, logo: "📊", risk: "Low" },
  { id: "12", symbol: "GOLDBEES", name: "Nippon India ETF Gold BeES", type: "Gold ETF", sector: "Commodity", broker: "Upstox", qty: 200, avgPrice: 48, currentPrice: 62.4, dayChangePct: 0.15, logo: "🥇", risk: "Low" },
  { id: "13", symbol: "EMBASSY", name: "Embassy Office Parks REIT", type: "REIT", sector: "Real Estate", broker: "Zerodha", qty: 40, avgPrice: 325, currentPrice: 378.2, dayChangePct: -0.24, logo: "🏢", risk: "Medium" },
  { id: "14", symbol: "MINDSPACE", name: "Mindspace REIT", type: "REIT", sector: "Real Estate", broker: "Groww", qty: 30, avgPrice: 305, currentPrice: 342.5, dayChangePct: 0.18, logo: "🏬", risk: "Medium" },
  { id: "15", symbol: "IRB", name: "IRB InvIT Fund", type: "InvIT", sector: "Infrastructure", broker: "Zerodha", qty: 100, avgPrice: 68, currentPrice: 78.3, dayChangePct: 0.05, logo: "🛣️", risk: "Medium" },
  { id: "16", symbol: "SGB2028", name: "Sovereign Gold Bond 2028-VI", type: "SGB", sector: "Commodity", broker: "HDFC Sky", qty: 25, avgPrice: 5100, currentPrice: 6820, dayChangePct: 0.08, logo: "🪙", risk: "Low" },
  { id: "17", symbol: "GSEC10Y", name: "GOI 10-Year G-Sec", type: "Bond", sector: "Sovereign Debt", broker: "Kotak Securities", qty: 1, avgPrice: 100000, currentPrice: 104250, dayChangePct: 0.02, logo: "📜", risk: "Low" },
  { id: "18", symbol: "SBIFD", name: "SBI Fixed Deposit 7.1%", type: "FD", sector: "Deposit", broker: "SBI", qty: 1, avgPrice: 250000, currentPrice: 267500, dayChangePct: 0, logo: "🏧", risk: "Low" },
  { id: "19", symbol: "NPST1", name: "NPS Tier-1 (Aggressive)", type: "NPS", sector: "Retirement", broker: "NSDL", qty: 1, avgPrice: 180000, currentPrice: 232400, dayChangePct: 0.11, logo: "👴", risk: "Medium" },
  { id: "20", symbol: "PPF", name: "Public Provident Fund", type: "PPF", sector: "Retirement", broker: "SBI", qty: 1, avgPrice: 320000, currentPrice: 348800, dayChangePct: 0, logo: "🪪", risk: "Low" },
];

export const currency = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export const currencyCompact = (n: number) => {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)} L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(1)}K`;
  return `₹${n.toFixed(0)}`;
};

export const enrichedHoldings = holdings.map((h) => {
  const invested = h.qty * h.avgPrice;
  const current = h.qty * h.currentPrice;
  const pnl = current - invested;
  const pnlPct = (pnl / invested) * 100;
  return { ...h, invested, current, pnl, pnlPct };
});

export const portfolioSummary = (() => {
  const totalCurrent = enrichedHoldings.reduce((s, h) => s + h.current, 0);
  const totalInvested = enrichedHoldings.reduce((s, h) => s + h.invested, 0);
  const totalPnL = totalCurrent - totalInvested;
  const dayChange = enrichedHoldings.reduce((s, h) => s + (h.current * h.dayChangePct) / 100, 0);
  return {
    totalCurrent,
    totalInvested,
    totalPnL,
    totalPnLPct: (totalPnL / totalInvested) * 100,
    dayChange,
    dayChangePct: (dayChange / totalCurrent) * 100,
    netWorth: totalCurrent + 425000, // + cash
    dividendYTD: 48200,
    taxEstimate: 32450,
    riskScore: 68,
  };
})();

// Growth timeline (last 12 months)
export const portfolioGrowth = [
  { month: "Jan", value: 1820000, nifty: 1820000 },
  { month: "Feb", value: 1895000, nifty: 1852000 },
  { month: "Mar", value: 1940000, nifty: 1878000 },
  { month: "Apr", value: 2020000, nifty: 1912000 },
  { month: "May", value: 2085000, nifty: 1955000 },
  { month: "Jun", value: 2140000, nifty: 1988000 },
  { month: "Jul", value: 2210000, nifty: 2015000 },
  { month: "Aug", value: 2298000, nifty: 2062000 },
  { month: "Sep", value: 2385000, nifty: 2098000 },
  { month: "Oct", value: 2445000, nifty: 2124000 },
  { month: "Nov", value: 2540000, nifty: 2168000 },
  { month: "Dec", value: 2612000, nifty: 2205000 },
];

export const sectorAllocation = (() => {
  const map = new Map<string, number>();
  enrichedHoldings.forEach((h) => map.set(h.sector, (map.get(h.sector) ?? 0) + h.current));
  const total = enrichedHoldings.reduce((s, h) => s + h.current, 0);
  return Array.from(map.entries())
    .map(([name, value]) => ({ name, value, pct: (value / total) * 100 }))
    .sort((a, b) => b.value - a.value);
})();

export const brokerDistribution = (() => {
  const map = new Map<string, number>();
  enrichedHoldings.forEach((h) => map.set(h.broker, (map.get(h.broker) ?? 0) + h.current));
  return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
})();

export const riskRadar = [
  { metric: "Growth", value: 82 },
  { metric: "Income", value: 58 },
  { metric: "Diversification", value: 64 },
  { metric: "Liquidity", value: 74 },
  { metric: "Volatility", value: 46 },
  { metric: "Debt Balance", value: 52 },
];

export const monthlyCashflow = [
  { month: "Jul", dividend: 3200, sip: -22000 },
  { month: "Aug", dividend: 5400, sip: -22000 },
  { month: "Sep", dividend: 8200, sip: -25000 },
  { month: "Oct", dividend: 4100, sip: -25000 },
  { month: "Nov", dividend: 9800, sip: -25000 },
  { month: "Dec", dividend: 17500, sip: -28000 },
];
