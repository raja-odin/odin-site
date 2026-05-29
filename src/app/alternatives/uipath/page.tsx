import AlternativeLandingPage from "@/components/alternatives/AlternativeLandingPage";
import { uipathAlternative } from "@/data/alternatives/uipath";

export default function UiPathAlternativePage() {
  return (
    <AlternativeLandingPage
      content={uipathAlternative}
      competitorLogo={{
        src: "/competitive-benchmarking/uipath-workato.png",
        alt: "UiPath",
      }}
    />
  );
}
