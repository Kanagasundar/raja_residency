import { Link } from "react-router-dom";
import {
  LogIn,
  LogOut,
  DoorOpen,
  Sparkles,
  Wrench,
  MessageSquareHeart,
  ArrowRight,
  Clock,
  PackageSearch,
} from "lucide-react";
import { EmployeePage } from "@/components/employee/employee-page";
import { KpiCard } from "@/components/owner/kpi-card";
import { BookingsBarChart } from "@/components/owner/charts";
import { RoomStatusBadge } from "@/components/employee/room-status-badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { EmptyState } from "@/components/common/empty-state";
import { CURRENT_EMPLOYEE, EMPLOYEE_PROPERTY, ROOMS, getRoomStatusCounts, getPropertyBookings } from "@/data/employee";
import { GUEST_REQUESTS, HOUSEKEEPING_TASKS, MAINTENANCE_TASKS, LOST_FOUND_ITEMS } from "@/data/employee-tasks";

const today = new Date().toISOString().slice(0, 10);

export default function EmployeeDashboardPage() {
  const bookings = getPropertyBookings();
  const arrivals = bookings.filter((b) => b.checkIn === today && b.status !== "cancelled");
  const departures = bookings.filter((b) => b.checkOut === today && b.status !== "cancelled");
  const statusCounts = getRoomStatusCounts();
  const cleaningQueue = HOUSEKEEPING_TASKS.filter((t) => t.status === "pending" || t.status === "in-progress");
  const maintenanceQueue = MAINTENANCE_TASKS.filter((t) => t.status !== "completed");
  const pendingRequests = GUEST_REQUESTS.filter((r) => r.status !== "completed");
  const unclaimedLostFound = LOST_FOUND_ITEMS.filter((i) => i.status === "unclaimed");

  const weeklyArrivals = [
    { day: "Mon", bookings: 9 }, { day: "Tue", bookings: 7 }, { day: "Wed", bookings: 11 },
    { day: "Thu", bookings: 8 }, { day: "Fri", bookings: 14 }, { day: "Sat", bookings: 18 }, { day: "Sun", bookings: 12 },
  ];

  return (
    <EmployeePage
      title={`Good day, ${CURRENT_EMPLOYEE.name.split(" ")[0]}`}
      description={`${CURRENT_EMPLOYEE.role} · ${EMPLOYEE_PROPERTY?.name} · ${CURRENT_EMPLOYEE.shift} shift`}
      actions={
        <>
          <Button variant="outline" size="sm" asChild><Link to="/employee/requests"><MessageSquareHeart className="size-3.5" /> Guest requests</Link></Button>
          <Button size="sm" asChild><Link to="/employee/check-in"><LogIn className="size-3.5" /> Start check-in</Link></Button>
        </>
      }
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Today's arrivals" value={String(arrivals.length)} icon={LogIn} tone="primary" />
        <KpiCard label="Today's departures" value={String(departures.length)} icon={LogOut} tone="info" />
        <KpiCard label="Occupied rooms" value={`${statusCounts.occupied} / ${ROOMS.length}`} icon={DoorOpen} tone="accent" />
        <KpiCard label="Vacant & ready" value={String(statusCounts.vacant)} icon={Sparkles} tone="warning" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mt-6">
        <Card>
          <CardHeader><CardTitle>Arrivals this week</CardTitle><CardDescription>Property-wide daily volume</CardDescription></CardHeader>
          <CardContent><BookingsBarChart data={weeklyArrivals} /></CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Sparkles className="size-4 text-warning" /> Cleaning queue</CardTitle><CardDescription>{cleaningQueue.length} tasks pending</CardDescription></CardHeader>
          <CardContent className="space-y-2.5">
            {cleaningQueue.length === 0 ? <EmptyState icon={Sparkles} title="All rooms clean" size="sm" /> : cleaningQueue.slice(0, 4).map((t) => (
              <div key={t.id} className="flex items-center justify-between text-sm">
                <span>Room {t.roomNumber} <span className="text-muted-foreground">· {t.type}</span></span>
                <Badge variant={t.status === "in-progress" ? "info" : "outline"} className="capitalize">{t.status}</Badge>
              </div>
            ))}
            <Button variant="ghost" size="sm" className="w-full mt-1" asChild>
              <Link to="/employee/housekeeping">View housekeeping <ArrowRight className="size-3.5" /></Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Wrench className="size-4 text-destructive" /> Maintenance queue</CardTitle><CardDescription>{maintenanceQueue.length} open tasks</CardDescription></CardHeader>
          <CardContent className="space-y-2.5">
            {maintenanceQueue.length === 0 ? <EmptyState icon={Wrench} title="No open issues" size="sm" /> : maintenanceQueue.slice(0, 4).map((t) => (
              <div key={t.id} className="flex items-center justify-between text-sm gap-2">
                <span className="truncate">{t.location}</span>
                <Badge variant={t.priority === "urgent" || t.priority === "high" ? "destructive" : "outline"} className="capitalize shrink-0">{t.priority}</Badge>
              </div>
            ))}
            <Button variant="ghost" size="sm" className="w-full mt-1" asChild>
              <Link to="/employee/maintenance">View maintenance <ArrowRight className="size-3.5" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-5 mt-5">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><LogIn className="size-4 text-primary" /> Today's arrivals</CardTitle>
            <CardDescription>{arrivals.length} guest{arrivals.length !== 1 ? "s" : ""} expected</CardDescription>
          </CardHeader>
          <CardContent>
            {arrivals.length === 0 ? <EmptyState icon={LogIn} title="No arrivals today" size="sm" /> : (
              <div className="space-y-3">
                {arrivals.map((b) => (
                  <div key={b.id} className="flex items-center gap-3">
                    <Avatar className="size-9"><AvatarFallback>{b.guestName.split(" ").map((n) => n[0]).join("")}</AvatarFallback></Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium truncate">{b.guestName}</div>
                      <div className="text-xs text-muted-foreground truncate">{b.roomName} · {b.guests} guest{b.guests > 1 ? "s" : ""}</div>
                    </div>
                    <Badge variant="soft" className="shrink-0">{b.nights}N</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><MessageSquareHeart className="size-4 text-accent" /> Pending guest requests</CardTitle>
            <CardDescription>{pendingRequests.length} awaiting action</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {pendingRequests.length === 0 ? <EmptyState icon={MessageSquareHeart} title="No pending requests" size="sm" /> : pendingRequests.slice(0, 4).map((r) => (
              <div key={r.id} className="flex items-center justify-between gap-2 text-sm">
                <div className="min-w-0">
                  <span className="font-medium">{r.type}</span> <span className="text-muted-foreground">· Room {r.roomNumber}</span>
                </div>
                <Badge variant={r.priority === "high" ? "destructive" : "outline"} className="capitalize shrink-0">{r.priority}</Badge>
              </div>
            ))}
            <Button variant="ghost" size="sm" className="w-full mt-1" asChild>
              <Link to="/employee/requests">View all requests <ArrowRight className="size-3.5" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mt-5">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="flex items-center gap-2"><DoorOpen className="size-4" /> Room status overview</CardTitle><CardDescription>{ROOMS.length} rooms across the property</CardDescription></CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(Object.entries(statusCounts) as [keyof typeof statusCounts, number][]).map(([status, count]) => (
                <div key={status} className="rounded-xl border border-border p-3 text-center">
                  <div className="font-display text-xl font-semibold">{count}</div>
                  <RoomStatusBadge status={status} className="mt-1.5" />
                </div>
              ))}
            </div>
            <Button variant="outline" size="sm" className="w-full mt-4" asChild>
              <Link to="/employee/rooms">Open full room grid <ArrowRight className="size-3.5" /></Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><PackageSearch className="size-4" /> Lost & found</CardTitle><CardDescription>{unclaimedLostFound.length} unclaimed items</CardDescription></CardHeader>
          <CardContent className="space-y-2.5">
            {unclaimedLostFound.slice(0, 3).map((i) => (
              <div key={i.id} className="flex items-center gap-2.5 text-sm">
                <Clock className="size-3.5 text-muted-foreground shrink-0" />
                <span className="truncate">{i.item}</span>
              </div>
            ))}
            <Button variant="ghost" size="sm" className="w-full mt-1" asChild>
              <Link to="/employee/lost-found">View register <ArrowRight className="size-3.5" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </EmployeePage>
  );
}
