import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "remixicon/fonts/remixicon.css";
import "./globals.css";
import { Smooth } from "@/components/smooth";
import { Toaster } from "@/components/toast";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Makalahin — makalah standar nasional tanpa pusing format",
  description:
    "Generator makalah PUEBI/EYD: cover, margin 4-4-3-3, Times New Roman 12 pt spasi 1,5, sitasi APA 7, ekspor PDF siap cetak.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${jakarta.variable} ${jetbrains.variable}`}>
      <body>
        <a
          href="#isi"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Lompat ke konten
        </a>
        <Smooth />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
