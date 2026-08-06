import * as React from "react";
import { toast } from "sonner";
import { Plus, Sparkles, MapPin, Tag, Megaphone } from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PROPERTIES } from "@/data/properties";
import { CITIES } from "@/data/cities";
import { COUPONS } from "@/data/owner";
import { formatINR } from "@/lib/format";

const COUPON_STATUS: Record<string, "success" | "outline" | "destructive"> = {
  active: "success",
  scheduled: "outline",
  expired: "destructive",
};

const CAMPAIGNS = [
  { id: "camp-1", name: "Independence Day Weekend", channel: "Homepage + Email", audience: "All users", startDate: "9 Aug 2026", endDate: "15 Aug 2026", status: "scheduled" as const },
  { id: "camp-2", name: "Monsoon Getaway Sale", channel: "Homepage banner", audience: "Kerala & Goa searchers", startDate: "1 Jul 2026", endDate: "31 Aug 2026", status: "active" as const },
  { id: "camp-3", name: "Diwali Festival Push", channel: "Email + Push notification", audience: "Repeat guests", startDate: "15 Oct 2026", endDate: "5 Nov 2026", status: "scheduled" as const },
  { id: "camp-4", name: "New Year's Eve Premium", channel: "Homepage + Social", audience: "All users", startDate: "20 Dec 2026", endDate: "2 Jan 2027", status: "scheduled" as const },
];

export default function AdminMarketplacePage() {
  const [featuredProps, setFeaturedProps] = React.useState(new Set(PROPERTIES.filter((p) => p.featured).map((p) => p.id)));
  const [featuredCities, setFeaturedCities] = React.useState(new Set(CITIES.filter((c) => c.trending).map((c) => c.id)));

  const toggleProp = (id: string, name: string) => {
    setFeaturedProps((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      toast.success(next.has(id) ? `${name} featured on homepage` : `${name} removed from featured`);
      return next;
    });
  };

  const toggleCity = (id: string, name: string) => {
    setFeaturedCities((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      toast.success(next.has(id) ? `${name} marked trending` : `${name} removed from trending`);
      return next;
    });
  };

  return (
    <AdminPage title="Marketplace promotions" description="Featured listings, coupons, and homepage campaigns">
      <Tabs defaultValue="featured">
        <TabsList className="flex-wrap h-auto">
          <TabsTrigger value="featured">Featured</TabsTrigger>
          <TabsTrigger value="coupons">Coupons & offers</TabsTrigger>
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
        </TabsList>

        <TabsContent value="featured" className="mt-6 grid lg:grid-cols-2 gap-5">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><Sparkles className="size-4 text-accent" /> Featured properties</CardTitle><CardDescription>Shown in "Handpicked for you" on the homepage</CardDescription></CardHeader>
            <CardContent className="space-y-2.5 max-h-[480px] overflow-y-auto">
              {PROPERTIES.map((p) => (
                <label key={p.id} className="flex items-center justify-between gap-3 rounded-xl border border-border px-3.5 py-2.5">
                  <span className="flex items-center gap-2.5 min-w-0">
                    <img src={p.images[0]} alt="" className="size-8 rounded-lg object-cover shrink-0" />
                    <span className="text-sm font-medium truncate">{p.name}</span>
                  </span>
                  <Switch checked={featuredProps.has(p.id)} onCheckedChange={() => toggleProp(p.id, p.name)} />
                </label>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><MapPin className="size-4 text-primary" /> Featured cities</CardTitle><CardDescription>Shown in "Trending destinations"</CardDescription></CardHeader>
            <CardContent className="space-y-2.5 max-h-[480px] overflow-y-auto">
              {CITIES.map((c) => (
                <label key={c.id} className="flex items-center justify-between gap-3 rounded-xl border border-border px-3.5 py-2.5">
                  <span className="flex items-center gap-2.5 min-w-0">
                    <img src={c.image} alt="" className="size-8 rounded-lg object-cover shrink-0" />
                    <span className="text-sm font-medium truncate">{c.name}</span>
                  </span>
                  <Switch checked={featuredCities.has(c.id)} onCheckedChange={() => toggleCity(c.id, c.name)} />
                </label>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="coupons" className="mt-6">
          <div className="flex justify-end mb-4">
            <Button size="sm"><Plus className="size-3.5" /> Create coupon</Button>
          </div>
          <Card className="py-0">
            <CardContent className="px-0 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Discount</TableHead>
                    <TableHead>Applies to</TableHead>
                    <TableHead>Validity</TableHead>
                    <TableHead>Usage</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {COUPONS.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell className="font-mono font-semibold flex items-center gap-1.5"><Tag className="size-3.5 text-muted-foreground" />{c.code}</TableCell>
                      <TableCell>{c.discountPercent}% up to {formatINR(c.maxDiscount, { compact: true })}</TableCell>
                      <TableCell className="text-sm">{c.appliesTo}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{c.validFrom} – {c.validTill}</TableCell>
                      <TableCell className="text-sm">{c.usedCount} / {c.usageLimit}</TableCell>
                      <TableCell><Badge variant={COUPON_STATUS[c.status]} className="capitalize">{c.status}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="campaigns" className="mt-6">
          <div className="flex justify-end mb-4">
            <Button size="sm"><Plus className="size-3.5" /> New campaign</Button>
          </div>
          <div className="space-y-3">
            {CAMPAIGNS.map((c) => (
              <Card key={c.id} className="py-4">
                <CardContent className="px-4 flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center size-10 rounded-xl bg-accent/15 text-accent shrink-0"><Megaphone className="size-5" /></div>
                    <div>
                      <div className="font-medium text-sm">{c.name}</div>
                      <div className="text-xs text-muted-foreground">{c.channel} · {c.audience}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">{c.startDate} – {c.endDate}</span>
                    <Badge variant={c.status === "active" ? "success" : "outline"} className="capitalize">{c.status}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </AdminPage>
  );
}
