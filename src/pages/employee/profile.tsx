import * as React from "react";
import { toast } from "sonner";
import { ShieldCheck, Building2 } from "lucide-react";
import { EmployeePage } from "@/components/employee/employee-page";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { CURRENT_EMPLOYEE, EMPLOYEE_PROPERTY } from "@/data/employee";
import { ROLE_PERMISSIONS } from "@/data/staff";

export default function EmployeeProfilePage() {
  const [notif, setNotif] = React.useState({ arrivals: true, tasks: true, emergency: true, sms: false });
  const permissions = ROLE_PERMISSIONS[CURRENT_EMPLOYEE.role] ?? [];

  return (
    <EmployeePage title="Profile" description="Your account, role and preferences">
      <div className="grid lg:grid-cols-[280px_1fr] gap-6">
        <Card className="h-fit">
          <CardContent className="px-5 text-center">
            <Avatar className="size-20 mx-auto"><AvatarFallback className="text-lg">{CURRENT_EMPLOYEE.initials}</AvatarFallback></Avatar>
            <h2 className="font-display font-semibold text-lg mt-4">{CURRENT_EMPLOYEE.name}</h2>
            <p className="text-sm text-muted-foreground">{CURRENT_EMPLOYEE.role}</p>
            <Badge variant="success" className="mt-3"><ShieldCheck className="size-3" /> Active</Badge>
            <Separator className="my-5" />
            <div className="text-left space-y-2.5 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground"><Building2 className="size-3.5" /> {EMPLOYEE_PROPERTY?.name}</div>
              <div className="text-muted-foreground">Joined {CURRENT_EMPLOYEE.joinedOn}</div>
              <div className="text-muted-foreground">{CURRENT_EMPLOYEE.shift} shift</div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHeader><CardTitle>Personal details</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5"><Label>Full name</Label><Input defaultValue={CURRENT_EMPLOYEE.name} /></div>
                <div className="space-y-1.5"><Label>Email</Label><Input defaultValue={CURRENT_EMPLOYEE.email} /></div>
                <div className="space-y-1.5"><Label>Phone</Label><Input defaultValue={CURRENT_EMPLOYEE.phone} /></div>
                <div className="space-y-1.5"><Label>Role</Label><Input defaultValue={CURRENT_EMPLOYEE.role} disabled /></div>
              </div>
              <Button onClick={() => toast.success("Profile updated")}>Save changes</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Permissions</CardTitle><CardDescription>Granted based on your role</CardDescription></CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {permissions.map((p) => <Badge key={p} variant="soft">{p}</Badge>)}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Notification preferences</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <PrefRow label="New arrival alerts" checked={notif.arrivals} onChange={(v) => setNotif((p) => ({ ...p, arrivals: v }))} />
              <PrefRow label="Task assignments" checked={notif.tasks} onChange={(v) => setNotif((p) => ({ ...p, tasks: v }))} />
              <PrefRow label="Emergency notices" checked={notif.emergency} onChange={(v) => setNotif((p) => ({ ...p, emergency: v }))} />
              <Separator />
              <PrefRow label="Also notify via SMS" checked={notif.sms} onChange={(v) => setNotif((p) => ({ ...p, sms: v }))} />
            </CardContent>
          </Card>
        </div>
      </div>
    </EmployeePage>
  );
}

function PrefRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm">{label}</span>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}
