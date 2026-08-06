import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
  size = "default",
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: { label: string; onClick?: () => void; href?: string };
  className?: string;
  size?: "default" | "sm";
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center rounded-2xl border border-dashed border-border bg-secondary/30",
        size === "sm" ? "px-6 py-10" : "px-6 py-16",
        className
      )}
    >
      <div className="flex items-center justify-center rounded-full bg-secondary size-14 mb-4">
        <Icon className="size-6 text-muted-foreground" />
      </div>
      <h3 className="font-display text-lg font-medium mb-1.5">{title}</h3>
      {description && <p className="text-sm text-muted-foreground max-w-sm mb-5">{description}</p>}
      {action && (
        <Button
          onClick={action.onClick}
          asChild={!!action.href}
          size="sm"
        >
          {action.href ? <a href={action.href}>{action.label}</a> : action.label}
        </Button>
      )}
    </div>
  );
}
