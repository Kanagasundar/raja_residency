import type { RoomLiveStatus } from "@/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const ROOM_STATUS_META: Record<RoomLiveStatus, { label: string; variant: "success" | "info" | "warning" | "secondary" | "outline" | "destructive"; dot: string }> = {
  vacant: { label: "Vacant", variant: "success", dot: "bg-success" },
  occupied: { label: "Occupied", variant: "info", dot: "bg-info" },
  reserved: { label: "Reserved", variant: "secondary", dot: "bg-accent" },
  cleaning: { label: "Cleaning", variant: "warning", dot: "bg-warning" },
  inspection: { label: "Inspection", variant: "outline", dot: "bg-muted-foreground" },
  maintenance: { label: "Maintenance", variant: "destructive", dot: "bg-destructive" },
  blocked: { label: "Blocked", variant: "outline", dot: "bg-foreground/40" },
  "out-of-service": { label: "Out of service", variant: "destructive", dot: "bg-destructive" },
};

export function RoomStatusBadge({ status, className }: { status: RoomLiveStatus; className?: string }) {
  const meta = ROOM_STATUS_META[status];
  return (
    <Badge variant={meta.variant} className={cn("gap-1.5", className)}>
      <span className={cn("size-1.5 rounded-full", meta.dot)} />
      {meta.label}
    </Badge>
  );
}
