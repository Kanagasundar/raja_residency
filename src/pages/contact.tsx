import * as React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Seo } from "@/components/common/seo";

export default function ContactPage() {
  const [sent, setSent] = React.useState(false);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      <Seo
        title="Contact Us"
        description="Get in touch with Raja Residency for booking questions, partnership enquiries or general support."
        path="/contact"
      />
      <h1 className="font-display text-3xl sm:text-4xl font-semibold">Get in touch</h1>
      <p className="text-muted-foreground mt-2 max-w-lg">
        Questions about a booking, partnership enquiries, or just want to say hello — we'd love to hear from you.
      </p>

      <div className="grid lg:grid-cols-[1fr_320px] gap-8 mt-10">
        <form
          className="rounded-2xl border border-border bg-card p-6 space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            toast.success("Message sent — we'll get back to you within 24 hours.");
          }}
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" placeholder="Ananya Sharma" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="cemail">Email</Label>
              <Input id="cemail" type="email" placeholder="you@example.com" required />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="subject">Subject</Label>
            <Input id="subject" placeholder="Booking enquiry" required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" placeholder="Tell us how we can help..." rows={5} required />
          </div>
          <Button type="submit" disabled={sent}>{sent ? "Message sent" : "Send message"}</Button>
        </form>

        <div className="space-y-4">
          <InfoCard icon={Mail} title="Email" value="support@rajaresidency.in" />
          <InfoCard icon={Phone} title="Phone" value="1800-123-4567" />
          <InfoCard icon={MapPin} title="Head office" value="BKC, Mumbai, Maharashtra 400051" />
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon: Icon, title, value }: { icon: typeof Mail; title: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 flex items-start gap-3.5">
      <div className="flex items-center justify-center size-10 rounded-xl bg-primary/10 text-primary shrink-0">
        <Icon className="size-4.5" />
      </div>
      <div>
        <div className="text-xs text-muted-foreground">{title}</div>
        <div className="text-sm font-medium mt-0.5">{value}</div>
      </div>
    </div>
  );
}
