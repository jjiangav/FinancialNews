export type EventType =
  | "M&A"
  | "Divestiture"
  | "Activist"
  | "Proxy"
  | "Strategic Review"
  | "Tender Offer"
  | "Going-Private"
  | "Spin-Off"
  | "Capital Return"
  | "Restructuring"
  | "Delisting"
  | "Litigation";

export type Sector =
  | "Financials"
  | "Healthcare"
  | "Tech"
  | "Industrials"
  | "Real Estate"
  | "Energy"
  | "Materials"
  | "Utilities";

export type MarketCap = "<$50M" | "$50M–$300M" | "$300M–$2B" | "$2B–$10B" | ">$10B";

export interface Filing {
  id: string;
  ticker: string;
  company: string;
  eventType: EventType;
  sector: Sector;
  marketCap: MarketCap;
  headline: string;
  detail: string;
  form: string;
  filedAt: string; // ISO string
  secUrl: string;
}

export const EVENT_TYPES: EventType[] = [
  "M&A",
  "Divestiture",
  "Activist",
  "Proxy",
  "Strategic Review",
  "Tender Offer",
  "Going-Private",
  "Spin-Off",
  "Capital Return",
  "Restructuring",
  "Delisting",
  "Litigation",
];

export const SECTORS: Sector[] = [
  "Financials",
  "Healthcare",
  "Tech",
  "Industrials",
  "Real Estate",
  "Energy",
  "Materials",
  "Utilities",
];

export const MARKET_CAPS: MarketCap[] = [
  "<$50M",
  "$50M–$300M",
  "$300M–$2B",
  "$2B–$10B",
  ">$10B",
];

export const EVENT_COLORS: Record<EventType, { bg: string; text: string }> = {
  "M&A": { bg: "bg-blue-500/20", text: "text-blue-400" },
  "Divestiture": { bg: "bg-purple-500/20", text: "text-purple-400" },
  "Activist": { bg: "bg-orange-500/20", text: "text-orange-400" },
  "Proxy": { bg: "bg-yellow-500/20", text: "text-yellow-400" },
  "Strategic Review": { bg: "bg-cyan-500/20", text: "text-cyan-400" },
  "Tender Offer": { bg: "bg-green-500/20", text: "text-green-400" },
  "Going-Private": { bg: "bg-indigo-500/20", text: "text-indigo-400" },
  "Spin-Off": { bg: "bg-teal-500/20", text: "text-teal-400" },
  "Capital Return": { bg: "bg-emerald-500/20", text: "text-emerald-400" },
  "Restructuring": { bg: "bg-red-500/20", text: "text-red-400" },
  "Delisting": { bg: "bg-rose-500/20", text: "text-rose-400" },
  "Litigation": { bg: "bg-pink-500/20", text: "text-pink-400" },
};

