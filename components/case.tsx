import { Logo } from "@/components/logo";
import { LangMenu } from "@/components/lang-menu";
import { projects, siteConfig } from "@/lib/data";
import { results } from "@/lib/results";
import { clientLine, clientsUi } from "@/lib/clients";
import { demoUrl, demoLang, shotOf, needOf } from "@/lib/demo-url";
import { offerText } from "@/lib/offer-text";
import { cases } from "@/lib/cases";
import { homeText } from "@/lib/home-text";
import { translations } from "@/lib/translations";
import { pathFor, locales, langName, type Lang } from "@/lib/i18n";
import { caseJsonLd } from "@/lib/seo";

export function CasePage({ lang, slug }: { lang: Lang; slug: string }) {
  const t = translations[lang];
  const i = projects.findIndex((p) => p.id === slug);
  const p = projects[i];
  const c = cases[slug][lang];
  const demo = demoUrl(p.id, lang);
  const result = results[slug]?.[lang] ?? results[slug]?.en;
  const client = clientLine(slug, lang);
  const others = projects.filter((x) => x.id !== slug);

  return (
    <main className="doc case">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(caseJsonLd(lang, slug)) }} />
      <nav className="doc-bar" aria-label="Primary">
        <a className="brand" href={pathFor(lang)} aria-label="Mirelli Studio"><Logo size={40} /></a>
        <a href={`${pathFor(lang)}#projects`}>← {t.case.back}</a>
        <LangMenu lang={lang} suffix={`work/${slug}/`} />
      </nav>

      <p className="case-meta">{t.showroom.projects[i].tagline}, {p.year}</p>
      <h1>{p.name}</h1>
      <p className="case-lead">{c.lead}</p>
      {(client || result) && (
        <div className="case-result">
          {client && <p><small>{clientsUi[lang].label}</small>{client}</p>}
          {result && <p><small>{offerText[lang].result}</small>{result}</p>}
        </div>
      )}

      <div className="case-shot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shotOf(slug, lang)} width={1200} height={750} alt={`${p.name}: ${t.showroom.projects[i].tagline}`} decoding="async" />
        <p className="case-note">{t.case.sample}</p>
      </div>

      <section>
        <h2>{t.case.what}</h2>
        <ul className="bullets">
          {c.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>{t.case.who}</h2>
        <p>{c.audience}</p>
      </section>

      <p className="case-cta">
        <a className="btn btn-primary" href={`${pathFor(lang)}#contact`} data-need={needOf[slug]} data-from={slug}>{homeText[lang].cta}</a>{" "}
        <a className="btn" href={demo} target="_blank" rel="nofollow noopener noreferrer">{t.case.tryDemo}{lang !== "en" && demoLang(lang, slug) === "en" ? ` (${offerText[lang].demoEn})` : ""}</a>
      </p>

      <section>
        <h2>{t.case.other}</h2>
        <ul className="bullets">
          {others.map((o) => (
            <li key={o.id}>
              <a href={`${pathFor(lang)}work/${o.id}/`}>{o.name}</a>
              {": "}
              {translations[lang].showroom.projects[projects.indexOf(o)].tagline}
            </li>
          ))}
        </ul>
      </section>
      <p className="doc-foot">© {new Date().getFullYear()} {siteConfig.name}</p>
    </main>
  );
}
