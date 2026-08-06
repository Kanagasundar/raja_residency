import * as React from "react";
import { toast } from "sonner";
import { ShieldCheck, KeyRound } from "lucide-react";
import { OwnerPage } from "@/components/owner/owner-page";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CURRENT_OWNER, getOwnerProperties } from "@/data/owner";

export default function OwnerSettingsPage() {
  const properties = getOwnerProperties();
  const [notif, setNotif] = React.useState({ bookings: true, payouts: true, reviews: true, marketing: false, sms: true });

  return (
    <OwnerPage title="Settings" description="Manage your account, business and preferences">
      <Tabs defaultValue="profile">
        <TabsList className="flex-wrap h-auto">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="business">Business</TabsTrigger>
          <TabsTrigger value="tax">Tax</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Your profile</CardTitle></CardHeader>
            <CardContent className="space-y-5">
              <div className="flex items-center gap-4">
                <Avatar className="size-16"><AvatarFallback className="text-lg">VM</AvatarFallback></Avatar>
                <div>
                  <Button variant="outline" size="sm">Change photo</Button>
                  <p className="text-xs text-muted-foreground mt-1.5">JPG or PNG, max 2MB</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5"><Label>Full name</Label><Input defaultValue={CURRENT_OWNER.name} /></div>
                <div className="space-y-1.5"><Label>Email</Label><Input defaultValue={CURRENT_OWNER.email} /></div>
                <div className="space-y-1.5"><Label>Phone</Label><Input defaultValue={CURRENT_OWNER.phone} /></div>
                <div className="space-y-1.5"><Label>Member since</Label><Input defaultValue={CURRENT_OWNER.joinedOn} disabled /></div>
              </div>
              <Button onClick={() => toast.success("Profile updated")}>Save changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="business" className="mt-6 space-y-5">
          <Card>
            <CardHeader><CardTitle>Business details</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5"><Label>Business name</Label><Input defaultValue={CURRENT_OWNER.businessName} /></div>
              <div className="space-y-1.5"><Label>Payout bank account</Label><Input defaultValue={CURRENT_OWNER.payoutAccount} /></div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-success" />
                <span className="text-sm">Business verification</span>
                <Badge variant="success" className="ml-auto">Verified</Badge>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Properties on this account</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {properties.map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-xl border border-border px-4 py-3">
                  <span className="text-sm font-medium">{p.name}</span>
                  <Badge variant={p.status === "live" ? "success" : "warning"}>{p.status === "live" ? "Live" : "Under review"}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tax" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Tax information</CardTitle><CardDescription>Used for invoices and GST filing</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5"><Label>GSTIN</Label><Input defaultValue={CURRENT_OWNER.gstin} /></div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5"><Label>PAN</Label><Input defaultValue="ABCDE1234F" /></div>
                <div className="space-y-1.5"><Label>Tax registration state</Label><Input defaultValue="Maharashtra" /></div>
              </div>
              <Button onClick={() => toast.success("Tax details updated")}>Save changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Notification preferences</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <PrefRow label="New booking alerts" checked={notif.bookings} onChange={(v) => setNotif((p) => ({ ...p, bookings: v }))} />
              <PrefRow label="Payout confirmations" checked={notif.payouts} onChange={(v) => setNotif((p) => ({ ...p, payouts: v }))} />
              <PrefRow label="New review alerts" checked={notif.reviews} onChange={(v) => setNotif((p) => ({ ...p, reviews: v }))} />
              <PrefRow label="Marketing tips & product updates" checked={notif.marketing} onChange={(v) => setNotif((p) => ({ ...p, marketing: v }))} />
              <Separator />
              <PrefRow label="Also notify via SMS" checked={notif.sms} onChange={(v) => setNotif((p) => ({ ...p, sms: v }))} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="mt-6 space-y-5">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><KeyRound className="size-4" /> Password</CardTitle></CardHeader>
            <CardContent>
              <Button variant="outline">Change password</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Two-factor authentication</CardTitle></CardHeader>
            <CardContent className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">Protect your account with 2FA</div>
                <div className="text-xs text-muted-foreground mt-0.5">Adds an extra layer of security at login</div>
              </div>
              <Switch />
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Active sessions</CardTitle></CardHeader>
            <CardContent className="space-y-2.5">
              <div className="flex items-center justify-between rounded-xl border border-border px-4 py-3">
                <div>
                  <div className="text-sm font-medium">Chrome on Windows · Mumbai</div>
                  <div className="text-xs text-muted-foreground">Current session</div>
                </div>
                <Badge variant="success">Active</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </OwnerPage>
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
