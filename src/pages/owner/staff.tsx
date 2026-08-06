import * as React from "react";
import { toast } from "sonner";
import { Plus, Mail, Phone, Search, ShieldCheck, Users2 } from "lucide-react";
import { OwnerPage } from "@/components/owner/owner-page";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { STAFF, ROLE_PERMISSIONS } from "@/data/staff";

const STATUS_VARIANT: Record<string, "success" | "outline" | "destructive"> = {
  active: "success",
  invited: "outline",
  suspended: "destructive",
};

export default function OwnerStaffPage() {
  const [query, setQuery] = React.useState("");
  const [inviteOpen, setInviteOpen] = React.useState(false);
  const [role, setRole] = React.useState("Front Desk");

  const filtered = STAFF.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <OwnerPage
      title="Staff"
      description="Manage employees, roles and permissions"
      actions={
        <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
          <DialogTrigger asChild>
            <Button size="sm"><Plus className="size-3.5" /> Invite staff</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Invite a staff member</DialogTitle>
              <DialogDescription>They'll receive an email invite to set up their account.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5"><Label>Full name</Label><Input placeholder="e.g. Priya Sharma" /></div>
                <div className="space-y-1.5"><Label>Email</Label><Input type="email" placeholder="name@example.com" /></div>
              </div>
              <div className="space-y-1.5">
                <Label>Role</Label>
                <Select value={role} onValueChange={setRole}>
                  <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {Object.keys(ROLE_PERMISSIONS).map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="rounded-xl bg-secondary/50 p-3">
                <div className="text-xs font-semibold text-muted-foreground mb-1.5">Permissions for this role</div>
                <div className="flex flex-wrap gap-1.5">
                  {ROLE_PERMISSIONS[role]?.map((p) => <Badge key={p} variant="soft" className="text-[11px]">{p}</Badge>)}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setInviteOpen(false)}>Cancel</Button>
              <Button onClick={() => { setInviteOpen(false); toast.success("Invitation sent"); }}>Send invite</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      }
    >
      <div className="relative max-w-sm mb-6">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input placeholder="Search staff..." className="pl-10" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      <Card className="py-0">
        <CardContent className="px-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Property</TableHead>
                <TableHead>Shift</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((s) => (
                <TableRow key={s.id}>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <Avatar className="size-8"><AvatarFallback>{s.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}</AvatarFallback></Avatar>
                      <span className="font-medium">{s.name}</span>
                    </div>
                  </TableCell>
                  <TableCell><Badge variant="outline">{s.role}</Badge></TableCell>
                  <TableCell className="text-sm text-muted-foreground">{s.property}</TableCell>
                  <TableCell className="text-sm">{s.shift}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    <div className="flex items-center gap-1"><Mail className="size-3" /> {s.email}</div>
                    <div className="flex items-center gap-1 mt-0.5"><Phone className="size-3" /> {s.phone}</div>
                  </TableCell>
                  <TableCell><Badge variant={STATUS_VARIANT[s.status]} className="capitalize">{s.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><ShieldCheck className="size-4 text-primary" /> Roles & permissions</CardTitle>
          <CardDescription>Default access level for each role</CardDescription>
        </CardHeader>
        <CardContent className="grid sm:grid-cols-2 gap-4">
          {Object.entries(ROLE_PERMISSIONS).map(([roleName, perms]) => (
            <div key={roleName} className="rounded-xl border border-border p-4">
              <div className="font-medium text-sm mb-2">{roleName}</div>
              <div className="flex flex-wrap gap-1.5">
                {perms.map((p) => <Badge key={p} variant="secondary" className="text-[11px]">{p}</Badge>)}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="mt-6 border-primary/20 bg-primary/5">
        <CardContent className="px-6 py-8 text-center">
          <Users2 className="size-7 text-primary mx-auto mb-3" />
          <div className="font-medium text-sm">Shared staff across properties</div>
          <p className="text-xs text-muted-foreground mt-1 max-w-md mx-auto">
            Assign one team member (like your accountant or maintenance lead) across multiple
            properties in your portfolio, with a single login and combined schedule — coming soon.
          </p>
          <Badge variant="soft" className="mt-3">In development</Badge>
        </CardContent>
      </Card>
    </OwnerPage>
  );
}
