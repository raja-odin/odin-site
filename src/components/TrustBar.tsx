"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const logos = [
  { src: "https://framerusercontent.com/images/1DOuXdb9LDs2Mo9ucD0anVfPjes.svg?width=91&height=84", alt: "Trusted company logo 1" },
  { src: "https://framerusercontent.com/images/5YP1BNVhrErv5DtdzrwBO2nCCY.svg?width=168&height=84", alt: "Trusted company logo 2" },
  { src: "https://framerusercontent.com/images/oyFaPLFJFatluONXFSMbo3Rk.svg?width=129&height=84", alt: "Trusted company logo 3" },
  { src: "https://framerusercontent.com/images/q7mnzUA629UPJfcDGmUtUBWSKV0.svg?width=202&height=84", alt: "Trusted company logo 4" },
  { src: "https://framerusercontent.com/images/8mesBtf7nDzyKfUX87km12xI.svg?width=118&height=84", alt: "Trusted company logo 5" },
  { src: "https://framerusercontent.com/images/zfN6sP6vhZG5TZpQhWBO71QXQ8.svg?width=212&height=84", alt: "Trusted company logo 6" },
  { src: "https://framerusercontent.com/images/OKYiU5AUC0u53rQvqO3pFHk8xjA.svg?width=212&height=84", alt: "Trusted company logo 7" },
  { src: "https://framerusercontent.com/images/IL8xwJwVfdkk3tPkKEg1JxdACEA.svg?width=202&height=84", alt: "Trusted company logo 8" },
  { src: "https://framerusercontent.com/images/pWbgG3bUM6H9ZgnAPx1ygOd7oc.svg?width=211&height=84", alt: "Trusted company logo 9" },
  { src: "https://framerusercontent.com/images/MynnohO6IWtu2IVPMxqS0jbyzXs.svg?width=142&height=84", alt: "Trusted company logo 10" },
  { src: "https://framerusercontent.com/images/SePBAy8GmhY8FrRAYyVA39DmFsY.svg?width=120&height=84", alt: "Trusted company logo 11" },
  { src: "https://framerusercontent.com/images/xqszctRAUHa1tcoO4WYK66Htdc.svg?width=216&height=84", alt: "Trusted company logo 12" },
  { src: "https://framerusercontent.com/images/ge9XTIFDp9c8aTlktkNTsZslxh0.png?width=318&height=126", alt: "Trusted company logo 13" },
  { src: "https://framerusercontent.com/images/PwCgNBEvfA4oyhQhvBgVBvvKQVc.svg?width=176&height=84", alt: "Trusted company logo 14" },
  { src: "https://framerusercontent.com/images/Tv5FuSFn4mlnGVeVAI6WBOh1mKY.svg?width=268&height=84", alt: "Trusted company logo 15" },
  { src: "https://framerusercontent.com/images/aw2cjA40snni40V9SneBTDy8DJU.svg?width=212&height=84", alt: "Trusted company logo 16" },
];

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function TrustBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      ref={ref}
      className="w-full border-y py-12"
      style={{
        background: "linear-gradient(to bottom, #ffffff 0%, #f9f7ff 100%)",
        borderColor: "rgba(127,48,217,0.07)",
      }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">

        {/* Title — same pattern as Integrations / Testimonials (eyebrow + dual-color headline) */}
        <div className="mx-auto mb-6 max-w-3xl text-center sm:mb-8">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mb-4 sm:mb-5"
          >
            Partners
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.62, delay: 0.08, ease }}
            className="type-section-title text-[#171A1F]"
          >
            Trusted by teams transforming{" "}
            <span className="gradient-text">how work gets done</span>
          </motion.h2>
        </div>

        {/* Divider */}
        <div
          className="mb-6 h-px w-full sm:mb-8"
          style={{ background: "linear-gradient(to right, transparent, rgba(127,48,217,0.12), transparent)" }}
        />

        {/* Logo marquee */}
        <div className="overflow-hidden">
          <div className="marquee-track flex w-max items-center gap-9 md:gap-11">
            {[...logos, ...logos].map((logo, i) => (
              <Image
                key={i}
                src={logo.src}
                alt={logo.alt}
                width={320}
                height={72}
                className="shrink-0 h-14 w-auto object-contain opacity-100 transition-transform duration-300 hover:scale-[1.03] md:h-16"
                unoptimized
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
