import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("/yinsi", "隐私说明", "了解金融计算器如何在浏览器内处理金额，以及如何管理 Google 广告 Cookie 和个性化设置。");

export default function PrivacyPage() {
  return (
    <main>
      <PageShell>
        <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">隐私说明</h1>
        <div className="mt-4 max-w-2xl space-y-4 text-base leading-7 text-muted">
          <p>这个网站没有账号。房贷、个税、工资和复利的数字在浏览器里计算，页面不会把你填的金额提交到服务器。</p>
          <p>
            本站接入 Google AdSense。Google 及其合作伙伴可能依据你访问本站或其他网站的情况，使用 Cookie 或类似技术选择广告、统计展示和点击。你可以在浏览器中限制第三方 Cookie，或前往 <a className="text-ink underline" href="https://myadcenter.google.com/">Google 广告中心</a> 管理个性化广告。
          </p>
          <p>
            Google 对广告 Cookie 的说明见{" "}
            <a
              href="https://policies.google.com/technologies/ads"
              className="text-ink underline decoration-line underline-offset-4"
            >
              policies.google.com/technologies/ads
            </a>
            。
          </p>
        </div>
      </PageShell>
    </main>
  );
}
