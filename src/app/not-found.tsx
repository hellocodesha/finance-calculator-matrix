import Link from "next/link";
import { PageShell } from "@/components/PageShell";

export default function NotFound() {
  return (
    <main>
      <PageShell>
        <p className="text-xs tracking-[0.18em] text-cinnabar">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink">没有这个页面</h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-muted">
          地址可能写错了。回到首页，从计算器列表里重新选一个。
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex h-11 w-fit items-center rounded-full bg-ink px-5 text-sm font-medium text-paper"
        >
          返回首页
        </Link>
      </PageShell>
    </main>
  );
}
