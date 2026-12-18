import type { Metadata } from "next";
import Link from "next/link";
import { GeshuiCalculator } from "@/components/geshui/GeshuiCalculator";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { RelatedCalculators } from "@/components/RelatedCalculators";
import { toolJsonLd } from "@/lib/structured-data";
import { getCalculator, siteConfig, toolMetadata } from "@/lib/site";

const tool = getCalculator("geshui");

const guide =
  "居民工资薪金并入综合所得计税。基本减除费用每月 5000 元、全年 60000 元。五险一金填个人缴纳部分，专项附加扣除按月填写，包括子女教育、继续教育、住房贷款利息或住房租金、赡养老人，以及 3 岁以下婴幼儿照护。这些项目减少应纳税所得额，计算到手收入时不要再扣一次。本页按 12 个月工资和扣除不变估算，税额等于应纳税所得额乘税率再减速算扣除数。到 2027 年 12 月 31 日，符合条件的全年一次性奖金可以并入综合所得，也可以单独计税：奖金除以 12 确定月度税率，再以奖金全额乘税率并减速算扣除数。同一笔奖金只能选一种，每人每年限一次。除以 12 后若刚过档，税额会跳升，两种结果都算过再留更低的。预扣和年度汇算可能有差别，申报以税务机关为准。";

export const metadata: Metadata = {
  ...toolMetadata(tool),
  title: "个税计算器｜年终奖单独计税",
  keywords: ["个税计算器", "个人所得税", "年终奖单独计税", "税后收入", "专项附加扣除"],
  openGraph: {
    title: "个税计算器｜年终奖单独计税",
    description: tool.description,
    url: tool.href,
    locale: siteConfig.locale,
    type: "website",
    siteName: siteConfig.name,
  },
};

export default function GeshuiPage() {
  return (
    <main>
      <JsonLd data={toolJsonLd(tool)} />
      <PageShell
        after={
          <>
            <section aria-labelledby="geshui-guide">
              <h2 id="geshui-guide" className="text-lg font-semibold text-ink">
                工资个税和年终奖怎么算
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
            <span className="text-ink">个税计算器</span>
          </nav>
          <p className="mt-4 text-xs tracking-[0.16em] text-cinnabar">税务</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            个税计算器
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
            填写月收入、五险一金和专项附加扣除，按综合所得税率表算出应缴个税和税后收入。年终奖可以比较单独计税和并入综合所得。
          </p>
          <GeshuiCalculator />
        </article>
      </PageShell>
    </main>
  );
}
