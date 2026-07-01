import Link from "next/link";
import { Building2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center">
      <div className="h-16 w-16 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-center mb-6 shadow-soft">
        <Building2 className="h-8 w-8 text-ink-faint" />
      </div>
      <h1 className="font-display text-2xl font-bold text-ink mb-2">Sahifa topilmadi</h1>
      <p className="text-ink-muted mb-8 max-w-sm">
        Bu loyiha yoki bino hozirgi ro&apos;yxatimizda mavjud emas.
      </p>
      <div className="flex gap-3">
        <Link href="/">
          <Button variant="outline">Bosh sahifa</Button>
        </Link>
        <Link href="/map">
          <Button>Xaritani ochish</Button>
        </Link>
      </div>
    </div>
  );
}
