import type { MetadataRoute } from "next";
import { isDemo, siteUrl } from "@/config/env";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isDemo) return [];
  const pages = [
    "",
    ...site.nav.map((l) => l.href),
    ...(site.booking.url ? [] : ["/book"]),
    "/privacy",
  ];
  return pages.map((path) => ({ url: `${siteUrl}${path}` }));
}
