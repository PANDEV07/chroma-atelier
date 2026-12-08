"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Database,
  Layers,
  Sparkles,
  CheckCircle2,
  X,
} from "lucide-react";
import {
  AgentReasoningStack,
  type PipelineStep,
} from "@/components/uistacks/AgentReasoningStack";
import {
  PhotoUploaderStudio,
  type AnalysisMode,
} from "@/components/studio/PhotoUploaderStudio";
import { RecommendationsTabs } from "@/components/studio/RecommendationsTabs";
import {
  analyzeFullBodyImage,
  analyzeSelfieImage,
  type SamplePoints,
} from "@/lib/colorimetry";
import type {
  AnalysisResult,
  DbStats,
  MakeupLook,
  MakeupProduct,
  OutfitRecommendation,
  SeasonProfile,
  SkinTypeOption,
} from "@/lib/types";

interface ChromaStudioAppProps {
  initialSeasons: SeasonProfile[];
  initialAnalysis: AnalysisResult;
  initialLooks: MakeupLook[];
  initialProducts: MakeupProduct[];
  initialOutfits: OutfitRecommendation[];
  initialSessions: AnalysisResult[];
  initialStats: DbStats;
}

const DEFAULT_STEPS: PipelineStep[] = [
  {
    id: "vision",
    label: "1. Ekstraksi Zona Kulit, Rambut & Mata",
    detail: "Segmentasi piksel YCbCr & normalisasi cahaya natural",
    status: "pending",
  },
  {
    id: "lab",
    label: "2. Kalkulasi CIELAB & ITA° Undertone",
    detail: "Menghitung L*, a*, b*, Chroma, dan kontras fitur wajah",
    status: "pending",
  },
  {
    id: "body",
    label: "3. Scan Foto Full Body & Harmoni Outfit",
    detail: "Klasterisasi warna pakaian & evaluasi proporsi vertikal",
    status: "pending",
  },
  {
    id: "sqlite",
    label: "4. Query Katalog Relasional SQLite 3",
    detail: "Memuat makeup looks, produk sesuai kulit, & outfit blueprint",
    status: "pending",
  },
];

