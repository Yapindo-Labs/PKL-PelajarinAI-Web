import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { HeroDemoSection } from "@/components/landing/hero-demo/HeroDemoSection";
import { TrustedBySection } from "@/components/landing/TrustedBySection";
import { NotAloneSection } from "@/components/landing/NotAloneSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { SupportedFormatsSection } from "@/components/landing/SupportedFormatsSection";
import { WhyPelajarinSection } from "@/components/landing/WhyPelajarinSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { MobileAppSection } from "@/components/landing/MobileAppSection";
import { CtaBannerSection } from "@/components/landing/CtaBannerSection";
import { FaqSection } from "@/components/landing/FaqSection";

export default function HomePage() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute left-[-10%] top-[-15%] size-[55vh] rounded-full blur-3xl"
          style={{ backgroundColor: "rgb(247, 103, 3)", opacity: 0.11 }}
        />
        <div
          className="absolute right-[-10%] top-[12%] size-[50vh] rounded-full blur-3xl"
          style={{ backgroundColor: "rgb(28, 176, 246)", opacity: 0.095 }}
        />
        <div
          className="absolute bottom-[-20%] left-[28%] size-[45vh] rounded-full blur-3xl"
          style={{ backgroundColor: "rgb(255, 199, 0)", opacity: 0.08 }}
        />
      </div>

      <Navbar />

      <main className="relative z-10 bg-transparent">
        <HeroSection />
        <HeroDemoSection />
        <TrustedBySection />
        <NotAloneSection />
        <FeaturesSection />
        <SupportedFormatsSection />
        <WhyPelajarinSection />
        <TestimonialsSection />
        <MobileAppSection />
        <CtaBannerSection />
        <FaqSection />
      </main>
    </>
  );
}
