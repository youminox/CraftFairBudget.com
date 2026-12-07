import Link from "next/link";
import CraftFairCalculator from "@/components/CraftFairCalculator";
import AmazonProductCard from "@/components/AmazonProductCard";
import AdSenseSlot from "@/components/AdSenseSlot";
import { CLUSTER_GEAR_DEFAULTS } from "@/lib/amazon";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export default function HomePage() {
  const allArticles = getAllArticleIndex();
  const featuredClusters = [
    "canopy-tents",
    "folding-tables",
    "display-stands",
    "transport-carts",
    "gridwall-displays",
    "booth-weights-weather",
  ];
  const gearReviews = featuredClusters
    .map((c) => allArticles.find((a) => a.type === "transactional" && a.cluster === c && a.image))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  if (gearReviews.length < 6) {
    for (const a of allArticles) {
      if (a.type === "transactional" && a.image && !gearReviews.some((g) => g.slug === a.slug)) {
        gearReviews.push(a);
        if (gearReviews.length >= 6) break;
      }
    }
  }
  const vendorGuides = allArticles.filter((a) => a.type === "informational").slice(0, 6);

  const webAppLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_DOMAIN} Craft Fair Break-Even Calculator`,
    url: `${SITE_URL}/calculator/`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppLd) }} />

      {/* Hero Section */}
      <section className="rounded-3xl border border-[#e5dfd3] bg-[#142e24] px-6 py-12 text-white shadow-sm sm:px-10 sm:py-16">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#f3c39f]">
            US Artisan &amp; Pop-Up Vendor Resource
          </span>
          <h1 className="font-display mt-4 text-3xl font-bold leading-tight text-white sm:text-5xl">
            Know If a Craft Fair Booth Is Worth Booking—Before You Pay the Fee.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#d2dcd7] sm:text-lg">
            Factor in space rental, gas &amp; travel, raw materials, packaging, and Square fees to see the exact number of handmade units you must sell to break even or hit your profit goal—plus honest comparisons of folding tables, 10x10 canopies, display risers, and wagons.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#calculator"
              className="rounded-full bg-[#c85a2b] px-6 py-3 text-sm font-semibold text-white hover:bg-[#b04b20] transition-colors"
            >
              Run Break-Even Calculator
            </a>
            <Link
              href="/gear/"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Compare Booth Gear
            </Link>
          </div>
        </div>

        {/* Animated Counters */}
        <div className="mt-10 grid gap-4 border-t border-white/15 pt-8 sm:grid-cols-4">
          <div>
            <p className="font-display text-3xl font-bold text-white" data-counter="700">700</p>
            <p className="mt-1 text-xs text-[#bfd0c8]">Booth Gear Comparisons</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-white" data-counter="100">100</p>
            <p className="mt-1 text-xs text-[#bfd0c8]">Profit &amp; Strategy Guides</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-white" data-counter="10">10</p>
            <p className="mt-1 text-xs text-[#bfd0c8]">Dedicated Equipment Silos</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-white" data-counter="100" data-suffix="%">100%</p>
            <p className="mt-1 text-xs text-[#bfd0c8]">US Fair Math &amp; Benchmarks</p>
          </div>
        </div>
      </section>

      {/* Interactive Calculator */}
      <div className="mt-10">
        <CraftFairCalculator />
      </div>

      <AdSenseSlot />

      {/* Scroll Story: 3-Step Fair Evaluation */}
      <section data-reveal className="my-12 rounded-3xl border border-[#e5dfd3] bg-white p-6 shadow-sm sm:p-10">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#c85a2b]">
          How Smart US Vendors Vet Shows
        </span>
        <h2 className="font-display mt-2 text-2xl font-bold text-[#171a1c] sm:text-3xl">
          3 Numbers That Decide Whether a Weekend Market Makes Money
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] p-5">
            <span className="text-xs font-bold text-[#173a2c]">01 · FIXED HURDLE</span>
            <h3 className="font-display mt-2 text-lg font-bold text-[#171a1c]">
              True Booth + Travel Cost
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52595f]">
              Never evaluate a $150 booth fee in isolation. Add IRS mileage, parking, tolls, meals, and any city vendor permit so your break-even math reflects real cash out the door.
            </p>
          </div>
          <div className="rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] p-5">
            <span className="text-xs font-bold text-[#173a2c]">02 · CONTRIBUTION MARGIN</span>
            <h3 className="font-display mt-2 text-lg font-bold text-[#171a1c]">
              Price Minus Materials &amp; Fees
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52595f]">
              Subtract raw materials, kraft bags or boxes, and Square/Stripe swipe fees (around 2.6% + $0.10 to 2.9% + $0.30) to find the real profit each unit contributes toward rent.
            </p>
          </div>
          <div className="rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] p-5">
            <span className="text-xs font-bold text-[#173a2c]">03 · BOOTH EFFICIENCY</span>
            <h3 className="font-display mt-2 text-lg font-bold text-[#171a1c]">
              Durable Gear Amortized Over Shows
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52595f]">
              A commercial 10x10 canopy, 6ft folding table, tiered display risers, and a 300 lb folding wagon boost foot-traffic conversion and last 30+ events without failing in wind.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Core Gear Cards */}
      <section data-reveal className="my-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#c85a2b]">
              Core Booth Equipment
            </span>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#171a1c] sm:text-3xl">
              Top-Rated Gear for 10x10 &amp; Indoor Craft Booths
            </h2>
          </div>
          <Link href="/gear/" className="text-sm font-semibold text-[#173a2c] hover:underline">
            Browse all gear reviews →
          </Link>
        </div>

        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <AmazonProductCard product={CLUSTER_GEAR_DEFAULTS["canopy-tents"]} />
          <AmazonProductCard product={CLUSTER_GEAR_DEFAULTS["folding-tables"]} />
          <AmazonProductCard product={CLUSTER_GEAR_DEFAULTS["display-stands"]} />
          <AmazonProductCard product={CLUSTER_GEAR_DEFAULTS["transport-carts"]} />
        </div>
      </section>

      {/* 10 Clusters Directory */}
      <section data-reveal className="my-12 rounded-3xl border border-[#e5dfd3] bg-[#f2eee6] p-6 sm:p-10">
        <h2 className="font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
          Explore All 10 Craft Fair Equipment &amp; Profit Silos
        </h2>
        <p className="mt-2 text-sm text-[#52595f]">
          Every category pairs hands-on product comparisons with practical vendor budgeting math.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CLUSTERS.map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.id}/`}
              className="rounded-2xl border border-[#e5dfd3] bg-white p-5 hover:border-[#173a2c] transition-colors"
            >
              <h3 className="font-display text-lg font-bold text-[#171a1c]">{c.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#52595f]">{c.description}</p>
              <span className="mt-3 inline-block text-xs font-semibold text-[#c85a2b]">
                Explore silo →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Transactional Booth Gear Comparisons with Photos */}
      {gearReviews.length > 0 && (
        <section data-reveal className="my-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#c85a2b]">
                Visual Gear Comparisons
              </span>
              <h2 className="font-display mt-1 text-2xl font-bold text-[#171a1c] sm:text-3xl">
                Featured Craft Fair Gear Reviews
              </h2>
            </div>
            <Link href="/gear/" className="text-sm font-semibold text-[#173a2c] hover:underline">
              Explore all 700 reviews →
            </Link>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gearReviews.map((a) => (
              <Link
                key={a.slug}
                href={`/${a.slug}/`}
                className="group overflow-hidden rounded-2xl border border-[#e5dfd3] bg-white shadow-sm hover:border-[#173a2c] transition-colors flex flex-col"
              >
                {a.image && (
                  <div className="overflow-hidden bg-[#f2eee6]">
                    <img
                      src={a.image}
                      alt={a.title}
                      width={960}
                      height={640}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#c85a2b]">
                      {a.cluster.replace(/-/g, " ")}
                    </span>
                    <h3 className="font-display mt-1.5 text-lg font-bold text-[#171a1c] group-hover:text-[#173a2c]">
                      {a.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs text-[#52595f]">{a.metaDescription}</p>
                  </div>
                  <span className="mt-4 inline-block text-xs font-semibold text-[#173a2c]">
                    Read Comparison →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Latest Informational Guides (Text-only, zero images) */}
      {vendorGuides.length > 0 && (
        <section className="my-12 rounded-3xl border border-[#e5dfd3] bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#173a2c]">
                Vendor Profit Math
              </span>
              <h2 className="font-display mt-1 text-2xl font-bold text-[#171a1c]">
                Latest Profit &amp; Strategy Guides
              </h2>
            </div>
            <Link href="/guides/" className="text-sm font-semibold text-[#173a2c] hover:underline">
              View all 100 guides →
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {vendorGuides.map((a) => (
              <Link
                key={a.slug}
                href={`/${a.slug}/`}
                className="rounded-xl border border-[#e5dfd3] bg-[#faf8f4] p-4 hover:border-[#173a2c] transition-colors"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#52595f]">
                  {a.cluster.replace(/-/g, " ")}
                </span>
                <p className="mt-1 text-sm font-bold text-[#171a1c]">{a.title}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
