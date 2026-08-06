import * as React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Scale, X, Check, Minus, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "@/components/common/rating-stars";
import { EmptyState } from "@/components/common/empty-state";
import { AMENITY_META } from "@/data/amenities";
import { PROPERTIES } from "@/data/properties";
import { useCompare } from "@/lib/compare";
import { formatINR } from "@/lib/format";
import type { AmenityKey } from "@/types";

export default function ComparePage() {
  const [params] = useSearchParams();
  const { remove } = useCompare();
  const idsParam = params.get("ids");
  const ids = idsParam ? idsParam.split(",") : [];
  const properties = ids.map((id) => PROPERTIES.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (properties.length < 2) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-20">
        <EmptyState
          icon={Scale}
          title="Pick at least 2 properties to compare"
          description="Browse stays and tap the compare icon on any property card to add it here."
          action={{ label: "Explore stays", href: "/search" }}
        />
      </div>
    );
  }

  const allAmenities = Array.from(new Set(properties.flatMap((p) => p.amenities))) as AmenityKey[];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <Badge variant="soft" className="mb-3"><Scale className="size-3" /> Comparing {properties.length} properties</Badge>
      <h1 className="font-display text-3xl font-semibold">Compare stays</h1>
      <p className="text-muted-foreground mt-2">Side-by-side view of price, ratings, amenities and policies.</p>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full border-separate border-spacing-0 min-w-[720px]">
          <thead>
            <tr>
              <th className="w-40" />
              {properties.map((p) => (
                <th key={p.id} className="text-left align-top p-3 min-w-[220px]">
                  <div className="relative rounded-2xl overflow-hidden border border-border bg-card">
                    <button
                      onClick={() => remove(p.id)}
                      className="absolute top-2 right-2 z-10 flex items-center justify-center size-7 rounded-full bg-white/90 shadow-sm hover:scale-110 transition-transform"
                      aria-label={`Remove ${p.name}`}
                    >
                      <X className="size-3.5" />
                    </button>
                    <img src={p.images[0]} alt={p.name} className="w-full aspect-4/3 object-cover" />
                    <div className="p-3">
                      <div className="font-display font-semibold text-sm leading-snug">{p.name}</div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1"><MapPin className="size-3" /> {p.city}</div>
                      <Button size="sm" className="w-full mt-3" asChild>
                        <Link to={`/property/${p.slug}`}>View property</Link>
                      </Button>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <CompareRow label="Price / night">
              {properties.map((p) => (
                <td key={p.id} className="p-3 align-top">
                  <span className="font-display font-bold text-lg">{formatINR(p.discountedPrice ?? p.basePrice)}</span>
                  {p.discountedPrice && <span className="text-xs text-muted-foreground line-through ml-1.5">{formatINR(p.basePrice)}</span>}
                </td>
              ))}
            </CompareRow>
            <CompareRow label="Rating">
              {properties.map((p) => (
                <td key={p.id} className="p-3 align-top">
                  <div className="flex items-center gap-1.5"><RatingStars rating={p.rating} size={13} /> <span className="text-sm font-medium">{p.rating}</span></div>
                </td>
              ))}
            </CompareRow>
            <CompareRow label="Reviews">
              {properties.map((p) => (
                <td key={p.id} className="p-3 align-top text-sm">{p.reviewCount} reviews</td>
              ))}
            </CompareRow>
            <CompareRow label="Room types">
              {properties.map((p) => (
                <td key={p.id} className="p-3 align-top text-sm">{p.rooms.length} types · from {formatINR(Math.min(...p.rooms.map((r) => r.discountedPrice ?? r.basePrice)))}</td>
              ))}
            </CompareRow>
            <CompareRow label="Distance from centre">
              {properties.map((p) => (
                <td key={p.id} className="p-3 align-top text-sm">{p.distanceFromCenter} km</td>
              ))}
            </CompareRow>
            <CompareRow label="Free cancellation">
              {properties.map((p) => (
                <td key={p.id} className="p-3 align-top">{p.freeCancellation ? <Check className="size-4 text-success" /> : <Minus className="size-4 text-muted-foreground" />}</td>
              ))}
            </CompareRow>
            <CompareRow label="Instant confirmation">
              {properties.map((p) => (
                <td key={p.id} className="p-3 align-top">{p.instantConfirmation ? <Check className="size-4 text-success" /> : <Minus className="size-4 text-muted-foreground" />}</td>
              ))}
            </CompareRow>
            <CompareRow label="Breakfast included">
              {properties.map((p) => (
                <td key={p.id} className="p-3 align-top">{p.breakfastIncluded ? <Check className="size-4 text-success" /> : <Minus className="size-4 text-muted-foreground" />}</td>
              ))}
            </CompareRow>
            <CompareRow label="Cancellation policy">
              {properties.map((p) => (
                <td key={p.id} className="p-3 align-top text-xs text-muted-foreground max-w-56">{p.policies.cancellation}</td>
              ))}
            </CompareRow>
            {allAmenities.map((key) => (
              <CompareRow key={key} label={AMENITY_META[key].label}>
                {properties.map((p) => (
                  <td key={p.id} className="p-3 align-top">
                    {p.amenities.includes(key) ? <Check className="size-4 text-success" /> : <Minus className="size-4 text-muted-foreground" />}
                  </td>
                ))}
              </CompareRow>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CompareRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <tr className="border-b border-border">
      <td className="p-3 text-sm font-medium text-muted-foreground sticky left-0 bg-background whitespace-nowrap">{label}</td>
      {children}
    </tr>
  );
}
