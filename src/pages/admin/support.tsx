import * as React from "react";
import { MessageCircle, AlertTriangle, BookOpen, CheckCircle2 } from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { KpiCard } from "@/components/owner/kpi-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { TICKETS } from "@/data/tickets";
import type { SupportTicket } from "@/types";

const STATUS_VARIANT: Record<string, "warning" | "info" | "success" | "outline"> = {
  open: "warning",
  "in-progress": "info",
  resolved: "success",
  closed: "outline",
};
const PRIORITY_VARIANT: Record<string, "destructive" | "warning" | "outline"> = { urgent: "destructive", high: "destructive", medium: "warning", low: "outline" };

export default function AdminSupportPage() {
  const [selected, setSelected] = React.useState<SupportTicket | null>(null);
  const open = TICKETS.filter((t) => t.status === "open");
  const inProgress = TICKETS.filter((t) => t.status === "in-progress");
  const resolved = TICKETS.filter((t) => t.status === "resolved" || t.status === "closed");
  const escalated = TICKETS.filter((t) => t.priority === "urgent" || t.priority === "high");

  return (
    <AdminPage title="Support" description="Platform-wide ticket queue and escalations">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Open tickets" value={String(open.length)} icon={MessageCircle} tone="warning" />
        <KpiCard label="In progress" value={String(inProgress.length)} icon={MessageCircle} tone="info" />
        <KpiCard label="Escalations" value={String(escalated.length)} icon={AlertTriangle} tone="accent" />
        <KpiCard label="Resolved" value={String(resolved.length)} icon={CheckCircle2} tone="primary" />
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All tickets</TabsTrigger>
          <TabsTrigger value="escalated">Escalations</TabsTrigger>
          <TabsTrigger value="resolved">Resolved</TabsTrigger>
          <TabsTrigger value="kb">Knowledge base</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6 space-y-2.5">
          {TICKETS.map((t) => <TicketRow key={t.id} ticket={t} onSelect={setSelected} />)}
        </TabsContent>
        <TabsContent value="escalated" className="mt-6 space-y-2.5">
          {escalated.map((t) => <TicketRow key={t.id} ticket={t} onSelect={setSelected} />)}
        </TabsContent>
        <TabsContent value="resolved" className="mt-6 space-y-2.5">
          {resolved.map((t) => <TicketRow key={t.id} ticket={t} onSelect={setSelected} />)}
        </TabsContent>
        <TabsContent value="kb" className="mt-6">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="px-6 py-10 text-center">
              <BookOpen className="size-8 text-primary mx-auto mb-3" />
              <div className="font-medium">Knowledge base editor</div>
              <p className="text-sm text-muted-foreground mt-1">Manage help-centre articles guests and owners see in-app — coming soon.</p>
              <Badge variant="soft" className="mt-3">In development</Badge>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent side="right" className="sm:max-w-md">
          {selected && (
            <>
              <SheetHeader><SheetTitle>{selected.subject}</SheetTitle></SheetHeader>
              <div className="px-5 flex items-center gap-2 mb-2">
                <Badge variant={STATUS_VARIANT[selected.status]} className="capitalize">{selected.status.replace("-", " ")}</Badge>
                <Badge variant={PRIORITY_VARIANT[selected.priority]} className="capitalize">{selected.priority}</Badge>
              </div>
              <div className="px-5 space-y-4 overflow-y-auto flex-1">
                {selected.messages.map((m, i) => (
                  <div key={i} className={m.isOwner ? "" : "text-right"}>
                    <div className={`inline-block max-w-[85%] rounded-2xl px-4 py-2.5 text-sm text-left ${m.isOwner ? "bg-secondary" : "bg-primary text-primary-foreground"}`}>
                      {m.body}
                    </div>
                    <div className="text-[11px] text-muted-foreground mt-1">{m.author} · {m.time}</div>
                  </div>
                ))}
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </AdminPage>
  );
}

function TicketRow({ ticket, onSelect }: { ticket: SupportTicket; onSelect: (t: SupportTicket) => void }) {
  return (
    <Card className="py-4 cursor-pointer" onClick={() => onSelect(ticket)}>
      <CardContent className="px-4 flex items-center justify-between gap-3 flex-wrap">
        <div className="min-w-0">
          <div className="font-medium text-sm">{ticket.subject}</div>
          <div className="text-xs text-muted-foreground mt-0.5">{ticket.category} {ticket.property ? `· ${ticket.property}` : ""} · Updated {ticket.updatedOn}</div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Badge variant={PRIORITY_VARIANT[ticket.priority]} className="capitalize">{ticket.priority}</Badge>
          <Badge variant={STATUS_VARIANT[ticket.status]} className="capitalize">{ticket.status.replace("-", " ")}</Badge>
        </div>
      </CardContent>
    </Card>
  );
}
