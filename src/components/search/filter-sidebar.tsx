import { Hotel, Trees, Home, Building2, Landmark, Warehouse, Tent, DoorOpen } from "lucide-react";
import type { AmenityKey, PropertyType } from "@/types";
import { AMENITY_META, TOP_AMENITY_FILTERS } from "@/data/amenities";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/lib/format";
import { cn } from "@/lib/utils";

export interface Filters {
  types: PropertyType[];
  priceRange: [number, number];
  starRatings: number[];
  amenities: AmenityKey[];
  freeCancellation: boolean;
  instantConfirmation: boolean;
  breakfastIncluded: boolean;
}

export const DEFAULT_FILTERS: Filters = {
  types: [],
  priceRange: [0, 20000],
  starRatings: [],
  amenities: [],
  freeCancellation: false,
  instantConfirmation: false,
  breakfastIncluded: false,
};

const TYPE_OPTIONS: { type: PropertyType; label: string; icon: typeof Hotel }[] = [
  { type: "hotel", label: "Hotels", icon: Hotel },
  { type: "resort", label: "Resorts", icon: Trees },
  { type: "villa", label: "Villas", icon: Home },
  { type: "homestay", label: "Homestays", icon: Building2 },
  { type: "hostel", label: "Hostels", icon: Tent },
  { type: "apartment", label: "Apartments", icon: DoorOpen },
  { type: "guest-house", label: "Guest Houses", icon: Home },
  { type: "farm-stay", label: "Farm Stays", icon: Warehouse },
  { type: "heritage", label: "Heritage", icon: Landmark },
];

function toggleValue<T>(arr: T[], value: T): T[] {
  return arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
}

export function FilterSidebar({
  filters,
  onChange,
  resultCount,
}: {
  filters: Filters;
  onChange: (f: Filters) => void;
  resultCount?: number;
}) {
  const hasActive =
    filters.types.length > 0 ||
    filters.starRatings.length > 0 ||
    filters.amenities.length > 0 ||
    filters.freeCancellation ||
    filters.instantConfirmation ||
    filters.breakfastIncluded ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < 20000;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-semibold text-lg">Filters</h3>
        {hasActive && (
          <Button variant="ghost" size="sm" onClick={() => onChange(DEFAULT_FILTERS)}>
            Clear all
          </Button>
        )}
      </div>

      <div>
        <div className="text-sm font-semibold mb-3">Property type</div>
        <div className="grid grid-cols-2 gap-2">
          {TYPE_OPTIONS.map((opt) => {
            const active = filters.types.includes(opt.type);
            return (
              <button
                key={opt.type}
                onClick={() => onChange({ ...filters, types: toggleValue(filters.types, opt.type) })}
                className={cn(
                  "flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors text-left",
                  active ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-secondary/60"
                )}
              >
                <opt.icon className="size-3.5 shrink-0" />
                <span className="truncate">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <Separator />

      <div>
        <div className="text-sm font-semibold mb-3 flex items-center justify-between">
          <span>Price per night</span>
          <span className="text-xs text-muted-foreground font-normal">
            {formatINR(filters.priceRange[0], { compact: true })} – {formatINR(filters.priceRange[1], { compact: true })}
            {filters.priceRange[1] >= 20000 ? "+" : ""}
          </span>
        </div>
        <Slider
          min={0}
          max={20000}
          step={500}
          value={filters.priceRange}
          onValueChange={(v) => onChange({ ...filters, priceRange: v as [number, number] })}
        />
      </div>

      <Separator />

      <div>
        <div className="text-sm font-semibold mb-3">Star rating</div>
        <div className="flex gap-2">
          {[3, 4, 5].map((star) => {
            const active = filters.starRatings.includes(star);
            return (
              <button
                key={star}
                onClick={() => onChange({ ...filters, starRatings: toggleValue(filters.starRatings, star) })}
                className={cn(
                  "flex-1 rounded-xl border py-2 text-sm font-medium transition-colors",
                  active ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-secondary/60"
                )}
              >
                {star}★
              </button>
            );
          })}
        </div>
      </div>

      <Separator />

      <div>
        <div className="text-sm font-semibold mb-3">Popular amenities</div>
        <div className="space-y-2.5">
          {TOP_AMENITY_FILTERS.map((key) => {
            const meta = AMENITY_META[key];
            return (
              <label key={key} className="flex items-center gap-2.5 cursor-pointer">
                <Checkbox
                  checked={filters.amenities.includes(key)}
                  onCheckedChange={() => onChange({ ...filters, amenities: toggleValue(filters.amenities, key) })}
                />
                <meta.icon className="size-3.5 text-muted-foreground" />
                <span className="text-sm">{meta.label}</span>
              </label>
            );
          })}
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <SwitchRow label="Free cancellation" checked={filters.freeCancellation} onChange={(v) => onChange({ ...filters, freeCancellation: v })} />
        <SwitchRow label="Instant confirmation" checked={filters.instantConfirmation} onChange={(v) => onChange({ ...filters, instantConfirmation: v })} />
        <SwitchRow label="Breakfast included" checked={filters.breakfastIncluded} onChange={(v) => onChange({ ...filters, breakfastIncluded: v })} />
      </div>

      {resultCount !== undefined && (
        <div className="text-xs text-muted-foreground pt-2">{resultCount} propert{resultCount === 1 ? "y" : "ies"} match your filters</div>
      )}
    </div>
  );
}

function SwitchRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm">{label}</span>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}
