import type { Metadata } from "next";
import { faqNew2Content, buildFaqJsonLd } from "@/data/faq-new-2";

export const metadata: Metadata = {
  title: faqNew2Content.meta.title,
  description: faqNew2Content.meta.description,
  openGraph: {
    title: faqNew2Content.meta.ogTitle,
    description: faqNew2Content.meta.ogDescription,
    type: "website",
  },
};

export default function FaqNew2Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildFaqJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
