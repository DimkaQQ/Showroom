import contact from "./contact.json";

export const siteConfig = {
  name: "Mirelli Studio",
  domain: "mirelli.eu",
  url: "https://mirelli.eu",
  email: contact.email,
  // For existing clients. Shown in the contact section.
  supportEmail: "support@mirelli.eu",
  github: "https://github.com/DimkaQQ",
  telegram: "https://t.me/Dimka_Hum",
  // Set in lib/contact.json, because the contact form (widget/) and the demos use them too. No WhatsApp number = no button.
  telegramBot: contact.telegramBot,
  whatsapp: contact.whatsapp,
  // The legal entities the studio contracts through. Empty list = nothing is shown.
  // role "intl" = company in the EU (EUR, USD); role "cis" = sole proprietorship in Kazakhstan (KZT, RUB).
  entities: [] as { role: "intl" | "cis"; name: string; id: string; address: string }[],
  founded: "2023",
  // Shown only on the privacy page (footer link "Privacy and legal"), never in the main text.
  // Fill in to publish the provider's details; while empty nothing is rendered.
  legal: { name: "", id: "", address: "" },
};

// Order matches `services.items` in lib/translations.ts.
export const services = [
  { tags: ["Next.js", "React", "SEO"] },
  { tags: ["Booking", "Payments", "Reminders"] },
  { tags: ["FastAPI", "PostgreSQL", "HTMX"] },
  { tags: ["Python", "Node.js", "Stripe"] },
  { tags: ["Telegram", "Mini Apps", "FastAPI"] },
  { tags: ["Docker", "Linux", "CI/CD"] },
];

export const projects = [
  {
    id: "garage",
    name: "Servisio",
    tags: ["Booking engine", "JavaScript", "SMS", "Roles"],
    subdomain: "garage",
    stage: "#181b20",
    year: "2026",
  },
  {
    id: "clinic",
    name: "Clinio",
    tags: ["Scheduling", "JavaScript", "Reminders", "Waiting list"],
    subdomain: "clinic",
    stage: "#181b20",
    year: "2026",
  },
  {
    id: "spaces",
    name: "Gatehouse",
    tags: ["Access rules", "Billing", "JavaScript", "Booking"],
    subdomain: "spaces",
    stage: "#181b20",
    year: "2026",
  },
  {
    id: "dizeltrade",
    name: "DizelTrade",
    tags: ["FastAPI", "PostgreSQL", "JavaScript", "Python"],
    subdomain: "dizeltrade",
    stage: "#181b20",
    year: "2025",
  },
  {
    id: "rentoworld",
    name: "RentoWorld",
    tags: ["HTML", "JavaScript", "CSS"],
    subdomain: "rentoworld",
    stage: "#181b20",
    year: "2025",
  },
  {
    id: "tradinglearn",
    name: "TradingLearn",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "TypeScript"],
    subdomain: "tradinglearn",
    stage: "#181b20",
    year: "2026",
  },
  {
    id: "shipter",
    name: "Shipter",
    tags: ["Python", "HTML", "FastAPI"],
    subdomain: "shipter",
    stage: "#181b20",
    year: "2025",
  },
  {
    id: "storage",
    name: "Stockroom",
    tags: ["React", "TypeScript", "Tailwind", "Vite"],
    subdomain: "storage",
    stage: "#181b20",
    year: "2026",
  },
  {
    id: "caspianflow",
    name: "CaspianFlow",
    tags: ["Python", "FastAPI", "JavaScript", "Stripe"],
    subdomain: "caspianflow",
    stage: "#181b20",
    year: "2025",
  },
  {
    id: "restaurant",
    name: "RestOS",
    tags: ["FastAPI", "HTMX", "PostgreSQL", "Python"],
    subdomain: "restaurant",
    stage: "#181b20",
    year: "2026",
  },
  {
    id: "hr",
    name: "RestOS HR",
    tags: ["FastAPI", "Python", "SQLite", "PWA"],
    subdomain: "hr",
    stage: "#181b20",
    year: "2026",
  },
  {
    id: "botfactory",
    name: "BotFactory",
    tags: ["React", "TypeScript", "FastAPI", "Telegram"],
    subdomain: "botfactory",
    stage: "#181b20",
    year: "2026",
  },
];
