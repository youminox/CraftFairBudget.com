"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";

export default function AmazonProductCard({
  product,
  compact = false,
}: {
  product: AmazonProductRecommendation;
  compact?: boolean;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl(product, region);
  const storeLabel = region === "ES" ? "Amazon.es" : "Amazon.com";

  return (
    <aside className="my-8 rounded-2xl border border-[#e5dfd3] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-[#fdf1eb] px-3 py-1 text-xs font-semibold text-[#c85a2b]">
          {product.badge}
        </span>
        {product.priceRange && (
          <span className="text-xs font-medium text-[#52595f]">
            Typical Price: {product.priceRange}
          </span>
        )}
      </div>

      <h3 className="font-display mt-3 text-xl font-bold text-[#171a1c]">
        {product.title}
      </h3>
      <p className="mt-1 text-sm text-[#52595f]">{product.subtitle}</p>

      {!compact && product.features.length > 0 && (
        <ul className="mt-4 space-y-1.5 text-sm text-[#171a1c]">
          {product.features.map((f, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1 text-[#173a2c]">✓</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#f0ebe1] pt-4">
        <span className="text-xs text-[#6a7279]">
          Affiliate link ({storeLabel}) · Auto-localized for US &amp; ES
        </span>
        <a
          href={href}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#c85a2b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#b04b20] transition-colors"
        >
          {product.ctaLabel}
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </aside>
  );
}
