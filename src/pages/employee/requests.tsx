import * as React from "react";
import { toast } from "sonner";
import { Plus, Clock, Check, PlayCircle } from "lucide-react";
import { EmployeePage } from "@/components/employee/employee-page";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { EmptyState } from "@/components/common/empty-state";
import { GUEST_REQUESTS } from "@/data/employee-tasks";
import type { GuestRequest, RequestType } from "@/types";

const REQUEST_TYPES: RequestType[] = ["Extra towels", "Extra bed", "Room service", "Taxi booking", "Wake-up call", "Maintenance", "VIP request", "Special request"];

const PRIORITY_VARIANT: Record<string, "destructive" | "warning" | "outline"> = {
  high: "destructive",
  medium: "warning",
  low: "outline",
};

const STATUS_VARIANT: Record<string, "warning" | "info" | "success"> = {
  pending: "warning",
  "in-progress": "info",
  completed: "success",
};

export default function EmployeeRequestsPage() {
  const [requests, setRequests] = React.useState(GUEST_REQUESTS);
  const [filter, setFilter] = React.useState("all");
  const [createOpen, setCreateOpen] = React.useState(false);
  const [form, setForm] = React.useState({ type: REQUEST_TYPES[0], room: "", guest: "", details: "" });

  const filtered = requests.filter((r) => filter === "all" || r.status === filter);

  const advance = (r: GuestRequest) => {
    const next: GuestRequest["status"] = r.status === "pending" ? "in-progress" : "completed";
    setRequests((prev) => prev.map((x) => (x.id === r.id ? { ...x, status: next } : x)));
    toast.success(`Request marked ${next.replace("-", " ")}`);
  };

  const createRequest = () => {
    if (!form.room || !form.guest) {
      toast.error("Room number and guest name are required");
      return;
    }
    setRequests((prev) => [
      { id: `gr-${Date.now()}`, type: form.type, roomNumber: form.room, guestName: form.guest, details: form.details || "No additional details", priority: "medium", status: "pending", requestedAt: "Just now" },
      ...prev,
    ]);
    toast.success("Guest request logged");
    setCreateOpen(false);
    setForm({ type: REQUEST_TYPES[0], room: "", guest: "", details: "" });
  };

  return (
    <EmployeePage
      title="Guest requests"
      description="Track and fulfil requests from guests"
      actions={
        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogTrigger asChild><Button size="sm"><Plus className="size-3.5" /> Log request</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Log a guest request</DialogTitle>
              <DialogDescription>Create a new request on behalf of a guest</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>Request type</Label>
                <Select value={form.type} onValueChange={(v) => setForm((f) => ({ ...f, type: v as RequestType }))}>
                  <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {REQUEST_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5"><Label>Room number</Label><Input value={form.room} onChange={(e) => setForm((f) => ({ ...f, room: e.target.value }))} placeholder="e.g. 204" /></div>
                <div className="space-y-1.5"><Label>Guest name</Label><Input value={form.guest} onChange={(e) => setForm((f) => ({ ...f, guest: e.target.value }))} placeholder="e.g. Priya Nair" /></div>
              </div>
              <div className="space-y-1.5">
                <Label>Details</Label>
                <Textarea rows={3} value={form.details} onChange={(e) => setForm((f) => ({ ...f, details: e.target.value }))} placeholder="Any specifics..." />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
              <Button onClick={createRequest}>Log request</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      }
    >
      <Tabs value={filter} onValueChange={setFilter} className="mb-6">
        <TabsList>
          <TabsTrigger value="all">All ({requests.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({requests.filter((r) => r.status === "pending").length})</TabsTrigger>
          <TabsTrigger value="in-progress">In progress ({requests.filter((r) => r.status === "in-progress").length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({requests.filter((r) => r.status === "completed").length})</TabsTrigger>
        </TabsList>
      </Tabs>

      {filtered.length === 0 ? (
        <EmptyState icon={Clock} title="No requests here" />
      ) : (
        <div className="space-y-3">
          {filtered.map((r) => (
            <Card key={r.id} className="py-4">
              <CardContent className="px-4 flex items-center justify-between gap-3 flex-wrap">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-sm">{r.type}</span>
                    <Badge variant={PRIORITY_VARIANT[r.priority]} className="capitalize text-[10px]">{r.priority}</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">Room {r.roomNumber} · {r.guestName} · {r.requestedAt}</div>
                  <div className="text-sm text-muted-foreground mt-1">{r.details}</div>
                  {r.assignedTo && <div className="text-xs text-muted-foreground mt-1">Assigned to {r.assignedTo}</div>}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant={STATUS_VARIANT[r.status]} className="capitalize">{r.status.replace("-", " ")}</Badge>
                  {r.status !== "completed" && (
                    <Button size="sm" variant="outline" onClick={() => advance(r)}>
                      {r.status === "pending" ? <PlayCircle className="size-3.5" /> : <Check className="size-3.5" />}
                      {r.status === "pending" ? "Start" : "Complete"}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </EmployeePage>
  );
}
