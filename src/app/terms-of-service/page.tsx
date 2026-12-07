import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="prose prose-stone max-w-none rounded-3xl border border-[#e5dfd3] bg-white p-6 shadow-sm sm:p-10">
        <h1 className="font-display">Terms of Service</h1>
        <p>
          By accessing <strong>{SITE_DOMAIN}</strong>, operated by <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location}), you agree to these Terms of Service.
        </p>
        <h2>1. Educational &amp; Planning Purpose</h2>
        <p>
          All craft fair break-even calculations, unit estimates, ROI projections, and equipment guides are provided for informational and planning purposes only. Actual craft fair sales depend on weather, venue foot traffic, product mix, and pricing.
        </p>
        <h2>2. Product Information &amp; External Stores</h2>
        <p>
          Gear specifications and typical price ranges are compiled from manufacturer data and vendor feedback. Final pricing, availability, and shipping terms are governed by Amazon.com or Amazon.es at checkout.
        </p>
        <h2>3. Intellectual Property</h2>
        <p>
          All original calculator logic, written guides, and site layouts on {SITE_DOMAIN} belong to {LEGAL_OWNER.name}. Contact{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a> for permissions.
        </p>
      </div>
    </div>
  );
}
