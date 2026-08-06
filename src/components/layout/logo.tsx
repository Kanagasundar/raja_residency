import { Link } from "react-router-dom";
import { Crown } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <Link
      to="/"
      className={cn(
        "font-display text-xl font-semibold tracking-tight flex items-center gap-2 transition-colors duration-300 ease-out",
        light ? "text-white" : "text-foreground",
        className
      )}
    >
      <span
        className={cn(
          "inline-flex items-center justify-center size-8 rounded-lg shrink-0 transition-colors duration-300 ease-out",
          light ? "bg-white/15 text-white" : "bg-primary text-primary-foreground"
        )}
      >
        <Crown className="size-4" fill="currentColor" strokeWidth={1.5} />
      </span>
      <span className="whitespace-nowrap">Raja Residency</span>
    </Link>
  );
}
