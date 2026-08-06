import * as React from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Map as MapIcon, List, SearchX, ChevronLeft, ChevronRight } from "lucide-react";
import { SearchBar } from "@/components/search/search-bar";
import { FilterSidebar, DEFAULT_FILTERS, type Filters } from "@/components/search/filter-sidebar";
import { ResultsMap } from "@/components/search/results-map";
import { PropertyCard } from "@/components/property/property-card";
import { EmptyState } from "@/components/common/empty-state";
import { Seo } from "@/components/common/seo";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from "@/components/ui/sheet";
import { PROPERTIES } from "@/data/properties";
import { paramsToSearchState } from "@/lib/search-params";
import type { Property } from "@/types";

const PAGE_SIZE = 8;
type SortKey = "popularity" | "price-asc" | "price-desc" | "rating";

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const search = paramsToSearchState(searchParams);
  const [filters, setFilters] = React.useState<Filters>(DEFAULT_FILTERS);
  const [sort, setSort] = React.useState<SortKey>("popularity");
  const [view, setView] = React.useState<"list" | "map">("list");
  const [page, setPage] = React.useState(1);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 550);
    return () => clearTimeout(t);
  }, [searchParams]);

  React.useEffect(() => setPage(1), [filters, sort, searchParams]);

  const destQuery = search.destination.split(",")[0]?.trim().toLowerCase();

  const filtered = React.useMemo(() => {
    let results: Property[] = PROPERTIES.filter((p) => p.status === "live");

    if (destQuery) {
      results = results.filter(
        (p) => p.city.toLowerCase().includes(destQuery) || p.state.toLowerCase().includes(destQuery)
      );
    }
    if (filters.types.length) results = results.filter((p) => filters.types.includes(p.type));
    if (filters.starRatings.length) results = results.filter((p) => filters.starRatings.includes(p.starRating));
    if (filters.amenities.length)
      results = results.filter((p) => filters.amenities.every((a) => p.amenities.includes(a)));
    if (filters.freeCancellation) results = results.filter((p) => p.freeCancellation);
    if (filters.instantConfirmation) results = results.filter((p) => p.instantConfirmation);
    if (filters.breakfastIncluded) results = results.filter((p) => p.breakfastIncluded);
    results = results.filter((p) => {
      const price = p.discountedPrice ?? p.basePrice;
      return price >= filters.priceRange[0] && price <= filters.priceRange[1];
    });

    switch (sort) {
      case "price-asc":
        results = [...results].sort((a, b) => (a.discountedPrice ?? a.basePrice) - (b.discountedPrice ?? b.basePrice));
        break;
      case "price-desc":
        results = [...results].sort((a, b) => (b.discountedPrice ?? b.basePrice) - (a.discountedPrice ?? a.basePrice));
        break;
      case "rating":
        results = [...results].sort((a, b) => b.rating - a.rating);
        break;
      default:
        results = [...results].sort((a, b) => Number(b.trending) - Number(a.trending) || b.reviewCount - a.reviewCount);
    }

    return results;
  }, [destQuery, filters, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageResults = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <Seo
        title="Search Stays"
        description="Search hotels, resorts, villas and homestays across India by destination, dates and guests — filter by price, amenities and property type."
        path="/search"
      />
      <div className="sticky top-18 z-30 bg-background/95 backdrop-blur-md border-b border-border py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SearchBar variant="compact" initial={search} />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
          <div>
            <h1 className="font-display text-2xl font-semibold">
              {search.destination ? `Stays in ${search.destination.split(",")[0]}` : "All stays across India"}
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {loading ? "Searching..." : `${filtered.length} propert${filtered.length === 1 ? "y" : "ies"} found`}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
              <SelectTrigger size="sm" className="w-44">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popularity">Popularity</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="rating">Guest Rating</SelectItem>
              </SelectContent>
            </Select>

            <div className="hidden sm:flex items-center rounded-full border border-border p-1">
              <Button
                size="sm"
                variant={view === "list" ? "default" : "ghost"}
                className="rounded-full h-8 px-3"
                onClick={() => setView("list")}
              >
                <List className="size-3.5" /> List
              </Button>
              <Button
                size="sm"
                variant={view === "map" ? "default" : "ghost"}
                className="rounded-full h-8 px-3"
                onClick={() => setView("map")}
              >
                <MapIcon className="size-3.5" /> Map
              </Button>
            </div>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="lg:hidden">
                  <SlidersHorizontal className="size-3.5" /> Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="px-5 overflow-y-auto flex-1">
                  <FilterSidebar filters={filters} onChange={setFilters} resultCount={filtered.length} />
                </div>
                <SheetFooter>
                  <Button onClick={() => setFilters(DEFAULT_FILTERS)} variant="outline">Reset</Button>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          <aside className="hidden lg:block">
            <div className="sticky top-40">
              <FilterSidebar filters={filters} onChange={setFilters} resultCount={filtered.length} />
            </div>
          </aside>

          <div>
            {view === "map" ? (
              <div className="h-[720px]">
                {loading ? <Skeleton className="size-full" /> : <ResultsMap properties={filtered} />}
              </div>
            ) : loading ? (
              <div className="grid sm:grid-cols-2 gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="space-y-3">
                    <Skeleton className="aspect-4/3 rounded-2xl" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <EmptyState
                icon={SearchX}
                title="No stays match your search"
                description="Try adjusting your filters or searching a different destination — we've got plenty of premium stays waiting."
                action={{ label: "Clear filters", onClick: () => setFilters(DEFAULT_FILTERS) }}
              />
            ) : (
              <>
                <div className="grid sm:grid-cols-2 gap-5">
                  {pageResults.map((p) => (
                    <PropertyCard key={p.id} property={p} showCompare />
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-10">
                    <Button variant="outline" size="icon-sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)} aria-label="Previous page">
                      <ChevronLeft className="size-4" />
                    </Button>
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <Button
                        key={i}
                        variant={page === i + 1 ? "default" : "outline"}
                        size="icon-sm"
                        onClick={() => setPage(i + 1)}
                        aria-label={`Page ${i + 1}`}
                        aria-current={page === i + 1 ? "page" : undefined}
                      >
                        {i + 1}
                      </Button>
                    ))}
                    <Button variant="outline" size="icon-sm" disabled={page === totalPages} onClick={() => setPage((p) => p + 1)} aria-label="Next page">
                      <ChevronRight className="size-4" />
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
