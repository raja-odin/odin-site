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

// ─── Asymmetric curve divider ─────────────────────────────────────────────────
//
// Each variant is an SVG path inside a viewBox of "0 0 1440 {height}".
// The path fills the FROM color in a curved shape over the TO-colored background,
// producing a smooth asymmetric wave at every section boundary.
//
// Coordinate system (y increases downward):
//   y=0   → top of divider strip
//   y=H   → bottom of divider strip

type Variant = "sweep-right" | "sweep-left" | "ribbon" | "swell" | "double";

// All paths use viewBox height 100 (see Curve). Coordinates MUST stay in y∈[0,100] so
// nothing clips when the SVG is scaled — previously control points used y>height (e.g.
// 88 in an 80px-tall box), which caused seams and white gaps from the page background.
// The filled region is the "from" color; the div background is the "to" color.
const PATHS: Record<Variant, string> = {
  // Asymmetric: left side drops lower, right side lifts higher → wave tilts right
  "sweep-right": "M0,0 L1440,0 L1440,32 C920,96 500,10 0,68 Z",
  // Mirror: right drops, left lifts → wave tilts left
  "sweep-left":  "M0,0 L1440,0 L1440,68 C940,10 520,96 0,32 Z",
  // Gentle S-curve with a slight rightward lean
  "ribbon":      "M0,0 L1440,0 L1440,48 C1060,96 380,38 0,58 Z",
  // Strong symmetric arch — dramatic transitions
  "swell":       "M0,0 L1440,0 L1440,92 C1120,8 320,8 0,92 Z",
  // Double wave — two-peak rhythm
  "double":      "M0,0 L1440,0 L1440,48 C1200,96 960,12 720,50 C480,96 240,12 0,48 Z",
};

const CURVE_VIEW_H = 100;

function Curve({
  from,
  to,
  variant = "ribbon",
  height = 80,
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
        background: to,
        // Pull up over the previous block to kill subpixel hairlines (main bg is white).
        marginTop: -3,
        lineHeight: 0,
      }}
    >
      <svg
        viewBox={`0 0 1440 ${CURVE_VIEW_H}`}
        preserveAspectRatio="none"
        style={{ display: "block", width: "100%", height, verticalAlign: "top" }}
        aria-hidden="true"
      >
        <path d={PATHS[variant]} fill={from} />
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

      {/* Hero bottom matches gradient end (#edf6ff); TrustBar top is #fff */}
      <Curve from="#edf6ff" to="#ffffff" variant="sweep-right" height={80} />

      <TrustBar />

      {/* TrustBar (lavender-tint bottom) → Odin Autopilot (#F8FAFC) */}
      <Curve from="#f9f7ff" to="#F8FAFC" variant="ribbon" height={72} />

      <OdinAutopilot />

      {/* Odin Autopilot → How It Works (top lavender) */}
      <Curve from="#F8FAFC" to="#fafbff" variant="sweep-left" height={72} />

      <HowItWorks />

      {/* HowItWorks (light blue) → StickyProcess (white top) */}
      <Curve from="#edf4ff" to="#ffffff" variant="ribbon" height={72} />

      <StickyProcess />

      {/* StickyProcess (lavender-blue) → Features (lavender) */}
      <Curve from="#edf6ff" to="#f7f3ff" variant="sweep-right" height={80} />

      <Features />

      {/* Features (lavender) → UseCases (white) */}
      <Curve from="#f7f3ff" to="#ffffff" variant="sweep-left" height={80} />

      <UseCases />

      {/* UseCases (white) → Integrations (light blue) */}
      <Curve from="#ffffff" to="#edf6ff" variant="sweep-right" height={80} />

      <Integrations />

      {/* Integrations (light blue) → Metrics (soft lavender-blue) */}
      <Curve from="#edf6ff" to="#fafbff" variant="sweep-left" height={80} />

      <Metrics />

      {/* Metrics (soft lavender-blue) → Testimonials (white) */}
      <Curve from="#edf5ff" to="#ffffff" variant="ribbon" height={72} />

      <Testimonials />

      {/* Testimonials (white) → Security (lavender) */}
      <Curve from="#ffffff" to="#f7f3ff" variant="ribbon" height={72} />

      <Security />

      {/* Security (lavender) → FinalCTA (soft white-lavender) */}
      <Curve from="#f7f3ff" to="#ffffff" variant="sweep-right" height={72} />

      <FinalCTA />

      {/* FinalCTA (soft lavender-blue) → Footer (premium light) */}
      <Curve from="#eef5ff" to="#ffffff" variant="ribbon" height={72} />

      <Footer />

    </main>
  );
}
