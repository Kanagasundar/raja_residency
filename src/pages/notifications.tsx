import * as React from "react";
import { Bell, Calendar, Tag, ShieldAlert, CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/empty-state";
import { cn } from "@/lib/utils";

interface Notif {
  id: string;
  icon: typeof Bell;
  title: string;
  body: string;
  time: string;
  read: boolean;
  tone: "primary" | "accent" | "warning";
}

const INITIAL: Notif[] = [
  { id: "n1", icon: Calendar, title: "Upcoming stay in 3 days", body: "Your booking at Palm Cove Beach Resort, Goa is confirmed for check-in on the 18th.", time: "2 hours ago", read: false, tone: "primary" },
  { id: "n2", icon: Tag, title: "Price drop on your wishlist", body: "Casa Serena Villas just dropped 12% for your saved dates.", time: "1 day ago", read: false, tone: "accent" },
  { id: "n3", icon: ShieldAlert, title: "Verify your phone number", body: "Add a verified phone number to speed up future check-ins.", time: "3 days ago", read: true, tone: "warning" },
  { id: "n4", icon: Calendar, title: "How was your stay?", body: "Leave a review for your recent trip to Ganga Vibes Hostel, Rishikesh.", time: "1 week ago", read: true, tone: "primary" },
];

const TONE_CLASS: Record<Notif["tone"], string> = {
  primary: "bg-primary/10 text-primary",
  accent: "bg-accent/15 text-accent",
  warning: "bg-warning/10 text-warning",
};

export default function NotificationsPage() {
  const [notifs, setNotifs] = React.useState(INITIAL);
  const unread = notifs.filter((n) => !n.read).length;

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold">Notifications</h1>
          <p className="text-muted-foreground mt-1">{unread > 0 ? `${unread} unread` : "You're all caught up"}</p>
        </div>
        {unread > 0 && (
          <Button variant="ghost" size="sm" onClick={() => setNotifs((n) => n.map((x) => ({ ...x, read: true })))}>
            <CheckCheck className="size-4" /> Mark all read
          </Button>
        )}
      </div>

      {notifs.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No notifications yet"
          description="We'll let you know about booking updates, price drops and offers here."
          className="mt-8"
        />
      ) : (
        <div className="mt-8 space-y-2">
          {notifs.map((n) => (
            <button
              key={n.id}
              onClick={() => setNotifs((prev) => prev.map((x) => (x.id === n.id ? { ...x, read: true } : x)))}
              className={cn(
                "w-full text-left flex gap-3.5 rounded-2xl border p-4 transition-colors",
                n.read ? "border-border bg-card" : "border-primary/20 bg-primary/5"
              )}
            >
              <div className={cn("flex items-center justify-center size-10 rounded-full shrink-0", TONE_CLASS[n.tone])}>
                <n.icon className="size-4.5" />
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
          ))}
        </div>
      )}
    </div>
  );
}
