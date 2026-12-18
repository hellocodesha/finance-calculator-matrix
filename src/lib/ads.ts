import type { AdSlotName } from "@/lib/site";

export const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() ?? "";

export const adsensePublisherId = adsenseClient.replace(/^ca-/, "");

const slotIds: Record<AdSlotName, string> = {
  banner: process.env.NEXT_PUBLIC_ADSENSE_SLOT_BANNER?.trim() ?? "",
  sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR?.trim() ?? "",
  "in-content": process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_CONTENT?.trim() ?? "",
  bottom: process.env.NEXT_PUBLIC_ADSENSE_SLOT_BOTTOM?.trim() ?? "",
};

export function adsenseSlotId(name: AdSlotName): string {
  return slotIds[name];
}
