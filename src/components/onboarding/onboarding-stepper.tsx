import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function OnboardingStepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="flex items-center justify-center flex-wrap gap-y-3">
      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={label} className="flex items-center">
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
              <span className={cn("text-xs sm:text-sm font-medium hidden sm:block", active ? "text-foreground" : "text-muted-foreground")}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && <div className={cn("w-6 sm:w-12 h-px mx-2", done ? "bg-primary" : "bg-border")} />}
          </div>
        );
      })}
    </div>
  );
}
