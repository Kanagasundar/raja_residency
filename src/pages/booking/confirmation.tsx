import * as React from "react";
import { Link, useLocation, useSearchParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Calendar, MapPin, Users, Download, CalendarPlus, MessageCircle, Home } from "lucide-react";
import { format } from "date-fns";
import { useBookingParams } from "@/lib/use-booking-params";
import { BOOKINGS } from "@/data/bookings";
import { BookingStepper } from "@/components/booking/stepper";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatDateLong, formatINR } from "@/lib/format";
import type { PricingBreakdown } from "@/components/booking/order-summary";

export default function ConfirmationPage() {
  const [params] = useSearchParams();
  const location = useLocation();
  const code = params.get("code");
  const fresh = useBookingParams();
  const state = location.state as { guest?: { name: string; email: string; phone: string }; pricing?: PricingBreakdown; freshBooking?: boolean } | null;

  if (fresh.isValid && state?.freshBooking && fresh.property && fresh.room && fresh.checkIn && fresh.checkOut && state.guest && state.pricing) {
    return (
      <ConfirmationView
        propertyName={fresh.property.name}
        propertyImage={fresh.property.images[0]}
        city={fresh.property.city}
        address={fresh.property.address}
        roomName={fresh.room.name}
        checkIn={fresh.checkIn}
        checkOut={fresh.checkOut}
        guests={fresh.guests}
        guestName={state.guest.name}
        guestEmail={state.guest.email}
        total={state.pricing.total}
        code={code ?? "RR-000000"}
      />
    );
  }

  const historical = code ? BOOKINGS.find((b) => b.confirmationCode === code) : null;
  if (historical) {
    return (
      <ConfirmationView
        propertyName={historical.propertyName}
        propertyImage={historical.propertyImage}
        city={historical.city}
        address={historical.city}
        roomName={historical.roomName}
        checkIn={new Date(historical.checkIn)}
        checkOut={new Date(historical.checkOut)}
        guests={historical.guests.adults + historical.guests.children}
        guestName={historical.guestName}
        guestEmail="ananya.sharma@gmail.com"
        total={historical.totalPaid}
        code={historical.confirmationCode}
        readOnly
      />
    );
  }

  return <Navigate to="/404" replace />;
}

function ConfirmationView({
  propertyName,
  propertyImage,
  city,
  address,
  roomName,
  checkIn,
  checkOut,
  guests,
  guestName,
  guestEmail,
  total,
  code,
  readOnly,
}: {
  propertyName: string;
  propertyImage: string;
  city: string;
  address: string;
  roomName: string;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  guestName: string;
  guestEmail: string;
  total: number;
  code: string;
  readOnly?: boolean;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10">
      {!readOnly && <div className="mb-10"><BookingStepper current="confirmation" /></div>}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="text-center"
      >
        <div className="flex items-center justify-center size-16 rounded-full bg-success/10 text-success mx-auto mb-5">
          <CheckCircle2 className="size-8" />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold">Booking confirmed!</h1>
        <p className="text-muted-foreground mt-2">
          A confirmation email has been sent to <span className="font-medium text-foreground">{guestEmail}</span>
        </p>
        <div className="inline-flex items-center gap-2 mt-4 rounded-full bg-secondary px-4 py-2 text-sm font-mono font-semibold">
          {code}
        </div>
      </motion.div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden mt-10">
        <div className="flex gap-4 p-5">
          <img src={propertyImage} alt="" className="size-20 rounded-xl object-cover shrink-0" />
          <div>
            <div className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="size-3" /> {address}</div>
            <h3 className="font-display font-semibold text-lg">{propertyName}</h3>
            <div className="text-sm text-muted-foreground mt-0.5">{roomName}</div>
          </div>
        </div>
        <Separator />
        <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border">
          <div className="p-5">
            <div className="text-xs text-muted-foreground flex items-center gap-1 mb-1"><Calendar className="size-3.5" /> Check-in</div>
            <div className="font-medium">{formatDateLong(checkIn)}</div>
          </div>
          <div className="p-5">
            <div className="text-xs text-muted-foreground flex items-center gap-1 mb-1"><Calendar className="size-3.5" /> Check-out</div>
            <div className="font-medium">{formatDateLong(checkOut)}</div>
          </div>
          <div className="p-5">
            <div className="text-xs text-muted-foreground flex items-center gap-1 mb-1"><Users className="size-3.5" /> Guests</div>
            <div className="font-medium">{guests} guest{guests > 1 ? "s" : ""}</div>
          </div>
        </div>
        <Separator />
        <div className="p-5 flex items-center justify-between">
          <div>
            <div className="text-xs text-muted-foreground">Booked for</div>
            <div className="font-medium">{guestName}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-muted-foreground">Total paid</div>
            <div className="font-display font-bold text-lg">{formatINR(total)}</div>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-3 mt-6">
        <Button variant="outline" onClick={() => window.print()}>
          <Download className="size-4" /> Download receipt
        </Button>
        <Button variant="outline">
          <CalendarPlus className="size-4" /> Add to calendar
        </Button>
        <Button variant="outline" asChild>
          <Link to="/support"><MessageCircle className="size-4" /> Contact host</Link>
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mt-8 justify-center">
        <Button variant="ghost" asChild><Link to="/trips">View all trips</Link></Button>
        <Button asChild><Link to="/"><Home className="size-4" /> Back to home</Link></Button>
      </div>

      <p className="text-xs text-center text-muted-foreground mt-8">
        Check-in from {format(checkIn, "d MMM")} · {city}. Please carry a valid government ID at check-in.
      </p>
    </div>
  );
}
