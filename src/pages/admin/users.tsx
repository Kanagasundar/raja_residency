import * as React from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Search, History, Ban, CheckCircle2 } from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PLATFORM_USERS } from "@/data/admin-users";
import type { PlatformUser } from "@/types";

const ROLES: PlatformUser["role"][] = ["Guest", "Owner", "Employee", "Support Agent", "Administrator"];
const STATUS_VARIANT: Record<string, "success" | "destructive" | "outline"> = { active: "success", suspended: "destructive", invited: "outline" };

export default function AdminUsersPage() {
  const [users, setUsers] = React.useState(PLATFORM_USERS);
  const [query, setQuery] = React.useState("");

  const toggleSuspend = (u: PlatformUser) => {
    const next = u.status === "suspended" ? "active" : "suspended";
    setUsers((prev) => prev.map((x) => (x.id === u.id ? { ...x, status: next } : x)));
    toast.success(next === "suspended" ? `${u.name} suspended` : `${u.name} reactivated`);
  };

  return (
    <AdminPage
      title="Users"
      description={`${users.length} accounts across the platform`}
      actions={<Button variant="outline" size="sm" asChild><Link to="/admin/audit-logs"><History className="size-3.5" /> View activity logs</Link></Button>}
    >
      <div className="relative max-w-sm mb-6">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input placeholder="Search users..." className="pl-10" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      <Tabs defaultValue="Guest">
        <TabsList className="flex-wrap h-auto">
          {ROLES.map((r) => (
            <TabsTrigger key={r} value={r}>{r}s ({users.filter((u) => u.role === r).length})</TabsTrigger>
          ))}
        </TabsList>
        {ROLES.map((role) => {
          const filtered = users.filter((u) => u.role === role && u.name.toLowerCase().includes(query.toLowerCase()));
          return (
            <TabsContent key={role} value={role} className="mt-6">
              <Card className="py-0">
                <CardContent className="px-0 overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Joined</TableHead>
                        <TableHead>Last active</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filtered.map((u) => (
                        <TableRow key={u.id}>
                          <TableCell>
                            <div className="flex items-center gap-2.5">
                              <Avatar className="size-8"><AvatarFallback>{u.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}</AvatarFallback></Avatar>
                              <span className="font-medium">{u.name}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">{u.email}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">{u.joinedOn}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">{u.lastActive}</TableCell>
                          <TableCell><Badge variant={STATUS_VARIANT[u.status]} className="capitalize">{u.status}</Badge></TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm" onClick={() => toggleSuspend(u)}>
                              {u.status === "suspended" ? <CheckCircle2 className="size-3.5" /> : <Ban className="size-3.5" />}
                              {u.status === "suspended" ? "Reactivate" : "Suspend"}
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          );
        })}
      </Tabs>
    </AdminPage>
  );
}
