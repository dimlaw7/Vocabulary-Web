import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const publisherId = site.adsenseClient.replace(/^ca-/, "");

  const body = publisherId
    ? `google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`
    : "# Set NEXT_PUBLIC_ADSENSE_CLIENT to publish your AdSense ads.txt line\n";

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
