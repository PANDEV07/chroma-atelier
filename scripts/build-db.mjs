import fs from "node:fs";
import path from "node:path";
import initSqlJs from "sql.js";
import { SEASONS, MAKEUP_LOOKS, MAKEUP_PRODUCTS, OUTFIT_RECOMMENDATIONS } from "./seed-data.mjs";
import { EXTRA_MAKEUP_PRODUCTS } from "./extra-products.mjs";

const ALL_PRODUCTS = [...MAKEUP_PRODUCTS, ...EXTRA_MAKEUP_PRODUCTS];

const ROOT = process.cwd();
const SCHEMA_PATH = path.join(ROOT, "db", "schema.sql");
const DATA_DIR = path.join(ROOT, "data");
const DB_PATH = path.join(DATA_DIR, "chroma-studio.sqlite");

async function main() {
  const SQL = await initSqlJs();
  const db = new SQL.Database();

  const schemaSql = fs.readFileSync(SCHEMA_PATH, "utf8");
  db.run(schemaSql);

  const insertSeason = db.prepare(`
    INSERT INTO seasons (
      id, family, name, name_id, tagline, description, undertone,
      value_level, chroma_level, contrast_level, target_l, target_a, target_b,
      jewelry_metal, best_colors_json, neutrals_json, avoid_colors_json,
      hair_colors_json, celebrity_vibe
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const s of SEASONS) {
    insertSeason.run([
      s.id,
      s.family,
      s.name,
      s.name_id,
      s.tagline,
      s.description,
      s.undertone,
      s.value_level,
      s.chroma_level,
      s.contrast_level,
      s.target_l,
      s.target_a,
      s.target_b,
      s.jewelry_metal,
      JSON.stringify(s.best_colors),
      JSON.stringify(s.neutrals),
      JSON.stringify(s.avoid_colors),
      JSON.stringify(s.hair_colors),
      s.celebrity_vibe,
    ]);
  }
  insertSeason.free();

  const insertLook = db.prepare(`
    INSERT INTO makeup_looks (
      id, season_id, title, occasion, vibe, difficulty, finish,
      description, shades_json, steps_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const l of MAKEUP_LOOKS) {
    insertLook.run([
      l.id,
      l.season_id,
      l.title,
      l.occasion,
      l.vibe,
      l.difficulty,
      l.finish,
      l.description,
      JSON.stringify(l.shades),
      JSON.stringify(l.steps),
    ]);
  }
  insertLook.free();

  const insertProduct = db.prepare(`
    INSERT INTO makeup_products (
      id, brand, name, category, shade_name, shade_hex, undertone,
      season_families, skin_types, finish, price_idr, budget_tier,
      key_ingredients, why_it_fits
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const p of ALL_PRODUCTS) {
    insertProduct.run([
      p.id,
      p.brand,
      p.name,
      p.category,
      p.shade_name,
      p.shade_hex,
      p.undertone,
      p.season_families,
      p.skin_types,
      p.finish,
      p.price_idr,
      p.budget_tier,
      p.key_ingredients,
      p.why_it_fits,
    ]);
  }
  insertProduct.free();

  const insertOutfit = db.prepare(`
    INSERT INTO outfit_recommendations (
      id, season_id, title, occasion, body_harmony, color_formula,
      palette_json, pieces_json, styling_tip
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const o of OUTFIT_RECOMMENDATIONS) {
    insertOutfit.run([
      o.id,
      o.season_id,
      o.title,
      o.occasion,
      o.body_harmony,
      o.color_formula,
      JSON.stringify(o.palette),
      JSON.stringify(o.pieces),
      o.styling_tip,
    ]);
  }
  insertOutfit.free();

  // Seed 2 realistic sample sessions so history tab is informative right away
  const insertSession = db.prepare(`
    INSERT INTO analysis_sessions (
      id, created_at, mode, season_id, skin_type, undertone,
      skin_hex, hair_hex, eye_hex, outfit_hex, harmony_score,
      confidence, lab_json, body_metrics_json, notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertSession.run([
    "sess-demo-warm-spring",
    "2026-12-08 09:30:00",
    "combined",
    "warm-spring",
    "Kombinasi",
    "Warm",
    "#DFB792",
    "#3F2A1E",
    "#4B3324",
    "#F27457",
    93,
    94,
    JSON.stringify({ l: 71.2, a: 12.8, b: 21.4, itaAngle: 44.6, chroma: 24.9, hueAngle: 59.1, contrastScore: 58 }),
    JSON.stringify({
      detectedOutfitColors: [
        { name: "Juicy Coral", hex: "#F27457", percentage: 46, matchScore: 96 },
        { name: "Creamy Vanilla", hex: "#F8EEDB", percentage: 34, matchScore: 94 },
        { name: "Warm Caramel", hex: "#B27A4C", percentage: 20, matchScore: 89 }
      ],
      silhouetteType: "Balanced & Structured",
      proportionTip: "Garis pinggang high-waist dan palet coral-cream menciptakan proporsi kaki 60:40 yang sangat harmonis.",
      verticalBalance: "Seimbang (Rasio Atas 40% : Bawah 60%)",
      outfitHarmonyScore: 93,
      colorSwapSuggestions: []
    }),
    "Demo analisis kombinasi Selfie + Full Body (Warm Spring)"
  ]);

  insertSession.run([
    "sess-demo-cool-summer",
    "2026-12-07 15:10:00",
    "selfie",
    "cool-summer",
    "Sensitif",
    "Cool",
    "#DFC0B9",
    "#282A32",
    "#3B353A",
    null,
    91,
    92,
    JSON.stringify({ l: 69.5, a: 12.1, b: 8.9, itaAngle: 51.2, chroma: 15.0, hueAngle: 36.3, contrastScore: 62 }),
    null,
    "Demo analisis Selfie (Cool Summer)"
  ]);
  insertSession.free();

  fs.mkdirSync(DATA_DIR, { recursive: true });
  const binary = db.export();
  fs.writeFileSync(DB_PATH, Buffer.from(binary));
  db.close();

  console.log(
    `[SQLite] Built ${DB_PATH} (${binary.byteLength} bytes) -> ` +
      `${SEASONS.length} seasons, ${MAKEUP_LOOKS.length} looks, ` +
      `${ALL_PRODUCTS.length} products, ${OUTFIT_RECOMMENDATIONS.length} outfits.`
  );
}

main().catch((err) => {
  console.error("Failed to build SQLite DB:", err);
  process.exit(1);
});
