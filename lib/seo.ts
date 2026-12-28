import type { Metadata } from "next";
import { siteConfig, projects } from "./data";
import { cases } from "./cases";
import { niches } from "./niches";
import { services } from "./services";
import { articles, articleLangs, blogUi } from "./articles";
import { shotOf } from "./demo-url";
import { locales, defaultLang, ogLocale, pathFor, hreflangs, type Lang } from "./i18n";
import { translations } from "./translations";
import { homeText } from "./home-text";

export const abs = (path: string) => new URL(path, siteConfig.url).toString();

// "home", "privacy", "price", "work/<project id>", "for/<trade>", "services/<service>", "blog" or "blog/<article>"
export type Page = string;
const sub = (page: Page) => (page === "home" ? "" : `${page}/`);
export const urlOf = (lang: Lang, page: Page) => abs(pathFor(lang) + sub(page));

// Search results cut long titles and descriptions: trim at a word boundary.
const fit = (str: string, max: number, dots = false) => {
  if (str.length <= max) return str;
  const cut = str.slice(0, max - (dots ? 1 : 0)).replace(/\s+\S*$/, "").replace(/[\s,;:.\-–—|]+$/, "");
  return dots ? cut + "…" : cut;
};

function textFor(lang: Lang, page: Page) {
  const tr = translations[lang];
  if (page === "privacy") return { ...tr.meta, title: tr.privacy.metaTitle, description: tr.privacy.metaDescription };
  if (page === "price") return { ...tr.meta, title: homeText[lang].price.title, description: homeText[lang].price.description };
  if (page.startsWith("work/")) {
    const c = cases[page.slice(5)]?.[lang];
    if (c) return { ...tr.meta, title: fit(c.title, 65), description: fit(c.description, 160, true) };
  }
  if (page.startsWith("for/")) {
    const n = niches[page.slice(4)]?.[lang];
    if (n) return { ...tr.meta, title: fit(n.title, 65), description: fit(n.description, 160, true) };
  }
  if (page.startsWith("services/")) {
    const s = services[page.slice(9)]?.text[lang];
    if (s) return { ...tr.meta, title: fit(s.title, 65), description: fit(s.description, 160, true) };
  }
  const b = page === "blog" ? blogUi[lang] : page.startsWith("blog/") ? articles[page.slice(5)]?.text[lang] : undefined;
  if (b) return { ...tr.meta, title: fit(b.title, 65), description: fit(b.description, 160, true) };
  return tr.meta;
}

// Articles are written in some languages only.
const langsOf = (page: Page): readonly Lang[] => (page === "blog" ? articleLangs() : page.startsWith("blog/") ? articleLangs(page.slice(5)) : locales);

export function metadataFor(lang: Lang, page: Page = "home"): Metadata {
  const t = textFor(lang, page);
  const languages = hreflangs(siteConfig.url, sub(page), langsOf(page));
  const shot = page.startsWith("work/") ? `/shots/${page.slice(5)}.webp` : page.startsWith("blog/") ? shotOf(articles[page.slice(5)].demo, lang) : "";
  const image = abs(shot || "/og.png");

  return {
    metadataBase: new URL(siteConfig.url),
    title: t.title,
    description: t.description,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    alternates: { canonical: urlOf(lang, page), languages },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
      apple: "/apple-touch-icon.png",
    },
    manifest: "/site.webmanifest",
    openGraph: {
      type: "website",
      url: urlOf(lang, page),
      siteName: siteConfig.name,
      title: t.title,
      description: t.description,
      locale: ogLocale[lang],
      alternateLocale: langsOf(page).filter((l) => l !== lang).map((l) => ogLocale[l]),
      images: [{ url: image, width: 1200, height: shot ? 750 : 630, alt: t.ogAlt }],
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description, images: [image] },
  };
}

const ORG_ID = `${siteConfig.url}/#studio`;

const KNOWS_ABOUT = [
  "Website development",
  "Online booking and ordering systems",
  "Business process automation",
  "System integrations",
  "Custom software development",
  "CRM development",
  "ERP systems and internal tools",
  "B2B marketplaces",
  "IT support and hosting",
  "Telegram bots and Mini Apps",
  "Restaurant management software",
  "Logistics and fuel distribution software",
  "Next.js",
  "React",
  "TypeScript",
  "Python",
  "FastAPI",
  "PostgreSQL",
];

