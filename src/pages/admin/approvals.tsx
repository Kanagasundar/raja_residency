import * as React from "react";
import { toast } from "sonner";
import { Check, X, MessageSquareWarning, FileCheck2, Building2, ClipboardCheck, Search as SearchIcon } from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { EmptyState } from "@/components/common/empty-state";
import { ADMIN_PENDING_SUBMISSIONS, APPROVAL_HISTORY } from "@/data/admin";
import type { PendingSubmission } from "@/types";

const STATUS_VARIANT: Record<string, "warning" | "success" | "destructive" | "info"> = {
  pending: "warning",
  approved: "success",
  rejected: "destructive",
  "changes-requested": "info",
};

export default function AdminApprovalsPage() {
  const [submissions, setSubmissions] = React.useState(ADMIN_PENDING_SUBMISSIONS);
  const [selected, setSelected] = React.useState<PendingSubmission | null>(null);
  const [action, setAction] = React.useState<"approve" | "reject" | "changes" | null>(null);
  const [reason, setReason] = React.useState("");

  const pending = submissions.filter((s) => s.status === "pending" || s.status === "changes-requested");

  const openAction = (s: PendingSubmission, a: "approve" | "reject" | "changes") => {
    setSelected(s);
    setAction(a);
    setReason("");
  };

  const confirmAction = () => {
    if (!selected || !action) return;
    const nextStatus = action === "approve" ? "approved" : action === "reject" ? "rejected" : "changes-requested";
    setSubmissions((prev) => prev.map((s) => (s.id === selected.id ? { ...s, status: nextStatus, notes: reason || s.notes } : s)));
    toast.success(
      action === "approve" ? `${selected.propertyName} approved and published` :
      action === "reject" ? `${selected.propertyName} rejected` :
      `Changes requested for ${selected.propertyName}`
    );
    setSelected(null);
    setAction(null);
  };

  return (
    <AdminPage title="Property approvals" description="Review and moderate new property submissions">
      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">Pending review ({pending.length})</TabsTrigger>
          <TabsTrigger value="history">Approval history</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="mt-6 space-y-4">
          {pending.length === 0 ? (
            <EmptyState icon={ClipboardCheck} title="No pending submissions" description="All property submissions have been reviewed." />
          ) : (
            pending.map((s) => (
              <Card key={s.id}>
                <CardContent className="px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex items-center justify-center size-11 rounded-xl bg-primary/10 text-primary shrink-0"><Building2 className="size-5" /></div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium">{s.propertyName}</span>
                        <Badge variant="outline" className="text-[10px] capitalize">{s.type}</Badge>
                        <Badge variant={STATUS_VARIANT[s.status]} className="capitalize">{s.status.replace("-", " ")}</Badge>
                      </div>
                      <div className="text-sm text-muted-foreground mt-0.5">{s.city} · Submitted by {s.ownerName} · {s.submittedOn}</div>
                      <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                        {s.documentsSubmitted.map((d) => (
                          <span key={d} className="inline-flex items-center gap-1 text-[11px] text-muted-foreground bg-secondary/60 rounded-full px-2 py-1">
                            <FileCheck2 className="size-3" /> {d}
                          </span>
                        ))}
                      </div>
                      {s.notes && <div className="text-xs text-info mt-2 bg-info/10 rounded-lg px-2.5 py-1.5 inline-block">{s.notes}</div>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button size="sm" variant="outline" onClick={() => openAction(s, "changes")}><MessageSquareWarning className="size-3.5" /> Request changes</Button>
                    <Button size="sm" variant="destructive" onClick={() => openAction(s, "reject")}><X className="size-3.5" /> Reject</Button>
                    <Button size="sm" onClick={() => openAction(s, "approve")}><Check className="size-3.5" /> Approve</Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}

          <Card className="border-dashed">
            <CardContent className="px-5 py-6 flex items-center gap-3 text-sm text-muted-foreground">
              <SearchIcon className="size-4 shrink-0" />
              On-site inspection scheduling and photo verification tooling are planned for a future release — approvals are currently document-based.
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          <Card className="py-0">
            <CardContent className="px-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Property</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Reviewed by</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {APPROVAL_HISTORY.map((h) => (
                    <TableRow key={h.id}>
                      <TableCell className="font-medium">{h.propertyName}</TableCell>
                      <TableCell><Badge variant={STATUS_VARIANT[h.action]} className="capitalize">{h.action.replace("-", " ")}</Badge></TableCell>
                      <TableCell>{h.reviewedBy}</TableCell>
                      <TableCell className="text-muted-foreground">{h.reviewedOn}</TableCell>
                      <TableCell className="text-muted-foreground max-w-xs truncate">{h.reason ?? "—"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent>
          {selected && action && (
            <>
              <DialogHeader>
                <DialogTitle>
                  {action === "approve" ? "Approve" : action === "reject" ? "Reject" : "Request changes for"} {selected.propertyName}
                </DialogTitle>
                <DialogDescription>
                  {action === "approve" ? "This property will be published to the marketplace immediately." : "This will be sent to the property owner."}
                </DialogDescription>
              </DialogHeader>
              {action !== "approve" && (
                <div className="space-y-1.5">
                  <Label>Reason / notes for the owner</Label>
                  <Textarea rows={4} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Explain what needs to change..." />
                </div>
              )}
              <DialogFooter>
                <Button variant="outline" onClick={() => setSelected(null)}>Cancel</Button>
                <Button variant={action === "reject" ? "destructive" : "default"} onClick={confirmAction}>Confirm</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </AdminPage>
  );
}
