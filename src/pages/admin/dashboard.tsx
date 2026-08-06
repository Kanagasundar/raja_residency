import { Link } from "react-router-dom";
import {
  Building2,
  ClipboardCheck,
  UserCog,
  Users,
  IndianRupee,
  CalendarCheck,
  BedDouble,
  RefreshCcw,
  LifeBuoy,
  ArrowRight,
  Plus,
  Megaphone,
} from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { KpiCard } from "@/components/owner/kpi-card";
import { RevenueAreaChart, BookingsBarChart, OccupancyLineChart } from "@/components/owner/charts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/common/empty-state";
import { PLATFORM_OWNERS, ADMIN_PENDING_SUBMISSIONS, getPlatformKpis } from "@/data/admin";
import { PLATFORM_REVENUE_TREND, REFUND_QUEUE } from "@/data/admin-finance";
import { TICKETS } from "@/data/tickets";
import { STAFF } from "@/data/staff";
import { formatINR } from "@/lib/format";

const WEEKLY_PLATFORM_BOOKINGS = [
  { day: "Mon", bookings: 142 }, { day: "Tue", bookings: 118 }, { day: "Wed", bookings: 156 },
  { day: "Thu", bookings: 134 }, { day: "Fri", bookings: 210 }, { day: "Sat", bookings: 268 }, { day: "Sun", bookings: 192 },
];

export default function AdminDashboardPage() {
  const kpis = getPlatformKpis();
  const latest = PLATFORM_REVENUE_TREND[PLATFORM_REVENUE_TREND.length - 1];
  const prev = PLATFORM_REVENUE_TREND[PLATFORM_REVENUE_TREND.length - 2];
  const revenueChange = Math.round(((latest.revenue - prev.revenue) / prev.revenue) * 100);
  const pendingRefunds = REFUND_QUEUE.filter((r) => r.status === "pending");
  const openTickets = TICKETS.filter((t) => t.status === "open" || t.status === "in-progress");
  const pendingSubs = ADMIN_PENDING_SUBMISSIONS.filter((s) => s.status === "pending");

  return (
    <AdminPage
      title="Platform overview"
      description="Raja Residency — nationwide marketplace performance"
      actions={
        <>
          <Button variant="outline" size="sm" asChild><Link to="/admin/marketplace"><Megaphone className="size-3.5" /> Manage promotions</Link></Button>
          <Button size="sm" asChild><Link to="/admin/approvals"><ClipboardCheck className="size-3.5" /> Review approvals</Link></Button>
        </>
      }
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Total properties" value={String(kpis.totalProperties)} icon={Building2} tone="primary" />
        <KpiCard label="Active properties" value={String(kpis.activeProperties)} icon={BedDouble} tone="info" />
        <KpiCard label="Pending approvals" value={String(kpis.pendingApprovals)} icon={ClipboardCheck} tone="warning" />
        <KpiCard label="Total owners" value={String(kpis.totalOwners)} icon={UserCog} tone="accent" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        <KpiCard label="Revenue this month" value={formatINR(latest.revenue, { compact: true })} change={revenueChange} icon={IndianRupee} tone="primary" />
        <KpiCard label="Bookings this month" value={String(latest.bookings)} icon={CalendarCheck} tone="info" />
        <KpiCard label="Refund requests" value={String(pendingRefunds.length)} icon={RefreshCcw} tone="warning" />
        <KpiCard label="Open support tickets" value={String(openTickets.length)} icon={LifeBuoy} tone="accent" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mt-6">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Platform revenue trend</CardTitle><CardDescription>Last 7 months, all properties</CardDescription></CardHeader>
          <CardContent><RevenueAreaChart data={PLATFORM_REVENUE_TREND} formatter={(v) => formatINR(v)} /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Bookings this week</CardTitle><CardDescription>Platform-wide daily volume</CardDescription></CardHeader>
          <CardContent><BookingsBarChart data={WEEKLY_PLATFORM_BOOKINGS} /></CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mt-5">
        <Card>
          <CardHeader><CardTitle>Occupancy trend</CardTitle><CardDescription>Platform-wide, monthly</CardDescription></CardHeader>
          <CardContent><OccupancyLineChart data={PLATFORM_REVENUE_TREND} /></CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ClipboardCheck className="size-4 text-warning" /> Pending property approvals</CardTitle>
            <CardDescription>{pendingSubs.length} awaiting review</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {pendingSubs.length === 0 ? <EmptyState icon={ClipboardCheck} title="Nothing pending" size="sm" /> : pendingSubs.slice(0, 4).map((s) => (
              <div key={s.id} className="flex items-center justify-between gap-2 text-sm">
                <div className="min-w-0">
                  <div className="font-medium truncate">{s.propertyName}</div>
                  <div className="text-xs text-muted-foreground truncate">{s.city} · {s.ownerName}</div>
                </div>
                <Badge variant="warning" className="shrink-0">Pending</Badge>
              </div>
            ))}
            <Button variant="ghost" size="sm" className="w-full mt-1" asChild>
              <Link to="/admin/approvals">Review all <ArrowRight className="size-3.5" /></Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><UserCog className="size-4 text-primary" /> Top owners by revenue</CardTitle>
            <CardDescription>This month</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {[...PLATFORM_OWNERS].sort((a, b) => b.totalRevenue - a.totalRevenue).slice(0, 4).map((o) => (
              <div key={o.id} className="flex items-center justify-between gap-2 text-sm">
                <div className="min-w-0">
                  <div className="font-medium truncate">{o.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{o.propertyCount} propert{o.propertyCount === 1 ? "y" : "ies"}</div>
                </div>
                <span className="font-semibold shrink-0">{formatINR(o.totalRevenue, { compact: true })}</span>
              </div>
            ))}
            <Button variant="ghost" size="sm" className="w-full mt-1" asChild>
              <Link to="/admin/owners">View all owners <ArrowRight className="size-3.5" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mt-5">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Today's activity</CardTitle><CardDescription>Platform-wide snapshot</CardDescription></CardHeader>
          <CardContent className="grid sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-border p-4 text-center">
              <div className="font-display text-2xl font-semibold">{Math.round(latest.bookings / 30)}</div>
              <div className="text-xs text-muted-foreground mt-1">New bookings today</div>
            </div>
            <div className="rounded-xl border border-border p-4 text-center">
              <div className="font-display text-2xl font-semibold">{STAFF.filter((s) => s.status === "active").length}</div>
              <div className="text-xs text-muted-foreground mt-1">Employees on shift</div>
            </div>
            <div className="rounded-xl border border-border p-4 text-center">
              <div className="font-display text-2xl font-semibold">+18%</div>
              <div className="text-xs text-muted-foreground mt-1">Monthly growth</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Quick actions</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" size="sm" className="w-full justify-start" asChild><Link to="/admin/approvals"><ClipboardCheck className="size-3.5" /> Review pending approvals</Link></Button>
            <Button variant="outline" size="sm" className="w-full justify-start" asChild><Link to="/admin/payments"><RefreshCcw className="size-3.5" /> Process refund queue</Link></Button>
            <Button variant="outline" size="sm" className="w-full justify-start" asChild><Link to="/admin/marketplace"><Plus className="size-3.5" /> Create a campaign</Link></Button>
            <Button variant="outline" size="sm" className="w-full justify-start" asChild><Link to="/admin/support"><LifeBuoy className="size-3.5" /> View support queue</Link></Button>
          </CardContent>
        </Card>
      </div>
    </AdminPage>
  );
}
