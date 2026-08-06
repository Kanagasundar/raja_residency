import { Link } from "react-router-dom";
import {
  IndianRupee,
  BedDouble,
  CalendarCheck,
  Star,
  LogIn,
  LogOut,
  Clock,
  RefreshCcw,
  Plus,
  Tag,
  ClipboardList,
  ArrowRight,
  Building2,
  MessageSquare,
  Wallet,
} from "lucide-react";
import { OwnerPage } from "@/components/owner/owner-page";
import { KpiCard } from "@/components/owner/kpi-card";
import { RevenueAreaChart, BookingsBarChart } from "@/components/owner/charts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { EmptyState } from "@/components/common/empty-state";
import { formatINR } from "@/lib/format";
import { CURRENT_OWNER, REVENUE_TREND, WEEKLY_BOOKING_TREND, ACTIVITY_FEED, REVENUE_BY_PROPERTY } from "@/data/owner";
import { getTodayArrivals, getTodayDepartures, getPendingBookings, getRefundRequests } from "@/data/owner-bookings";
import { useOwnerScope, useScopedProperties } from "@/lib/owner-scope";
import { LayoutGrid } from "lucide-react";

const ACTIVITY_ICON = {
  booking: CalendarCheck,
  review: Star,
  cancellation: RefreshCcw,
  payout: Wallet,
  message: MessageSquare,
  refund: RefreshCcw,
};

