import type { MetadataRoute } from "next";
import { absoluteUrl, calculators } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...calculators.map((tool) => tool.href), "/ditu", "/yinsi"]
    .map((path) => ({ url: absoluteUrl(path) }));
}
