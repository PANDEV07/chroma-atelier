import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import initSqlJs, { type Database, type SqlJsStatic } from "sql.js";
import type {
  AnalysisResult,
  DbStats,
  MakeupLook,
  MakeupProduct,
  OutfitRecommendation,
  SeasonFamily,
  SeasonProfile,
  SkinTypeOption,
} from "./types";

const SEED_DB_PATH = path.join(process.cwd(), "data", "chroma-studio.sqlite");
const RUNTIME_DB_PATH = process.env.VERCEL
  ? path.join(os.tmpdir(), "chroma-studio.sqlite")
  : SEED_DB_PATH;

const globalForSqlite = globalThis as unknown as {
  __chromaSqlPromise?: Promise<SqlJsStatic>;
  __chromaDb?: Database;
};

async function getSqlEngine(): Promise<SqlJsStatic> {
  if (!globalForSqlite.__chromaSqlPromise) {
    const wasmPath = path.join(
      process.cwd(),
      "node_modules",
      "sql.js",
      "dist",
      "sql-wasm.wasm"
    );
    const wasmBuf = fs.existsSync(wasmPath)
      ? fs.readFileSync(wasmPath)
      : undefined;
    const wasmBinary = wasmBuf
      ? wasmBuf.buffer.slice(
          wasmBuf.byteOffset,
          wasmBuf.byteOffset + wasmBuf.byteLength
        )
      : undefined;

    globalForSqlite.__chromaSqlPromise = initSqlJs(
      wasmBinary ? { wasmBinary } : undefined
    );
  }
  return globalForSqlite.__chromaSqlPromise;
}

export async function getDb(): Promise<Database> {
  if (globalForSqlite.__chromaDb) {
    return globalForSqlite.__chromaDb;
  }

  const SQL = await getSqlEngine();
  let dbBuffer: Buffer | undefined;

  if (fs.existsSync(RUNTIME_DB_PATH)) {
    dbBuffer = fs.readFileSync(RUNTIME_DB_PATH);
  } else if (fs.existsSync(SEED_DB_PATH)) {
    dbBuffer = fs.readFileSync(SEED_DB_PATH);
    if (RUNTIME_DB_PATH !== SEED_DB_PATH) {
      try {
        fs.writeFileSync(RUNTIME_DB_PATH, dbBuffer);
      } catch {
        // Fallback purely in-memory if tmp write fails
      }
    }
  } else {
    throw new Error(
      `SQLite database file not found at ${SEED_DB_PATH}. Run "npm run db:seed" first.`
    );
  }

  const db = new SQL.Database(new Uint8Array(dbBuffer));
  db.run("PRAGMA foreign_keys = ON;");
  globalForSqlite.__chromaDb = db;
  return db;
}

function persistDb(db: Database): void {
  try {
    const data = db.export();
    fs.writeFileSync(RUNTIME_DB_PATH, Buffer.from(data));
  } catch {
    // Non-fatal in read-only environments; warm memory keeps changes
  }
}

function queryRows<T = Record<string, unknown>>(
  db: Database,
  sql: string,
  params: (string | number | null)[] = []
): T[] {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows: T[] = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject() as T);
  }
  stmt.free();
  return rows;
}

interface SeasonRow {
  id: string;
  family: SeasonFamily;
  name: string;
  name_id: string;
  tagline: string;
  description: string;
  undertone: string;
  value_level: string;
  chroma_level: string;
  contrast_level: string;
  target_l: number;
  target_a: number;
  target_b: number;
  jewelry_metal: string;
  best_colors_json: string;
  neutrals_json: string;
  avoid_colors_json: string;
  hair_colors_json: string;
  celebrity_vibe: string;
}

function mapSeason(row: SeasonRow): SeasonProfile {
  return {
    id: row.id,
    family: row.family,
    name: row.name,
    name_id: row.name_id,
    tagline: row.tagline,
    description: row.description,
    undertone: row.undertone,
    value_level: row.value_level,
    chroma_level: row.chroma_level,
    contrast_level: row.contrast_level,
    target_l: Number(row.target_l),
    target_a: Number(row.target_a),
    target_b: Number(row.target_b),
    jewelry_metal: row.jewelry_metal,
    best_colors: JSON.parse(row.best_colors_json),
    neutrals: JSON.parse(row.neutrals_json),
    avoid_colors: JSON.parse(row.avoid_colors_json),
    hair_colors: JSON.parse(row.hair_colors_json),
    celebrity_vibe: row.celebrity_vibe,
  };
}

export async function getAllSeasons(): Promise<SeasonProfile[]> {
  const db = await getDb();
  const rows = queryRows<SeasonRow>(db, "SELECT * FROM seasons ORDER BY rowid ASC");
  return rows.map(mapSeason);
}

