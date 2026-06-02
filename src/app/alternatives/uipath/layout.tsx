import type { Metadata } from "next";
import { uipathAlternative } from "@/data/alternatives/uipath";

export const metadata: Metadata = {
  title: uipathAlternative.meta.title,
  description: uipathAlternative.meta.description,
};

export default function UiPathAlternativeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
