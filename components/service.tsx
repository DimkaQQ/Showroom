import { Logo } from "@/components/logo";
import { LangMenu } from "@/components/lang-menu";
import { projects, siteConfig } from "@/lib/data";
import { demoUrl, demoLang, shotOf } from "@/lib/demo-url";
import { homeText } from "@/lib/home-text";
import { niches, nicheUi } from "@/lib/niches";
import { services, serviceSlugs, serviceUi } from "@/lib/services";
import { articles, articleSlugs, blogUi } from "@/lib/articles";
import { pathFor, type Lang } from "@/lib/i18n";
import { translations } from "@/lib/translations";
import { serviceJsonLd } from "@/lib/seo";
import { clientLine, clientsUi } from "@/lib/clients";
import { results } from "@/lib/results";
import { offerText, priceRange, smallStep } from "@/lib/offer-text";
import { pricingText } from "@/lib/pricing-text";
import pricing from "@/lib/pricing.json";

export function ServicePage({ lang, slug }: { lang: Lang; slug: string }) {
  const s = services[slug], x = s.text[lang], ui = nicheUi[lang], su = serviceUi[lang], t = translations[lang];
  const o = offerText[lang], p = pricingText[lang], home = pathFor(lang);
  const time = p.times[pricing.items.find((i) => i.id === s.need)!.time];
  const project = projects.findIndex((i) => i.id === s.demo), name = projects[project].name;
  // With our own picture on the page the button says which demo it opens.
  const demoLabel = `${s.picture ? `${name}: ${su.demo}` : ui.demo}${lang !== "en" && demoLang(lang, s.demo) === "en" ? ` (${o.demoEn})` : ""}`;
  const read = articleSlugs.filter((a) => articles[a].service === slug && articles[a].text[lang]);
  const client = clientLine(s.demo, lang), result = results[s.demo]?.[lang];

  return (
    <main className="doc case niche service">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(lang, slug)) }} />
      <nav className="doc-bar" aria-label="Primary">
        <a className="brand" href={home} aria-label={siteConfig.name}><Logo size={40} /></a>
        <a href={home}>← {ui.back}</a>
        <LangMenu lang={lang} suffix={`services/${slug}/`} />
      </nav>

      <h1>{x.h1}</h1>
      <p className="case-lead">{x.lead}</p>
      <p className="case-cta">
        <a className="btn btn-primary" href={`${home}#contact`} data-need={s.need} data-from={slug}>{homeText[lang].cta}</a>{" "}
        <a className="btn" href={demoUrl(s.demo, lang)} target="_blank" rel="nofollow noopener noreferrer">{demoLabel}</a>
      </p>
      {/* WhatsApp and the form start with this service */}
      <script dangerouslySetInnerHTML={{ __html: `window.MQ_CTX=${JSON.stringify({ need: s.need })}` }} />

      <div className="case-shot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.picture ?? shotOf(s.demo, lang)} width={1200} height={750} alt={s.picture ? x.caption : `${name}: ${t.showroom.projects[project].tagline}`} decoding="async" />
        <p className="case-note">{x.caption ?? t.case.sample}</p>
      </div>

      <section>
        <h2>{ui.feat}</h2>
        <ul className="parts">
          {x.parts.map((f) => (
            <li key={f.t}>
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </li>
          ))}
        </ul>
      </section>

      {(client || result) && (
        <div className="case-result">
          {client && <p><small>{clientsUi[lang].label}</small>{client}</p>}
          <p><small>{result ? `${o.result} ${name}` : name}</small>{result} <a href={`${home}work/${s.demo}/`}>{t.showroom.caseStudy}</a></p>
        </div>
      )}

      <section className="cost">
        <h2>{o.priceH}</h2>
        <p className="pr-price">{priceRange(lang, s.need)}</p>
        <p className="pr-time">{p.timeLabel}: {time}</p>
        <ul className="checks">
          {[o.low, x.high ?? o.high, o.fixed, o.month.replace("{price}", priceRange(lang, "support")), o.pay, o.refund].map((i) => <li key={i}>{i}</li>)}
        </ul>
        <div className="pr-start">
          <h3>{o.smallT}</h3>
          <p>{smallStep(lang)}</p>
        </div>
      </section>

      <section>
        <h2>{ui.faq}</h2>
        {[...x.faq, { q: o.ownQ, a: o.ownA }].map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </section>

      {read.length > 0 && (
        <section>
          <h2>{blogUi[lang]!.name}</h2>
          {read.map((a) => <p key={a}><a href={`${home}blog/${a}/`}>{articles[a].text[lang]!.h1}</a></p>)}
        </section>
      )}
      <section>
        <h2>{su.who}</h2>
        <ul className="pick">
          {s.niches.map((n) => <li key={n}><a className="chip" href={`${home}for/${n}/`}>{niches[n][lang].name}</a></li>)}
        </ul>
      </section>
      <section>
        <h2>{su.others}</h2>
        <ul className="pick">
          {serviceSlugs.filter((i) => i !== slug).map((i) => <li key={i}><a className="chip" href={`${home}services/${i}/`}>{services[i].text[lang].name}</a></li>)}
        </ul>
      </section>
      <p className="doc-foot">© {new Date().getFullYear()} {siteConfig.name}</p>
    </main>
  );
}
