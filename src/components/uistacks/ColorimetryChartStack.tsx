"use client";

import { motion } from "framer-motion";
import type { LabMetrics, SeasonProfile } from "@/lib/types";

interface ColorimetryChartStackProps {
  lab: LabMetrics;
  skinHex: string;
  season: SeasonProfile;
  harmonyScore: number;
  confidence: number;
}

/**
 * UI Stacks (uistacks.dev) inspired Data Display & Chart block:
 * Interactive 2D Personal Color Coordinate Map (Cool <-> Warm x Deep <-> Light)
 * + Animated Radial Harmony Gauge.
 */
export function ColorimetryChartStack({
  lab,
  skinHex,
  season,
  harmonyScore,
  confidence,
}: ColorimetryChartStackProps) {
  // Map CIELAB b* - a* warmth axis to X (8..92%), L* value axis to Y (8..92%, top=Light)
  const warmth = lab.b - lab.a * 1.1;
  const xPct = Math.max(10, Math.min(90, 50 + warmth * 3.1));
  const yPct = Math.max(10, Math.min(90, 100 - ((lab.l - 42) / 42) * 80));

  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (harmonyScore / 100) * circumference;

  return (
    <div className="grid gap-4 md:grid-cols-12">
      {/* 2D Personal Color Map */}
      <div className="md:col-span-7 rounded-2xl border border-[#EAE3DA] bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-[#171412]">
              Peta Koordinat CIELAB 12-Season
            </p>
            <p className="text-[11px] text-[#7A7067]">
              Posisi undertone & kecerahan kulitmu pada spektrum warna
            </p>
          </div>
          <span className="rounded-full bg-[#F5F0EA] px-2.5 py-1 font-mono text-[10px] text-[#4E463F]">
            ITA° {lab.itaAngle}°
          </span>
        </div>

        <div className="relative h-52 w-full overflow-hidden rounded-xl border border-[#EFE9E1] bg-gradient-to-br from-[#F4F7FC] via-[#FAF7F2] to-[#F7EAE0]">
          {/* Quadrant Backgrounds */}
          <div className="grid h-full w-full grid-cols-2 grid-rows-2">
            <div className="border-r border-b border-dashed border-[#DFD7CE] bg-[#E8EEF8]/45 p-2.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#546B8E]">
                Summer • Cool Light
              </span>
            </div>
            <div className="border-b border-dashed border-[#DFD7CE] bg-[#FDEEE1]/55 p-2.5 text-right">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#B56945]">
                Spring • Warm Light
              </span>
            </div>
            <div className="border-r border-dashed border-[#DFD7CE] bg-[#E5E2F1]/45 p-2.5 flex items-end">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#4B4670]">
                Winter • Cool Deep
              </span>
            </div>
            <div className="bg-[#F3E2D4]/55 p-2.5 flex items-end justify-end">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8C4E32]">
                Autumn • Warm Deep
              </span>
            </div>
          </div>

          {/* Axis Labels */}
          <span className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 rounded bg-white/80 px-1.5 py-0.5 font-mono text-[9px] text-[#5B534B]">
            COOL
          </span>
          <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded bg-white/80 px-1.5 py-0.5 font-mono text-[9px] text-[#5B534B]">
            WARM
          </span>

          {/* User Coordinate Dot */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 280, damping: 20 }}
            style={{ left: `${xPct}%`, top: `${yPct}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            <div className="relative flex items-center justify-center">
              <span
                className="absolute h-10 w-10 animate-ping rounded-full opacity-25"
                style={{ backgroundColor: season.best_colors[0]?.hex || "#D97252" }}
              />
              <span
                className="relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-white shadow-md"
                style={{ backgroundColor: skinHex }}
                title={`Kulitmu: ${skinHex}`}
              />
              <span className="absolute top-7 whitespace-nowrap rounded-full bg-[#171412] px-2 py-0.5 text-[10px] font-medium text-white shadow">
                Kamu ({season.name})
              </span>
            </div>
          </motion.div>
        </div>

        {/* CIELAB Telemetry Row */}
        <div className="mt-3 grid grid-cols-4 gap-2">
          {[
            { label: "Lightness L*", val: lab.l.toFixed(1) },
            { label: "Red-Green a*", val: lab.a.toFixed(1) },
            { label: "Yellow-Blue b*", val: lab.b.toFixed(1) },
            { label: "Contrast", val: `${lab.contrastScore}%` },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded-xl bg-[#FAF8F5] px-2.5 py-2 text-center border border-[#EFE9E1]"
            >
              <p className="text-[10px] text-[#7A7067]">{m.label}</p>
              <p className="font-mono text-xs font-semibold text-[#171412]">
                {m.val}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Harmony Gauge & Core Dimensions */}
      <div className="md:col-span-5 flex flex-col justify-between rounded-2xl border border-[#EAE3DA] bg-white p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#171412]">
              Skor Harmoni & Akurasi
            </p>
            <p className="text-[11px] text-[#7A7067]">
              Kecocokan warna kulit & palet {season.family}
            </p>
          </div>
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
            <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
              <circle
                cx="40"
                cy="40"
                r={radius}
                fill="none"
                stroke="#F0EAE2"
                strokeWidth="7"
              />
              <motion.circle
                cx="40"
                cy="40"
                r={radius}
                fill="none"
                stroke={season.best_colors[0]?.hex || "#171412"}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: dashOffset }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute text-center">
              <span className="font-mono text-base font-bold text-[#171412]">
                {harmonyScore}
              </span>
              <span className="block text-[9px] text-[#7A7067]">/ 100</span>
            </div>
          </div>
        </div>

        <div className="my-3 space-y-2.5">
          {[
            { label: "Undertone", value: season.undertone },
            { label: "Kedalaman (Value)", value: season.value_level },
            { label: "Kejernihan (Chroma)", value: season.chroma_level },
            { label: "Kontras Fitur", value: season.contrast_level },
            { label: "Confidence Engine", value: `${confidence}% Match` },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between border-b border-[#F4EFE9] pb-1.5 text-xs last:border-0 last:pb-0"
            >
              <span className="text-[#7A7067]">{row.label}</span>
              <span className="font-medium text-[#171412]">{row.value}</span>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-[#FAF8F5] p-3 border border-[#EFE9E1]">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7A7067]">
            Logam Perhiasan Terbaik
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#171412]">
            {season.jewelry_metal}
          </p>
        </div>
      </div>
    </div>
  );
}
