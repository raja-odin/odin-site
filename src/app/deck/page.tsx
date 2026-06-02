import { Suspense } from "react";
import DeckViewer from "@/components/DeckViewer";

function DeckFallback() {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-[#fafbff] px-4 text-sm font-medium text-[#55525B]">
      Loading deck…
    </div>
  );
}

export default function DeckPage() {
  return (
    <Suspense fallback={<DeckFallback />}>
      <DeckViewer />
    </Suspense>
  );
}
