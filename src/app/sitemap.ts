import type { MetadataRoute } from "next";
import { absoluteUrl, calculators } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/ditu"),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    ...calculators.map((tool) => ({
      url: absoluteUrl(tool.href),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
