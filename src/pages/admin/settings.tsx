import * as React from "react";
import { toast } from "sonner";
import { AlertTriangle, Mail, MessageSquare, Bell, Flag } from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const EMAIL_TEMPLATES = ["Booking confirmation", "Payment receipt", "Cancellation notice", "Owner payout statement", "Welcome email"];
const SMS_TEMPLATES = ["Booking confirmation SMS", "Check-in reminder", "OTP verification"];
const NOTIF_TEMPLATES = ["New booking (owner)", "Refund processed (guest)", "Property approved (owner)", "Low inventory alert (employee)"];

export default function AdminSettingsPage() {
  const [maintenanceMode, setMaintenanceMode] = React.useState(false);
  const [flags, setFlags] = React.useState({ dynamicPricing: false, digitalKey: false, aiRecommendations: true, multiCurrency: false });

  return (
    <AdminPage title="System settings" description="Platform-wide configuration">
      <Tabs defaultValue="business">
        <TabsList className="flex-wrap h-auto">
          <TabsTrigger value="business">Business</TabsTrigger>
          <TabsTrigger value="tax">Tax & commission</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="platform">Platform</TabsTrigger>
        </TabsList>

        <TabsContent value="business" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Business settings</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5"><Label>Platform name</Label><Input defaultValue="Raja Residency" /></div>
                <div className="space-y-1.5"><Label>Support email</Label><Input defaultValue="support@rajaresidency.in" /></div>
                <div className="space-y-1.5"><Label>Registered business name</Label><Input defaultValue="Raja Residency Hospitality Pvt. Ltd." /></div>
                <div className="space-y-1.5"><Label>Head office</Label><Input defaultValue="BKC, Mumbai, Maharashtra 400051" /></div>
              </div>
              <Button onClick={() => toast.success("Business settings saved")}>Save changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tax" className="mt-6 space-y-5">
          <Card>
            <CardHeader><CardTitle>Tax settings</CardTitle></CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5"><Label>GST rate (%)</Label><Input defaultValue="18" type="number" /></div>
              <div className="space-y-1.5"><Label>Platform GSTIN</Label><Input defaultValue="27AACCR1234F1Z5" /></div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Commission rules</CardTitle><CardDescription>Default rates applied to new owners</CardDescription></CardHeader>
            <CardContent className="grid sm:grid-cols-3 gap-4">
              <div className="space-y-1.5"><Label>Standard commission (%)</Label><Input defaultValue="12" type="number" /></div>
              <div className="space-y-1.5"><Label>Premium partner rate (%)</Label><Input defaultValue="10" type="number" /></div>
              <div className="space-y-1.5"><Label>New owner promo rate (%)</Label><Input defaultValue="8" type="number" /></div>
              <Button className="sm:col-span-3 w-fit" onClick={() => toast.success("Commission rules updated")}>Save changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="mt-6 space-y-5">
          <TemplateCard icon={Mail} title="Email templates" items={EMAIL_TEMPLATES} />
          <TemplateCard icon={MessageSquare} title="SMS templates" items={SMS_TEMPLATES} />
          <TemplateCard icon={Bell} title="Notification templates" items={NOTIF_TEMPLATES} />
        </TabsContent>

        <TabsContent value="platform" className="mt-6 space-y-5">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><Flag className="size-4" /> Feature flags</CardTitle><CardDescription>Toggle experimental features platform-wide</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              <FlagRow label="Dynamic pricing engine" checked={flags.dynamicPricing} onChange={(v) => setFlags((f) => ({ ...f, dynamicPricing: v }))} />
              <FlagRow label="Digital key / contactless check-in" checked={flags.digitalKey} onChange={(v) => setFlags((f) => ({ ...f, digitalKey: v }))} />
              <FlagRow label="AI-powered recommendations" checked={flags.aiRecommendations} onChange={(v) => setFlags((f) => ({ ...f, aiRecommendations: v }))} />
              <FlagRow label="Multi-currency support" checked={flags.multiCurrency} onChange={(v) => setFlags((f) => ({ ...f, multiCurrency: v }))} />
            </CardContent>
          </Card>

          <Card className="border-destructive/30">
            <CardHeader><CardTitle className="text-destructive flex items-center gap-2"><AlertTriangle className="size-4" /> Maintenance mode</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {maintenanceMode && (
                <Alert variant="destructive">
                  <AlertTriangle />
                  <AlertTitle>Maintenance mode is active</AlertTitle>
                  <AlertDescription>Guests and owners will see a maintenance page. Employee and admin portals remain accessible.</AlertDescription>
                </Alert>
              )}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">Put the public site into maintenance mode</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Use this during major deployments or incidents.</div>
                </div>
                <Switch
                  checked={maintenanceMode}
                  onCheckedChange={(v) => {
                    setMaintenanceMode(v);
                    toast.success(v ? "Maintenance mode enabled" : "Maintenance mode disabled");
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </AdminPage>
  );
}

function TemplateCard({ icon: Icon, title, items }: { icon: typeof Mail; title: string; items: string[] }) {
  return (
    <Card>
      <CardHeader><CardTitle className="flex items-center gap-2"><Icon className="size-4" /> {title}</CardTitle></CardHeader>
      <CardContent className="space-y-2">
        {items.map((item) => (
          <div key={item} className="flex items-center justify-between rounded-xl border border-border px-4 py-2.5">
            <span className="text-sm">{item}</span>
            <Button variant="ghost" size="sm" onClick={() => toast.info(`Editing "${item}" template`)}>Edit</Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function FlagRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm flex items-center gap-2">
        {label}
        {checked && <Badge variant="soft" className="text-[10px]">Enabled</Badge>}
      </span>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}
