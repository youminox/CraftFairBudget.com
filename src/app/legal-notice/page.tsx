import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice",
  description: `Legal Notice and operator details for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="prose prose-stone max-w-none rounded-3xl border border-[#e5dfd3] bg-white p-6 shadow-sm sm:p-10">
        <h1 className="font-display">Legal Notice</h1>
        <p>
          In accordance with applicable transparency standards, the ownership and contact details for{" "}
          <strong>{SITE_DOMAIN}</strong> are listed below:
        </p>
        <ul>
          <li><strong>Website:</strong> {SITE_DOMAIN} ({SITE_URL})</li>
          <li><strong>Owner &amp; Publisher:</strong> {LEGAL_OWNER.name}</li>
          <li><strong>Domicile:</strong> {LEGAL_OWNER.location}</li>
          <li><strong>Contact Email:</strong> <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a></li>
        </ul>
        <p>
          All content is published in English for US craft fair vendors and independent artisans. Product trademarks belong to their respective manufacturers.
        </p>
      </div>
    </div>
  );
}
