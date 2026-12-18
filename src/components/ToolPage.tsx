import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { RelatedCalculators } from "@/components/RelatedCalculators";
import { toolJsonLd } from "@/lib/structured-data";
import type { Calculator } from "@/lib/site";

type ToolPageProps = {
  tool: Calculator;
};

export function ToolPage({ tool }: ToolPageProps) {
  return (
    <main>
      <JsonLd data={toolJsonLd(tool)} />
      <PageShell
        after={<RelatedCalculators slug={tool.slug} />}
      >
        <article>
          <nav aria-label="面包屑" className="text-sm text-muted">
            <Link href="/" className="hover:text-ink">
              首页
            </Link>
            <span aria-hidden="true" className="px-1.5">
              /
            </span>
            <span className="text-ink">{tool.name}</span>
          </nav>
          <p className="mt-4 text-xs tracking-[0.16em] text-cinnabar">{tool.category}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {tool.name}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{tool.description}</p>
          <section
            aria-label="计算区域"
            className="mt-6 rounded-2xl border border-line bg-card p-5 sm:p-6"
          >
            <h2 className="text-lg font-semibold text-ink">开始计算</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              表单和结果会放在这里。运算全部在浏览器里完成，输入的数字不会发到服务器。
            </p>
          </section>
        </article>
      </PageShell>
    </main>
  );
}
