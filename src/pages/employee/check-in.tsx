import * as React from "react";
import { toast } from "sonner";
import { Search, CheckCircle2, IdCard, DoorOpen, PartyPopper, ArrowRight } from "lucide-react";
import { EmployeePage } from "@/components/employee/employee-page";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EmptyState } from "@/components/common/empty-state";
import { getPropertyBookings, ROOMS } from "@/data/employee";
import { formatDateLong } from "@/lib/format";
import type { OwnerBooking } from "@/types";

const today = new Date().toISOString().slice(0, 10);

export default function EmployeeCheckInPage() {
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState<OwnerBooking | null>(null);
  const [step, setStep] = React.useState(0);
  const [idVerified, setIdVerified] = React.useState(false);
  const [roomId, setRoomId] = React.useState<string>("");

  const bookings = getPropertyBookings();
  const todayArrivals = bookings.filter((b) => b.checkIn === today && ["confirmed", "pending"].includes(b.status));
  const upcoming = bookings.filter((b) => b.checkIn > today && ["confirmed", "pending"].includes(b.status));

  const searched = query
    ? bookings.filter((b) => b.guestName.toLowerCase().includes(query.toLowerCase()) || b.confirmationCode.toLowerCase().includes(query.toLowerCase()))
    : [];

  const availableRooms = ROOMS.filter((r) => r.status === "vacant");

  const openFlow = (b: OwnerBooking) => {
    setActive(b);
    setStep(0);
    setIdVerified(false);
    setRoomId("");
  };

  const finishCheckIn = () => {
    toast.success(`${active?.guestName} checked in successfully`);
    setActive(null);
  };

  return (
    <EmployeePage title="Check-in" description="Verify guests and assign rooms on arrival">
      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input placeholder="Search booking by guest name or confirmation code..." className="pl-10" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      {query ? (
        <BookingList bookings={searched} onSelect={openFlow} emptyLabel="No bookings match your search" />
      ) : (
        <Tabs defaultValue="today">
          <TabsList>
            <TabsTrigger value="today">Today's arrivals ({todayArrivals.length})</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming ({upcoming.length})</TabsTrigger>
          </TabsList>
          <TabsContent value="today" className="mt-6">
            <BookingList bookings={todayArrivals} onSelect={openFlow} emptyLabel="No arrivals scheduled for today" />
          </TabsContent>
          <TabsContent value="upcoming" className="mt-6">
            <BookingList bookings={upcoming} onSelect={openFlow} emptyLabel="No upcoming arrivals" />
          </TabsContent>
        </Tabs>
      )}

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent>
          {active && (
            <>
              <DialogHeader>
                <DialogTitle>Check in {active.guestName}</DialogTitle>
                <DialogDescription>{active.roomName} · {active.nights} night{active.nights > 1 ? "s" : ""} · {formatDateLong(active.checkIn)}</DialogDescription>
              </DialogHeader>

              <div className="flex items-center justify-center gap-2 py-2">
                {["Verify", "Assign room", "Confirm"].map((label, i) => (
                  <React.Fragment key={label}>
                    <div className={`flex items-center gap-1.5 text-xs font-medium ${step >= i ? "text-primary" : "text-muted-foreground"}`}>
                      <span className={`flex items-center justify-center size-5 rounded-full ${step >= i ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>{i + 1}</span>
                      {label}
                    </div>
                    {i < 2 && <div className={`w-6 h-px ${step > i ? "bg-primary" : "bg-border"}`} />}
                  </React.Fragment>
                ))}
              </div>

              {step === 0 && (
                <div className="space-y-4">
                  <div className="rounded-xl bg-secondary/50 p-4 flex items-center gap-3">
                    <IdCard className="size-5 text-muted-foreground shrink-0" />
                    <div className="text-sm">
                      <div className="font-medium">{active.guestName}</div>
                      <div className="text-muted-foreground text-xs">{active.guestEmail} · {active.guestPhone}</div>
                    </div>
                  </div>
                  <label className="flex items-center gap-2.5 text-sm">
                    <Checkbox checked={idVerified} onCheckedChange={(v) => setIdVerified(Boolean(v))} />
                    Government ID verified and matches booking details
                  </label>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground"><DoorOpen className="size-4" /> {availableRooms.length} rooms currently vacant</div>
                  <Select value={roomId} onValueChange={setRoomId}>
                    <SelectTrigger className="w-full"><SelectValue placeholder="Select a room to assign" /></SelectTrigger>
                    <SelectContent>
                      {availableRooms.map((r) => (
                        <SelectItem key={r.id} value={r.id}>Room {r.number} — {r.roomTypeName} (Floor {r.floor})</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">Room upgrade and digital key issuance will be available in a future release.</p>
                </div>
              )}

              {step === 2 && (
                <div className="text-center py-4">
                  <PartyPopper className="size-10 text-primary mx-auto mb-3" />
                  <div className="font-medium">Ready to check in {active.guestName}</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    Room {ROOMS.find((r) => r.id === roomId)?.number ?? "—"} · ID verified
                  </div>
                </div>
              )}

              <DialogFooter>
                {step > 0 && <Button variant="outline" onClick={() => setStep((s) => s - 1)}>Back</Button>}
                {step < 2 && (
                  <Button disabled={step === 0 && !idVerified || step === 1 && !roomId} onClick={() => setStep((s) => s + 1)}>
                    Continue <ArrowRight className="size-3.5" />
                  </Button>
                )}
                {step === 2 && <Button onClick={finishCheckIn}><CheckCircle2 className="size-3.5" /> Complete check-in</Button>}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </EmployeePage>
  );
}

function BookingList({ bookings, onSelect, emptyLabel }: { bookings: OwnerBooking[]; onSelect: (b: OwnerBooking) => void; emptyLabel: string }) {
  if (bookings.length === 0) {
    return <EmptyState icon={Search} title={emptyLabel} />;
  }
  return (
    <div className="space-y-3">
      {bookings.map((b) => (
        <Card key={b.id} className="py-4">
          <CardContent className="px-4 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3">
              <Avatar className="size-10"><AvatarFallback>{b.guestName.split(" ").map((n) => n[0]).join("")}</AvatarFallback></Avatar>
              <div>
                <div className="font-medium text-sm">{b.guestName}</div>
                <div className="text-xs text-muted-foreground">{b.roomName} · {formatDateLong(b.checkIn)} · {b.guests} guest{b.guests > 1 ? "s" : ""}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="font-mono text-[11px]">{b.confirmationCode}</Badge>
              <Button size="sm" onClick={() => onSelect(b)}>Check in</Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
