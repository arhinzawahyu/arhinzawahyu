import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Steps } from "@/components/Steps";
import { Features } from "@/components/Features";
import { Showcase } from "@/components/Showcase";
import { Free } from "@/components/Free";
import { Faq } from "@/components/Faq";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[1100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-heading focus:text-body-sm focus:font-semibold focus:text-navy focus:shadow-lg"
      >
        Lewati ke konten
      </a>
      <SmoothScroll />
      <Nav />
      <main id="konten">
        <Hero />
        <About />
        <Steps />
        <Features />
        <Showcase />
        <Free />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
