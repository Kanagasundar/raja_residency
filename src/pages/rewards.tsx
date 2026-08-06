import { Crown, Gem, Award, Medal, Gift, Wallet, Percent, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Seo } from "@/components/common/seo";
import { cn } from "@/lib/utils";

const TIERS = [
  { name: "Silver", icon: Medal, threshold: "0 – 2 stays", perks: ["5% reward points on every stay", "Standard support"], tone: "bg-secondary text-foreground" },
  { name: "Gold", icon: Award, threshold: "3 – 7 stays", perks: ["8% reward points", "Free late checkout", "Priority support"], tone: "bg-accent/15 text-accent" },
  { name: "Platinum", icon: Gem, threshold: "8 – 14 stays", perks: ["12% reward points", "Room upgrades when available", "Dedicated support line"], tone: "bg-primary/15 text-primary" },
  { name: "Crown", icon: Crown, threshold: "15+ stays", perks: ["15% reward points", "Complimentary breakfast", "Early access to sales", "Personal travel concierge"], tone: "bg-foreground text-background" },
];

const OFFERS = [
  { title: "Double points weekend", description: "Earn 2x reward points on bookings made Fri–Sun this month.", code: "DOUBLEPTS" },
  { title: "500 bonus points", description: "Complete your profile and get an instant 500-point bonus.", code: "PROFILE500" },
  { title: "Member-only 15% off", description: "Exclusive discount on select heritage properties for Gold+ members.", code: "MEMBER15" },
];

export default function RewardsPage() {
  const currentPoints = 2450;
  const currentTier = "Gold";
  const nextTierAt = 5000;

  return (
    <div>
      <Seo
        title="Raja Rewards — Loyalty Program"
        description="Earn points on every stay and redeem them for free nights, upgrades and member-only rates with Raja Rewards."
        path="/rewards"
      />
      <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <Badge variant="accent" className="mb-4"><Sparkles className="size-3" /> Raja Rewards</Badge>
          <h1 className="font-display text-3xl sm:text-4xl font-medium max-w-xl text-balance">Earn more from every stay</h1>
          <p className="mt-4 text-primary-foreground/85 max-w-lg">
            Every booking earns points toward free nights, upgrades and member-only rates —
            automatically, no extra card required.
          </p>

          <Card className="mt-8 max-w-md bg-card/95">
            <CardContent className="px-5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-xs text-muted-foreground">Your balance</div>
                  <div className="font-display text-3xl font-bold">{currentPoints.toLocaleString("en-IN")} pts</div>
                </div>
                <Badge variant="soft" className="text-sm"><Award className="size-3.5" /> {currentTier} member</Badge>
              </div>
              <div className="h-2 rounded-full bg-secondary overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: `${(currentPoints / nextTierAt) * 100}%` }} />
              </div>
              <div className="text-xs text-muted-foreground mt-2">{nextTierAt - currentPoints} points to Platinum</div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-center">Membership tiers</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {TIERS.map((t) => (
            <Card
              key={t.name}
              className={cn(
                "transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated",
                t.name === currentTier ? "border-primary shadow-elevated" : ""
              )}
            >
              <CardContent className="px-5">
                <div className={`flex items-center justify-center size-11 rounded-xl mb-4 ${t.tone}`}>
                  <t.icon className="size-5" />
                </div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-semibold text-lg">{t.name}</h3>
                  {t.name === currentTier && <Badge variant="success" className="text-[10px]">Your tier</Badge>}
                </div>
                <div className="text-xs text-muted-foreground mt-1">{t.threshold} per year</div>
                <Separator className="my-4" />
                <ul className="space-y-2">
                  {t.perks.map((p) => (
                    <li key={p} className="text-sm text-muted-foreground flex items-start gap-2">
                      <Sparkles className="size-3.5 text-accent shrink-0 mt-0.5" /> {p}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="bg-secondary/40 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-center">Exclusive member offers</h2>
          <div className="grid sm:grid-cols-3 gap-5 mt-10">
            {OFFERS.map((o) => (
              <Card key={o.title} className="transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">
                <CardContent className="px-5">
                  <Gift className="size-6 text-primary mb-3" />
                  <h3 className="font-semibold text-sm">{o.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1.5">{o.description}</p>
                  <Badge variant="outline" className="mt-3 font-mono">{o.code}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 gap-8 items-center">
          <div>
            <Wallet className="size-8 text-primary mb-3" />
            <h2 className="font-display text-2xl font-semibold">Rewards wallet</h2>
            <p className="text-muted-foreground mt-2 text-sm">
              A dedicated wallet to track, redeem and gift your points is on the way — for now,
              your points are automatically applied at checkout.
            </p>
            <Badge variant="soft" className="mt-3">In development</Badge>
          </div>
          <div>
            <Percent className="size-8 text-primary mb-3" />
            <h2 className="font-display text-2xl font-semibold">How points work</h2>
            <p className="text-muted-foreground mt-2 text-sm">
              Earn points on the pre-tax value of every completed stay. Redeem 100 points for
              ₹50 off any future booking — no blackout dates, no expiry for active members.
            </p>
          </div>
        </div>
        <div className="text-center mt-10">
          <Button size="lg" asChild><Link to="/search">Start earning — book a stay <ArrowRight className="size-4" /></Link></Button>
        </div>
      </div>
    </div>
  );
}
