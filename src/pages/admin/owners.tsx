import * as React from "react";
import { toast } from "sonner";
import { Search, ShieldCheck, Ban, CheckCircle2, Building2, IndianRupee, Percent } from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { PLATFORM_OWNERS } from "@/data/admin";
import { PAYOUTS } from "@/data/admin-finance";
import { formatINR } from "@/lib/format";
import type { PlatformOwner } from "@/types";

const STATUS_VARIANT: Record<string, "success" | "destructive" | "warning"> = {
  active: "success",
  suspended: "destructive",
  onboarding: "warning",
};

export default function AdminOwnersPage() {
  const [owners, setOwners] = React.useState(PLATFORM_OWNERS);
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState<PlatformOwner | null>(null);

  const filtered = owners.filter((o) => o.name.toLowerCase().includes(query.toLowerCase()) || o.businessName.toLowerCase().includes(query.toLowerCase()));

  const toggleSuspend = (owner: PlatformOwner) => {
    const nextStatus = owner.status === "suspended" ? "active" : "suspended";
    setOwners((prev) => prev.map((o) => (o.id === owner.id ? { ...o, status: nextStatus } : o)));
    setSelected((prev) => (prev && prev.id === owner.id ? { ...prev, status: nextStatus } : prev));
    toast.success(nextStatus === "suspended" ? `${owner.name} suspended` : `${owner.name} reactivated`);
  };

  return (
    <AdminPage title="Owners" description={`${owners.length} property owners on the platform`}>
      <div className="relative max-w-sm mb-6">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input placeholder="Search owners..." className="pl-10" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      <Card className="py-0">
        <CardContent className="px-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Owner</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Properties</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>Commission</TableHead>
                <TableHead>Verification</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((o) => (
                <TableRow key={o.id} className="cursor-pointer" onClick={() => setSelected(o)}>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <Avatar className="size-8"><AvatarFallback>{o.avatarInitials}</AvatarFallback></Avatar>
                      <div>
                        <div className="font-medium">{o.name}</div>
                        <div className="text-xs text-muted-foreground">{o.businessName}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{o.city}</TableCell>
                  <TableCell className="text-sm">{o.propertyCount}</TableCell>
                  <TableCell className="text-sm font-medium">{formatINR(o.totalRevenue, { compact: true })}</TableCell>
                  <TableCell className="text-sm">{o.commissionRate}%</TableCell>
                  <TableCell>{o.verified ? <Badge variant="success"><ShieldCheck className="size-3" /> Verified</Badge> : <Badge variant="outline">Pending</Badge>}</TableCell>
                  <TableCell><Badge variant={STATUS_VARIANT[o.status]} className="capitalize">{o.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent side="right" className="sm:max-w-md">
          {selected && (
            <>
              <SheetHeader><SheetTitle>{selected.name}</SheetTitle></SheetHeader>
              <div className="px-5 space-y-4 overflow-y-auto flex-1">
                <div className="flex items-center gap-3">
                  <Avatar className="size-12"><AvatarFallback>{selected.avatarInitials}</AvatarFallback></Avatar>
                  <div>
                    <div className="font-medium">{selected.businessName}</div>
                    <div className="text-xs text-muted-foreground">{selected.email}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={STATUS_VARIANT[selected.status]} className="capitalize">{selected.status}</Badge>
                  {selected.verified && <Badge variant="success"><ShieldCheck className="size-3" /> Verified</Badge>}
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-border p-3">
                    <Building2 className="size-4 text-primary mb-1.5" />
                    <div className="font-display text-lg font-semibold">{selected.propertyCount}</div>
                    <div className="text-xs text-muted-foreground">Properties</div>
                  </div>
                  <div className="rounded-xl border border-border p-3">
                    <IndianRupee className="size-4 text-primary mb-1.5" />
                    <div className="font-display text-lg font-semibold">{formatINR(selected.totalRevenue, { compact: true })}</div>
                    <div className="text-xs text-muted-foreground">Total revenue</div>
                  </div>
                  <div className="rounded-xl border border-border p-3">
                    <Percent className="size-4 text-primary mb-1.5" />
                    <div className="font-display text-lg font-semibold">{selected.commissionRate}%</div>
                    <div className="text-xs text-muted-foreground">Commission rate</div>
                  </div>
                  <div className="rounded-xl border border-border p-3">
                    <div className="text-xs text-muted-foreground mt-1">Payout account</div>
                    <div className="text-sm font-medium mt-0.5">{selected.payoutAccount}</div>
                  </div>
                </div>

                <Separator />

                <div>
                  <div className="text-xs font-semibold text-muted-foreground mb-2">Payout history</div>
                  <div className="space-y-2">
                    {PAYOUTS.filter((p) => p.ownerName === selected.name).map((p) => (
                      <div key={p.id} className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{p.period}</span>
                        <span className="font-medium">{formatINR(p.netPayout)}</span>
                        <Badge variant={p.status === "paid" ? "success" : p.status === "processing" ? "info" : "warning"} className="capitalize">{p.status}</Badge>
                      </div>
                    ))}
                    {PAYOUTS.filter((p) => p.ownerName === selected.name).length === 0 && (
                      <div className="text-sm text-muted-foreground">No payout history yet</div>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-5 border-t border-border">
                <Button variant={selected.status === "suspended" ? "default" : "destructive"} size="sm" className="w-full" onClick={() => toggleSuspend(selected)}>
                  {selected.status === "suspended" ? <CheckCircle2 className="size-3.5" /> : <Ban className="size-3.5" />}
                  {selected.status === "suspended" ? "Reactivate owner" : "Suspend owner"}
                </Button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </AdminPage>
  );
}
