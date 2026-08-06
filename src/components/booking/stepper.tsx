import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  { key: "guest-details", label: "Guest details" },
  { key: "payment", label: "Payment" },
  { key: "confirmation", label: "Confirmation" },
];

export function BookingStepper({ current }: { current: "guest-details" | "payment" | "confirmation" }) {
  const currentIndex = STEPS.findIndex((s) => s.key === current);

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-4">
      {STEPS.map((step, i) => {
        const done = i < currentIndex;
        const active = i === currentIndex;
        return (
          <div key={step.key} className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2">
              <div
                className={cn(
                  "flex items-center justify-center size-7 rounded-full text-xs font-semibold shrink-0 transition-colors",
                  done && "bg-primary text-primary-foreground",
                  active && "bg-primary text-primary-foreground ring-4 ring-primary/15",
                  !done && !active && "bg-secondary text-muted-foreground"
                )}
              >
                {done ? <Check className="size-3.5" /> : i + 1}
              </div>
              <span className={cn("text-sm font-medium hidden sm:block", active ? "text-foreground" : "text-muted-foreground")}>
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && <div className={cn("w-8 sm:w-16 h-px", done ? "bg-primary" : "bg-border")} />}
          </div>
        );
      })}
    </div>
  );
}
