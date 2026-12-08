"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Sparkles, Ban } from "lucide-react";
import type { SeasonProfile } from "@/lib/types";
import { cn, getContrastText } from "@/lib/utils";

interface VirtualDrapeStageProps {
  season: SeasonProfile;
  selfieUrl: string | null;
  skinHex: string;
}

/**
 * Interactive Korean-style Virtual Color Draping stage.
 * Wraps the user's selfie (or skin tone portrait) with clickable seasonal drapes
 * so users can compare Best Colors vs Avoid Colors side by side.
 */
export function VirtualDrapeStage({
  season,
  selfieUrl,
  skinHex,
}: VirtualDrapeStageProps) {
  const [drapeMode, setDrapeMode] = useState<"best" | "avoid">("best");
  const [selectedHex, setSelectedHex] = useState<string>(
    season.best_colors[0]?.hex || "#F27457"
  );
  const [selectedName, setSelectedName] = useState<string>(
    season.best_colors[0]?.name || "Signature"
  );
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const activeSwatches =
    drapeMode === "best" ? season.best_colors : season.avoid_colors;

  const handleCopy = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1400);
  };

  return (
    <div className="rounded-2xl border border-[#EAE3DA] bg-white p-5 shadow-[0_6px_24px_rgba(23,20,18,0.04)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl font-semibold text-[#171412]">
            Virtual Color Draping Studio
          </h3>
          <p className="text-xs text-[#756B62]">
            Klik warna drape untuk melihat pantulan warna tepat di dekat wajahmu
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[#E7DFD5] bg-[#F6F2EC] p-1">
          <button
            type="button"
            onClick={() => {
              setDrapeMode("best");
              if (season.best_colors[0]) {
                setSelectedHex(season.best_colors[0].hex);
                setSelectedName(season.best_colors[0].name);
              }
            }}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer",
              drapeMode === "best"
                ? "bg-white text-[#171412] shadow-sm"
                : "text-[#6D645B] hover:text-[#171412]"
            )}
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            Best Colors
          </button>
          <button
            type="button"
            onClick={() => {
              setDrapeMode("avoid");
              if (season.avoid_colors[0]) {
                setSelectedHex(season.avoid_colors[0].hex);
                setSelectedName(season.avoid_colors[0].name);
              }
            }}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer",
              drapeMode === "avoid"
                ? "bg-white text-[#171412] shadow-sm"
                : "text-[#6D645B] hover:text-[#171412]"
            )}
          >
            <Ban className="h-3.5 w-3.5 text-rose-600" />
            Hindari
          </button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-12 items-center">
        {/* Live Draping Frame */}
        <div className="md:col-span-5">
          <motion.div
            animate={{ backgroundColor: selectedHex }}
            transition={{ duration: 0.35 }}
            className="relative mx-auto flex aspect-[4/5] max-w-[270px] flex-col items-center justify-end overflow-hidden rounded-3xl p-4 shadow-inner ring-1 ring-black/10"
          >
            {/* Subtle cloth fold gradient */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(155deg, rgba(255,255,255,0.22) 0%, transparent 45%, rgba(0,0,0,0.16) 100%)",
              }}
            />

            {/* Face Portrait Oval */}
            <div className="relative z-10 mb-5 h-44 w-36 overflow-hidden rounded-[999px] border-4 border-white/90 shadow-xl bg-[#FAF8F5]">
              {selfieUrl ? (
                <img
                  src={selfieUrl}
                  alt="Selfie Virtual Draping"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div
                  className="flex h-full w-full flex-col items-center justify-center p-4 text-center"
                  style={{ backgroundColor: skinHex }}
                >
                  <span
                    className="rounded-full px-2.5 py-1 font-mono text-[10px] font-medium backdrop-blur-sm"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.75)",
                      color: "#171412",
                    }}
                  >
                    Skin {skinHex}
                  </span>
                </div>
              )}
            </div>

            {/* Drape Label Pill */}
            <div className="relative z-10 flex w-full items-center justify-between rounded-2xl bg-white/92 px-3 py-2 backdrop-blur-md shadow-sm">
              <div>
                <p className="text-[11px] font-semibold text-[#171412] leading-tight">
                  {selectedName}
                </p>
                <p className="font-mono text-[10px] text-[#6D645B]">
                  {selectedHex}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(selectedHex)}
                className="inline-flex items-center gap-1 rounded-lg bg-[#171412] px-2 py-1 text-[10px] font-medium text-white hover:bg-[#2F2A26] cursor-pointer"
              >
                {copiedHex === selectedHex ? (
                  <>
                    <Check className="h-3 w-3" /> Disalin
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" /> HEX
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Interactive Swatch Grid */}
        <div className="md:col-span-7 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {activeSwatches.map((sw) => {
              const active = sw.hex.toUpperCase() === selectedHex.toUpperCase();
              return (
                <button
                  key={sw.name + sw.hex}
                  type="button"
                  onClick={() => {
                    setSelectedHex(sw.hex);
                    setSelectedName(sw.name);
                  }}
                  className={cn(
                    "group flex flex-col overflow-hidden rounded-xl border text-left transition cursor-pointer",
                    active
                      ? "border-[#171412] ring-2 ring-[#171412]/15 -translate-y-0.5 shadow-sm"
                      : "border-[#EAE3DA] hover:border-[#C9BFB3]"
                  )}
                >
                  <div
                    className="h-12 w-full flex items-end justify-end p-1.5"
                    style={{ backgroundColor: sw.hex }}
                  >
                    {active ? (
                      <span
                        className="rounded-full p-0.5"
                        style={{
                          backgroundColor: "rgba(255,255,255,0.85)",
                          color: "#171412",
                        }}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                    ) : null}
                  </div>
                  <div className="bg-white p-2">
                    <p className="truncate text-[11px] font-semibold text-[#171412]">
                      {sw.name}
                    </p>
                    <p className="font-mono text-[10px] text-[#7A7067]">
                      {sw.role || sw.hex}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {drapeMode === "avoid" ? (
            <div className="rounded-xl border border-rose-200/80 bg-rose-50/70 p-3 text-xs text-rose-900">
              <span className="font-semibold">Kenapa perlu dihindari: </span>
              {season.avoid_colors.find((c) => c.hex === selectedHex)?.reason ||
                "Warna ini dapat menciptakan bayangan kurang segar di area wajahmu."}
            </div>
          ) : (
            <div className="rounded-xl border border-[#EAE3DA] bg-[#FAF8F5] p-3">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#6D645B]">
                4 Core Wardrobe Neutrals ({season.name})
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {season.neutrals.map((n) => (
                  <button
                    key={n.name}
                    type="button"
                    onClick={() => {
                      setSelectedHex(n.hex);
                      setSelectedName(n.name);
                    }}
                    className="flex items-center gap-2 rounded-lg border border-[#E6DFD6] bg-white px-2.5 py-1.5 text-left hover:border-[#171412] transition cursor-pointer"
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded-full border border-black/15"
                      style={{ backgroundColor: n.hex }}
                    />
                    <span className="truncate text-[11px] font-medium text-[#171412]">
                      {n.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Hair color recommendations */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] font-semibold text-[#6D645B]">
              Rekomendasi Warna Rambut:
            </span>
            {season.hair_colors.map((h) => (
              <span
                key={h.name}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E6DFD6] bg-white px-2.5 py-1 text-[11px] font-medium text-[#171412]"
              >
                <span
                  className="h-3 w-3 rounded-full border border-black/10"
                  style={{ backgroundColor: h.hex }}
                />
                {h.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle hidden color contrast helper to ensure utility is tree-shaken cleanly */}
      <span className="sr-only">{getContrastText(selectedHex)}</span>
    </div>
  );
}
