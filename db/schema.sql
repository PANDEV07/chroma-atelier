-- Chroma Atelier Personal Color Analysis - SQLite 3 Schema
-- Powered by SQLite (https://github.com/sqlite/sqlite)

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS seasons (
  id TEXT PRIMARY KEY,
  family TEXT NOT NULL CHECK (family IN ('Spring', 'Summer', 'Autumn', 'Winter')),
  name TEXT NOT NULL,
  name_id TEXT NOT NULL,
  tagline TEXT NOT NULL,
  description TEXT NOT NULL,
  undertone TEXT NOT NULL,
  value_level TEXT NOT NULL,
  chroma_level TEXT NOT NULL,
  contrast_level TEXT NOT NULL,
  target_l REAL NOT NULL,
  target_a REAL NOT NULL,
  target_b REAL NOT NULL,
  jewelry_metal TEXT NOT NULL,
  best_colors_json TEXT NOT NULL,
  neutrals_json TEXT NOT NULL,
  avoid_colors_json TEXT NOT NULL,
  hair_colors_json TEXT NOT NULL,
  celebrity_vibe TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS makeup_looks (
  id TEXT PRIMARY KEY,
  season_id TEXT NOT NULL,
  title TEXT NOT NULL,
  occasion TEXT NOT NULL,
  vibe TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  finish TEXT NOT NULL,
  description TEXT NOT NULL,
  shades_json TEXT NOT NULL,
  steps_json TEXT NOT NULL,
  FOREIGN KEY (season_id) REFERENCES seasons(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS makeup_products (
  id TEXT PRIMARY KEY,
  brand TEXT NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  shade_name TEXT NOT NULL,
  shade_hex TEXT NOT NULL,
  undertone TEXT NOT NULL,
  season_families TEXT NOT NULL,
  skin_types TEXT NOT NULL,
  finish TEXT NOT NULL,
  price_idr INTEGER NOT NULL,
  budget_tier TEXT NOT NULL,
  key_ingredients TEXT NOT NULL,
  why_it_fits TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS outfit_recommendations (
  id TEXT PRIMARY KEY,
  season_id TEXT NOT NULL,
  title TEXT NOT NULL,
  occasion TEXT NOT NULL,
  body_harmony TEXT NOT NULL,
  color_formula TEXT NOT NULL,
  palette_json TEXT NOT NULL,
  pieces_json TEXT NOT NULL,
  styling_tip TEXT NOT NULL,
  FOREIGN KEY (season_id) REFERENCES seasons(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS analysis_sessions (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  mode TEXT NOT NULL CHECK (mode IN ('selfie', 'fullbody', 'combined')),
  season_id TEXT NOT NULL,
  skin_type TEXT NOT NULL,
  undertone TEXT NOT NULL,
  skin_hex TEXT NOT NULL,
  hair_hex TEXT,
  eye_hex TEXT,
  outfit_hex TEXT,
  harmony_score INTEGER NOT NULL,
  confidence INTEGER NOT NULL,
  lab_json TEXT NOT NULL,
  body_metrics_json TEXT,
  notes TEXT,
  FOREIGN KEY (season_id) REFERENCES seasons(id)
);

CREATE INDEX IF NOT EXISTS idx_looks_season ON makeup_looks(season_id);
CREATE INDEX IF NOT EXISTS idx_outfits_season ON outfit_recommendations(season_id);
CREATE INDEX IF NOT EXISTS idx_products_category ON makeup_products(category);
CREATE INDEX IF NOT EXISTS idx_products_undertone ON makeup_products(undertone);
CREATE INDEX IF NOT EXISTS idx_sessions_created ON analysis_sessions(created_at DESC);
