import { Heart } from "lucide-react";
import { useWishlist } from "@/lib/wishlist";
import { PROPERTIES } from "@/data/properties";
import { PropertyCard } from "@/components/property/property-card";
import { EmptyState } from "@/components/common/empty-state";

export default function WishlistPage() {
  const { ids } = useWishlist();
  const saved = PROPERTIES.filter((p) => ids.has(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-3xl sm:text-4xl font-semibold">Your wishlist</h1>
      <p className="text-muted-foreground mt-2">
        {saved.length > 0 ? `${saved.length} stay${saved.length > 1 ? "s" : ""} saved for later` : "Stays you save will show up here."}
      </p>

      {saved.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Nothing saved yet"
          description="Tap the heart icon on any property to save it here for easy access later."
          action={{ label: "Explore stays", href: "/search" }}
          className="mt-10"
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {saved.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      )}
    </div>
  );
}
