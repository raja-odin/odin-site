import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Odin x Automation Anywhere — OEM Partner Deck",
  description:
    "AWS discussion draft: how Odin powers white-labeled enterprise Gen AI, RAG, and agentic automation for OEM partners.",
};

export default function DeckLayout({ children }: { children: React.ReactNode }) {
  return children;
}
