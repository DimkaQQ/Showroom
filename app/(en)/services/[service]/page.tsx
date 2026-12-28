import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePage } from "@/components/service";
import { serviceSlugs } from "@/lib/services";
import { metadataFor } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((service) => ({ service }));
}

const valid = (s: string) => serviceSlugs.includes(s) || notFound();

export function generateMetadata({ params }: { params: { service: string } }): Metadata {
  valid(params.service);
  return metadataFor("en", `services/${params.service}`);
}

export default function Page({ params }: { params: { service: string } }) {
  valid(params.service);
  return <ServicePage lang="en" slug={params.service} />;
}
