import * as React from "react";
import { Link } from "react-router-dom";
import { MapPin, Calendar, Users, ArrowRight, Luggage } from "lucide-react";
import { toast } from "sonner";
import { BOOKINGS } from "@/data/bookings";
import type { Booking } from "@/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/empty-state";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatDateShort, formatINR } from "@/lib/format";

const STATUS_META: Record<Booking["status"], { label: string; variant: "success" | "outline" | "destructive" | "info" }> = {
  upcoming: { label: "Upcoming", variant: "success" },
  ongoing: { label: "Ongoing", variant: "info" },
  completed: { label: "Completed", variant: "outline" },
  cancelled: { label: "Cancelled", variant: "destructive" },
};

export default function TripsPage() {
  const [bookings, setBookings] = React.useState(BOOKINGS);
  const [cancelTarget, setCancelTarget] = React.useState<Booking | null>(null);

  const upcoming = bookings.filter((b) => b.status === "upcoming" || b.status === "ongoing");
  const completed = bookings.filter((b) => b.status === "completed");
  const cancelled = bookings.filter((b) => b.status === "cancelled");

  const confirmCancel = () => {
    if (!cancelTarget) return;
    setBookings((prev) => prev.map((b) => (b.id === cancelTarget.id ? { ...b, status: "cancelled", totalPaid: 0 } : b)));
    toast.success("Booking cancelled. Refund will reflect in 5-7 business days.");
    setCancelTarget(null);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-3xl sm:text-4xl font-semibold">Your trips</h1>
      <p className="text-muted-foreground mt-2">All your bookings, in one place.</p>

      <Tabs defaultValue="upcoming" className="mt-8">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming ({upcoming.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completed.length})</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled ({cancelled.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="mt-6 space-y-4">
          {upcoming.length === 0 ? (
            <EmptyState icon={Luggage} title="No upcoming trips" description="When you book a stay, it'll show up here." action={{ label: "Explore stays", href: "/search" }} />
          ) : (
            upcoming.map((b) => <BookingCard key={b.id} booking={b} onCancel={() => setCancelTarget(b)} />)
          )}
        </TabsContent>
        <TabsContent value="completed" className="mt-6 space-y-4">
          {completed.length === 0 ? (
            <EmptyState icon={Luggage} title="No completed trips yet" />
          ) : (
            completed.map((b) => <BookingCard key={b.id} booking={b} />)
          )}
        </TabsContent>
        <TabsContent value="cancelled" className="mt-6 space-y-4">
          {cancelled.length === 0 ? (
            <EmptyState icon={Luggage} title="No cancelled bookings" />
          ) : (
            cancelled.map((b) => <BookingCard key={b.id} booking={b} />)
          )}
        </TabsContent>
      </Tabs>

      <Dialog open={!!cancelTarget} onOpenChange={(o) => !o && setCancelTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel this booking?</DialogTitle>
            <DialogDescription>
              {cancelTarget?.freeCancellation
                ? "This booking is eligible for a full refund since it's within the free cancellation window."
                : "This booking is non-refundable. Cancelling will forfeit the amount paid."}
            </DialogDescription>
          </DialogHeader>
          {cancelTarget && (
            <div className="rounded-xl bg-secondary/50 p-4 text-sm">
              <div className="font-medium">{cancelTarget.propertyName}</div>
              <div className="text-muted-foreground mt-0.5">
                {formatDateShort(cancelTarget.checkIn)} – {formatDateShort(cancelTarget.checkOut)}
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setCancelTarget(null)}>Keep booking</Button>
            <Button variant="destructive" onClick={confirmCancel}>Yes, cancel booking</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function BookingCard({ booking, onCancel }: { booking: Booking; onCancel?: () => void }) {
  const meta = STATUS_META[booking.status];
  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden sm:flex">
      <img src={booking.propertyImage} alt="" className="sm:w-56 h-40 sm:h-auto object-cover" />
      <div className="p-5 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Badge variant={meta.variant} className="mb-2">{meta.label}</Badge>
            <h3 className="font-display font-semibold text-lg">{booking.propertyName}</h3>
            <div className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
              <MapPin className="size-3.5" /> {booking.city}
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className="text-xs text-muted-foreground">Confirmation</div>
            <div className="text-sm font-mono font-semibold">{booking.confirmationCode}</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-sm">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className="size-3.5" />
            {formatDateShort(booking.checkIn)} – {formatDateShort(booking.checkOut)} · {booking.nights} nights
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Users className="size-3.5" />
            {booking.guests.adults + booking.guests.children} guests · {booking.roomName}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="font-display font-semibold">{booking.totalPaid > 0 ? formatINR(booking.totalPaid) : "Refunded"}</div>
          <div className="flex gap-2">
            {onCancel && booking.status === "upcoming" && (
              <Button size="sm" variant="outline" onClick={onCancel}>Cancel booking</Button>
            )}
            <Button size="sm" variant="ghost" asChild>
              <Link to={`/booking/confirmation?code=${booking.confirmationCode}`}>
                View details <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
