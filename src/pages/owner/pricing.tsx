import * as React from "react";
import { toast } from "sonner";
import { Plus, Sparkles, Tag, Percent, CalendarRange } from "lucide-react";
import { OwnerPage } from "@/components/owner/owner-page";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getOwnerProperties, COUPONS } from "@/data/owner";
import { formatINR } from "@/lib/format";

const SEASONAL_RULES = [
  { id: "sr-1", name: "Diwali Festival Rush", range: "15 Oct – 5 Nov 2026", adjustment: "+35%", property: "All properties" },
  { id: "sr-2", name: "Monsoon Discount", range: "1 Jul – 31 Aug 2026", adjustment: "-15%", property: "Misty Meadows Homestay" },
  { id: "sr-3", name: "New Year's Eve Premium", range: "28 Dec – 2 Jan 2027", adjustment: "+50%", property: "All properties" },
  { id: "sr-4", name: "Summer Peak Season", range: "1 Apr – 15 Jun 2026", adjustment: "+20%", property: "Capital Grand Hotel" },
];

const COUPON_STATUS: Record<string, "success" | "outline" | "destructive"> = {
  active: "success",
  scheduled: "outline",
  expired: "destructive",
};

export default function OwnerPricingPage() {
  const properties = getOwnerProperties();
  const [propertyId, setPropertyId] = React.useState(properties[0]?.id);
  const property = properties.find((p) => p.id === propertyId) ?? properties[0];
  const [weekendBoost, setWeekendBoost] = React.useState(true);

  if (!property) return null;

  return (
    <OwnerPage title="Pricing" description="Set base rates, seasonal pricing and coupons">
      <Tabs defaultValue="base">
        <TabsList>
          <TabsTrigger value="base">Room pricing</TabsTrigger>
          <TabsTrigger value="seasonal">Seasonal & festival</TabsTrigger>
          <TabsTrigger value="coupons">Coupons</TabsTrigger>
          <TabsTrigger value="dynamic">Dynamic pricing</TabsTrigger>
        </TabsList>

        <TabsContent value="base" className="mt-6 space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <Select value={property.id} onValueChange={setPropertyId}>
              <SelectTrigger className="w-64"><SelectValue /></SelectTrigger>
              <SelectContent>
                {properties.map((p) => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
              </SelectContent>
            </Select>
            <label className="flex items-center gap-2.5 text-sm">
              <Switch checked={weekendBoost} onCheckedChange={setWeekendBoost} />
              Apply weekend pricing (Fri–Sun)
            </label>
          </div>

          <Card>
            <CardContent className="px-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Room type</TableHead>
                    <TableHead>Base price / night</TableHead>
                    <TableHead>{weekendBoost ? "Weekend price" : "—"}</TableHead>
                    <TableHead>Inventory</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {property.rooms.map((room) => (
                    <TableRow key={room.id}>
                      <TableCell className="font-medium">{room.name}</TableCell>
                      <TableCell>
                        <Input
                          defaultValue={room.basePrice}
                          className="w-32 h-9"
                          onBlur={() => toast.success(`Base price updated for ${room.name}`)}
                        />
                      </TableCell>
                      <TableCell>
                        {weekendBoost ? (
                          <Input defaultValue={Math.round(room.basePrice * 1.2)} className="w-32 h-9" />
                        ) : (
                          <span className="text-muted-foreground text-sm">Same as base</span>
                        )}
                      </TableCell>
                      <TableCell>{room.inventory} rooms</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">Edit</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="seasonal" className="mt-6 space-y-4">
          <div className="flex justify-end">
            <Button size="sm"><Plus className="size-3.5" /> Add pricing rule</Button>
          </div>
          {SEASONAL_RULES.map((rule) => (
            <Card key={rule.id} className="py-4">
              <CardContent className="px-4 flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center size-10 rounded-xl bg-accent/15 text-accent shrink-0">
                    <CalendarRange className="size-5" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">{rule.name}</div>
                    <div className="text-xs text-muted-foreground">{rule.range} · {rule.property}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={rule.adjustment.startsWith("+") ? "accent" : "success"}>{rule.adjustment}</Badge>
                  <Button variant="ghost" size="sm">Edit</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="coupons" className="mt-6 space-y-4">
          <div className="flex justify-end">
            <Button size="sm"><Plus className="size-3.5" /> Create coupon</Button>
          </div>
          <Card>
            <CardContent className="px-0">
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

        <TabsContent value="dynamic" className="mt-6">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="px-6 py-10 text-center">
              <div className="flex items-center justify-center size-14 rounded-2xl bg-primary/10 text-primary mx-auto mb-4">
                <Sparkles className="size-6" />
              </div>
              <h3 className="font-display text-xl font-semibold">Dynamic pricing is coming soon</h3>
              <p className="text-muted-foreground max-w-md mx-auto mt-2 text-sm">
                Automatically adjust your rates based on local demand, competitor pricing and
                occupancy trends — powered by Raja Residency's pricing intelligence engine.
              </p>
              <Badge variant="soft" className="mt-4"><Percent className="size-3" /> In development</Badge>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </OwnerPage>
  );
}
