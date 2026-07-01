"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("[GlobalError]", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-canvas flex flex-col items-center justify-center p-8 text-center">
      <AlertTriangle className="h-14 w-14 text-amber-500 mb-6" />
      <h1 className="font-display text-2xl font-bold text-ink mb-2">
        Something went wrong
      </h1>
      <p className="text-ink-muted mb-2 max-w-md">
        An unexpected error occurred. Please try again or return to the home page.
      </p>
      {error.message && (
        <p className="text-xs text-ink-faint mb-6 max-w-md font-mono bg-canvas-card rounded-lg px-4 py-2 border border-white/5">
          {error.message}
        </p>
      )}
      <div className="flex gap-3">
        <Button variant="outline" onClick={reset}>
          Try again
        </Button>
        <Link href="/">
          <Button>Back to Home</Button>
        </Link>
      </div>
    </div>
  );
}
