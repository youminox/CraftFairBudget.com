"use client";

import { useEffect } from "react";
import { ADSENSE_CLIENT } from "@/lib/site";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export default function AdSenseSlot({
  slot = "auto",
  format = "auto",
  className = "",
}: {
  slot?: string;
  format?: string;
  className?: string;
}) {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script not ready or blocked
    }
  }, []);

  return (
    <div className={`my-6 overflow-hidden rounded-xl border border-[#e5dfd3] bg-[#f7f4ed] p-2 text-center ${className}`}>
      <p className="mb-1 text-[10px] uppercase tracking-wider text-[#7a8288]">Advertisement</p>
      <ins
        className="adsbygoogle block"
        style={{ display: "block", minHeight: "90px" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
