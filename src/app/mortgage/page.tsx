import { LegacyRedirect } from "@/components/LegacyRedirect";

import { absoluteUrl } from "@/lib/site";

export const metadata = { alternates: { canonical: absoluteUrl("/fangdai") }, robots: { index: false, follow: true } };

export default function MortgageRedirectPage() {
  return <LegacyRedirect href="/fangdai" />;
}
