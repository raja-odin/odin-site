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

// ─── Shared section-bottom curve divider ──────────────────────────────────────
// One divider per boundary. The wrapper keeps the previous section color behind
// the curve; the SVG fill is always the next section color.
type Variant = "sweep-right" | "sweep-left" | "ribbon";

const PATHS: Record<Variant, string> = {
  "sweep-right": "M0,18 C380,28 840,8 1440,16 L1440,100 L0,100 Z",
  "sweep-left": "M0,16 C520,8 980,28 1440,18 L1440,100 L0,100 Z",
  "ribbon": "M0,17 C420,22 760,12 1440,16 L1440,100 L0,100 Z",
};

const CURVE_VIEW_H = 100;

function Curve({
  from,
  to,
  variant = "ribbon",
  height = 28,
}: {
  from: string;
  to: string;
  variant?: Variant;
  height?: number;
}) {
  return (
    <div
      className="relative z-[1] w-full"
      style={{
        background: from,
        marginTop: -1,
        marginBottom: -1,
        lineHeight: 0,
      }}
    >
      <svg
        viewBox={`0 0 1440 ${CURVE_VIEW_H}`}
        preserveAspectRatio="none"
        style={{ display: "block", width: "100%", height, verticalAlign: "top" }}
        aria-hidden="true"
      >
        <path d={PATHS[variant]} fill={to} />
      </svg>
    </div>
  );
}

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

      <Curve from="#edf6ff" to="#ffffff" variant="sweep-right" />

      <TrustBar />

      <Curve from="#f9f7ff" to="#F8FAFC" variant="ribbon" />

      <OdinAutopilot />

      <Curve from="#F8FAFC" to="#fafbff" variant="sweep-left" />

      <HowItWorks />

      <Curve from="#edf4ff" to="#ffffff" variant="ribbon" />

      <StickyProcess />

      <Curve from="#edf6ff" to="#f7f3ff" variant="sweep-right" />

      <Features />

      <Curve from="#f7f3ff" to="#ffffff" variant="sweep-left" />

      <UseCases />

      <Curve from="#ffffff" to="#edf6ff" variant="sweep-right" />

      <Integrations />

      <Curve from="#edf6ff" to="#fafbff" variant="sweep-left" />

      <Metrics />

      <Curve from="#edf5ff" to="#ffffff" variant="ribbon" />

      <Testimonials />

      <Curve from="#ffffff" to="#f7f3ff" variant="ribbon" />

      <Security />

      <Curve from="#f7f3ff" to="#ffffff" variant="sweep-right" />

      <FinalCTA />

      <Curve from="#eef5ff" to="#ffffff" variant="ribbon" />

      <Footer />

    </main>
  );
}
