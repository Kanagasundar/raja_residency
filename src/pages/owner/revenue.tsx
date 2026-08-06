import { Download, IndianRupee, TrendingUp, BedDouble, Receipt } from "lucide-react";
import { OwnerPage } from "@/components/owner/owner-page";
import { KpiCard } from "@/components/owner/kpi-card";
import { RevenueAreaChart, OccupancyLineChart, RevenuePieChart } from "@/components/owner/charts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { REVENUE_TREND, REVENUE_BY_PROPERTY, CURRENT_OWNER } from "@/data/owner";
import { formatINR } from "@/lib/format";

const latest = REVENUE_TREND[REVENUE_TREND.length - 1];
const prev = REVENUE_TREND[REVENUE_TREND.length - 2];
const totalRevenueYtd = REVENUE_TREND.reduce((s, m) => s + m.revenue, 0);
const adr = latest.adr;
const revpar = Math.round(latest.adr * (latest.occupancy / 100));

const INVOICES = REVENUE_TREND.slice()
  .reverse()
  .map((m, i) => ({
    id: `INV-2026${String(REVENUE_TREND.length - i).padStart(2, "0")}`,
    month: m.month,
    revenue: m.revenue,
    commission: Math.round(m.revenue * 0.12),
    tax: Math.round(m.revenue * 0.18),
    payout: Math.round(m.revenue * 0.88),
    status: i === 0 ? "Processing" : "Paid",
  }));

export default function OwnerRevenuePage() {
  return (
    <OwnerPage
      title="Revenue"
      description="Financial performance across your portfolio"
      actions={<Button variant="outline" size="sm"><Download className="size-3.5" /> Export report</Button>}
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Revenue (YTD)" value={formatINR(totalRevenueYtd, { compact: true })} icon={IndianRupee} tone="primary" />
        <KpiCard label="ADR" value={formatINR(adr)} change={Math.round(((adr - prev.adr) / prev.adr) * 100)} icon={TrendingUp} tone="info" />
        <KpiCard label="RevPAR" value={formatINR(revpar)} icon={BedDouble} tone="accent" />
        <KpiCard label="Est. tax liability" value={formatINR(Math.round(latest.revenue * 0.18), { compact: true })} icon={Receipt} tone="warning" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mt-6">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Revenue trend</CardTitle><CardDescription>Monthly gross revenue</CardDescription></CardHeader>
          <CardContent><RevenueAreaChart data={REVENUE_TREND} formatter={(v) => formatINR(v)} /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Revenue by property</CardTitle><CardDescription>Share of total this month</CardDescription></CardHeader>
          <CardContent><RevenuePieChart data={REVENUE_BY_PROPERTY} /></CardContent>
        </Card>
      </div>

      <div className="mt-5">
        <Card>
          <CardHeader><CardTitle>Occupancy trend</CardTitle><CardDescription>Portfolio-wide occupancy rate</CardDescription></CardHeader>
          <CardContent><OccupancyLineChart data={REVENUE_TREND} /></CardContent>
        </Card>
      </div>

      <div className="mt-5">
        <Card>
          <CardHeader><CardTitle>Payout history</CardTitle><CardDescription>Monthly settlement to {CURRENT_OWNER.payoutAccount}</CardDescription></CardHeader>
          <CardContent className="px-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Period</TableHead>
                  <TableHead>Gross revenue</TableHead>
                  <TableHead>Commission</TableHead>
                  <TableHead>Tax (18% GST)</TableHead>
                  <TableHead>Net payout</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Invoice</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {INVOICES.map((inv) => (
                  <TableRow key={inv.id}>
                    <TableCell className="font-mono text-xs">{inv.id}</TableCell>
                    <TableCell>{inv.month} 2026</TableCell>
                    <TableCell>{formatINR(inv.revenue)}</TableCell>
                    <TableCell className="text-muted-foreground">−{formatINR(inv.commission)}</TableCell>
                    <TableCell className="text-muted-foreground">{formatINR(inv.tax)}</TableCell>
                    <TableCell className="font-semibold">{formatINR(inv.payout)}</TableCell>
                    <TableCell><Badge variant={inv.status === "Paid" ? "success" : "warning"}>{inv.status}</Badge></TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm"><Download className="size-3.5" /> PDF</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </OwnerPage>
  );
}
