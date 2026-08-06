import { Link } from "react-router-dom";
import { ArrowRight, IndianRupee, ShieldCheck, Headset, TrendingUp, Building2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/common/seo";
import { Badge } from "@/components/ui/badge";
import { thumbImage } from "@/data/images";
import { getOwnerProperties } from "@/data/owner";
import { PLATFORM_OWNERS } from "@/data/admin";

const BENEFITS = [
  { icon: IndianRupee, title: "Zero setup fees", description: "List your property and start receiving bookings without any upfront cost." },
  { icon: TrendingUp, title: "Reach millions of travellers", description: "Tap into Raja Residency's growing base of guests searching across India." },
  { icon: ShieldCheck, title: "Verified, trusted brand", description: "Every property is quality-checked, building guest confidence in your listing." },
  { icon: Headset, title: "Dedicated partner support", description: "A partner success team to help you onboard, price, and grow." },
];

const STEPS = [
  { step: "1", title: "Tell us about your business", description: "Business and property details — takes about 5 minutes." },
  { step: "2", title: "Verification", description: "Our team reviews your documents and property photos within 24-48 hours." },
  { step: "3", title: "Go live", description: "Your property appears in search, and bookings start rolling in." },
];

const totalProperties = getOwnerProperties().length + 15;

export default function BecomeAPartnerPage() {
  return (
    <div>
      <Seo
        title="Become a Partner"
        description="List your property on Raja Residency — zero setup fees, reach millions of travellers, and get dedicated partner support."
        path="/become-a-partner"
      />
      <div className="relative min-h-[520px] flex items-center">
        <div className="absolute inset-0 -z-10">
          <img src={thumbImage(9, 1920)} alt="" className="size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/25" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full py-24">
          <Badge variant="accent" className="mb-5">Become a partner</Badge>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-white max-w-xl leading-[1.1] text-balance">
            Grow your property's bookings with Raja Residency
          </h1>
          <p className="mt-5 text-lg text-white/85 max-w-lg text-balance">
            Join {PLATFORM_OWNERS.length}+ hosts already using our owner dashboard to manage
            pricing, availability and revenue — across hotels, resorts, villas, homestays and
            heritage properties.
          </p>
          <div className="flex items-center gap-3 mt-8">
            <Button size="lg" variant="white" asChild>
              <Link to="/partner/onboarding">Get started <ArrowRight className="size-4" /></Link>
            </Button>
            <Button size="lg" variant="ghost" className="text-white hover:bg-white/10 hover:text-white" asChild>
              <Link to="/owner/dashboard">Preview owner dashboard</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 -mt-20 relative rounded-3xl bg-card border border-border shadow-elevated p-8">
          <Stat icon={Building2} value={`${totalProperties}+`} label="Properties listed" />
          <Stat icon={Star} value="4.6/5" label="Average owner rating" />
          <Stat icon={IndianRupee} value="₹10L+" label="Avg. monthly payout" />
          <Stat icon={TrendingUp} value="+18%" label="Booking growth, MoM" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-center">Why list with us</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {BENEFITS.map((b) => (
            <div key={b.title} className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center justify-center size-11 rounded-xl bg-primary/10 text-primary mb-4">
                <b.icon className="size-5" />
              </div>
              <h3 className="font-semibold text-sm">{b.title}</h3>
              <p className="text-sm text-muted-foreground mt-1.5">{b.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-secondary/40 border-y border-border">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-center">How it works</h2>
          <div className="grid sm:grid-cols-3 gap-8 mt-10">
            {STEPS.map((s) => (
              <div key={s.step} className="text-center">
                <div className="flex items-center justify-center size-12 rounded-full bg-primary text-primary-foreground font-display text-lg font-semibold mx-auto mb-4">
                  {s.step}
                </div>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="text-sm text-muted-foreground mt-1.5">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-balance">Ready to list your property?</h2>
        <p className="text-muted-foreground mt-3">Takes about 5 minutes to get started — no commitment required.</p>
        <Button size="lg" className="mt-6" asChild>
          <Link to="/partner/onboarding">Start your application <ArrowRight className="size-4" /></Link>
        </Button>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, value, label }: { icon: typeof Building2; value: string; label: string }) {
  return (
    <div className="text-center">
      <Icon className="size-5 text-primary mx-auto mb-2" />
      <div className="font-display text-2xl font-semibold">{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}
