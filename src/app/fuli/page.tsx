import type { Metadata } from "next";
import Link from "next/link";
import { FuliCalculator } from "@/components/fuli/FuliCalculator";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { RelatedCalculators } from "@/components/RelatedCalculators";
import { toolJsonLd } from "@/lib/structured-data";
import { getCalculator, siteConfig, toolMetadata } from "@/lib/site";

const tool = getCalculator("fuli");

const guide =
  "复利是把已经产生的利息加进本金，下一期按新本金计息。本页把年利率拆到所选频率上：按年每年结息一次，按月每年 12 次，按日按 365 天。每年追加的金额在当年年末才放进去，当年不再计息，下一年才开始滚利。最终金额是本金和全部追加滚完年限后的数，总收益等于最终金额减去本金、再减去这些追加。同样的年利率，结息越勤，期末通常略高一点，但年限和利率比频率更要紧。曲线按你填写的数字逐年推演，不含申购费、税费和通胀，也不代表以后真能拿到这个收益率。";

export const metadata: Metadata = {
  ...toolMetadata(tool),
  title: "复利计算器｜本金定投与最终金额",
  keywords: ["复利计算器", "复利计算", "定投", "最终金额", "年利率"],
  openGraph: {
    title: "复利计算器｜本金定投与最终金额",
    description: tool.description,
    url: tool.href,
    locale: siteConfig.locale,
    type: "website",
    siteName: siteConfig.name,
  },
};

export default function FuliPage() {
  return (
    <main>
      <JsonLd data={toolJsonLd(tool)} />
      <PageShell
        after={
          <>
            <section aria-labelledby="fuli-guide">
              <h2 id="fuli-guide" className="text-lg font-semibold text-ink">
                复利和每年追加怎么理解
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
            <span className="text-ink">复利计算器</span>
          </nav>
          <p className="mt-4 text-xs tracking-[0.16em] text-cinnabar">理财</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            复利计算器
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
            填写本金、年利率、投资年限和每年追加金额，选择按年、按月或按日复利。最终金额、总收益和收益曲线会随输入更新。
          </p>
          <FuliCalculator />
        </article>
      </PageShell>
    </main>
  );
}
