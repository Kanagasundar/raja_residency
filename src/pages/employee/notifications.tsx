import * as React from "react";
import { Bell, CheckCheck, LogIn, Crown, Sparkles, Wrench, MessageCircleWarning, AlertOctagon } from "lucide-react";
import { EmployeePage } from "@/components/employee/employee-page";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/empty-state";
import { EMPLOYEE_NOTIFICATIONS } from "@/data/employee-tasks";
import type { EmployeeNotification } from "@/types";
import { cn } from "@/lib/utils";

const TYPE_META: Record<EmployeeNotification["type"], { icon: typeof Bell; className: string }> = {
  arrival: { icon: LogIn, className: "bg-primary/10 text-primary" },
  vip: { icon: Crown, className: "bg-accent/15 text-accent" },
  cleaning: { icon: Sparkles, className: "bg-info/10 text-info" },
  maintenance: { icon: Wrench, className: "bg-warning/10 text-warning" },
  complaint: { icon: MessageCircleWarning, className: "bg-destructive/10 text-destructive" },
  emergency: { icon: AlertOctagon, className: "bg-destructive/10 text-destructive" },
};

export default function EmployeeNotificationsPage() {
  const [notifs, setNotifs] = React.useState(EMPLOYEE_NOTIFICATIONS);
  const unread = notifs.filter((n) => !n.read).length;

  return (
    <EmployeePage
      title="Notifications"
      description={unread > 0 ? `${unread} unread` : "You're all caught up"}
      actions={
        unread > 0 ? (
          <Button variant="ghost" size="sm" onClick={() => setNotifs((n) => n.map((x) => ({ ...x, read: true })))}>
            <CheckCheck className="size-4" /> Mark all read
          </Button>
        ) : undefined
      }
    >
      {notifs.length === 0 ? (
        <EmptyState icon={Bell} title="No notifications" />
      ) : (
        <div className="max-w-2xl space-y-2">
          {notifs.map((n) => {
            const meta = TYPE_META[n.type];
            return (
              <button
                key={n.id}
                onClick={() => setNotifs((prev) => prev.map((x) => (x.id === n.id ? { ...x, read: true } : x)))}
                className={cn(
                  "w-full text-left flex gap-3.5 rounded-2xl border p-4 transition-colors",
                  n.read ? "border-border bg-card" : "border-primary/20 bg-primary/5"
                )}
              >
                <div className={cn("flex items-center justify-center size-10 rounded-full shrink-0", meta.className)}>
                  <meta.icon className="size-4.5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{n.title}</span>
                    {!n.read && <span className="size-1.5 rounded-full bg-primary shrink-0" />}
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">{n.body}</p>
                  <div className="text-xs text-muted-foreground mt-1.5">{n.time}</div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </EmployeePage>
  );
}
