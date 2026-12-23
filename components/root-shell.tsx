import { Onest, JetBrains_Mono } from "next/font/google";
import "@/app/globals.css";
import type { Lang } from "@/lib/i18n";

// Latin-script pages load only the Latin subsets; Russian also gets Cyrillic (so nothing Cyrillic is preloaded elsewhere).
const onestLatin = Onest({ subsets: ["latin"], variable: "--font-text", display: "swap" });
const onestCyr = Onest({ subsets: ["latin", "cyrillic", "cyrillic-ext"], variable: "--font-text", display: "swap" });
const monoLatin = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });
const monoCyr = JetBrains_Mono({ subsets: ["latin", "cyrillic"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

// Flags that scripts work; everything on the page is readable without it.
const boot = `document.documentElement.classList.add("js")`;

export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const [text, mono] = lang === "ru" || lang === "kk" ? [onestCyr, monoCyr] : [onestLatin, monoLatin];
  return (
    <html lang={lang} className={`${text.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        {children}
        {/* the contact form and the visit statistics: widget/, built by tools/build-widget.mjs */}
        <script defer src="/lead.js" />
      </body>
    </html>
  );
}
