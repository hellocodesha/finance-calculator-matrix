"use client";

import { useMemo, useState } from "react";
import { CalculatorCard } from "@/components/CalculatorCard";
import { calculators } from "@/lib/site";

const categories = ["全部", ...new Set(calculators.map((tool) => tool.category))];

export function ToolBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("全部");

  const visible = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return calculators.filter((tool) => {
      const inCategory = category === "全部" || tool.category === category;
      const haystack = `${tool.name} ${tool.title} ${tool.description} ${tool.blurb} ${tool.category}`.toLowerCase();
      return inCategory && (keyword === "" || haystack.includes(keyword));
    });
  }, [query, category]);

  return (
    <section id="tools" aria-labelledby="tools-title" className="mt-8 scroll-mt-24">
      <h2 id="tools-title" className="text-lg font-semibold text-ink">
        全部计算器
      </h2>
      <label className="mt-3 block max-w-md" htmlFor="tool-search">
        <span className="sr-only">搜索计算器</span>
        <input
          id="tool-search"
          type="search"
          value={query}
          placeholder="搜索房贷、个税、复利"
          onChange={(event) => setQuery(event.target.value)}
          className="h-12 w-full rounded-xl border border-line bg-card px-3 text-base text-ink outline-none placeholder:text-muted focus:border-ink"
        />
      </label>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="分类">
        {categories.map((item) => {
          const selected = category === item;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={selected}
              onClick={() => setCategory(item)}
              className={`h-9 shrink-0 rounded-full border px-3 text-sm ${
                selected ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
      {visible.length === 0 ? (
        <p className="mt-6 text-sm leading-6 text-muted">
          没有匹配的计算器。换一个词，或切回「全部」。
        </p>
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((tool) => (
            <li key={tool.slug} className="h-full">
              <CalculatorCard
                tool={tool}
                index={calculators.findIndex((item) => item.slug === tool.slug)}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
