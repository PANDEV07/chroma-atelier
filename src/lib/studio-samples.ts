export interface StudioSamplePreset {
  id: string;
  label: string;
  seasonHint: string;
  skinHex: string;
  hairHex: string;
  eyeHex: string;
  topHex: string;
  bottomHex: string;
  bgHex: string;
  description: string;
}

export const STUDIO_PRESETS: StudioSamplePreset[] = [
  {
    id: "preset-warm-spring",
    label: "Warm Spring",
    seasonHint: "warm-spring",
    skinHex: "#E3B891",
    hairHex: "#5B3B25",
    eyeHex: "#4E3422",
    topHex: "#F27457",
    bottomHex: "#F8EEDB",
    bgHex: "#FAF3EA",
    description: "Kulit hangat keemasan • Outfit Coral & Vanilla",
  },
  {
    id: "preset-cool-summer",
    label: "Cool Summer",
    seasonHint: "cool-summer",
    skinHex: "#E2C0B9",
    hairHex: "#313038",
    eyeHex: "#3C353C",
    topHex: "#5C80A8",
    bottomHex: "#2F3A4D",
    bgHex: "#F3F5FA",
    description: "Kulit sejuk rosy • Outfit Slate Blue & Navy",
  },
  {
    id: "preset-deep-autumn",
    label: "Deep Autumn",
    seasonHint: "deep-autumn",
    skinHex: "#B57F59",
    hairHex: "#231712",
    eyeHex: "#2C1B14",
    topHex: "#244D3A",
    bottomHex: "#362319",
    bgHex: "#F5EEE6",
    description: "Sawo matang hangat dalam • Outfit Forest & Espresso",
  },
  {
    id: "preset-bright-winter",
    label: "Bright Winter",
    seasonHint: "bright-winter",
    skinHex: "#E8C9C3",
    hairHex: "#14151A",
    eyeHex: "#191B22",
    topHex: "#1456D1",
    bottomHex: "#101114",
    bgHex: "#F4F6FA",
    description: "Kontras tinggi sejuk • Outfit Cobalt & Jet Black",
  },
];

/**
 * Generates an editorial studio-lit portrait or full-body canvas data URL
 * calibrated with realistic skin/hair/eye/outfit colors so users can test
 * computer-vision colorimetry immediately with 1 click.
 */
export function generateStudioSampleDataUrl(
  preset: StudioSamplePreset,
  kind: "selfie" | "fullbody"
): string {
  const canvas = document.createElement("canvas");
  const w = 480;
  const h = kind === "selfie" ? 540 : 680;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  // Soft studio backdrop gradient
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, preset.bgHex);
  bgGrad.addColorStop(1, "#EDE7DF");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  if (kind === "selfie") {
    // Shoulders & Top
    ctx.fillStyle = preset.topHex;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.98, w * 0.44, h * 0.24, 0, Math.PI, 0);
    ctx.fill();

    // Neck
    ctx.fillStyle = preset.skinHex;
    ctx.fillRect(w * 0.42, h * 0.64, w * 0.16, h * 0.18);

    // Back Hair silhouette
    ctx.fillStyle = preset.hairHex;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.44, w * 0.32, h * 0.34, 0, 0, Math.PI * 2);
    ctx.fill();

    // Face oval
    ctx.fillStyle = preset.skinHex;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.48, w * 0.22, h * 0.25, 0, 0, Math.PI * 2);
    ctx.fill();

    // Top Hair crown
    ctx.fillStyle = preset.hairHex;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.24, w * 0.25, h * 0.12, 0, Math.PI, 0);
    ctx.fill();

    // Subtle facial features (brows, eyes, blush, lips)
    ctx.fillStyle = preset.hairHex;
    ctx.fillRect(w * 0.37, h * 0.37, w * 0.09, 5);
    ctx.fillRect(w * 0.54, h * 0.37, w * 0.09, 5);

    // Eyes
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.ellipse(w * 0.415, h * 0.42, 18, 9, 0, 0, Math.PI * 2);
    ctx.ellipse(w * 0.585, h * 0.42, 18, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = preset.eyeHex;
    ctx.beginPath();
    ctx.arc(w * 0.415, h * 0.42, 7.5, 0, Math.PI * 2);
    ctx.arc(w * 0.585, h * 0.42, 7.5, 0, Math.PI * 2);
    ctx.fill();

    // Lips
    ctx.fillStyle = "#C96A6B";
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.61, 24, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle studio label
    ctx.fillStyle = "rgba(23,20,18,0.45)";
    ctx.font = "500 13px sans-serif";
    ctx.fillText(`STUDIO SAMPLE • ${preset.label.toUpperCase()}`, 22, h - 18);
  } else {
    // Full body editorial silhouette with realistic color zones
    // Hair
    ctx.fillStyle = preset.hairHex;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.11, 46, 54, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.fillStyle = preset.skinHex;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.13, 34, 42, 0, 0, Math.PI * 2);
    ctx.fill();

    // Neck
    ctx.fillRect(w * 0.47, h * 0.18, w * 0.06, h * 0.04);

    // Top / Blazer / Shirt (22%..53% height)
    ctx.fillStyle = preset.topHex;
    ctx.beginPath();
    ctx.roundRect(w * 0.30, h * 0.22, w * 0.40, h * 0.31, 28);
    ctx.fill();

    // Arms
    ctx.fillStyle = preset.topHex;
    ctx.beginPath();
    ctx.roundRect(w * 0.22, h * 0.24, w * 0.09, h * 0.25, 16);
    ctx.roundRect(w * 0.69, h * 0.24, w * 0.09, h * 0.25, 16);
    ctx.fill();

    // Hands
    ctx.fillStyle = preset.skinHex;
    ctx.beginPath();
    ctx.arc(w * 0.265, h * 0.51, 13, 0, Math.PI * 2);
    ctx.arc(w * 0.735, h * 0.51, 13, 0, Math.PI * 2);
    ctx.fill();

    // Bottom / Tailored Trousers (52%..88% height)
    ctx.fillStyle = preset.bottomHex;
    ctx.beginPath();
    ctx.roundRect(w * 0.32, h * 0.52, w * 0.17, h * 0.36, 12);
    ctx.roundRect(w * 0.51, h * 0.52, w * 0.17, h * 0.36, 12);
    ctx.fill();
    ctx.fillRect(w * 0.32, h * 0.52, w * 0.36, h * 0.10);

    // Shoes
    ctx.fillStyle = "#241E1B";
    ctx.beginPath();
    ctx.roundRect(w * 0.33, h * 0.88, w * 0.14, h * 0.04, 8);
    ctx.roundRect(w * 0.53, h * 0.88, w * 0.14, h * 0.04, 8);
    ctx.fill();

    ctx.fillStyle = "rgba(23,20,18,0.45)";
    ctx.font = "500 13px sans-serif";
    ctx.fillText(`FULL BODY SAMPLE • ${preset.label.toUpperCase()}`, 22, h - 18);
  }

  return canvas.toDataURL("image/png");
}
