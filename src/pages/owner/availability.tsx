import * as React from "react";
import { toast } from "sonner";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, addMonths, isSameDay, isWithinInterval } from "date-fns";
import { ChevronLeft, ChevronRight, Ban, Info } from "lucide-react";
import { OwnerPage } from "@/components/owner/owner-page";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getOwnerProperties } from "@/data/owner";
import { OWNER_BOOKINGS } from "@/data/owner-bookings";
import { cn } from "@/lib/utils";

type CellStatus = "available" | "booked" | "blocked";

export default function OwnerAvailabilityPage() {
  const properties = getOwnerProperties();
  const [propertyId, setPropertyId] = React.useState(properties[0]?.id);
  const [month, setMonth] = React.useState(startOfMonth(new Date()));
  const [blocked, setBlocked] = React.useState<Set<string>>(new Set());

  const property = properties.find((p) => p.id === propertyId) ?? properties[0];
  const days = eachDayOfInterval({ start: startOfMonth(month), end: endOfMonth(month) });

  const getStatus = (roomId: string, day: Date): CellStatus => {
    const key = `${roomId}-${format(day, "yyyy-MM-dd")}`;
    if (blocked.has(key)) return "blocked";
    const isBooked = OWNER_BOOKINGS.some(
      (b) =>
        b.propertyId === property?.id &&
        property?.rooms.find((r) => r.id === roomId)?.name === b.roomName &&
        ["confirmed", "checked-in", "checked-out", "completed"].includes(b.status) &&
        isWithinInterval(day, { start: new Date(b.checkIn), end: new Date(new Date(b.checkOut).getTime() - 86400000) })
    );
    return isBooked ? "booked" : "available";
  };

  const toggleCell = (roomId: string, day: Date) => {
    const key = `${roomId}-${format(day, "yyyy-MM-dd")}`;
    const status = getStatus(roomId, day);
    if (status === "booked") {
      toast.info("This date already has a confirmed booking");
      return;
    }
    setBlocked((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  if (!property) return null;

  return (
    <OwnerPage title="Availability" description="Manage room availability across your calendar">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <Select value={property.id} onValueChange={setPropertyId}>
          <SelectTrigger className="w-64"><SelectValue /></SelectTrigger>
          <SelectContent>
            {properties.map((p) => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
          </SelectContent>
        </Select>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon-sm" onClick={() => setMonth((m) => addMonths(m, -1))} aria-label="Previous month"><ChevronLeft className="size-4" /></Button>
          <span className="text-sm font-semibold font-display w-32 text-center">{format(month, "MMMM yyyy")}</span>
          <Button variant="outline" size="icon-sm" onClick={() => setMonth((m) => addMonths(m, 1))} aria-label="Next month"><ChevronRight className="size-4" /></Button>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5"><span className="size-3 rounded bg-success/20 border border-success/40" /> Available</span>
        <span className="flex items-center gap-1.5"><span className="size-3 rounded bg-info/25 border border-info/50" /> Booked</span>
        <span className="flex items-center gap-1.5"><span className="size-3 rounded bg-muted border border-border" /> Blocked</span>
        <span className="flex items-center gap-1 ml-auto"><Info className="size-3.5" /> Click an available date to block it</span>
      </div>

      <Card className="py-0">
        <CardContent className="px-0 overflow-x-auto">
          <div className="min-w-[900px]">
            <div className="grid sticky top-0 bg-card z-10" style={{ gridTemplateColumns: `180px repeat(${days.length}, minmax(32px, 1fr))` }}>
              <div className="p-3 text-xs font-semibold text-muted-foreground border-b border-r border-border">Room type</div>
              {days.map((d) => (
                <div
                  key={d.toISOString()}
                  className={cn(
                    "p-1.5 text-center text-[11px] font-medium border-b border-border",
                    isSameDay(d, new Date()) && "bg-primary/5 text-primary font-bold"
                  )}
                >
                  <div>{format(d, "d")}</div>
                  <div className="text-[9px] text-muted-foreground">{format(d, "EEEEE")}</div>
                </div>
              ))}
            </div>
            {property.rooms.map((room) => (
              <div key={room.id} className="grid" style={{ gridTemplateColumns: `180px repeat(${days.length}, minmax(32px, 1fr))` }}>
                <div className="p-3 text-sm font-medium border-r border-b border-border truncate flex items-center">{room.name}</div>
                {days.map((d) => {
                  const status = getStatus(room.id, d);
                  return (
                    <button
                      key={d.toISOString()}
                      onClick={() => toggleCell(room.id, d)}
                      title={`${room.name} — ${format(d, "d MMM")} — ${status}`}
                      className={cn(
                        "border-b border-border/60 h-10 transition-colors",
                        status === "available" && "bg-success/10 hover:bg-success/20",
                        status === "booked" && "bg-info/20 cursor-not-allowed",
                        status === "blocked" && "bg-muted hover:bg-muted/70"
                      )}
                    >
                      {status === "blocked" && <Ban className="size-3 mx-auto text-muted-foreground" />}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {blocked.size > 0 && (
        <div className="mt-4 flex items-center gap-2">
          <Badge variant="outline">{blocked.size} date{blocked.size > 1 ? "s" : ""} blocked</Badge>
          <Button variant="ghost" size="sm" onClick={() => setBlocked(new Set())}>Clear all blocks</Button>
        </div>
      )}
    </OwnerPage>
  );
}
