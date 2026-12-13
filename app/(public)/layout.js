import PublicHeader from "../components/public/PublicHeader";
import PublicFooter from "../components/public/PublicFooter";
import { site } from "@/lib/site";

export const metadata = site.adsenseClient
  ? { other: { "google-adsense-account": site.adsenseClient } }
  : {};

export default function PublicLayout({ children }) {
  return (
    <>
      {site.adsenseClient && (
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsenseClient}`}
          crossOrigin="anonymous"
        />
      )}

      <PublicHeader />
      <div className="flex-1">{children}</div>
      <PublicFooter />
    </>
  );
}