export async function getSeasonById(id: string): Promise<SeasonProfile | null> {
  const db = await getDb();
  const rows = queryRows<SeasonRow>(db, "SELECT * FROM seasons WHERE id = ?", [id]);
  return rows.length > 0 ? mapSeason(rows[0]) : null;
}

export async function getLooksBySeason(seasonId: string): Promise<MakeupLook[]> {
  const db = await getDb();
  const rows = queryRows<{
    id: string;
    season_id: string;
    title: string;
    occasion: string;
    vibe: string;
    difficulty: string;
    finish: string;
    description: string;
    shades_json: string;
    steps_json: string;
  }>(db, "SELECT * FROM makeup_looks WHERE season_id = ? ORDER BY rowid ASC", [seasonId]);

  return rows.map((r) => ({
    id: r.id,
    season_id: r.season_id,
    title: r.title,
    occasion: r.occasion,
    vibe: r.vibe,
    difficulty: r.difficulty,
    finish: r.finish,
    description: r.description,
    shades: JSON.parse(r.shades_json),
    steps: JSON.parse(r.steps_json),
  }));
}

export async function getOutfitsBySeason(
  seasonId: string,
  occasion?: string
): Promise<OutfitRecommendation[]> {
  const db = await getDb();
  const sql =
    occasion && occasion !== "Semua"
      ? "SELECT * FROM outfit_recommendations WHERE season_id = ? AND occasion = ? ORDER BY rowid ASC"
      : "SELECT * FROM outfit_recommendations WHERE season_id = ? ORDER BY rowid ASC";
  const params = occasion && occasion !== "Semua" ? [seasonId, occasion] : [seasonId];

  const rows = queryRows<{
    id: string;
    season_id: string;
    title: string;
    occasion: string;
    body_harmony: string;
    color_formula: string;
    palette_json: string;
    pieces_json: string;
    styling_tip: string;
  }>(db, sql, params);

  return rows.map((r) => ({
    id: r.id,
    season_id: r.season_id,
    title: r.title,
    occasion: r.occasion,
    body_harmony: r.body_harmony,
    color_formula: r.color_formula,
    palette: JSON.parse(r.palette_json),
    pieces: JSON.parse(r.pieces_json),
    styling_tip: r.styling_tip,
  }));
}

export async function getRecommendedProducts(filters: {
  family?: SeasonFamily;
  skinType?: SkinTypeOption;
  category?: string;
  budgetTier?: string;
  undertone?: string;
}): Promise<MakeupProduct[]> {
  const db = await getDb();
  const clauses: string[] = [];
  const params: (string | number | null)[] = [];

  if (filters.family) {
    clauses.push("season_families LIKE ?");
    params.push(`%${filters.family}%`);
  }

  if (filters.skinType && filters.skinType !== "Semua Jenis Kulit") {
    clauses.push("(skin_types LIKE ? OR skin_types LIKE '%Semua Jenis Kulit%')");
    params.push(`%${filters.skinType}%`);
  }

  if (filters.category && filters.category !== "Semua") {
    clauses.push("category = ?");
    params.push(filters.category);
  }

  if (filters.budgetTier && filters.budgetTier !== "Semua") {
    clauses.push("budget_tier = ?");
    params.push(filters.budgetTier);
  }

  const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
  const sql = `SELECT * FROM makeup_products ${where} ORDER BY price_idr ASC`;

  const rows = queryRows<{
    id: string;
    brand: string;
    name: string;
    category: string;
    shade_name: string;
    shade_hex: string;
    undertone: string;
    season_families: string;
    skin_types: string;
    finish: string;
    price_idr: number;
    budget_tier: string;
    key_ingredients: string;
    why_it_fits: string;
  }>(db, sql, params);

  return rows.map((r) => ({
    id: r.id,
    brand: r.brand,
    name: r.name,
    category: r.category,
    shade_name: r.shade_name,
    shade_hex: r.shade_hex,
    undertone: r.undertone,
    season_families: r.season_families.split(",").map((s) => s.trim()),
    skin_types: r.skin_types.split(",").map((s) => s.trim()),
    finish: r.finish,
    price_idr: Number(r.price_idr),
    budget_tier: r.budget_tier,
    key_ingredients: r.key_ingredients,
    why_it_fits: r.why_it_fits,
  }));
}

