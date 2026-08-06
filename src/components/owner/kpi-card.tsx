import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function KpiCard({
  label,
  value,
  change,
  changeLabel = "vs last month",
  icon: Icon,
  tone = "primary",
}: {
  label: string;
  value: string;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  tone?: "primary" | "accent" | "info" | "warning";
}) {
  const positive = (change ?? 0) >= 0;
  const toneClass = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/15 text-accent",
    info: "bg-info/10 text-info",
    warning: "bg-warning/10 text-warning",
  }[tone];

  return (
    <Card className="py-5">
      <div className="px-5 flex items-start justify-between">
        <div>
          <div className="text-sm text-muted-foreground font-medium">{label}</div>
          <div className="font-display text-2xl sm:text-3xl font-semibold mt-1.5">{value}</div>
        </div>
        <div className={cn("flex items-center justify-center size-10 rounded-xl shrink-0", toneClass)}>
          <Icon className="size-5" />
        </div>
      </div>
      {change !== undefined && (
        <div className="px-5 mt-3 flex items-center gap-1.5 text-xs">
          <span className={cn("inline-flex items-center gap-0.5 font-semibold", positive ? "text-success" : "text-destructive")}>
            {positive ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
            {Math.abs(change)}%
          </span>
          <span className="text-muted-foreground">{changeLabel}</span>
        </div>
      )}
    </Card>
  );
}
