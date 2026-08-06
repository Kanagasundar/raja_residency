import * as React from "react";
import {
  Sparkles,
  TrendingUp,
  Clock3,
  Gem,
  Wallet,
  Users,
  Briefcase,
  PawPrint,
  Umbrella,
  Mountain,
  Landmark,
  BadgePercent,
  ThumbsUp,
  Compass,
  History,
  MapPin,
} from "lucide-react";
import { PropertyShelf } from "@/components/marketplace/property-shelf";
import { Seo } from "@/components/common/seo";
import { CityCard } from "@/components/home/city-card";
import { Badge } from "@/components/ui/badge";
import { PROPERTIES } from "@/data/properties";
import { CITIES } from "@/data/cities";
import { useRecentlyViewed } from "@/lib/recently-viewed";
import {
  getFeaturedCollection,
  getTrendingCollection,
  getNewListingsCollection,
  getRecentlyAddedCollection,
  getLuxuryCollection,
  getBudgetCollection,
  getFamilyCollection,
  getBusinessHotelsCollection,
  getPetFriendlyCollection,
  getBeachResortsCollection,
  getHillStationsCollection,
  getHeritageCollection,
  getBestValueCollection,
  getRecommendedCollection,
  getSeasonalCollection,
} from "@/data/collections";

const JUMP_LINKS = [
  { id: "recommended", label: "Recommended" },
  { id: "trending", label: "Trending" },
  { id: "luxury", label: "Luxury" },
  { id: "budget", label: "Budget" },
  { id: "family", label: "Family" },
  { id: "business", label: "Business" },
  { id: "pet-friendly", label: "Pet Friendly" },
  { id: "beach", label: "Beach Resorts" },
  { id: "hills", label: "Hill Stations" },
  { id: "heritage", label: "Heritage" },
];

export default function CollectionsPage() {
  const { ids } = useRecentlyViewed();
  const recentlyViewed = ids.map((id) => PROPERTIES.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-14">
      <Seo
        title="Explore Collections"
        description="Browse curated collections of India's best stays — luxury, budget, family, business, beach, hills, heritage and more."
        path="/collections"
      />
      <div className="max-w-2xl">
        <Badge variant="soft" className="mb-3"><Compass className="size-3" /> Marketplace</Badge>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold">Explore every kind of stay</h1>
        <p className="text-muted-foreground mt-3">
          Curated collections across hotels, resorts, villas, homestays and heritage
          properties — handpicked for every kind of trip.
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
        {JUMP_LINKS.map((j) => (
          <a
            key={j.id}
            href={`#${j.id}`}
            className="shrink-0 rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-secondary/60 hover:border-primary/30 transition-colors"
          >
            {j.label}
          </a>
        ))}
      </div>

      <section>
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold flex items-center gap-2"><MapPin className="size-5 text-primary" /> Featured destinations</h2>
            <p className="text-sm text-muted-foreground mt-0.5">Where India is booking right now</p>
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
          {CITIES.map((city) => <CityCard key={city.id} city={city} />)}
        </div>
      </section>

      {recentlyViewed.length > 0 && (
        <PropertyShelf id="recently-viewed" icon={History} title="Recently viewed" subtitle="Pick up where you left off" properties={recentlyViewed} />
      )}

      <PropertyShelf id="recommended" icon={ThumbsUp} title="Recommended for you" subtitle="Popular with travellers like you" properties={getRecommendedCollection()} />
      <PropertyShelf icon={Sparkles} title="Featured properties" subtitle="Handpicked by our editors" properties={getFeaturedCollection()} />
      <PropertyShelf id="trending" icon={TrendingUp} title="Trending now" subtitle="Booked most in the last 7 days" properties={getTrendingCollection()} />
      <PropertyShelf icon={Clock3} title="New listings" subtitle="Freshly added to Raja Residency" properties={getNewListingsCollection()} />
      <PropertyShelf icon={Clock3} title="Recently added" subtitle="The latest properties on the marketplace" properties={getRecentlyAddedCollection()} />
      <PropertyShelf id="luxury" icon={Gem} title="Luxury collection" subtitle="5-star stays for a special occasion" properties={getLuxuryCollection()} />
      <PropertyShelf id="budget" icon={Wallet} title="Budget collection" subtitle="Great stays that won't break the bank" properties={getBudgetCollection()} />
      <PropertyShelf id="family" icon={Users} title="Family collection" subtitle="Spacious stays with room to breathe" properties={getFamilyCollection()} />
      <PropertyShelf id="business" icon={Briefcase} title="Business hotels" subtitle="Reliable wifi, workspaces, city-centre locations" properties={getBusinessHotelsCollection()} />
      <PropertyShelf id="pet-friendly" icon={PawPrint} title="Pet friendly" subtitle="Bring the whole family along" properties={getPetFriendlyCollection()} />
      <PropertyShelf id="beach" icon={Umbrella} title="Beach resorts" subtitle="Sun, sand and sea views" properties={getBeachResortsCollection()} />
      <PropertyShelf id="hills" icon={Mountain} title="Hill stations" subtitle="Cool air and mountain views" properties={getHillStationsCollection()} />
      <PropertyShelf id="heritage" icon={Landmark} title="Heritage hotels" subtitle="Palaces and havelis with centuries of history" properties={getHeritageCollection()} />
      <PropertyShelf icon={BadgePercent} title="Best value" subtitle="Highest rated for the price" properties={getBestValueCollection()} />
      <PropertyShelf icon={Mountain} title="Seasonal picks: monsoon in the hills" subtitle="Misty mornings and green landscapes" properties={getSeasonalCollection()} />
    </div>
  );
}
