import * as React from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { toast } from "sonner";
import {
  Star,
  MapPin,
  IndianRupee,
  CalendarCheck,
  Trash2,
  Upload,
  Plus,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";
import { OwnerPage } from "@/components/owner/owner-page";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RoomCard } from "@/components/property/room-card";
import { AMENITY_META } from "@/data/amenities";
import { getOwnerProperties } from "@/data/owner";
import { OWNER_BOOKINGS } from "@/data/owner-bookings";
import { formatINR } from "@/lib/format";
import type { AmenityKey } from "@/types";

const ALL_AMENITIES = Object.keys(AMENITY_META) as AmenityKey[];

export default function OwnerPropertyDetailPage() {
  const { id } = useParams();
  const property = getOwnerProperties().find((p) => p.id === id);
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const [live, setLive] = React.useState(property?.status === "live");
  const [enabledAmenities, setEnabledAmenities] = React.useState<Set<AmenityKey>>(
    new Set(property?.amenities ?? [])
  );

  if (!property) return <Navigate to="/owner/properties" replace />;

  const propertyBookings = OWNER_BOOKINGS.filter((b) => b.propertyId === property.id);
  const monthRevenue = propertyBookings
    .filter((b) => ["completed", "checked-out", "checked-in", "confirmed"].includes(b.status))
    .reduce((s, b) => s + b.payout, 0);

  const toggleAmenity = (key: AmenityKey) => {
    setEnabledAmenities((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  return (
    <OwnerPage
      title={property.name}
      description={`${property.area}, ${property.city}`}
      actions={
        <>
          <Button variant="outline" size="sm" asChild>
            <Link to={`/property/${property.slug}`} target="_blank">Preview live listing</Link>
          </Button>
          <Button size="sm" onClick={() => toast.success("Changes saved")}>Save changes</Button>
        </>
      }
    >
      <div className="rounded-2xl overflow-hidden h-52 sm:h-64 relative mb-6">
        <img src={property.images[0]} alt={property.name} className="size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div className="text-white">
            <Badge variant={property.status === "live" ? "success" : "warning"} className="mb-2">
              {property.status === "live" ? "Live" : "Under review"}
            </Badge>
            <h2 className="font-display text-2xl font-semibold">{property.name}</h2>
            <div className="flex items-center gap-1 text-sm text-white/85 mt-1"><MapPin className="size-3.5" /> {property.address}</div>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <Card className="py-4"><CardContent className="px-4 flex items-center gap-3">
          <div className="flex items-center justify-center size-10 rounded-xl bg-accent/15 text-accent"><Star className="size-5" /></div>
          <div><div className="text-xs text-muted-foreground">Rating</div><div className="font-display font-semibold text-lg">{property.rating} <span className="text-xs text-muted-foreground font-normal">({property.reviewCount})</span></div></div>
        </CardContent></Card>
        <Card className="py-4"><CardContent className="px-4 flex items-center gap-3">
          <div className="flex items-center justify-center size-10 rounded-xl bg-primary/10 text-primary"><IndianRupee className="size-5" /></div>
          <div><div className="text-xs text-muted-foreground">Revenue this month</div><div className="font-display font-semibold text-lg">{formatINR(monthRevenue, { compact: true })}</div></div>
        </CardContent></Card>
        <Card className="py-4"><CardContent className="px-4 flex items-center gap-3">
          <div className="flex items-center justify-center size-10 rounded-xl bg-info/10 text-info"><CalendarCheck className="size-5" /></div>
          <div><div className="text-xs text-muted-foreground">Active bookings</div><div className="font-display font-semibold text-lg">{propertyBookings.filter((b) => ["confirmed", "checked-in", "pending"].includes(b.status)).length}</div></div>
        </CardContent></Card>
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="flex-wrap h-auto">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="rooms">Rooms</TabsTrigger>
          <TabsTrigger value="gallery">Gallery</TabsTrigger>
          <TabsTrigger value="amenities">Amenities</TabsTrigger>
          <TabsTrigger value="policies">Policies</TabsTrigger>
          <TabsTrigger value="nearby">Nearby</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Basic information</CardTitle><CardDescription>Visible to guests on your listing</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label>Property name</Label>
                <Input defaultValue={property.name} />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5"><Label>City</Label><Input defaultValue={property.city} /></div>
                <div className="space-y-1.5"><Label>Area / locality</Label><Input defaultValue={property.area} /></div>
              </div>
              <div className="space-y-1.5">
                <Label>Address</Label>
                <Input defaultValue={property.address} />
              </div>
              <div className="space-y-1.5">
                <Label>Description</Label>
                <Textarea rows={5} defaultValue={property.description} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rooms" className="mt-6 space-y-4">
          <div className="flex justify-end">
            <Button size="sm" variant="outline"><Plus className="size-3.5" /> Add room type</Button>
          </div>
          {property.rooms.map((room) => (
            <RoomCard key={room.id} room={room} onSelect={() => toast.info(`Edit ${room.name} — opens room editor`)} />
          ))}
        </TabsContent>

        <TabsContent value="gallery" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Photo gallery</CardTitle><CardDescription>{property.images.length} photos live on your listing</CardDescription></CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {property.images.map((img, i) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden">
                    <img src={img} alt="" className="size-full object-cover" />
                  </div>
                ))}
                <button className="aspect-square rounded-xl border-2 border-dashed border-border flex flex-col items-center justify-center gap-1.5 text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors">
                  <Upload className="size-5" />
                  <span className="text-xs font-medium">Upload photos</span>
                </button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="amenities" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Amenities</CardTitle><CardDescription>Toggle what's available at this property</CardDescription></CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-3">
              {ALL_AMENITIES.map((key) => {
                const meta = AMENITY_META[key];
                return (
                  <label key={key} className="flex items-center justify-between rounded-xl border border-border px-4 py-3">
                    <span className="flex items-center gap-2.5 text-sm"><meta.icon className="size-4 text-muted-foreground" /> {meta.label}</span>
                    <Switch checked={enabledAmenities.has(key)} onCheckedChange={() => toggleAmenity(key)} />
                  </label>
                );
              })}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="policies" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Policies</CardTitle><CardDescription>Shown to guests before they book</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5"><Label>Check-in time</Label><Input defaultValue={property.policies.checkIn} /></div>
                <div className="space-y-1.5"><Label>Check-out time</Label><Input defaultValue={property.policies.checkOut} /></div>
              </div>
              <div className="space-y-1.5"><Label>Cancellation policy</Label><Textarea rows={3} defaultValue={property.policies.cancellation} /></div>
              <div className="space-y-1.5"><Label>Children policy</Label><Textarea rows={2} defaultValue={property.policies.children} /></div>
              <div className="space-y-1.5"><Label>Pet policy</Label><Textarea rows={2} defaultValue={property.policies.pets} /></div>
              <div className="space-y-1.5"><Label>ID proof requirements</Label><Textarea rows={2} defaultValue={property.policies.idProof} /></div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="nearby" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Nearby attractions</CardTitle><CardDescription>Help guests picture the neighbourhood</CardDescription></CardHeader>
            <CardContent className="space-y-2.5">
              {property.nearbyAttractions.map((n) => (
                <div key={n.name} className="flex items-center justify-between rounded-xl border border-border px-4 py-3">
                  <div>
                    <div className="text-sm font-medium">{n.name}</div>
                    <div className="text-xs text-muted-foreground">{n.type}</div>
                  </div>
                  <Badge variant="outline">{n.distance}</Badge>
                </div>
              ))}
              <Button variant="outline" size="sm"><Plus className="size-3.5" /> Add attraction</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="mt-6 space-y-5">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><ShieldCheck className="size-4 text-success" /> Verification status</CardTitle></CardHeader>
            <CardContent>
              <div className="flex items-center justify-between rounded-xl border border-border px-4 py-3.5">
                <div>
                  <div className="text-sm font-medium">{property.status === "live" ? "Verified & live" : "Pending verification"}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {property.status === "live" ? "Your property passed quality review and is bookable." : "Our team is reviewing your listing — usually takes 24-48 hours."}
                  </div>
                </div>
                <Badge variant={property.status === "live" ? "success" : "warning"}>{property.status === "live" ? "Verified" : "In review"}</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Listing visibility</CardTitle></CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">{live ? "Visible to guests" : "Hidden from search"}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Temporarily pause new bookings without deleting your listing.</div>
                </div>
                <Switch checked={live} onCheckedChange={(v) => { setLive(v); toast.success(v ? "Property is now live" : "Property paused"); }} />
              </div>
            </CardContent>
          </Card>

          <Card className="border-destructive/30">
            <CardHeader><CardTitle className="text-destructive flex items-center gap-2"><AlertTriangle className="size-4" /> Danger zone</CardTitle></CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">Delete this property</div>
                  <div className="text-xs text-muted-foreground mt-0.5">This will permanently remove the listing and all its data.</div>
                </div>
                <Button variant="destructive" size="sm" onClick={() => setDeleteOpen(true)}>
                  <Trash2 className="size-3.5" /> Delete property
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete {property.name}?</DialogTitle>
            <DialogDescription>
              This action can't be undone. All room types, pricing, and booking history for this
              property will be permanently removed from your account.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>Cancel</Button>
            <Button
              variant="destructive"
              onClick={() => {
                setDeleteOpen(false);
                toast.success(`${property.name} deleted`);
              }}
            >
              Yes, delete property
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </OwnerPage>
  );
}
