export interface Publication {
  slug: string;
  tag: string;
  category: string;
  title: string;
  description: string;
  year: string;
  date?: string;
  pages: number;
  image?: string;
  hasDownload?: boolean;
  hasRead?: boolean;
}

/* Article body blocks. The first group is plain prose; the rest are structured blocks rendered by
   components/article/ArticleBlocks.tsx. Every word shown comes from the block itself, so each locale
   writes its own. */
export type ArticleContentBlock =
  | { type: "h2" | "h3" | "p" | "blockquote"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "divider" }
  /** Table. `bar` (0–1) draws a bar before the text of the row's last cell; `highlight` tints the row. */
  | { type: "table"; head: string[]; rows: { cells: string[]; bar?: number; highlight?: boolean }[]; caption?: string }
  /** Grid of ticked items, e.g. taxes a regime exempts from; `except` is one greyed item for what is not covered. */
  | { type: "checks"; items: string[]; except?: string }
  /** Two or three large figures inside a section. */
  | { type: "figures"; items: { value: string; unit?: string; label: string }[] }
  /** "What this means for you" box. */
  | { type: "takeaway"; title: string; items: string[] }
  /** Legal acts as cards; `href` links the card to the act's text. */
  | { type: "sources"; items: { title: string; meta?: string; href?: string }[] }
  /** Worked calculation. `split` draws a proportional bar with a legend above the rows. */
  | {
      type: "example";
      title: string;
      meta?: string;
      split?: { label: string; value: number; tone: "light" | "red" | "dark" }[];
      rows: { label: string; note?: string; value: string; kind?: "minus" | "sum" }[];
    }
  /** Reporting calendar. */
  | { type: "deadlines"; items: { when: string; whenNote?: string; what: string; freq?: string }[] }
  /** Common risks; an item written "Label. text" or "Label — text" shows the label in bold. */
  | { type: "risks"; title?: string; items: string[] }
  /** Numbered procedure. `due` is the step's time limit; `key` marks a milestone step. */
  | {
      type: "steps";
      items: { title: string; due?: string; key?: boolean; text: string[] }[];
      summary?: { label: string; value: string }[];
    }
  /** Order of priority, first to last. */
  | { type: "priority"; items: { title: string; text?: string }[] }
  /** Document checklist. */
  | { type: "checklist"; title: string; meta?: string; items: { text: string; note?: string }[] }
  /** Interactive sufficiency check for fuel and electricity (components/article/FuelCalculator.tsx). */
  | ({ type: "calculator" } & FuelCalculatorText)
  /** Service offer at the end of an article: what we do, and a button to the contact page. */
  | {
      type: "offer";
      title: string;
      text?: string;
      items: string[];
      button: { label: string; href: string };
      secondary?: { label: string; href: string };
    };

/** Every word the fuel calculator shows. `{x}` placeholders are filled with numbers. */
export interface FuelCalculatorText {
  title: string;
  intro?: string;
  /** Decimal separator used to read and print numbers. */
  decimal: "," | ".";
  fields: {
    fuel: string;
    fuelNorm: string;
    power: string;
    powerNorm: string;
    distance: string;
    tolerance: string;
  };
  units: { l: string; kwh: string; km: string; per100: string; kwhPer100: string };
  out: {
    fuelKm: string;
    powerKm: string;
    total: string;
    odometer: string;
    deviation: string;
    band: string;
  };
  verdict: {
    ok: { title: string; text: string };
    over: { title: string; text: string; split: string };
    under: { title: string; text: string };
    idle: { title: string; text: string };
    noDistance: { title: string; text: string };
    short: string;
  };
  reset: string;
  privacy: string;
  defaults: { fuel: number; fuelNorm: number; power: number; powerNorm: number; distance: number; tolerance: number };
}

export interface ArticleFaqItem {
  question: string;
  answer: string;
}

export interface ArticleHowToStep {
  name: string;
  text: string;
}

export interface ArticleHowTo {
  name: string;
  description: string;
  steps: ArticleHowToStep[];
}

/** Key facts shown above an article body. Fill only with facts stated in the article itself. */
export interface ArticleInShort {
  figures: { value: string; label: string }[];
  points: string[];
}

