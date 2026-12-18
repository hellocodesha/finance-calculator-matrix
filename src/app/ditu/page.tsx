import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { calculators, pageMetadata, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata("/ditu", "站点地图", "浏览金融计算器矩阵的六款在线工具、隐私说明和网站地图。");

export default function SitemapPage() {
  return (
    <main>
      <PageShell>
        <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">站点地图</h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
          每个计算器都是独立页面。下面是目前可以打开的地址。
        </p>
        <ul className="mt-6 grid gap-2">
          <li>
            <Link
              href="/"
              className="block rounded-xl border border-line bg-card px-4 py-3 hover:border-cinnabar"
            >
              <span className="text-sm font-medium text-ink">首页</span>
              <span className="mt-1 block text-sm text-muted">六个计算器的入口。</span>
            </Link>
          </li>
          <li>
            <Link
              href="/yinsi"
              className="block rounded-xl border border-line bg-card px-4 py-3 hover:border-cinnabar"
            >
              <span className="text-sm font-medium text-ink">隐私说明</span>
              <span className="mt-1 block text-sm text-muted">计算数据和广告 Cookie。</span>
            </Link>
          </li>
          {calculators.map((tool) => (
            <li key={tool.slug}>
              <Link
                href={tool.href}
                className="block rounded-xl border border-line bg-card px-4 py-3 hover:border-cinnabar"
              >
                <span className="text-xs text-muted">{tool.category}</span>
                <span className="mt-1 block text-sm font-medium text-ink">{tool.name}</span>
                <span className="mt-1 block text-sm leading-6 text-muted">{tool.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">
          给搜索引擎的索引在{" "}
          <a href={absoluteUrl("/sitemap.xml")} className="text-ink underline decoration-line underline-offset-4">
            sitemap.xml
          </a>
          。
        </p>
      </PageShell>
    </main>
  );
}
