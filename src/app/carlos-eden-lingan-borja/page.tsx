import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner & Publisher",
  description:
    "Official ownership disclosure, editorial mission, business trajectory, and direct contact for CraftFairBudget.com, owned and directed by Carlos Eden Lingan Borja (Charlie Lingan).",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "profile",
    url: PAGE_URL,
    title: `Carlos Eden Lingan Borja — Owner of ${SITE_DOMAIN}`,
    description:
      "Meet Carlos Eden Lingan Borja (Charlie Lingan), founder, legal owner, and editorial director of CraftFairBudget.com.",
    siteName: SITE_DOMAIN,
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": PAGE_URL,
  url: PAGE_URL,
  name: `Carlos Eden Lingan Borja — Owner & Publisher of ${SITE_DOMAIN}`,
  description:
    "Official ownership and editorial accountability page for CraftFairBudget.com, published by Carlos Eden Lingan Borja (Charlie Lingan).",
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Founder, Legal Owner & Editorial Director",
    knowsAbout: [
      "Craft Fair Break-Even Economics",
      "Small Business Unit Margin Analysis",
      "Pop-Up Booth Merchandising Equipment",
      "Digital Publishing and Product Research",
    ],
    affiliation: [
      { "@type": "Organization", name: "You Minox" },
      { "@type": "Organization", name: "Venzzio" },
      { "@type": "Organization", name: "Proflimsa" },
    ],
  },
};

