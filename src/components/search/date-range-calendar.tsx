import * as React from "react";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  isAfter,
  isBefore,
  isSameDay,
  isSameMonth,
  isWithinInterval,
  startOfDay,
  startOfMonth,
  startOfWeek,
  addDays,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface DateRangeCalendarProps {
  checkIn: Date | null;
  checkOut: Date | null;
  onChange: (range: { checkIn: Date | null; checkOut: Date | null }) => void;
  months?: number;
}

function buildMonthGrid(month: Date) {
  const start = startOfWeek(startOfMonth(month), { weekStartsOn: 1 });
  const end = addDays(startOfWeek(endOfMonth(month), { weekStartsOn: 1 }), 6);
  return eachDayOfInterval({ start, end });
}

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export function DateRangeCalendar({ checkIn, checkOut, onChange, months = 2 }: DateRangeCalendarProps) {
  const today = startOfDay(new Date());
  const [baseMonth, setBaseMonth] = React.useState(startOfMonth(checkIn ?? today));
  const [hoverDate, setHoverDate] = React.useState<Date | null>(null);

  const handleSelect = (day: Date) => {
    if (isBefore(day, today)) return;
    if (!checkIn || (checkIn && checkOut)) {
      onChange({ checkIn: day, checkOut: null });
    } else if (isBefore(day, checkIn) || isSameDay(day, checkIn)) {
      onChange({ checkIn: day, checkOut: null });
    } else {
      onChange({ checkIn, checkOut: day });
    }
  };

  const rangeEnd = checkOut ?? hoverDate;

  return (
    <div>
      <div className="flex items-center justify-between px-1 mb-3">
        <Button variant="ghost" size="icon-sm" onClick={() => setBaseMonth((m) => addMonths(m, -1))} aria-label="Previous month">
          <ChevronLeft className="size-4" />
        </Button>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {checkIn && (
            <span className="font-medium text-foreground">
              {format(checkIn, "d MMM")} {checkOut ? `– ${format(checkOut, "d MMM")}` : "– select checkout"}
            </span>
          )}
          {!checkIn && <span>Select your dates</span>}
        </div>
        <Button variant="ghost" size="icon-sm" onClick={() => setBaseMonth((m) => addMonths(m, 1))} aria-label="Next month">
          <ChevronRight className="size-4" />
        </Button>
      </div>

      <div className={cn("grid gap-6", months === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1")}>
        {Array.from({ length: months }).map((_, i) => {
          const month = addMonths(baseMonth, i);
          const days = buildMonthGrid(month);
          return (
            <div key={i}>
              <div className="text-center text-sm font-semibold mb-2 font-display">{format(month, "MMMM yyyy")}</div>
              <div className="grid grid-cols-7 gap-y-1">
                {WEEKDAYS.map((w) => (
                  <div key={w} className="text-[11px] text-muted-foreground text-center font-medium h-7 flex items-center justify-center">
                    {w}
                  </div>
                ))}
                {days.map((day, idx) => {
                  const inMonth = isSameMonth(day, month);
                  const disabled = isBefore(day, today);
                  const isCheckIn = checkIn && isSameDay(day, checkIn);
                  const isCheckOut = checkOut && isSameDay(day, checkOut);
                  const inRange =
                    checkIn &&
                    rangeEnd &&
                    !isBefore(rangeEnd, checkIn) &&
                    isWithinInterval(day, { start: checkIn, end: rangeEnd });

                  return (
                    <button
                      type="button"
                      key={idx}
                      disabled={disabled || !inMonth}
                      onClick={() => handleSelect(day)}
                      onMouseEnter={() => setHoverDate(day)}
                      className={cn(
                        "relative h-9 text-sm rounded-full transition-colors flex items-center justify-center",
                        !inMonth && "invisible",
                        disabled && inMonth && "text-muted-foreground/30 cursor-not-allowed",
                        !disabled && inMonth && "hover:bg-secondary cursor-pointer",
                        inRange && !isCheckIn && !isCheckOut && "bg-primary/10 rounded-none",
                        isCheckIn && "bg-primary text-primary-foreground font-semibold rounded-r-none",
                        isCheckOut && "bg-primary text-primary-foreground font-semibold rounded-l-none",
                        isCheckIn && checkOut && "rounded-r-none",
                        isCheckOut && "rounded-l-none"
                      )}
                    >
                      {format(day, "d")}
                      {isAfter(today, day) === false && isSameDay(day, today) && !isCheckIn && !isCheckOut && (
                        <span className="absolute bottom-1 size-1 rounded-full bg-accent" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
