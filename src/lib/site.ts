export const SITE_NAME = "CraftFairBudget";
export const SITE_DOMAIN = "CraftFairBudget.com";
export const SITE_URL = "https://craftfairbudget.com";
export const SITE_TAGLINE = "US Craft Fair Break-Even Calculator & Booth Gear Guides";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "canopy-tents",
    name: "Canopy Tents & Shelters",
    shortName: "Canopy Tents",
    description: "10x10 and 10x20 pop-up canopies, EZ-UP vs Eurmax comparisons, sidewalls, and wind-rated frames.",
    transactionalTarget: 95,
    informationalTarget: 12,
  },
  {
    id: "folding-tables",
    name: "Folding Tables & Surfaces",
    shortName: "Folding Tables",
    description: "4ft, 6ft, and 8ft folding tables, adjustable-height legs, Lifetime vs Cosco, and fitted tablecloths.",
    transactionalTarget: 85,
    informationalTarget: 10,
  },
  {
    id: "display-stands",
    name: "Display Racks & Risers",
    shortName: "Display Stands",
    description: "Tiered wooden, acrylic, and metal risers tailored for jewelry, candles, pottery, art prints, and apparel.",
    transactionalTarget: 100,
    informationalTarget: 12,
  },
  {
    id: "transport-carts",
    name: "Transport Carts & Wagons",
    shortName: "Transport Carts",
    description: "All-terrain collapsible wagons, Gorilla Carts, Mac Sports, and 2-in-1 convertible dollies for load-in.",
    transactionalTarget: 85,
    informationalTarget: 10,
  },
  {
    id: "gridwall-displays",
    name: "Gridwall & Pegboard Displays",
    shortName: "Gridwall Displays",
    description: "Portable gridwall panels, T-bases, Z-bases, hooks, and pegboard towers for vertical booth merchandising.",
    transactionalTarget: 75,
    informationalTarget: 8,
  },
  {
    id: "booth-weights-weather",
    name: "Booth Weights & Weather Gear",
    shortName: "Weights & Weather",
    description: "40 lb cast-iron leg weights, heavy-duty sandbags, rain tarps, gutters, and rechargeable booth fans.",
    transactionalTarget: 55,
    informationalTarget: 8,
  },
  {
    id: "pos-checkout-gear",
    name: "POS, Checkout & Cash Gear",
    shortName: "POS & Checkout",
    description: "Square card reader stands, locking cash boxes, thermal receipt printers, and mobile hotspot routers.",
    transactionalTarget: 55,
    informationalTarget: 10,
  },
  {
    id: "lighting-signage",
    name: "Booth Lighting & Signage",
    shortName: "Lighting & Signage",
    description: "Battery-powered LED clamp lights, portable power stations, vinyl banners, and A-frame chalkboard signs.",
    transactionalTarget: 65,
    informationalTarget: 8,
  },
  {
    id: "packaging-storage",
    name: "Packaging & Craft Storage",
    shortName: "Packaging & Storage",
    description: "Kraft merchandise bags, rigid mailer boxes, price tag guns, and stackable inventory totes.",
    transactionalTarget: 55,
    informationalTarget: 10,
  },
  {
    id: "fair-profit-math",
    name: "Fair Profit Math & Starter Kits",
    shortName: "Profit Math & Kits",
    description: "Complete booth starter bundles, break-even formulas, booth fee ROI benchmarks, and event selection math.",
    transactionalTarget: 30,
    informationalTarget: 12,
  },
];

export function getClusterById(id: string): ClusterDef | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
