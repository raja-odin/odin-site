import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Market comparison — ODIN AI",
  description:
    "Agentic AI benchmarking: Odin AI vs Zapier / n8n, UiPath / Workato, and Anthropic / Copilot.",
};

export default function OnePagerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
