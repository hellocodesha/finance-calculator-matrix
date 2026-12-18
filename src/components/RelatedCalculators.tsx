import Link from "next/link";
import { calculators, getCalculator } from "@/lib/site";

type RelatedCalculatorsProps = {
  slug: string;
};

export function RelatedCalculators({ slug }: RelatedCalculatorsProps) {
  const current = getCalculator(slug);
  const others = calculators
    .filter((item) => item.slug !== slug)
    .sort(
      (a, b) =>
        Number(b.category === current.category) -
        Number(a.category === current.category),
    );

  return (
    <section aria-labelledby="related-tools">
      <h2 id="related-tools" className="text-lg font-semibold text-ink">
        相关计算器推荐
      </h2>
      <p className="mt-1 text-sm text-muted">同一类的放在前面，也可以直接去算别的。</p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {others.map((item) => (
          <li key={item.slug}>
            <Link
              href={item.href}
              className="block rounded-xl border border-line bg-card px-4 py-3 hover:border-cinnabar"
            >
              <span className="text-xs text-muted">{item.category}</span>
              <span className="mt-1 block text-sm font-medium text-ink">
                {item.name}
              </span>
              <span className="mt-1 block text-sm leading-6 text-muted">
                {item.blurb}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
