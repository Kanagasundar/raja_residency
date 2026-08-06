import * as React from "react";
import { toast } from "sonner";
import { Search, Mail, Phone, MapPin, Calendar, Users, CreditCard, Check, X, RefreshCcw, ClipboardList } from "lucide-react";
import { OwnerPage } from "@/components/owner/owner-page";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { EmptyState } from "@/components/common/empty-state";
import { OWNER_BOOKINGS } from "@/data/owner-bookings";
import { formatDateLong, formatINR } from "@/lib/format";
import type { OwnerBooking, OwnerBookingStatus } from "@/types";

const STATUS_META: Record<OwnerBookingStatus, { label: string; variant: "success" | "outline" | "warning" | "destructive" | "info" | "secondary" }> = {
  pending: { label: "Pending", variant: "warning" },
  confirmed: { label: "Confirmed", variant: "info" },
  "checked-in": { label: "Checked in", variant: "success" },
  "checked-out": { label: "Checked out", variant: "secondary" },
  completed: { label: "Completed", variant: "outline" },
  cancelled: { label: "Cancelled", variant: "destructive" },
  "refund-requested": { label: "Refund requested", variant: "destructive" },
};

const FILTERS: { key: string; label: string }[] = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "confirmed", label: "Upcoming" },
  { key: "checked-in", label: "In-house" },
  { key: "completed", label: "Completed" },
  { key: "cancelled", label: "Cancelled" },
  { key: "refund-requested", label: "Refunds" },
];

export default function OwnerBookingsPage() {
  const [query, setQuery] = React.useState("");
  const [filter, setFilter] = React.useState("all");
  const [selected, setSelected] = React.useState<OwnerBooking | null>(null);
  const [bookings, setBookings] = React.useState(OWNER_BOOKINGS);

  const filtered = bookings.filter((b) => {
    const matchesFilter = filter === "all" || b.status === filter;
    const matchesQuery =
      b.guestName.toLowerCase().includes(query.toLowerCase()) ||
      b.propertyName.toLowerCase().includes(query.toLowerCase()) ||
      b.confirmationCode.toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesQuery;
  });

  const updateStatus = (id: string, status: OwnerBookingStatus) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    setSelected((prev) => (prev && prev.id === id ? { ...prev, status } : prev));
    toast.success(`Booking marked as ${STATUS_META[status].label.toLowerCase()}`);
  };

  return (
    <OwnerPage title="Bookings" description="All reservations across your properties">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList className="flex-wrap h-auto">
            {FILTERS.map((f) => <TabsTrigger key={f.key} value={f.key}>{f.label}</TabsTrigger>)}
          </TabsList>
        </Tabs>
        <div className="relative max-w-xs w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input placeholder="Search guest, property, code..." className="pl-10" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={ClipboardList} title="No bookings match" description="Try a different filter or search term." />
      ) : (
        <Card className="py-0">
          <CardContent className="px-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Guest</TableHead>
                  <TableHead>Property</TableHead>
                  <TableHead>Dates</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Code</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((b) => (
                  <TableRow key={b.id} className="cursor-pointer" onClick={() => setSelected(b)}>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <Avatar className="size-8"><AvatarFallback>{b.guestName.split(" ").map((n) => n[0]).join("")}</AvatarFallback></Avatar>
                        <span className="font-medium">{b.guestName}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{b.propertyName}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{formatDateLong(b.checkIn).split(",")[1]} – {formatDateLong(b.checkOut).split(",")[1]}</TableCell>
                    <TableCell className="font-medium">{formatINR(b.amount)}</TableCell>
                    <TableCell><Badge variant={STATUS_META[b.status].variant}>{STATUS_META[b.status].label}</Badge></TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{b.confirmationCode}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent side="right" className="sm:max-w-md">
          {selected && (
            <>
              <SheetHeader>
                <SheetTitle>Booking {selected.confirmationCode}</SheetTitle>
              </SheetHeader>
              <div className="px-5 space-y-5 overflow-y-auto flex-1">
                <div className="flex items-center gap-3">
                  <Avatar className="size-11"><AvatarFallback>{selected.guestName.split(" ").map((n) => n[0]).join("")}</AvatarFallback></Avatar>
                  <div>
                    <div className="font-medium">{selected.guestName}</div>
                    <Badge variant={STATUS_META[selected.status].variant} className="mt-1">{STATUS_META[selected.status].label}</Badge>
                  </div>
                </div>

                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground"><Mail className="size-3.5" /> {selected.guestEmail}</div>
                  <div className="flex items-center gap-2 text-muted-foreground"><Phone className="size-3.5" /> {selected.guestPhone}</div>
                  <div className="flex items-center gap-2 text-muted-foreground"><MapPin className="size-3.5" /> {selected.propertyName} · {selected.roomName}</div>
                </div>

                <Separator />

                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground flex items-center gap-1.5"><Calendar className="size-3.5" /> Check-in</span><span className="font-medium">{formatDateLong(selected.checkIn)}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground flex items-center gap-1.5"><Calendar className="size-3.5" /> Check-out</span><span className="font-medium">{formatDateLong(selected.checkOut)}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground flex items-center gap-1.5"><Users className="size-3.5" /> Guests</span><span className="font-medium">{selected.guests}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Nights</span><span className="font-medium">{selected.nights}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Source</span><span className="font-medium capitalize">{selected.source}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Booked on</span><span className="font-medium">{formatDateLong(selected.bookedOn)}</span></div>
                </div>

                {selected.specialRequests && (
                  <div className="rounded-xl bg-secondary/50 p-3 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Special request: </span>{selected.specialRequests}
                  </div>
                )}

                <Separator />

                <div>
                  <div className="text-sm font-semibold mb-2 flex items-center gap-1.5"><CreditCard className="size-3.5" /> Invoice</div>
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-muted-foreground"><span>Booking amount</span><span>{formatINR(selected.amount)}</span></div>
                    <div className="flex justify-between text-muted-foreground"><span>Platform commission (12%)</span><span>−{formatINR(selected.commission)}</span></div>
                    <Separator className="my-1.5" />
                    <div className="flex justify-between font-semibold"><span>Your payout</span><span>{formatINR(selected.payout)}</span></div>
                  </div>
                  <Badge variant={selected.paymentStatus === "paid" ? "success" : selected.paymentStatus === "refunded" ? "destructive" : "warning"} className="mt-2 capitalize">
                    {selected.paymentStatus}
                  </Badge>
                </div>
              </div>

              <div className="p-5 border-t border-border flex gap-2 flex-wrap">
                {selected.status === "pending" && (
                  <>
                    <Button size="sm" onClick={() => updateStatus(selected.id, "confirmed")}><Check className="size-3.5" /> Confirm</Button>
                    <Button size="sm" variant="outline" onClick={() => updateStatus(selected.id, "cancelled")}><X className="size-3.5" /> Decline</Button>
                  </>
                )}
                {selected.status === "refund-requested" && (
                  <>
                    <Button size="sm" variant="destructive" onClick={() => updateStatus(selected.id, "cancelled")}><RefreshCcw className="size-3.5" /> Approve refund</Button>
                    <Button size="sm" variant="outline" onClick={() => updateStatus(selected.id, "confirmed")}>Decline refund</Button>
                  </>
                )}
                {(selected.status === "confirmed" || selected.status === "checked-in") && (
                  <Button size="sm" variant="outline" onClick={() => updateStatus(selected.id, "cancelled")}>Cancel booking</Button>
                )}
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </OwnerPage>
  );
}
