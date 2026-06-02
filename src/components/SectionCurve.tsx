type Variant = "sweep-right" | "sweep-left" | "ribbon";

const PATHS: Record<Variant, string> = {
  "sweep-right": "M0,18 C380,28 840,8 1440,16 L1440,100 L0,100 Z",
  "sweep-left": "M0,16 C520,8 980,28 1440,18 L1440,100 L0,100 Z",
  ribbon: "M0,17 C420,22 760,12 1440,16 L1440,100 L0,100 Z",
};

const CURVE_VIEW_H = 100;

export default function SectionCurve({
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
