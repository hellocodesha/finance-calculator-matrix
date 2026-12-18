"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { calculators } from "@/lib/site";

function shortName(name: string): string {
  return name.replace(/计算器$/, "");
}

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="min-w-0 shrink-0">
          <span className="block truncate text-base font-semibold tracking-tight text-ink">
            金融计算器矩阵
          </span>
        </Link>
        <nav className="ml-auto hidden items-center gap-0.5 lg:flex" aria-label="计算器">
          {calculators.map((tool) => {
            const active = pathname === tool.href;
            return (
              <Link
                key={tool.slug}
                href={tool.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-2.5 py-2 text-sm ${
                  active ? "bg-paper font-medium text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {shortName(tool.name)}
              </Link>
            );
          })}
        </nav>
        <button
          type="button"
          className="ml-auto h-11 rounded-full border border-line px-4 text-sm text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-tools"
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          {open ? "关闭" : "全部工具"}
        </button>
      </div>
      {open ? (
        <nav
          id="mobile-tools"
          aria-label="计算器"
          className="border-t border-line bg-card lg:hidden"
        >
          <ul className="mx-auto grid max-w-6xl gap-1 px-4 py-3 sm:px-6">
            {calculators.map((tool) => {
              const active = pathname === tool.href;
              return (
                <li key={tool.slug}>
                  <Link
                    href={tool.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex h-11 items-center justify-between rounded-xl px-3 text-sm ${
                      active ? "bg-paper font-medium text-ink" : "text-ink"
                    }`}
                  >
                    <span>{tool.name}</span>
                    <span className="text-xs text-muted">{tool.category}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
