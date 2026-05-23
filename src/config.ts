// ============================================================
// Site Configuration — PIKER
// ============================================================

export interface SiteConfig {
  language: string;
  brandName: string;
}

export const siteConfig: SiteConfig = {
  language: "en",
  brandName: "Piker",
};

// ============================================================
// Navigation
// ============================================================

export interface NavLink {
  label: string;
  href: string;
}

export interface NavigationConfig {
  links: NavLink[];
  ctaText: string;
}

export const navigationConfig: NavigationConfig = {
  links: [
    { label: "How it works", href: "#how-it-works" },
    { label: "Trust", href: "#trust" },
    { label: "Sports", href: "#sports" },
  ],
  ctaText: "Build Your Team",
};

// ============================================================
// Hero
// ============================================================

export interface HeroConfig {
  title: string;
  subtitleLine1: string;
  subtitleLine2: string;
  ctaText: string;
}

export const heroConfig: HeroConfig = {
  title: "Piker",
  subtitleLine1: "Fantasy cricket on Base. Pick your team, watch the match, win what the smart contract pays you.",
  subtitleLine2: "No middleman. No custody. Just the game.",
  ctaText: "Build Your Team",
};

// ============================================================
// Capabilities (Curriculum section)
// ============================================================

export interface CapabilityItem {
  title: string;
  slug: string;
  description: string;
  image: string;
}

export interface CapabilitiesConfig {
  sectionLabel: string;
  items: CapabilityItem[];
}

export const capabilitiesConfig: CapabilitiesConfig = {
  sectionLabel: "How It Works",
  items: [
    {
      title: "Pick Your Players",
      slug: "pick-players",
      description: "Choose 11 players from both teams. Your lineup is locked before the first ball. Private until the match starts.",
      image: "images/piker-silver.png",
    },
    {
      title: "Watch the Match",
      slug: "watch-match",
      description: "Every run, wicket, catch — tracked in real time by a tamper-proof scoring engine inside a secure chip.",
      image: "images/cricket-player.png",
    },
    {
      title: "Winner Gets Paid",
      slug: "winner-paid",
      description: "The smart contract pays the winner automatically when the match ends. No waiting. No one touches the pot.",
      image: "images/piker-logo.png",
    },
  ],
};

// ============================================================
// Capability Detail (sub-pages)
// ============================================================

export interface CapabilityDetailData {
  title: string;
  subtitle: string;
  paragraphs: string[];
}

export interface CapabilityDetailConfig {
  sectionLabel: string;
  backLinkText: string;
  prevLabel: string;
  nextLabel: string;
  notFoundText: string;
  capabilities: Record<string, CapabilityDetailData>;
}

export const capabilityDetailConfig: CapabilityDetailConfig = {
  sectionLabel: "",
  backLinkText: "",
  prevLabel: "",
  nextLabel: "",
  notFoundText: "",
  capabilities: {},
};

// ============================================================
// Architecture (CinematicVision section)
// ============================================================

export interface ArchitectureConfig {
  sectionLabel: string;
  videoPath: string;
  title: string;
  description: string;
}

export const architectureConfig: ArchitectureConfig = {
  sectionLabel: "",
  videoPath: "",
  title: "",
  description: "",
};

// ============================================================
// Research (AlumniArchives section)
// ============================================================

export interface ResearchProject {
  title: string;
  year: string;
  discipline: string;
  image: string;
}

export interface ResearchConfig {
  sectionLabel: string;
  projects: ResearchProject[];
}

export const researchConfig: ResearchConfig = {
  sectionLabel: "",
  projects: [],
};

// ============================================================
// Footer
// ============================================================

export interface FooterLinkColumn {
  title: string;
  links: string[];
}

export interface FooterBottomLink {
  label: string;
  href: string;
}

export interface FooterConfig {
  heading: string;
  columns: FooterLinkColumn[];
  copyright: string;
  bottomLinks: FooterBottomLink[];
}

export const footerConfig: FooterConfig = {
  heading: "The game plays fair now.",
  columns: [
    {
      title: "Product",
      links: ["App", "How it works", "Fees"],
    },
    {
      title: "Connect",
      links: ["Twitter / X", "Base", "Built on Base"],
    },
  ],
  copyright: "\u00A9 2025 Piker. Built on Base.",
  bottomLinks: [
    { label: "app.piker.io", href: "https://app.piker.io" },
    { label: "@0xabhii", href: "https://twitter.com/0xabhii" },
  ],
};
