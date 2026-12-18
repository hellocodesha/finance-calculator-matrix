import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { ToolBrowser } from "@/components/ToolBrowser";
import { websiteJsonLd } from "@/lib/structured-data";
import { pageMetadata, siteConfig } from "@/lib/site";

export const metadata = pageMetadata("/", siteConfig.title, siteConfig.description);

export default function HomePage() {
  return (
    <main>
      <JsonLd data={websiteJsonLd()} />
      <PageShell>
        <section aria-labelledby="home-title">
          <h1 id="home-title" className="text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
            在线金融计算器
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
            算房贷月供、税后工资和复利收益。六款工具均可免费使用，输入的金额在浏览器内计算，无需注册。
          </p>
        </section>
        <ToolBrowser />
        <section className="mt-10 max-w-3xl space-y-5 text-sm leading-7 text-muted [&_a]:text-cinnabar [&_a]:underline [&_a]:underline-offset-4">
          <h2 className="text-xl font-semibold text-ink">从哪里开始算？</h2>
          <div>
            <h3 className="font-semibold text-ink">准备买房，想知道每月要还多少钱</h3>
            <p>先用<Link href="/fangdai">房贷计算器</Link>查看首月还款和每月明细。如果银行给了两套利率或期限，打开<Link href="/loan-compare">贷款对比计算器</Link>，同时看月供和总利息。已经还了一段时间，想多还一笔本金，可以试算<Link href="/prepayment">提前还款能省多少利息</Link>。</p>
          </div>
          <div>
            <h3 className="font-semibold text-ink">每月工资一样，为什么到手金额会变？</h3>
            <p>累计应纳税所得额跨过税率档位时，月度预扣税额可能变化。用<Link href="/salary">工资计算器</Link>估算月均收入，再到<Link href="/geshui">个税计算器</Link>逐月核对预扣明细，也能单独比较年终奖。</p>
          </div>
          <div>
            <h3 className="font-semibold text-ink">每年多存一笔钱，十年后有多少？</h3>
            <p>在<Link href="/fuli">复利计算器</Link>中把每年追加金额先填 0，再换成计划存下的金额。比较两次的总收益，就能把新增本金和它带来的收益分开。</p>
          </div>
        </section>
      </PageShell>
    </main>
  );
}
