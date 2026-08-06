import * as React from "react";
import { toast } from "sonner";
import { Download, CreditCard, Wallet, Receipt, Landmark, CheckCircle2, Ban } from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { KpiCard } from "@/components/owner/kpi-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TRANSACTIONS, PAYOUTS, REFUND_QUEUE, PLATFORM_REVENUE_TREND } from "@/data/admin-finance";
import { formatINR } from "@/lib/format";

const TXN_STATUS_VARIANT: Record<string, "success" | "warning" | "destructive"> = {
  completed: "success",
  pending: "warning",
  failed: "destructive",
};

export default function AdminPaymentsPage() {
  const [payouts, setPayouts] = React.useState(PAYOUTS);
  const latest = PLATFORM_REVENUE_TREND[PLATFORM_REVENUE_TREND.length - 1];
  const totalCommission = payouts.reduce((s, p) => s + p.commission, 0);
  const pendingRefunds = REFUND_QUEUE.filter((r) => r.status === "pending");

  const releasePayout = (id: string) => {
    setPayouts((prev) => prev.map((p) => (p.id === id ? { ...p, status: "paid", paidOn: "Today" } : p)));
    toast.success("Payout released to owner");
  };

  return (
    <AdminPage
      title="Payments"
      description="Transactions, payouts, commission and tax across the platform"
      actions={<Button variant="outline" size="sm"><Download className="size-3.5" /> Export ledger</Button>}
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Revenue this month" value={formatINR(latest.revenue, { compact: true })} icon={Landmark} tone="primary" />
        <KpiCard label="Commission earned" value={formatINR(totalCommission, { compact: true })} icon={Receipt} tone="accent" />
        <KpiCard label="Est. GST collected" value={formatINR(Math.round(latest.revenue * 0.18), { compact: true })} icon={Receipt} tone="info" />
        <KpiCard label="Pending refunds" value={String(pendingRefunds.length)} icon={Wallet} tone="warning" />
      </div>

      <Tabs defaultValue="transactions">
        <TabsList className="flex-wrap h-auto">
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="payouts">Payouts</TabsTrigger>
          <TabsTrigger value="commission">Commission & tax</TabsTrigger>
          <TabsTrigger value="gateway">Gateway & settlement</TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="mt-6">
          <Card className="py-0">
            <CardContent className="px-0 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Reference</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Party</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {TRANSACTIONS.map((t) => (
                    <TableRow key={t.id}>
                      <TableCell className="font-mono text-xs">{t.reference}</TableCell>
                      <TableCell><Badge variant="outline" className="capitalize">{t.type.replace("-", " ")}</Badge></TableCell>
                      <TableCell className="text-sm">{t.party}</TableCell>
                      <TableCell className="text-sm text-muted-foreground flex items-center gap-1.5"><CreditCard className="size-3.5" /> {t.method}</TableCell>
                      <TableCell className={t.amount < 0 ? "text-destructive" : ""}>{formatINR(t.amount)}</TableCell>
                      <TableCell><Badge variant={TXN_STATUS_VARIANT[t.status]} className="capitalize">{t.status}</Badge></TableCell>
                      <TableCell className="text-muted-foreground text-sm">{t.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payouts" className="mt-6">
          <Card className="py-0">
            <CardContent className="px-0 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Owner</TableHead>
                    <TableHead>Period</TableHead>
                    <TableHead>Gross revenue</TableHead>
                    <TableHead>Commission</TableHead>
                    <TableHead>Net payout</TableHead>
                    <TableHead>Bank account</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payouts.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium">{p.ownerName}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{p.period}</TableCell>
                      <TableCell>{formatINR(p.grossRevenue)}</TableCell>
                      <TableCell className="text-muted-foreground">{formatINR(p.commission)}</TableCell>
                      <TableCell className="font-semibold">{formatINR(p.netPayout)}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{p.bankAccount}</TableCell>
                      <TableCell><Badge variant={p.status === "paid" ? "success" : p.status === "processing" ? "info" : "destructive"} className="capitalize">{p.status.replace("-", " ")}</Badge></TableCell>
                      <TableCell className="text-right">
                        {p.status === "processing" && (
                          <Button size="sm" variant="outline" onClick={() => releasePayout(p.id)}><CheckCircle2 className="size-3.5" /> Release</Button>
                        )}
                        {p.status === "on-hold" && (
                          <Button size="sm" variant="ghost" disabled><Ban className="size-3.5" /> On hold</Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="commission" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Commission & GST summary</CardTitle><CardDescription>Monthly breakdown across the platform</CardDescription></CardHeader>
            <CardContent className="px-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Month</TableHead>
                    <TableHead>Gross revenue</TableHead>
                    <TableHead>Commission earned</TableHead>
                    <TableHead>GST collected (18%)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {PLATFORM_REVENUE_TREND.map((m) => (
                    <TableRow key={m.month}>
                      <TableCell>{m.month} 2026</TableCell>
                      <TableCell>{formatINR(m.revenue)}</TableCell>
                      <TableCell className="text-muted-foreground">{formatINR(Math.round(m.revenue * 0.12))}</TableCell>
                      <TableCell className="text-muted-foreground">{formatINR(Math.round(m.revenue * 0.18))}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="gateway" className="mt-6 grid sm:grid-cols-2 gap-4">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="px-6 py-8 text-center">
              <Landmark className="size-7 text-primary mx-auto mb-3" />
              <div className="font-medium text-sm">Automated settlement</div>
              <p className="text-xs text-muted-foreground mt-1">T+2 automated bank settlement rules — coming soon.</p>
              <Badge variant="soft" className="mt-3">In development</Badge>
            </CardContent>
          </Card>
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="px-6 py-8 text-center">
              <CreditCard className="size-7 text-primary mx-auto mb-3" />
              <div className="font-medium text-sm">Payment gateway configuration</div>
              <p className="text-xs text-muted-foreground mt-1">Manage gateway keys, routing rules and fallback providers — coming soon.</p>
              <Badge variant="soft" className="mt-3">In development</Badge>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </AdminPage>
  );
}
