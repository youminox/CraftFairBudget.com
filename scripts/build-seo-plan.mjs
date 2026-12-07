#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const OUT_PATH = path.join(process.cwd(), "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const SILO_SPECS = [
  {
    cluster: "canopy-tents",
    transCount: 95,
    infoCount: 12,
    coreTypes: [
      "10x10 Pop-Up Canopy Tent",
      "10x10 Commercial Aluminum Canopy",
      "10x20 Double Booth Canopy",
      "8x8 Compact Pop-Up Canopy",
      "10x10 Straight-Leg Canopy with Sidewalls",
      "10x10 Vented Wind-Resistant Canopy",
      "Mesh Screen Sidewall Set for 10x10 Canopy",
      "Zippered Roll-Up Door Canopy Wall",
      "10x10 White Juried Art Fair Tent",
      "Heavy-Duty Canopy Roller Bag",
    ],
    modifiers: [
      "for Solo Craft Fair Vendors",
      "for Windy Coastal Markets",
      "for Juried Art Shows",
      "for Weekend Farmers Markets",
      "Under $150",
      "Under $250",
      "for SUV Trunk Transport",
      "for One-Person Setup",
      "for Summer Sun & UV Protection",
      "for Rainy Outdoor Fairs",
    ],
    brandVersus: [
      "Eurmax vs ABCCANOPY 10x10 Commercial Tent",
      "E-Z UP Pyramid vs Crown Shades 10x10 Canopy",
      "Impact Canopy vs Eurmax Pro Aluminum",
      "MasterCanopy vs Coleman 10x10 Straight-Leg",
      "Quictent vs Yaheetech 10x10 with Sidewalls",
      "E-Z UP Vantage vs Eurmax Premium Steel",
      "Trimline vs Caravan Canopy for Art Fairs",
      "ABCCANOPY vs Eagle Peak 10x10 Pop-Up",
      "Crown Shades One-Push vs E-Z UP Dome",
      "Gorilla Gazebo vs Eurmax 10x10 Frame",
    ],
    infoTopics: [
      { kw: "how to set up a 10x10 craft fair canopy alone", title: "How to Set Up a 10x10 Craft Fair Canopy Alone in 8 Minutes" },
      { kw: "straight leg vs slant leg canopy for craft fairs", title: "Straight-Leg vs Slant-Leg Canopy: Why Most US Fairs Ban Slant Legs" },
      { kw: "how much canopy headroom do you need for a craft booth", title: "10x10 Canopy Clearance & Headroom Guide for Tall Display Racks" },
      { kw: "white vs colored canopy tent for outdoor craft sales", title: "White vs Colored Canopy Tents: Color Cast Impact on Handmade Goods" },
      { kw: "steel vs aluminum canopy frame weight and wind rating", title: "Steel vs Aluminum Canopy Frames: Weight, Rust & Wind Trade-Offs" },
      { kw: "how to waterproof craft fair canopy seams before rain", title: "How to Seam-Seal and Waterproof a Craft Fair Canopy Before Rain" },
      { kw: "cpai-84 fire retardant canopy rules at us craft fairs", title: "CPAI-84 Fire Retardant Canopy Rules at US Art & Craft Fairs" },
      { kw: "how to attach sidewalls without blocking airflow", title: "How to Attach 10x10 Canopy Sidewalls Without Turning Your Booth Into an Oven" },
      { kw: "canopy gutter kit math for double 10x10 craft booths", title: "Double 10x10 Booth Rain Gutter Setup: Preventing Center Leaks" },
      { kw: "when to repair vs replace a bent canopy truss bar", title: "Bent Canopy Truss Bar: When a $15 Repair Kit Beats Buying a New Tent" },
      { kw: "how to pack a 10x10 canopy into a compact sedan", title: "How to Fit a 10x10 Pop-Up Canopy Inside a Compact Sedan or Hatchback" },
      { kw: "amortizing a 250 dollar canopy across craft fair season", title: "Canopy ROI Math: Amortizing a $250 Commercial Tent Across 15 Fairs" },
    ],
  },
  {
    cluster: "folding-tables",
    transCount: 85,
    infoCount: 10,
    coreTypes: [
      "6ft Fold-in-Half HDPE Table",
      "4ft Adjustable-Height Folding Table",
      "8ft Heavy-Duty Banquet Table",
      "6ft Counter-Height Craft Booth Table",
      "Bi-Fold Aluminum Camping & Market Table",
      "6ft Fitted Spandex Tablecloth",
      "6ft Pleated Polyester Booth Skirt",
      "Table Leg Extenders & Risers (Set of 4)",
      "4ft Small Corner Checkout Table",
      "Portable Wood-Top Folding Market Table",
    ],
    modifiers: [
      "for Pottery & Heavy Ceramics",
      "for Jewelry & Small Goods",
      "for Candle & Soap Displays",
      "for Solo Load-In",
      "for L-Shaped 10x10 Booths",
      "for U-Shaped Walk-In Booths",
      "Under $60",
      "for Compact Cars",
      "with 350 lb Load Rating",
    ],
    brandVersus: [
      "Lifetime vs Cosco 6ft Fold-in-Half Table",
      "Lifetime Commercial vs Flash Furniture 6ft",
      "Mainstays vs Lifetime 4ft Adjustable Table",
      "GCI Outdoor vs Lifetime Portable Market Table",
      "Office Star Resin vs Cosco 8ft Banquet Table",
      "Gorilla Grip vs Simple Deluxe Fitted Table Cover",
      "VEVOR vs Lifetime Adjustable Leg Extenders",
      "Byliable vs Utopia Home 6ft Spandex Cloth",
      "National Public Seating vs Lifetime Heavy-Duty",
    ],
    infoTopics: [
      { kw: "counter height vs standard height craft fair tables", title: "Counter-Height vs Standard 29-Inch Tables: Which Sells More at Craft Fairs?" },
      { kw: "l shape vs u shape craft fair table layout", title: "L-Shape vs U-Shape 10x10 Booth Table Layout for Higher Walk-In Sales" },
      { kw: "how much weight can a 6ft hdpe folding table hold", title: "How Much Weight Can a 6ft Folding Table Safely Hold for Pottery & Cast Iron?" },
      { kw: "floor length vs fitted spandex tablecloths for booths", title: "Floor-Length Linen vs Fitted Spandex Tablecloths for Under-Table Storage" },
      { kw: "how to level folding tables on uneven park grass", title: "How to Level Craft Fair Folding Tables on Sloped Grass & Gravel" },
      { kw: "4ft vs 6ft vs 8ft folding table footprint in a 10x10", title: "4ft vs 6ft vs 8ft Tables: Exact 10x10 Booth Clearance & Aisle Math" },
      { kw: "how to hide inventory tubs under craft fair tables", title: "Under-Table Inventory Storage Systems That Keep Your Booth Clutter-Free" },
      { kw: "diy pvc table leg risers vs steel extenders", title: "DIY PVC Table Risers vs Steel Leg Extenders: Stability & Fire-Code Notes" },
      { kw: "cleaning wax and resin off hdpe folding tables", title: "How to Clean Candle Wax, Soap Oil & Resin Off HDPE Folding Tables" },
      { kw: "cost per show of 6ft folding tables vs venue rentals", title: "Owning a 6ft Folding Table vs Paying $25/Day Venue Table Rental Fees" },
    ],
  },
  {
    cluster: "display-stands",
    transCount: 100,
    infoCount: 12,
    coreTypes: [
      "3-Tier Wooden Display Riser",
      "4-Tier Acrylic Step Riser",
      "Collapsible Wooden Crate Display",
      "Rotating Earring Card Rack",
      "Necklace Bust & Bracelet T-Bar Stand",
      "Greeting Card & Sticker Tiered Rack",
      "Soap & Lip Balm Slotted Shelf",
      "20 oz Tumbler & Mug Display Stand",
      "Keychain & Pin Spinning Peg Rack",
      "Foldable Metal Baker's Rack for Booths",
      "Portable Slanted Cookie & Baked Goods Case",
    ],
    modifiers: [
      "for Handmade Candles",
      "for Cold-Process Soaps",
      "for Polymer Clay Earrings",
      "for Ceramic Mugs & Bowls",
      "for Sublimation Tumblers",
      "for Art Prints & Stickers",
      "for Leather Goods & Wallets",
      "for Essential Oils & Roller Bottles",
      "for Flat-Pack Suitcase Travel",
      "Under $35",
    ],
    brandVersus: [
      "Plymor vs NIUBEE Clear Acrylic Risers",
      "Display4top vs Azar Displays Rotating Card Rack",
      "Wooden Mallet vs Sorbus 3-Tier Bamboo Riser",
      "Mooca vs Ikee Design Velvet Jewelry Busts",
      "Danya B vs ClosetMaid Corner Booth Shelf",
      "MyGift Torched Wood vs Rustic Crate Risers",
      "Azar 4-Sided Pegboard vs Acrylic Spinner",
      "YAMAZAKI vs SimpleHouseware Counter Tiered Rack",
      "JackCubeDesign vs Oirlv Leatherette Jewelry Tray",
      "Clear Solutions vs Plymor Literature & Card Rack",
    ],
    infoTopics: [
      { kw: "eye level rule for craft fair display risers", title: "The Eye-Level Merchandising Rule: Why Tiered Risers Lift Conversion 30%" },
      { kw: "wood vs acrylic vs metal display stands outdoors", title: "Wood vs Acrylic vs Metal Display Risers for Outdoor Wind & Sun" },
      { kw: "how to anchor lightweight jewelry displays in wind", title: "How to Anchor Earring Trees & Card Racks Without Tape or Damage" },
      { kw: "how many skus fit on a 6ft craft fair table", title: "SKU Density Math: How Many Products Should Sit on One 6ft Table?" },
      { kw: "color psychology of craft booth display risers", title: "White, Natural Wood, or Matte Black Risers: Matching Your Product Palette" },
      { kw: "flat pack vs pre assembled booth displays for travel", title: "Flat-Pack Slot-Together Displays vs Pre-Assembled Crates for Tight Trunks" },
      { kw: "pricing handmade jewelry displays into startup budget", title: "How Much Should You Spend on Jewelry Displays Before Your First Show?" },
      { kw: "preventing acrylic display scratches during transport", title: "How to Pack Acrylic Display Risers in Microfiber Sleeves Without Scratches" },
      { kw: "mirror and height tricks for small 6ft indoor tables", title: "Maximizing a 6ft Indoor Table When You Cannot Use Side Gridwalls" },
      { kw: "grouping impulse buys near the checkout corner", title: "Checkout-Zone Merchandising: Placing $5–$12 Impulse Items Where Buyers Pay" },
      { kw: "wind-proofing sticker and greeting card racks", title: "Wind-Proofing Sticker, Postcard & Art Print Racks at Breezy Markets" },
      { kw: "cleaning dust and fingerprints off booth risers fast", title: "5-Minute Morning Booth Wipe-Down Kit for Acrylic, Wood & Velvet" },
    ],
  },
  {
    cluster: "transport-carts",
    transCount: 85,
    infoCount: 10,
    coreTypes: [
      "Collapsible All-Terrain Folding Wagon",
      "2-in-1 Convertible Hand Truck Dolly",
      "Extra-Long Folding Canopy Wagon",
      "Heavy-Duty 400 lb Utility Cart",
      "Double-Decker Folding Market Wagon",
      "Foldable Platform Push Cart",
      "Stair-Climbing Hand Truck",
      "Bungee & Cargo Net Set for Wagons",
      "Compact Trunk Folding Dolly",
    ],
    modifiers: [
      "for Grass & Muddy Fairgrounds",
      "for Sand & Gravel Markets",
      "for 10x10 Canopy + 4 Weights",
      "for Heavy Pottery Totes",
      "for Indoor Convention Elevators",
      "for Solo Vendors",
      "with Locking Front Brakes",
      "Under $100",
      "for Small SUVs",
    ],
    brandVersus: [
      "Gorilla Carts vs Mac Sports Heavy-Duty Wagon",
      "Ozark Trail vs Sekey 400 lb Collapsible Wagon",
      "Cosco Shifter vs Magna Cart 2-in-1 Dolly",
      "Radio Flyer vs Mac Sports All-Terrain Wagon",
      "Timber Ridge vs Portal Double-Decker Wagon",
      "Milwaukee vs Cosco Convertible Hand Truck",
      "VEVOR vs Gorilla Carts Steel Utility Cart",
      "Veer Cruiser vs Gorilla Carts for Gear Hauling",
      "WEN vs Harper Platform Push Cart",
      "Navatiee vs Sekey Extra-Long Tailgate Wagon",
    ],
    infoTopics: [
      { kw: "folding wagon vs convertible hand truck for craft fairs", title: "Folding Wagon vs 2-in-1 Hand Truck: Which Hauls a 10x10 Booth Faster?" },
      { kw: "wide all terrain wheels vs narrow wagon tires", title: "Why Narrow Wagon Wheels Sink in Fairground Grass (And Exact Width to Buy)" },
      { kw: "how many load in trips does a 400 lb wagon save", title: "Load-In Time Math: Cutting Parking-Lot Trips From 5 to 2" },
      { kw: "how to stack 160 lbs of canopy weights in a wagon", title: "How to Load 160 lbs of Canopy Weights Without Bending Your Wagon Frame" },
      { kw: "freight elevator door widths at indoor craft shows", title: "Indoor Convention Load-In: Cart Width Limits for Freight Elevators & Doors" },
      { kw: "bungee cords vs cam buckle straps for tall tote stacks", title: "Bungee Cords vs Cam-Buckle Straps: Securing Tall Totes on Rolling Carts" },
      { kw: "measuring folded wagon size for sedan trunks", title: "Will a 400 lb Folding Wagon Fit in Your Trunk? Folded Dimension Guide" },
      { kw: "maintaining wagon wheel bearings after muddy fairs", title: "Cleaning & Lubricating Wagon Wheel Bearings After Rainy Fairgrounds" },
      { kw: "double decker wagons for long 10x10 canopy bags", title: "Double-Decker Wagons Explained: Hauling a 62-Inch Canopy Bag Flat" },
      { kw: "calculating time saved per hour with a platform cart", title: "Vendor Labor Math: What Saving 45 Minutes of Load-In Is Worth Per Show" },
    ],
  },
  {
    cluster: "gridwall-displays",
    transCount: 75,
    infoCount: 8,
    coreTypes: [
      "2ft x 6ft Gridwall Panel Set",
      "2ft x 5ft Portable Wire Grid Tower",
      "T-Base & Z-Base Gridwall Legs",
      "Gridwall Hooks & Waterfall Arms",
      "3-Sided Rotating Gridwall Merchandiser",
      "Heavy-Duty Tabletop Pegboard Stand",
      "Folding Hinged Gridwall Room Divider",
      "Gridwall Shelf Brackets & Wire Baskets",
      "Slatwall vs Gridwall Portable Panel",
    ],
    modifiers: [
      "for Framed Art & Canvas Prints",
      "for T-Shirts & Boutique Apparel",
      "for Tote Bags & Aprons",
      "for Hanging Ceramic Planters",
      "for Outdoor Wind Stability",
      "for Compact SUVs",
      "with Rolling Caster Bases",
      "Under $120",
    ],
    brandVersus: [
      "Only Hangers vs Econoco 2x6 Gridwall Panels",
      "Gridwall T-Base vs L-Base Stability Comparison",
      "Azar Displays vs Polmart Tabletop Pegboard",
      "Tripar vs Econoco Gridwall Hook Assortment",
      "VEVOR vs Only Hangers 3-Panel Gridwall Set",
      "Displays2go vs Econoco Portable Grid Tower",
      "Metal Pegboard vs 3-Inch Wire Gridwall",
    ],
    infoTopics: [
      { kw: "how to stop gridwall panels from tipping in wind", title: "How to Anchor 2x6 Gridwall Panels in 20 mph Craft Fair Wind" },
      { kw: "2x5 vs 2x6 gridwall panels for car transport", title: "2x5 vs 2x6 Gridwall Panels: Which Actually Fits Inside a Crossover SUV?" },
      { kw: "t base vs z base vs triangle gridwall legs", title: "T-Base vs Z-Base vs Triangle Gridwall Feet: Footprint & Trip Hazard Guide" },
      { kw: "hanging heavy framed art on wire gridwall safely", title: "Hanging Heavy Framed Art on Gridwall: Wire Gauge & Hook Weight Limits" },
      { kw: "zip tying gridwalls to canopy legs vs freestanding", title: "Should You Zip-Tie Gridwall to Canopy Legs or Keep Panels Freestanding?" },
      { kw: "gridwall hook spacing for t shirts and tote bags", title: "Optimal Gridwall Hook Spacing for Apparel, Totes, and Hanging Crafts" },
      { kw: "protecting car interior from metal gridwall scratches", title: "Moving Blankets & Foam Sleeves: Hauling Metal Gridwalls Without Scratches" },
      { kw: "tabletop pegboard vs full height floor gridwall", title: "Tabletop Pegboard vs Full-Height Floor Gridwall for 6ft Indoor Spaces" },
    ],
  },
  {
    cluster: "booth-weights-weather",
    transCount: 55,
    infoCount: 8,
    coreTypes: [
      "40 lb Cast-Iron Canopy Weight Plates",
      "1680D Heavy-Duty Canopy Sandbag Set",
      "PVC Fillable Water Weight Tubes",
      "Spiral Ground Anchors & Ratchet Straps",
      "Clear Vinyl Weather Sidewalls",
      "Rechargeable Mist & Airflow Booth Fan",
      "10x10 Canopy Rain Gutter & Tarp Kit",
      "Weighted Banner & Sign Sandbags",
    ],
    modifiers: [
      "for 40 lb Per Leg Fair Rules",
      "for Asphalt & Concrete Streets",
      "for High-Wind Desert Markets",
      "for Summer Heat & Humidity",
      "for Easy Trunk Packing",
      "Under $50",
      "for 10x20 Double Canopies",
    ],
    brandVersus: [
      "US Weight vs Impact 40 lb Canopy Weights",
      "Eurmax vs ABCCANOPY Sandbag Weight Sets",
      "Crown Shades vs VEVOR Cast-Iron Weight Plates",
      "ABCCANOPY vs MasterCanopy Water Weight Bags",
      "Ryobi vs Dewalt Cordless Booth Fan Comparison",
      "O2COOL vs Geek Aire Rechargeable Misting Fan",
    ],
    infoTopics: [
      { kw: "why us craft fairs require 40 lbs per canopy leg", title: "Why Most US Juried Craft Fairs Require 40 lbs Per Canopy Leg (160 lbs Total)" },
      { kw: "sandbags vs cast iron weights vs diy concrete buckets", title: "Sandbags vs Cast-Iron Plates vs DIY Concrete Buckets: Cost & Trunk Space" },
      { kw: "hanging weights vs ground resting weights safety", title: "Why Hanging Weights From Canopy Frames Breaks Trusses (And How to Strap Properly)" },
      { kw: "when wind speed makes it unsafe to keep canopy up", title: "25 mph Gust Threshold: When to Lower Your Canopy Legs to Save Inventory" },
      { kw: "how to stay cool in a 10x10 booth at 95 degree fairs", title: "Summer Craft Fair Cooling Math: Fans, White Roofs & Hydration Budgets" },
      { kw: "rain pooling on 10x10 canopy roofs prevention", title: "How to Stop Rainwater Pooling on Pop-Up Canopy Roofs Overnight" },
      { kw: "stakes vs weights on grass vs concrete fairgrounds", title: "Stakes vs Weights: What Organizers Allow on Asphalt, Concrete & Park Turf" },
      { kw: "winter holiday market heater safety inside tents", title: "Cold-Weather Craft Markets: Safe Electric vs Propane Rules Inside Tents" },
    ],
  },
  {
    cluster: "pos-checkout-gear",
    transCount: 55,
    infoCount: 10,
    coreTypes: [
      "Square Contactless & Chip Reader Dock",
      "Locking Steel Cash Box with Coin Tray",
      "Portable Bluetooth Thermal Receipt Printer",
      "20000mAh Fast-Charge POS Power Bank",
      "Venmo & QR Payment Acrylic Counter Sign",
      "4G LTE Portable Travel Wi-Fi Hotspot",
      "Waist Apron with Zipper Cash Pockets",
      "Magnetic Phone & Tablet Checkout Stand",
    ],
    modifiers: [
      "for Offline Farmers Markets",
      "for High-Volume Holiday Shows",
      "for Solo Booth Checkout",
      "with Tap-to-Pay & Apple Pay",
      "for iPad & iPhone POS",
      "Under $40",
      "for Multi-Day Festivals",
    ],
    brandVersus: [
      "Square Reader 2nd Gen vs PayPal Zettle Terminal",
      "Square Stand vs Shopify Tap & Chip Dock",
      "SentrySafe vs Honeywell Locking Cash Box",
      "Anker vs INIU 20000mAh Power Bank for POS",
      "Munbyn vs Rongta Bluetooth Receipt Printer",
      "NETGEAR Nighthawk vs GlocalMe Mobile Hotspot",
    ],
    infoTopics: [
      { kw: "square vs stripe vs paypal fees for craft fair vendors", title: "Square vs PayPal Zettle vs Stripe Fees: Exact Per-Sale Math for Makers" },
      { kw: "how much cash change to bring to a craft fair", title: "Craft Fair Cash Bank Guide: Exact $1, $5, and $10 Bills to Bring" },
      { kw: "accepting square payments when fairground wifi drops", title: "How Square Offline Mode Works When Fairground Cell Service Drops" },
      { kw: "cash vs card split at modern us craft fairs", title: "Cash vs Card Ratio at US Craft Fairs: Why 78% of Buyers Tap to Pay" },
      { kw: "preventing qr code payment scams at busy booths", title: "Venmo & Zelle QR Sign Safety: Preventing Spoofed Stickers & Fake Screens" },
      { kw: "sales tax collection rules for out of state craft fairs", title: "Temporary Sales Tax Permits & State Collection Rules at US Craft Fairs" },
      { kw: "how to speed up checkout lines during noon rush", title: "30-Second Checkout Workflow to Prevent Noon Line Abandonment" },
      { kw: "keeping phone and card reader charged for 10 hours", title: "10-Hour POS Battery Math: Sizing a Power Bank for Phone + Reader" },
      { kw: "why itemized receipts help repeat craft fair orders", title: "Paper vs Text Receipts: Capturing Repeat Online Orders After the Fair" },
      { kw: "tracking per hour sales velocity during a fair", title: "Hourly Sales Velocity: How to Track Booth Performance in Real Time" },
    ],
  },
  {
    cluster: "lighting-signage",
    transCount: 65,
    infoCount: 8,
    coreTypes: [
      "Rechargeable LED Clamp Booth Light",
      "Portable 300Wh Power Station for Booths",
      "2ft x 6ft Custom Vinyl Canopy Banner",
      "A-Frame Sidewalk Chalkboard Sign",
      "Retractable Roll-Up Banner Stand",
      "Clip-On Price Tag & Menu Holders",
      "Warm White Fairy & Bistro String Lights",
      "Acrylic Magnetic Price List Block",
    ],
    modifiers: [
      "for Dark Indoor Civic Centers",
      "for Evening & Night Markets",
      "for Jewelry & Gemstone Sparkle",
      "for No-Electricity Booth Spaces",
      "with High 90+ CRI Color Accuracy",
      "Under $45",
      "for Windy Street Aisle Placement",
    ],
    brandVersus: [
      "Jackery Explorer 300 vs EcoFlow River 2 for Booths",
      "LITOM vs Barrina Rechargeable LED Light Bars",
      "Vistaprint vs BannerBuzz 2x6 Vinyl Booth Banner",
      "Excello vs Ilyapa Heavy A-Frame Chalkboard",
      "Display2go vs Signicade Deluxe A-Frame Sign",
      "Anker Solix C300 vs Jackery 240 for Fair Lighting",
    ],
    infoTopics: [
      { kw: "battery led lights vs paying 150 for venue electricity", title: "Battery LED Lights vs Paying $150 Venue Electric Drop Fees: ROI Math" },
      { kw: "3000k vs 5000k lighting for jewelry and art booths", title: "3000K Warm vs 5000K Daylight LEDs: Making Jewelry & Art Colors Pop" },
      { kw: "banner placement rules at 10x10 craft fair booths", title: "Where to Hang Your Booth Banner So Shoppers Read Your Brand 30 Feet Away" },
      { kw: "why clear visible price tags double craft fair sales", title: "Why Unpriced Items Kill Impulse Sales (And Clean Tagging Rules)" },
      { kw: "weighted a frame signs in windy street markets", title: "Keeping A-Frame Signs Upright in Breezy Sidewalk Craft Markets" },
      { kw: "calculating power station watt hours for booth lights", title: "Power Station Sizing Math: Running 40W of LEDs for a 10-Hour Fair" },
      { kw: "night market lighting layout without blinding shoppers", title: "Night Market Lighting Angles: Illuminating Goods Without Glare" },
      { kw: "qr code business cards vs table signs for online follow up", title: "Tabletop QR Signs vs Printed Cards: Turning Fair Browsers Into Online Buyers" },
    ],
  },
  {
    cluster: "packaging-storage",
    transCount: 55,
    infoCount: 10,
    coreTypes: [
      "Bulk Kraft Paper Bags with Handles",
      "Corrugated Shipping & Gift Boxes",
      "27-Gallon Heavy-Duty Storage Totes",
      "Clear Cello Self-Seal Art Print Bags",
      "Honeycomb Kraft Cushioning Wrap Roll",
      "Thermal Shipping & Price Sticker Printer",
      "Padded Jewelry Gift Boxes (Bulk Pack)",
      "Clear Plastic Divided Bead & Parts Bins",
    ],
    modifiers: [
      "for Fragile Pottery & Glass",
      "for Soy Candles & Wax Melts",
      "for Handmade Soaps & Bath Bombs",
      "for Art Prints & Stickers",
      "for Rainproof Truck Bed Transport",
      "Under $30",
      "for Under $0.35 Per Unit",
    ],
    brandVersus: [
      "HDX vs Sterilite 27-Gallon Latching Totes",
      "Rollo vs Munbyn Thermal Label Printer",
      "Uline vs Paper Mart Kraft Merchandise Bags",
      "Aviditi vs Pratt Corrugated Gift Boxes",
      "Scotch vs Duck Brand Honeycomb Packing Paper",
      "ClearBags vs EcoSwift Cello Print Sleeves",
    ],
    infoTopics: [
      { kw: "how to keep craft fair packaging under 35 cents per unit", title: "Packaging Budget Math: Keeping Bags, Tissue & Tags Under $0.35 Per Sale" },
      { kw: "packing fragile ceramics and glass candles for transport", title: "Zero-Breakage Packing: Hauling Glass Candles & Pottery in 27-Gallon Totes" },
      { kw: "kraft paper bags vs poly bags at handmade markets", title: "Kraft Paper Bags vs Poly Mailers: Perceived Value vs Weather Protection" },
      { kw: "how many backup bags to pack for a 2 day craft fair", title: "Packaging Inventory Formula: How Many Bags & Boxes to Pack Per $1,000 Goal" },
      { kw: "waterproof tote lids for open pickup truck beds", title: "Open Truck Bed Transport: Sealing Craft Inventory Against Sudden Highway Rain" },
      { kw: "organizing small craft stock by price tier in bins", title: "Color-Coded Restock Bins: Reloading Your Table in Under 90 Seconds" },
      { kw: "adding care cards and coupon codes inside fair bags", title: "Bag Insert ROI: Turning $0.04 Care Cards Into Repeat Website Orders" },
      { kw: "humidity protection for soaps and bath bombs outdoors", title: "Humidity & Heat Storage Rules for Handmade Soaps & Bath Bombs" },
      { kw: "color coded price stickers vs hand written hang tags", title: "Price Sticker Guns vs Hang Tags: Speeding Up Prep for 300+ Units" },
      { kw: "calculating storage tote volume in a standard crossover", title: "Trunk Tetris: How Many 27-Gallon Totes Fit Alongside a 10x10 Canopy" },
    ],
  },
  {
    cluster: "fair-profit-math",
    transCount: 30,
    infoCount: 12,
    coreTypes: [
      "Complete 10x10 Craft Fair Starter Kit",
      "Indoor 6ft Table Vendor Setup Bundle",
      "Solo Artisan Lightweight Booth Kit",
      "Weatherproof Outdoor Market Pro Kit",
      "Vendor Accounting & Mileage Logbook",
      "Portable Booth Tool & Emergency Repair Kit",
    ],
    modifiers: [
      "Under $300 Total",
      "Under $500 Total",
      "for First-Time Craft Fair Vendors",
      "for Traveling Weekend Show Circuits",
      "for High-Margin Handmade Brands",
    ],
    brandVersus: [
      "Starter Booth Kit ($280) vs Pro Aluminum Kit ($620)",
      "Indoor 6ft Kit vs Outdoor 10x10 Setup Cost",
      "QuickBooks Self-Employed vs Craftybase for Fair Tax",
      "Buy-Once Commercial Gear vs Budget Starter Gear ROI",
      "10x10 Single Booth vs 10x20 Double Booth Profit Math",
    ],
    infoTopics: [
      { kw: "how to know if a craft fair booth fee is worth it", title: "Is a Craft Fair Booth Worth Booking? The Exact 5-Step Break-Even Formula" },
      { kw: "how many units do you need to sell at a craft fair", title: "How Many Units Must You Sell to Cover Booth Rent, Travel & Fees?" },
      { kw: "average craft fair booth fees in the us by event type", title: "US Craft Fair Booth Fee Benchmarks: Farmers Markets vs Juried Art Shows" },
      { kw: "the 3x to 4x booth fee gross sales rule explained", title: "The 4x Booth Fee Rule: Why Breaking Even Isn't Enough to Book a Show" },
      { kw: "hidden costs craft fair vendors forget to budget", title: "9 Hidden Craft Fair Costs Vendors Forget (Mileage, Permits, Meals & Rain)" },
      { kw: "how much inventory to bring to a 1 day craft fair", title: "Inventory Sizing Formula: Bringing 2.5x Your Sales Goal Without Overpacking" },
      { kw: "how to evaluate a new craft fair before paying", title: "12 Questions to Ask Any Craft Fair Organizer Before Paying Your Booth Fee" },
      { kw: "indoor vs outdoor craft fairs profit comparison", title: "Indoor Convention Shows vs Outdoor Lawn Fairs: True Net Profit Comparison" },
      { kw: "irs mileage deduction for craft fair travel 2026", title: "Tracking Craft Fair Mileage, Booth Rent & Gear Depreciation for US Taxes" },
      { kw: "bundle pricing strategies to lift craft fair average order", title: "3-for-$25 Bundle Math: Lifting Average Order Value by 35% at Craft Fairs" },
      { kw: "when to walk away from a low traffic craft fair", title: "Sunk Cost Fallacy: When to Drop a Bad Annual Fair From Your Calendar" },
      { kw: "first craft fair budget checklist under 400 dollars", title: "Your First Craft Fair Budget: Complete Gear & Fee Breakdown Under $400" },
    ],
  },
];

