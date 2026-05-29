import type { Metadata } from "next";
import { zapierAlternative } from "@/data/alternatives/zapier";

export const metadata: Metadata = {
  title: zapierAlternative.meta.title,
  description: zapierAlternative.meta.description,
};

export default function ZapierAlternativeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