export default function OwnerDashboardPage() {
  const properties = useScopedProperties();
  const { isPortfolioView } = useOwnerScope();
  const propertyIds = new Set(properties.map((p) => p.id));
  const arrivals = getTodayArrivals().filter((b) => propertyIds.has(b.propertyId));
  const departures = getTodayDepartures().filter((b) => propertyIds.has(b.propertyId));
  const pending = getPendingBookings().filter((b) => propertyIds.has(b.propertyId));
  const refunds = getRefundRequests().filter((b) => propertyIds.has(b.propertyId));
  const latestMonth = REVENUE_TREND[REVENUE_TREND.length - 1];
  const prevMonth = REVENUE_TREND[REVENUE_TREND.length - 2];
  const revenueChange = Math.round(((latestMonth.revenue - prevMonth.revenue) / prevMonth.revenue) * 100);
  const occChange = latestMonth.occupancy - prevMonth.occupancy;
  const bookingsChange = Math.round(((latestMonth.bookings - prevMonth.bookings) / prevMonth.bookings) * 100);

  const recentReviews = properties.flatMap((p) => p.reviews.slice(0, 1).map((r) => ({ ...r, propertyName: p.name })));
  const crossPropertyData = REVENUE_BY_PROPERTY.map((r) => ({ property: r.name.split(" ")[0], bookings: Math.round(r.value / 1000) }));

  return (
    <OwnerPage
      title={isPortfolioView ? `Welcome back, ${CURRENT_OWNER.name.split(" ")[0]}` : properties[0]?.name ?? "Property"}
      description={
        isPortfolioView
          ? `Portfolio overview · ${properties.length} properties · ${CURRENT_OWNER.businessName}`
          : `${properties[0]?.area}, ${properties[0]?.city} · single-property view`
      }
      actions={
        <>
          <Button variant="outline" size="sm" asChild><Link to="/owner/pricing"><Tag className="size-3.5" /> Update pricing</Link></Button>
          <Button size="sm" asChild><Link to="/owner/properties/new"><Plus className="size-3.5" /> Add property</Link></Button>
        </>
      }
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Revenue this month" value={formatINR(latestMonth.revenue, { compact: true })} change={revenueChange} icon={IndianRupee} tone="primary" />
        <KpiCard label="Occupancy rate" value={`${latestMonth.occupancy}%`} change={occChange} changeLabel="pts vs last month" icon={BedDouble} tone="info" />
        <KpiCard label="Bookings this month" value={String(latestMonth.bookings)} change={bookingsChange} icon={CalendarCheck} tone="accent" />
        <KpiCard label="Average rating" value={(properties.reduce((s, p) => s + p.rating, 0) / properties.length).toFixed(1)} icon={Star} tone="warning" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mt-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue trend</CardTitle>
            <CardDescription>Last 7 months across all properties</CardDescription>
          </CardHeader>
          <CardContent>
            <RevenueAreaChart data={REVENUE_TREND} formatter={(v) => formatINR(v)} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Bookings this week</CardTitle>
            <CardDescription>Daily booking volume</CardDescription>
          </CardHeader>
          <CardContent>
            <BookingsBarChart data={WEEKLY_BOOKING_TREND} />
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-5 mt-5">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><LogIn className="size-4 text-primary" /> Today's arrivals</CardTitle>
            <CardDescription>{arrivals.length} guest{arrivals.length !== 1 ? "s" : ""} checking in today</CardDescription>
          </CardHeader>
          <CardContent>
            {arrivals.length === 0 ? (
              <EmptyState icon={LogIn} title="No arrivals today" size="sm" />
            ) : (
              <div className="space-y-3">
                {arrivals.map((b) => (
                  <div key={b.id} className="flex items-center gap-3">
                    <Avatar className="size-9"><AvatarFallback>{b.guestName.split(" ").map((n) => n[0]).join("")}</AvatarFallback></Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium truncate">{b.guestName}</div>
                      <div className="text-xs text-muted-foreground truncate">{b.propertyName} · {b.roomName}</div>
                    </div>
                    <Badge variant="soft" className="shrink-0">{b.guests} guest{b.guests > 1 ? "s" : ""}</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><LogOut className="size-4 text-info" /> Today's departures</CardTitle>
            <CardDescription>{departures.length} guest{departures.length !== 1 ? "s" : ""} checking out today</CardDescription>
          </CardHeader>
          <CardContent>
            {departures.length === 0 ? (
              <EmptyState icon={LogOut} title="No departures today" size="sm" />
            ) : (
              <div className="space-y-3">
                {departures.map((b) => (
                  <div key={b.id} className="flex items-center gap-3">
                    <Avatar className="size-9"><AvatarFallback>{b.guestName.split(" ").map((n) => n[0]).join("")}</AvatarFallback></Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium truncate">{b.guestName}</div>
                      <div className="text-xs text-muted-foreground truncate">{b.propertyName} · {b.roomName}</div>
                    </div>
                    <Badge variant="outline" className="shrink-0">{b.nights}N</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mt-5">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Clock className="size-4 text-warning" /> Needs attention</CardTitle>
            <CardDescription>{pending.length} pending · {refunds.length} refund request{refunds.length !== 1 ? "s" : ""}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {[...pending, ...refunds].length === 0 ? (
              <EmptyState icon={Clock} title="All caught up" size="sm" />
            ) : (
              [...pending, ...refunds].slice(0, 4).map((b) => (
                <Link key={b.id} to="/owner/bookings" className="flex items-center justify-between gap-2 rounded-xl border border-border p-2.5 hover:bg-secondary/40 transition-colors">
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{b.guestName}</div>
                    <div className="text-xs text-muted-foreground truncate">{b.propertyName}</div>
                  </div>
                  <Badge variant={b.status === "pending" ? "warning" : "destructive"} className="shrink-0">
                    {b.status === "pending" ? "Confirm" : "Refund"}
                  </Badge>
                </Link>
              ))
            )}
            <Button variant="ghost" size="sm" className="w-full mt-1" asChild>
              <Link to="/owner/bookings">View all bookings <ArrowRight className="size-3.5" /></Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Star className="size-4 text-accent" /> Recent reviews</CardTitle>
            <CardDescription>Latest guest feedback</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentReviews.map((r) => (
              <div key={r.id} className="border-b border-border last:border-0 pb-3 last:pb-0">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{r.author}</span>
                  <Badge variant="soft">{r.rating.toFixed(1)}★</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{r.body}</p>
                <div className="text-[11px] text-muted-foreground mt-1">{r.propertyName}</div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ClipboardList className="size-4 text-primary" /> Recent activity</CardTitle>
            <CardDescription>Across your portfolio</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3.5 max-h-72 overflow-y-auto">
            {ACTIVITY_FEED.slice(0, 6).map((a) => {
              const Icon = ACTIVITY_ICON[a.type];
              return (
                <div key={a.id} className="flex gap-2.5">
                  <div className="flex items-center justify-center size-7 rounded-full bg-secondary shrink-0 mt-0.5">
                    <Icon className="size-3.5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium leading-snug">{a.title}</div>
                    <div className="text-xs text-muted-foreground leading-snug line-clamp-2">{a.description}</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">{a.time}</div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {isPortfolioView && properties.length > 1 && (
        <div className="mt-5">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><LayoutGrid className="size-4 text-primary" /> Cross-property performance</CardTitle>
              <CardDescription>Revenue this month, by property (₹ thousands) — use the property switcher above to drill into one</CardDescription>
            </CardHeader>
            <CardContent>
              <BookingsBarChart data={crossPropertyData} dataKey="bookings" xKey="property" name="Revenue (₹k)" />
            </CardContent>
          </Card>
        </div>
      )}

      <div className="mt-5">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Building2 className="size-4" /> {isPortfolioView ? "Your properties" : "Property details"}</CardTitle>
            <CardDescription>{isPortfolioView ? "Quick snapshot across your portfolio" : "Switch back to \"All properties\" to see your full portfolio"}</CardDescription>
          </CardHeader>
          <CardContent className="grid sm:grid-cols-3 gap-4">
            {properties.map((p) => (
              <Link key={p.id} to={`/owner/properties/${p.id}`} className="rounded-xl border border-border overflow-hidden hover:shadow-soft transition-shadow group">
                <div className="aspect-16/9 overflow-hidden">
                  <img src={p.images[0]} alt={p.name} className="size-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-sm truncate">{p.name}</span>
                    <Badge variant={p.status === "live" ? "success" : "warning"} className="shrink-0 text-[10px]">
                      {p.status === "live" ? "Live" : "Under review"}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{p.city} · {p.rooms.length} room types</div>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </OwnerPage>
  );
}
