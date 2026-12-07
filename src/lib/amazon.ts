export const AMAZON_TAG_US = "craftfairbudget-20";
export const AMAZON_TAG_ES = "craftfairbudget-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  cluster: string;
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
  priceRange?: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - USA & Americas (US): amazon.com with tag=craftfairbudget-20
 * - Spain & Europe (ES): amazon.es with tag=craftfairbudget-21
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function buildAmazonSearchUrl(query: string, region: AmazonStoreRegion): string {
  const q = encodeURIComponent(query);
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the user is browsing from Spain/Europe or US/Americas.
 * SSR fallback is "US" since CraftFairBudget.com targets US craft fair vendors.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (tz.startsWith("Europe/Madrid") || tz.startsWith("Atlantic/Canary") || lang === "es-es") {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CLUSTER_GEAR_DEFAULTS: Record<string, AmazonProductRecommendation> = {
  "canopy-tents": {
    id: "gear-canopy-10x10",
    badge: "Outdoor Booth Essential",
    title: "Commercial 10x10 Pop-Up Canopy Tent with Sidewalls",
    subtitle: "Straight-leg steel/aluminum frame built for wind & sun protection",
    features: [
      "100 sq ft shade coverage compliant with US craft fair rules",
      "Waterproof 500D polyester top with UV50+ coating",
      "Includes wheeled carry bag, stakes, and guy ropes",
    ],
    cluster: "canopy-tents",
    queryUS: "Eurmax 10x10 pop up canopy tent commercial",
    queryES: "carpa plegable 3x3 profesional impermeable",
    ctaLabel: "Check 10x10 Canopies on Amazon",
    priceRange: "$160–$290",
  },
  "folding-tables": {
    id: "gear-folding-table-6ft",
    badge: "Top Vendor Pick",
    title: "6ft Heavy-Duty Adjustable Folding Table",
    subtitle: "Blow-molded HDPE top with locking steel legs & carry handle",
    features: [
      "Adjustable height reduces back strain during 8-hour fairs",
      "Supports up to 350 lbs of pottery, candles, or woodcraft",
      "Folds in half to fit compact SUVs and hatchbacks",
    ],
    cluster: "folding-tables",
    queryUS: "Lifetime 6 foot folding table adjustable height",
    queryES: "mesa plegable 180 cm resistente portatil",
    ctaLabel: "Compare Folding Tables on Amazon",
    priceRange: "$55–$95",
  },
  "display-stands": {
    id: "gear-tiered-risers",
    badge: "Conversion Booster",
    title: "3-Tier Portable Wood & Acrylic Display Risers",
    subtitle: "Vertical merchandising shelves that increase booth eye-level visibility",
    features: [
      "Tool-free flat-pack assembly in under 60 seconds",
      "Creates 3x vertical selling space on a standard 6ft table",
      "Ideal for candles, soaps, jewelry cards, and tumblers",
    ],
    cluster: "display-stands",
    queryUS: "3 tier wooden display riser stand craft fair",
    queryES: "expositor escalonado madera feria artesania",
    ctaLabel: "Shop Display Risers on Amazon",
    priceRange: "$24–$55",
  },
  "transport-carts": {
    id: "gear-all-terrain-wagon",
    badge: "Load-In Saver",
    title: "All-Terrain Collapsible Folding Utility Wagon (300 lb)",
    subtitle: "Wide tread wheels engineered for grass, gravel, and convention halls",
    features: [
      "Cuts booth load-in trips in half from parking lot to space",
      "300+ lb steel frame with deep cargo bed for totes & weights",
      "Folds flat into trunk in seconds without tools",
    ],
    cluster: "transport-carts",
    queryUS: "Gorilla Carts collapsible folding utility wagon",
    queryES: "carro plegable carga todo terreno",
    ctaLabel: "View Utility Wagons on Amazon",
    priceRange: "$85–$165",
  },
  "gridwall-displays": {
    id: "gear-gridwall-panels",
    badge: "Vertical Merchandising",
    title: "2ft x 6ft Portable Gridwall Panel Set with T-Bases & Hooks",
    subtitle: "Modular wire display walls for framed prints, apparel, and totes",
    features: [
      "Heavy-duty 6mm steel wire holds framed art and bags",
      "Includes T-leg floor bases and assorted peg hooks",
      "Doubles usable wall area inside a 10x10 booth",
    ],
    cluster: "gridwall-displays",
    queryUS: "2x6 gridwall panel display stand with t base",
    queryES: "panel rejilla expositor pie tienda",
    ctaLabel: "Browse Gridwall Sets on Amazon",
    priceRange: "$75–$145",
  },
  "booth-weights-weather": {
    id: "gear-canopy-weights",
    badge: "Fair-Required Safety",
    title: "40 lb Per Leg Cast-Iron & Heavy Sandbag Canopy Weights",
    subtitle: "Meets strict US juried art & craft fair wind ballast rules",
    features: [
      "4 x 40 lb interlocking plates or heavy-duty 1680D sandbags",
      "Prevents dangerous canopy lift in 20+ mph gusts",
      "Fits square and hexagonal commercial tent legs",
    ],
    cluster: "booth-weights-weather",
    queryUS: "40 lb canopy weights set of 4 craft fair",
    queryES: "pesas para carpa plegable 15 kg",
    ctaLabel: "Check Canopy Weights on Amazon",
    priceRange: "$45–$110",
  },
  "pos-checkout-gear": {
    id: "gear-pos-checkout",
    badge: "Faster Checkout",
    title: "Tap-to-Pay Card Reader Dock & Locking Cash Box",
    subtitle: "Keep card payments smooth and cash organized during rush hours",
    features: [
      "Weighted countertop dock for Square contactless readers",
      "Steel cash box with removable 5-coin bill tray",
      "Reduces checkout line abandonment at busy weekend markets",
    ],
    cluster: "pos-checkout-gear",
    queryUS: "Square reader dock stand and locking cash box",
    queryES: "caja caudales metalica con llave",
    ctaLabel: "Shop Checkout Gear on Amazon",
    priceRange: "$25–$65",
  },
  "lighting-signage": {
    id: "gear-booth-lighting",
    badge: "Indoor & Twilight",
    title: "Rechargeable LED Clamp Booth Lights & A-Frame Sign",
    subtitle: "Brighten dark convention corners and pull aisle foot traffic",
    features: [
      "5000K high-CRI rechargeable LEDs make craft colors pop",
      "Up to 10 hours runtime without paying $150+ venue electric fees",
      "Lightweight A-frame chalkboard or banner stand for aisle visibility",
    ],
    cluster: "lighting-signage",
    queryUS: "rechargeable LED clamp light craft fair booth",
    queryES: "foco led bateria pinza expositor",
    ctaLabel: "Explore Booth Lighting on Amazon",
    priceRange: "$35–$85",
  },
  "packaging-storage": {
    id: "gear-packaging-totes",
    badge: "Inventory Protection",
    title: "Kraft Handle Bags & Heavy-Duty Stackable Storage Totes",
    subtitle: "Protect handmade goods in transit and hand buyers clean packaging",
    features: [
      "Bulk 100-pack kraft bags with twisted handles (assorted sizes)",
      "Weather-resistant latched totes stack cleanly in SUVs",
      "Keeps packaging cost under $0.35 per unit",
    ],
    cluster: "packaging-storage",
    queryUS: "kraft paper bags with handles bulk craft fair",
    queryES: "bolsas papel kraft con asas pack",
    ctaLabel: "Check Packaging Supplies on Amazon",
    priceRange: "$22–$55",
  },
  "fair-profit-math": {
    id: "gear-starter-bundle",
    badge: "Complete Booth Kit",
    title: "Complete 10x10 Craft Fair Starter Kit Essentials",
    subtitle: "Canopy, 6ft table, fitted cover, weights, and folding wagon",
    features: [
      "Covers 100% of mandatory outdoor US craft fair requirements",
      "Amortizes over 10–15 shows for under $35 per event",
      "Lightweight enough for solo vendor setup in 25 minutes",
    ],
    cluster: "fair-profit-math",
    queryUS: "craft fair booth display setup starter kit",
    queryES: "kit puesto mercadillo mesa carpa",
    ctaLabel: "Shop Booth Essentials on Amazon",
    priceRange: "$250–$480",
  },
};
