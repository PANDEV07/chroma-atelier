import { NextRequest, NextResponse } from "next/server";
import {
  deleteAnalysisSession,
  getAnalysisSessions,
  saveAnalysisSession,
} from "@/lib/sqlite";
import type { SkinTypeOption } from "@/lib/types";

export const runtime = "nodejs";

export async function GET() {
  try {
    const sessions = await getAnalysisSessions(20);
    return NextResponse.json({ sessions });
  } catch (error) {
    console.error("GET /api/sessions error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil riwayat analisis SQLite." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const id =
      typeof body.id === "string" && body.id.trim().length > 0
        ? body.id
        : `sess-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    const saved = await saveAnalysisSession({
      id,
      mode: body.mode || "selfie",
      season_id: body.season_id || "warm-spring",
      skin_type: (body.skin_type || "Kombinasi") as SkinTypeOption,
      undertone: body.undertone || "Warm",
      skin_hex: body.skin_hex || "#DFB792",
      hair_hex: body.hair_hex,
      eye_hex: body.eye_hex,
      outfit_hex: body.outfit_hex,
      harmony_score: Number(body.harmony_score ?? 90),
      confidence: Number(body.confidence ?? 92),
      lab: body.lab || { l: 70, a: 12, b: 18, itaAngle: 45, chroma: 21, hueAngle: 56, contrastScore: 55 },
      body_metrics: body.body_metrics,
      notes: body.notes,
    });

    if (!saved) {
      return NextResponse.json(
        { error: "Season ID tidak valid." },
        { status: 400 }
      );
    }

    return NextResponse.json({ session: saved }, { status: 201 });
  } catch (error) {
    console.error("POST /api/sessions error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan sesi ke SQLite." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Parameter id dibutuhkan." }, { status: 400 });
    }
    await deleteAnalysisSession(id);
    return NextResponse.json({ deleted: true, id });
  } catch (error) {
    console.error("DELETE /api/sessions error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus sesi dari SQLite." },
      { status: 500 }
    );
  }
}
