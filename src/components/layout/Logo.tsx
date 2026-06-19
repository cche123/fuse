import Link from "next/link";
import { TAGLINE_SHORT } from "@/lib/brand";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group block", className)}>
      <span className="text-[1.375rem] font-semibold tracking-tight text-foreground">
        Fuse
      </span>
      <p className="mt-3 max-w-[220px] text-[13px] leading-relaxed text-muted transition-colors group-hover:text-foreground/80">
        {TAGLINE_SHORT}
      </p>
    </Link>
  );
}
