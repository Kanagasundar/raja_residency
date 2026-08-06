import * as React from "react";
import { toast } from "sonner";
import { Gift, Wallet, Send, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatINR } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Seo } from "@/components/common/seo";

const AMOUNTS = [1000, 2500, 5000, 10000];

export default function GiftCardsPage() {
  const [amount, setAmount] = React.useState(2500);
  const [redeemCode, setRedeemCode] = React.useState("");

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      <Seo
        title="Gift Cards"
        description="Buy a Raja Residency gift card — usable on any hotel, resort, villa or homestay across India, never expires."
        path="/gift-cards"
      />
      <Badge variant="soft" className="mb-3"><Gift className="size-3" /> Gift cards</Badge>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold">Give the gift of travel</h1>
      <p className="text-muted-foreground mt-3 max-w-lg">
        Raja Residency gift cards can be used on any hotel, resort, villa or homestay across
        India — never expire, delivered instantly by email.
      </p>

      <Tabs defaultValue="buy" className="mt-8">
        <TabsList>
          <TabsTrigger value="buy">Buy a gift card</TabsTrigger>
          <TabsTrigger value="redeem">Redeem a gift card</TabsTrigger>
        </TabsList>

        <TabsContent value="buy" className="mt-6">
          <div className="grid lg:grid-cols-[1fr_360px] gap-8">
            <Card>
              <CardContent className="px-6 space-y-6">
                <div>
                  <Label className="mb-2 block">Choose an amount</Label>
                  <div className="grid grid-cols-4 gap-2">
                    {AMOUNTS.map((a) => (
                      <button
                        key={a}
                        onClick={() => setAmount(a)}
                        className={cn(
                          "rounded-xl border px-3 py-3 text-sm font-semibold transition-colors",
                          amount === a ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-secondary/60"
                        )}
                      >
                        {formatINR(a, { compact: true })}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5"><Label htmlFor="recipientName">Recipient name</Label><Input id="recipientName" placeholder="e.g. Priya Nair" /></div>
                  <div className="space-y-1.5"><Label htmlFor="recipientEmail">Recipient email</Label><Input id="recipientEmail" type="email" placeholder="priya@example.com" /></div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="giftMessage">Personal message (optional)</Label>
                  <Textarea id="giftMessage" rows={3} placeholder="Happy travels! Hope you find somewhere amazing to stay..." />
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Card className="bg-gradient-to-br from-primary to-primary/70 text-primary-foreground border-none">
                <CardContent className="px-6 py-8">
                  <Sparkles className="size-6 mb-4" />
                  <div className="text-xs text-primary-foreground/80">Raja Residency Gift Card</div>
                  <div className="font-display text-3xl font-bold mt-1">{formatINR(amount)}</div>
                  <div className="text-xs text-primary-foreground/70 mt-4">Valid at 18+ properties across India · Never expires</div>
                </CardContent>
              </Card>
              <Button size="lg" className="w-full" onClick={() => toast.success("Gift card purchase would proceed to payment")}>
                <Send className="size-4" /> Send gift card
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="redeem" className="mt-6">
          <Card className="max-w-md">
            <CardContent className="px-6 space-y-4">
              <div className="flex items-center justify-center size-12 rounded-xl bg-primary/10 text-primary"><Wallet className="size-6" /></div>
              <div>
                <Label htmlFor="redeemCode">Gift card code</Label>
                <Input id="redeemCode" value={redeemCode} onChange={(e) => setRedeemCode(e.target.value)} placeholder="RRGC-XXXX-XXXX" className="mt-1.5" />
              </div>
              <Button
                className="w-full"
                disabled={!redeemCode}
                onClick={() => {
                  toast.success("Gift card balance added to your account");
                  setRedeemCode("");
                }}
              >
                Redeem
              </Button>
              <div className="rounded-xl bg-secondary/50 p-4 text-center">
                <div className="text-xs text-muted-foreground">Current gift card balance</div>
                <div className="font-display text-2xl font-semibold mt-1">₹0</div>
                <Badge variant="soft" className="mt-2">Balance tracking coming soon</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
