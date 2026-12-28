import { projects, siteConfig } from "@/lib/data";
import { translations } from "@/lib/translations";
import { supportLine } from "@/lib/hybrid";
import icons from "@/widget/icons.json";
import formText from "@/widget/text.json";
import { homeText } from "@/lib/home-text";
import { demoUrl, demoLang } from "@/lib/demo-url";
import { pathFor, type Lang } from "@/lib/i18n";
import { Fx } from "@/components/fx";
import { Eggs } from "@/components/eggs";
import { Logo } from "@/components/logo";
import { LangMenu } from "@/components/lang-menu";
import { LeadForm } from "@/components/lead-form";
import { clients, clientsUi } from "@/lib/clients";
import { Palette } from "@/components/palette";
import { pricingText } from "@/lib/pricing-text";
import { offerText, smallStep } from "@/lib/offer-text";
import { testimonials } from "@/lib/testimonials";
import { jsonLdFor } from "@/lib/seo";
import { niches, nicheUi, nicheSlugs } from "@/lib/niches";
import { services, serviceSlugs, serviceUi } from "@/lib/services";
import { blogUi } from "@/lib/articles";

type T = (typeof translations)[Lang];

// Real screenshots of the demos, made by tools/shoot-home.mjs in the language the demo opens in.
function Shot({ name, lang, alt = "", eager }: { name: string; lang: Lang; alt?: string; eager?: boolean }) {
  const phone = name.endsWith("-phone");
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/home/${name}-${demoLang(lang)}.webp`} width={phone ? 640 : 1500} height={phone ? 1223 : 1234} alt={alt} loading={eager ? undefined : "lazy"} decoding="async" className={phone ? "ph" : "dk"} />
  );
}

export function Home({ lang }: { lang: Lang }) {
  const t = translations[lang];
  return (
    <>
      <a className="skip" href="#main">{t.nav.skip}</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFor(lang)) }} />
      <div id="progress" aria-hidden="true" />
      <TopBar lang={lang} />
      <Hero lang={lang} />
      <main id="main" tabIndex={-1}>
        <Work lang={lang} t={t} />
        <Custom lang={lang} t={t} />
        <Quotes lang={lang} />
        <Process lang={lang} />
        <Faq lang={lang} />
        <Contact lang={lang} t={t} />
      </main>
      <Footer lang={lang} t={t} />
      <Fx />
      <Palette lang={lang} />
      <Eggs lang={lang} />
    </>
  );
}

function TopBar({ lang }: { lang: Lang }) {
  const h = homeText[lang];
  return (
    <header className="top" id="top-bar" data-topbar>
      <div className="wrap">
        <a className="brand" href={pathFor(lang)} aria-label={siteConfig.name}>
          <Logo size={34} />
          <span>{siteConfig.name}</span>
        </a>
        <nav className="nav" aria-label="Primary">
          <a href="#work">{h.nav.work}</a>
          <a href="#services">{h.nav.custom}</a>
          <a href="#process">{h.nav.process}</a>
          <a href={`${pathFor(lang)}price/`}>{pricingText[lang].nav}</a>
          <a href="#faq">{h.nav.faq}</a>
        </nav>
        <a className="btn btn-primary mag top-cta" href="#contact">{h.cta}</a>
        <LangMenu lang={lang} />
      </div>
    </header>
  );
}

function Hero({ lang }: { lang: Lang }) {
  const h = homeText[lang];
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <h1 id="h1">
          {h.h1[0]} <span>{h.h1[1]}</span>
        </h1>
        <p className="lead">{h.lead}</p>
        <div className="cta">
          <a className="btn btn-primary mag" href="#contact">{h.cta}</a>
          <a className="btn mag" href="#work">{h.see}</a>
        </div>
        <div className="hero-vis" aria-hidden="true">
          <Shot name="restaurant-money" lang={lang} eager />
          <Shot name="restaurant-phone" lang={lang} eager />
        </div>
      </div>
    </header>
  );
}

function Work({ lang, t }: { lang: Lang; t: T }) {
  const w = homeText[lang].work;
  const links = (id: string, title: string) => (
    <p className="dir-links">
      <a className="btn btn-inv" href={demoUrl(id, lang)} target="_blank" rel="nofollow noopener noreferrer">
        {t.showroom.explore}<span className="sr-only">: {title}</span>
      </a>
      <a className="textlink" href={`${pathFor(lang)}work/${id}/`}>
        {t.showroom.caseStudy}<span className="sr-only">: {title}</span>
      </a>
    </p>
  );
  return (
    <section className="sec work" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <div className="head">
          <h2 id="work-h">{w.title}</h2>
          <p className="sub">{w.sub}</p>
          <ul className="pick" aria-label={offerText[lang].pick}>
            {nicheSlugs.map((s) => <li key={s}><a className="chip" href={`${pathFor(lang)}for/${s}/`}>{niches[s][lang].name}</a></li>)}
            <li><a className="chip" href="#services">{offerText[lang].other}</a></li>
          </ul>
        </div>
        <div className="dirs">
          <article className="dir dir-wide" id="restaurant">
            <div className="dir-text">
              <h3>{w.rest.t}</h3>
              <p>{w.rest.d}</p>
              {links("restaurant", w.rest.t)}
              <p className="soon">{w.rest.soon}</p>
            </div>
            <div className="dir-vis"><Shot name="restaurant-desk" lang={lang} alt={`${w.demoAlt}: ${w.rest.t}`} /></div>
          </article>
          <article className="dir dir-b" id="botfactory">
            <div className="dir-text">
              <h3>{w.tg.t}</h3>
              <p>{w.tg.d}</p>
              {links("botfactory", w.tg.t)}
            </div>
            <div className="dir-vis"><Shot name="botfactory-phone" lang={lang} alt={`${w.demoAlt}: ${w.tg.t}`} /></div>
          </article>
          <article className="dir dir-a" id="garage">
            <div className="dir-text">
              <h3>{w.service.t}</h3>
              <p>{w.service.d}</p>
              {links("garage", w.service.t)}
            </div>
            <div className="dir-vis"><Shot name="garage-desk" lang={lang} alt={`${w.demoAlt}: ${w.service.t}`} /></div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Custom({ lang, t }: { lang: Lang; t: T }) {
  const c = homeText[lang].custom;
  return (
    <section className="sec custom" id="services" aria-labelledby="custom-h">
      <div className="wrap">
        <div className="head">
          <h2 id="custom-h">{c.title}</h2>
          <p className="sub">{c.text}</p>
          <ul className="pick" aria-label={serviceUi[lang].label}>
            {serviceSlugs.map((s) => <li key={s}><a className="chip" href={`${pathFor(lang)}services/${s}/`}>{services[s].text[lang].name}</a></li>)}
          </ul>
        </div>
        <ul className="caps">
          {c.list.map((x) => (
            <li key={x.t}>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </li>
          ))}
        </ul>
        <article className="proof" id="dizeltrade">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/home/depot.webp" width={1400} height={869} alt="" loading="lazy" decoding="async" />
          <div className="proof-in">
            <div>
              <h3>{c.caseTitle}</h3>
              <p>{c.caseText}</p>
              <a className="textlink" href={`${pathFor(lang)}work/dizeltrade/`}>{t.showroom.caseStudy}<span className="sr-only">: DizelTrade</span></a>
            </div>
            <dl>
              <div><dd>40%</dd><dt>{c.faster}</dt></div>
              <div><dd>60%</dd><dt>{c.less}</dt></div>
            </dl>
          </div>
        </article>
        <div className="clients">
          <h3>{clientsUi[lang].title}</h3>
          <ul>
            {Object.keys(clients).map((id) => {
              const x = clients[id][lang];
              return (
                <li key={id}>
                  <h4>{x.name}</h4>
                  <p>{x.text.charAt(0).toUpperCase() + x.text.slice(1)}</p>
                  <a className="textlink" href={`${pathFor(lang)}work/${id}/`}>{t.showroom.caseStudy}<span className="sr-only">: {x.name}</span></a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Quotes({ lang }: { lang: Lang }) {
  if (testimonials.length === 0) return null;
  return (
    <section className="sec why" aria-label="Clients">
      <div className="wrap quotes">
        {testimonials.map((q) => (
          <figure key={q.name}>
            <blockquote>{q.quote[lang]}</blockquote>
            <figcaption>{q.name}, {q.role}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Process({ lang }: { lang: Lang }) {
  const p = homeText[lang].process;
  return (
    <section className="sec how" id="process" aria-labelledby="process-h">
      <div className="wrap how-in">
        <h2 id="process-h">{p.title}</h2>
        <ol>
          {p.steps.map((s) => (
            <li key={s.t}>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
          <li className="small">
            <h3>{offerText[lang].smallT}</h3>
            <p>{smallStep(lang)}</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

// The last sentence of the first answer points to the price page: it is the link.
function PriceAnswer({ text, href }: { text: string; href: string }) {
  const cut = text.lastIndexOf(". ") + 2;
  return <>{text.slice(0, cut)}<a href={href}>{text.slice(cut)}</a></>;
}

function Faq({ lang }: { lang: Lang }) {
  const f = homeText[lang].faq;
  return (
    <section className="sec faq" id="faq" aria-labelledby="faq-h">
      <div className="wrap">
        <h2 id="faq-h">{f.title}</h2>
        <div className="faq-list">
          {f.items.map((x, i) => (
            <details key={x.q} className="faq-item">
              <summary>{x.q}</summary>
              <p>{i ? x.a : <PriceAnswer text={x.a} href={`${pathFor(lang)}price/`} />}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const Ico = ({ d }: { d: string }) => <svg className="ico-fill" viewBox="0 0 256 256" aria-hidden="true"><path d={d} /></svg>;

// WhatsApp opens with a greeting already typed, as from the form.
const waLink = (lang: Lang) => `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(formText[lang].hi)}`;
// 77073636369 -> +7 707 363 63 69
const phoneOf = (n: string) => "+" + n.replace(/^(7)(\d{3})(\d{3})(\d{2})(\d{2})$/, "$1 $2 $3 $4 $5");
const tgLink = (lang: Lang) => `${siteConfig.telegramBot}?start=${lang}`;

function Contact({ lang, t }: { lang: Lang; t: T }) {
  return (
    <section className="sec contact" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <h2 id="contact-h">{t.contact.title}</h2>
        <div className="contact-body">
          <div className="contact-info">
            <p>{t.contact.description}</p>
            <div className="direct">
              {siteConfig.whatsapp && <a className="btn btn-inv" href={waLink(lang)} target="_blank" rel="noopener noreferrer"><Ico d={icons.whatsapp} />WhatsApp</a>}
              <a className={siteConfig.whatsapp ? "btn" : "btn btn-inv"} href={tgLink(lang)} target="_blank" rel="me noopener noreferrer"><Ico d={icons.telegram} />Telegram</a>
            </div>
            {siteConfig.whatsapp && <p className="support">WhatsApp: <a href={waLink(lang)} target="_blank" rel="noopener noreferrer">{phoneOf(siteConfig.whatsapp)}</a></p>}
            <p className="support"><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p>
            <p className="support">{supportLine[lang]} <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a></p>
            <p className="support"><a href={`${pathFor(lang)}privacy/#legal`}>{offerText[lang].legal}</a></p>
          </div>
          <LeadForm />
        </div>
      </div>
    </section>
  );
}

