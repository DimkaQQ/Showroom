import { Logo } from "@/components/logo";
import { LangMenu } from "@/components/lang-menu";
import { projects, siteConfig } from "@/lib/data";
import { articles, articleLangs, articleSlugs, blogUi, fillText } from "@/lib/articles";
import { demoUrl, demoLang, shotOf } from "@/lib/demo-url";
import { homeText } from "@/lib/home-text";
import { nicheUi } from "@/lib/niches";
import { services } from "@/lib/services";
import { offerText } from "@/lib/offer-text";
import { pathFor, type Lang } from "@/lib/i18n";
import { translations } from "@/lib/translations";
import { articleJsonLd } from "@/lib/seo";

const written = (lang: Lang) => articleSlugs.filter((s) => articles[s].text[lang]);
const day = (lang: Lang, date: string) => new Intl.DateTimeFormat(lang === "en" ? "en-GB" : lang, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date));

function Bar({ lang, suffix, langs, back }: { lang: Lang; suffix: string; langs: Lang[]; back: { href: string; text: string } }) {
  return (
    <nav className="doc-bar" aria-label="Primary">
      <a className="brand" href={pathFor(lang)} aria-label={siteConfig.name}><Logo size={40} /></a>
      <a href={back.href}>← {back.text}</a>
      <LangMenu lang={lang} suffix={suffix} only={langs} />
    </nav>
  );
}

function List({ lang, slugs }: { lang: Lang; slugs: string[] }) {
  return (
    <ul className="posts">
      {slugs.map((s) => {
        const x = articles[s].text[lang]!;
        return (
          <li key={s}>
            <a href={`${pathFor(lang)}blog/${s}/`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shotOf(articles[s].demo, lang)} width={1200} height={750} alt="" loading="lazy" decoding="async" />
              <span>
                <strong>{x.h1}</strong>
                <small>{fillText(lang, x.lead)}</small>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function BlogIndex({ lang }: { lang: Lang }) {
  const b = blogUi[lang]!;
  return (
    <main className="doc case blog">
      <Bar lang={lang} suffix="blog/" langs={articleLangs()} back={{ href: pathFor(lang), text: nicheUi[lang].back }} />
      <h1>{b.name}</h1>
      <p className="case-lead">{b.lead}</p>
      <List lang={lang} slugs={written(lang)} />
      <p className="doc-foot">© {new Date().getFullYear()} {siteConfig.name}</p>
    </main>
  );
}

export function ArticlePage({ lang, slug }: { lang: Lang; slug: string }) {
  const a = articles[slug], x = a.text[lang]!, b = blogUi[lang]!, home = pathFor(lang), t = translations[lang];
  const others = written(lang).filter((s) => s !== slug).slice(0, 3);
  const project = projects.findIndex((p) => p.id === a.demo);
  const demoLabel = `${nicheUi[lang].demo}${lang !== "en" && demoLang(lang, a.demo) === "en" ? ` (${offerText[lang].demoEn})` : ""}`;
  return (
    <main className="doc case blog">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(lang, slug)) }} />
      <Bar lang={lang} suffix={`blog/${slug}/`} langs={articleLangs(slug)} back={{ href: `${home}blog/`, text: b.name }} />
      <article>
        <h1>{x.h1.split(/(Telegram-\S+)/).map((w) => (w.startsWith("Telegram-") ? <span key={w} className="nb">{w}</span> : w))}</h1>
        <p className="case-lead">{fillText(lang, x.lead)}</p>
        <div className="case-shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shotOf(a.demo, lang)} width={1200} height={750} alt={`${projects[project].name}: ${t.showroom.projects[project].tagline}`} decoding="async" />
          <p className="case-note">{t.case.sample}</p>
        </div>
        {x.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p?.map((p) => <p key={p}>{fillText(lang, p)}</p>)}
            {s.list && <ul className="checks">{s.list.map((i) => <li key={i}>{fillText(lang, i)}</li>)}</ul>}
            {s.after && <p>{fillText(lang, s.after)}</p>}
          </section>
        ))}
        <p className="case-cta">
          <a className="btn btn-primary" href={`${home}#contact`} data-need={a.need} data-from={slug}>{homeText[lang].cta}</a>{" "}
          <a className="btn" href={demoUrl(a.demo, lang)} target="_blank" rel="nofollow noopener noreferrer">{demoLabel}</a>
        </p>
        <script dangerouslySetInnerHTML={{ __html: `window.MQ_CTX=${JSON.stringify({ need: a.need })}` }} />
        <p className="blog-more">{b.about}: <a href={`${home}services/${a.service}/`}>{services[a.service].text[lang].name}</a></p>
        <p className="doc-date"><time dateTime={a.date}>{day(lang, a.date)}</time>, {siteConfig.name}</p>
      </article>
      {others.length > 0 && (
        <section>
          <h2>{b.more}</h2>
          <List lang={lang} slugs={others} />
        </section>
      )}
      <p className="doc-foot">© {new Date().getFullYear()} {siteConfig.name}</p>
    </main>
  );
}
