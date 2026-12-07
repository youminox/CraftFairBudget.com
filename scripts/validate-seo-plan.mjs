#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const lines = fs.readFileSync(PLAN_PATH, "utf8").split("\n").filter(Boolean);
const items = lines.map((l) => JSON.parse(l));

const transactional = items.filter((i) => i.type === "transactional");
const informational = items.filter((i) => i.type === "informational");

console.log(`Total items: ${items.length}`);
console.log(`Transactional: ${transactional.length} (expected 700)`);
console.log(`Informational: ${informational.length} (expected 100)`);

if (transactional.length !== 700 || informational.length !== 100) {
  console.error("ERROR: Exact 700/100 count mismatch!");
  process.exit(1);
}

const slugs = new Set();
const keywords = new Set();
const titles = new Set();
const transSlugs = new Set(transactional.map((t) => t.slug));

for (const item of items) {
  if (slugs.has(item.slug)) {
    console.error(`Duplicate slug: ${item.slug}`);
    process.exit(1);
  }
  slugs.add(item.slug);

  const kw = item.primaryKeyword.toLowerCase().trim();
  if (keywords.has(kw)) {
    console.error(`Duplicate primaryKeyword: ${kw}`);
    process.exit(1);
  }
  keywords.add(kw);

  const tt = item.title.toLowerCase().trim();
  if (titles.has(tt)) {
    console.error(`Duplicate title: ${item.title}`);
    process.exit(1);
  }
  titles.add(tt);

  if (item.type === "informational") {
    if (item.requiresImage !== false || item.uniqueVisualBrief !== null) {
      console.error(`Informational item must not require image: ${item.slug}`);
      process.exit(1);
    }
    if (item.minWords !== 850) {
      console.error(`Informational minWords must be 850: ${item.slug}`);
      process.exit(1);
    }
  } else {
    if (item.requiresImage !== true || !item.uniqueVisualBrief) {
      console.error(`Transactional item must require image and visual brief: ${item.slug}`);
      process.exit(1);
    }
    if (item.minWords !== 1100) {
      console.error(`Transactional minWords must be 1100: ${item.slug}`);
      process.exit(1);
    }
  }

  if (!transSlugs.has(item.targetTransactionalSlug)) {
    console.error(`Invalid targetTransactionalSlug (${item.targetTransactionalSlug}) on ${item.slug}`);
    process.exit(1);
  }
}

console.log("VALIDATION PASSED: 800 unique URLs (700 transactional, 100 informational), 0 duplicates, 0 cannibalization.");