export function ChromaStudioApp({
  initialSeasons,
  initialAnalysis,
  initialLooks,
  initialProducts,
  initialOutfits,
  initialSessions,
  initialStats,
}: ChromaStudioAppProps) {
  const resultsRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<AnalysisMode>("combined");
  const [skinType, setSkinType] = useState<SkinTypeOption>("Kombinasi");
  const [selfieUrl, setSelfieUrl] = useState<string | null>(null);
  const [fullBodyUrl, setFullBodyUrl] = useState<string | null>(null);
  const [samplePoints, setSamplePoints] = useState<SamplePoints>({
    skin: { x: 0.5, y: 0.52 },
    hair: { x: 0.5, y: 0.16 },
    eye: { x: 0.42, y: 0.42 },
  });
  const [useCustomPoints, setUseCustomPoints] = useState(false);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showPipeline, setShowPipeline] = useState(false);
  const [pipelineSteps, setPipelineSteps] = useState<PipelineStep[]>(DEFAULT_STEPS);

  const [analysis, setAnalysis] = useState<AnalysisResult>(initialAnalysis);
  const [looks, setLooks] = useState<MakeupLook[]>(initialLooks);
  const [products, setProducts] = useState<MakeupProduct[]>(initialProducts);
  const [outfits, setOutfits] = useState<OutfitRecommendation[]>(initialOutfits);
  const [sessions, setSessions] = useState<AnalysisResult[]>(initialSessions);
  const [dbStats, setDbStats] = useState<DbStats>(initialStats);
  const [skinTypeFilter, setSkinTypeFilter] =
    useState<SkinTypeOption>("Semua Jenis Kulit");
  const [showDbModal, setShowDbModal] = useState(false);

  const updateStep = (
    id: string,
    patch: Partial<PipelineStep>
  ) => {
    setPipelineSteps((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...patch } : s))
    );
  };

  const fetchRecommendationsFromSqlite = async (
    seasonId: string,
    selectedSkin: SkinTypeOption = "Semua Jenis Kulit"
  ) => {
    const params = new URLSearchParams({
      seasonId,
      skinType: selectedSkin,
    });
    const res = await fetch(`/api/recommendations?${params.toString()}`);
    if (!res.ok) throw new Error("Gagal query SQLite");
    const data = await res.json();
    setLooks(data.looks);
    setProducts(data.products);
    setOutfits(data.outfits);
    if (data.stats) setDbStats(data.stats);
    return data.season as SeasonProfile;
  };

  const handleRunAnalysis = async () => {
    setIsAnalyzing(true);
    setShowPipeline(true);
    setPipelineSteps(DEFAULT_STEPS.map((s) => ({ ...s, status: "pending", durationMs: undefined })));

    try {
      // Step 1: Vision extraction
      const t0 = performance.now();
      updateStep("vision", { status: "running" });
      await new Promise((r) => setTimeout(r, 240));

      let selfieResult: Awaited<ReturnType<typeof analyzeSelfieImage>> | null = null;
      if (selfieUrl && (mode === "selfie" || mode === "combined")) {
        selfieResult = await analyzeSelfieImage(
          selfieUrl,
          initialSeasons,
          useCustomPoints ? samplePoints : undefined
        );
      }
      updateStep("vision", {
        status: "done",
        durationMs: Math.round(performance.now() - t0),
        detail: selfieResult
          ? `Kulit ${selfieResult.skinHex} • Rambut ${selfieResult.hairHex} • Kontras ${selfieResult.lab.contrastScore}%`
          : "Mengambil referensi kulit dari zona wajah foto full body",
      });

      // Step 2: CIELAB classification
      const t1 = performance.now();
      updateStep("lab", { status: "running" });
      await new Promise((r) => setTimeout(r, 220));

      let fullBodyResult: Awaited<ReturnType<typeof analyzeFullBodyImage>> | null = null;
      if (fullBodyUrl && (mode === "fullbody" || mode === "combined")) {
        fullBodyResult = await analyzeFullBodyImage(
          fullBodyUrl,
          selfieResult?.season ?? null,
          initialSeasons
        );
      }

      const finalSeason =
        selfieResult?.season ?? fullBodyResult?.season ?? initialSeasons[1];
      const finalLab = selfieResult?.lab ?? fullBodyResult!.lab;
      const finalUndertone = selfieResult?.undertone ?? fullBodyResult!.undertone;
      const finalSkinHex = selfieResult?.skinHex ?? fullBodyResult!.skinHex;
      const finalHairHex = selfieResult?.hairHex ?? fullBodyResult!.hairHex;
      const finalEyeHex = selfieResult?.eyeHex ?? fullBodyResult!.eyeHex;
      const finalConfidence = selfieResult?.confidence ?? fullBodyResult!.confidence;

      updateStep("lab", {
        status: "done",
        durationMs: Math.round(performance.now() - t1),
        detail: `L*=${finalLab.l} a*=${finalLab.a} b*=${finalLab.b} → ${finalSeason.name} (${finalUndertone})`,
      });

      // Step 3: Full body harmony
      const t2 = performance.now();
      updateStep("body", { status: "running" });
      await new Promise((r) => setTimeout(r, 200));
      updateStep("body", {
        status: "done",
        durationMs: Math.round(performance.now() - t2),
        detail: fullBodyResult
          ? `Harmony Score ${fullBodyResult.bodyMetrics.outfitHarmonyScore}% • ${fullBodyResult.bodyMetrics.silhouetteType}`
          : "Mode Selfie aktif — rekomendasi outfit disiapkan dari profil 12-Season",
      });

      // Step 4: SQLite query & save session
      const t3 = performance.now();
      updateStep("sqlite", { status: "running" });

      const harmonyScore = fullBodyResult
        ? fullBodyResult.bodyMetrics.outfitHarmonyScore
        : Math.min(97, finalConfidence + 2);

      const sessionMode: AnalysisMode =
        selfieResult && fullBodyResult
          ? "combined"
          : fullBodyResult
            ? "fullbody"
            : "selfie";

      const [, savedRes] = await Promise.all([
        fetchRecommendationsFromSqlite(finalSeason.id, "Semua Jenis Kulit"),
        fetch("/api/sessions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: sessionMode,
            season_id: finalSeason.id,
            skin_type: skinType,
            undertone: finalUndertone,
            skin_hex: finalSkinHex,
            hair_hex: finalHairHex,
            eye_hex: finalEyeHex,
            outfit_hex: fullBodyResult?.outfitHex,
            harmony_score: harmonyScore,
            confidence: finalConfidence,
            lab: finalLab,
            body_metrics: fullBodyResult?.bodyMetrics,
            notes: `Analisis ${sessionMode} untuk kulit ${skinType}`,
          }),
        }),
      ]);

      const savedData = savedRes.ok ? await savedRes.json() : null;
      const newResult: AnalysisResult = savedData?.session ?? {
        id: `local-${Date.now()}`,
        created_at: new Date().toISOString().slice(0, 19).replace("T", " "),
        mode: sessionMode,
        season: finalSeason,
        skin_type: skinType,
        undertone: finalUndertone,
        skin_hex: finalSkinHex,
        hair_hex: finalHairHex,
        eye_hex: finalEyeHex,
        outfit_hex: fullBodyResult?.outfitHex,
        harmony_score: harmonyScore,
        confidence: finalConfidence,
        lab: finalLab,
        body_metrics: fullBodyResult?.bodyMetrics,
      };

      setAnalysis(newResult);
      setSkinTypeFilter(skinType);
      setSessions((prev) => [newResult, ...prev.filter((p) => p.id !== newResult.id)].slice(0, 20));

      updateStep("sqlite", {
        status: "done",
        durationMs: Math.round(performance.now() - t3),
        detail: `SQLite 3 menyinkronkan looks, produk kulit ${skinType}, & 3 outfit ${finalSeason.name}`,
      });

      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 280);
    } catch (err) {
      console.error("Analysis failed:", err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSelectSeasonManual = async (seasonId: string) => {
    const chosen = await fetchRecommendationsFromSqlite(seasonId, "Semua Jenis Kulit");
    setAnalysis((prev) => ({
      ...prev,
      season: chosen,
      undertone: chosen.undertone.includes("Warm")
        ? "Warm"
        : chosen.undertone.includes("Cool")
          ? "Cool"
          : "Neutral",
      lab: {
        ...prev.lab,
        l: chosen.target_l,
        a: chosen.target_a,
        b: chosen.target_b,
      },
    }));
  };

  const handleLoadSession = async (session: AnalysisResult) => {
    setAnalysis(session);
    setSkinTypeFilter(session.skin_type);
    await fetchRecommendationsFromSqlite(session.season.id, "Semua Jenis Kulit");
  };

  const handleDeleteSession = async (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    await fetch(`/api/sessions?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Minimalist Header */}
      <header className="sticky top-0 z-40 border-b border-[#EAE3DA]/90 bg-[#FAF8F5]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#171412] text-[#FAF8F5] shadow-sm">
              <Sparkles className="h-4 w-4 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-lg font-semibold tracking-tight text-[#171412]">
                  Chroma Atelier
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#EFE7DD] px-2 py-0.5 text-[10px] font-semibold text-[#5E544C]">
                  <Layers className="h-2.5 w-2.5" />
                  UI Stacks
                </span>
              </div>
              <p className="text-[11px] text-[#7A7067]">
                Personal Color • Makeup Looks • Skin Products • Outfit Stylist
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowDbModal(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E3DBD0] bg-white px-3 py-1.5 text-[11px] font-medium text-[#3F3934] hover:border-[#171412] transition cursor-pointer"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <Database className="h-3 w-3 text-[#6D645B]" />
              <span className="font-mono">SQLite {dbStats.sqliteVersion}</span>
              <span className="hidden md:inline text-[#8A8076]">
                • {dbStats.queryTimeMs}ms
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 space-y-8">
        {/* Editorial Hero */}
        <section className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#E5DDD3] bg-white px-3.5 py-1.5 text-xs font-medium text-[#5A5048] shadow-xs"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C26A4A]" />
            Analisis 12-Season Personal Color • Metode Selfie & Foto Full Body
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-4 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#171412] leading-[1.12]"
          >
            Temukan Palet Warna, Makeup Looks & Outfit Terbaikmu
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-sm sm:text-base leading-relaxed text-[#635A52]"
          >
            Unggah foto <strong>selfie</strong> untuk mengukur undertone CIELAB &
            kontras wajahmu, serta foto <strong>full body</strong> untuk audit
            harmoni pakaian. Dapatkan kurasi makeup looks, produk skincare-makeup
            sesuai jenis kulit, dan panduan outfit lengkap dari database{" "}
            <strong>SQLite</strong>.
          </motion.p>
        </section>

        {/* Studio Analyzer Uploader */}
        <PhotoUploaderStudio
          mode={mode}
          onModeChange={setMode}
          skinType={skinType}
          onSkinTypeChange={setSkinType}
          selfieUrl={selfieUrl}
          fullBodyUrl={fullBodyUrl}
          onSelfieChange={setSelfieUrl}
          onFullBodyChange={setFullBodyUrl}
          samplePoints={samplePoints}
          useCustomPoints={useCustomPoints}
          onSamplePointsChange={(pts, custom) => {
            setSamplePoints(pts);
            setUseCustomPoints(custom);
          }}
          isAnalyzing={isAnalyzing}
          onRunAnalysis={handleRunAnalysis}
        />

        {/* Animated UI Stacks AI Execution Trace */}
        <AnimatePresence>
          {showPipeline ? (
            <AgentReasoningStack
              steps={pipelineSteps}
              isRunning={isAnalyzing}
            />
          ) : null}
        </AnimatePresence>

        {/* Results & Recommendations Workspace */}
        <section ref={resultsRef} className="scroll-mt-20">
          <RecommendationsTabs
            analysis={analysis}
            allSeasons={initialSeasons}
            looks={looks}
            products={products}
            outfits={outfits}
            sessions={sessions}
            selfieUrl={selfieUrl}
            skinTypeFilter={skinTypeFilter}
            onSkinTypeFilterChange={setSkinTypeFilter}
            onSelectSeasonManual={handleSelectSeasonManual}
            onLoadSession={handleLoadSession}
            onDeleteSession={handleDeleteSession}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-14 border-t border-[#EAE3DA] bg-white/70 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-[#7A7067] sm:flex-row sm:px-6">
          <p>
            <strong className="text-[#171412]">Chroma Atelier</strong> — Personal
            Color Analysis (Selfie & Full Body)
          </p>
          <p className="font-mono text-[11px]">
            Powered by SQLite {dbStats.sqliteVersion} (sqlite/sqlite) • UI Stacks
            Pattern • Vercel
          </p>
        </div>
      </footer>

      {/* SQLite Telemetry Inspector Modal */}
      {showDbModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md rounded-3xl border border-[#E7DFD5] bg-white p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#F1ECE5] pb-3">
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4 text-[#171412]" />
                <h3 className="text-sm font-semibold text-[#171412]">
                  SQLite 3 Engine Inspector
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowDbModal(false)}
                className="rounded-lg p-1 hover:bg-[#F3EEE8] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="flex items-center justify-between rounded-xl bg-emerald-50 border border-emerald-200/70 px-3 py-2 text-emerald-900">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  {dbStats.engine}
                </span>
                <span className="font-mono font-semibold">
                  v{dbStats.sqliteVersion}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { table: "seasons", rows: dbStats.tables.seasons },
                  { table: "makeup_looks", rows: dbStats.tables.makeup_looks },
                  { table: "makeup_products", rows: dbStats.tables.makeup_products },
                  {
                    table: "outfit_recommendations",
                    rows: dbStats.tables.outfit_recommendations,
                  },
                  {
                    table: "analysis_sessions",
                    rows: sessions.length,
                  },
                  { table: "query_latency", rows: `${dbStats.queryTimeMs} ms` },
                ].map((item) => (
                  <div
                    key={item.table}
                    className="rounded-xl border border-[#EFE9E1] bg-[#FAF8F5] px-3 py-2"
                  >
                    <p className="font-mono text-[10px] text-[#7A7067]">
                      {item.table}
                    </p>
                    <p className="font-mono text-sm font-semibold text-[#171412]">
                      {item.rows}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-[11px] leading-relaxed text-[#756B62]">
                Seluruh 12 profil personal color, 24 makeup looks, 35+ produk kulit,
                36 outfit rekomendasi, dan riwayat analisis dikueri secara relasional
                melalui mesin SQLite 3 (<code>data/chroma-studio.sqlite</code>).
              </p>
            </div>
          </motion.div>
        </div>
      ) : null}
    </div>
  );
}
