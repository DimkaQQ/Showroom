import { Logo } from "@/components/logo";
import { LangMenu } from "@/components/lang-menu";
import { siteConfig } from "@/lib/data";
import { demoUrl, demoLang, needOf } from "@/lib/demo-url";
import { homeText } from "@/lib/home-text";
import { niches, nicheUi, nicheSlugs } from "@/lib/niches";
import { pathFor, type Lang } from "@/lib/i18n";
import { translations } from "@/lib/translations";
import { nicheJsonLd } from "@/lib/seo";
import { clientLine, clientsUi, nicheClient } from "@/lib/clients";
import { offerText, priceRange, smallStep } from "@/lib/offer-text";
import { pricingText } from "@/lib/pricing-text";
import pricing from "@/lib/pricing.json";

export function NichePage({ lang, slug }: { lang: Lang; slug: string }) {
  const n = niches[slug][lang];
  const ui = nicheUi[lang];
  const demo = demoUrl(niches[slug].demo, lang, niches[slug].kind);
  const o = offerText[lang], p = pricingText[lang], need = needOf[niches[slug].demo];
  const time = p.times[pricing.items.find((x) => x.id === need)!.time];
  const inEnglish = demoLang(lang, niches[slug].demo) === "en" && lang !== "en";
  const demoLabel = `${ui.demo}${inEnglish ? ` (${o.demoEn})` : ""}`;
  const clientId = nicheClient[slug], client = clientLine(clientId, lang);
  const others = nicheSlugs.filter((s) => s !== slug);

  return (
    <main className="doc case niche">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(nicheJsonLd(lang, slug)) }} />
      <nav className="doc-bar" aria-label="Primary">
        <a className="brand" href={pathFor(lang)} aria-label="Mirelli Studio"><Logo size={40} /></a>
        <a href={pathFor(lang)}>← {ui.back}</a>
        <LangMenu lang={lang} suffix={`for/${slug}/`} />
      </nav>

      <p className="case-meta">{n.name}</p>
      <h1>{n.h1}</h1>
      <p className="case-lead">{n.lead}</p>
      <ul className="checks">
        {n.checks.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <p className="case-cta">
        <a className="btn btn-primary" href={`${pathFor(lang)}#contact`} data-need={need} data-from={slug}>{homeText[lang].cta}</a>{" "}
        <a className="btn" href={demo} target="_blank" rel="nofollow noopener noreferrer">{demoLabel}</a>
      </p>
      {/* WhatsApp and the form start with the visitor's trade */}
      <script dangerouslySetInnerHTML={{ __html: `window.MQ_CTX=${JSON.stringify({ brand: n.name, need })}` }} />

      {client && (
        <div className="case-result">
          <p><small>{clientsUi[lang].label}</small>{client} <a href={`${pathFor(lang)}work/${clientId}/`}>{translations[lang].showroom.caseStudy}</a></p>
        </div>
      )}

      <section className="cost">
        <h2>{o.priceH}</h2>
        <p className="pr-price">{priceRange(lang, need)}</p>
        <p className="pr-time">{p.timeLabel}: {time}</p>
        <ul className="checks">
          {[o.low, slug === "online-school" ? o.highSchool : o.high, o.fixed, o.month.replace("{price}", priceRange(lang, "support")), o.pay, o.refund].map((x) => <li key={x}>{x}</li>)}
        </ul>
        <div className="pr-start">
          <h3>{o.smallT}</h3>
          <p>{smallStep(lang)}</p>
        </div>
      </section>

      <section>
        <h2>{ui.feat}</h2>
        <ul className="bullets">
          {n.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>{ui.how}</h2>
        <ol className="bullets steps">
          {ui.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </section>
      <section>
        <h2>{ui.example}</h2>
        <p>{n.example}</p>
        <p><a className="btn btn-light" href={demo} target="_blank" rel="nofollow noopener noreferrer">{demoLabel}</a></p>
      </section>
      <section>
        <h2>{ui.faq}</h2>
        {n.faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
        <div>
          <h3>{o.ownQ}</h3>
          <p>{o.ownA}</p>
        </div>
      </section>
      <p className="areas">{ui.areas}</p>
      <section>
        <h2>{ui.others}</h2>
        <ul className="bullets">
          {others.map((o) => (
            <li key={o}>
              <a href={`${pathFor(lang)}for/${o}/`}>{niches[o][lang].name}</a>
            </li>
          ))}
        </ul>
      </section>
      <p className="doc-foot">© {new Date().getFullYear()} {siteConfig.name}</p>
    </main>
  );
}
