import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title:
    "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of CraftFairBudget.com",
  description:
    "Official ownership record, craft fair editorial mission, business background, and direct contact email for CraftFairBudget.com, published by Carlos Eden Lingan Borja (Charlie Lingan).",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "profile",
    url: PAGE_URL,
    title: `Carlos Eden Lingan Borja — Owner & Publisher of ${SITE_DOMAIN}`,
    description:
      "Ownership transparency, booth gear editorial standards, and business credentials for Carlos Eden Lingan Borja (Charlie Lingan) at CraftFairBudget.com.",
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
    "Official ownership and editorial accountability page for CraftFairBudget.com, owned and directed by Carlos Eden Lingan Borja (Charlie Lingan).",
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Founder, Legal Owner & Editorial Director",
    knowsAbout: [
      "US Craft Fair Break-Even Economics",
      "Artisan Market Booth Budgeting",
      "10x10 Canopy Tents & Folding Table Specs",
      "Independent Digital Publishing",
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
            CraftFairBudget.com Ownership
          </span>
          <span className="inline-flex items-center rounded-full border border-[#32614f] bg-[#1c3e31] px-3.5 py-1 text-xs font-medium text-[#d5e0da]">
            E-E-A-T · AdSense · Amazon Associates
          </span>
        </div>

        <h1 className="font-display mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          CARLOS EDEN LINGAN BORJA
        </h1>
        <p className="mt-2 text-lg font-medium text-[#f2c5b0] sm:text-xl">
          Widely known as Charlie Lingan — Creator, Owner &amp; Editor Leading{" "}
          {SITE_DOMAIN}&apos;s Craft Fair Calculators &amp; Booth Gear Guides
        </p>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#d6e0db]">
          To give weekend makers, event organizers, and advertising partners
          complete clarity over who publishes this resource,{" "}
          <strong className="text-white">{SITE_DOMAIN}</strong> is legally owned
          and editorially directed by{" "}
          <strong className="text-white">
            CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
          </strong>
          . Every break-even formula, booth equipment comparison, and disclosure
          on this site is maintained under Google E-E-A-T standards, Google
          AdSense publisher requirements, and the Amazon Associates Operating
          Agreement.
        </p>
      </section>

      {/* Main 2-Column Editorial Grid */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left Main Column */}
        <div className="space-y-8 lg:col-span-8">
          <article className="rounded-3xl border border-[#e5dfd3] bg-white p-6 shadow-sm sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#c85a2b]">
              Built for US Craft Vendors
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#171a1c] sm:text-3xl">
              Why CraftFairBudget.com Pairs Booth Break-Even Math With Honest
              Vendor Gear Reviews
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#3e4449]">
              <p>
                Preparing for a juried art show or local makers market in the
                United States involves real upfront risk before a single shopper
                walks into your tent. Booth space rentals, card processing fees,
                packaging supplies, mileage, and durable display hardware can
                quietly erase a weekend&apos;s profit when vendors guess their
                margins instead of running the numbers first.
              </p>
              <p>
                {SITE_NAME} was launched to give independent makers a reliable
                planning edge. Alongside our free US craft fair break-even
                calculator, we evaluate practical booth essentials—10x10 canopy
                tents, folding tables, tiered display risers, collapsible
                transport wagons, and canopy leg weights—based on load ratings,
                setup speed, and real-world durability rather than brand hype.
              </p>
              <p>
                Our focus is saving small-batch creators both money and load-in
                stress so every show fee and piece of booth equipment contributes
                to repeatable, profitable market weekends.
              </p>
            </div>
          </article>

          <article className="rounded-3xl border border-[#e5dfd3] bg-white p-6 shadow-sm sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#173a2c]">
              Publisher Accountability
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#171a1c]">
              CraftFairBudget.com Monetization Safeguards: AdSense, Amazon
              Associates &amp; E-E-A-T
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] p-5">
                <h3 className="font-semibold text-[#171a1c]">
                  Google AdSense Transparency
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52595f]">
                  Ad placements keep our craft fair profit calculators and
                  vendor strategy worksheets open to everyone without paywalls,
                  while editorial rankings remain strictly independent of
                  advertising revenue.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] p-5">
                <h3 className="font-semibold text-[#171a1c]">
                  Amazon Associates Operating Agreement
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52595f]">
                  Outbound gear links on {SITE_DOMAIN} follow the Amazon
                  Associates Operating Agreement. Qualifying purchases may earn
                  a small referral commission at no extra charge to the vendor
                  buying equipment.
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[#52595f]">
              You can verify our operational policies at any time in our{" "}
              <Link
                href="/affiliate-disclosure/"
                className="font-medium text-[#173a2c] underline"
              >
                Amazon Affiliate Disclosure
              </Link>
              ,{" "}
              <Link
                href="/legal-notice/"
                className="font-medium text-[#173a2c] underline"
              >
                Legal Notice
              </Link>
              , and{" "}
              <Link
                href="/privacy-policy/"
                className="font-medium text-[#173a2c] underline"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </article>

          {/* Official Personal Website Box — Single Dofollow External Link */}
          <article className="rounded-3xl border border-[#e5dfd3] bg-[#fdf1eb] p-6 shadow-sm sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#c85a2b]">
              Official Founder Reference
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#171a1c]">
              Explore Charlie Lingan Beyond CraftFairBudget.com
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3e4449]">
              Makers, market coordinators, and business partners interested in
              seeing the broader portfolio of specialized calculators, niche
              buying guides, and digital brands directed by Carlos Eden Lingan
              Borja can visit the official website of{" "}
              <a
                href="https://charlielingan.com"
                className="font-semibold text-[#173a2c] underline decoration-[#c85a2b] decoration-2 underline-offset-4 hover:text-[#c85a2b]"
              >
                Charlie Lingan
              </a>
              , where his publishing initiatives and entrepreneurial profile are
              maintained directly.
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
              Founder Track Record Behind CraftFairBudget.com
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52595f]">
              Charlie Lingan is a digital entrepreneur and brand builder who
              applies real small-business unit economics to every utility site
              he publishes. His commercial background spans established ventures
              across digital publishing, consumer branding, and corporate
              services:
            </p>

            <div className="mt-5 space-y-3 border-t border-[#e5dfd3] pt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#52595f]">
                Established Brand References
              </p>
              <div className="rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] px-4 py-3">
                <p className="font-semibold text-[#171a1c]">You Minox</p>
                <p className="text-xs text-[#52595f]">
                  Digital publishing infrastructure and specialized web tools
                </p>
              </div>
              <div className="rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] px-4 py-3">
                <p className="font-semibold text-[#171a1c]">Venzzio</p>
                <p className="text-xs text-[#52595f]">
                  Brand development and product positioning operations
                </p>
              </div>
              <div className="rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] px-4 py-3">
                <p className="font-semibold text-[#171a1c]">Proflimsa</p>
                <p className="text-xs text-[#52595f]">
                  Established commercial operations and service standards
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
              Direct CraftFairBudget.com Editorial &amp; Commercial Desk
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#d6e0db]">
              Need to flag a changed booth gear spec, request a new craft fair
              calculator feature, or send a commercial inquiry straight to
              CARLOS EDEN LINGAN BORJA? Reach us at our official email address:
            </p>
            <div className="mt-5 rounded-2xl bg-[#0f291e] p-4">
              <p className="text-xs uppercase tracking-wider text-[#9cb0a6]">
                Official Contact Email
              </p>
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
                <dd className="text-right font-medium text-white">
                  {LEGAL_OWNER.name}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#9cb0a6]">Known As</dt>
                <dd className="text-right font-medium text-white">
                  Charlie Lingan
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#9cb0a6]">Base</dt>
                <dd className="text-right font-medium text-white">
                  {LEGAL_OWNER.location}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
