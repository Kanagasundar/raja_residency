import * as React from "react";
import { toast } from "sonner";
import { MessageCircle, Plus, BookOpen, LifeBuoy } from "lucide-react";
import { OwnerPage } from "@/components/owner/owner-page";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { TICKETS } from "@/data/tickets";
import type { SupportTicket } from "@/types";

const STATUS_VARIANT: Record<string, "warning" | "info" | "success" | "outline"> = {
  open: "warning",
  "in-progress": "info",
  resolved: "success",
  closed: "outline",
};

const KB_ARTICLES = [
  "Getting started with your owner dashboard",
  "How seasonal pricing rules are applied",
  "Understanding your monthly payout statement",
  "Setting up staff roles and permissions",
  "Best practices for reducing cancellations",
];

const FAQS = [
  { q: "How often are payouts processed?", a: "Payouts are processed monthly, typically within the first 5 business days of the following month." },
  { q: "Can I set different prices for different room types?", a: "Yes — go to Pricing → Room pricing to set base and weekend rates per room type." },
  { q: "How do I respond to a refund request?", a: "Open the booking from Bookings, and you'll see Approve/Decline refund actions in the detail panel." },
];

export default function OwnerSupportPage() {
  const [selected, setSelected] = React.useState<SupportTicket | null>(null);
  const [newTicketOpen, setNewTicketOpen] = React.useState(false);

  return (
    <OwnerPage
      title="Support"
      description="Get help, raise tickets and browse guides"
      actions={
        <Dialog open={newTicketOpen} onOpenChange={setNewTicketOpen}>
          <DialogTrigger asChild><Button size="sm"><Plus className="size-3.5" /> New ticket</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Raise a support ticket</DialogTitle>
              <DialogDescription>Our team typically responds within a few hours.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-1.5"><Label>Subject</Label><Input placeholder="Briefly describe the issue" /></div>
              <div className="space-y-1.5"><Label>Details</Label><Textarea rows={4} placeholder="Give us as much detail as you can..." /></div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setNewTicketOpen(false)}>Cancel</Button>
              <Button onClick={() => { setNewTicketOpen(false); toast.success("Ticket submitted — we'll be in touch shortly"); }}>Submit ticket</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      }
    >
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <Card className="py-4 text-center"><CardContent className="px-4">
          <MessageCircle className="size-5 text-primary mx-auto mb-2" />
          <div className="text-sm font-medium">Live chat</div>
          <div className="text-xs text-muted-foreground mt-0.5">Avg. response under 5 min</div>
          <Button variant="outline" size="sm" className="mt-3">Start chat</Button>
        </CardContent></Card>
        <Card className="py-4 text-center"><CardContent className="px-4">
          <LifeBuoy className="size-5 text-primary mx-auto mb-2" />
          <div className="text-sm font-medium">Owner success line</div>
          <div className="text-xs text-muted-foreground mt-0.5">1800-123-9876 (priority)</div>
          <Button variant="outline" size="sm" className="mt-3">Call now</Button>
        </CardContent></Card>
        <Card className="py-4 text-center"><CardContent className="px-4">
          <BookOpen className="size-5 text-primary mx-auto mb-2" />
          <div className="text-sm font-medium">Knowledge base</div>
          <div className="text-xs text-muted-foreground mt-0.5">Guides & best practices</div>
          <Button variant="outline" size="sm" className="mt-3">Browse articles</Button>
        </CardContent></Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader><CardTitle>Your tickets</CardTitle><CardDescription>{TICKETS.filter((t) => t.status === "open" || t.status === "in-progress").length} open</CardDescription></CardHeader>
            <CardContent className="space-y-2.5">
              {TICKETS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSelected(t)}
                  className="w-full text-left flex items-center justify-between gap-3 rounded-xl border border-border p-3.5 hover:bg-secondary/40 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{t.subject}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{t.category} {t.property ? `· ${t.property}` : ""} · Updated {t.updatedOn}</div>
                  </div>
                  <Badge variant={STATUS_VARIANT[t.status]} className="shrink-0 capitalize">{t.status.replace("-", " ")}</Badge>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader><CardTitle>Knowledge base</CardTitle></CardHeader>
            <CardContent className="space-y-1">
              {KB_ARTICLES.map((a) => (
                <a key={a} href="#" className="block text-sm text-primary hover:underline py-1.5">{a}</a>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>FAQs</CardTitle></CardHeader>
            <CardContent>
              <Accordion type="single" collapsible>
                {FAQS.map((f, i) => (
                  <AccordionItem key={i} value={`f-${i}`}>
                    <AccordionTrigger className="text-sm">{f.q}</AccordionTrigger>
                    <AccordionContent>{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </div>

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent side="right" className="sm:max-w-md">
          {selected && (
            <>
              <SheetHeader>
                <SheetTitle>{selected.subject}</SheetTitle>
              </SheetHeader>
              <div className="px-5 flex items-center gap-2 mb-2">
                <Badge variant={STATUS_VARIANT[selected.status]} className="capitalize">{selected.status.replace("-", " ")}</Badge>
                <Badge variant="outline" className="capitalize">{selected.priority} priority</Badge>
              </div>
              <div className="px-5 space-y-4 overflow-y-auto flex-1">
                {selected.messages.map((m, i) => (
                  <div key={i} className={m.isOwner ? "text-right" : ""}>
                    <div className={`inline-block max-w-[85%] rounded-2xl px-4 py-2.5 text-sm text-left ${m.isOwner ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>
                      {m.body}
                    </div>
                    <div className="text-[11px] text-muted-foreground mt-1">{m.author} · {m.time}</div>
                  </div>
                ))}
              </div>
              <div className="p-5 border-t border-border flex gap-2">
                <Input placeholder="Type a reply..." />
                <Button onClick={() => toast.success("Reply sent")}>Send</Button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </OwnerPage>
  );
}
