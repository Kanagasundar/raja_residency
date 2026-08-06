import * as React from "react";
import { Search, History } from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EmptyState } from "@/components/common/empty-state";
import { AUDIT_LOGS } from "@/data/admin-logs";

const CATEGORY_VARIANT: Record<string, "info" | "success" | "warning" | "destructive" | "outline" | "secondary"> = {
  login: "outline",
  property: "info",
  booking: "secondary",
  refund: "warning",
  user: "destructive",
  settings: "success",
};

export default function AdminAuditLogsPage() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("all");

  const filtered = AUDIT_LOGS.filter((l) => {
    const matchesQuery = l.actor.toLowerCase().includes(query.toLowerCase()) || l.action.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "all" || l.category === category;
    return matchesQuery && matchesCategory;
  });

  return (
    <AdminPage title="Audit logs" description="Every important system and admin action">
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input placeholder="Search by actor or action..." className="pl-10" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-52"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            <SelectItem value="login">Login history</SelectItem>
            <SelectItem value="property">Property changes</SelectItem>
            <SelectItem value="booking">Booking changes</SelectItem>
            <SelectItem value="refund">Refund history</SelectItem>
            <SelectItem value="user">User actions</SelectItem>
            <SelectItem value="settings">Settings changes</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={History} title="No matching activity" />
      ) : (
        <Card className="py-0">
          <CardContent className="px-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Actor</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Target</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>IP address</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((l) => (
                  <TableRow key={l.id}>
                    <TableCell className="font-medium">{l.actor}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{l.actorRole}</TableCell>
                    <TableCell className="text-sm">{l.action}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{l.target ?? "—"}</TableCell>
                    <TableCell><Badge variant={CATEGORY_VARIANT[l.category]} className="capitalize">{l.category}</Badge></TableCell>
                    <TableCell className="text-sm text-muted-foreground whitespace-nowrap">{l.time}</TableCell>
                    <TableCell className="text-xs text-muted-foreground font-mono">{l.ipAddress ?? "—"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </AdminPage>
  );
}
