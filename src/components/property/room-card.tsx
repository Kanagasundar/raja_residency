import { Users, Maximize, BedDouble, Check, Ban } from "lucide-react";
import type { RoomType } from "@/types";
import { AMENITY_META } from "@/data/amenities";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatINR } from "@/lib/format";
import { cn } from "@/lib/utils";

export function RoomCard({
  room,
  selected,
  onSelect,
}: {
  room: RoomType;
  selected?: boolean;
  onSelect: (room: RoomType) => void;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border bg-card overflow-hidden sm:flex transition-colors",
        selected ? "border-primary ring-2 ring-primary/20" : "border-border"
      )}
    >
      <div className="sm:w-64 shrink-0 aspect-4/3 sm:aspect-auto overflow-hidden">
        <img src={room.images[0]} alt={room.name} className="size-full object-cover" />
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h4 className="font-display font-semibold text-lg">{room.name}</h4>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{room.description}</p>
          </div>
          {room.view && <Badge variant="soft" className="shrink-0">{room.view} view</Badge>}
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Maximize className="size-3.5" /> {room.size} m²</span>
          <span className="flex items-center gap-1"><Users className="size-3.5" /> Up to {room.maxGuests} guests</span>
          <span className="flex items-center gap-1"><BedDouble className="size-3.5" /> {room.bedType}</span>
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          {room.amenities.slice(0, 4).map((a) => (
            <span key={a} className="inline-flex items-center gap-1 text-xs text-muted-foreground bg-secondary/60 rounded-full px-2.5 py-1">
              {AMENITY_META[a].label}
            </span>
          ))}
        </div>

        <div className="mt-3 space-y-1 text-xs">
          <div className="flex items-center gap-1.5 text-success font-medium">
            <Check className="size-3.5" /> {room.refundable ? "Free cancellation available" : "Non-refundable rate"}
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            {room.breakfastIncluded ? <Check className="size-3.5 text-success" /> : <Ban className="size-3.5" />}
            {room.breakfastIncluded ? "Breakfast included" : "Room only"}
          </div>
          {room.inventory === 0 ? (
            <div className="text-destructive font-medium">Sold out for your dates</div>
          ) : room.inventory <= 3 ? (
            <div className="text-destructive font-medium">Only {room.inventory} left at this price</div>
          ) : null}
        </div>

        <div className="mt-auto pt-4 flex items-end justify-between">
          <div>
            {room.discountedPrice && (
              <span className="text-xs text-muted-foreground line-through mr-1.5">{formatINR(room.basePrice)}</span>
            )}
            <div className="flex items-baseline gap-1">
              <span className={cn("font-display font-bold text-xl", room.inventory === 0 && "text-muted-foreground")}>
                {formatINR(room.discountedPrice ?? room.basePrice)}
              </span>
              <span className="text-xs text-muted-foreground">/ night</span>
            </div>
          </div>
          <Button
            variant={selected ? "default" : "outline"}
            disabled={room.inventory === 0}
            onClick={() => onSelect(room)}
          >
            {room.inventory === 0 ? "Sold out" : selected ? "Selected" : "Select room"}
          </Button>
        </div>
      </div>
    </div>
  );
}
