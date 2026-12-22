import { Logo } from "@/components/logo";
import { LangMenu } from "@/components/lang-menu";
import { Pricing } from "@/components/pricing";
import { siteConfig } from "@/lib/data";
import { translations } from "@/lib/translations";
import { pathFor, type Lang } from "@/lib/i18n";

export function PricePage({ lang }: { lang: Lang }) {
  return (
    <>
      <div className="wrap">
        <nav className="doc-bar price-bar" aria-label="Primary">
          <a className="brand" href={pathFor(lang)} aria-label={siteConfig.name}><Logo size={40} /></a>
          <a href={pathFor(lang)}>← {translations[lang].privacy.back}</a>
          <LangMenu lang={lang} suffix="price/" />
        </nav>
      </div>
      <main><Pricing lang={lang} /></main>
      <footer className="foot"><div className="wrap"><p className="foot-note">© {new Date().getFullYear()} {siteConfig.name}</p></div></footer>
    </>
  );
}