export const MOCK_FILINGS: Filing[] = [
  {
    id: "1",
    ticker: "ATVI",
    company: "Activision Blizzard, Inc.",
    eventType: "M&A",
    sector: "Tech",
    marketCap: ">$10B",
    headline: "Microsoft acquisition closes — $68.7B all-cash deal at $95.00/share",
    detail: "SC TO-T/A filed confirming deal close effective today. Shares to be delisted from NASDAQ.",
    form: "SC TO-T/A",
    filedAt: "2026-07-05T09:14:00Z",
    secUrl: "https://www.sec.gov/cgi-bin/browse-edgar",
  },
  {
    id: "2",
    ticker: "PRGO",
    company: "Perrigo Company plc",
    eventType: "Strategic Review",
    sector: "Healthcare",
    marketCap: "$2B–$10B",
    headline: "Board initiates formal strategic alternatives review; retains Goldman Sachs",
    detail: "8-K discloses the formation of a special committee to explore options including a potential sale or merger.",
    form: "8-K",
    filedAt: "2026-07-05T08:47:00Z",
    secUrl: "https://www.sec.gov/cgi-bin/browse-edgar",
  },
  {
    id: "3",
    ticker: "SBSW",
    company: "Sibanye Stillwater Limited",
    eventType: "Activist",
    sector: "Materials",
    marketCap: "$2B–$10B",
    headline: "Palliser Capital discloses 5.2% stake, demands CEO resignation and portfolio review",
    detail: "SC 13D filed by Palliser Capital LP outlining demands for operational restructuring and management change.",
    form: "SC 13D",
    filedAt: "2026-07-05T08:31:00Z",
    secUrl: "https://www.sec.gov/cgi-bin/browse-edgar",
  },
  {
    id: "4",
    ticker: "TROX",
    company: "Tronox Holdings plc",
    eventType: "Divestiture",
    sector: "Materials",
    marketCap: "$300M–$2B",
    headline: "Agrees to sell European pigment operations to INEOS for $450M",
    detail: "8-K discloses definitive agreement; proceeds to be used to reduce leverage. Deal expected to close Q4 2026.",
    form: "8-K",
    filedAt: "2026-07-05T08:02:00Z",
    secUrl: "https://www.sec.gov/cgi-bin/browse-edgar",
  },
  {
    id: "5",
    ticker: "NUAN",
    company: "NuScale Power Corporation",
    eventType: "Going-Private",
    sector: "Energy",
    marketCap: "$50M–$300M",
    headline: "Receives going-private proposal from majority shareholder at $3.20/share",
    detail: "SC TO-C filed by Fluor Corporation proposing acquisition of all outstanding shares not already owned.",
    form: "SC TO-C",
    filedAt: "2026-07-05T07:55:00Z",
    secUrl: "https://www.sec.gov/cgi-bin/browse-edgar",
  },
  {
    id: "6",
    ticker: "ALIT",
    company: "Alight, Inc.",
    eventType: "M&A",
    sector: "Tech",
    marketCap: "$2B–$10B",
    headline: "Definitive merger agreement with Blackstone at $10.50/share — 34% premium",
    detail: "DEFM14A proxy statement filed. Special meeting to be held August 15. No financing condition.",
    form: "DEFM14A",
    filedAt: "2026-07-05T07:33:00Z",
    secUrl: "https://www.sec.gov/cgi-bin/browse-edgar",
  },
  {
    id: "7",
    ticker: "HIBB",
    company: "Hibbett, Inc.",
    eventType: "Tender Offer",
    sector: "Industrials",
    marketCap: "$300M–$2B",
    headline: "JD Sports tender offer commences at $87.50/share; minimum condition set at 80%",
    detail: "SC TO-T filed. Offer expires August 2, 2026 at 12:00 midnight unless extended.",
    form: "SC TO-T",
    filedAt: "2026-07-05T07:10:00Z",
    secUrl: "https://www.sec.gov/cgi-bin/browse-edgar",
  },
  {
    id: "8",
    ticker: "MLNK",
    company: "MeridianLink, Inc.",
    eventType: "Proxy",
    sector: "Tech",
    marketCap: "$300M–$2B",
    headline: "Cannae Holdings nominates four directors ahead of annual meeting",
    detail: "DEFC14A filed. Cannae cites underperformance vs peers and excess executive compensation.",
    form: "DEFC14A",
    filedAt: "2026-07-05T06:58:00Z",
    secUrl: "https://www.sec.gov/cgi-bin/browse-edgar",
  },
  {
    id: "9",
    ticker: "GEO",
    company: "The GEO Group, Inc.",
    eventType: "Capital Return",
    sector: "Real Estate",
    marketCap: "$300M–$2B",
    headline: "Board authorizes $200M share repurchase; reinstates quarterly dividend at $0.25",
    detail: "8-K filed disclosing repurchase program and dividend reinstatement following debt paydown.",
    form: "8-K",
    filedAt: "2026-07-05T06:44:00Z",
    secUrl: "https://www.sec.gov/cgi-bin/browse-edgar",
  },
  {
    id: "10",
    ticker: "VYNT",
    company: "Vyant Bio, Inc.",
    eventType: "Delisting",
    sector: "Healthcare",
    marketCap: "<$50M",
    headline: "Receives NASDAQ deficiency notice for non-compliance with minimum bid price rule",
    detail: "8-K discloses notice from NASDAQ; company has 180 days to regain compliance or appeal.",
    form: "8-K",
    filedAt: "2026-07-05T06:30:00Z",
    secUrl: "https://www.sec.gov/cgi-bin/browse-edgar",
  },
  {
    id: "11",
    ticker: "MRC",
    company: "MRC Global Inc.",
    eventType: "Activist",
    sector: "Industrials",
    marketCap: "$300M–$2B",
    headline: "Engine Capital discloses 6.8% stake; pushes for sale or LBO exploration",
    detail: "SC 13D/A filed with letter to board arguing company is undervalued and should hire a banker.",
    form: "SC 13D/A",
    filedAt: "2026-07-05T06:15:00Z",
    secUrl: "https://www.sec.gov/cgi-bin/browse-edgar",
  },
  {
    id: "12",
    ticker: "FULT",
    company: "Fulton Financial Corporation",
    eventType: "M&A",
    sector: "Financials",
    marketCap: "$2B–$10B",
    headline: "Acquires Republic First Bancorp assets from FDIC receivership for $1.05B",
    detail: "8-K filed; all-cash deal includes assumption of deposits. Integration expected over 12 months.",
    form: "8-K",
    filedAt: "2026-07-05T06:01:00Z",
    secUrl: "https://www.sec.gov/cgi-bin/browse-edgar",
  },
  {
    id: "13",
    ticker: "REXR",
    company: "Rexford Industrial Realty, Inc.",
    eventType: "Spin-Off",
    sector: "Real Estate",
    marketCap: ">$10B",
    headline: "Announces separation of cold-storage logistics portfolio into standalone REIT",
    detail: "Form 10 registration filed with SEC. Record date set for September 1, 2026.",
    form: "Form 10",
    filedAt: "2026-07-05T05:47:00Z",
    secUrl: "https://www.sec.gov/cgi-bin/browse-edgar",
  },
  {
    id: "14",
    ticker: "AMTX",
    company: "Aemetis, Inc.",
    eventType: "Restructuring",
    sector: "Energy",
    marketCap: "<$50M",
    headline: "Files Chapter 11 to restructure $280M debt; operations continue during proceedings",
    detail: "8-K discloses voluntary Chapter 11 filing. Secured creditors to receive new equity under proposed plan.",
    form: "8-K",
    filedAt: "2026-07-05T05:22:00Z",
    secUrl: "https://www.sec.gov/cgi-bin/browse-edgar",
  },
  {
    id: "15",
    ticker: "CWCO",
    company: "Consolidated Water Co. Ltd.",
    eventType: "Litigation",
    sector: "Utilities",
    marketCap: "$50M–$300M",
    headline: "Stockholder class action filed over disclosure failures in Blue Bahia acquisition",
    detail: "8-K discloses lawsuit filed in Delaware Chancery Court; company intends to vigorously defend.",
    form: "8-K",
    filedAt: "2026-07-05T05:08:00Z",
    secUrl: "https://www.sec.gov/cgi-bin/browse-edgar",
  },
];
