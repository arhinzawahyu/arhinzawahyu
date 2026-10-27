import type { Metadata } from "next";
import { Montserrat, Plus_Jakarta_Sans, Poppins } from "next/font/google";
import "./globals.css";

// Display: Montserrat, geometric with a wide, confident caps rhythm. It holds a
// 5.6rem headline without looking stretched, which the humanist faces do not.
const display = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display-src",
  display: "swap",
});

// Body: Plus Jakarta Sans, drawn for dense Indonesian-language interfaces.
const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans-src",
  display: "swap",
});

// Labels, folios, measurements: Poppins. Same geometric family as the display,
// so the small caps annotations read as part of one voice.
const mono = Poppins({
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
