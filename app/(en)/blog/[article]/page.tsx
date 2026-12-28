import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/blog";
import { articles, articleSlugs } from "@/lib/articles";
import { metadataFor } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return articleSlugs.filter((article) => articles[article].text.en).map((article) => ({ article }));
}

const valid = (s: string) => articles[s]?.text.en || notFound();

export function generateMetadata({ params }: { params: { article: string } }): Metadata {
  valid(params.article);
  return metadataFor("en", `blog/${params.article}`);
}

export default function Page({ params }: { params: { article: string } }) {
  valid(params.article);
  return <ArticlePage lang="en" slug={params.article} />;
}
