"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Database,
  Droplets,
  Heart,
  Palette,
  PersonStanding,
  Shirt,
  ShoppingBag,
  Sparkles,
  Trash2,
  Wand2,
} from "lucide-react";
import { SegmentedTabsStack } from "@/components/uistacks/SegmentedTabsStack";
import { ColorimetryChartStack } from "@/components/uistacks/ColorimetryChartStack";
import { VirtualDrapeStage } from "@/components/uistacks/VirtualDrapeStage";
import type {
  AnalysisResult,
  MakeupLook,
  MakeupProduct,
  OutfitRecommendation,
  SeasonProfile,
  SkinTypeOption,
} from "@/lib/types";
import { cn, formatIDR } from "@/lib/utils";

type ResultTabId = "profile" | "makeup" | "products" | "outfits" | "history";

const PRODUCT_CATEGORIES = [
  "Semua",
  "Foundation & Cushion",
  "Blush",
  "Lip Product",
  "Eyeshadow",
  "Complexion & Powder",
  "Highlighter & Contour",
];

const BUDGET_TIERS = ["Semua", "Drugstore & Lokal", "Mid-Range", "High-End"];

const OUTFIT_OCCASIONS = [
  "Semua",
  "Casual Harian",
  "Office & Kampus",
  "Date & Brunch",
  "Formal & Kondangan",
  "Street & Chic",
];

interface RecommendationsTabsProps {
  analysis: AnalysisResult;
  allSeasons: SeasonProfile[];
  looks: MakeupLook[];
  products: MakeupProduct[];
  outfits: OutfitRecommendation[];
  sessions: AnalysisResult[];
  selfieUrl: string | null;
  skinTypeFilter: SkinTypeOption;
  onSkinTypeFilterChange: (s: SkinTypeOption) => void;
  onSelectSeasonManual: (seasonId: string) => void;
  onLoadSession: (session: AnalysisResult) => void;
  onDeleteSession: (id: string) => void;
}

