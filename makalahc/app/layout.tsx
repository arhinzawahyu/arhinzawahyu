import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";
import "./globals.css";

// Display: Newsreader, an editorial serif with optical sizes and a real italic.
// Nothing else in this category ships with both, and the italic carries every
// emphasis on the page, so the pairing is not decorative.
const display = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-display-src",
  display: "swap",
});

// Body: Plex Sans, drawn for text-heavy academic interfaces. Inter was the
// default reach and reads as generic product UI next to a manuscript.
const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans-src",
  display: "swap",
});

// Utility: measurements, folios, DOI, spec labels. Mono is the honest face for
// numbers that are stated as exact values (4 cm, 12 pt, 210 x 297 mm).
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-src",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Makalahin: tulis makalah dengan bantuan AI",
  description:
    "Susun kerangka, tulis per bab, cari referensi nyata dari Crossref, lalu ekspor PDF dan DOCX dengan format kampus.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
