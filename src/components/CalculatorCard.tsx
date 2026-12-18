import Link from "next/link";
import type { Calculator } from "@/lib/site";

type CalculatorCardProps = {
  tool: Calculator;
  index: number;
};

export function CalculatorCard({ tool, index }: CalculatorCardProps) {
  const order = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={tool.href}
      className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 shadow-[0_1px_0_rgba(28,25,21,0.04)] transition-colors hover:border-cinnabar focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cinnabar"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs tracking-[0.16em] text-cinnabar">
          {order}
        </span>
        <span className="text-xs text-muted">{tool.category}</span>
      </div>
      <h2 className="mt-4 text-xl font-semibold tracking-tight text-ink">
        {tool.name}
      </h2>
      <p className="mt-2 flex-1 text-sm leading-6 text-muted">{tool.blurb}</p>
      <span className="mt-5 inline-flex h-11 items-center justify-center rounded-full bg-ink px-4 text-sm font-medium text-paper transition-colors group-hover:bg-cinnabar">
        进入计算
      </span>
    </Link>
  );
}
