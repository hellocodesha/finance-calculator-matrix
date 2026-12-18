import { absoluteUrl, calculators, siteConfig, type Calculator } from "@/lib/site";

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        inLanguage: "zh-CN",
      },
      {
        "@type": "CollectionPage",
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        inLanguage: "zh-CN",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: calculators.map((tool, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: tool.name,
            url: absoluteUrl(tool.href),
            description: tool.blurb,
          })),
        },
      },
    ],
  };
}

export function toolJsonLd(tool: Calculator) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: tool.name,
        url: absoluteUrl(tool.href),
        description: tool.description,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        inLanguage: "zh-CN",
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "CNY",
        },
        browserRequirements: "需要启用 JavaScript。计算在浏览器本地完成。",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "首页",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: tool.name,
            item: absoluteUrl(tool.href),
          },
        ],
      },
    ],
  };
}
