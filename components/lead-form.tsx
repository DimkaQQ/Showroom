"use client";

import { useEffect, useRef } from "react";

type MQ = { mount: (el: HTMLElement) => void };

// The contact form itself lives in widget/lead.js (one form for the site and for every demo). This puts it into the page.
export function LeadForm() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const go = () => {
      const mq = (window as unknown as { MQ?: MQ }).MQ;
      if (mq && !el.firstChild) mq.mount(el);
    };
    go();
    document.addEventListener("mq", go);
    return () => { document.removeEventListener("mq", go); el.textContent = ""; };
  }, []);
  return <div className="lead-form" ref={box} />;
}
