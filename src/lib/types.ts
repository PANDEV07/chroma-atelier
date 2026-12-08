export type SeasonFamily = "Spring" | "Summer" | "Autumn" | "Winter";

export type SkinTypeOption =
  | "Semua Jenis Kulit"
  | "Berminyak"
  | "Kering"
  | "Kombinasi"
  | "Sensitif"
  | "Normal";

export interface ColorSwatch {
  name: string;
  hex: string;
  role?: string;
  reason?: string;
}

export interface SeasonProfile {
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
  best_colors: ColorSwatch[];
  neutrals: ColorSwatch[];
  avoid_colors: ColorSwatch[];
  hair_colors: ColorSwatch[];
  celebrity_vibe: string;
}

export interface MakeupLookShades {
  foundation: { name: string; hex: string };
  blush: { name: string; hex: string };
  eyeshadow: { name: string; hex: string }[];
  eyeliner: { name: string; hex: string };
  lip: { name: string; hex: string };
  highlighter: { name: string; hex: string };
}

export interface MakeupLook {
  id: string;
  season_id: string;
  title: string;
  occasion: string;
  vibe: string;
  difficulty: string;
  finish: string;
  description: string;
  shades: MakeupLookShades;
  steps: string[];
}

export interface MakeupProduct {
  id: string;
  brand: string;
  name: string;
  category: string;
  shade_name: string;
  shade_hex: string;
  undertone: string;
  season_families: string[];
  skin_types: string[];
  finish: string;
  price_idr: number;
  budget_tier: string;
  key_ingredients: string;
  why_it_fits: string;
}

export interface OutfitPiece {
  slot: string;
  item: string;
  colorName: string;
  hex: string;
  fabric: string;
}

export interface OutfitRecommendation {
  id: string;
  season_id: string;
  title: string;
  occasion: string;
  body_harmony: string;
  color_formula: string;
  palette: string[];
  pieces: OutfitPiece[];
  styling_tip: string;
}

export interface LabMetrics {
  l: number;
  a: number;
  b: number;
  itaAngle: number;
  chroma: number;
  hueAngle: number;
  contrastScore: number;
}

export interface FullBodyMetrics {
  detectedOutfitColors: { name: string; hex: string; percentage: number; matchScore: number }[];
  silhouetteType: string;
  proportionTip: string;
  verticalBalance: string;
  outfitHarmonyScore: number;
  colorSwapSuggestions: { fromHex: string; toHex: string; toName: string; reason: string }[];
}

export interface AnalysisResult {
  id: string;
  created_at: string;
  mode: "selfie" | "fullbody" | "combined";
  season: SeasonProfile;
  skin_type: SkinTypeOption;
  undertone: "Warm" | "Cool" | "Neutral";
  skin_hex: string;
  hair_hex: string;
  eye_hex: string;
  outfit_hex?: string;
  harmony_score: number;
  confidence: number;
  lab: LabMetrics;
  body_metrics?: FullBodyMetrics;
  notes?: string;
}

export interface DbStats {
  sqliteVersion: string;
  engine: string;
  tables: {
    seasons: number;
    makeup_looks: number;
    makeup_products: number;
    outfit_recommendations: number;
    analysis_sessions: number;
  };
  queryTimeMs: number;
}
