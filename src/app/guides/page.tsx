import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Craft Fair Profit & Vendor Strategy Guides",
  description:
    "Data-driven US craft fair budgeting guides, break-even formulas, booth setup checklists, and seasonal selling strategies.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default function GuidesHubPage() {
  const guides = getAllArticleIndex().filter((a) => a.type === "informational");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#171a1c] sm:text-4xl">
        Craft Fair Profit &amp; Strategy Guides
      </h1>
      <p className="mt-3 max-w-3xl text-base text-[#52595f]">
        Lightweight, ad-friendly educational guides built for US makers evaluating booth fees, margins, wind safety, and load-in logistics.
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

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((g) => (
          <Link
            key={g.slug}
            href={`/${g.slug}/`}
            className="rounded-2xl border border-[#e5dfd3] bg-white p-5 hover:border-[#173a2c] transition-colors"
          >
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#c85a2b]">
              {g.cluster}
            </span>
            <h2 className="font-display mt-1.5 text-lg font-bold text-[#171a1c]">{g.title}</h2>
            <p className="mt-2 line-clamp-2 text-xs text-[#52595f]">{g.metaDescription}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
