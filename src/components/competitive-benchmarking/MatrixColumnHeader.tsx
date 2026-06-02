"use client";

import Image from "next/image";
import type { Competitor } from "@/data/competitive-benchmarking";

const ODIN: Competitor = "Odin AI";

type LogoAsset = {
  src: string;
  width: number;
  height: number;
  displayHeight: number;
  alt: string;
};

const competitorLogos: Partial<Record<Competitor, LogoAsset>> = {
  "Zapier / n8n": {
    src: "/competitive-benchmarking/zapier-n8n.png",
    width: 285,
    height: 63,
    displayHeight: 30,
    alt: "Zapier and n8n",
  },
  "UiPath / Workato": {
    src: "/competitive-benchmarking/uipath-workato.png",
    width: 302,
    height: 49,
    displayHeight: 28,
    alt: "UiPath and Workato",
  },
  "Anthropic / Microsoft Copilot": {
    src: "/competitive-benchmarking/anthropic-copilot.png",
    width: 364,
    height: 55,
    displayHeight: 28,
    alt: "Anthropic and Microsoft Copilot",
  },
};

type MatrixColumnHeaderProps = {
  competitor: Competitor;
  className?: string;
};

/** Table / card column title matching the benchmarking design reference. */
export default function MatrixColumnHeader({ competitor, className = "" }: MatrixColumnHeaderProps) {
  if (competitor === ODIN) {
    return (
      <div className={`flex justify-center px-1 ${className}`}>
        <Image
          src="/odin-logo.svg"
          alt="Odin AI"
          width={90}
          height={28}
          className="h-7 w-auto max-w-full object-contain xl:h-8"
          priority
        />
      </div>
    );
  }

  const logo = competitorLogos[competitor];
  if (!logo) return null;

  const displayWidth = Math.round((logo.width / logo.height) * logo.displayHeight);

  return (
    <div className={`flex justify-center px-1 ${className}`}>
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        quality={100}
        unoptimized
        className="h-auto max-w-full object-contain"
        style={{ height: logo.displayHeight, width: displayWidth, maxWidth: "100%" }}
        sizes="(max-width: 1536px) 22vw, 320px"
      />
    </div>
  );
}
