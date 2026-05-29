import Navbar        from "@/components/Navbar";
import Hero          from "@/components/Hero";
import TrustBar      from "@/components/TrustBar";
import OdinAutopilot from "@/components/OdinAutopilot";
import HowItWorks    from "@/components/HowItWorks";
import StickyProcess from "@/components/StickyProcess";
import Features      from "@/components/Features";
import UseCases      from "@/components/UseCases";
import Integrations  from "@/components/Integrations";
import Metrics       from "@/components/Metrics";
import Testimonials  from "@/components/Testimonials";
import Security      from "@/components/Security";
import FinalCTA      from "@/components/FinalCTA";
import Footer        from "@/components/Footer";
import SectionCurve  from "@/components/SectionCurve";

// ─── Section background reference (approximate bottom-edge color) ─────────────
//
//  Hero           linear-gradient(135deg, #fff → #f7f3ff → #edf6ff)  ≈ #f0eeff
//  TrustBar       linear-gradient(to bottom, #fff → #f9f7ff)          ≈ #f9f7ff
//  OdinAutopilot  #F8FAFC
//  HowItWorks     linear-gradient(160deg, #fafbff → #f2eeff → #edf4ff) ≈ #edf4ff
//  StickyProcess  linear-gradient(135deg, #fff → #f7f3ff → #edf6ff)  ≈ #edf6ff
//  Features       #f7f3ff  (solid)
//  UseCases       #ffffff  (solid)
//  Integrations   #edf6ff  (solid)
//  Metrics        linear-gradient(135deg, #12003a → #0b1540 → #080d1e) ≈ #080d1e
//  Testimonials   #ffffff  (solid)
//  Security       #f7f3ff  (solid)
//  FinalCTA       linear-gradient(160deg, #fff → #f5f0ff → #eef5ff)  ≈ #eef5ff
//  Footer         linear-gradient(180deg, #fff → #fbf8ff → #f8fafc)

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fafbff]">

      <Navbar />

      <Hero />

      <SectionCurve from="#edf6ff" to="#ffffff" variant="sweep-right" />

      <TrustBar />

      <SectionCurve from="#f9f7ff" to="#F8FAFC" variant="ribbon" />

      <OdinAutopilot />

      <SectionCurve from="#F8FAFC" to="#fafbff" variant="sweep-left" />

      <HowItWorks />

      <SectionCurve from="#edf4ff" to="#ffffff" variant="ribbon" />

      <StickyProcess />

      <SectionCurve from="#edf6ff" to="#f7f3ff" variant="sweep-right" />

      <Features />

      <SectionCurve from="#f7f3ff" to="#ffffff" variant="sweep-left" />

      <UseCases />

      <SectionCurve from="#ffffff" to="#edf6ff" variant="sweep-right" />

      <Integrations />

      <SectionCurve from="#edf6ff" to="#fafbff" variant="sweep-left" />

      <Metrics />

      <SectionCurve from="#edf5ff" to="#ffffff" variant="ribbon" />

      <Testimonials />

      <SectionCurve from="#ffffff" to="#f7f3ff" variant="ribbon" />

      <Security />

      <SectionCurve from="#f7f3ff" to="#ffffff" variant="sweep-right" />

      <FinalCTA />

      <SectionCurve from="#eef5ff" to="#ffffff" variant="ribbon" />

      <Footer />

    </main>
  );
}
