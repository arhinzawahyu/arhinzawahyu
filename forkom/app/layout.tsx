import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import SmoothScroll from '@/components/SmoothScroll';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jakarta',
});

const site = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://forkom-informatika.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: {
    default: 'Forkom Informatika — Forum Komunikasi Mahasiswa Informatika',
    template: '%s · Forkom Informatika',
  },
  description:
    'Forkom Informatika menghimpun mahasiswa informatika untuk belajar bersama, berkarya nyata, dan berdampak bagi masyarakat.',
  keywords: ['Forkom Informatika', 'himpunan mahasiswa informatika', 'organisasi mahasiswa', 'program kerja'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Forkom Informatika',
    title: 'Forkom Informatika — Forum Komunikasi Mahasiswa Informatika',
    description: 'Belajar bersama, berkarya nyata, berdampak bagi masyarakat.',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'Forkom Informatika' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body>
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Lompat ke konten utama
        </a>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
