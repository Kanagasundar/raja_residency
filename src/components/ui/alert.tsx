import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const alertVariants = cva(
  "relative w-full rounded-2xl border px-4 py-3.5 text-sm grid grid-cols-[0_1fr] has-[>svg]:grid-cols-[auto_1fr] gap-x-3 items-start [&>svg]:size-4.5 [&>svg]:translate-y-0.5",
  {
    variants: {
      variant: {
        default: "bg-secondary/50 border-border text-foreground [&>svg]:text-foreground",
        info: "bg-info/10 border-info/20 text-info [&>svg]:text-info",
        success: "bg-success/10 border-success/20 text-success [&>svg]:text-success",
        warning: "bg-warning/10 border-warning/20 text-warning [&>svg]:text-warning",
        destructive: "bg-destructive/10 border-destructive/20 text-destructive [&>svg]:text-destructive",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return <div data-slot="alert" role="alert" className={cn(alertVariants({ variant }), className)} {...props} />;
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn("col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight", className)}
      {...props}
    />
  );
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn("text-current/80 col-start-2 grid justify-items-start gap-1 text-sm", className)}
      {...props}
    />
  );
}

export { Alert, AlertTitle, AlertDescription };
