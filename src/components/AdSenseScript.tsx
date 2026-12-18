import Script from "next/script";
import { adsenseClient } from "@/lib/ads";

export function AdSenseScript() {
  if (!adsenseClient) return null;

  return (
    <Script
      id="adsense"
      async
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
      crossOrigin="anonymous"
    />
  );
}