export default function OwnerPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Layout Variant 1: Editorial Hero Banner */}
      <section className="overflow-hidden rounded-3xl border border-[#264d3d] bg-[#142e24] p-7 text-[#f5f2eb] shadow-md sm:p-11">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center rounded-full bg-[#c85a2b] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white">
            Official Owner &amp; Publisher
          </span>
          <span className="inline-flex items-center rounded-full border border-[#32614f] bg-[#1c3e31] px-3.5 py-1 text-xs font-medium text-[#d5e0da]">
            E-E-A-T &amp; Legal Transparency
          </span>
        </div>

        <h1 className="font-display mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          CARLOS EDEN LINGAN BORJA
        </h1>
        <p className="mt-2 text-lg font-medium text-[#f2c5b0] sm:text-xl">
          Better known as Charlie Lingan — Founder, Legal Owner &amp; Editorial Director of{" "}
          {SITE_DOMAIN}
        </p>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#d6e0db]">
          In full commitment to transparency with our readers, advertisers, and retail partners,{" "}
          <strong className="text-white">{SITE_DOMAIN}</strong> is legally owned, operated, and
          editorially directed by{" "}
          <strong className="text-white">
            CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
          </strong>
          . This page documents who stands behind our US craft fair calculators, booth gear
          benchmarks, and editorial standards in accordance with Google E-E-A-T guidelines, Google
          AdSense policies, and the Amazon Associates Operating Agreement.
        </p>
      </section>

      {/* Main 2-Column Editorial Grid */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left Main Column */}
        <div className="space-y-8 lg:col-span-8">
          <article className="rounded-3xl border border-[#e5dfd3] bg-white p-6 shadow-sm sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#c85a2b]">
              Why This Project Exists
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#171a1c] sm:text-3xl">
              Clear Break-Even Math &amp; Honest Booth Gear Analysis for Independent Makers
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#3e4449]">
              <p>
                Selling handmade ceramics, jewelry, candles, woodwork, or art prints at weekend
                markets across the United States requires far more than creative talent. Before an
                artisan even makes their first sale, real cash goes toward jury fees, 10x10 booth
                rentals, fuel, packaging, Square processing percentages, and reliable display
                equipment. Too many vendors commit to an event without knowing the exact number of
                units they need to sell just to break even.
              </p>
              <p>
                {SITE_NAME} was created to eliminate that financial blind spot. Every calculator
                formula and gear comparison on this platform focuses on practical vendor economics:
                comparing wind-rated pop-up canopies, folding table weight capacities, collapsible
                all-terrain wagons, tiered risers, and cast-iron leg weights using verifiable
                specifications rather than recycled marketing blurbs.
              </p>
              <p>
                Our goal is straightforward: save independent makers money and setup headaches by
                pairing transparent profit math with realistic equipment tradeoffs so every dollar
                spent on a booth setup earns its keep across multiple fair seasons.
              </p>
            </div>
          </article>

          <article className="rounded-3xl border border-[#e5dfd3] bg-white p-6 shadow-sm sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#173a2c]">
              Editorial Accountability &amp; Monetization Standards
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#171a1c]">
              How We Keep Reviews Independent &amp; Transparent
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] p-5">
                <h3 className="font-semibold text-[#171a1c]">Google AdSense Compliance</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52595f]">
                  Display advertising helps keep our break-even calculator and strategy guides free
                  for every vendor. Advertising slots never dictate which booth gear earns our top
                  recommendation.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] p-5">
                <h3 className="font-semibold text-[#171a1c]">Amazon Associates Disclosure</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52595f]">
                  We operate in strict compliance with the Amazon Associates Operating Agreement.
                  Qualifying clicks may generate a referral commission at zero added cost to the
                  buyer, without altering our spec-based scoring.
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[#52595f]">
              Review our complete{" "}
              <Link href="/affiliate-disclosure/" className="font-medium text-[#173a2c] underline">
                Amazon Affiliate Disclosure
              </Link>
              ,{" "}
              <Link href="/legal-notice/" className="font-medium text-[#173a2c] underline">
                Legal Notice
              </Link>
              , and{" "}
              <Link href="/privacy-policy/" className="font-medium text-[#173a2c] underline">
                Privacy Policy
              </Link>{" "}
              for full operational details.
            </p>
          </article>

          {/* Official Personal Website Box — Single Dofollow External Link */}
          <article className="rounded-3xl border border-[#e5dfd3] bg-[#fdf1eb] p-6 shadow-sm sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#c85a2b]">
              Verified Author Hub
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#171a1c]">
              Learn More About the Founder
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3e4449]">
              Readers, craft fair organizers, and commercial partners who wish to explore the wider
              portfolio of independent web utilities, editorial guides, and digital ventures led by
              Carlos Eden Lingan Borja can visit the official personal portal of{" "}
              <a
                href="https://charlielingan.com"
                className="font-semibold text-[#173a2c] underline decoration-[#c85a2b] decoration-2 underline-offset-4 hover:text-[#c85a2b]"
              >
                Charlie Lingan
              </a>
              , where his active digital projects, publishing philosophy, and entrepreneurial
              background are documented directly.
            </p>
          </article>
        </div>

        {/* Right Sidebar: Credentials & Direct Contact */}
        <aside className="space-y-6 lg:col-span-4">
          {/* Professional Trajectory Credential Card */}
          <div className="rounded-3xl border border-[#e5dfd3] bg-white p-6 shadow-sm">
            <span className="inline-flex rounded-full bg-[#f2eee6] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#173a2c]">
              Business Trajectory
            </span>
            <h2 className="font-display mt-3 text-xl font-bold text-[#171a1c]">
              Entrepreneurial Credentials
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52595f]">
              Charlie Lingan is a digital entrepreneur and founder focused on building useful
              specialized web properties and established commercial brands. His track record spans
              digital product strategy, ecommerce operations, and service-driven ventures.
            </p>

            <div className="mt-5 space-y-3 border-t border-[#e5dfd3] pt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#52595f]">
                Associated Brands &amp; Ventures
              </p>
              <div className="rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] px-4 py-3">
                <p className="font-semibold text-[#171a1c]">You Minox</p>
                <p className="text-xs text-[#52595f]">
                  Digital venture &amp; online publishing ecosystem
                </p>
              </div>
              <div className="rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] px-4 py-3">
                <p className="font-semibold text-[#171a1c]">Venzzio</p>
                <p className="text-xs text-[#52595f]">
                  Established commercial brand &amp; market operations
                </p>
              </div>
              <div className="rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] px-4 py-3">
                <p className="font-semibold text-[#171a1c]">Proflimsa</p>
                <p className="text-xs text-[#52595f]">
                  Consolidated corporate business reference
                </p>
              </div>
            </div>
          </div>

          {/* Official Direct Contact Card */}
          <div className="rounded-3xl border border-[#173a2c]/20 bg-[#173a2c] p-6 text-white shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#f2c5b0]">
              Direct Official Contact
            </p>
            <h2 className="font-display mt-2 text-xl font-bold text-white">
              Reach the Owner &amp; Editorial Desk
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#d6e0db]">
              Have a question about our craft fair break-even formulas, spotted a product spec
              update, or want to discuss a commercial inquiry or editorial correction? Write
              directly to our official mailbox:
            </p>
            <div className="mt-5 rounded-2xl bg-[#0f291e] p-4">
              <p className="text-xs uppercase tracking-wider text-[#9cb0a6]">Official Email</p>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1 inline-block break-all text-base font-semibold text-white underline decoration-[#c85a2b] underline-offset-4 hover:text-[#fdf1eb]"
              >
                info@charlielingan.com
              </a>
            </div>
            <dl className="mt-5 space-y-2 border-t border-[#264d3d] pt-4 text-xs text-[#c6d1cb]">
              <div className="flex justify-between gap-2">
                <dt className="text-[#9cb0a6]">Legal Owner</dt>
                <dd className="text-right font-medium text-white">{LEGAL_OWNER.name}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#9cb0a6]">Known As</dt>
                <dd className="text-right font-medium text-white">Charlie Lingan</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#9cb0a6]">Base</dt>
                <dd className="text-right font-medium text-white">{LEGAL_OWNER.location}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
