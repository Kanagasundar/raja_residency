import * as React from "react";
import { toast } from "sonner";
import { Boxes, AlertTriangle, Plus, Search } from "lucide-react";
import { EmployeePage } from "@/components/employee/employee-page";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { INVENTORY_ITEMS } from "@/data/employee-tasks";

const STATUS_VARIANT: Record<string, "success" | "warning" | "destructive"> = {
  ok: "success",
  low: "warning",
  critical: "destructive",
};

export default function EmployeeInventoryPage() {
  const [items, setItems] = React.useState(INVENTORY_ITEMS);
  const [query, setQuery] = React.useState("");

  const filtered = items.filter((i) => i.name.toLowerCase().includes(query.toLowerCase()));
  const criticalItems = items.filter((i) => i.status === "critical");

  const restock = (id: string) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, currentStock: i.minThreshold + 20, status: "ok" } : i)));
    toast.success("Restock request sent to procurement");
  };

  return (
    <EmployeePage title="Inventory" description="Housekeeping and supply stock levels">
      {criticalItems.length > 0 && (
        <Alert variant="destructive" className="mb-6">
          <AlertTriangle />
          <AlertTitle>{criticalItems.length} item{criticalItems.length > 1 ? "s" : ""} critically low</AlertTitle>
          <AlertDescription>{criticalItems.map((i) => i.name).join(", ")} need restocking soon.</AlertDescription>
        </Alert>
      )}

      <div className="relative max-w-sm mb-6">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input placeholder="Search inventory..." className="pl-10" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      <Card className="py-0">
        <CardContent className="px-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Current stock</TableHead>
                <TableHead>Min. threshold</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((i) => (
                <TableRow key={i.id}>
                  <TableCell className="font-medium flex items-center gap-2"><Boxes className="size-3.5 text-muted-foreground" /> {i.name}</TableCell>
                  <TableCell><Badge variant="outline">{i.category}</Badge></TableCell>
                  <TableCell>{i.currentStock} {i.unit}</TableCell>
                  <TableCell className="text-muted-foreground">{i.minThreshold} {i.unit}</TableCell>
                  <TableCell><Badge variant={STATUS_VARIANT[i.status]} className="capitalize">{i.status}</Badge></TableCell>
                  <TableCell className="text-right">
                    {i.status !== "ok" && (
                      <Button size="sm" variant="outline" onClick={() => restock(i.id)}><Plus className="size-3.5" /> Restock</Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </EmployeePage>
  );
}
