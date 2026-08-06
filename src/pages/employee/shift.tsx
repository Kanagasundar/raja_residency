import * as React from "react";
import { toast } from "sonner";
import { Clock, CalendarClock, ClipboardCheck, Users2, MessageSquareText } from "lucide-react";
import { EmployeePage } from "@/components/employee/employee-page";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { CURRENT_EMPLOYEE, EMPLOYEE_PROPERTY } from "@/data/employee";
import { STAFF } from "@/data/staff";

const HANDOVER_NOTES = [
  { author: "Ravi Teja", shift: "Night shift", time: "6:00 AM", note: "Room 308 guest reported TV remote issue — logged with maintenance. Room 401 VIP arriving today, requested decoration by 6 PM." },
  { author: "Farhan Ali Khan", shift: "Evening shift", time: "10:00 PM (yesterday)", note: "All late check-ins processed smoothly. Room 210 tap leak reported, engineering to check first thing tomorrow." },
];

const DEFAULT_TASKS = [
  { id: "t1", label: "Review today's arrivals list and prepare welcome kits", done: true },
  { id: "t2", label: "Confirm VIP room (401) decoration with housekeeping", done: false },
  { id: "t3", label: "Follow up on Room 210 plumbing issue", done: false },
  { id: "t4", label: "Update handover notes before shift ends", done: false },
  { id: "t5", label: "Restock front desk stationery", done: true },
];

const TEAM_ON_SHIFT = STAFF.filter((s) => s.status === "active").slice(0, 5);

export default function EmployeeShiftPage() {
  const [tasks, setTasks] = React.useState(DEFAULT_TASKS);
  const [note, setNote] = React.useState("");

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const completedCount = tasks.filter((t) => t.done).length;

  return (
    <EmployeePage title="Shift" description="Your current shift, handover notes and daily tasks">
      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Clock className="size-4 text-primary" /> Current shift</CardTitle>
              <CardDescription>{EMPLOYEE_PROPERTY?.name}</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <Avatar className="size-12"><AvatarFallback>{CURRENT_EMPLOYEE.initials}</AvatarFallback></Avatar>
                <div>
                  <div className="font-medium">{CURRENT_EMPLOYEE.name}</div>
                  <div className="text-sm text-muted-foreground">{CURRENT_EMPLOYEE.role}</div>
                </div>
              </div>
              <Badge variant="soft" className="text-sm"><CalendarClock className="size-3.5" /> {CURRENT_EMPLOYEE.shift} shift · 6:00 AM – 2:00 PM</Badge>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><ClipboardCheck className="size-4 text-success" /> Daily task checklist</CardTitle>
              <CardDescription>{completedCount} of {tasks.length} completed</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {tasks.map((t) => (
                <label key={t.id} className="flex items-center gap-3 cursor-pointer">
                  <Checkbox checked={t.done} onCheckedChange={() => toggleTask(t.id)} />
                  <span className={t.done ? "text-sm text-muted-foreground line-through" : "text-sm"}>{t.label}</span>
                </label>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><MessageSquareText className="size-4 text-accent" /> Handover notes</CardTitle>
              <CardDescription>From the previous shifts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {HANDOVER_NOTES.map((n, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                    <span className="font-medium text-foreground">{n.author} · {n.shift}</span>
                    <span>{n.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{n.note}</p>
                  {i < HANDOVER_NOTES.length - 1 && <Separator className="mt-4" />}
                </div>
              ))}
              <Separator />
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground">Add a note for the next shift</label>
                <Textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="What should the next shift know?" />
                <Button
                  size="sm"
                  onClick={() => {
                    if (!note.trim()) return;
                    toast.success("Handover note added");
                    setNote("");
                  }}
                >
                  Add note
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><Users2 className="size-4" /> Team on shift</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {TEAM_ON_SHIFT.map((s) => (
                <div key={s.id} className="flex items-center gap-2.5">
                  <Avatar className="size-8"><AvatarFallback>{s.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}</AvatarFallback></Avatar>
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{s.name}</div>
                    <div className="text-xs text-muted-foreground">{s.role}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="px-5 py-8 text-center">
              <ClipboardCheck className="size-8 text-primary mx-auto mb-3" />
              <div className="font-medium text-sm">Attendance tracking</div>
              <p className="text-xs text-muted-foreground mt-1">Clock-in/out and attendance history coming soon.</p>
              <Badge variant="soft" className="mt-3">In development</Badge>
            </CardContent>
          </Card>
        </div>
      </div>
    </EmployeePage>
  );
}
