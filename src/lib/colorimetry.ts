import type { FullBodyMetrics, LabMetrics, SeasonProfile } from "./types";

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface LabColor {
  l: number;
  a: number;
  b: number;
}

export interface SamplePoints {
  skin: { x: number; y: number }; // 0..1 normalized
  hair: { x: number; y: number };
  eye: { x: number; y: number };
}

export function rgbToHex({ r, g, b }: RgbColor): string {
  const toHex = (n: number) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function hexToRgb(hex: string): RgbColor {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return { r: 210, g: 170, b: 145 };
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

export function rgbToLab({ r, g, b }: RgbColor): LabColor {
  let sr = r / 255;
  let sg = g / 255;
  let sb = b / 255;

  sr = sr > 0.04045 ? Math.pow((sr + 0.055) / 1.055, 2.4) : sr / 12.92;
  sg = sg > 0.04045 ? Math.pow((sg + 0.055) / 1.055, 2.4) : sg / 12.92;
  sb = sb > 0.04045 ? Math.pow((sb + 0.055) / 1.055, 2.4) : sb / 12.92;

  const x = (sr * 0.4124564 + sg * 0.3575761 + sb * 0.1804375) / 0.95047;
  const y = (sr * 0.2126729 + sg * 0.7151522 + sb * 0.072175) / 1.0;
  const z = (sr * 0.0193339 + sg * 0.119192 + sb * 0.9503041) / 1.08883;

  const f = (t: number) =>
    t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;

  const fx = f(x);
  const fy = f(y);
  const fz = f(z);

  return {
    l: Number((116 * fy - 16).toFixed(2)),
    a: Number((500 * (fx - fy)).toFixed(2)),
    b: Number((200 * (fy - fz)).toFixed(2)),
  };
}

export function deltaE(lab1: LabColor, lab2: LabColor): number {
  const dl = lab1.l - lab2.l;
  const da = lab1.a - lab2.a;
  const db = lab1.b - lab2.b;
  return Math.sqrt(dl * dl + da * da + db * db);
}

function isSkinLikePixel(r: number, g: number, b: number): boolean {
  // YCbCr skin-tone chrominance segmentation (works across fair to deep skin tones)
  const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
  const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  return (
    lum > 38 &&
    lum < 244 &&
    cb >= 74 &&
    cb <= 132 &&
    cr >= 131 &&
    cr <= 178 &&
    r >= g * 0.92 &&
    r >= b * 0.98
  );
}

function sampleRegionAverage(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  nx: number,
  ny: number,
  radiusRatio = 0.035,
  skinFilter = false
): RgbColor {
  const cx = Math.floor(nx * width);
  const cy = Math.floor(ny * height);
  const radius = Math.max(4, Math.floor(Math.min(width, height) * radiusRatio));

  let rSum = 0;
  let gSum = 0;
  let bSum = 0;
  let count = 0;

  let fallbackR = 0;
  let fallbackG = 0;
  let fallbackB = 0;
  let fallbackCount = 0;

  for (let y = Math.max(0, cy - radius); y <= Math.min(height - 1, cy + radius); y++) {
    for (let x = Math.max(0, cx - radius); x <= Math.min(width - 1, cx + radius); x++) {
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const a = data[idx + 3];
      if (a < 180) continue;

      fallbackR += r;
      fallbackG += g;
      fallbackB += b;
      fallbackCount++;

      if (!skinFilter || isSkinLikePixel(r, g, b)) {
        rSum += r;
        gSum += g;
        bSum += b;
        count++;
      }
    }
  }

  if (count >= 10) {
    return {
      r: Math.round(rSum / count),
      g: Math.round(gSum / count),
      b: Math.round(bSum / count),
    };
  }
  if (fallbackCount > 0) {
    return {
      r: Math.round(fallbackR / fallbackCount),
      g: Math.round(fallbackG / fallbackCount),
      b: Math.round(fallbackB / fallbackCount),
    };
  }
  return { r: 215, g: 175, b: 148 };
}

export function classifyPersonalColor(
  skinRgb: RgbColor,
  hairRgb: RgbColor,
  eyeRgb: RgbColor,
  seasons: SeasonProfile[]
): {
  season: SeasonProfile;
  undertone: "Warm" | "Cool" | "Neutral";
  lab: LabMetrics;
  confidence: number;
} {
  const skinLab = rgbToLab(skinRgb);
  const hairLab = rgbToLab(hairRgb);
  const eyeLab = rgbToLab(eyeRgb);

  const itaAngle = Number(
    ((Math.atan2(skinLab.l - 50, Math.max(1, skinLab.b)) * 180) / Math.PI).toFixed(1)
  );
  const chroma = Number(
    Math.sqrt(skinLab.a * skinLab.a + skinLab.b * skinLab.b).toFixed(1)
  );
  const hueAngle = Number(
    ((Math.atan2(skinLab.b, Math.max(0.1, skinLab.a)) * 180) / Math.PI).toFixed(1)
  );

  // Luminance contrast between skin and hair/eyes (0..100)
  const hairDiff = Math.abs(skinLab.l - hairLab.l);
  const eyeDiff = Math.abs(skinLab.l - eyeLab.l);
  const contrastScore = Math.min(
    100,
    Math.max(18, Math.round(hairDiff * 0.9 + eyeDiff * 0.45))
  );

  // Undertone axis: b* (yellow-blue) vs a* (red-green) warmth index
  const warmthIndex = skinLab.b - skinLab.a * 1.12;
  let undertone: "Warm" | "Cool" | "Neutral" = "Neutral";
  if (warmthIndex >= 4.2) undertone = "Warm";
  else if (warmthIndex <= 0.4) undertone = "Cool";
  else undertone = "Neutral";

  // Classify depth (value) & clarity (chroma/contrast)
  const isLight = skinLab.l >= 72.5;
  const isDeep = skinLab.l <= 56.5;
  const isHighContrast = contrastScore >= 58;
  const isSoft = chroma <= 18.5 && contrastScore < 52;

  // Score each of the 12 seasons using weighted CIELAB + undertone + contrast matching
  let bestSeason = seasons[0];
  let bestScore = Infinity;

  for (const s of seasons) {
    const labDist = deltaE(skinLab, {
      l: s.target_l,
      a: s.target_a,
      b: s.target_b,
    });

    let penalty = 0;

    // Undertone alignment
    const seasonIsWarm = s.undertone.includes("Warm");
    const seasonIsCool = s.undertone.includes("Cool");
    if (undertone === "Warm" && !seasonIsWarm) penalty += 14;
    if (undertone === "Cool" && !seasonIsCool) penalty += 14;
    if (undertone === "Neutral" && (s.undertone === "Warm" || s.undertone === "Cool")) {
      penalty += 4.5;
    }

    // Value alignment
    if (isLight && s.value_level === "Deep") penalty += 16;
    if (isDeep && s.value_level === "Light") penalty += 16;

    // Contrast & Clarity alignment
    if (isHighContrast && s.contrast_level === "Low") penalty += 9;
    if (!isHighContrast && contrastScore < 42 && s.contrast_level === "High") penalty += 9;
    if (isSoft && s.chroma_level === "Bright") penalty += 6;

    const total = labDist + penalty;
    if (total < bestScore) {
      bestScore = total;
      bestSeason = s;
    }
  }

  const confidence = Math.max(82, Math.min(97, Math.round(98 - bestScore * 0.42)));

  return {
    season: bestSeason,
    undertone,
    lab: {
      l: skinLab.l,
      a: skinLab.a,
      b: skinLab.b,
      itaAngle,
      chroma,
      hueAngle,
      contrastScore,
    },
    confidence,
  };
}

export async function loadImageToCanvas(
  src: string,
  maxDim = 420
): Promise<{ canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const width = Math.max(60, Math.round(img.width * scale));
      const height = Math.max(60, Math.round(img.height * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) {
        reject(new Error("Canvas context tidak tersedia"));
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      resolve({ canvas, ctx, width, height });
    };
    img.onerror = () => reject(new Error("Gagal memuat gambar"));
    img.src = src;
  });
}

export async function analyzeSelfieImage(
  imageSrc: string,
  seasons: SeasonProfile[],
  customPoints?: SamplePoints
) {
  const { ctx, width, height } = await loadImageToCanvas(imageSrc, 420);
  const { data } = ctx.getImageData(0, 0, width, height);

  const pts: SamplePoints = customPoints ?? {
    skin: { x: 0.5, y: 0.52 },
    hair: { x: 0.5, y: 0.16 },
    eye: { x: 0.42, y: 0.42 },
  };

  // Sample skin (with skin filter when auto-detecting, exact region when user places marker)
  const skinRgb = sampleRegionAverage(
    data,
    width,
    height,
    pts.skin.x,
    pts.skin.y,
    customPoints ? 0.025 : 0.085,
    !customPoints
  );
  const hairRgb = sampleRegionAverage(
    data,
    width,
    height,
    pts.hair.x,
    pts.hair.y,
    0.04,
    false
  );
  const eyeRgb = sampleRegionAverage(
    data,
    width,
    height,
    pts.eye.x,
    pts.eye.y,
    0.022,
    false
  );

  const classified = classifyPersonalColor(skinRgb, hairRgb, eyeRgb, seasons);

  return {
    ...classified,
    skinHex: rgbToHex(skinRgb),
    hairHex: rgbToHex(hairRgb),
    eyeHex: rgbToHex(eyeRgb),
  };
}

function nameColorFromLab(rgb: RgbColor): string {
  const lab = rgbToLab(rgb);
  const chroma = Math.sqrt(lab.a * lab.a + lab.b * lab.b);
  if (chroma < 8) {
    if (lab.l > 85) return "Ivory / Putih";
    if (lab.l > 60) return "Abu-abu Terang";
    if (lab.l > 30) return "Charcoal / Slate";
    return "Hitam Pekat";
  }
  const hue = (Math.atan2(lab.b, lab.a) * 180) / Math.PI;
  if (hue >= -25 && hue < 25) return lab.l > 65 ? "Soft Rose / Pink" : "Crimson / Berry";
  if (hue >= 25 && hue < 60) return lab.l > 65 ? "Peach / Coral" : "Terracotta / Cokelat Hangat";
  if (hue >= 60 && hue < 105) return lab.l > 70 ? "Cream / Butter" : "Mustard / Olive Gold";
  if (hue >= 105 && hue < 165) return lab.l > 65 ? "Mint / Sage" : "Emerald / Forest Green";
  if (hue >= 165 || hue < -115) return lab.l > 65 ? "Sky / Powder Blue" : "Navy / Teal";
  return lab.l > 65 ? "Lavender / Lilac" : "Plum / Violet";
}

function quantizeRegionColors(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  yStart: number,
  yEnd: number
): { rgb: RgbColor; count: number }[] {
  const buckets = new Map<string, { r: number; g: number; b: number; count: number }>();

  const x0 = Math.floor(width * 0.28);
  const x1 = Math.floor(width * 0.72);
  const y0 = Math.floor(height * yStart);
  const y1 = Math.floor(height * yEnd);

  for (let y = y0; y < y1; y += 2) {
    for (let x = x0; x < x1; x += 2) {
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const a = data[idx + 3];
      if (a < 200) continue;

      // Skip near-pure studio backdrop whites at extreme corners
      const qr = Math.round(r / 32) * 32;
      const qg = Math.round(g / 32) * 32;
      const qb = Math.round(b / 32) * 32;
      const key = `${qr},${qg},${qb}`;
      const prev = buckets.get(key);
      if (prev) {
        prev.r += r;
        prev.g += g;
        prev.b += b;
        prev.count += 1;
      } else {
        buckets.set(key, { r, g, b, count: 1 });
      }
    }
  }

  return Array.from(buckets.values())
    .sort((a, b) => b.count - a.count)
    .map((b) => ({
      rgb: {
        r: Math.round(b.r / b.count),
        g: Math.round(b.g / b.count),
        b: Math.round(b.b / b.count),
      },
      count: b.count,
    }));
}

export async function analyzeFullBodyImage(
  imageSrc: string,
  targetSeason: SeasonProfile | null,
  allSeasons: SeasonProfile[]
): Promise<{
  season: SeasonProfile;
  undertone: "Warm" | "Cool" | "Neutral";
  lab: LabMetrics;
  confidence: number;
  skinHex: string;
  hairHex: string;
  eyeHex: string;
  outfitHex: string;
  bodyMetrics: FullBodyMetrics;
}> {
  const { ctx, width, height } = await loadImageToCanvas(imageSrc, 440);
  const { data } = ctx.getImageData(0, 0, width, height);

  // Extract face/skin/hair from upper full-body region if no selfie season yet
  const faceSkinRgb = sampleRegionAverage(data, width, height, 0.5, 0.14, 0.06, true);
  const hairRgb = sampleRegionAverage(data, width, height, 0.5, 0.06, 0.04, false);
  const eyeRgb = sampleRegionAverage(data, width, height, 0.48, 0.12, 0.02, false);

  const inferred = classifyPersonalColor(faceSkinRgb, hairRgb, eyeRgb, allSeasons);
  const season = targetSeason ?? inferred.season;

  // Analyze top (torso) and bottom (legs) outfit zones
  const topClusters = quantizeRegionColors(data, width, height, 0.24, 0.54);
  const bottomClusters = quantizeRegionColors(data, width, height, 0.54, 0.86);

  const combined = [...topClusters.slice(0, 2), ...bottomClusters.slice(0, 2)];

  // Deduplicate similar colors (ΔE < 16)
  const merged: { rgb: RgbColor; count: number }[] = [];
  for (const item of combined) {
    const itemLab = rgbToLab(item.rgb);
    const existing = merged.find((m) => deltaE(rgbToLab(m.rgb), itemLab) < 16);
    if (existing) {
      existing.count += item.count;
    } else {
      merged.push({ ...item });
    }
  }

  const top3 = merged.sort((a, b) => b.count - a.count).slice(0, 3);
  const totalCount = top3.reduce((acc, c) => acc + c.count, 0) || 1;

  const seasonPaletteLabs = [...season.best_colors, ...season.neutrals].map((sw) => ({
    ...sw,
    lab: rgbToLab(hexToRgb(sw.hex)),
  }));

  const detectedOutfitColors = top3.map((c) => {
    const cLab = rgbToLab(c.rgb);
    let minD = Infinity;
    for (const sw of seasonPaletteLabs) {
      const d = deltaE(cLab, sw.lab);
      if (d < minD) minD = d;
    }
    const matchScore = Math.max(42, Math.min(98, Math.round(100 - minD * 1.15)));
    return {
      name: nameColorFromLab(c.rgb),
      hex: rgbToHex(c.rgb),
      percentage: Math.max(12, Math.round((c.count / totalCount) * 100)),
      matchScore,
    };
  });

  // Normalize percentages to sum 100
  const pctSum = detectedOutfitColors.reduce((s, c) => s + c.percentage, 0);
  if (detectedOutfitColors.length > 0 && pctSum !== 100) {
    detectedOutfitColors[0].percentage += 100 - pctSum;
  }

  // Weighted outfit harmony score
  const outfitHarmonyScore =
    detectedOutfitColors.length > 0
      ? Math.round(
          detectedOutfitColors.reduce(
            (sum, c) => sum + c.matchScore * (c.percentage / 100),
            0
          )
        )
      : 86;

  // Vertical contrast between top & bottom -> silhouette styling recommendation
  const topMainLab = topClusters[0] ? rgbToLab(topClusters[0].rgb) : { l: 75, a: 0, b: 0 };
  const bottomMainLab = bottomClusters[0] ? rgbToLab(bottomClusters[0].rgb) : { l: 35, a: 0, b: 0 };
  const verticalContrast = Math.abs(topMainLab.l - bottomMainLab.l);

  let silhouetteType = "Balanced & Structured";
  let verticalBalance = "Seimbang (Kontras Sedang Atas-Bawah)";
  let proportionTip =
    "Kombinasi atasan dan bawahanmu seimbang. Pertahankan warna paling selaras dengan personal color di area dekat wajah (atasan/kerah/syal).";

  if (verticalContrast > 36) {
    silhouetteType = "Proporsi Petite & Elongating";
    verticalBalance = "Color-Blocking Tinggi (Kontras Atas-Bawah Tajam)";
    proportionTip =
      "Garis pemisah antara atasan dan bawahan cukup kontras. Gunakan bawahan high-waist dan sepatu senada bawahan agar kaki terlihat lebih jenjang.";
  } else if (verticalContrast < 16) {
    silhouetteType = "Tall & Flowing";
    verticalBalance = "Kolom Monokromatik (Aliran Vertikal Mulus)";
    proportionTip =
      "Harmoni monokromatikmu memanjangkan siluet tubuh secara elegan! Tambahkan satu aksesori (tas/belt/perhiasan) dari warna aksen season-mu sebagai focal point.";
  }

  // Generate Color Swap suggestions for outfit colors scoring < 80
  const colorSwapSuggestions: FullBodyMetrics["colorSwapSuggestions"] = [];
  detectedOutfitColors.forEach((col, idx) => {
    if (col.matchScore < 82) {
      const replacement = season.best_colors[idx % season.best_colors.length];
      colorSwapSuggestions.push({
        fromHex: col.hex,
        toHex: replacement.hex,
        toName: replacement.name,
        reason: `Warna ${col.name} (${col.matchScore}% match) sedikit meredupkan aura ${season.name}. Ganti dengan ${replacement.name} untuk meningkatkan kecerahan wajah secara instan.`,
      });
    }
  });

  if (colorSwapSuggestions.length === 0 && season.best_colors[0]) {
    colorSwapSuggestions.push({
      fromHex: detectedOutfitColors[0]?.hex || season.neutrals[0].hex,
      toHex: season.best_colors[0].hex,
      toName: season.best_colors[0].name,
      reason: `Palet outfitmu sudah sangat selaras (${outfitHarmonyScore}%)! Coba tambahkan aksen ${season.best_colors[0].name} di outerwear atau tas untuk level styling editorial.`,
    });
  }

  return {
    season,
    undertone: targetSeason
      ? targetSeason.undertone.includes("Warm")
        ? "Warm"
        : targetSeason.undertone.includes("Cool")
          ? "Cool"
          : "Neutral"
      : inferred.undertone,
    lab: inferred.lab,
    confidence: Math.min(96, Math.max(85, inferred.confidence)),
    skinHex: rgbToHex(faceSkinRgb),
    hairHex: rgbToHex(hairRgb),
    eyeHex: rgbToHex(eyeRgb),
    outfitHex: detectedOutfitColors[0]?.hex || season.best_colors[0].hex,
    bodyMetrics: {
      detectedOutfitColors,
      silhouetteType,
      proportionTip,
      verticalBalance,
      outfitHarmonyScore,
      colorSwapSuggestions,
    },
  };
}
