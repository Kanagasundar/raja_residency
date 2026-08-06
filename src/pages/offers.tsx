import { Link } from "react-router-dom";
import { Copy, Tag } from "lucide-react";
import { toast } from "sonner";
import { OFFERS } from "@/data/offers";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Seo } from "@/components/common/seo";

export default function OffersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <Seo
        title="Offers & Deals"
        description="Save on your next stay across India with Raja Residency's current offers and promo codes."
        path="/offers"
      />
      <div className="max-w-xl">
        <Badge variant="soft" className="mb-3"><Tag className="size-3" /> Offers & deals</Badge>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold">Save on your next stay</h1>
        <p className="text-muted-foreground mt-3">
          Apply these codes at checkout — discounts are calculated automatically once eligible.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5 mt-10">
        {OFFERS.map((offer) => (
          <div key={offer.id} className="rounded-2xl border border-border bg-card overflow-hidden flex">
            <img src={offer.image} alt="" className="w-32 sm:w-40 object-cover shrink-0" />
            <div className="p-5 flex-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display font-semibold text-lg leading-snug">{offer.title}</h3>
                <Badge variant="accent" className="shrink-0">{offer.discountPercent}% off</Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-1.5">{offer.description}</p>
              <div className="text-xs text-muted-foreground mt-3">
                Up to ₹{offer.maxDiscount.toLocaleString("en-IN")} off · Min. booking ₹{offer.minBooking.toLocaleString("en-IN")} · Valid till {new Date(offer.validTill).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
              </div>
              <div className="mt-4 flex items-center justify-between">
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(offer.code).catch(() => {});
                    toast.success(`Copied code ${offer.code}`);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-dashed border-border px-3 py-1.5 text-sm font-mono font-semibold hover:bg-secondary/60 transition-colors"
                >
                  {offer.code} <Copy className="size-3.5" />
                </button>
                <Button size="sm" variant="ghost" asChild>
                  <Link to="/search">Browse stays</Link>
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
