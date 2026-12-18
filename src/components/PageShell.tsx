import type { ReactNode } from "react";
import { AdSlot } from "@/components/AdSlot";
import { adsenseClient, adsenseSlotId } from "@/lib/ads";

export function PageShell({ children, after }: { children: ReactNode; after?: ReactNode }) {
  const sidebar = adsenseClient && adsenseSlotId("sidebar");
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-7 sm:px-6 sm:py-10">
      <AdSlot name="banner" className="mb-6" />
      <div className={sidebar ? "grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_17.5rem]" : ""}>
        <div className="min-w-0">
          {children}
          <AdSlot name="in-content" className="mt-8" />
          {after && <div className="mt-9 grid gap-9">{after}</div>}
        </div>
        {sidebar && <AdSlot name="sidebar" className="lg:sticky lg:top-20" />}
      </div>
      <AdSlot name="bottom" className="mt-8" />
    </div>
  );
}
