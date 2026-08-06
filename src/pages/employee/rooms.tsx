import * as React from "react";
import { toast } from "sonner";
import { Search } from "lucide-react";
import { EmployeePage } from "@/components/employee/employee-page";
import { RoomStatusBadge, ROOM_STATUS_META } from "@/components/employee/room-status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ROOMS, getRoomStatusCounts } from "@/data/employee";
import type { RoomInstance, RoomLiveStatus } from "@/types";
import { cn } from "@/lib/utils";

const STATUS_FILTERS: (RoomLiveStatus | "all")[] = ["all", "vacant", "occupied", "reserved", "cleaning", "inspection", "maintenance", "blocked", "out-of-service"];

export default function EmployeeRoomsPage() {
  const [rooms, setRooms] = React.useState(ROOMS);
  const [filter, setFilter] = React.useState<RoomLiveStatus | "all">("all");
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState<RoomInstance | null>(null);
  const counts = getRoomStatusCounts();

  const floors = Array.from(new Set(rooms.map((r) => r.floor))).sort();

  const filtered = rooms.filter((r) => {
    const matchesFilter = filter === "all" || r.status === filter;
    const matchesQuery = r.number.includes(query) || (r.guestName ?? "").toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesQuery;
  });

  const updateStatus = (status: RoomLiveStatus) => {
    if (!selected) return;
    setRooms((prev) => prev.map((r) => (r.id === selected.id ? { ...r, status, guestName: status === "occupied" ? r.guestName : undefined } : r)));
    toast.success(`Room ${selected.number} marked as ${ROOM_STATUS_META[status].label}`);
    setSelected(null);
  };

  return (
    <EmployeePage title="Room status" description="Live status across every room">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div className="flex flex-wrap gap-1.5">
          {STATUS_FILTERS.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors capitalize",
                filter === s ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-secondary/60"
              )}
            >
              {s === "all" ? `All (${rooms.length})` : `${ROOM_STATUS_META[s].label} (${counts[s]})`}
            </button>
          ))}
        </div>
        <div className="relative max-w-xs w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input placeholder="Search room or guest..." className="pl-10" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      <div className="space-y-6">
        {floors.map((floor) => {
          const floorRooms = filtered.filter((r) => r.floor === floor);
          if (floorRooms.length === 0) return null;
          return (
            <Card key={floor}>
              <CardContent className="px-5">
                <div className="text-sm font-semibold text-muted-foreground mb-3">Floor {floor}</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                  {floorRooms.map((room) => {
                    const meta = ROOM_STATUS_META[room.status];
                    return (
                      <button
                        key={room.id}
                        onClick={() => setSelected(room)}
                        className="rounded-xl border border-border p-3 text-left hover:shadow-soft hover:border-primary/30 transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display font-semibold">{room.number}</span>
                          <span className={cn("size-2 rounded-full", meta.dot)} />
                        </div>
                        <div className="text-[11px] text-muted-foreground truncate mt-0.5">{room.roomTypeName}</div>
                        {room.guestName && <div className="text-[11px] font-medium truncate mt-1">{room.guestName}</div>}
                        {room.checkOutToday && <Badge variant="outline" className="mt-1.5 text-[10px]">Checkout today</Badge>}
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent>
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle>Room {selected.number}</DialogTitle>
                <DialogDescription>{selected.roomTypeName} · Floor {selected.floor}</DialogDescription>
              </DialogHeader>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Current status</span>
                  <RoomStatusBadge status={selected.status} />
                </div>
                {selected.guestName && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Guest</span>
                    <span className="text-sm font-medium">{selected.guestName}</span>
                  </div>
                )}
                {selected.housekeepingNote && (
                  <div className="rounded-xl bg-secondary/50 p-3 text-sm text-muted-foreground">{selected.housekeepingNote}</div>
                )}
                <div className="pt-2">
                  <div className="text-xs font-semibold text-muted-foreground mb-2">Update status</div>
                  <div className="grid grid-cols-2 gap-2">
                    {(Object.keys(ROOM_STATUS_META) as RoomLiveStatus[]).map((s) => (
                      <Button key={s} variant={s === selected.status ? "default" : "outline"} size="sm" onClick={() => updateStatus(s)}>
                        {ROOM_STATUS_META[s].label}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="ghost" onClick={() => setSelected(null)}>Close</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </EmployeePage>
  );
}
