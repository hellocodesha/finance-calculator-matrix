import type { ReactNode } from "react";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { RelatedCalculators } from "@/components/RelatedCalculators";
import { toolJsonLd } from "@/lib/structured-data";
import { guides } from "@/lib/guides";
import type { Calculator } from "@/lib/site";

export function ToolPage({ tool, children }: { tool: Calculator; children: ReactNode }) {
  const guide = guides[tool.slug];
  return (
    <main>
      <JsonLd data={toolJsonLd(tool)} />
      <PageShell after={
        <>
          <section aria-labelledby="worked-example" className="max-w-3xl text-base leading-7 text-muted">
            <h2 id="worked-example" className="text-xl font-semibold text-ink">{guide.question}</h2>
            <p className="mt-3">{guide.example}</p>
            {guide.details.map(([question, answer]) => (
              <div key={question} className="mt-6">
                <h3 className="font-semibold text-ink">{question}</h3>
                <p className="mt-1">{answer}</p>
              </div>
            ))}
            <div className="mt-5 flex flex-wrap gap-x-3 border-t border-line pt-3 text-sm">
              <span>参考资料</span>
              {guide.sources.map(([title, url]) => (
                <a key={url} href={url} className="text-cinnabar underline underline-offset-4">{title}</a>
              ))}
            </div>
          </section>
          <RelatedCalculators slug={tool.slug} />
        </>
      }>
        <article>
          <nav aria-label="面包屑" id="breadcrumbs" className="text-sm text-muted">
            <Link href="/" className="hover:text-cinnabar">首页</Link>
            <span aria-hidden="true" className="px-2">/</span>
            <span aria-current="page">{tool.name}</span>
          </nav>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{tool.name}</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{tool.description}</p>
          <div id="calculator" className="scroll-mt-20">{children}</div>
        </article>
      </PageShell>
    </main>
  );
}
