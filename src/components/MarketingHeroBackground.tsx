import AcceleratorHeroMesh from "@/components/AcceleratorHeroMesh";

/** Shared hero backdrop: vignette + interactive wave mesh (matches getodin alternatives). */
export default function MarketingHeroBackground() {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 20%, rgba(127,48,217,0.06) 0%, transparent 55%)",
        }}
        aria-hidden
      />
      <div className="hero-vignette pointer-events-none absolute inset-0 z-0" aria-hidden />
      <AcceleratorHeroMesh />
    </>
  );
}
