import * as React from "react";
import { toast } from "sonner";
import { Sparkles, Plus, User } from "lucide-react";
import { EmployeePage } from "@/components/employee/employee-page";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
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
import { Label } from "@/components/ui/label";
import { EmptyState } from "@/components/common/empty-state";
import { HOUSEKEEPING_TASKS } from "@/data/employee-tasks";
import { STAFF } from "@/data/staff";
import type { HousekeepingTask } from "@/types";

const COLUMNS: { key: HousekeepingTask["status"]; label: string }[] = [
  { key: "pending", label: "Pending" },
  { key: "in-progress", label: "In progress" },
  { key: "completed", label: "Completed" },
  { key: "verified", label: "Verified" },
];

const PRIORITY_VARIANT: Record<string, "destructive" | "warning" | "outline"> = {
  high: "destructive",
  medium: "warning",
  low: "outline",
};

const HOUSEKEEPING_STAFF = STAFF.filter((s) => s.role === "Housekeeping" || s.role === "Manager");

export default function EmployeeHousekeepingPage() {
  const [tasks, setTasks] = React.useState(HOUSEKEEPING_TASKS);
  const [newRoom, setNewRoom] = React.useState("");
  const [newStaff, setNewStaff] = React.useState(HOUSEKEEPING_STAFF[0]?.name ?? "");
  const [createOpen, setCreateOpen] = React.useState(false);

  const advance = (task: HousekeepingTask) => {
    const order: HousekeepingTask["status"][] = ["pending", "in-progress", "completed", "verified"];
    const idx = order.indexOf(task.status);
    if (idx === order.length - 1) return;
    const nextStatus = order[idx + 1];
    setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, status: nextStatus } : t)));
    toast.success(`Room ${task.roomNumber} moved to ${nextStatus.replace("-", " ")}`);
  };

  const createTask = () => {
    if (!newRoom) {
      toast.error("Enter a room number");
      return;
    }
    setTasks((prev) => [
      { id: `hk-${Date.now()}`, roomNumber: newRoom, type: "Standard cleaning", assignedTo: newStaff, status: "pending", priority: "medium" },
      ...prev,
    ]);
    toast.success(`Cleaning task created for room ${newRoom}`);
    setNewRoom("");
    setCreateOpen(false);
  };

  const history = tasks.filter((t) => t.status === "completed" || t.status === "verified");

  return (
    <EmployeePage
      title="Housekeeping"
      description="Cleaning queue across all rooms"
      actions={
        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogTrigger asChild><Button size="sm"><Plus className="size-3.5" /> New task</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create cleaning task</DialogTitle>
              <DialogDescription>Assign a housekeeping task to a room</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>Room number</Label>
                <input
                  className="flex h-11 w-full rounded-xl border border-input bg-card px-4 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                  placeholder="e.g. 210"
                  value={newRoom}
                  onChange={(e) => setNewRoom(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Assign to</Label>
                <Select value={newStaff} onValueChange={setNewStaff}>
                  <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {HOUSEKEEPING_STAFF.map((s) => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
              <Button onClick={createTask}>Create task</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      }
    >
      <Tabs defaultValue="board">
        <TabsList>
          <TabsTrigger value="board">Cleaning queue</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="board" className="mt-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COLUMNS.map((col) => {
              const colTasks = tasks.filter((t) => t.status === col.key);
              return (
                <div key={col.key}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-sm font-semibold">{col.label}</div>
                    <Badge variant="outline">{colTasks.length}</Badge>
                  </div>
                  <div className="space-y-3">
                    {colTasks.map((t) => (
                      <Card key={t.id} className="py-3.5">
                        <CardContent className="px-3.5 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-display font-semibold">Room {t.roomNumber}</span>
                            <Badge variant={PRIORITY_VARIANT[t.priority]} className="capitalize text-[10px]">{t.priority}</Badge>
                          </div>
                          <div className="text-xs text-muted-foreground">{t.type}</div>
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <User className="size-3" /> {t.assignedTo}
                          </div>
                          {t.notes && <div className="text-[11px] text-muted-foreground bg-secondary/50 rounded-lg p-2">{t.notes}</div>}
                          {col.key !== "verified" && (
                            <Button size="sm" variant="outline" className="w-full" onClick={() => advance(t)}>
                              Mark as {COLUMNS[COLUMNS.findIndex((c) => c.key === col.key) + 1].label}
                            </Button>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                    {colTasks.length === 0 && (
                      <div className="text-xs text-muted-foreground text-center py-6 rounded-xl border border-dashed border-border">Nothing here</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          {history.length === 0 ? (
            <EmptyState icon={Sparkles} title="No completed tasks yet" />
          ) : (
            <Card className="py-0">
              <CardContent className="px-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Room</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Assigned to</TableHead>
                      <TableHead>Started</TableHead>
                      <TableHead>Completed</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {history.map((t) => (
                      <TableRow key={t.id}>
                        <TableCell className="font-medium">{t.roomNumber}</TableCell>
                        <TableCell>{t.type}</TableCell>
                        <TableCell>{t.assignedTo}</TableCell>
                        <TableCell className="text-muted-foreground">{t.startedAt ?? "—"}</TableCell>
                        <TableCell className="text-muted-foreground">{t.completedAt ?? "—"}</TableCell>
                        <TableCell><Badge variant={t.status === "verified" ? "success" : "outline"} className="capitalize">{t.status}</Badge></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </EmployeePage>
  );
}
