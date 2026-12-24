"use client";

import { useEffect, useState } from "react";
import pricing from "@/lib/pricing.json";
import { calcText } from "@/lib/calc-text";
import { homeText } from "@/lib/home-text";
import { pricingText } from "@/lib/pricing-text";
import { pathFor, type Lang } from "@/lib/i18n";

// Typical tasks per sector (indexes into calcText.tasks). Presets only pre-tick; everything stays editable.
const PRESETS: number[][] = [[0, 2, 5], [0, 4, 7], [1, 3, 5], [1, 2, 3], [8, 3, 7], [1, 6]];
// The last task is about lessons, so only schools see it; stock and drivers are not for schools.
const SCHOOL = 4;
const tasksOf = (sector: number) => (sector === SCHOOL ? [8, 3, 7, 0, 4, 1, 6] : [0, 1, 2, 3, 4, 5, 6, 7]);
// What such a business usually orders (ids from lib/pricing.json): the price it is compared with.
const ORDERS = ["booking", "booking", "system", "system", "bot", "booking"];
// A first guess for the cost of a working hour; the visitor changes it.
const HOURLY: Record<string, number> = { KZT: 2000, RUB: 600, EUR: 25, USD: 27 };
const HOURLY_EUR: Partial<Record<Lang, number>> = { de: 35, fr: 35, sk: 18, cs: 18 };
const hourOf = (lang: Lang, cur: string) => (cur === "EUR" && HOURLY_EUR[lang]) || HOURLY[cur] || 25;
const DEFAULT_H = 5;
const HALF = 0.5;
const WEEKS = 52 / 12;
const num = (v: string) => { const n = Number(v.replace(",", ".")); return Number.isFinite(n) && n >= 0 ? n : 0; };

export function Calculator({ lang, cur, money }: { lang: Lang; cur: string; money: { format: (n: number) => string } }) {
  const c = calcText[lang];
  const [sector, setSector] = useState(-1);
  const [hours, setHours] = useState<Record<number, number>>({});
  const [hourly, setHourly] = useState(hourOf(lang, cur));
  const [loss, setLoss] = useState(0);
  useEffect(() => { setHourly(hourOf(lang, cur)); }, [lang, cur]);

  const pick = (i: number) => {
    setSector(i);
    const h: Record<number, number> = {};
    PRESETS[i].forEach((t) => { h[t] = DEFAULT_H; });
    setHours(h);
  };
  const toggle = (t: number) => setHours((p) => { const n = { ...p }; if (t in n) delete n[t]; else n[t] = DEFAULT_H; return n; });

  const weekly = Object.values(hours).reduce((a, b) => a + b, 0);
  const monthHours = weekly * WEEKS;
  const cost = monthHours * hourly + loss;
  const freed = cost * HALF;
  const back = monthHours * HALF;
  const order = ORDERS[Math.max(0, sector)];
  const [pa, pb] = (pricing.items.find((i) => i.id === order)!.prices as Record<string, number[]>)[cur];
  const hasData = Object.keys(hours).length > 0;
  const m1 = freed > 0 ? Math.max(1, Math.round(pa / freed)) : 0;
  const m2 = freed > 0 ? Math.max(1, Math.round(pb / freed)) : 0;

  // Goes into the message and the request, so that the first answer can already use it.
  useEffect(() => {
    (window as unknown as { MQ_CTX?: object }).MQ_CTX = sector >= 0 ? { brand: sector === c.sectors.length - 1 ? "" : c.sectors[sector], need: order, extra: hasData ? `${c.outHours}: ${Math.round(monthHours)}. ${c.outCost}: ${money.format(Math.round(cost))}` : "" } : undefined;
  }, [sector, order, hasData, monthHours, cost, c, money]);

  return (
    <div className="calc" aria-labelledby="calc-h">
      <h3 id="calc-h">{c.title}</h3>
      <p className="sub">{c.sub}</p>

      <p className="calc-q">{c.sectorQ}</p>
      <div className="seg calc-sectors" role="group" aria-label={c.sectorQ}>
        {c.sectors.map((s, i) => (
          <button key={i} type="button" className="chip" aria-pressed={sector === i} onClick={() => pick(i)}>{s}</button>
        ))}
      </div>

      {sector >= 0 && <>
      <p className="calc-q">{c.tasksQ}</p>
      <p className="calc-hint">{c.hourHint}</p>
      <ul className="calc-tasks">
        {tasksOf(sector).map((t) => {
          const label = c.tasks[t];
          const on = t in hours;
          return (
            <li key={t} className={on ? "on" : ""}>
              <label className="calc-check">
                <input type="checkbox" checked={on} onChange={() => toggle(t)} />
                <span>{label}</span>
              </label>
              {on && (
                <label className="calc-h">
                  <input className="tx" inputMode="decimal" aria-label={`${label}: ${c.perWeek}`} value={hours[t]} onChange={(e) => setHours((p) => ({ ...p, [t]: Math.min(168, num(e.target.value)) }))} />
                  <span>{c.perWeek}</span>
                </label>
              )}
            </li>
          );
        })}
      </ul>

      <div className="calc-grid">
        <label><span>{c.hourly} ({cur})</span><input className="tx" inputMode="decimal" value={hourly} onChange={(e) => setHourly(num(e.target.value))} /></label>
        <label><span>{c.lossLabel} ({cur})</span><input className="tx" inputMode="decimal" value={loss} onChange={(e) => setLoss(num(e.target.value))} /><small>{c.lossHint}</small></label>
      </div>
      </>}

      {hasData ? (
        <>
          <div className="calc-out" aria-live="polite">
            <div><p className="calc-k">{c.outHours}</p><p className="calc-v">{Math.round(monthHours)}</p></div>
            <div><p className="calc-k">{c.outCost}</p><p className="calc-v">{money.format(Math.round(cost))}</p></div>
            <div><p className="calc-k">{c.outFreed}</p><p className="calc-v acc">{money.format(Math.round(freed))}</p></div>
            <div><p className="calc-k">{c.outHoursFree}</p><p className="calc-v acc">{Math.round(back)}</p></div>
          </div>
          <p className="calc-note">
            {c.compare} {pricingText[lang].items[order].title}, {money.format(pa)} - {money.format(pb)}.
            {m1 > 0 && <> {c.payback} {m1 === m2 ? m1 : `${m1}-${m2}`} {c.months}.</>}
          </p>
          <p className="pr-cta"><a className="btn btn-primary" href={`${pathFor(lang)}#contact`} data-need={order} data-from="calc">{homeText[lang].cta}</a></p>
        </>
      ) : (
        <p className="calc-note calc-empty">{c.empty}</p>
      )}
      <p className="calc-note">{c.disclaimer}</p>
    </div>
  );
}
