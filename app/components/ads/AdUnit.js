"use client";

import { useEffect, useRef } from "react";
import { site } from "@/lib/site";

export default function AdUnit({ slot, className = "" }) {
  const pushed = useRef(false);

  const enabled =
    process.env.NEXT_PUBLIC_ADS_ENABLED === "true" &&
    Boolean(site.adsenseClient) &&
    Boolean(slot);

  useEffect(() => {
    if (!enabled || pushed.current) return;
    pushed.current = true;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (error) {
      console.error("Ad failed to load:", error);
    }
  }, [enabled]);

  if (!enabled) return null;

  return (
    <aside aria-label="Advertisement" className={`my-10 ${className}`}>
      <p className="mb-1 text-center text-[11px] tracking-wider text-slate-400 uppercase">
        Advertisement
      </p>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={site.adsenseClient}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
