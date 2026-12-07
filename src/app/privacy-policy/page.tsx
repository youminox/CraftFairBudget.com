import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="prose prose-stone max-w-none rounded-3xl border border-[#e5dfd3] bg-white p-6 shadow-sm sm:p-10">
        <h1 className="font-display">Privacy Policy</h1>
        <p>
          This Privacy Policy explains how <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong> (domiciled in {LEGAL_OWNER.location}, contact:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>), handles visitor data.
        </p>
        <h2>1. Information We Collect</h2>
        <p>
          Our Break-Even Calculator runs locally in your browser without storing personal financial records on our servers. When you use our AI Booth Advisor chat widget, your conversation messages and an anonymous browser visitor identifier are stored in Supabase so we can deliver responses and improve support.
        </p>
        <h2>2. Advertising &amp; Cookies (Google AdSense)</h2>
        <p>
          We use Google AdSense to display advertisements. Third-party vendors, including Google, use cookies to serve ads based on prior visits to this website or other websites. You may opt out of personalized advertising by visiting Google Ads Settings.
        </p>
        <h2>3. Affiliate Links (Amazon Associates)</h2>
        <p>
          When you click outbound links to Amazon.com or Amazon.es, Amazon may set cookies to attribute qualifying purchases. We do not have access to your Amazon account or payment details.
        </p>
        <h2>4. Your Rights &amp; Contact</h2>
        <p>
          To request deletion of chat session data or ask privacy questions, email{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>.
        </p>
      </div>
    </div>
  );
}
