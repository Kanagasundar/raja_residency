import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  LogIn,
  LogOut,
  Sparkles,
  DoorOpen,
  MessageSquareHeart,
  Wrench,
  PackageSearch,
  CalendarClock,
  Boxes,
  Bell,
  User,
  ExternalLink,
} from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const NAV_SECTIONS = [
  {
    title: "Overview",
    items: [{ label: "Dashboard", to: "/employee/dashboard", icon: LayoutDashboard, end: true }],
  },
  {
    title: "Front desk",
    items: [
      { label: "Check-in", to: "/employee/check-in", icon: LogIn },
      { label: "Check-out", to: "/employee/check-out", icon: LogOut },
      { label: "Room status", to: "/employee/rooms", icon: DoorOpen },
    ],
  },
  {
    title: "Operations",
    items: [
      { label: "Housekeeping", to: "/employee/housekeeping", icon: Sparkles },
      { label: "Guest requests", to: "/employee/requests", icon: MessageSquareHeart },
      { label: "Maintenance", to: "/employee/maintenance", icon: Wrench },
      { label: "Lost & found", to: "/employee/lost-found", icon: PackageSearch },
    ],
  },
  {
    title: "Team",
    items: [
      { label: "Shift", to: "/employee/shift", icon: CalendarClock },
      { label: "Inventory", to: "/employee/inventory", icon: Boxes },
      { label: "Notifications", to: "/employee/notifications", icon: Bell },
      { label: "Profile", to: "/employee/profile", icon: User },
    ],
  },
];

export function EmployeeSidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="px-5 py-5">
        <Logo />
      </div>
      <Separator />
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {NAV_SECTIONS.map((section) => (
          <div key={section.title}>
            <div className="px-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
              {section.title}
            </div>
            <div className="space-y-0.5">
              {section.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={"end" in item ? item.end : false}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-foreground/75 hover:bg-secondary/60 hover:text-foreground"
                    )
                  }
                >
                  <item.icon className="size-4 shrink-0" />
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>
      <Separator />
      <div className="p-3">
        <NavLink
          to="/"
          className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary/60 hover:text-foreground transition-colors"
        >
          <ExternalLink className="size-4" />
          Back to guest site
        </NavLink>
      </div>
    </div>
  );
}

export function EmployeeSidebar() {
  return (
    <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 border-r border-border bg-card h-screen sticky top-0">
      <EmployeeSidebarContent />
    </aside>
  );
}
