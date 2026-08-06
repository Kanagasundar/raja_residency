import * as React from "react";
import { User, ShieldCheck, CreditCard, Bell, Lock } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

export default function ProfilePage() {
  const [notifPref, setNotifPref] = React.useState({ email: true, sms: false, offers: true });

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-3xl sm:text-4xl font-semibold">Your profile</h1>
      <p className="text-muted-foreground mt-2">Manage your personal details and preferences.</p>

      <div className="grid lg:grid-cols-[280px_1fr] gap-8 mt-10">
        <div className="rounded-2xl border border-border bg-card p-6 text-center h-fit">
          <Avatar className="size-20 mx-auto">
            <AvatarImage src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop" />
            <AvatarFallback>AS</AvatarFallback>
          </Avatar>
          <h2 className="font-display font-semibold text-lg mt-4">Ananya Sharma</h2>
          <p className="text-sm text-muted-foreground">Member since Mar 2023</p>
          <Badge variant="soft" className="mt-3"><ShieldCheck className="size-3" /> Verified guest</Badge>
          <Separator className="my-5" />
          <div className="text-sm text-muted-foreground grid grid-cols-2 gap-3 text-left">
            <div>
              <div className="text-lg font-semibold text-foreground font-display">14</div>
              Trips taken
            </div>
            <div>
              <div className="text-lg font-semibold text-foreground font-display">6</div>
              Cities visited
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <section className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-semibold flex items-center gap-2 mb-5"><User className="size-4" /> Personal details</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="fname">Full name</Label>
                <Input id="fname" defaultValue="Ananya Sharma" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" defaultValue="ananya.sharma@gmail.com" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone number</Label>
                <Input id="phone" defaultValue="+91 98765 43210" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="city">Home city</Label>
                <Input id="city" defaultValue="Bengaluru" />
              </div>
            </div>
            <Button className="mt-5" onClick={() => toast.success("Profile updated")}>Save changes</Button>
          </section>

          <section className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-semibold flex items-center gap-2 mb-5"><Bell className="size-4" /> Notification preferences</h3>
            <div className="space-y-4">
              <PrefRow label="Booking updates via email" checked={notifPref.email} onChange={(v) => setNotifPref((p) => ({ ...p, email: v }))} />
              <PrefRow label="Booking updates via SMS" checked={notifPref.sms} onChange={(v) => setNotifPref((p) => ({ ...p, sms: v }))} />
              <PrefRow label="Offers & recommendations" checked={notifPref.offers} onChange={(v) => setNotifPref((p) => ({ ...p, offers: v }))} />
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-semibold flex items-center gap-2 mb-5"><CreditCard className="size-4" /> Saved payment methods</h3>
            <div className="flex items-center justify-between rounded-xl border border-border p-4">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-lg bg-secondary flex items-center justify-center text-xs font-bold">VISA</div>
                <div>
                  <div className="text-sm font-medium">•••• •••• •••• 4831</div>
                  <div className="text-xs text-muted-foreground">Expires 09/28</div>
                </div>
              </div>
              <Button variant="ghost" size="sm">Remove</Button>
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-semibold flex items-center gap-2 mb-5"><Lock className="size-4" /> Security</h3>
            <Button variant="outline">Change password</Button>
          </section>
        </div>
      </div>
    </div>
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