const organisation = (lang: Lang) => {
  const t = translations[lang];
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    alternateName: "Mirelli",
    url: abs("/"),
    description: t.meta.description,
    email: siteConfig.email,
    ...(siteConfig.whatsapp ? { telephone: `+${siteConfig.whatsapp}` } : {}),
    foundingDate: siteConfig.founded,
    disambiguatingDescription: "A software and website studio (booking systems, business systems, websites, Telegram bots). Not related to the online clothing shop Studio Mirelli.",
    logo: abs("/icon-512.png"),
    image: abs("/og.png"),
    areaServed: "Worldwide",
    knowsLanguage: locales,
    knowsAbout: KNOWS_ABOUT,
    sameAs: [siteConfig.telegramBot].filter(Boolean),
    contactPoint: [
      { "@type": "ContactPoint", contactType: "sales", email: siteConfig.email, ...(siteConfig.whatsapp ? { telephone: `+${siteConfig.whatsapp}`, url: `https://wa.me/${siteConfig.whatsapp}` } : {}), availableLanguage: ["English", "Russian"] },
      { "@type": "ContactPoint", contactType: "customer support", email: siteConfig.supportEmail, availableLanguage: ["English", "Russian"] },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t.services.title,
      itemListElement: t.services.items.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.description, provider: { "@id": ORG_ID } },
      })),
    },
  };
};

export function jsonLdFor(lang: Lang) {
  const t = translations[lang];
  return {
    "@context": "https://schema.org",
    "@graph": [
      organisation(lang),
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: abs("/"),
        name: siteConfig.name,
        inLanguage: lang,
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "ItemList",
        name: t.showroom.title,
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.name,
          url: urlOf(lang, `work/${p.id}`),
          description: t.showroom.projects[i].description,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: homeText[lang].faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export function caseJsonLd(lang: Lang, id: string) {
  const i = projects.findIndex((p) => p.id === id);
  const p = projects[i];
  const t = translations[lang];
  const c = cases[id][lang];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${urlOf(lang, `work/${id}`)}#project`,
        name: p.name,
        headline: c.title,
        description: c.description,
        url: urlOf(lang, `work/${id}`),
        image: abs(`/shots/${id}.webp`),
        inLanguage: lang,
        dateCreated: p.year,
        genre: t.showroom.projects[i].tagline,
        keywords: p.tags.join(", "),
        creator: { "@id": ORG_ID },
        sameAs: `https://${p.subdomain}.${siteConfig.domain}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: siteConfig.name, item: urlOf(lang, "home") },
          { "@type": "ListItem", position: 2, name: t.case.back, item: abs(pathFor(lang) + "#work") },
          { "@type": "ListItem", position: 3, name: p.name, item: urlOf(lang, `work/${id}`) },
        ],
      },
    ],
  };
}

export const nicheJsonLd = (lang: Lang, slug: string) => offerJsonLd(lang, `for/${slug}`, niches[slug][lang]);
export const serviceJsonLd = (lang: Lang, slug: string) => offerJsonLd(lang, `services/${slug}`, services[slug].text[lang]);

export function articleJsonLd(lang: Lang, slug: string) {
  const a = articles[slug], x = a.text[lang]!, url = urlOf(lang, `blog/${slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: x.h1,
        description: x.description,
        image: abs(shotOf(a.demo, lang)),
        datePublished: a.date,
        dateModified: a.date,
        inLanguage: lang,
        mainEntityOfPage: url,
        author: { "@type": "Organization", "@id": ORG_ID, name: siteConfig.name, url: abs("/") },
        publisher: { "@type": "Organization", "@id": ORG_ID, name: siteConfig.name, url: abs("/") },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: siteConfig.name, item: urlOf(lang, "home") },
          { "@type": "ListItem", position: 2, name: blogUi[lang]!.name, item: urlOf(lang, "blog") },
          { "@type": "ListItem", position: 3, name: x.h1, item: url },
        ],
      },
    ],
  };
}

function offerJsonLd(lang: Lang, page: Page, n: { name: string; h1: string; description: string; faq: { q: string; a: string }[] }) {
  const url = urlOf(lang, page);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: n.h1,
        description: n.description,
        url,
        inLanguage: lang,
        serviceType: n.name,
        provider: { "@id": ORG_ID },
        areaServed: "Worldwide",
      },
      {
        "@type": "FAQPage",
        mainEntity: n.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: siteConfig.name, item: urlOf(lang, "home") },
          { "@type": "ListItem", position: 2, name: n.name, item: url },
        ],
      },
    ],
  };
}
