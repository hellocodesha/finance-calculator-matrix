import type { ReactNode } from "react";
import { AdSlot } from "@/components/AdSlot";

type PageShellProps = {
  children: ReactNode;
  after?: ReactNode;
};

export function PageShell({ children, after }: PageShellProps) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <AdSlot name="banner" />
      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_17.5rem]">
        <div className="min-w-0">
          {children}
          <div className="mt-8">
            <AdSlot name="in-content" />
          </div>
          {after ? <div className="mt-8 grid gap-8">{after}</div> : null}
        </div>
        <div className="lg:sticky lg:top-20">
          <AdSlot name="sidebar" />
        </div>
      </div>
      <div className="mt-8">
        <AdSlot name="bottom" />
      </div>
    </div>
  );
}
