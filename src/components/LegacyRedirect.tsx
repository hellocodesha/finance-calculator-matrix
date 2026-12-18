"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function LegacyRedirect({ href }: { href: string }) {
  const router = useRouter();

  useEffect(() => {
    router.replace(href);
  }, [href, router]);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <p className="text-sm text-muted">正在打开新地址。</p>
      <Link href={href} className="mt-3 inline-block text-sm text-ink underline">
        如果没有自动跳转，点这里
      </Link>
    </main>
  );
}
