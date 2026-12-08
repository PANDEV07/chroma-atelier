import { NextResponse } from "next/server";
import { getAllSeasons, getDbStats } from "@/lib/sqlite";

export const runtime = "nodejs";

export async function GET() {
  try {
    const [seasons, stats] = await Promise.all([getAllSeasons(), getDbStats()]);
    return NextResponse.json({ seasons, stats });
  } catch (error) {
    console.error("GET /api/seasons error:", error);
    return NextResponse.json(
      { error: "Gagal memuat data personal color dari SQLite." },
      { status: 500 }
    );
  }
}
