import * as React from "react";
import { useNavigate } from "react-router-dom";
import { UserRound, Mail, Phone, Clock, FileText, Building2 } from "lucide-react";
import { useBookingParams } from "@/lib/use-booking-params";
import { computePricing, OrderSummary } from "@/components/booking/order-summary";
import { BookingStepper } from "@/components/booking/stepper";
import { SessionExpired } from "@/components/booking/session-expired";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function GuestDetailsPage() {
  const navigate = useNavigate();
  const { property, room, checkIn, checkOut, guests, nights, isValid, queryString } = useBookingParams();

  const [form, setForm] = React.useState({
    name: "Ananya Sharma",
    email: "ananya.sharma@gmail.com",
    phone: "+91 98765 43210",
    arrival: "afternoon",
    requests: "",
    forSomeoneElse: false,
    needsGst: false,
    company: "",
    gstin: "",
    agreed: true,
  });

  if (!isValid || !property || !room || !checkIn || !checkOut || !nights) {
    return <SessionExpired />;
  }

  const pricing = computePricing(room, nights);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/booking/payment?${queryString}`, {
      state: { guest: form },
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10"><BookingStepper current="guest-details" /></div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-10">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-display text-lg font-semibold flex items-center gap-2 mb-5">
              <UserRound className="size-4.5" /> Primary guest details
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email address</Label>
                <Input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone number</Label>
                <Input id="phone" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="arrival">Estimated arrival time</Label>
                <Select value={form.arrival} onValueChange={(v) => setForm({ ...form, arrival: v })}>
                  <SelectTrigger id="arrival" className="w-full"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="morning">Morning (before 12 PM)</SelectItem>
                    <SelectItem value="afternoon">Afternoon (12 – 5 PM)</SelectItem>
                    <SelectItem value="evening">Evening (5 – 9 PM)</SelectItem>
                    <SelectItem value="late">Late night (after 9 PM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center justify-between mt-5 pt-5 border-t border-border">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="size-3.5 text-muted-foreground" /> I'm booking this stay for someone else
              </div>
              <Switch checked={form.forSomeoneElse} onCheckedChange={(v) => setForm({ ...form, forSomeoneElse: v })} />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-display text-lg font-semibold flex items-center gap-2 mb-4">
              <Clock className="size-4.5" /> Special requests
            </h2>
            <Label htmlFor="requests" className="mb-1.5">Anything the property should know? (optional)</Label>
            <Textarea
              id="requests"
              placeholder="e.g. High floor room, early check-in, celebrating an anniversary..."
              value={form.requests}
              onChange={(e) => setForm({ ...form, requests: e.target.value })}
            />
            <p className="text-xs text-muted-foreground mt-2">Requests are passed to the property but can't be guaranteed.</p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold flex items-center gap-2">
                <Building2 className="size-4.5" /> Business travel (GST invoice)
              </h2>
              <Switch checked={form.needsGst} onCheckedChange={(v) => setForm({ ...form, needsGst: v })} />
            </div>
            {form.needsGst && (
              <div className="grid sm:grid-cols-2 gap-4 mt-4">
                <div className="space-y-1.5">
                  <Label htmlFor="company">Company name</Label>
                  <Input id="company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="gstin">GSTIN</Label>
                  <Input id="gstin" value={form.gstin} onChange={(e) => setForm({ ...form, gstin: e.target.value })} />
                </div>
              </div>
            )}
          </div>

          <label className="flex items-start gap-3 text-sm text-muted-foreground rounded-2xl border border-border bg-card p-5">
            <Checkbox checked={form.agreed} onCheckedChange={(v) => setForm({ ...form, agreed: Boolean(v) })} className="mt-0.5" />
            <span className="flex items-center gap-1.5 flex-wrap">
              <FileText className="size-3.5" />
              I agree to the property's policies and Raja Residency's Terms of Service and Privacy Policy.
            </span>
          </label>

          <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={!form.agreed}>
            Continue to payment
          </Button>
        </form>

        <div className="lg:order-last">
          <OrderSummary property={property} room={room} checkIn={checkIn} checkOut={checkOut} guests={guests} pricing={pricing} />
        </div>
      </div>
    </div>
  );
}
