import * as React from "react";
import { toast } from "sonner";
import { Search, RefreshCcw, XCircle, CheckCircle2, Ban } from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { EmptyState } from "@/components/common/empty-state";
import { OWNER_BOOKINGS } from "@/data/owner-bookings";
import { REFUND_QUEUE } from "@/data/admin-finance";
import { formatDateLong, formatINR } from "@/lib/format";
import type { OwnerBookingStatus } from "@/types";

const STATUS_VARIANT: Record<OwnerBookingStatus, "warning" | "info" | "success" | "secondary" | "outline" | "destructive"> = {
  pending: "warning",
  confirmed: "info",
  "checked-in": "success",
  "checked-out": "secondary",
  completed: "outline",
  cancelled: "destructive",
  "refund-requested": "destructive",
};

export default function AdminBookingsPage() {
  const [query, setQuery] = React.useState("");
  const [refunds, setRefunds] = React.useState(REFUND_QUEUE);

  const filtered = OWNER_BOOKINGS.filter(
    (b) => b.guestName.toLowerCase().includes(query.toLowerCase()) || b.propertyName.toLowerCase().includes(query.toLowerCase()) || b.confirmationCode.toLowerCase().includes(query.toLowerCase())
  );

  const cancellations = OWNER_BOOKINGS.filter((b) => b.status === "cancelled" || b.status === "refund-requested");

  const resolveRefund = (id: string, approve: boolean) => {
    setRefunds((prev) => prev.map((r) => (r.id === id ? { ...r, status: approve ? "approved" : "declined" } : r)));
    toast.success(approve ? "Refund approved" : "Refund declined");
  };

  return (
    <AdminPage title="Bookings" description="Platform-wide reservation activity">
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All bookings</TabsTrigger>
          <TabsTrigger value="refunds">Refund requests ({refunds.filter((r) => r.status === "pending").length})</TabsTrigger>
          <TabsTrigger value="cancellations">Cancellations ({cancellations.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="relative max-w-sm mb-5">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input placeholder="Search guest, property, code..." className="pl-10" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <Card className="py-0">
            <CardContent className="px-0 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Guest</TableHead>
                    <TableHead>Property</TableHead>
                    <TableHead>Dates</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Payment</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Code</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((b) => (
                    <TableRow key={b.id}>
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          <Avatar className="size-8"><AvatarFallback>{b.guestName.split(" ").map((n) => n[0]).join("")}</AvatarFallback></Avatar>
                          <span className="font-medium">{b.guestName}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{b.propertyName}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{formatDateLong(b.checkIn).split(",")[1]} – {formatDateLong(b.checkOut).split(",")[1]}</TableCell>
                      <TableCell className="font-medium">{formatINR(b.amount)}</TableCell>
                      <TableCell><Badge variant={b.paymentStatus === "paid" ? "success" : "warning"} className="capitalize">{b.paymentStatus}</Badge></TableCell>
                      <TableCell><Badge variant={STATUS_VARIANT[b.status]} className="capitalize">{b.status.replace("-", " ")}</Badge></TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground">{b.confirmationCode}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="refunds" className="mt-6 space-y-3">
          {refunds.length === 0 ? (
            <EmptyState icon={RefreshCcw} title="No refund requests" />
          ) : (
            refunds.map((r) => (
              <Card key={r.id} className="py-4">
                <CardContent className="px-4 flex items-center justify-between gap-3 flex-wrap">
                  <div>
                    <div className="font-medium text-sm">{r.guestName} <span className="text-muted-foreground font-normal">· {r.property}</span></div>
                    <div className="text-sm text-muted-foreground mt-0.5">{r.reason}</div>
                    <div className="text-xs text-muted-foreground mt-1">Requested {r.requestedOn} · {formatINR(r.amount)}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {r.status === "pending" ? (
                      <>
                        <Button size="sm" variant="outline" onClick={() => resolveRefund(r.id, false)}><Ban className="size-3.5" /> Decline</Button>
                        <Button size="sm" onClick={() => resolveRefund(r.id, true)}><CheckCircle2 className="size-3.5" /> Approve</Button>
                      </>
                    ) : (
                      <Badge variant={r.status === "approved" ? "success" : "destructive"} className="capitalize">{r.status}</Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="cancellations" className="mt-6">
          {cancellations.length === 0 ? (
            <EmptyState icon={XCircle} title="No cancellations" />
          ) : (
            <Card className="py-0">
              <CardContent className="px-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Guest</TableHead>
                      <TableHead>Property</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cancellations.map((b) => (
                      <TableRow key={b.id}>
                        <TableCell className="font-medium">{b.guestName}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{b.propertyName}</TableCell>
                        <TableCell>{formatINR(b.amount)}</TableCell>
                        <TableCell><Badge variant={STATUS_VARIANT[b.status]} className="capitalize">{b.status.replace("-", " ")}</Badge></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </AdminPage>
  );
}
