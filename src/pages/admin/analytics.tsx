import { TrendingUp, Users, MousePointerClick } from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { RevenueAreaChart, BookingsBarChart, OccupancyLineChart, RevenuePieChart } from "@/components/owner/charts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PLATFORM_REVENUE_TREND, REVENUE_BY_CITY } from "@/data/admin-finance";
import { PROPERTIES } from "@/data/properties";
import { formatINR } from "@/lib/format";

const MONTHLY_BOOKINGS = PLATFORM_REVENUE_TREND.map((m) => ({ day: m.month, bookings: m.bookings }));
const TOP_PROPERTIES = [...PROPERTIES].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 6);

export default function AdminAnalyticsPage() {
  return (
    <AdminPage title="Analytics" description="Executive view of platform performance">
      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Revenue growth</CardTitle><CardDescription>7-month trend, all properties</CardDescription></CardHeader>
          <CardContent><RevenueAreaChart data={PLATFORM_REVENUE_TREND} formatter={(v) => formatINR(v)} /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Revenue by city</CardTitle><CardDescription>Top contributing markets</CardDescription></CardHeader>
          <CardContent><RevenuePieChart data={REVENUE_BY_CITY} /></CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-5 mt-5">
        <Card>
          <CardHeader><CardTitle>Booking volume</CardTitle><CardDescription>Monthly bookings across the platform</CardDescription></CardHeader>
          <CardContent><BookingsBarChart data={MONTHLY_BOOKINGS} xKey="day" /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Occupancy trend</CardTitle><CardDescription>Platform-wide, monthly</CardDescription></CardHeader>
          <CardContent><OccupancyLineChart data={PLATFORM_REVENUE_TREND} /></CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mt-5">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Top performing properties</CardTitle><CardDescription>By review volume and rating</CardDescription></CardHeader>
          <CardContent className="px-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Property</TableHead>
                  <TableHead>City</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Reviews</TableHead>
                  <TableHead>Avg. rate</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {TOP_PROPERTIES.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{p.city}</TableCell>
                    <TableCell>{p.rating}</TableCell>
                    <TableCell>{p.reviewCount}</TableCell>
                    <TableCell>{formatINR(p.basePrice, { compact: true })}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-5">
          <Card className="py-4">
            <CardContent className="px-4 flex items-center gap-3">
              <div className="flex items-center justify-center size-10 rounded-xl bg-success/10 text-success"><TrendingUp className="size-5" /></div>
              <div><div className="text-xs text-muted-foreground">Month-over-month growth</div><div className="font-display font-semibold text-lg">+18.4%</div></div>
            </CardContent>
          </Card>
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="px-6 py-8 text-center">
              <MousePointerClick className="size-7 text-primary mx-auto mb-3" />
              <div className="font-medium text-sm">Traffic analytics</div>
              <p className="text-xs text-muted-foreground mt-1">Session sources, device breakdown and landing pages — coming soon.</p>
              <Badge variant="soft" className="mt-3">In development</Badge>
            </CardContent>
          </Card>
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="px-6 py-8 text-center">
              <Users className="size-7 text-primary mx-auto mb-3" />
              <div className="font-medium text-sm">Conversion funnel</div>
              <p className="text-xs text-muted-foreground mt-1">Search → view → book conversion tracking — coming soon.</p>
              <Badge variant="soft" className="mt-3">In development</Badge>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminPage>
  );
}
