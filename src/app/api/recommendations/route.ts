import { NextRequest, NextResponse } from "next/server";
import {
  getDbStats,
  getLooksBySeason,
  getOutfitsBySeason,
  getRecommendedProducts,
  getSeasonById,
} from "@/lib/sqlite";
import type { SkinTypeOption } from "@/lib/types";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const seasonId = searchParams.get("seasonId") || "warm-spring";
    const skinType = (searchParams.get("skinType") || "Semua Jenis Kulit") as SkinTypeOption;
    const category = searchParams.get("category") || "Semua";
    const budgetTier = searchParams.get("budgetTier") || "Semua";
    const occasion = searchParams.get("occasion") || "Semua";

    const season = await getSeasonById(seasonId);
    if (!season) {
      return NextResponse.json(
        { error: `Season '${seasonId}' tidak ditemukan di SQLite.` },
        { status: 404 }
      );
    }

    const [looks, outfits, products, stats] = await Promise.all([
      getLooksBySeason(season.id),
      getOutfitsBySeason(season.id, occasion),
      getRecommendedProducts({
        family: season.family,
        skinType,
        category,
        budgetTier,
      }),
      getDbStats(),
    ]);

    return NextResponse.json({
      season,
      looks,
      outfits,
      products,
      stats,
    });
  } catch (error) {
    console.error("GET /api/recommendations error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil rekomendasi dari SQLite." },
      { status: 500 }
    );
  }
}
