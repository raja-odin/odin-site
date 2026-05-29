import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Competitive Benchmarking - Odin AI vs Legacy Automation",
  description:
    "How to judge autonomy, memory, and reasoning depth before you sign an enterprise contract.",
};

export default function CompetitiveBenchmarkingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
