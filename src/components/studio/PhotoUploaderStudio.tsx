"use client";

import { useRef, useState } from "react";
import {
  Camera,
  Crosshair,
  PersonStanding,
  ScanFace,
  Sparkles,
  Upload,
  Video,
  X,
  CheckCircle2,
} from "lucide-react";
import { SegmentedTabsStack } from "@/components/uistacks/SegmentedTabsStack";
import type { SamplePoints } from "@/lib/colorimetry";
import { STUDIO_PRESETS, generateStudioSampleDataUrl } from "@/lib/studio-samples";
import type { SkinTypeOption } from "@/lib/types";
import { cn } from "@/lib/utils";

export type AnalysisMode = "selfie" | "fullbody" | "combined";

const SKIN_TYPES: SkinTypeOption[] = [
  "Kombinasi",
  "Berminyak",
  "Kering",
  "Sensitif",
  "Normal",
];

interface PhotoUploaderStudioProps {
  mode: AnalysisMode;
  onModeChange: (m: AnalysisMode) => void;
  skinType: SkinTypeOption;
  onSkinTypeChange: (s: SkinTypeOption) => void;
  selfieUrl: string | null;
  fullBodyUrl: string | null;
  onSelfieChange: (url: string | null) => void;
  onFullBodyChange: (url: string | null) => void;
  samplePoints: SamplePoints;
  useCustomPoints: boolean;
  onSamplePointsChange: (pts: SamplePoints, custom: boolean) => void;
  isAnalyzing: boolean;
  onRunAnalysis: () => void;
}

