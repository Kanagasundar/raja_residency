import * as React from "react";
import { toast } from "sonner";
import { Search, ClipboardList, TrendingUp } from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { STAFF, ROLE_PERMISSIONS } from "@/data/staff";

const STATUS_VARIANT: Record<string, "success" | "outline" | "destructive"> = {
  active: "success",
  invited: "outline",
  suspended: "destructive",
};

export default function AdminEmployeesPage() {
  const [query, setQuery] = React.useState("");
  const [roleFilter, setRoleFilter] = React.useState("all");
  const [assignments, setAssignments] = React.useState<Record<string, string>>({});

  const filtered = STAFF.filter((s) => {
    const matchesQuery = s.name.toLowerCase().includes(query.toLowerCase());
    const matchesRole = roleFilter === "all" || s.role === roleFilter;
    return matchesQuery && matchesRole;
  });

  const properties = Array.from(new Set(STAFF.map((s) => s.property)));

  return (
    <AdminPage title="Employees" description={`${STAFF.length} employees across the platform`}>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input placeholder="Search employees..." className="pl-10" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <Select value={roleFilter} onValueChange={setRoleFilter}>
          <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All roles</SelectItem>
            {Object.keys(ROLE_PERMISSIONS).map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <Card className="py-0">
        <CardContent className="px-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Property assignment</TableHead>
                <TableHead>Shift</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((s) => (
                <TableRow key={s.id}>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <Avatar className="size-8"><AvatarFallback>{s.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}</AvatarFallback></Avatar>
                      <div>
                        <div className="font-medium">{s.name}</div>
                        <div className="text-xs text-muted-foreground">{s.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell><Badge variant="outline">{s.role}</Badge></TableCell>
                  <TableCell>
                    <Select
                      value={assignments[s.id] ?? s.property}
                      onValueChange={(v) => {
                        setAssignments((prev) => ({ ...prev, [s.id]: v }));
                        toast.success(`${s.name} reassigned to ${v}`);
                      }}
                    >
                      <SelectTrigger size="sm" className="w-44"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {properties.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-sm">{s.shift}</TableCell>
                  <TableCell><Badge variant={STATUS_VARIANT[s.status]} className="capitalize">{s.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid sm:grid-cols-2 gap-4 mt-6">
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="px-6 py-8 text-center">
            <ClipboardList className="size-7 text-primary mx-auto mb-3" />
            <div className="font-medium text-sm">Attendance tracking</div>
            <p className="text-xs text-muted-foreground mt-1">Clock-in/out history across all properties — coming soon.</p>
            <Badge variant="soft" className="mt-3">In development</Badge>
          </CardContent>
        </Card>
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="px-6 py-8 text-center">
            <TrendingUp className="size-7 text-primary mx-auto mb-3" />
            <div className="font-medium text-sm">Performance reviews</div>
            <p className="text-xs text-muted-foreground mt-1">Guest-rating-linked performance scoring — coming soon.</p>
            <Badge variant="soft" className="mt-3">In development</Badge>
          </CardContent>
        </Card>
      </div>
    </AdminPage>
  );
}
