import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Amazon Associates affiliate disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="prose prose-stone max-w-none rounded-3xl border border-[#e5dfd3] bg-white p-6 shadow-sm sm:p-10">
        <h1 className="font-display">Amazon Affiliate Disclosure</h1>
        <p>
          <strong>{SITE_DOMAIN}</strong> (operated by <strong>{LEGAL_OWNER.name}</strong>, {LEGAL_OWNER.location}) is a participant in the Amazon Services LLC Associates Program and the Amazon EU Associates Programme, affiliate advertising programs designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com and Amazon.es.
        </p>
        <p className="rounded-xl border border-[#e5dfd3] bg-[#faf8f4] p-4 font-semibold">
          As an Amazon Associate, we earn from qualifying purchases.
        </p>
        <h2>How Our Recommendations Work</h2>
        <p>
          Clicking an Amazon link on {SITE_DOMAIN} does not increase the price you pay. Commissions help fund our free craft fair break-even calculator, vendor math guides, and independent gear comparisons.
        </p>
        <p>
          Questions? Reach us at <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>.
        </p>
      </div>
    </div>
  );
}
