import type { Metadata } from "next";
import { BlogIndex } from "@/components/blog";
import { metadataFor } from "@/lib/seo";

export const metadata: Metadata = metadataFor("en", "blog");

export default function Page() {
  return <BlogIndex lang="en" />;
}