export async function getAnalysisSessions(limit = 15): Promise<AnalysisResult[]> {
  const db = await getDb();
  const rows = queryRows<{
    id: string;
    created_at: string;
    mode: "selfie" | "fullbody" | "combined";
    season_id: string;
    skin_type: SkinTypeOption;
    undertone: "Warm" | "Cool" | "Neutral";
    skin_hex: string;
    hair_hex: string | null;
    eye_hex: string | null;
    outfit_hex: string | null;
    harmony_score: number;
    confidence: number;
    lab_json: string;
    body_metrics_json: string | null;
    notes: string | null;
  }>(
    db,
    "SELECT * FROM analysis_sessions ORDER BY created_at DESC LIMIT ?",
    [limit]
  );

  const seasons = await getAllSeasons();
  const seasonMap = new Map(seasons.map((s) => [s.id, s]));

  const results: AnalysisResult[] = [];
  for (const r of rows) {
    const season = seasonMap.get(r.season_id);
    if (!season) continue;
    results.push({
      id: r.id,
      created_at: r.created_at,
      mode: r.mode,
      season,
      skin_type: r.skin_type,
      undertone: r.undertone,
      skin_hex: r.skin_hex,
      hair_hex: r.hair_hex || "#2E221D",
      eye_hex: r.eye_hex || "#3A2820",
      outfit_hex: r.outfit_hex || undefined,
      harmony_score: Number(r.harmony_score),
      confidence: Number(r.confidence),
      lab: JSON.parse(r.lab_json),
      body_metrics: r.body_metrics_json ? JSON.parse(r.body_metrics_json) : undefined,
      notes: r.notes || undefined,
    });
  }
  return results;
}

export async function saveAnalysisSession(input: {
  id: string;
  mode: "selfie" | "fullbody" | "combined";
  season_id: string;
  skin_type: SkinTypeOption;
  undertone: "Warm" | "Cool" | "Neutral";
  skin_hex: string;
  hair_hex?: string;
  eye_hex?: string;
  outfit_hex?: string;
  harmony_score: number;
  confidence: number;
  lab: unknown;
  body_metrics?: unknown;
  notes?: string;
}): Promise<AnalysisResult | null> {
  const db = await getDb();
  const now = new Date().toISOString().replace("T", " ").slice(0, 19);

  db.run(
    `INSERT OR REPLACE INTO analysis_sessions (
      id, created_at, mode, season_id, skin_type, undertone,
      skin_hex, hair_hex, eye_hex, outfit_hex, harmony_score,
      confidence, lab_json, body_metrics_json, notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      input.id,
      now,
      input.mode,
      input.season_id,
      input.skin_type,
      input.undertone,
      input.skin_hex,
      input.hair_hex ?? null,
      input.eye_hex ?? null,
      input.outfit_hex ?? null,
      input.harmony_score,
      input.confidence,
      JSON.stringify(input.lab),
      input.body_metrics ? JSON.stringify(input.body_metrics) : null,
      input.notes ?? null,
    ]
  );

  persistDb(db);
  const season = await getSeasonById(input.season_id);
  if (!season) return null;

  return {
    id: input.id,
    created_at: now,
    mode: input.mode,
    season,
    skin_type: input.skin_type,
    undertone: input.undertone,
    skin_hex: input.skin_hex,
    hair_hex: input.hair_hex || "#2E221D",
    eye_hex: input.eye_hex || "#3A2820",
    outfit_hex: input.outfit_hex,
    harmony_score: input.harmony_score,
    confidence: input.confidence,
    lab: input.lab as AnalysisResult["lab"],
    body_metrics: input.body_metrics as AnalysisResult["body_metrics"],
    notes: input.notes,
  };
}

export async function deleteAnalysisSession(id: string): Promise<boolean> {
  const db = await getDb();
  db.run("DELETE FROM analysis_sessions WHERE id = ?", [id]);
  persistDb(db);
  return true;
}

export async function getDbStats(): Promise<DbStats> {
  const start = performance.now();
  const db = await getDb();

  const verRows = queryRows<{ version: string }>(
    db,
    "SELECT sqlite_version() AS version"
  );
  const count = (table: string) => {
    const r = queryRows<{ c: number }>(db, `SELECT COUNT(*) AS c FROM ${table}`);
    return Number(r[0]?.c ?? 0);
  };

  const stats: DbStats = {
    sqliteVersion: verRows[0]?.version ?? "3.x",
    engine: "SQLite 3 (sqlite/sqlite WASM Runtime)",
    tables: {
      seasons: count("seasons"),
      makeup_looks: count("makeup_looks"),
      makeup_products: count("makeup_products"),
      outfit_recommendations: count("outfit_recommendations"),
      analysis_sessions: count("analysis_sessions"),
    },
    queryTimeMs: Math.max(0.1, Number((performance.now() - start).toFixed(2))),
  };

  return stats;
}
