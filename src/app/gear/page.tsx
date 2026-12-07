import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Craft Fair Booth Gear Reviews & Comparisons",
  description:
    "Unbiased comparisons of folding tables, 10x10 canopy tents, display risers, gridwall panels, weights, and transport wagons for US craft vendors.",
  alternates: { canonical: `${SITE_URL}/gear/` },
};

export default function GearHubPage() {
  const reviews = getAllArticleIndex().filter((a) => a.type === "transactional");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#171a1c] sm:text-4xl">
        Booth Gear Reviews &amp; Comparisons
      </h1>
      <p className="mt-3 max-w-3xl text-base text-[#52595f]">
        Side-by-side reviews of commercial canopies, heavy-duty folding tables, tiered display stands, and all-terrain wagons with geo-localized Amazon links.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {CLUSTERS.map((c) => (
          <Link
            key={c.id}
            href={`/category/${c.id}/`}
            className="rounded-full border border-[#dcd4c6] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#173a2c] hover:bg-[#173a2c] hover:text-white transition-colors"
          >
            {c.shortName}
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.slice(0, 120).map((r) => (
          <Link
            key={r.slug}
            href={`/${r.slug}/`}
            className="group overflow-hidden rounded-2xl border border-[#e5dfd3] bg-white hover:border-[#173a2c] transition-colors flex flex-col"
          >
            {r.image && (
              <div className="overflow-hidden bg-[#f2eee6]">
                <img
                  src={r.image}
                  alt={r.title}
                  width={960}
                  height={640}
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
            )}
            <div className="p-5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#173a2c]">
                {r.cluster}
              </span>
              <h2 className="font-display mt-1.5 text-lg font-bold text-[#171a1c]">{r.title}</h2>
              <p className="mt-2 line-clamp-2 text-xs text-[#52595f]">{r.metaDescription}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
