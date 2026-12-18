"use client";

import { useEffect, useRef } from "react";
import { adsenseClient, adsenseSlotId } from "@/lib/ads";
import type { AdSlotName } from "@/lib/site";

const slotCopy: Record<AdSlotName, { label: string; className: string }> = {
  banner: {
    label: "顶部横幅",
    className: "min-h-24 sm:min-h-[6.25rem]",
  },
  sidebar: {
    label: "侧边栏",
    className: "min-h-64",
  },
  "in-content": {
    label: "内容中",
    className: "min-h-28",
  },
  bottom: {
    label: "底部横幅",
    className: "min-h-24 sm:min-h-[6.25rem]",
  },
};

type AdSlotProps = {
  name: AdSlotName;
  className?: string;
};

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

export function AdSlot({ name, className }: AdSlotProps) {
  const slot = slotCopy[name];
  const slotId = adsenseSlotId(name);
  const adRef = useRef<HTMLModElement>(null);
  const active = Boolean(adsenseClient && slotId);

  useEffect(() => {
    const element = adRef.current;
    if (!active || !element || element.dataset.adsbygoogleStatus) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // 开发环境重复挂载时，AdSense 会拒绝第二次 push。
    }
  }, [active]);

  if (active) {
    return (
      <aside aria-label={`广告：${slot.label}`} className={className}>
        <ins
          ref={adRef}
          className={`adsbygoogle block overflow-hidden ${slot.className}`}
          style={{ display: "block" }}
          data-ad-client={adsenseClient}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </aside>
    );
  }

  return null;
}
