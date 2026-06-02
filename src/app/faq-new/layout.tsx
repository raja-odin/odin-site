import type { Metadata } from "next";
import { faqNewContent } from "@/data/faq-new";

export const metadata: Metadata = {
  title: faqNewContent.meta.title,
  description: faqNewContent.meta.description,
};

export default function FaqNewLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