export function RecommendationsTabs({
  analysis,
  allSeasons,
  looks,
  products,
  outfits,
  sessions,
  selfieUrl,
  skinTypeFilter,
  onSkinTypeFilterChange,
  onSelectSeasonManual,
  onLoadSession,
  onDeleteSession,
}: RecommendationsTabsProps) {
  const [activeTab, setActiveTab] = useState<ResultTabId>("profile");
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [selectedBudget, setSelectedBudget] = useState<string>("Semua");
  const [selectedOccasion, setSelectedOccasion] = useState<string>("Semua");
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});

  const toggleSave = (id: string) => {
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredProducts = products.filter((p) => {
    if (selectedCategory !== "Semua" && p.category !== selectedCategory) return false;
    if (selectedBudget !== "Semua" && p.budget_tier !== selectedBudget) return false;
    if (
      skinTypeFilter !== "Semua Jenis Kulit" &&
      !p.skin_types.includes(skinTypeFilter) &&
      !p.skin_types.includes("Semua Jenis Kulit")
    ) {
      return false;
    }
    return true;
  });

  const filteredOutfits = outfits.filter((o) => {
    if (selectedOccasion !== "Semua" && o.occasion !== selectedOccasion) return false;
    return true;
  });

  const season = analysis.season;

  return (
    <div className="space-y-6">
      {/* Season Banner Header */}
      <motion.div
        key={season.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-[#E7DFD5] bg-white p-6 shadow-[0_12px_36px_rgba(23,20,18,0.05)]"
      >
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: season.best_colors[0]?.hex || "#E8A284" }}
        />
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white shadow-sm"
                style={{ backgroundColor: season.best_colors[0]?.hex || "#171412" }}
              >
                <Sparkles className="h-3 w-3" />
                {season.family} Family • {analysis.mode === "combined" ? "Selfie + Full Body" : analysis.mode === "fullbody" ? "Full Body" : "Selfie"}
              </span>
              <span className="rounded-full border border-[#E6DFD6] bg-[#FAF8F5] px-3 py-1 text-xs font-medium text-[#544C45]">
                Kulit: {analysis.skin_type}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6DFD6] bg-white px-2.5 py-1 font-mono text-[11px] text-[#544C45]">
                <span
                  className="h-3 w-3 rounded-full border border-black/15"
                  style={{ backgroundColor: analysis.skin_hex }}
                />
                {analysis.skin_hex}
              </span>
            </div>

            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#171412]">
              {season.name}{" "}
              <span className="font-normal text-[#7A7067]">— {season.name_id}</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#574F48]">
              {season.description}
            </p>
            <p className="mt-2.5 text-xs text-[#7A7067]">
              <strong className="text-[#171412]">Inspirasi Gaya & Aura:</strong>{" "}
              {season.celebrity_vibe}
            </p>
          </div>

          {/* 12-Season Quick Explorer Dropdown */}
          <div className="flex flex-col gap-2 rounded-2xl border border-[#EFE9E1] bg-[#FAF8F5] p-3.5 lg:w-64 shrink-0">
            <label
              htmlFor="season-switcher"
              className="text-[11px] font-semibold uppercase tracking-wider text-[#6D645B]"
            >
              Jelajahi 12-Season SQLite
            </label>
            <select
              id="season-switcher"
              value={season.id}
              onChange={(e) => onSelectSeasonManual(e.target.value)}
              className="rounded-xl border border-[#DFD7CD] bg-white px-3 py-2 text-xs font-medium text-[#171412] focus:border-[#171412] focus:outline-none cursor-pointer"
            >
              {allSeasons.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.family})
                </option>
              ))}
            </select>
            <div className="mt-1 flex items-center gap-1">
              {season.best_colors.slice(0, 6).map((c) => (
                <span
                  key={c.hex}
                  className="h-5 flex-1 rounded-md border border-black/10"
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Navigation Tabs (UI Stacks Style) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedTabsStack
          layoutId="results-main-tabs"
          value={activeTab}
          onChange={setActiveTab}
          items={[
            {
              id: "profile",
              label: "Profil & Draping",
              icon: <Palette className="h-3.5 w-3.5" />,
            },
            {
              id: "makeup",
              label: "Looks Make Up",
              badge: looks.length,
              icon: <Wand2 className="h-3.5 w-3.5" />,
            },
            {
              id: "products",
              label: "Produk Make Up Kulit",
              badge: filteredProducts.length,
              icon: <ShoppingBag className="h-3.5 w-3.5" />,
            },
            {
              id: "outfits",
              label: "Rekomendasi Outfit",
              badge: outfits.length,
              icon: <Shirt className="h-3.5 w-3.5" />,
            },
            {
              id: "history",
              label: "Riwayat SQLite",
              badge: sessions.length,
              icon: <Database className="h-3.5 w-3.5" />,
            },
          ]}
        />
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === "profile" ? (
          <motion.div
            key="tab-profile"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="space-y-5"
          >
            <ColorimetryChartStack
              lab={analysis.lab}
              skinHex={analysis.skin_hex}
              season={season}
              harmonyScore={analysis.harmony_score}
              confidence={analysis.confidence}
            />

            {/* Full Body Outfit Harmony Audit (if available) */}
            {analysis.body_metrics ? (
              <div className="rounded-2xl border border-[#E5DDD3] bg-white p-5 shadow-[0_6px_24px_rgba(23,20,18,0.04)]">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2F4A47] text-white">
                      <PersonStanding className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#171412]">
                        Audit Foto Full Body & Harmoni Outfit
                      </h3>
                      <p className="text-xs text-[#756B62]">
                        {analysis.body_metrics.verticalBalance} •{" "}
                        {analysis.body_metrics.silhouetteType}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#EEF4F2] px-3.5 py-2 text-right">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#2F4A47]">
                      Outfit Harmony Score
                    </span>
                    <span className="font-mono text-lg font-bold text-[#171412]">
                      {analysis.body_metrics.outfitHarmonyScore}%
                    </span>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-12">
                  {/* Detected Outfit Palette */}
                  <div className="md:col-span-6 space-y-2.5">
                    <p className="text-xs font-semibold text-[#171412]">
                      Palet Pakaian Terdeteksi di Foto Full Body:
                    </p>
                    {analysis.body_metrics.detectedOutfitColors.map((col, idx) => (
                      <div
                        key={col.hex + idx}
                        className="flex items-center justify-between rounded-xl border border-[#EFE9E1] bg-[#FAF8F5] px-3 py-2.5"
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className="h-7 w-7 rounded-lg border border-black/15 shadow-inner"
                            style={{ backgroundColor: col.hex }}
                          />
                          <div>
                            <p className="text-xs font-semibold text-[#171412]">
                              {col.name}
                            </p>
                            <p className="font-mono text-[10px] text-[#7A7067]">
                              {col.hex} • Area {col.percentage}%
                            </p>
                          </div>
                        </div>
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold",
                            col.matchScore >= 82
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-amber-100 text-amber-800"
                          )}
                        >
                          {col.matchScore}% Match
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Proportion Tip + Color Swap */}
                  <div className="md:col-span-6 space-y-3">
                    <div className="rounded-xl border border-[#EFE9E1] bg-[#FAF8F5] p-3.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2F4A47]">
                        Saran Proporsi Siluet Tubuh
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#3F3934]">
                        {analysis.body_metrics.proportionTip}
                      </p>
                    </div>

                    {analysis.body_metrics.colorSwapSuggestions.map((swap, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-[#EAE3DA] bg-white p-3.5"
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <span
                            className="h-5 w-5 rounded-md border border-black/15"
                            style={{ backgroundColor: swap.fromHex }}
                          />
                          <ArrowRight className="h-3.5 w-3.5 text-[#7A7067]" />
                          <span
                            className="h-5 w-5 rounded-md border border-black/15"
                            style={{ backgroundColor: swap.toHex }}
                          />
                          <span className="text-xs font-semibold text-[#171412]">
                            Upgrade ke {swap.toName}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-[#625951]">
                          {swap.reason}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}

            {/* Virtual Draping Studio */}
            <VirtualDrapeStage
              season={season}
              selfieUrl={selfieUrl}
              skinHex={analysis.skin_hex}
            />
          </motion.div>
        ) : null}

        {/* TAB 2: MAKEUP LOOKS */}
        {activeTab === "makeup" ? (
          <motion.div
            key="tab-makeup"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="grid gap-5 lg:grid-cols-2"
          >
            {looks.map((look) => (
              <div
                key={look.id}
                className="flex flex-col justify-between rounded-3xl border border-[#EAE3DA] bg-white p-5 shadow-[0_8px_28px_rgba(23,20,18,0.04)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-[#171412] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                          {look.occasion}
                        </span>
                        <span className="rounded-full bg-[#F5EFE8] px-2.5 py-0.5 text-[10px] font-medium text-[#5E544C]">
                          {look.finish}
                        </span>
                        <span className="rounded-full border border-[#E7DFD5] px-2.5 py-0.5 text-[10px] text-[#6D645B]">
                          Level: {look.difficulty}
                        </span>
                      </div>
                      <h3 className="mt-2 font-serif text-2xl font-semibold text-[#171412]">
                        {look.title}
                      </h3>
                      <p className="text-xs font-medium text-[#9A6852]">
                        Vibe: {look.vibe}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSave(look.id)}
                      className={cn(
                        "rounded-full border p-2 transition cursor-pointer",
                        savedIds[look.id]
                          ? "border-rose-300 bg-rose-50 text-rose-600"
                          : "border-[#E7DFD5] text-[#7A7067] hover:text-[#171412]"
                      )}
                      aria-label="Simpan look"
                    >
                      <Heart
                        className={cn(
                          "h-4 w-4",
                          savedIds[look.id] ? "fill-rose-500" : ""
                        )}
                      />
                    </button>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-[#5E554D]">
                    {look.description}
                  </p>

                  {/* Visual Shade Breakdown */}
                  <div className="mt-4 space-y-3 rounded-2xl bg-[#FAF8F5] p-3.5 border border-[#EFE9E1]">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6D645B]">
                      Peta Warna & 4-Pan Eyeshadow
                    </p>

                    {/* 4-Pan Eyeshadow */}
                    <div className="grid grid-cols-4 gap-2">
                      {look.shades.eyeshadow.map((pan) => (
                        <div
                          key={pan.name}
                          className="overflow-hidden rounded-xl border border-black/10 bg-white"
                        >
                          <div
                            className="h-10 w-full"
                            style={{ backgroundColor: pan.hex }}
                          />
                          <div className="p-1.5 text-center">
                            <p className="truncate text-[10px] font-medium text-[#171412]">
                              {pan.name}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Key Face & Lip Swatches */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                      {[
                        { label: "Base", data: look.shades.foundation },
                        { label: "Blush", data: look.shades.blush },
                        { label: "Lip", data: look.shades.lip },
                        { label: "Eyeliner", data: look.shades.eyeliner },
                        { label: "Highlight", data: look.shades.highlighter },
                      ].map((slot) => (
                        <div
                          key={slot.label}
                          className="flex items-center gap-2 rounded-xl bg-white px-2.5 py-2 border border-[#ECE5DC]"
                        >
                          <span
                            className="h-6 w-6 shrink-0 rounded-full border border-black/15"
                            style={{ backgroundColor: slot.data.hex }}
                          />
                          <div className="min-w-0">
                            <p className="text-[9px] uppercase tracking-wider text-[#7A7067]">
                              {slot.label}
                            </p>
                            <p className="truncate text-[11px] font-semibold text-[#171412]">
                              {slot.data.name}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Step-by-Step Guide */}
                  <div className="mt-4">
                    <p className="mb-2 text-xs font-semibold text-[#171412]">
                      Langkah Aplikasi:
                    </p>
                    <ol className="space-y-2">
                      {look.steps.map((step, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#4E463F]"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFE8DF] font-mono text-[10px] font-semibold text-[#171412]">
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        ) : null}

        {/* TAB 3: MAKEUP PRODUCTS FOR SKIN */}
        {activeTab === "products" ? (
          <motion.div
            key="tab-products"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="space-y-4"
          >
            {/* Filter Bar */}
            <div className="rounded-2xl border border-[#EAE3DA] bg-white p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-[#B86344]" />
                  <p className="text-xs font-semibold text-[#171412]">
                    Filter Rekomendasi Produk untuk Kulit {season.family}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      "Semua Jenis Kulit",
                      "Berminyak",
                      "Kering",
                      "Kombinasi",
                      "Sensitif",
                      "Normal",
                    ] as SkinTypeOption[]
                  ).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => onSkinTypeFilterChange(st)}
                      className={cn(
                        "rounded-full border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer",
                        skinTypeFilter === st
                          ? "border-[#171412] bg-[#171412] text-white"
                          : "border-[#E5DDD3] bg-[#FAF8F5] text-[#5C534B] hover:border-[#171412]"
                      )}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F3EEE8] pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={cn(
                        "rounded-xl px-2.5 py-1 text-[11px] font-medium transition cursor-pointer",
                        selectedCategory === cat
                          ? "bg-[#EFE7DD] text-[#171412] font-semibold"
                          : "text-[#70675E] hover:bg-[#FAF8F5]"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  {BUDGET_TIERS.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setSelectedBudget(b)}
                      className={cn(
                        "rounded-lg border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer",
                        selectedBudget === b
                          ? "border-[#171412] bg-[#171412] text-white"
                          : "border-[#E5DDD3] bg-white text-[#665D54]"
                      )}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#DFD6CB] bg-white p-8 text-center">
                <p className="text-sm font-semibold text-[#171412]">
                  Tidak ada produk persis di kombinasi filter ini
                </p>
                <p className="mt-1 text-xs text-[#7A7067]">
                  Coba ubah kategori atau pilih &quot;Semua Jenis Kulit&quot; untuk
                  melihat semua rekomendasi {season.family}.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#EAE3DA] bg-white p-4 transition hover:border-[#C9BFB3] hover:shadow-[0_10px_28px_rgba(23,20,18,0.06)]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[#9A6852]">
                            {prod.brand} • {prod.category}
                          </span>
                          <h4 className="mt-1 text-sm font-semibold text-[#171412] leading-snug">
                            {prod.name}
                          </h4>
                        </div>
                        <span className="shrink-0 rounded-lg bg-[#FAF8F5] border border-[#EAE3DA] px-2 py-1 font-mono text-[11px] font-semibold text-[#171412]">
                          {formatIDR(prod.price_idr)}
                        </span>
                      </div>

                      {/* Shade Swatch Card */}
                      <div className="mt-3 flex items-center gap-2.5 rounded-xl bg-[#FAF8F5] p-2.5 border border-[#EFE9E1]">
                        <span
                          className="h-9 w-9 shrink-0 rounded-full border-2 border-white shadow"
                          style={{ backgroundColor: prod.shade_hex }}
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-[#171412]">
                            Shade: {prod.shade_name}
                          </p>
                          <p className="text-[11px] text-[#7A7067]">
                            Finish: {prod.finish} • Undertone {prod.undertone}
                          </p>
                        </div>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-[#4F4740]">
                        {prod.why_it_fits}
                      </p>
                    </div>

                    <div className="mt-4 space-y-2 border-t border-[#F3EEE8] pt-3">
                      <p className="text-[11px] text-[#6D645B]">
                        <strong className="text-[#171412]">Kandungan Utama:</strong>{" "}
                        {prod.key_ingredients}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <div className="flex flex-wrap gap-1">
                          {prod.skin_types.map((st) => (
                            <span
                              key={st}
                              className="rounded-full bg-[#F5EFE8] px-2 py-0.5 text-[10px] font-medium text-[#5A5048]"
                            >
                              {st}
                            </span>
                          ))}
                        </div>
                        <span className="text-[10px] font-semibold text-[#7A7067]">
                          {prod.budget_tier}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        ) : null}

        {/* TAB 4: OUTFIT RECOMMENDATIONS */}
        {activeTab === "outfits" ? (
          <motion.div
            key="tab-outfits"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#EAE3DA] bg-white px-4 py-3">
              <span className="text-xs font-semibold text-[#171412]">
                Filter Occasion Outfit ({season.name}):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {OUTFIT_OCCASIONS.map((occ) => (
                  <button
                    key={occ}
                    type="button"
                    onClick={() => setSelectedOccasion(occ)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-[11px] font-medium transition cursor-pointer",
                      selectedOccasion === occ
                        ? "border-[#171412] bg-[#171412] text-white"
                        : "border-[#E5DDD3] bg-[#FAF8F5] text-[#5C534B] hover:border-[#171412]"
                    )}
                  >
                    {occ}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              {(filteredOutfits.length > 0 ? filteredOutfits : outfits).map(
                (outfit) => (
                  <div
                    key={outfit.id}
                    className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#EAE3DA] bg-white shadow-[0_8px_28px_rgba(23,20,18,0.04)]"
                  >
                    <div>
                      {/* Visual Color-Blocked Outfit Header */}
                      <div className="flex h-16 w-full">
                        {outfit.palette.map((hex, i) => (
                          <div
                            key={hex + i}
                            className="flex-1 transition-all hover:flex-[1.4]"
                            style={{ backgroundColor: hex }}
                            title={hex}
                          />
                        ))}
                      </div>

                      <div className="p-5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full bg-[#171412] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                            {outfit.occasion}
                          </span>
                          <span className="rounded-full bg-[#EEF4F2] px-2.5 py-0.5 text-[10px] font-medium text-[#2F4A47]">
                            {outfit.body_harmony}
                          </span>
                        </div>

                        <h3 className="mt-2 font-serif text-xl font-semibold text-[#171412]">
                          {outfit.title}
                        </h3>
                        <p className="text-[11px] font-medium text-[#8C644E]">
                          Formula: {outfit.color_formula}
                        </p>

                        {/* Pieces Breakdown */}
                        <div className="mt-4 space-y-2">
                          {outfit.pieces.map((piece) => (
                            <div
                              key={piece.slot + piece.item}
                              className="flex items-center gap-2.5 rounded-xl border border-[#F1ECE5] bg-[#FCFBF9] p-2.5"
                            >
                              <span
                                className="h-8 w-8 shrink-0 rounded-lg border border-black/15 shadow-inner"
                                style={{ backgroundColor: piece.hex }}
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A7067]">
                                    {piece.slot}
                                  </span>
                                  <span className="font-mono text-[10px] text-[#7A7067]">
                                    {piece.colorName}
                                  </span>
                                </div>
                                <p className="truncate text-xs font-semibold text-[#171412]">
                                  {piece.item}
                                </p>
                                <p className="text-[10px] text-[#7A7067]">
                                  Bahan: {piece.fabric}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-[#F2ECE4] bg-[#FAF8F5] px-5 py-3.5">
                      <p className="text-[11px] leading-relaxed text-[#4F4740]">
                        <strong className="text-[#171412]">Styling Tip: </strong>
                        {outfit.styling_tip}
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>
          </motion.div>
        ) : null}

        {/* TAB 5: SQLITE HISTORY */}
        {activeTab === "history" ? (
          <motion.div
            key="tab-history"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="rounded-3xl border border-[#EAE3DA] bg-white p-5"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#171412]">
                  Riwayat Analisis Tersimpan di SQLite
                </h3>
                <p className="text-xs text-[#756B62]">
                  Setiap sesi Selfie & Full Body dicatat di tabel{" "}
                  <code className="font-mono text-[#171412]">analysis_sessions</code>
                </p>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {sessions.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#EFE9E1] bg-[#FCFBF9] p-3.5 hover:border-[#171412]/30 transition"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onLoadSession(s);
                      setActiveTab("profile");
                    }}
                    className="flex flex-1 items-center gap-3 text-left cursor-pointer"
                  >
                    <div className="flex flex-col items-center gap-1">
                      <span
                        className="h-9 w-9 rounded-full border-2 border-white shadow"
                        style={{ backgroundColor: s.skin_hex }}
                      />
                      <span className="font-mono text-[9px] text-[#7A7067]">
                        {s.harmony_score}%
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="truncate text-sm font-semibold text-[#171412]">
                          {s.season.name}
                        </p>
                        <span className="rounded-full bg-[#EFE8DF] px-2 py-0.5 text-[10px] font-medium text-[#4F4740]">
                          {s.mode}
                        </span>
                      </div>
                      <p className="text-xs text-[#6B625A]">
                        Kulit {s.skin_type} • Undertone {s.undertone}
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-[10px] text-[#8A8076]">
                        <Clock className="h-3 w-3" />
                        {s.created_at}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteSession(s.id)}
                    className="rounded-lg p-2 text-[#8C8278] hover:bg-rose-50 hover:text-rose-600 transition cursor-pointer"
                    aria-label="Hapus sesi"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
