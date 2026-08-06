import * as React from "react";
import { toast } from "sonner";
import { Wrench, Plus, AlertOctagon, CheckCircle2, ListTodo, Boxes, CalendarDays } from "lucide-react";
import { EmployeePage } from "@/components/employee/employee-page";
import { KpiCard } from "@/components/owner/kpi-card";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
import { EmptyState } from "@/components/common/empty-state";
import { MAINTENANCE_TASKS } from "@/data/employee-tasks";
import type { MaintenanceTask } from "@/types";

const CATEGORIES: MaintenanceTask["category"][] = ["Electrical", "Plumbing", "AC/HVAC", "Furniture", "IT/Wifi", "Other"];
const PRIORITY_VARIANT: Record<string, "destructive" | "warning" | "outline"> = { urgent: "destructive", high: "destructive", medium: "warning", low: "outline" };

export default function EmployeeMaintenancePage() {
  const [tasks, setTasks] = React.useState(MAINTENANCE_TASKS);
  const [createOpen, setCreateOpen] = React.useState(false);
  const [form, setForm] = React.useState({ location: "", category: CATEGORIES[0], issue: "" });

  const open = tasks.filter((t) => t.status === "open");
  const inProgress = tasks.filter((t) => t.status === "in-progress");
  const completed = tasks.filter((t) => t.status === "completed");

  const advance = (t: MaintenanceTask) => {
    const next: MaintenanceTask["status"] = t.status === "open" ? "in-progress" : "completed";
    setTasks((prev) => prev.map((x) => (x.id === t.id ? { ...x, status: next, completedAt: next === "completed" ? "Just now" : x.completedAt } : x)));
    toast.success(`Task marked ${next.replace("-", " ")}`);
  };

  const createTask = () => {
    if (!form.location || !form.issue) {
      toast.error("Location and issue description are required");
      return;
    }
    setTasks((prev) => [
      { id: `mt-${Date.now()}`, location: form.location, category: form.category, issue: form.issue, assignedTo: "Imran Sheikh", status: "open", priority: "medium", reportedAt: "Just now", reportedBy: "Front Desk" },
      ...prev,
    ]);
    toast.success("Maintenance task logged");
    setCreateOpen(false);
    setForm({ location: "", category: CATEGORIES[0], issue: "" });
  };

  return (
    <EmployeePage
      title="Maintenance"
      description="Track and resolve property issues"
      actions={
        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogTrigger asChild><Button size="sm"><Plus className="size-3.5" /> Report issue</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Report a maintenance issue</DialogTitle>
              <DialogDescription>This will be routed to the engineering team</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-1.5"><Label>Location</Label><Input value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} placeholder="e.g. Room 210" /></div>
              <div className="space-y-1.5">
                <Label>Category</Label>
                <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v as MaintenanceTask["category"] }))}>
                  <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                  <SelectContent>{CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5"><Label>Issue description</Label><Textarea rows={3} value={form.issue} onChange={(e) => setForm((f) => ({ ...f, issue: e.target.value }))} /></div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
              <Button onClick={createTask}>Submit</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      }
    >
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <KpiCard label="Open tasks" value={String(open.length)} icon={AlertOctagon} tone="warning" />
        <KpiCard label="In progress" value={String(inProgress.length)} icon={ListTodo} tone="info" />
        <KpiCard label="Completed this month" value={String(completed.length)} icon={CheckCircle2} tone="primary" />
      </div>

      <Tabs defaultValue="open">
        <TabsList>
          <TabsTrigger value="open">Open & in progress</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="assets">Assets</TabsTrigger>
          <TabsTrigger value="calendar">Calendar</TabsTrigger>
        </TabsList>

        <TabsContent value="open" className="mt-6 space-y-3">
          {[...open, ...inProgress].length === 0 ? (
            <EmptyState icon={Wrench} title="No open issues" />
          ) : (
            [...open, ...inProgress].map((t) => (
              <Card key={t.id} className="py-4">
                <CardContent className="px-4 flex items-center justify-between gap-3 flex-wrap">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-sm">{t.location}</span>
                      <Badge variant="outline" className="text-[10px]">{t.category}</Badge>
                      <Badge variant={PRIORITY_VARIANT[t.priority]} className="capitalize text-[10px]">{t.priority}</Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">{t.issue}</div>
                    <div className="text-xs text-muted-foreground mt-1">Assigned to {t.assignedTo} · Reported {t.reportedAt} by {t.reportedBy}</div>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => advance(t)}>
                    {t.status === "open" ? "Start work" : "Mark complete"}
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="completed" className="mt-6">
          <Card className="py-0">
            <CardContent className="px-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Location</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Issue</TableHead>
                    <TableHead>Assigned to</TableHead>
                    <TableHead>Completed</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {completed.map((t) => (
                    <TableRow key={t.id}>
                      <TableCell className="font-medium">{t.location}</TableCell>
                      <TableCell><Badge variant="outline">{t.category}</Badge></TableCell>
                      <TableCell className="text-muted-foreground max-w-xs truncate">{t.issue}</TableCell>
                      <TableCell>{t.assignedTo}</TableCell>
                      <TableCell className="text-muted-foreground">{t.completedAt}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assets" className="mt-6">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="px-6 py-10 text-center">
              <div className="flex items-center justify-center size-14 rounded-2xl bg-primary/10 text-primary mx-auto mb-4"><Boxes className="size-6" /></div>
              <h3 className="font-display text-xl font-semibold">Asset tracking coming soon</h3>
              <p className="text-muted-foreground max-w-md mx-auto mt-2 text-sm">
                Track equipment, warranties and service schedules for HVAC units, appliances and furniture across the property.
              </p>
              <Badge variant="soft" className="mt-4">In development</Badge>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar" className="mt-6">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="px-6 py-10 text-center">
              <div className="flex items-center justify-center size-14 rounded-2xl bg-primary/10 text-primary mx-auto mb-4"><CalendarDays className="size-6" /></div>
              <h3 className="font-display text-xl font-semibold">Maintenance calendar coming soon</h3>
              <p className="text-muted-foreground max-w-md mx-auto mt-2 text-sm">
                Schedule preventive maintenance and see upcoming service dates in a calendar view.
              </p>
              <Badge variant="soft" className="mt-4">In development</Badge>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </EmployeePage>
  );
}
