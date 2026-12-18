import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { siteConfig } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "金融计算器矩阵｜房贷、个税、工资与复利",
    template: "%s｜金融计算器矩阵",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "房贷计算器",
    "个税计算器",
    "工资计算器",
    "复利计算器",
    "贷款对比",
    "提前还贷",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: "金融计算器矩阵｜房贷、个税、工资与复利",
    description: siteConfig.description,
    url: "/",
  },
  robots: { index: true, follow: true },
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
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
