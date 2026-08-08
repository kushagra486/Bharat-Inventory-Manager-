// One-off script: fills in products.image_url for demo-shop products that
// don't have a photo yet, using every scripts/demo-product-image-map*.json
// file (product id -> web-hosted image URL, curated from Wikipedia/Commons).
// Signs in as each demo owner through the normal public auth flow and
// updates only its own rows in place, so it never touches product ids
// referenced by existing orders. Uses only the publishable (anon) key —
// every write goes through RLS as the authenticated demo user, exactly like
// the real app does.
//
// Usage: node --env-file=.env.local scripts/backfill-demo-product-images.mjs

import { createClient } from "@supabase/supabase-js";
import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
if (!SUPABASE_URL || !ANON_KEY) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in the environment.");
  process.exit(1);
}

const DEMO_PASSWORD = "BharatDemo2026!";

const SHOP_EMAILS = {
  "Bharat Grocery Store": "demo.grocery@bharatinventory.demo",
  "Bharat General Store": "demo.general@bharatinventory.demo",
  "Bharat Electronics Hub": "demo.electronics@bharatinventory.demo",
  "Bharat Beauty & Care": "demo.cosmetics@bharatinventory.demo",
  "Bharat Stationery Mart": "demo.stationery@bharatinventory.demo",
  "Bharat Pharmacy": "demo.pharmacy@bharatinventory.demo",
  "Bharat Bakery & Sweets": "demo.bakery@bharatinventory.demo",
  "Bharat Hardware & Paints": "demo.hardware@bharatinventory.demo",
  "Bharat Clothing & Apparel": "demo.clothing@bharatinventory.demo",
};

const scriptsDir = path.join(repoRoot, "scripts");
const mapFiles = (await readdir(scriptsDir)).filter(
  (f) => f.startsWith("demo-product-image-map") && f.endsWith(".json"),
);
const mapping = (
  await Promise.all(mapFiles.map(async (f) => JSON.parse(await readFile(path.join(scriptsDir, f), "utf8"))))
).flat();

const byShop = new Map();
for (const row of mapping) {
  if (!byShop.has(row.shop)) byShop.set(row.shop, []);
  byShop.get(row.shop).push(row);
}

let totalUpdated = 0;
let totalFailed = 0;

for (const [shop, rows] of byShop) {
  const email = SHOP_EMAILS[shop];
  if (!email) {
    console.error(`No demo account mapped for shop "${shop}", skipping ${rows.length} rows.`);
    totalFailed += rows.length;
    continue;
  }

  const supabase = createClient(SUPABASE_URL, ANON_KEY);
  const { error: signInError } = await supabase.auth.signInWithPassword({ email, password: DEMO_PASSWORD });
  if (signInError) {
    console.error(`Sign-in failed for ${email}:`, signInError.message);
    totalFailed += rows.length;
    continue;
  }

  let shopUpdated = 0;
  for (const row of rows) {
    const { error } = await supabase.from("products").update({ image_url: row.url }).eq("id", row.id);
    if (error) {
      console.error(`  FAILED ${row.name} (${row.id}):`, error.message);
      totalFailed++;
    } else {
      shopUpdated++;
      totalUpdated++;
    }
  }
  console.log(`${shop}: updated ${shopUpdated}/${rows.length}`);
  await supabase.auth.signOut();
}

console.log(`\nDone. ${totalUpdated} updated, ${totalFailed} failed.`);
if (totalFailed > 0) process.exit(1);
