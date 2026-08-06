import * as React from "react";
import { toast } from "sonner";
import { Search, Plus, Clock, CheckCircle2, Receipt } from "lucide-react";
import { EmployeePage } from "@/components/employee/employee-page";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { EmptyState } from "@/components/common/empty-state";
import { getPropertyBookings } from "@/data/employee";
import { formatDateLong, formatINR } from "@/lib/format";
import type { OwnerBooking } from "@/types";

const today = new Date().toISOString().slice(0, 10);

const SAMPLE_CHARGES = [
  { label: "Minibar — snacks & beverages", amount: 640 },
  { label: "Room service — dinner", amount: 1250 },
  { label: "Laundry service", amount: 380 },
];

export default function EmployeeCheckOutPage() {
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState<OwnerBooking | null>(null);
  const [charges, setCharges] = React.useState<{ label: string; amount: number }[]>([]);
  const [lateCheckout, setLateCheckout] = React.useState(false);

  const bookings = getPropertyBookings();
  const todayDepartures = bookings.filter((b) => b.checkOut === today && ["checked-in", "confirmed"].includes(b.status));
  const filtered = query
    ? bookings.filter((b) => b.guestName.toLowerCase().includes(query.toLowerCase()) || b.confirmationCode.toLowerCase().includes(query.toLowerCase()))
    : todayDepartures;

  const openFlow = (b: OwnerBooking) => {
    setActive(b);
    setCharges([]);
    setLateCheckout(false);
  };

  const addSampleCharge = () => {
    const next = SAMPLE_CHARGES[charges.length % SAMPLE_CHARGES.length];
    setCharges((prev) => [...prev, next]);
  };

  const additionalTotal = charges.reduce((s, c) => s + c.amount, 0) + (lateCheckout ? 1500 : 0);
  const grandTotal = (active?.amount ?? 0) + additionalTotal;

  const completeCheckout = () => {
    toast.success(`${active?.guestName} checked out — invoice settled`);
    setActive(null);
  };

  return (
    <EmployeePage title="Check-out" description="Settle bills and process departures">
      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input placeholder="Search by guest name or confirmation code..." className="pl-10" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Search} title={query ? "No bookings match your search" : "No departures scheduled for today"} />
      ) : (
        <div className="space-y-3">
          {filtered.map((b) => (
            <Card key={b.id} className="py-4">
              <CardContent className="px-4 flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3">
                  <Avatar className="size-10"><AvatarFallback>{b.guestName.split(" ").map((n) => n[0]).join("")}</AvatarFallback></Avatar>
                  <div>
                    <div className="font-medium text-sm">{b.guestName}</div>
                    <div className="text-xs text-muted-foreground">{b.roomName} · {formatDateLong(b.checkOut)}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={b.paymentStatus === "paid" ? "success" : "warning"} className="capitalize">{b.paymentStatus}</Badge>
                  <Button size="sm" onClick={() => openFlow(b)}>Check out</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent>
          {active && (
            <>
              <DialogHeader>
                <DialogTitle>Check out {active.guestName}</DialogTitle>
                <DialogDescription>{active.roomName} · {active.nights} night{active.nights > 1 ? "s" : ""}</DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div>
                  <div className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1.5"><Receipt className="size-3.5" /> Invoice preview</div>
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">Room charges ({active.nights} nights)</span><span>{formatINR(active.amount)}</span></div>
                    {charges.map((c, i) => (
                      <div key={i} className="flex justify-between"><span className="text-muted-foreground">{c.label}</span><span>{formatINR(c.amount)}</span></div>
                    ))}
                    {lateCheckout && <div className="flex justify-between"><span className="text-muted-foreground">Late checkout fee</span><span>{formatINR(1500)}</span></div>}
                    <Separator className="my-1.5" />
                    <div className="flex justify-between font-semibold text-base"><span>Total due</span><span>{formatINR(grandTotal)}</span></div>
                  </div>
                  <Button variant="outline" size="sm" className="mt-3" onClick={addSampleCharge}>
                    <Plus className="size-3.5" /> Add charge
                  </Button>
                </div>

                <Separator />

                <label className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm"><Clock className="size-4 text-muted-foreground" /> Late checkout (till 3 PM)</span>
                  <Switch checked={lateCheckout} onCheckedChange={setLateCheckout} />
                </label>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Payment status</span>
                  <Badge variant={active.paymentStatus === "paid" ? "success" : "warning"} className="capitalize">{active.paymentStatus}</Badge>
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setActive(null)}>Cancel</Button>
                <Button onClick={completeCheckout}><CheckCircle2 className="size-3.5" /> Complete check-out</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </EmployeePage>
  );
}
