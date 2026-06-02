export type AlternativeComparisonCard = {
  title: string;
  reality: string;
  friction: string;
  tcoLabel: string;
  tcoValue: string;
  tcoNote?: string;
};

export type AlternativePageContent = {
  slug: "uipath" | "zapier";
  meta: {
    title: string;
    description: string;
  };
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    description: string;
    primaryCta: string;
    primaryCtaHref: string;
  };
  comparison: {
    label: string;
    title: string;
    competitor: AlternativeComparisonCard;
    odin: AlternativeComparisonCard & { badge?: string; successNote?: string };
    secondaryCta: string;
    secondaryCtaHref: string;
  };
  proof: {
    label: string;
    title: string;
    description: string;
    stats: { value: string; label: string }[];
    bullets: string[];
  };
  cta: {
    label: string;
    title: string;
    titleHighlight: string;
    description: string;
    button: string;
    buttonHref: string;
  };
};
