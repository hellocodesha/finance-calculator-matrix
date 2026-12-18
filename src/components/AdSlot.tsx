import type { AdSlotName } from "@/lib/site";

const slotCopy: Record<
  AdSlotName,
  { label: string; size: string; className: string }
> = {
  banner: {
    label: "顶部横幅",
    size: "自适应 · 建议 320×100 / 728×90",
    className: "min-h-24 sm:min-h-[6.25rem]",
  },
  sidebar: {
    label: "侧边栏",
    size: "建议 300×250",
    className: "min-h-64",
  },
  "in-content": {
    label: "内容中",
    size: "自适应 · 建议 336×280",
    className: "min-h-28",
  },
  bottom: {
    label: "底部横幅",
    size: "自适应 · 建议 320×100 / 728×90",
    className: "min-h-24 sm:min-h-[6.25rem]",
  },
};

type AdSlotProps = {
  name: AdSlotName;
  className?: string;
};

export function AdSlot({ name, className }: AdSlotProps) {
  const slot = slotCopy[name];

  return (
    <aside
      aria-label={`广告位：${slot.label}`}
      data-ad-slot={name}
      className={`flex flex-col items-center justify-center rounded-xl border border-dashed border-line bg-card px-4 py-4 text-center ${slot.className} ${className ?? ""}`}
    >
      <p className="text-[11px] font-medium tracking-[0.18em] text-muted">
        广告位
      </p>
      <p className="mt-1 text-sm text-ink">{slot.label}</p>
      <p className="mt-1 text-xs text-muted">{slot.size}</p>
    </aside>
  );
}
