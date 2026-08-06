import type * as React from "react";
import { EmployeeTopbar } from "./employee-topbar";
import { cn } from "@/lib/utils";

export function EmployeePage({
  title,
  description,
  actions,
  children,
  className,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div>
      <EmployeeTopbar title={title} description={description} />
      <div className={cn("px-4 sm:px-6 lg:px-8 py-6 sm:py-8", className)}>
        {actions && <div className="flex justify-end mb-6 -mt-2 gap-2">{actions}</div>}
        {children}
      </div>
    </div>
  );
}
