import type { Metadata, Viewport } from "next";
import { AdSenseScript } from "@/components/AdSenseScript";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { adsenseClient } from "@/lib/ads";
import { siteConfig } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.GITHUB_PAGES === "1" ? "https://hellocodesha.github.io/finance-calculator-matrix/" : siteConfig.url),
  title: { default: siteConfig.title, template: "%s｜金融计算器矩阵" },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  verification: process.env.VERCEL_ENV === "production" ? {
    google: "csCslCIY9eeA0_ZmssjBaZgUvW2knGzWQJCQgqZ7ewE",
  } : undefined,
  ...(adsenseClient ? { other: { "google-adsense-account": adsenseClient } } : {}),
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f6f8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <AdSenseScript />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
