import type { Metadata } from "next";
import { PricePage } from "@/components/price";
import { metadataFor } from "@/lib/seo";

export const metadata: Metadata = metadataFor("en", "price");

export default function Page() {
  return <PricePage lang="en" />;
}