export interface LocalizedArticle {
  subtitle?: string;
  author?: string;
  readTime?: string;
  inShort?: ArticleInShort;
  content: ArticleContentBlock[];
  faq?: ArticleFaqItem[];
  howTo?: ArticleHowTo;
}

export interface PublicationArticle extends Publication {
  subtitle?: string;
  author?: string;
  readTime?: string;
  inShort?: ArticleInShort;
  content: ArticleContentBlock[];
  faq?: ArticleFaqItem[];
  howTo?: ArticleHowTo;
}

export const publications: Publication[] = [
  {
    slug: "product-safety-market-surveillance-uzbekistan",
    tag: "Legal Briefing",
    category: "Legal",
    title: "Product safety and market surveillance in Uzbekistan: the 2027 laws",
    description:
      "What Laws No. ZRU-1207 and ZRU-1208 require from manufacturers, importers and marketplaces: documents, labels in Uzbek, online listings, recalls, deadlines and fines.",
    year: "2026",
    date: "2026-12-22",
    pages: 9,
    image: "/Articles Image/Product Safety.webp",
    hasRead: true,
  },
  {
    slug: "llc-uzbekistan",
    tag: "Legal Briefing",
    category: "Legal",
    title: "LLC in Uzbekistan under the new 2026 law",
    description:
      "What Law No. ZRU-1137 changed for owners and directors: charter capital, share sales, exit, profit, the general meeting and the deals that need approval.",
    year: "2026",
    date: "2026-11-30",
    pages: 10,
    image: "/Articles Image/LLC.webp",
    hasRead: true,
  },
  {
    slug: "hybrid-fuel-electricity-accounting",
    tag: "Tax Briefing",
    category: "Tax",
    title: "Fuel and electricity for hybrid company cars in Uzbekistan",
    description:
      "Why two norms over the full mileage double consumption, how to check it with one formula, and what to put in the accounting policy.",
    year: "2026",
    date: "2026-11-11",
    pages: 8,
    image: "/Articles Image/Hybrid Fuel and Electricity.webp",
    hasRead: true,
  },
  {
    slug: "tashkent-international-financial-centre",
    tag: "Legal Briefing",
    category: "Legal",
    title: "Tashkent International Financial Centre: the 2026 Constitutional Law",
    description:
      "A neutral analysis of the Constitutional Law establishing the Tashkent International Financial Centre — its common-law legal architecture, the 2076 tax exemption and its Pillar Two limits, the operational regime, and how it compares to DIFC, ADGM, AIFC, and QFC.",
    year: "2026",
    date: "2026-07-20",
    pages: 22,
    image: "/Articles Image/TIFC.webp",
    hasRead: true,
  },
  {
    slug: "outsourcing-operational-activities",
    tag: "Advisory",
    category: "Advisory",
    title: "Outsourcing operational activities in Uzbekistan",
    description:
      "A practical overview of the regulatory framework governing outsourcing arrangements in Uzbekistan, including permitted structures, labour implications, and contract requirements.",
    year: "2025",
    date: "2025-11-10",
    pages: 8,
    image: "/Articles Image/Outsourcing Operational Activities.webp",
    hasRead: true,
  },
  {
    slug: "accounting-policy-tax-purposes",
    tag: "Tax Briefing",
    category: "Tax",
    title: "Accounting policy for tax purposes in Uzbekistan",
    description:
      "How Uzbekistan's tax code governs accounting method elections, asset classification, and timing differences — with practical guidance for foreign-invested entities.",
    year: "2025",
    date: "2025-10-22",
    pages: 10,
    image: "/Articles Image/Accounting Policy for Tax Purposes.webp",
    hasRead: true,
  },
  {
    slug: "franchising-uzbekistan",
    tag: "Legal Briefing",
    category: "Legal",
    title: "Franchising in Uzbekistan: legal framework & entry structures",
    description:
      "An analysis of Uzbekistan's franchising legislation, registration obligations, royalty repatriation rules, and key contractual considerations for international franchisors.",
    year: "2025",
    date: "2025-09-15",
    pages: 9,
    image: "/Articles Image/Franchising.webp",
    hasRead: true,
  },
  {
    slug: "payroll-social-contributions",
    tag: "HR Briefing",
    category: "HR",
    title: "Payroll & social contributions: employer obligations in Uzbekistan",
    description:
      "A structured breakdown of employer payroll obligations — personal income tax withholding, social insurance contributions, reporting deadlines, and penalties for non-compliance.",
    year: "2025",
    date: "2025-08-30",
    pages: 11,
    image: "/Articles Image/Payroll and Social Contributions.webp",
    hasRead: true,
  },
  {
    slug: "escrow-accounts-uzbekistan",
    tag: "Legal Briefing",
    category: "Legal",
    title: "Escrow accounts in Uzbekistan: legal mechanics & use cases",
    description:
      "Notarial escrow for real estate and vehicles since 1 April 2026, the status of escrow in shared construction, and how bank escrow accounts work.",
    year: "2025",
    date: "2025-07-18",
    pages: 7,
    image: "/Articles Image/Escrow Accounts.webp",
    hasRead: true,
  },
  {
    slug: "creative-industry-park-uzbekistan",
    tag: "Advisory",
    category: "Advisory",
    title: "Creative Industry Park: Uzbekistan's framework for creative economy",
    description:
      "A detailed guide to the Creative Industry Park regime — eligibility criteria, tax incentives, registration process, and operational requirements for qualifying entities.",
    year: "2025",
    date: "2025-06-05",
    pages: 13,
    image: "/Articles Image/Creative Industry Park.webp",
    hasRead: true,
  },
  {
    slug: "online-gambling-uzbekistan",
    tag: "Legal Briefing",
    category: "Legal",
    title: "Online gambling regulation in Uzbekistan",
    description:
      "The regulatory landscape for online gambling operators in Uzbekistan — licensing requirements, permitted game types, technical standards, and AML compliance obligations.",
    year: "2025",
    date: "2025-05-20",
    pages: 14,
    image: "/Articles Image/Online Gambling Regulation.webp",
    hasRead: true,
  },
  {
    slug: "permanent-establishment-uzbekistan",
    tag: "Tax Briefing",
    category: "Tax",
    title: "Permanent establishment risk in Uzbekistan",
    description:
      "An in-depth analysis of permanent establishment triggers under Uzbek tax law and applicable tax treaties, with structuring strategies to mitigate PE exposure.",
    year: "2025",
    date: "2025-04-14",
    pages: 16,
    image: "/Articles Image/Permanent Establishment Risk.webp",
    hasRead: true,
  },
  {
    slug: "self-employment-uzbekistan",
    tag: "HR Briefing",
    category: "HR",
    title: "Self-employment regime in Uzbekistan",
    description:
      "A practical guide to Uzbekistan's self-employment tax regime — eligibility, registration, contribution rates, and implications for businesses engaging independent contractors.",
    year: "2025",
    date: "2025-03-08",
    pages: 8,
    image: "/Articles Image/Self-Employment.webp",
    hasRead: true,
  },
  {
    slug: "crypto-asset-service-providers-uzbekistan",
    tag: "Legal Briefing",
    category: "Legal",
    title: "Crypto-asset service providers: licensing in Uzbekistan",
    description:
      "Uzbekistan's framework for crypto-asset service providers — NAFS licensing requirements, permitted activities, capital requirements, and AML/KYC obligations.",
    year: "2025",
    date: "2025-02-19",
    pages: 12,
    image: "/Articles Image/Crypto-Asset Service Providers.webp",
    hasRead: true,
  },
  {
    slug: "licensing-procedures-uzbekistan",
    tag: "Advisory",
    category: "Advisory",
    title: "Licensing procedures for regulated activities in Uzbekistan",
    description:
      "A sector-by-sector overview of licensing requirements in Uzbekistan, covering financial services, healthcare, construction, education, and media — with application timelines.",
    year: "2024",
    date: "2024-12-10",
    pages: 18,
    image: "/Articles Image/Licensing Procedures.webp",
    hasRead: true,
  },
  {
    slug: "special-economic-zones-uzbekistan",
    tag: "Advisory",
    category: "Advisory",
    title: "Special economic zones in Uzbekistan: a comparative guide",
    description:
      "A comparative analysis of Uzbekistan's SEZ landscape — free economic zones, small industrial zones, and IT parks — covering incentive packages, entry criteria, and operational constraints.",
    year: "2026",
    date: "2026-04-15",
    pages: 20,
    image: "/Articles Image/Special Economic Zones.webp",
    hasRead: true,
  },
  {
    slug: "accounting-law-uzbekistan",
    tag: "Advisory",
    category: "Advisory",
    title: "Accounting law in Uzbekistan: key requirements for businesses",
    description:
      "An overview of Uzbekistan's accounting legislation — mandatory chart of accounts, financial statement requirements, audit thresholds, and transition considerations for IFRS adoption.",
    year: "2024",
    date: "2024-10-30",
    pages: 11,
    image: "/Articles Image/Accounting Law in Uzbekistan.webp",
    hasRead: true,
  },
  {
    slug: "representative-offices-uzbekistan",
    tag: "Legal Briefing",
    category: "Legal",
    title: "Representative offices in Uzbekistan: registration & compliance",
    description:
      "A practical guide to establishing and operating a foreign representative office in Uzbekistan — accreditation procedures, permitted activities, tax treatment, and staffing rules.",
    year: "2024",
    date: "2024-09-12",
    pages: 9,
    image: "/Articles Image/Representative Offices.webp",
    hasRead: true,
  },
  {
    slug: "voluntary-liquidation-uzbekistan",
    tag: "Legal Briefing",
    category: "Legal",
    title: "Voluntary liquidation of companies in Uzbekistan",
    description:
      "Step-by-step guidance on voluntary liquidation procedures for LLCs and JSCs in Uzbekistan — from board resolution through creditor notification to final deregistration.",
    year: "2024",
    date: "2024-08-06",
    pages: 10,
    image: "/Articles Image/Voluntary Liquidation.webp",
    hasRead: true,
  },
  {
    slug: "pit-refunds-education-uzbekistan",
    tag: "Tax Briefing",
    category: "Tax",
    title: "PIT refunds for education expenses in Uzbekistan",
    description:
      "A guide to the personal income tax deduction and refund mechanism for education expenses in Uzbekistan — eligible institutions, claim procedures, and documentation requirements.",
    year: "2024",
    date: "2024-07-22",
    pages: 6,
    image: "/Articles Image/PIT Refunds for Education.webp",
    hasRead: true,
  },
  {
    slug: "employer-of-record-central-asia",
    tag: "HR Briefing",
    category: "HR",
    title: "Employer of record in Central Asia: a practical overview",
    description:
      "How EOR structures operate across Kazakhstan, Uzbekistan, and Kyrgyzstan — legal foundations, risk allocation, onboarding timelines, and cost benchmarks for international employers.",
    year: "2026",
    date: "2026-03-15",
    pages: 15,
    image: "/Articles Image/Employer of Record.webp",
    hasRead: true,
  },
  {
    slug: "islamic-finance-uzbekistan",
    tag: "Legal Briefing",
    category: "Legal",
    title: "Islamic finance in Uzbekistan: a practical guide",
    description:
      "Uzbekistan's Islamic finance framework explained — from the legislative foundation and permitted MFO instruments to Special Council requirements and Sharia-compliant penalty mechanics.",
    year: "2026",
    date: "2026-04-28",
    pages: 12,
    image: "/Articles Image/Islamic Finance.webp",
    hasRead: true,
  },
];

export function getPublicationBySlug(slug: string): Publication | undefined {
  return publications.find((p) => p.slug === slug);
}

export function getAllPublicationSlugs(): string[] {
  return publications.filter((p) => p.hasRead).map((p) => p.slug);
}

export function sortedPublications(pubs: Publication[]): Publication[] {
  return [...pubs].sort((a, b) => {
    const dateA = a.date ? new Date(a.date).getTime() : 0;
    const dateB = b.date ? new Date(b.date).getTime() : 0;
    return dateB - dateA;
  });
}
