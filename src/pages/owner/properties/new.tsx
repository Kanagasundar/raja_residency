import * as React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Upload, Hotel, Trees, Home, Building2, Landmark, Warehouse, Tent, DoorOpen } from "lucide-react";
import { OwnerPage } from "@/components/owner/owner-page";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AMENITY_META } from "@/data/amenities";
import { Checkbox } from "@/components/ui/checkbox";
import type { AmenityKey, PropertyType } from "@/types";
import { cn } from "@/lib/utils";

const TYPES: { type: PropertyType; label: string; icon: typeof Hotel }[] = [
  { type: "hotel", label: "Hotel", icon: Hotel },
  { type: "resort", label: "Resort", icon: Trees },
  { type: "villa", label: "Villa", icon: Home },
  { type: "homestay", label: "Homestay", icon: Building2 },
  { type: "heritage", label: "Heritage", icon: Landmark },
  { type: "farm-stay", label: "Farm Stay", icon: Warehouse },
  { type: "hostel", label: "Hostel", icon: Tent },
  { type: "apartment", label: "Apartment", icon: DoorOpen },
];

export default function OwnerNewPropertyPage() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = React.useState<PropertyType>("hotel");
  const [amenities, setAmenities] = React.useState<Set<AmenityKey>>(new Set(["wifi", "parking"]));

  const toggleAmenity = (key: AmenityKey) => {
    setAmenities((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Property submitted for review — we'll verify it within 24-48 hours");
    navigate("/owner/properties");
  };

  return (
    <OwnerPage title="Add a new property" description="List a new property on Raja Residency">
      <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
        <Card>
          <CardHeader><CardTitle>Property type</CardTitle><CardDescription>Choose the category that best fits</CardDescription></CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {TYPES.map((t) => (
                <button
                  type="button"
                  key={t.type}
                  onClick={() => setSelectedType(t.type)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-xl border px-3 py-4 text-sm font-medium transition-colors",
                    selectedType === t.type ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-secondary/60"
                  )}
                >
                  <t.icon className="size-5" />
                  {t.label}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Basic details</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="pname">Property name</Label>
              <Input id="pname" placeholder="e.g. Sunset Bay Resort" required />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5"><Label htmlFor="city">City</Label><Input id="city" placeholder="e.g. Goa" required /></div>
              <div className="space-y-1.5"><Label htmlFor="area">Area / locality</Label><Input id="area" placeholder="e.g. Candolim" required /></div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="address">Full address</Label>
              <Input id="address" placeholder="Street, landmark, pin code" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="desc">Description</Label>
              <Textarea id="desc" rows={5} placeholder="Tell guests what makes this property special..." required />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Photos</CardTitle><CardDescription>Add at least 5 high-quality photos</CardDescription></CardHeader>
          <CardContent>
            <button
              type="button"
              className="w-full aspect-21/9 rounded-xl border-2 border-dashed border-border flex flex-col items-center justify-center gap-2 text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors"
            >
              <Upload className="size-6" />
              <span className="text-sm font-medium">Click to upload, or drag and drop</span>
              <span className="text-xs">PNG, JPG up to 10MB each</span>
            </button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Amenities</CardTitle></CardHeader>
          <CardContent className="grid sm:grid-cols-2 gap-3">
            {(Object.keys(AMENITY_META) as AmenityKey[]).map((key) => {
              const meta = AMENITY_META[key];
              return (
                <label key={key} className="flex items-center gap-2.5 cursor-pointer">
                  <Checkbox checked={amenities.has(key)} onCheckedChange={() => toggleAmenity(key)} />
                  <meta.icon className="size-3.5 text-muted-foreground" />
                  <span className="text-sm">{meta.label}</span>
                </label>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Base pricing</CardTitle></CardHeader>
          <CardContent className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5"><Label htmlFor="price">Starting price / night (₹)</Label><Input id="price" type="number" placeholder="4500" required /></div>
            <div className="space-y-1.5"><Label htmlFor="stars">Star rating</Label><Input id="stars" type="number" min={1} max={5} placeholder="4" /></div>
          </CardContent>
        </Card>

        <div className="flex items-center gap-3">
          <Button type="submit">Submit for review</Button>
          <Button type="button" variant="outline" onClick={() => navigate("/owner/properties")}>Cancel</Button>
        </div>
      </form>
    </OwnerPage>
  );
}
