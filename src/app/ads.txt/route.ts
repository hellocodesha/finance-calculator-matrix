import { adsensePublisherId } from "@/lib/ads";

export const dynamic = "force-static";

export function GET() {
  if (!adsensePublisherId) {
    return new Response("Not found\n", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  return new Response(`google.com, ${adsensePublisherId}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
