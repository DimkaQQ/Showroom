import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogIndex } from "@/components/blog";
import { articleLangs } from "@/lib/articles";
import { defaultLang, type Lang } from "@/lib/i18n";
import { metadataFor } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return articleLangs().filter((l) => l !== defaultLang).map((lang) => ({ lang }));
}

const parse = (lang: string): Lang => {
  if (lang === defaultLang || !(articleLangs() as string[]).includes(lang)) notFound();
  return lang as Lang;
};

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  return metadataFor(parse(params.lang), "blog");
}

export default function Page({ params }: { params: { lang: string } }) {
  return <BlogIndex lang={parse(params.lang)} />;
}
