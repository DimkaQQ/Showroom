"use client";

import { useEffect } from "react";

const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));

// The motion layer. The page is complete without it (server-rendered text, plain grid layouts), and it only starts
// when the visitor has not asked for reduced motion. GSAP is loaded on demand.
export function Fx() {
  useEffect(() => {
    const closeMenus = (e: Event) => {
      document.querySelectorAll<HTMLDetailsElement>("details.lang-menu[open]").forEach((d) => {
        if (e.type === "keydown" ? (e as KeyboardEvent).key === "Escape" : !d.contains(e.target as Node)) d.open = false;
      });
    };
    document.addEventListener("click", closeMenus);
    document.addEventListener("keydown", closeMenus);

    // A link from another page (/#work) has to land on its section: once everything is loaded the page is lined up again,
    // and only then do links inside the page scroll smoothly.
    let lineUp = 0;
    const settle = () => {
      lineUp = window.setTimeout(() => {
        const id = location.hash.slice(1);
        const el = id && id !== "contact" ? document.getElementById(id) : null;
        const off = el ? Math.abs(el.getBoundingClientRect().top) : 0;
        if (el && off > 4 && off < innerHeight * 3) el.scrollIntoView();
        window.setTimeout(() => document.documentElement.classList.add("smooth"), 60);
      }, 120);
    };
    if (document.readyState === "complete") settle(); else window.addEventListener("load", settle);

    let disposed = false;
    let cleanup = () => {};
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduce) {
      Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, s]) => {
        if (disposed) return;
        const gsap = g.gsap;
        const ScrollTrigger = s.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);
        const root = document.documentElement;
        root.classList.add("motion");
        const listeners: [EventTarget, string, EventListener, AddEventListenerOptions?][] = [];
        const on = (t: EventTarget, ev: string, fn: EventListener, o?: AddEventListenerOptions) => { t.addEventListener(ev, fn, o); listeners.push([t, ev, fn, o]); };

        const mm = gsap.matchMedia();
        const ctx = gsap.context(() => {
          const bar = $("#top-bar");

          gsap.to("#progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.2 } });
          ScrollTrigger.create({
            start: 80, end: "max",
            onUpdate: (self) => { bar?.classList.toggle("solid", self.scroll() > 80); bar?.classList.toggle("hide", self.direction === 1 && self.scroll() > 600); },
          });

          // Hero: the text settles first, then the product rises into view
          gsap.from("#h1, .hero .lead, .hero .cta", { y: 28, opacity: 0.1, duration: 0.9, ease: "expo.out", stagger: 0.09 });
          gsap.from(".hero-vis img", { y: (i: number) => 60 + i * 70, opacity: 0.1, duration: 1.3, ease: "expo.out", delay: 0.25, stagger: 0.12 });

          // Product screens slide up a little inside their tiles as they enter: shows that the picture continues below
          $$(".dir-vis img").forEach((n) => gsap.from(n, { y: 90, ease: "none", scrollTrigger: { trigger: n.closest(".dir"), start: "top bottom", end: "top 25%", scrub: 0.6 } }));

          // Magnetic controls
          $$(".mag").forEach((b) => {
            const qx = gsap.quickTo(b, "x", { duration: 0.5, ease: "power3" }), qy = gsap.quickTo(b, "y", { duration: 0.5, ease: "power3" });
            on(b, "pointermove", ((e: PointerEvent) => { const r = b.getBoundingClientRect(); qx((e.clientX - (r.left + r.width / 2)) * 0.28); qy((e.clientY - (r.top + r.height / 2)) * 0.34); }) as EventListener);
            on(b, "pointerleave", () => { qx(0); qy(0); });
          });
        });

        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh);

        cleanup = () => {
          window.removeEventListener("load", refresh);
          listeners.forEach(([t, ev, fn, o]) => t.removeEventListener(ev, fn, o));
          mm.revert();
          ctx.revert();
          root.classList.remove("motion");
        };
      });
    }

    return () => {
      disposed = true;
      window.clearTimeout(lineUp);
      window.removeEventListener("load", settle);
      document.removeEventListener("click", closeMenus);
      document.removeEventListener("keydown", closeMenus);
      cleanup();
    };
  }, []);

  return null;
}
