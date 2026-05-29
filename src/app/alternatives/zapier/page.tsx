import AlternativeLandingPage from "@/components/alternatives/AlternativeLandingPage";
import { zapierAlternative } from "@/data/alternatives/zapier";

export default function ZapierAlternativePage() {
  return (
    <AlternativeLandingPage
      content={zapierAlternative}
      competitorLogo={{
        src: "/competitive-benchmarking/zapier-n8n.png",
        alt: "Zapier",
      }}
    />
  );
}