const entries = [];
let globalId = 1;

for (const silo of SILO_SPECS) {
  const transSlugsForCluster = [];
  const transCandidates = [];

  // 1. Brand vs Brand comparisons
  for (const vs of silo.brandVersus) {
    if (transCandidates.length >= silo.transCount) break;
    const slug = slugify(vs);
    transCandidates.push({
      slug,
      primaryKeyword: vs.toLowerCase(),
      title: `${vs}: Honest Craft Fair Comparison`,
      searchIntentSummary: `Commercial comparison of ${vs} evaluating durability, setup speed, transport size, and craft fair ROI.`,
      amazonProductFocus: vs,
      uniqueVisualBrief: `Side-by-side real-world craft fair setup showing ${vs} in practical vendor use`,
    });
  }

  // 2. CoreType x Modifier combinations (strictly distinct pairs)
  for (const mod of silo.modifiers) {
    for (const core of silo.coreTypes) {
      if (transCandidates.length >= silo.transCount) break;
      const title = `Best ${core} ${mod}`;
      const slug = slugify(title);
      if (transCandidates.some((c) => c.slug === slug)) continue;
      transCandidates.push({
        slug,
        primaryKeyword: `best ${core.toLowerCase()} ${mod.toLowerCase()}`,
        title,
        searchIntentSummary: `Commercial buyer's guide for the best ${core.toLowerCase()} ${mod.toLowerCase()} with specs, pros, cons, and Amazon comparisons.`,
        amazonProductFocus: `${core} ${mod}`,
        uniqueVisualBrief: `Close-up editorial photo of ${core} set up ${mod} at a US craft fair booth`,
      });
    }
  }

  // 3. Fallback numbered niche specs if any silo needs extra unique slots
  const extraNiches = [
    "for Bead & Wire Jewelry",
    "for Woodturning & Cutting Boards",
    "for Crochet & Knitwear",
    "for Gourmet Jam & Honey",
    "for Pet Bandanas & Treats",
    "for Resin Coasters & Trays",
    "for Photography & Metal Prints",
    "for Vintage & Upcycled Goods",
    "for Leather Belts & Bags",
    "for Macrame & Wall Hangings",
  ];
  let nIdx = 0;
  while (transCandidates.length < silo.transCount) {
    const core = silo.coreTypes[nIdx % silo.coreTypes.length];
    const niche = extraNiches[Math.floor(nIdx / silo.coreTypes.length) % extraNiches.length];
    const title = `Best ${core} ${niche}`;
    const slug = slugify(title);
    nIdx++;
    if (transCandidates.some((c) => c.slug === slug)) continue;
    transCandidates.push({
      slug,
      primaryKeyword: `best ${core.toLowerCase()} ${niche.toLowerCase()}`,
      title,
      searchIntentSummary: `Commercial buyer's guide comparing ${core.toLowerCase()} options tailored ${niche.toLowerCase()} at US craft fairs.`,
      amazonProductFocus: `${core} ${niche}`,
      uniqueVisualBrief: `Craft fair booth display featuring ${core} styled ${niche}`,
    });
  }

  for (const tc of transCandidates) {
    transSlugsForCluster.push(tc.slug);
    entries.push({
      id: globalId++,
      type: "transactional",
      cluster: silo.cluster,
      slug: tc.slug,
      primaryKeyword: tc.primaryKeyword,
      searchIntentSummary: tc.searchIntentSummary,
      title: tc.title,
      targetTransactionalSlug: tc.slug,
      amazonProductFocus: tc.amazonProductFocus,
      targetWords: "1200-1800",
      minWords: 1100,
      requiresImage: true,
      uniqueVisualBrief: tc.uniqueVisualBrief,
      status: "pending",
    });
  }

  // Informational guides
  for (let i = 0; i < silo.infoTopics.length; i++) {
    const inf = silo.infoTopics[i];
    const targetSlug = transSlugsForCluster[i % transSlugsForCluster.length];
    entries.push({
      id: globalId++,
      type: "informational",
      cluster: silo.cluster,
      slug: slugify(inf.title),
      primaryKeyword: inf.kw,
      searchIntentSummary: `Educational US craft fair vendor guide answering "${inf.kw}" with break-even math, tables, and actionable checklists.`,
      title: inf.title,
      targetTransactionalSlug: targetSlug,
      amazonProductFocus: `${silo.coreTypes[i % silo.coreTypes.length]}`,
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
      status: "pending",
    });
  }
}

const lines = entries.map((e) => JSON.stringify(e)).join("\n") + "\n";
fs.writeFileSync(OUT_PATH, lines);
console.log(`Generated ${entries.length} SEO plan items -> ${OUT_PATH}`);
