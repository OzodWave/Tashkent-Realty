import Link from "next/link";
import { Building2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-canvas flex flex-col items-center justify-center p-8 text-center">
      <div className="h-16 w-16 rounded-2xl bg-canvas-card border border-white/10 flex items-center justify-center mb-6 shadow-soft">
        <Building2 className="h-8 w-8 text-ink-faint" />
      </div>
      <h1 className="font-display text-2xl font-bold text-ink mb-2">Page not found</h1>
      <p className="text-ink-muted mb-8 max-w-sm">
        This project or building doesn&apos;t exist in our current listings.
      </p>
      <div className="flex gap-3">
        <Link href="/">
          <Button variant="outline">Home</Button>
        </Link>
        <Link href="/map">
          <Button>Explore Map</Button>
        </Link>
      </div>
    </div>
  );
}
