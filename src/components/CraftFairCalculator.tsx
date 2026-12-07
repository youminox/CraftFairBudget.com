"use client";

import { useMemo, useState } from "react";
import { CLUSTER_GEAR_DEFAULTS } from "@/lib/amazon";
import AmazonProductCard from "@/components/AmazonProductCard";
import { openChat } from "@/lib/chat-constants";

export default function CraftFairCalculator() {
  const [boothFee, setBoothFee] = useState(175);
  const [transportCost, setTransportCost] = useState(45);
  const [sellingPrice, setSellingPrice] = useState(28);
  const [materialCost, setMaterialCost] = useState(6.5);
  const [packagingCost, setPackagingCost] = useState(1.25);
  const [commissionPct, setCommissionPct] = useState(2.9);
  const [perTxFee, setPerTxFee] = useState(0.3);
  const [targetProfit, setTargetProfit] = useState(500);

  const math = useMemo(() => {
    const fixedCosts = Math.max(0, boothFee) + Math.max(0, transportCost);
    const feePerUnit = Math.max(0, sellingPrice) * (Math.max(0, commissionPct) / 100) + Math.max(0, perTxFee);
    const variableCostPerUnit = Math.max(0, materialCost) + Math.max(0, packagingCost) + feePerUnit;
    const contributionMargin = sellingPrice - variableCostPerUnit;
    const marginPct = sellingPrice > 0 ? (contributionMargin / sellingPrice) * 100 : 0;

    const viable = contributionMargin > 0.01;
    const breakEvenUnits = viable ? Math.ceil(fixedCosts / contributionMargin) : Infinity;
    const breakEvenRevenue = viable ? breakEvenUnits * sellingPrice : Infinity;
    const targetUnits = viable ? Math.ceil((fixedCosts + Math.max(0, targetProfit)) / contributionMargin) : Infinity;
    const targetRevenue = viable ? targetUnits * sellingPrice : Infinity;
    const totalCostAtTarget = viable ? fixedCosts + targetUnits * variableCostPerUnit : 0;
    const roiPct = totalCostAtTarget > 0 ? ((targetRevenue - totalCostAtTarget) / totalCostAtTarget) * 100 : 0;

    let verdict: { label: string; color: string; summary: string };
    if (!viable) {
      verdict = {
        label: "Not Viable — Raise Price or Cut Unit Cost",
        color: "bg-red-100 text-red-900 border-red-200",
        summary: "Your variable cost plus fees meets or exceeds your selling price.",
      };
    } else if (breakEvenUnits <= 15) {
      verdict = {
        label: "Strong Book — Low Break-Even Hurdle",
        color: "bg-emerald-100 text-emerald-900 border-emerald-200",
        summary: "You only need a modest day of sales to cover booth rent and travel.",
      };
    } else if (breakEvenUnits <= 35) {
      verdict = {
        label: "Moderate Risk — Verify Foot Traffic",
        color: "bg-amber-100 text-amber-900 border-amber-200",
        summary: "Book only if the organizer proves strong buyer attendance or repeat crowds.",
      };
    } else {
      verdict = {
        label: "High Hurdle — Consider Cheaper Fair or Bundle Upsells",
        color: "bg-rose-100 text-rose-900 border-rose-200",
        summary: "High unit volume is required just to break even; raise average order value.",
      };
    }

    return {
      fixedCosts,
      feePerUnit,
      variableCostPerUnit,
      contributionMargin,
      marginPct,
      breakEvenUnits,
      breakEvenRevenue,
      targetUnits,
      targetRevenue,
      roiPct,
      verdict,
    };
  }, [boothFee, transportCost, sellingPrice, materialCost, packagingCost, commissionPct, perTxFee, targetProfit]);

  return (
    <section id="calculator" className="rounded-3xl border border-[#dcd4c6] bg-white p-5 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#efe9dd] pb-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#c85a2b]">
            Interactive US Vendor Tool
          </span>
          <h2 className="font-display mt-1 text-2xl font-bold text-[#171a1c] sm:text-3xl">
            Craft Fair Break-Even &amp; Profit Calculator
          </h2>
        </div>
        <button
          type="button"
          onClick={() =>
            openChat(
              `My booth fee is $${boothFee}, travel is $${transportCost}, item price is $${sellingPrice}, and I need ${
                Number.isFinite(math.breakEvenUnits) ? math.breakEvenUnits : "N/A"
              } units to break even. Should I book this fair?`
            )
          }
          className="rounded-full border border-[#173a2c] px-4 py-2 text-xs font-semibold text-[#173a2c] hover:bg-[#173a2c] hover:text-white transition-colors cursor-pointer"
        >
          Ask AI Advisor About These Numbers
        </button>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Inputs */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          <NumberField
            label="Booth / Space Rental ($)"
            value={boothFee}
            onChange={setBoothFee}
            hint="10x10 space or indoor table fee"
          />
          <NumberField
            label="Transport & Travel ($)"
            value={transportCost}
            onChange={setTransportCost}
            hint="Gas, mileage, parking, tolls"
          />
          <NumberField
            label="Average Selling Price ($)"
            value={sellingPrice}
            onChange={setSellingPrice}
            hint="Typical unit retail price"
          />
          <NumberField
            label="Materials Cost per Unit ($)"
            value={materialCost}
            onChange={setMaterialCost}
            step={0.25}
            hint="Raw supplies & components"
          />
          <NumberField
            label="Packaging Cost per Unit ($)"
            value={packagingCost}
            onChange={setPackagingCost}
            step={0.05}
            hint="Bags, boxes, tags, tissue"
          />
          <NumberField
            label="Card / Event Commission (%)"
            value={commissionPct}
            onChange={setCommissionPct}
            step={0.1}
            hint="Square 2.6%–2.9% or juried split"
          />
          <NumberField
            label="Flat Fee per Sale ($)"
            value={perTxFee}
            onChange={setPerTxFee}
            step={0.05}
            hint="e.g. $0.10–$0.30 swipe fee"
          />
          <NumberField
            label="Target Net Profit ($)"
            value={targetProfit}
            onChange={setTargetProfit}
            step={25}
            hint="Take-home goal after all costs"
          />
        </div>

        {/* Live Outputs */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] p-5 lg:col-span-5">
          <div>
            <div className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${math.verdict.color}`}>
              <p>{math.verdict.label}</p>
              <p className="mt-0.5 font-normal opacity-90">{math.verdict.summary}</p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <MetricBox
                label="Break-Even Units"
                value={Number.isFinite(math.breakEvenUnits) ? `${math.breakEvenUnits} units` : "—"}
                highlight
              />
              <MetricBox
                label="Units for Target Profit"
                value={Number.isFinite(math.targetUnits) ? `${math.targetUnits} units` : "—"}
                highlight
              />
              <MetricBox
                label="Net Margin / Unit"
                value={`$${math.contributionMargin.toFixed(2)} (${math.marginPct.toFixed(0)}%)`}
              />
              <MetricBox
                label="Break-Even Sales"
                value={Number.isFinite(math.breakEvenRevenue) ? `$${math.breakEvenRevenue.toLocaleString("en-US")}` : "—"}
              />
              <MetricBox
                label="Fixed Fair Costs"
                value={`$${math.fixedCosts.toFixed(2)}`}
              />
              <MetricBox
                label="Projected ROI at Goal"
                value={`${math.roiPct.toFixed(0)}%`}
              />
            </div>
          </div>

          <div className="mt-5 border-t border-[#e5dfd3] pt-4 text-xs text-[#52595f]">
            Target Revenue Required:{" "}
            <strong className="text-[#171a1c]">
              {Number.isFinite(math.targetRevenue) ? `$${math.targetRevenue.toLocaleString("en-US")}` : "N/A"}
            </strong>{" "}
            · Variable Cost/Unit:{" "}
            <strong className="text-[#171a1c]">${math.variableCostPerUnit.toFixed(2)}</strong>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <AmazonProductCard product={CLUSTER_GEAR_DEFAULTS["fair-profit-math"]} compact />
      </div>
    </section>
  );
}

function NumberField({
  label,
  value,
  onChange,
  step = 1,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  step?: number;
  hint?: string;
}) {
  return (
    <label className="block rounded-xl border border-[#e5dfd3] bg-[#faf8f4] p-3">
      <span className="block text-xs font-semibold text-[#171a1c]">{label}</span>
      <input
        type="number"
        min={0}
        step={step}
        value={Number.isFinite(value) ? value : 0}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        className="mt-1.5 w-full rounded-lg border border-[#dcd4c6] bg-white px-3 py-2 text-base font-semibold text-[#171a1c] outline-none focus:border-[#173a2c]"
      />
      {hint && <span className="mt-1 block text-[11px] text-[#6a7279]">{hint}</span>}
    </label>
  );
}

function MetricBox({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className={`rounded-xl border p-3 ${highlight ? "border-[#173a2c]/25 bg-white" : "border-[#e5dfd3] bg-white/70"}`}>
      <p className="text-[11px] font-medium uppercase tracking-wide text-[#52595f]">{label}</p>
      <p className={`mt-1 text-lg font-bold ${highlight ? "text-[#173a2c]" : "text-[#171a1c]"}`}>{value}</p>
    </div>
  );
}
