import * as React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CreditCard, Smartphone, Landmark, Wallet, Tag, Loader2, AlertTriangle, RotateCcw, Lock } from "lucide-react";
import { toast } from "sonner";
import { useBookingParams } from "@/lib/use-booking-params";
import { computePricing, OrderSummary } from "@/components/booking/order-summary";
import { BookingStepper } from "@/components/booking/stepper";
import { SessionExpired } from "@/components/booking/session-expired";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { OFFERS } from "@/data/offers";
import { formatINR } from "@/lib/format";

function randomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "RR-";
  for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

export default function PaymentPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { property, room, checkIn, checkOut, guests, nights, isValid, queryString } = useBookingParams();

  const guest = (location.state as { guest?: { name: string; email: string; phone: string } } | null)?.guest;

  const [promoCode, setPromoCode] = React.useState("");
  const [appliedOffer, setAppliedOffer] = React.useState<string | null>(null);
  const [processing, setProcessing] = React.useState(false);
  const [failed, setFailed] = React.useState(false);

  if (!isValid || !property || !room || !checkIn || !checkOut || !nights) {
    return <SessionExpired />;
  }
  if (!guest) {
    navigate(`/booking/guest-details?${queryString}`, { replace: true });
    return null;
  }

  const basePricing = computePricing(room, nights);
  const offer = OFFERS.find((o) => o.code === promoCode.toUpperCase());
  const extraDiscount =
    appliedOffer && offer && basePricing.subtotal >= offer.minBooking
      ? Math.min(Math.round((basePricing.subtotal * offer.discountPercent) / 100), offer.maxDiscount)
      : 0;
  const pricing = { ...basePricing, discount: basePricing.discount + extraDiscount, total: basePricing.total - extraDiscount };

  const applyPromo = () => {
    if (!offer) {
      toast.error("Invalid promo code");
      return;
    }
    if (basePricing.subtotal < offer.minBooking) {
      toast.error(`Minimum booking of ${formatINR(offer.minBooking)} required for this code`);
      return;
    }
    setAppliedOffer(offer.code);
    toast.success(`Code ${offer.code} applied — you saved on this booking`);
  };

  const handlePay = () => {
    setFailed(false);
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      const code = randomCode();
      navigate(`/booking/confirmation?${queryString}&code=${code}`, {
        state: { guest, pricing, code, freshBooking: true },
      });
    }, 1400);
  };

  const simulateFailure = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setFailed(true);
    }, 1100);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10"><BookingStepper current="payment" /></div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-10">
        <div className="space-y-6">
          {failed && (
            <Alert variant="destructive">
              <AlertTriangle />
              <AlertTitle>Payment failed</AlertTitle>
              <AlertDescription>
                Your bank declined this transaction. No amount has been deducted. Please try again
                or use a different payment method.
                <Button size="sm" variant="destructive" className="mt-3" onClick={() => setFailed(false)}>
                  <RotateCcw className="size-3.5" /> Try again
                </Button>
              </AlertDescription>
            </Alert>
          )}

          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-display text-lg font-semibold mb-5 flex items-center gap-2">
              <Lock className="size-4.5" /> Choose payment method
            </h2>
            <Tabs defaultValue="upi">
              <TabsList className="w-full sm:w-auto">
                <TabsTrigger value="upi"><Smartphone className="size-3.5" /> UPI</TabsTrigger>
                <TabsTrigger value="card"><CreditCard className="size-3.5" /> Card</TabsTrigger>
                <TabsTrigger value="netbanking"><Landmark className="size-3.5" /> Net Banking</TabsTrigger>
                <TabsTrigger value="wallet"><Wallet className="size-3.5" /> Wallet</TabsTrigger>
              </TabsList>

              <TabsContent value="upi" className="mt-6 space-y-4 max-w-sm">
                <div className="space-y-1.5">
                  <Label htmlFor="upi">UPI ID</Label>
                  <Input id="upi" placeholder="yourname@upi" defaultValue="ananya.sharma@okhdfcbank" />
                </div>
                <p className="text-xs text-muted-foreground">You'll receive a payment request on your UPI app to approve.</p>
              </TabsContent>

              <TabsContent value="card" className="mt-6 space-y-4 max-w-sm">
                <div className="space-y-1.5">
                  <Label htmlFor="cardnum">Card number</Label>
                  <Input id="cardnum" placeholder="1234 5678 9012 3456" defaultValue="4831 •••• •••• 4831" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="expiry">Expiry</Label>
                    <Input id="expiry" placeholder="MM/YY" defaultValue="09/28" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input id="cvv" placeholder="•••" type="password" defaultValue="123" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="cardname">Name on card</Label>
                  <Input id="cardname" defaultValue={guest.name} />
                </div>
              </TabsContent>

              <TabsContent value="netbanking" className="mt-6 max-w-sm">
                <p className="text-sm text-muted-foreground mb-3">You'll be redirected to your bank's secure page to complete payment.</p>
                <div className="grid grid-cols-2 gap-2">
                  {["HDFC Bank", "ICICI Bank", "SBI", "Axis Bank"].map((bank) => (
                    <button key={bank} className="rounded-xl border border-border px-3 py-2.5 text-sm text-left hover:border-primary/40 hover:bg-secondary/40 transition-colors">
                      {bank}
                    </button>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="wallet" className="mt-6 max-w-sm">
                <div className="grid grid-cols-2 gap-2">
                  {["Paytm", "PhonePe", "Amazon Pay", "Mobikwik"].map((w) => (
                    <button key={w} className="rounded-xl border border-border px-3 py-2.5 text-sm text-left hover:border-primary/40 hover:bg-secondary/40 transition-colors">
                      {w}
                    </button>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
              <Tag className="size-4.5" /> Have a promo code?
            </h2>
            <div className="flex gap-2 max-w-sm">
              <Input aria-label="Promo code" placeholder="Enter code" value={promoCode} onChange={(e) => setPromoCode(e.target.value)} />
              <Button variant="outline" onClick={applyPromo}>Apply</Button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <Button size="lg" className="w-full sm:w-auto" onClick={handlePay} disabled={processing}>
              {processing ? <Loader2 className="size-4 animate-spin" /> : <Lock className="size-4" />}
              {processing ? "Processing payment..." : `Pay ${formatINR(pricing.total)}`}
            </Button>
            <button
              onClick={simulateFailure}
              disabled={processing}
              className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-2"
            >
              Preview a failed payment (demo)
            </button>
          </div>
        </div>

        <div className="lg:order-last">
          <OrderSummary property={property} room={room} checkIn={checkIn} checkOut={checkOut} guests={guests} pricing={pricing} />
        </div>
      </div>
    </div>
  );
}
