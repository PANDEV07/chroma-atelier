import { ChromaStudioApp } from "@/components/studio/ChromaStudioApp";
import {
  getAllSeasons,
  getAnalysisSessions,
  getDbStats,
  getLooksBySeason,
  getOutfitsBySeason,
  getRecommendedProducts,
} from "@/lib/sqlite";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [seasons, sessions, stats] = await Promise.all([
    getAllSeasons(),
    getAnalysisSessions(15),
    getDbStats(),
  ]);

  const initialAnalysis = sessions[0] ?? {
    id: "default-warm-spring",
    created_at: new Date().toISOString().slice(0, 19).replace("T", " "),
    mode: "combined" as const,
    season: seasons[1] ?? seasons[0],
    skin_type: "Kombinasi" as const,
    undertone: "Warm" as const,
    skin_hex: "#DFB792",
    hair_hex: "#3F2A1E",
    eye_hex: "#4B3324",
    outfit_hex: "#F27457",
    harmony_score: 93,
    confidence: 94,
    lab: {
      l: 71.2,
      a: 12.8,
      b: 21.4,
      itaAngle: 44.6,
      chroma: 24.9,
      hueAngle: 59.1,
      contrastScore: 58,
    },
  };

  const [looks, products, outfits] = await Promise.all([
    getLooksBySeason(initialAnalysis.season.id),
    getRecommendedProducts({ family: initialAnalysis.season.family }),
    getOutfitsBySeason(initialAnalysis.season.id),
  ]);

  return (
    <ChromaStudioApp
      initialSeasons={seasons}
      initialAnalysis={initialAnalysis}
      initialLooks={looks}
      initialProducts={products}
      initialOutfits={outfits}
      initialSessions={sessions}
      initialStats={stats}
    />
  );
}
