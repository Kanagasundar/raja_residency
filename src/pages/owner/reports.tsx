import { Download, Users, Repeat, MapPin } from "lucide-react";
import { OwnerPage } from "@/components/owner/owner-page";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { RevenueAreaChart, BookingsBarChart, OccupancyLineChart } from "@/components/owner/charts";
import { REVENUE_TREND, WEEKLY_BOOKING_TREND, getOwnerProperties } from "@/data/owner";
import { OWNER_BOOKINGS } from "@/data/owner-bookings";
import { formatINR } from "@/lib/format";

const TRIP_TYPES = ["Couple", "Family", "Solo", "Business", "Friends"] as const;

export default function OwnerReportsPage() {
  const properties = getOwnerProperties();
  const tripTypeCounts = TRIP_TYPES.map((type) => ({
    type,
    count: properties.flatMap((p) => p.reviews).filter((r) => r.tripType === type).length,
  }));
  const totalReviews = tripTypeCounts.reduce((s, t) => s + t.count, 0);

  const sourceCounts = ["website", "direct", "walk-in", "phone"].map((source) => ({
    source,
    count: OWNER_BOOKINGS.filter((b) => b.source === source).length,
  }));

  return (
    <OwnerPage
      title="Reports"
      description="Deep-dive analytics across bookings, revenue and guests"
      actions={<Button variant="outline" size="sm"><Download className="size-3.5" /> Export all reports</Button>}
    >
      <Tabs defaultValue="bookings">
        <TabsList className="flex-wrap h-auto">
          <TabsTrigger value="bookings">Bookings</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="occupancy">Occupancy</TabsTrigger>
          <TabsTrigger value="taxes">Taxes</TabsTrigger>
          <TabsTrigger value="guests">Guest analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="bookings" className="mt-6 space-y-5">
          <Card>
            <CardHeader><CardTitle>Booking volume</CardTitle><CardDescription>Last 7 days</CardDescription></CardHeader>
            <CardContent><BookingsBarChart data={WEEKLY_BOOKING_TREND} /></CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Booking source</CardTitle></CardHeader>
            <CardContent className="grid sm:grid-cols-4 gap-4">
              {sourceCounts.map((s) => (
                <div key={s.source} className="rounded-xl border border-border p-4 text-center">
                  <div className="font-display text-2xl font-semibold">{s.count}</div>
                  <div className="text-xs text-muted-foreground capitalize mt-1">{s.source}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="revenue" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Revenue over time</CardTitle><CardDescription>7-month trend</CardDescription></CardHeader>
            <CardContent><RevenueAreaChart data={REVENUE_TREND} formatter={(v) => formatINR(v)} /></CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="occupancy" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Occupancy rate</CardTitle><CardDescription>Portfolio-wide, monthly</CardDescription></CardHeader>
            <CardContent><OccupancyLineChart data={REVENUE_TREND} /></CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="taxes" className="mt-6">
          <Card>
            <CardHeader><CardTitle>GST summary</CardTitle><CardDescription>Estimated tax collected on bookings, by month</CardDescription></CardHeader>
            <CardContent className="px-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Month</TableHead>
                    <TableHead>Gross revenue</TableHead>
                    <TableHead>GST (18%)</TableHead>
                    <TableHead>Net of tax</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {REVENUE_TREND.map((m) => (
                    <TableRow key={m.month}>
                      <TableCell>{m.month} 2026</TableCell>
                      <TableCell>{formatINR(m.revenue)}</TableCell>
                      <TableCell className="text-muted-foreground">{formatINR(Math.round(m.revenue * 0.18))}</TableCell>
                      <TableCell className="font-medium">{formatINR(Math.round(m.revenue * 0.82))}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="guests" className="mt-6 space-y-5">
          <div className="grid sm:grid-cols-3 gap-4">
            <Card className="py-4"><CardContent className="px-4 flex items-center gap-3">
              <div className="flex items-center justify-center size-10 rounded-xl bg-primary/10 text-primary"><Users className="size-5" /></div>
              <div><div className="text-xs text-muted-foreground">Total guests hosted</div><div className="font-display font-semibold text-lg">{totalReviews * 4}+</div></div>
            </CardContent></Card>
            <Card className="py-4"><CardContent className="px-4 flex items-center gap-3">
              <div className="flex items-center justify-center size-10 rounded-xl bg-accent/15 text-accent"><Repeat className="size-5" /></div>
              <div><div className="text-xs text-muted-foreground">Repeat guest rate</div><div className="font-display font-semibold text-lg">24%</div></div>
            </CardContent></Card>
            <Card className="py-4"><CardContent className="px-4 flex items-center gap-3">
              <div className="flex items-center justify-center size-10 rounded-xl bg-info/10 text-info"><MapPin className="size-5" /></div>
              <div><div className="text-xs text-muted-foreground">Top guest origin</div><div className="font-display font-semibold text-lg">Bengaluru</div></div>
            </CardContent></Card>
          </div>
          <Card>
            <CardHeader><CardTitle>Guests by trip type</CardTitle><CardDescription>Based on reviews left across your properties</CardDescription></CardHeader>
            <CardContent className="space-y-3">
              {tripTypeCounts.map((t) => (
                <div key={t.type} className="flex items-center gap-3">
                  <span className="text-sm w-20 shrink-0">{t.type}</span>
                  <div className="flex-1 h-2 rounded-full bg-secondary overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${totalReviews ? (t.count / totalReviews) * 100 : 0}%` }} />
                  </div>
                  <span className="text-sm font-semibold w-6 text-right">{t.count}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </OwnerPage>
  );
}
