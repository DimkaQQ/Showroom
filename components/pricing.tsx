"use client";

import { useEffect, useMemo, useState } from "react";
import pricing from "@/lib/pricing.json";
import { pricingText } from "@/lib/pricing-text";
import { Calculator } from "@/components/calculator";
import { homeText } from "@/lib/home-text";
import { moneyIn, offerText, priceRange, smallStep } from "@/lib/offer-text";
import { pathFor, type Lang } from "@/lib/i18n";

// Not from lib/services.ts: this component runs in the browser and would take all the texts with it.
const serviceByNeed: Record<string, string> = { site: "websites", bot: "telegram-bots", booking: "online-booking", system: "crm" };

type Region = "cis" | "intl";
const DEFAULT_REGION: Record<Lang, Region> = { en: "intl", de: "intl", fr: "intl", sk: "intl", cs: "intl", ru: "cis", kk: "cis" };
// Visitors from the EU see euros and dollars only: tenge and roubles tell them nothing.
const BOTH: Lang[] = ["ru", "kk", "en"];
const KEY = "mirelli.price";

// Indicative prices from lib/pricing.json, by region (Kazakhstan and CIS, or international) and currency.
// The default follows the page language; the choice is remembered in this browser.
export function Pricing({ lang }: { lang: Lang }) {
  const t = pricingText[lang];
  const [region, setRegion] = useState<Region>(DEFAULT_REGION[lang]);
  const [cur, setCur] = useState<string>(pricing.regions[DEFAULT_REGION[lang]].default);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return;
      const s = JSON.parse(raw) as { region?: Region; cur?: string };
      if (s.region && ((s.region === "cis" && BOTH.includes(lang)) || s.region === "intl")) {
        setRegion(s.region);
        const list = pricing.regions[s.region].currencies;
        setCur(s.cur && list.includes(s.cur) ? s.cur : pricing.regions[s.region].default);
      }
    } catch { /* storage may be unavailable; the defaults are fine */ }
  }, [lang]);

  const save = (r: Region, c: string) => { try { localStorage.setItem(KEY, JSON.stringify({ region: r, cur: c })); } catch { /* ignore */ } };
  const pickRegion = (r: Region) => { const c = pricing.regions[r].default; setRegion(r); setCur(c); save(r, c); };
  const pickCur = (c: string) => { setCur(c); save(region, c); };

  const money = useMemo(() => ({ format: moneyIn(lang, cur) }), [lang, cur]);
  const range = (id: string) => priceRange(lang, id, cur);
  const rows = pricing.items.filter((i) => i.id !== "start");

  return (
    <section className="sec pricing" id="pricing" aria-labelledby="pricing-h">
      <div className="wrap">
        <div className="head">
          <h1 id="pricing-h">{t.title}</h1>
          <p className="sub">{t.sub}</p>
        </div>

        <div className="pr-controls">
          {BOTH.includes(lang) && (
            <div className="seg" role="group" aria-label={t.regionLabel}>
              {(["cis", "intl"] as Region[]).map((r) => (
                <button key={r} type="button" className="chip" aria-pressed={region === r} onClick={() => pickRegion(r)}>{t.regions[r]}</button>
              ))}
            </div>
          )}
          <div className="seg" role="group" aria-label={t.currencyLabel}>
            {pricing.regions[region].currencies.map((c) => (
              <button key={c} type="button" className="chip" aria-pressed={cur === c} onClick={() => pickCur(c)}>{c}</button>
            ))}
          </div>
        </div>
        <p className="pr-note">{t.regionNote[region]}</p>

        <div className="pr-start">
          <h2>{t.startLabel}</h2>
          <p>{smallStep(lang, cur)}</p>
        </div>

        <ul className="pr-list">
          {rows.map((it) => (
            <li key={it.id} className="pr-row">
              <div className="pr-main">
                <h3>{serviceByNeed[it.id] ? <a href={`${pathFor(lang)}services/${serviceByNeed[it.id]}/`}>{t.items[it.id].title}</a> : t.items[it.id].title}</h3>
                <p>{t.items[it.id].text}</p>
              </div>
              <div className="pr-meta">
                <p className="pr-price">{range(it.id)}{it.id === "support" ? ` ${t.perMonth}` : ""}</p>
                {it.id !== "support" && <p className="pr-time">{t.timeLabel}: {t.times[it.time]}</p>}
              </div>
            </li>
          ))}
        </ul>

        <ul className="checks pr-why">
          {[offerText[lang].low, offerText[lang].high, t.note, offerText[lang].pay, offerText[lang].refund].map((x) => <li key={x}>{x}</li>)}
        </ul>
        <p className="pr-cta"><a className="btn btn-primary" href={`${pathFor(lang)}#contact`} data-from="price">{homeText[lang].cta}</a></p>

        <Calculator lang={lang} cur={cur} money={money} />
      </div>
    </section>
  );
}
