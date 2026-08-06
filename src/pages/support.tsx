import { Link } from "react-router-dom";
import { LifeBuoy, MessageCircle, Phone, Mail, ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const FAQ_CATEGORIES = [
  {
    title: "Bookings & reservations",
    items: [
      { q: "How do I modify my booking dates?", a: "Go to Trips, open the booking and select 'Modify dates'. Availability and any fare difference will be shown before you confirm." },
      { q: "Can I book for someone else?", a: "Yes — during checkout, use the 'Booking for someone else' toggle and enter the guest's details instead of your own." },
      { q: "Is instant confirmation guaranteed?", a: "Properties marked 'Instant confirmation' are confirmed immediately after payment. Others may take up to 4 hours for the host to confirm." },
    ],
  },
  {
    title: "Cancellations & refunds",
    items: [
      { q: "What is Raja Residency's cancellation policy?", a: "Policies vary by property and are shown clearly before you book. Most premium stays offer free cancellation up to 48 hours before check-in." },
      { q: "How long do refunds take?", a: "Refunds are processed within 5-7 business days to your original payment method." },
      { q: "Can I get a partial refund for early checkout?", a: "This depends on the property's policy — reach out to support and we'll coordinate with the host on your behalf." },
    ],
  },
  {
    title: "Payments",
    items: [
      { q: "What payment methods are accepted?", a: "We accept UPI, all major credit/debit cards, net banking and popular wallets." },
      { q: "Is it safe to save my card details?", a: "Yes, all payment data is tokenised and PCI-DSS compliant — we never store raw card numbers." },
    ],
  },
];

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <Badge variant="soft" className="mb-3"><LifeBuoy className="size-3" /> Help centre</Badge>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold">How can we help?</h1>
      <p className="text-muted-foreground mt-2">Answers to common questions, or reach our team directly.</p>

      <div className="grid sm:grid-cols-3 gap-4 mt-8">
        <ContactCard icon={MessageCircle} title="Live chat" desc="Avg. response under 2 min" action="Start chat" />
        <ContactCard icon={Phone} title="Call us" desc="1800-123-4567 (toll-free)" action="Call now" />
        <ContactCard icon={Mail} title="Email us" desc="support@rajaresidency.in" action="Send email" />
      </div>

      <div className="mt-14 space-y-10">
        {FAQ_CATEGORIES.map((cat) => (
          <div key={cat.title}>
            <h2 className="font-display text-xl font-semibold mb-2">{cat.title}</h2>
            <Accordion type="single" collapsible>
              {cat.items.map((item, i) => (
                <AccordionItem key={i} value={`${cat.title}-${i}`}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-border bg-secondary/40 p-6 flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="font-semibold">Still need help?</div>
          <div className="text-sm text-muted-foreground">Our support team is available 24/7.</div>
        </div>
        <Button asChild>
          <Link to="/contact">Contact us <ArrowRight className="size-4" /></Link>
        </Button>
      </div>
    </div>
  );
}

function ContactCard({ icon: Icon, title, desc, action }: { icon: typeof MessageCircle; title: string; desc: string; action: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 text-center">
      <div className="flex items-center justify-center size-11 rounded-xl bg-primary/10 text-primary mx-auto mb-3">
        <Icon className="size-5" />
      </div>
      <div className="font-medium text-sm">{title}</div>
      <div className="text-xs text-muted-foreground mt-1">{desc}</div>
      <Button variant="outline" size="sm" className="mt-3">{action}</Button>
    </div>
  );
}
