import type { Metadata } from "next";
import { faqPageContent } from "@/data/faq";

export const metadata: Metadata = {
  title: faqPageContent.meta.title,
  description: faqPageContent.meta.description,
};

export default function FaqLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
