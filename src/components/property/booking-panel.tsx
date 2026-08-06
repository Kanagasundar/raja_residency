import * as React from "react";
import { useNavigate } from "react-router-dom";
import { format, differenceInCalendarDays } from "date-fns";
import { ShieldCheck, Zap, Info } from "lucide-react";
import type { Property, RoomType } from "@/types";
import { formatINR } from "@/lib/format";
import { RatingBadge } from "@/components/common/rating-stars";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { DateRangeCalendar } from "@/components/search/date-range-calendar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function BookingPanel({ property, selectedRoom }: { property: Property; selectedRoom: RoomType | null }) {
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = React.useState<Date | null>(null);
  const [checkOut, setCheckOut] = React.useState<Date | null>(null);
  const [guests, setGuests] = React.useState(2);
  const [dateOpen, setDateOpen] = React.useState(false);

  const room = selectedRoom ?? property.rooms[0];
  const price = room.discountedPrice ?? room.basePrice;
  const nights = checkIn && checkOut ? differenceInCalendarDays(checkOut, checkIn) : 1;
  const subtotal = price * nights;
  const taxes = Math.round(subtotal * 0.12);
  const fees = 249;
  const total = subtotal + taxes + fees;

  const handleReserve = () => {
    const params = new URLSearchParams({
      property: property.slug,
      room: room.id,
      guests: String(guests),
    });
    if (checkIn) params.set("in", checkIn.toISOString().slice(0, 10));
    if (checkOut) params.set("out", checkOut.toISOString().slice(0, 10));
    navigate(`/booking/guest-details?${params.toString()}`);
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-elevated sticky top-24">
      <div className="flex items-baseline justify-between">
        <div>
          {room.discountedPrice && (
            <span className="text-sm text-muted-foreground line-through mr-1.5">{formatINR(room.basePrice)}</span>
          )}
          <span className="font-display text-2xl font-bold">{formatINR(price)}</span>
          <span className="text-sm text-muted-foreground"> / night</span>
        </div>
        <RatingBadge rating={property.rating} variant="compact" />
      </div>
      <div className="text-xs text-muted-foreground mt-1">{room.name}</div>

      <div className="mt-4 rounded-xl border border-border overflow-hidden">
        <Popover open={dateOpen} onOpenChange={setDateOpen}>
          <PopoverTrigger asChild>
            <button className="w-full grid grid-cols-2 divide-x divide-border text-left">
              <div className="p-3">
                <div className="text-[10px] font-semibold text-muted-foreground uppercase">Check-in</div>
                <div className="text-sm font-medium">{checkIn ? format(checkIn, "d MMM yyyy") : "Add date"}</div>
              </div>
              <div className="p-3">
                <div className="text-[10px] font-semibold text-muted-foreground uppercase">Check-out</div>
                <div className="text-sm font-medium">{checkOut ? format(checkOut, "d MMM yyyy") : "Add date"}</div>
              </div>
            </button>
          </PopoverTrigger>
          <PopoverContent align="center" className="w-auto p-4">
            <DateRangeCalendar
              checkIn={checkIn}
              checkOut={checkOut}
              months={2}
              onChange={(r) => {
                setCheckIn(r.checkIn);
                setCheckOut(r.checkOut);
                if (r.checkIn && r.checkOut) setDateOpen(false);
              }}
            />
          </PopoverContent>
        </Popover>
        <Separator />
        <div className="p-3 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-semibold text-muted-foreground uppercase">Guests</div>
            <div className="text-sm font-medium">{guests} guest{guests > 1 ? "s" : ""}</div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon-sm" className="rounded-full" onClick={() => setGuests((g) => Math.max(1, g - 1))} aria-label="Decrease guests">−</Button>
            <span className="w-4 text-center text-sm">{guests}</span>
            <Button variant="outline" size="icon-sm" className="rounded-full" onClick={() => setGuests((g) => Math.min(room.maxGuests, g + 1))} aria-label="Increase guests">+</Button>
          </div>
        </div>
      </div>

      <Button className="w-full mt-4" size="lg" onClick={handleReserve}>
        Reserve now
      </Button>
      <p className="text-xs text-center text-muted-foreground mt-2">You won't be charged yet</p>

      <div className="mt-5 space-y-2 text-sm">
        <div className="flex items-center justify-between text-muted-foreground">
          <span className="flex items-center gap-1">{formatINR(price)} × {nights} night{nights > 1 ? "s" : ""}</span>
          <span>{formatINR(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-muted-foreground">
          <span className="flex items-center gap-1">
            Taxes & fees
            <Tooltip>
              <TooltipTrigger><Info className="size-3" /></TooltipTrigger>
              <TooltipContent>Includes GST and a platform service fee</TooltipContent>
            </Tooltip>
          </span>
          <span>{formatINR(taxes + fees)}</span>
        </div>
        <Separator className="my-2" />
        <div className="flex items-center justify-between font-semibold">
          <span>Total</span>
          <span>{formatINR(total)}</span>
        </div>
      </div>

      <div className="mt-5 space-y-2 pt-4 border-t border-border">
        {property.freeCancellation && (
          <div className="flex items-center gap-2 text-xs text-success">
            <ShieldCheck className="size-3.5" /> Free cancellation available
          </div>
        )}
        {property.instantConfirmation && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Zap className="size-3.5" /> Instant confirmation
          </div>
        )}
      </div>
    </div>
  );
}
