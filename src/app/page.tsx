import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { ToolBrowser } from "@/components/ToolBrowser";
import { websiteJsonLd } from "@/lib/structured-data";

export default function HomePage() {
  return (
    <main>
      <JsonLd data={websiteJsonLd()} />
      <PageShell
        after={
          <section aria-labelledby="usage-title">
            <h2 id="usage-title" className="text-lg font-semibold text-ink">
              使用前知道这三件事
            </h2>
            <ol className="mt-3 grid gap-3">
              <li className="rounded-2xl border border-line bg-card px-4 py-4 text-sm leading-6 text-ink">
                <span className="font-mono text-xs text-cinnabar">01</span>
                <p className="mt-1">
                  点进任意卡片就是一个独立页面，地址可以直接发给别人或存进书签。
                </p>
              </li>
              <li className="rounded-2xl border border-line bg-card px-4 py-4 text-sm leading-6 text-ink">
                <span className="font-mono text-xs text-cinnabar">02</span>
                <p className="mt-1">
                  计算逻辑放在前端。服务器只负责把页面送过来，不接收你填的贷款额或工资。
                </p>
              </li>
              <li className="rounded-2xl border border-line bg-card px-4 py-4 text-sm leading-6 text-ink">
                <span className="font-mono text-xs text-cinnabar">03</span>
                <p className="mt-1">
                  结果是估算。利率口径、税档和公积金比例会变，正式决策前对照银行和税务机关的说明。
                </p>
              </li>
            </ol>
          </section>
        }
      >
        <section aria-labelledby="home-title">
          <p className="text-xs tracking-[0.18em] text-cinnabar">本地计算 · 六个常用工具</p>
          <h1
            id="home-title"
            className="mt-3 max-w-xl text-[1.75rem] font-semibold leading-tight tracking-tight text-ink sm:text-4xl"
          >
            把房贷、个税和复利算清楚
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
            每个计算器单独成页，方便收藏和搜索。计算在浏览器里完成，不用注册，金额也不会离开这台设备。
          </p>
        </section>
        <ToolBrowser />
      </PageShell>
    </main>
  );
}
