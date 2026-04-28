import Navbar        from "@/components/Navbar";
import Hero          from "@/components/Hero";
import TrustBar      from "@/components/TrustBar";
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

// All paths share: top edge (0,0)→(1440,0), then a curved lower boundary, closed back.
// The filled region is the "from" color; the div background is the "to" color.
const PATHS: Record<Variant, string> = {
  // Asymmetric: left side drops lower, right side lifts higher → wave tilts right
  "sweep-right": "M0,0 L1440,0 L1440,36 C920,88 500,8 0,66 Z",
  // Mirror: right drops, left lifts → wave tilts left
  "sweep-left":  "M0,0 L1440,0 L1440,66 C940,8 520,88 0,36 Z",
  // Gentle S-curve with a slight rightward lean — minimal visual break
  "ribbon":      "M0,0 L1440,0 L1440,52 C1060,76 380,40 0,58 Z",
  // Strong symmetric arch — used for dramatic light↔dark transitions
  "swell":       "M0,0 L1440,0 L1440,74 C1120,6 320,6 0,74 Z",
  // Double wave — creates an elegant two-peak rhythm for major transitions
  "double":      "M0,0 L1440,0 L1440,52 C1200,90 960,10 720,52 C480,90 240,10 0,52 Z",
};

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
    <div style={{ background: to, marginTop: -1, lineHeight: 0 }}>
      <svg
        viewBox={`0 0 1440 ${height}`}
        preserveAspectRatio="none"
        style={{ display: "block", width: "100%", height }}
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
//  HowItWorks     linear-gradient(160deg, #fafbff → #f2eeff → #edf4ff) ≈ #edf4ff
//  StickyProcess  linear-gradient(135deg, #fff → #f7f3ff → #edf6ff)  ≈ #edf6ff
//  Features       #f7f3ff  (solid)
//  UseCases       #ffffff  (solid)
//  Integrations   #edf6ff  (solid)
//  Metrics        linear-gradient(135deg, #12003a → #0b1540 → #080d1e) ≈ #080d1e
//  Testimonials   #ffffff  (solid)
//  Security       #f7f3ff  (solid)
//  FinalCTA       linear-gradient(135deg, #1a0040 → … → #0a1035)      ≈ #0a1035
//  Footer         #0a0a0f  (solid)

export default function Home() {
  return (
    <main className="min-h-screen">

      <Navbar />

      <Hero />

      {/* Hero (lavender-blue) → TrustBar (white) */}
      <Curve from="#f0eeff" to="#ffffff" variant="sweep-right" height={80} />

      <TrustBar />

      {/* TrustBar (off-white) → HowItWorks (light purple-blue) */}
      <Curve from="#f9f7ff" to="#fafbff" variant="sweep-left" height={72} />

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

      {/* FinalCTA (soft lavender-blue) → Footer (near-black) — dramatic */}
      <Curve from="#eef5ff" to="#0a0a0f" variant="swell" height={96} />

      <Footer />

    </main>
  );
}
