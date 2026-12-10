import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-mono-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FORKOM Informatika | Forum Komunikasi Mahasiswa Informatika",
  description:
    "Portal resmi Forum Komunikasi Mahasiswa Informatika: agenda kaderisasi, program kerja lintas divisi, kelompok riset RDK, dan kanal aspirasi akademik mahasiswa.",
  keywords: [
    "FORKOM Informatika",
    "Forum Komunikasi Mahasiswa Informatika",
    "RDK Riset dan Keilmuan",
    "organisasi mahasiswa Informatika",
    "aspirasi akademik",
  ],
  authors: [{ name: "FORKOM Informatika" }],
  openGraph: {
    title: "FORKOM Informatika",
    description:
      "Agenda, program kerja, dan kanal aspirasi mahasiswa Program Studi Informatika.",
    locale: "id_ID",
    type: "website",
    siteName: "FORKOM Informatika",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b4f9f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${jakarta.variable} ${inter.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[12px] focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink focus:shadow-lg"
        >
          Lompat ke konten utama
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
