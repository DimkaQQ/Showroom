import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/blog";
import { articleLangs, articleSlugs, articles } from "@/lib/articles";
import { defaultLang, type Lang } from "@/lib/i18n";
import { metadataFor } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return articleSlugs.flatMap((article) => articleLangs(article).filter((l) => l !== defaultLang).map((lang) => ({ lang, article })));
}

const parse = (lang: string, article: string): Lang => {
  if (lang === defaultLang || !articles[article]?.text[lang as Lang]) notFound();
  return lang as Lang;
};

export function generateMetadata({ params }: { params: { lang: string; article: string } }): Metadata {
  return metadataFor(parse(params.lang, params.article), `blog/${params.article}`);
}

export default function Page({ params }: { params: { lang: string; article: string } }) {
  return <ArticlePage lang={parse(params.lang, params.article)} slug={params.article} />;
}
