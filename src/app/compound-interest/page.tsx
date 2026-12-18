import { LegacyRedirect } from "@/components/LegacyRedirect";

import { absoluteUrl } from "@/lib/site";

export const metadata = { alternates: { canonical: absoluteUrl("/fuli") }, robots: { index: false, follow: true } };

export default function CompoundInterestRedirectPage() {
  return <LegacyRedirect href="/fuli" />;
}
