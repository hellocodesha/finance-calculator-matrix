import { LegacyRedirect } from "@/components/LegacyRedirect";

import { absoluteUrl } from "@/lib/site";

export const metadata = { alternates: { canonical: absoluteUrl("/geshui") }, robots: { index: false, follow: true } };

export default function IncomeTaxRedirectPage() {
  return <LegacyRedirect href="/geshui" />;
}
