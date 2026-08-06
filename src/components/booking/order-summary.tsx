import { format } from "date-fns";
import { ShieldCheck, MapPin } from "lucide-react";
import type { Property, RoomType } from "@/types";
import { formatINR } from "@/lib/format";
import { Separator } from "@/components/ui/separator";
import { RatingStars } from "@/components/common/rating-stars";

export interface PricingBreakdown {
  nights: number;
  roomPrice: number;
  subtotal: number;
  taxes: number;
  fees: number;
  discount: number;
  total: number;
}

export function OrderSummary({
  property,
  room,
  checkIn,
  checkOut,
  guests,
  pricing,
}: {
  property: Property;
  room: RoomType;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  pricing: PricingBreakdown;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 sticky top-24">
      <div className="flex gap-3">
        <img src={property.images[0]} alt="" className="size-20 rounded-xl object-cover shrink-0" />
        <div className="min-w-0">
          <div className="text-xs text-muted-foreground flex items-center gap-1">
            <MapPin className="size-3" /> {property.area}, {property.city}
          </div>
          <h3 className="font-display font-semibold leading-snug mt-0.5 truncate">{property.name}</h3>
          <div className="flex items-center gap-1.5 mt-1">
            <RatingStars rating={property.rating} size={12} />
            <span className="text-xs text-muted-foreground">{property.rating}</span>
          </div>
        </div>
      </div>

      <Separator className="my-4" />

      <div className="space-y-2.5 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Room</span>
          <span className="font-medium text-right">{room.name}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Check-in</span>
          <span className="font-medium">{format(checkIn, "EEE, d MMM yyyy")}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Check-out</span>
          <span className="font-medium">{format(checkOut, "EEE, d MMM yyyy")}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Guests</span>
          <span className="font-medium">{guests} guest{guests > 1 ? "s" : ""}</span>
        </div>
      </div>

      <Separator className="my-4" />

      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>{formatINR(pricing.roomPrice)} × {pricing.nights} night{pricing.nights > 1 ? "s" : ""}</span>
          <span>{formatINR(pricing.subtotal)}</span>
        </div>
        {pricing.discount > 0 && (
          <div className="flex justify-between text-success">
            <span>Discount applied</span>
            <span>−{formatINR(pricing.discount)}</span>
          </div>
        )}
        <div className="flex justify-between text-muted-foreground">
          <span>Taxes & fees</span>
          <span>{formatINR(pricing.taxes + pricing.fees)}</span>
        </div>
        <Separator className="my-2" />
        <div className="flex justify-between font-semibold text-base">
          <span>Total</span>
          <span>{formatINR(pricing.total)}</span>
        </div>
      </div>

      {property.freeCancellation && (
        <div className="mt-4 flex items-start gap-2 text-xs text-success bg-success/10 rounded-lg p-3">
          <ShieldCheck className="size-3.5 shrink-0 mt-0.5" />
          Free cancellation until 48 hours before check-in
        </div>
      )}
    </div>
  );
}

export function computePricing(room: RoomType, nights: number): PricingBreakdown {
  const roomPrice = room.discountedPrice ?? room.basePrice;
  const originalSubtotal = room.basePrice * nights;
  const subtotal = roomPrice * nights;
  const discount = originalSubtotal - subtotal;
  const taxes = Math.round(subtotal * 0.12);
  const fees = 249;
  return { nights, roomPrice, subtotal, taxes, fees, discount, total: subtotal + taxes + fees };
}
