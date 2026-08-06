import * as React from "react";
import { toast } from "sonner";
import { Plus, PackageSearch } from "lucide-react";
import { EmployeePage } from "@/components/employee/employee-page";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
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
import { LOST_FOUND_ITEMS } from "@/data/employee-tasks";
import { CURRENT_EMPLOYEE } from "@/data/employee";
import type { LostFoundItem } from "@/types";

const STATUS_VARIANT: Record<string, "warning" | "info" | "success"> = {
  unclaimed: "warning",
  matched: "info",
  returned: "success",
};

export default function EmployeeLostFoundPage() {
  const [items, setItems] = React.useState(LOST_FOUND_ITEMS);
  const [createOpen, setCreateOpen] = React.useState(false);
  const [form, setForm] = React.useState({ item: "", location: "", category: "Personal item" });

  const markReturned = (item: LostFoundItem) => {
    setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, status: "returned", storageLocation: "Returned to guest" } : i)));
    toast.success(`${item.item} marked as returned`);
  };

  const logItem = () => {
    if (!form.item || !form.location) {
      toast.error("Item description and location are required");
      return;
    }
    setItems((prev) => [
      { id: `lf-${Date.now()}`, item: form.item, category: form.category, foundLocation: form.location, foundDate: "Today", foundBy: CURRENT_EMPLOYEE.name, status: "unclaimed", storageLocation: "Lost & found locker" },
      ...prev,
    ]);
    toast.success("Item logged in lost & found register");
    setCreateOpen(false);
    setForm({ item: "", location: "", category: "Personal item" });
  };

  return (
    <EmployeePage
      title="Lost & found"
      description="Item register and claim tracking"
      actions={
        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogTrigger asChild><Button size="sm"><Plus className="size-3.5" /> Log item</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Log a found item</DialogTitle>
              <DialogDescription>Add a new item to the lost &amp; found register</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-1.5"><Label>Item description</Label><Input value={form.item} onChange={(e) => setForm((f) => ({ ...f, item: e.target.value }))} placeholder="e.g. Grey wool scarf" /></div>
              <div className="space-y-1.5"><Label>Found location</Label><Input value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} placeholder="e.g. Room 210" /></div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
              <Button onClick={logItem}>Log item</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      }
    >
      {items.length === 0 ? (
        <EmptyState icon={PackageSearch} title="No items logged" />
      ) : (
        <Card className="py-0">
          <CardContent className="px-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Found location</TableHead>
                  <TableHead>Found date</TableHead>
                  <TableHead>Guest</TableHead>
                  <TableHead>Storage</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((i) => (
                  <TableRow key={i.id}>
                    <TableCell className="font-medium">{i.item}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{i.foundLocation}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{i.foundDate}</TableCell>
                    <TableCell className="text-sm">{i.guestName ?? "—"}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{i.storageLocation}</TableCell>
                    <TableCell><Badge variant={STATUS_VARIANT[i.status]} className="capitalize">{i.status}</Badge></TableCell>
                    <TableCell className="text-right">
                      {i.status !== "returned" && (
                        <Button size="sm" variant="ghost" onClick={() => markReturned(i)}>Mark returned</Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </EmployeePage>
  );
}
