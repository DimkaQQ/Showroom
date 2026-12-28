import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePage } from "@/components/service";
import { serviceSlugs } from "@/lib/services";
import { locales, defaultLang, type Lang } from "@/lib/i18n";
import { metadataFor } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.filter((l) => l !== defaultLang).flatMap((lang) => serviceSlugs.map((service) => ({ lang, service })));
}

const parse = (lang: string, service: string): Lang => {
  if (!(locales as readonly string[]).includes(lang) || lang === defaultLang || !serviceSlugs.includes(service)) notFound();
  return lang as Lang;
};

export function generateMetadata({ params }: { params: { lang: string; service: string } }): Metadata {
  return metadataFor(parse(params.lang, params.service), `services/${params.service}`);
}

export default function Page({ params }: { params: { lang: string; service: string } }) {
  return <ServicePage lang={parse(params.lang, params.service)} slug={params.service} />;
}
