import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chroma Atelier — Personal Color Analysis, Makeup & Outfit Studio",
  description:
    "Analisis Personal Color 12-Season menggunakan metode Selfie dan Foto Full Body. Temukan makeup looks, produk makeup sesuai jenis kulit, dan rekomendasi outfit yang harmonis — didukung SQLite & UI Stacks.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF8F5] text-[#171412] font-sans antialiased selection:bg-[#EBD5C5] selection:text-[#171412]">
        {children}
      </body>
    </html>
  );
}
