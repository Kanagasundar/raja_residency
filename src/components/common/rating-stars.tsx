import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function RatingStars({
  rating,
  size = 14,
  className,
}: {
  rating: number;
  size?: number;
  className?: string;
}) {
  return (
    <div className={cn("inline-flex items-center gap-0.5", className)}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = rating >= i + 1;
        const half = !filled && rating > i && rating < i + 1;
        return (
          <span key={i} className="relative inline-flex" style={{ width: size, height: size }}>
            <Star size={size} className="absolute inset-0 text-muted-foreground/30" />
            {(filled || half) && (
              <span className="absolute inset-0 overflow-hidden" style={{ width: half ? "50%" : "100%" }}>
                <Star size={size} className="fill-accent text-accent" />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export function RatingBadge({
  rating,
  variant = "default",
  className,
}: {
  rating: number;
  variant?: "default" | "compact";
  className?: string;
}) {
  const label =
    rating >= 4.7 ? "Exceptional" : rating >= 4.3 ? "Excellent" : rating >= 3.8 ? "Very good" : rating >= 3.2 ? "Good" : "Fair";

  if (variant === "compact") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1 rounded-lg bg-primary text-primary-foreground px-1.5 py-0.5 text-xs font-semibold",
          className
        )}
      >
        {rating.toFixed(1)}
      </span>
    );
  }

  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <span className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-2 py-1 text-sm font-bold leading-none">
        {rating.toFixed(1)}
      </span>
      <div className="leading-tight">
        <div className="text-sm font-semibold">{label}</div>
      </div>
    </div>
  );
}