export function PhotoUploaderStudio({
  mode,
  onModeChange,
  skinType,
  onSkinTypeChange,
  selfieUrl,
  fullBodyUrl,
  onSelfieChange,
  onFullBodyChange,
  samplePoints,
  useCustomPoints,
  onSamplePointsChange,
  isAnalyzing,
  onRunAnalysis,
}: PhotoUploaderStudioProps) {
  const selfieInputRef = useRef<HTMLInputElement>(null);
  const fullBodyInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraTarget, setCameraTarget] = useState<"selfie" | "fullbody">("selfie");
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [activePin, setActivePin] = useState<"skin" | "hair" | "eye" | null>(null);
  const [activePresetId, setActivePresetId] = useState<string | null>(null);

  const handleFileUpload = (
    file: File | undefined,
    target: "selfie" | "fullbody"
  ) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : null;
      setActivePresetId(null);
      if (target === "selfie") {
        onSelfieChange(result);
        onSamplePointsChange(
          {
            skin: { x: 0.5, y: 0.52 },
            hair: { x: 0.5, y: 0.16 },
            eye: { x: 0.42, y: 0.42 },
          },
          false
        );
      } else {
        onFullBodyChange(result);
      }
    };
    reader.readAsDataURL(file);
  };

  const openCamera = async (target: "selfie" | "fullbody") => {
    setCameraTarget(target);
    setCameraError(null);
    setCameraOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: target === "selfie" ? "user" : "environment",
          width: { ideal: 720 },
          height: { ideal: 900 },
        },
        audio: false,
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch {
      setCameraError(
        "Kamera tidak dapat diakses. Izinkan akses kamera di browser atau unggah foto langsung."
      );
    }
  };

  const closeCamera = () => {
    if (videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach((t) => t.stop());
      videoRef.current.srcObject = null;
    }
    setCameraOpen(false);
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 800;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
    setActivePresetId(null);
    if (cameraTarget === "selfie") {
      onSelfieChange(dataUrl);
    } else {
      onFullBodyChange(dataUrl);
    }
    closeCamera();
  };

  const applyStudioPreset = (presetId: string) => {
    const preset = STUDIO_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePresetId(preset.id);
    if (mode === "selfie" || mode === "combined") {
      onSelfieChange(generateStudioSampleDataUrl(preset, "selfie"));
    }
    if (mode === "fullbody" || mode === "combined") {
      onFullBodyChange(generateStudioSampleDataUrl(preset, "fullbody"));
    }
    onSamplePointsChange(
      {
        skin: { x: 0.5, y: 0.52 },
        hair: { x: 0.5, y: 0.17 },
        eye: { x: 0.415, y: 0.42 },
      },
      true
    );
  };

  const handleSelfieImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!activePin) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0.04, Math.min(0.96, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0.04, Math.min(0.96, (e.clientY - rect.top) / rect.height));
    onSamplePointsChange(
      {
        ...samplePoints,
        [activePin]: { x, y },
      },
      true
    );
    setActivePin(null);
  };

  const canAnalyze =
    (mode === "selfie" && Boolean(selfieUrl)) ||
    (mode === "fullbody" && Boolean(fullBodyUrl)) ||
    (mode === "combined" && Boolean(selfieUrl || fullBodyUrl));

  return (
    <div className="rounded-3xl border border-[#E7DFD5] bg-white p-5 sm:p-6 shadow-[0_12px_40px_rgba(23,20,18,0.05)]">
      {/* Mode Switcher */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#F1ECE5] pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EFE8] px-2.5 py-1 text-[11px] font-semibold text-[#5E544C]">
            <Sparkles className="h-3 w-3 text-[#C26A4A]" />
            Step 1 • Pilih Metode Analisis
          </span>
          <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#171412]">
            Studio Selfie & Full Body
          </h2>
        </div>

        <SegmentedTabsStack
          layoutId="analysis-mode-tabs"
          value={mode}
          onChange={onModeChange}
          items={[
            {
              id: "combined",
              label: "Selfie + Full Body",
              icon: <Sparkles className="h-3.5 w-3.5" />,
            },
            {
              id: "selfie",
              label: "Metode Selfie",
              icon: <ScanFace className="h-3.5 w-3.5" />,
            },
            {
              id: "fullbody",
              label: "Foto Full Body",
              icon: <PersonStanding className="h-3.5 w-3.5" />,
            },
          ]}
        />
      </div>

      {/* Quick Studio Sample Presets */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#FAF8F5] px-3.5 py-2.5 border border-[#EFE9E1]">
        <span className="text-xs font-medium text-[#5E554D]">
          Belum ada foto? Coba 1-klik sampel studio:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {STUDIO_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyStudioPreset(p.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer",
                activePresetId === p.id
                  ? "border-[#171412] bg-[#171412] text-white"
                  : "border-[#E3DBD1] bg-white text-[#2F2A26] hover:border-[#171412]"
              )}
            >
              <span
                className="h-2.5 w-2.5 rounded-full border border-black/15"
                style={{ backgroundColor: p.skinHex }}
              />
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Upload Dropzones */}
      <div
        className={cn(
          "mt-5 grid gap-5",
          mode === "combined" ? "md:grid-cols-2" : "grid-cols-1"
        )}
      >
        {/* SELFIE ZONE */}
        {mode === "selfie" || mode === "combined" ? (
          <div className="flex flex-col rounded-2xl border border-[#EAE3DA] bg-[#FCFBF9] p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#171412] text-white">
                  <ScanFace className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#171412]">
                    Foto Selfie (Wajah & Undertone)
                  </p>
                  <p className="text-[11px] text-[#7A7067]">
                    Cahaya natural tanpa filter untuk hasil CIELAB paling akurat
                  </p>
                </div>
              </div>
              {selfieUrl ? (
                <button
                  type="button"
                  onClick={() => onSelfieChange(null)}
                  className="rounded-lg p-1.5 text-[#7A7067] hover:bg-[#EFE9E1] hover:text-[#171412] cursor-pointer"
                  aria-label="Hapus foto selfie"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </div>

            {selfieUrl ? (
              <div className="space-y-3">
                <div
                  onClick={handleSelfieImageClick}
                  className={cn(
                    "relative mx-auto aspect-[4/4.5] max-h-80 w-full overflow-hidden rounded-2xl border border-[#E5DDD3] bg-[#F3EEE7]",
                    activePin ? "cursor-crosshair ring-2 ring-[#C26A4A]" : ""
                  )}
                >
                  <img
                    src={selfieUrl}
                    alt="Preview Selfie"
                    className="h-full w-full object-cover"
                  />

                  {/* Interactive Sample Point Markers */}
                  {(["skin", "hair", "eye"] as const).map((k) => {
                    const pt = samplePoints[k];
                    const labels = {
                      skin: "Kulit",
                      hair: "Rambut",
                      eye: "Mata",
                    };
                    return (
                      <div
                        key={k}
                        style={{
                          left: `${pt.x * 100}%`,
                          top: `${pt.y * 100}%`,
                        }}
                        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                      >
                        <div className="flex items-center gap-1 rounded-full bg-[#171412]/85 px-2 py-0.5 text-[10px] font-medium text-white shadow backdrop-blur-sm border border-white/60">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                          {labels[k]}
                        </div>
                      </div>
                    );
                  })}

                  {activePin ? (
                    <div className="absolute inset-x-3 bottom-3 rounded-xl bg-[#171412]/90 px-3 py-2 text-center text-[11px] text-white backdrop-blur">
                      Klik area{" "}
                      <strong className="text-amber-300">
                        {activePin === "skin"
                          ? "pipi/dahi"
                          : activePin === "hair"
                            ? "rambut"
                            : "iris mata"}
                      </strong>{" "}
                      pada fotomu untuk kalibrasi titik warna
                    </div>
                  ) : null}
                </div>

                {/* Pipette Calibration Controls */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white p-2.5 border border-[#ECE5DC]">
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5E554D]">
                    <Crosshair className="h-3.5 w-3.5 text-[#C26A4A]" />
                    Kalibrasi Pipette{" "}
                    {useCustomPoints ? "(Custom)" : "(Auto-Detect)"}:
                  </span>
                  <div className="flex gap-1.5">
                    {(
                      [
                        { id: "skin", label: "Titik Kulit" },
                        { id: "hair", label: "Titik Rambut" },
                        { id: "eye", label: "Titik Mata" },
                      ] as const
                    ).map((pin) => (
                      <button
                        key={pin.id}
                        type="button"
                        onClick={() =>
                          setActivePin(activePin === pin.id ? null : pin.id)
                        }
                        className={cn(
                          "rounded-lg px-2 py-1 text-[11px] font-medium transition cursor-pointer",
                          activePin === pin.id
                            ? "bg-[#C26A4A] text-white"
                            : "bg-[#F5F0EA] text-[#3B3530] hover:bg-[#EAE2D8]"
                        )}
                      >
                        {pin.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#DFD6CB] bg-white px-4 py-9 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAF4ED] text-[#B86344]">
                  <Camera className="h-6 w-6" />
                </div>
                <p className="text-sm font-semibold text-[#171412]">
                  Unggah Foto Selfie atau Ambil Live
                </p>
                <p className="mt-1 max-w-xs text-xs text-[#7A7067]">
                  Deteksi otomatis undertone kulit, warna rambut, dan tingkat
                  kontras wajahmu secara akurat.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => selfieInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#171412] px-4 py-2 text-xs font-medium text-white hover:bg-[#2F2A26] transition cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Pilih Foto Selfie
                  </button>
                  <button
                    type="button"
                    onClick={() => openCamera("selfie")}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD7CD] bg-white px-4 py-2 text-xs font-medium text-[#171412] hover:bg-[#F7F3EE] transition cursor-pointer"
                  >
                    <Video className="h-3.5 w-3.5" />
                    Buka Kamera
                  </button>
                </div>
              </div>
            )}

            <input
              ref={selfieInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFileUpload(e.target.files?.[0], "selfie")}
            />
          </div>
        ) : null}

        {/* FULL BODY ZONE */}
        {mode === "fullbody" || mode === "combined" ? (
          <div className="flex flex-col rounded-2xl border border-[#EAE3DA] bg-[#FCFBF9] p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2F4A47] text-white">
                  <PersonStanding className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#171412]">
                    Foto Full Body (Audit Outfit & Proporsi)
                  </p>
                  <p className="text-[11px] text-[#7A7067]">
                    Scan warna pakaian, skor harmoni outfit, & saran proporsi
                  </p>
                </div>
              </div>
              {fullBodyUrl ? (
                <button
                  type="button"
                  onClick={() => onFullBodyChange(null)}
                  className="rounded-lg p-1.5 text-[#7A7067] hover:bg-[#EFE9E1] hover:text-[#171412] cursor-pointer"
                  aria-label="Hapus foto full body"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </div>

            {fullBodyUrl ? (
              <div className="space-y-3">
                <div className="relative mx-auto aspect-[3/4] max-h-80 w-full overflow-hidden rounded-2xl border border-[#E5DDD3] bg-[#F3EEE7]">
                  <img
                    src={fullBodyUrl}
                    alt="Preview Full Body"
                    className="h-full w-full object-contain bg-[#F4F0EA]"
                  />
                  {/* Subtle anatomical scan zone overlay */}
                  <div className="pointer-events-none absolute inset-x-[26%] top-[24%] bottom-[45%] rounded-xl border border-dashed border-white/80 bg-black/5">
                    <span className="absolute -top-2.5 left-2 rounded bg-[#171412]/80 px-1.5 py-0.5 text-[9px] text-white">
                      Zona Atasan
                    </span>
                  </div>
                  <div className="pointer-events-none absolute inset-x-[28%] top-[55%] bottom-[13%] rounded-xl border border-dashed border-white/80 bg-black/5">
                    <span className="absolute -top-2.5 left-2 rounded bg-[#171412]/80 px-1.5 py-0.5 text-[9px] text-white">
                      Zona Bawahan
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2 border border-[#ECE5DC] text-[11px] text-[#5E554D]">
                  <span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Siap scan harmoni warna & proporsi tubuh
                  </span>
                  <button
                    type="button"
                    onClick={() => fullBodyInputRef.current?.click()}
                    className="font-medium text-[#171412] underline underline-offset-2 cursor-pointer"
                  >
                    Ganti Foto
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#DFD6CB] bg-white px-4 py-9 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF4F2] text-[#2F4A47]">
                  <PersonStanding className="h-6 w-6" />
                </div>
                <p className="text-sm font-semibold text-[#171412]">
                  Unggah Foto Full Body (OOTD)
                </p>
                <p className="mt-1 max-w-xs text-xs text-[#7A7067]">
                  Kami mendeteksi warna pakaian yang sedang dikenakan, menghitung
                  Harmony Score, dan menyarankan Color Swap terbaik.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => fullBodyInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#2F4A47] px-4 py-2 text-xs font-medium text-white hover:bg-[#233937] transition cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Pilih Foto Full Body
                  </button>
                  <button
                    type="button"
                    onClick={() => openCamera("fullbody")}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD7CD] bg-white px-4 py-2 text-xs font-medium text-[#171412] hover:bg-[#F7F3EE] transition cursor-pointer"
                  >
                    <Video className="h-3.5 w-3.5" />
                    Kamera
                  </button>
                </div>
              </div>
            )}

            <input
              ref={fullBodyInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFileUpload(e.target.files?.[0], "fullbody")}
            />
          </div>
        ) : null}
      </div>

      {/* Skin Type Selector + Run Analysis CTA */}
      <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-[#EFE9E1] bg-[#FAF8F5] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#171412]">
            Jenis Kulit Wajahmu (untuk Rekomendasi Produk Make Up):
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {SKIN_TYPES.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => onSkinTypeChange(st)}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer",
                  skinType === st
                    ? "border-[#171412] bg-[#171412] text-white shadow-sm"
                    : "border-[#DFD7CD] bg-white text-[#524A43] hover:border-[#171412]"
                )}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          disabled={!canAnalyze || isAnalyzing}
          onClick={onRunAnalysis}
          className={cn(
            "inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold transition shadow-md cursor-pointer",
            canAnalyze && !isAnalyzing
              ? "bg-[#171412] text-white hover:bg-[#2E2824] active:scale-[0.99]"
              : "bg-[#D8D0C6] text-[#847A70] cursor-not-allowed shadow-none"
          )}
        >
          <Sparkles className="h-4 w-4 text-amber-300" />
          {isAnalyzing
            ? "Menganalisis Personal Color..."
            : "Analisis Personal Color Sekarang"}
        </button>
      </div>

      {/* Live Webcam Modal */}
      {cameraOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl border border-[#E7DFD5]">
            <div className="flex items-center justify-between border-b border-[#EFE9E1] px-4 py-3">
              <p className="text-sm font-semibold text-[#171412]">
                Kamera {cameraTarget === "selfie" ? "Selfie Wajah" : "Full Body"}
              </p>
              <button
                type="button"
                onClick={closeCamera}
                className="rounded-lg p-1 hover:bg-[#F3EEE8] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[3/4] bg-[#171412]">
              {cameraError ? (
                <div className="flex h-full items-center justify-center p-6 text-center text-xs text-white/90">
                  {cameraError}
                </div>
              ) : (
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  className="h-full w-full object-cover"
                />
              )}
              {!cameraError && cameraTarget === "selfie" ? (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="h-60 w-44 rounded-[999px] border-2 border-dashed border-white/75" />
                </div>
              ) : null}
            </div>

            <div className="flex items-center justify-end gap-2 p-4 bg-[#FAF8F5]">
              <button
                type="button"
                onClick={closeCamera}
                className="rounded-xl border border-[#DFD7CD] bg-white px-4 py-2 text-xs font-medium text-[#171412] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={Boolean(cameraError)}
                onClick={capturePhoto}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#171412] px-5 py-2 text-xs font-semibold text-white hover:bg-[#2E2824] disabled:opacity-50 cursor-pointer"
              >
                <Camera className="h-3.5 w-3.5" />
                Ambil Foto
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
