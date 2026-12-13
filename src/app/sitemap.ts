import type { MetadataRoute } from "next";
import { portfolio } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...(portfolio.resume.printable
      ? [{ url: `${siteUrl}/resume`, changeFrequency: "monthly" as const, priority: 0.6 }]
      : []),
  ];
}
