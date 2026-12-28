import type { MetadataRoute } from "next";
import { siteConfig, projects } from "@/lib/data";
import { locales, defaultLang, pathFor, hreflangs, type Lang } from "@/lib/i18n";
import { articleLangs, articleSlugs } from "@/lib/articles";
import { nicheSlugs } from "@/lib/niches";
import { serviceSlugs } from "@/lib/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (sub: string, priority: number, langs: readonly Lang[] = locales) => {
    const languages = hreflangs(siteConfig.url, sub, langs);
    return langs.map((l) => ({
      url: siteConfig.url + pathFor(l) + sub,
      priority: l === defaultLang ? priority : Math.round((priority - 0.1) * 10) / 10,
      alternates: { languages },
    }));
  };
  return [...page("", 1), ...serviceSlugs.flatMap((s) => page(`services/${s}/`, 0.9)), ...nicheSlugs.flatMap((n) => page(`for/${n}/`, 0.9)), ...projects.flatMap((p) => page(`work/${p.id}/`, 0.8)), ...page("blog/", 0.7, articleLangs()), ...articleSlugs.flatMap((s) => page(`blog/${s}/`, 0.8, articleLangs(s))), ...page("price/", 0.7), ...page("privacy/", 0.3)];
}
