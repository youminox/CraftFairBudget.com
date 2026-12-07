#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for CraftFairBudget.com
 * STRICT RULE: ONLY runs for items with type === "transactional" and requiresImage === true.
 * Calls Supabase Edge Function `craftfairbudget-images` (gpt-image-2.5-flare, quality="low", output_format="webp"),
 * optimizes via `sharp` to strictly < 100 KB (<= 98 KB target), and enforces anti-similarity in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/craftfairbudget-images";
const TOKEN = "cfb-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling (< 100 KB)

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm documentary eye-level framing across an outdoor US weekend craft fair booth",
  "50mm shallow depth-of-field close-up on booth merchandising and display hardware",
  "three-quarter wide angle showing a 10x10 pop-up canopy tent on a sunny park lawn",
  "diagonal candid shot from the aisle looking toward a tidy folding table setup",
  "low-angle shot highlighting heavy-duty canopy leg weights and braced steel frame",
  "eye-level side-profile of a loaded collapsible utility wagon during morning load-in",
  "40mm clean indoor convention hall booth shot with overhead LED clamp lighting",
  "tight 85mm detail of tiered wooden risers, price tags, and kraft packaging bags",
];

const LIGHTINGS = [
  "soft diffused morning sunlight filtering through park trees",
  "crisp neutral 5000K indoor convention center overhead lighting",
  "warm late-afternoon golden hour sun across an open-air farmers market",
  "bright overcast Saturday morning daylight with soft natural shadows",
  "clean shaded canopy interior light contrasted with sunny lawn outside",
  "warm twilight festival string-light and rechargeable LED accent lighting",
];

const SETTINGS = [
  "grassy US community park weekend art and craft fair",
  "paved downtown street market with brick storefronts in the background",
  "indoor civic center convention hall with concrete floor and pipe-and-drape",
  "gravel county fairgrounds lawn during early morning vendor load-in",
  "suburban farmers market plaza with shaded oak trees",
  "covered outdoor pavilion market with artisan booths lined up",
];

const PALETTES = [
  "crisp white canopy canvas, matte black steel frame, natural pine wood risers, terracotta accents",
  "deep forest green fitted table cover, warm kraft paper, brushed aluminum, natural linen",
  "charcoal gridwall panels, warm birch wood, amber glass, clean ivory",
  "navy blue commercial tent top, galvanized steel weights, tan sandbags, warm oak",
  "slate gray folding wagon, matte black dolly wheels, natural canvas totes, warm brass",
  "cream linen tablecloth, walnut display tiers, sage ceramic, copper wire",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n");
}

function loadPlan() {
  const lines = fs.readFileSync(SEO_PLAN_PATH, "utf8").split("\n").filter(Boolean);
  return lines.map((l) => JSON.parse(l));
}

function pickUniqueCombo(item, usedList) {
  const usedSignatures = new Set(usedList.map((u) => u.signature));
  for (let offset = 0; offset < 64; offset++) {
    const idx = item.id + offset;
    const camera = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
    const lighting = LIGHTINGS[(idx + 2) % LIGHTINGS.length];
    const setting = SETTINGS[(idx + 3) % SETTINGS.length];
    const palette = PALETTES[(idx + 5) % PALETTES.length];
    const signature = `${camera}|${lighting}|${setting}|${palette}`;
    if (!usedSignatures.has(signature)) {
      return { camera, lighting, setting, palette, signature };
    }
  }
  const idx = item.id;
  return {
    camera: CAMERA_ANGLES[idx % CAMERA_ANGLES.length],
    lighting: LIGHTINGS[(idx + 1) % LIGHTINGS.length],
    setting: SETTINGS[(idx + 2) % SETTINGS.length],
    palette: PALETTES[(idx + 4) % PALETTES.length],
    signature: `fallback-${item.id}-${Date.now()}`,
  };
}

async function compressUnder100KB(buffer, outPath) {
  let width = 960;
  let quality = 76;

  for (let attempt = 0; attempt < 10; attempt++) {
    const out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toBuffer();

    if (out.length < MAX_BYTES) {
      fs.writeFileSync(outPath, out);
      return out.length;
    }

    if (quality > 45) {
      quality -= 8;
    } else {
      width = Math.max(640, Math.round(width * 0.85));
      quality = Math.max(36, quality - 4);
    }
  }

  const finalBuf = await sharp(buffer)
    .resize({ width: 640, withoutEnlargement: true })
    .webp({ quality: 35, effort: 6 })
    .toBuffer();
  fs.writeFileSync(outPath, finalBuf);
  return finalBuf.length;
}

export async function generateImageForItem(item, { force = false } = {}) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`BLOCKED: Refusing image generation for non-transactional item: ${item?.slug}`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (!force && fs.existsSync(outPath) && fs.statSync(outPath).size < MAX_BYTES && fs.statSync(outPath).size > 2000) {
    return { slug: item.slug, skipped: true, bytes: fs.statSync(outPath).size };
  }

  const used = loadUsedPrompts();
  const combo = pickUniqueCombo(item, used);
  const subject = item.uniqueVisualBrief || item.amazonProductFocus || item.title;
  const prompt = `${subject}, photographed at a ${combo.setting}, ${combo.camera}, ${combo.lighting}, color palette of ${combo.palette}`;

  let resJson = null;
  let lastErr = null;

  for (let retry = 0; retry < 3; retry++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-cfb-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt,
          size: "landscape",
        }),
      });
      resJson = await res.json();
      if (res.ok && resJson?.ok && resJson?.b64_json) {
        break;
      }
      lastErr = new Error(resJson?.error || `HTTP ${res.status}`);
    } catch (err) {
      lastErr = err;
    }
    await new Promise((r) => setTimeout(r, 1500 * (retry + 1)));
  }

  if (!resJson?.b64_json) {
    throw lastErr || new Error(`Image API failed for ${item.slug}`);
  }

  const rawBuffer = Buffer.from(resJson.b64_json, "base64");
  const finalBytes = await compressUnder100KB(rawBuffer, outPath);

  if (finalBytes >= MAX_BYTES) {
    throw new Error(`Image for ${item.slug} exceeded 100 KB (${finalBytes} bytes)`);
  }

  const filtered = used.filter((u) => u.slug !== item.slug);
  filtered.push({
    slug: item.slug,
    subject,
    setting: combo.setting,
    camera: combo.camera,
    lighting: combo.lighting,
    palette: combo.palette,
    signature: combo.signature,
    bytes: finalBytes,
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(filtered);

  return { slug: item.slug, skipped: false, bytes: finalBytes };
}

// CLI mode
if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const slugIdx = args.indexOf("--slug");
  const force = args.includes("--force");

  if (slugIdx !== -1 && args[slugIdx + 1]) {
    const slug = args[slugIdx + 1];
    const plan = loadPlan();
    const item = plan.find((x) => x.slug === slug);
    if (!item) {
      console.error(`Slug not found in seo-plan.json: ${slug}`);
      process.exit(1);
    }
    const r = await generateImageForItem(item, { force });
    console.log(JSON.stringify(r));
  }
}
