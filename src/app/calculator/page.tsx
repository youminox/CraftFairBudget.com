import type { Metadata } from "next";
import CraftFairCalculator from "@/components/CraftFairCalculator";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Craft Fair Break-Even & Profit Calculator",
  description:
    "Calculate exact break-even units, contribution margin, and ROI for any US craft fair before paying your booth fee.",
  alternates: { canonical: `${SITE_URL}/calculator/` },
};

export default function CalculatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-[#171a1c] sm:text-4xl">
          US Craft Fair Break-Even &amp; Profit Calculator
        </h1>
        <p className="mt-3 text-base text-[#52595f]">
          Enter your booth fee, travel costs, average item price, materials, packaging, and payment fees to see whether a show is worth booking.
        </p>
      </div>
      <CraftFairCalculator />
    </div>
  );
}
