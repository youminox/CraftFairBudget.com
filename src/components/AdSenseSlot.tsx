"use client";

import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT } from "@/lib/site";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export default function AdSenseSlot({
  slot = "",
  format = "auto",
  className = "",
}: {
  slot?: string;
  format?: string;
  className?: string;
}) {
  const hasValidSlot = /^\d+$/.test(slot);
  const pushed = useRef(false);

  useEffect(() => {
    if (!hasValidSlot || pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // AdSense script not ready or blocked
    }
  }, [hasValidSlot]);

  if (!hasValidSlot) return null;

  return (
    <div className={`my-6 overflow-hidden text-center ${className}`} aria-label="Advertisement">
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
