import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE_DOMAIN} for editorial feedback, corrections, or partnership inquiries.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="prose prose-stone max-w-none rounded-3xl border border-[#e5dfd3] bg-white p-6 shadow-sm sm:p-10">
        <h1 className="font-display">Contact {SITE_DOMAIN}</h1>
        <p>
          Have a question about our craft fair break-even calculator, want to suggest a booth gear comparison, or need to reach the site owner?
        </p>
        <ul>
          <li><strong>Operator:</strong> {LEGAL_OWNER.name}</li>
          <li><strong>Location:</strong> {LEGAL_OWNER.location}</li>
          <li><strong>Email:</strong> <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a></li>
        </ul>
        <p>
          We typically reply within 1–2 business days. For instant help estimating booth profitability or choosing between 10x10 canopies and folding tables, you can also use our floating Booth Profit Advisor chat in the bottom-right corner.
        </p>
      </div>
    </div>
  );
}
