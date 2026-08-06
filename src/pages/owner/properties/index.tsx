import * as React from "react";
import { Link } from "react-router-dom";
import { Plus, Search, MapPin, Star, BedDouble, Building2 } from "lucide-react";
import { OwnerPage } from "@/components/owner/owner-page";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/common/empty-state";
import { getOwnerProperties } from "@/data/owner";
import { formatINR } from "@/lib/format";

export default function OwnerPropertiesPage() {
  const [query, setQuery] = React.useState("");
  const properties = getOwnerProperties().filter((p) =>
    (p.name + p.city).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <OwnerPage
      title="Properties"
      description="Manage all your listed properties"
      actions={
        <Button size="sm" asChild><Link to="/owner/properties/new"><Plus className="size-3.5" /> Add property</Link></Button>
      }
    >
      <div className="relative max-w-sm mb-6">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input placeholder="Search properties..." className="pl-10" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      {properties.length === 0 ? (
        <EmptyState icon={Building2} title="No properties match your search" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {properties.map((p) => (
            <Link key={p.id} to={`/owner/properties/${p.id}`}>
              <Card className="overflow-hidden py-0 hover:shadow-elevated transition-shadow">
                <div className="aspect-16/9 relative overflow-hidden">
                  <img src={p.images[0]} alt={p.name} className="size-full object-cover" />
                  <Badge
                    variant={p.status === "live" ? "success" : "warning"}
                    className="absolute top-3 left-3 shadow-sm"
                  >
                    {p.status === "live" ? "Live" : "Under review"}
                  </Badge>
                </div>
                <div className="p-4 space-y-2.5">
                  <div>
                    <div className="font-display font-semibold truncate">{p.name}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                      <MapPin className="size-3" /> {p.area}, {p.city}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Star className="size-3 fill-accent text-accent" /> {p.rating} ({p.reviewCount})</span>
                    <span className="flex items-center gap-1"><BedDouble className="size-3" /> {p.rooms.length} room types</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <span className="text-sm font-semibold">{formatINR(p.basePrice)}<span className="text-xs font-normal text-muted-foreground">/night avg.</span></span>
                    <Badge variant="outline" className="text-[10px]">{p.type}</Badge>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </OwnerPage>
  );
}