function Footer({ lang, t }: { lang: Lang; t: T }) {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-cols">
          <nav aria-label={serviceUi[lang].label}>
            <p className="for-label">{serviceUi[lang].label}</p>
            <ul>
              {serviceSlugs.map((s) => (
                <li key={s}><a href={`${pathFor(lang)}services/${s}/`}>{services[s].text[lang].name}</a></li>
              ))}
            </ul>
          </nav>
          <nav aria-label={nicheUi[lang].others}>
            <p className="for-label">{nicheUi[lang].label}</p>
            <ul>
              {nicheSlugs.map((s) => (
                <li key={s}><a href={`${pathFor(lang)}for/${s}/`}>{niches[s][lang].name}</a></li>
              ))}
            </ul>
          </nav>
          <nav id="projects" aria-label={homeText[lang].projects}>
            <p className="for-label">{homeText[lang].projects}</p>
            <ul className="two">
              {projects.map((p, i) => (
                <li key={p.id}><a href={`${pathFor(lang)}work/${p.id}/`}>{p.name}<small>{t.showroom.projects[i].tagline}</small></a></li>
              ))}
            </ul>
          </nav>
          <nav aria-label={siteConfig.name}>
            <p className="for-label">{siteConfig.name}</p>
            <ul>
              <li><a href={`${pathFor(lang)}price/`}>{pricingText[lang].nav}</a></li>
              {blogUi[lang] && <li><a href={`${pathFor(lang)}blog/`}>{blogUi[lang]!.name}</a></li>}
              <li><a href={`${pathFor(lang)}privacy/`}>{t.footer.privacy}</a></li>
              {siteConfig.whatsapp && <li><a href={waLink(lang)} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>}
              <li><a href={tgLink(lang)} target="_blank" rel="noopener noreferrer">Telegram</a></li>
              <li><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
            </ul>
          </nav>
        </div>
        <p className="foot-note"><span data-egg-year>© {new Date().getFullYear()}</span> {siteConfig.name}. {t.footer.rights}</p>
      </div>
    </footer>
  );
}
