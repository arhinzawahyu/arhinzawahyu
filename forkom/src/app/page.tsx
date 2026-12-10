import { HeroSwiper } from "@/components/sections/HeroSwiper";
import { AboutVisiMisi } from "@/components/sections/AboutVisiMisi";
import { ProgramKerjaSection } from "@/components/sections/ProgramKerjaSection";
import { DivisiSection } from "@/components/sections/DivisiSection";
import { AspirasiKontakSection } from "@/components/sections/AspirasiKontakSection";
import { heroSlides } from "@/data/forkomContent";

export default function HomePage() {
  return (
    <>
      <HeroSwiper slides={heroSlides} />
      <AboutVisiMisi />
      <ProgramKerjaSection />
      <DivisiSection />
      <AspirasiKontakSection />
    </>
  );
}
