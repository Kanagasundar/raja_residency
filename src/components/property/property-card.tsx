import * as React from "react";
import { Link } from "react-router-dom";
import { Heart, MapPin, Zap, Scale } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatINR } from "@/lib/format";
import type { Property } from "@/types";
import { Badge } from "@/components/ui/badge";
import { RatingBadge } from "@/components/common/rating-stars";
import { useWishlist } from "@/lib/wishlist";
import { useCompare } from "@/lib/compare";

const TYPE_LABEL: Record<Property["type"], string> = {
  hotel: "Hotel",
  resort: "Resort",
  villa: "Villa",
  homestay: "Homestay",
  hostel: "Hostel",
  apartment: "Apartment",
  "guest-house": "Guest House",
  "farm-stay": "Farm Stay",
  heritage: "Heritage",
};

export function PropertyCard({
  property,
  className,
  orientation = "vertical",
  showCompare = false,
}: {
  property: Property;
  className?: string;
  orientation?: "vertical" | "horizontal";
  showCompare?: boolean;
}) {
  const { isSaved, toggle } = useWishlist();
  const { isComparing, toggle: toggleCompare } = useCompare();
  const saved = isSaved(property.id);
  const comparing = isComparing(property.id);
  const [imgIndex, setImgIndex] = React.useState(0);
  const images = property.images.slice(0, 5);

  return (
    <Link
      to={`/property/${property.slug}`}
      className={cn(
        "group block rounded-2xl overflow-hidden bg-card border border-border/70 shadow-soft hover:shadow-elevated transition-shadow duration-300",
        orientation === "horizontal" && "sm:flex sm:items-stretch",
        className
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden",
          orientation === "horizontal" ? "sm:w-72 shrink-0 aspect-4/3 sm:aspect-auto" : "aspect-4/3"
        )}
        onMouseLeave={() => setImgIndex(0)}
      >
        <img
          src={images[imgIndex]}
          alt={property.name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3">
          <div className="flex gap-1.5">
            {property.discountPercent && (
              <Badge variant="accent" className="shadow-sm">
                {property.discountPercent}% off
              </Badge>
            )}
            {property.newlyAdded && (
              <Badge variant="secondary" className="bg-white/90 text-foreground shadow-sm">
                New
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            {showCompare && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  toggleCompare(property.id, property.name);
                }}
                aria-label="Add to compare"
                title="Add to compare"
                className={cn(
                  "flex items-center justify-center size-8 rounded-full backdrop-blur-sm shadow-sm hover:scale-110 transition-transform",
                  comparing ? "bg-primary text-primary-foreground" : "bg-white/90 text-foreground"
                )}
              >
                <Scale className="size-4" />
              </button>
            )}
            <button
              onClick={(e) => {
                e.preventDefault();
                toggle(property.id, property.name);
              }}
              aria-label="Save to wishlist"
              className="flex items-center justify-center size-8 rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:scale-110 transition-transform"
            >
              <Heart className={cn("size-4", saved ? "fill-destructive text-destructive" : "text-foreground")} />
            </button>
          </div>
        </div>
        {images.length > 1 && (
          <div className="absolute bottom-2.5 inset-x-0 flex items-center justify-center gap-1">
            {images.map((_, i) => (
              <button
                key={i}
                onMouseEnter={() => setImgIndex(i)}
                aria-label={`View image ${i + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === imgIndex ? "w-4 bg-white" : "w-1.5 bg-white/60"
                )}
              />
            ))}
          </div>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="text-xs text-muted-foreground font-medium">{TYPE_LABEL[property.type]} · {property.area}, {property.city}</div>
            <h3 className="font-display font-semibold text-base leading-snug truncate">{property.name}</h3>
          </div>
          <RatingBadge rating={property.rating} variant="compact" />
        </div>

        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="size-3" />
          {property.distanceFromCenter} km from centre
        </div>

        <div className="flex flex-wrap gap-1.5 mt-0.5">
          {property.freeCancellation && (
            <span className="text-[11px] text-success font-medium">Free cancellation</span>
          )}
          {property.instantConfirmation && (
            <span className="text-[11px] text-muted-foreground flex items-center gap-0.5">
              <Zap className="size-3" /> Instant confirmation
            </span>
          )}
        </div>

        <div className="mt-auto pt-2 flex items-end justify-between">
          <div>
            {property.discountedPrice && (
              <span className="text-xs text-muted-foreground line-through mr-1.5">
                {formatINR(property.basePrice)}
              </span>
            )}
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold font-display">
                {formatINR(property.discountedPrice ?? property.basePrice)}
              </span>
              <span className="text-xs text-muted-foreground">/ night</span>
            </div>
            <div className="text-[11px] text-muted-foreground">+ taxes & fees</div>
          </div>
        </div>
      </div>
    </Link>
  );
}
