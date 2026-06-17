import { Suspense } from "react";
import dynamic from "next/dynamic";

const MapPageClient = dynamic(() => import("./MapPageClient"), {
  ssr: false,
  loading: () => (
    <div className="flex h-screen items-center justify-center bg-[#0d0e12] text-white/50 font-sans">
      Loading map application...
    </div>
  ),
});

export default function MapPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center bg-[#0d0e12] text-white/50 font-sans">
          Loading map...
        </div>
      }
    >
      <MapPageClient />
    </Suspense>
  );
}

