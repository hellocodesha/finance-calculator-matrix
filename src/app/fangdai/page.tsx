import type { Metadata } from "next";
import Link from "next/link";
import { FangdaiCalculator } from "@/components/fangdai/FangdaiCalculator";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { RelatedCalculators } from "@/components/RelatedCalculators";
import { toolJsonLd } from "@/lib/structured-data";
import { getCalculator, siteConfig, toolMetadata } from "@/lib/site";

const tool = getCalculator("fangdai");

const guide =
  "等额本息计算把本金和利息摊进每一期。利率不变时月供固定，便于安排每月开支；前期利息占比高，本金下降慢，总利息也更高。等额本金每月偿还相同本金，利息按剩余本金计算，月供逐期减少，总利息通常更低，但前几年还款更多。商业房贷利率一般写成相应期限 LPR 加减基点。超过五年多参考五年期以上 LPR，五年及以内多参考一年期 LPR。10 个基点等于上浮或下浮 0.10 个百分点。合同常约定每年重定价一次，之后剩余期数按新利率重算月供。本页按你填写的执行利率一次算完全部期数，用来比较两种还款方式，或在加点变化后先看月供和总利息。试算不含评估费、担保费和提前还款补偿，实际结果以贷款合同为准。";

export const metadata: Metadata = {
  ...toolMetadata(tool),
  title: "房贷计算器｜等额本息计算",
  keywords: ["房贷计算器", "等额本息计算", "等额本金", "房贷月供", "LPR"],
  openGraph: {
    title: "房贷计算器｜等额本息计算",
    description: tool.description,
    url: tool.href,
    locale: siteConfig.locale,
    type: "website",
    siteName: siteConfig.name,
  },
};

export default function FangdaiPage() {
  return (
    <main>
      <JsonLd data={toolJsonLd(tool)} />
      <PageShell
        after={
          <>
            <section aria-labelledby="fangdai-guide">
              <h2 id="fangdai-guide" className="text-lg font-semibold text-ink">
                等额本息和等额本金怎么理解
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted">{guide}</p>
            </section>
            <RelatedCalculators slug={tool.slug} />
          </>
        }
      >
        <article>
          <nav aria-label="面包屑" className="text-sm text-muted">
            <Link href="/" className="hover:text-ink">
              首页
            </Link>
            <span aria-hidden="true" className="px-1.5">
              /
            </span>
            <span className="text-ink">房贷计算器</span>
          </nav>
          <p className="mt-4 text-xs tracking-[0.16em] text-cinnabar">购房</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            房贷计算器
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
            做等额本息计算，或换成等额本金。填写贷款总额、年限和年利率后，月供、总利息、总还款额和还款计划会马上更新。
          </p>
          <FangdaiCalculator />
        </article>
      </PageShell>
    </main>
  );
}
