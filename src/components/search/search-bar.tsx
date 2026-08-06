import * as React from "react";
import { useNavigate } from "react-router-dom";
import { format, differenceInCalendarDays } from "date-fns";
import { MapPin, Search, Users, Minus, Plus, Clock, TrendingUp, SlidersHorizontal, Flame, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { DateRangeCalendar } from "./date-range-calendar";
import { CITIES } from "@/data/cities";
import { DEFAULT_SEARCH, getRecentSearches, pushRecentSearch, searchStateToParams, type SearchState } from "@/lib/search-params";

const POPULAR_CITIES = [...CITIES].sort((a, b) => b.propertyCount - a.propertyCount).slice(0, 5);
const SMART_SUGGESTION = "Based on the season, hill stations like Munnar and Coorg are trending cooler and greener right now.";

interface SearchBarProps {
  initial?: Partial<SearchState>;
  variant?: "hero" | "compact";
  onSearch?: (state: SearchState) => void;
  className?: string;
}

export function SearchBar({ initial, variant = "hero", onSearch, className }: SearchBarProps) {
  const navigate = useNavigate();
  const [state, setState] = React.useState<SearchState>({ ...DEFAULT_SEARCH, ...initial });
  const [openField, setOpenField] = React.useState<"dest" | "dates" | "guests" | null>(null);
  // eslint-disable-next-line react-hooks/exhaustive-deps -- re-read localStorage each time a field opens/closes
  const recent = React.useMemo(() => getRecentSearches(), [openField]);

  const nights =
    state.checkIn && state.checkOut ? differenceInCalendarDays(state.checkOut, state.checkIn) : null;

  const handleSearch = () => {
    pushRecentSearch(state.destination);
    setOpenField(null);
    if (onSearch) {
      onSearch(state);
    } else {
      navigate(`/search?${searchStateToParams(state).toString()}`);
    }
  };

  const guestsLabel = `${state.adults + state.children} guest${state.adults + state.children > 1 ? "s" : ""} · ${state.rooms} room${state.rooms > 1 ? "s" : ""}`;
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <>
      {/* Mobile compact trigger */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className={cn(
          "sm:hidden w-full bg-card rounded-full shadow-elevated border border-border/60 flex items-center gap-3 px-5 py-3.5 text-left",
          className
        )}
      >
        <Search className="size-4 text-primary shrink-0" />
        <span className="min-w-0">
          <span className="block text-sm font-medium truncate">{state.destination || "Where are you going?"}</span>
          <span className="block text-xs text-muted-foreground truncate">
            {state.checkIn && state.checkOut ? `${format(state.checkIn, "d MMM")} – ${format(state.checkOut, "d MMM")} · ` : ""}
            {guestsLabel}
          </span>
        </span>
      </button>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="bottom" className="h-[92vh] p-0">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2"><SlidersHorizontal className="size-4" /> Search stays</SheetTitle>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto px-5 space-y-6 pb-4">
            <div>
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Destination</div>
              <Input
                value={state.destination}
                onChange={(e) => setState((s) => ({ ...s, destination: e.target.value }))}
                placeholder="Search cities, states..."
              />
              <div className="mt-3 space-y-0.5">
                {(recent.length > 0 ? recent : []).map((r) => (
                  <button
                    key={r}
                    className="w-full text-left px-2 py-2 rounded-lg hover:bg-secondary/60 text-sm flex items-center gap-2"
                    onClick={() => setState((s) => ({ ...s, destination: r }))}
                  >
                    <Clock className="size-3.5 text-muted-foreground" /> {r}
                  </button>
                ))}
                {CITIES.slice(0, 6).map((c) => (
                  <button
                    key={c.id}
                    className="w-full text-left px-2 py-2 rounded-lg hover:bg-secondary/60 text-sm flex items-center justify-between gap-2"
                    onClick={() => setState((s) => ({ ...s, destination: `${c.name}, ${c.state}` }))}
                  >
                    <span className="flex items-center gap-2"><MapPin className="size-3.5 text-muted-foreground" /> {c.name}, {c.state}</span>
                    {c.trending && <span className="text-[10px] text-accent font-semibold">Trending</span>}
                  </button>
                ))}
              </div>
              <div className="mt-3">
                <div className="text-xs font-semibold text-muted-foreground mb-1.5 flex items-center gap-1.5"><Flame className="size-3.5" /> Popular</div>
                <div className="flex flex-wrap gap-1.5">
                  {POPULAR_CITIES.map((c) => (
                    <button
                      key={c.id}
                      className="rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:bg-secondary/60"
                      onClick={() => setState((s) => ({ ...s, destination: `${c.name}, ${c.state}` }))}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Dates</div>
              <DateRangeCalendar
                checkIn={state.checkIn}
                checkOut={state.checkOut}
                months={1}
                onChange={(range) => setState((s) => ({ ...s, ...range }))}
              />
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Guests & rooms</div>
              <GuestStepper label="Adults" sub="Ages 13+" value={state.adults} min={1} onChange={(v) => setState((s) => ({ ...s, adults: v }))} />
              <GuestStepper label="Children" sub="Ages 0–12" value={state.children} min={0} onChange={(v) => setState((s) => ({ ...s, children: v }))} />
              <GuestStepper label="Rooms" sub="Number of rooms" value={state.rooms} min={1} onChange={(v) => setState((s) => ({ ...s, rooms: v }))} />
            </div>
          </div>
          <SheetFooter className="border-t border-border">
            <Button size="lg" onClick={handleSearch}>
              <Search className="size-4" /> Search
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* Desktop pill */}
      <div
        className={cn(
          "hidden sm:flex bg-card rounded-full shadow-elevated border border-border/60 items-stretch",
          variant === "hero" ? "p-2" : "p-1.5",
          className
        )}
      >
      <Popover open={openField === "dest"} onOpenChange={(o) => setOpenField(o ? "dest" : null)}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="flex-1 min-w-0 text-left px-5 py-2.5 rounded-full hover:bg-secondary/60 transition-colors"
          >
            <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">Destination</div>
            <div className={cn("truncate font-medium", !state.destination && "text-muted-foreground font-normal")}>
              {state.destination || "Where are you going?"}
            </div>
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-80 p-3">
          {recent.length > 0 && (
            <div className="mb-3">
              <div className="text-xs font-semibold text-muted-foreground px-2 mb-1.5 flex items-center gap-1.5">
                <Clock className="size-3.5" /> Recent searches
              </div>
              {recent.map((r) => (
                <button
                  key={r}
                  className="w-full text-left px-2 py-2 rounded-lg hover:bg-secondary/60 text-sm flex items-center gap-2"
                  onClick={() => {
                    setState((s) => ({ ...s, destination: r }));
                    setOpenField("dates");
                  }}
                >
                  <MapPin className="size-3.5 text-muted-foreground" />
                  {r}
                </button>
              ))}
              <Separator className="my-2" />
            </div>
          )}

          <div className="mb-3">
            <div className="text-xs font-semibold text-muted-foreground px-2 mb-1.5 flex items-center gap-1.5">
              <Flame className="size-3.5" /> Popular searches
            </div>
            <div className="flex flex-wrap gap-1.5 px-2">
              {POPULAR_CITIES.map((c) => (
                <button
                  key={c.id}
                  className="rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:bg-secondary/60 hover:border-primary/30 transition-colors"
                  onClick={() => {
                    setState((s) => ({ ...s, destination: `${c.name}, ${c.state}` }));
                    setOpenField("dates");
                  }}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-primary/5 border border-primary/10 px-2.5 py-2 mb-3 flex items-start gap-2">
            <Sparkles className="size-3.5 text-primary shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              <span className="font-medium text-foreground">Smart suggestion — </span>
              {SMART_SUGGESTION}
            </p>
          </div>

          <div className="text-xs font-semibold text-muted-foreground px-2 mb-1.5 flex items-center gap-1.5">
            <TrendingUp className="size-3.5" /> Trending destinations
          </div>
          <div className="max-h-72 overflow-y-auto">
            {CITIES.slice(0, 10).map((c) => (
              <button
                key={c.id}
                className="w-full text-left px-2 py-2 rounded-lg hover:bg-secondary/60 text-sm flex items-center justify-between gap-2"
                onClick={() => {
                  setState((s) => ({ ...s, destination: `${c.name}, ${c.state}` }));
                  setOpenField("dates");
                }}
              >
                <span className="flex items-center gap-2">
                  <MapPin className="size-3.5 text-muted-foreground" />
                  {c.name}, {c.state}
                </span>
                {c.trending && <span className="text-[10px] text-accent font-semibold">Trending</span>}
              </button>
            ))}
          </div>
        </PopoverContent>
      </Popover>

      <Separator orientation="vertical" className="h-auto my-2" />

      <Popover open={openField === "dates"} onOpenChange={(o) => setOpenField(o ? "dates" : null)}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="flex-1 min-w-0 text-left px-5 py-2.5 rounded-full hover:bg-secondary/60 transition-colors"
          >
            <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">Check-in — Check-out</div>
            <div className={cn("truncate font-medium", !state.checkIn && "text-muted-foreground font-normal")}>
              {state.checkIn && state.checkOut
                ? `${format(state.checkIn, "d MMM")} – ${format(state.checkOut, "d MMM")} · ${nights} night${nights !== 1 ? "s" : ""}`
                : state.checkIn
                  ? `${format(state.checkIn, "d MMM")} – Add checkout`
                  : "Add dates"}
            </div>
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-auto p-4">
          <DateRangeCalendar
            checkIn={state.checkIn}
            checkOut={state.checkOut}
            onChange={(range) => {
              setState((s) => ({ ...s, ...range }));
              if (range.checkIn && range.checkOut) setOpenField("guests");
            }}
          />
        </PopoverContent>
      </Popover>

      <Separator orientation="vertical" className="h-auto my-2" />

      <Popover open={openField === "guests"} onOpenChange={(o) => setOpenField(o ? "guests" : null)}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="flex-1 min-w-0 text-left px-5 py-2.5 rounded-full hover:bg-secondary/60 transition-colors"
          >
            <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">Guests</div>
            <div className="truncate font-medium">{guestsLabel}</div>
          </button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-72 p-4 space-y-4">
          <GuestStepper
            label="Adults"
            sub="Ages 13+"
            value={state.adults}
            min={1}
            onChange={(v) => setState((s) => ({ ...s, adults: v }))}
          />
          <GuestStepper
            label="Children"
            sub="Ages 0–12"
            value={state.children}
            min={0}
            onChange={(v) => setState((s) => ({ ...s, children: v }))}
          />
          <GuestStepper
            label="Rooms"
            sub="Number of rooms"
            value={state.rooms}
            min={1}
            onChange={(v) => setState((s) => ({ ...s, rooms: v }))}
          />
        </PopoverContent>
      </Popover>

      <Button size={variant === "hero" ? "lg" : "default"} className="rounded-full shrink-0" onClick={handleSearch}>
        <Search className="size-4" />
        {variant === "hero" && "Search"}
      </Button>
      </div>
    </>
  );
}

export function GuestStepper({
  label,
  sub,
  value,
  min,
  max = 12,
  onChange,
}: {
  label: string;
  sub: string;
  value: number;
  min: number;
  max?: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <div className="text-sm font-medium flex items-center gap-1.5">
          <Users className="size-3.5 text-muted-foreground" />
          {label}
        </div>
        <div className="text-xs text-muted-foreground">{sub}</div>
      </div>
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="icon-sm"
          className="rounded-full"
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          aria-label={`Decrease ${label}`}
        >
          <Minus className="size-3.5" />
        </Button>
        <span className="w-4 text-center text-sm font-semibold">{value}</span>
        <Button
          variant="outline"
          size="icon-sm"
          className="rounded-full"
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
          aria-label={`Increase ${label}`}
        >
          <Plus className="size-3.5" />
        </Button>
      </div>
    </div>
  );
}
