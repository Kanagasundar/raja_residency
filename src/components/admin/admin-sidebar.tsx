import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardCheck,
  Building2,
  Users,
  UserCog,
  ClipboardList,
  CreditCard,
  Megaphone,
  FileText,
  Search,
  ShieldCheck,
  LifeBuoy,
  BarChart3,
  History,
  Settings,
  ExternalLink,
} from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const NAV_SECTIONS = [
  {
    title: "Overview",
    items: [{ label: "Dashboard", to: "/admin/dashboard", icon: LayoutDashboard, end: true }],
  },
  {
    title: "Marketplace",
    items: [
      { label: "Approvals", to: "/admin/approvals", icon: ClipboardCheck },
      { label: "Properties", to: "/admin/properties", icon: Building2 },
      { label: "Owners", to: "/admin/owners", icon: UserCog },
      { label: "Employees", to: "/admin/employees", icon: Users },
    ],
  },
  {
    title: "Operations",
    items: [
      { label: "Bookings", to: "/admin/bookings", icon: ClipboardList },
      { label: "Payments", to: "/admin/payments", icon: CreditCard },
    ],
  },
  {
    title: "Growth",
    items: [
      { label: "Marketplace promo", to: "/admin/marketplace", icon: Megaphone },
      { label: "Analytics", to: "/admin/analytics", icon: BarChart3 },
    ],
  },
  {
    title: "Content",
    items: [
      { label: "CMS", to: "/admin/cms", icon: FileText },
      { label: "SEO", to: "/admin/seo", icon: Search },
    ],
  },
  {
    title: "Platform",
    items: [
      { label: "Users", to: "/admin/users", icon: ShieldCheck },
      { label: "Support", to: "/admin/support", icon: LifeBuoy },
      { label: "Audit logs", to: "/admin/audit-logs", icon: History },
      { label: "Settings", to: "/admin/settings", icon: Settings },
    ],
  },
];

export function AdminSidebarContent({ onNavigate }: { onNavigate?: () => void }) {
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

export function AdminSidebar() {
  return (
    <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 border-r border-border bg-card h-screen sticky top-0">
      <AdminSidebarContent />
    </aside>
  );
}
