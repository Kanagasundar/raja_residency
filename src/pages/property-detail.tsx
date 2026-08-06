import * as React from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Heart,
  Share2,
  ShieldAlert,
  Wrench,
  Star,
  Users2,
  Sparkles,
} from "lucide-react";
import { getPropertyBySlug, getSimilarProperties } from "@/data/properties";
import { AMENITY_META } from "@/data/amenities";
import type { RoomType } from "@/types";
import { PropertyGallery } from "@/components/property/gallery";
import { RoomCard } from "@/components/property/room-card";
import { ReviewCard, RatingBreakdownBars } from "@/components/property/review-card";
import { BookingPanel } from "@/components/property/booking-panel";
import { PropertyCard } from "@/components/property/property-card";
import { RatingStars } from "@/components/common/rating-stars";
import { Seo } from "@/components/common/seo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useWishlist } from "@/lib/wishlist";
import { useRecentlyViewed } from "@/lib/recently-viewed";
import { formatINR } from "@/lib/format";
import { toast } from "sonner";

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "rooms", label: "Rooms" },
  { id: "amenities", label: "Amenities" },
  { id: "reviews", label: "Reviews" },
  { id: "location", label: "Location" },
  { id: "policies", label: "Policies" },
  { id: "faqs", label: "FAQs" },
];

export default function PropertyDetailPage() {
  const { slug } = useParams();
  const property = slug ? getPropertyBySlug(slug) : undefined;
  const { isSaved, toggle } = useWishlist();
  const { record } = useRecentlyViewed();
  const [selectedRoom, setSelectedRoom] = React.useState<RoomType | null>(null);
  const [activeSection, setActiveSection] = React.useState("overview");

  React.useEffect(() => {
    if (property) record(property.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [property?.id]);

  if (!property) return <Navigate to="/404" replace />;

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (property.status !== "live") {
    return <UnavailableProperty status={property.status} name={property.name} />;
  }

  const similar = getSimilarProperties(property);

  return (
    <div className="pb-20">
      <Seo
        title={`${property.name}, ${property.city}`}
        description={`Book ${property.name} in ${property.city} — ${property.starRating}-star ${property.type} from ${formatINR(property.basePrice)}/night. ${property.rating} rating from ${property.reviewCount} reviews.`}
        path={`/property/${property.slug}`}
        image={property.images[0]}
        type="product"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbLink asChild><Link to={`/search?dest=${encodeURIComponent(property.city)}`}>{property.city}</Link></BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>{property.name}</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex items-start justify-between gap-4 mt-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display text-2xl sm:text-3xl font-semibold">{property.name}</h1>
              <div className="flex">
                {Array.from({ length: property.starRating }).map((_, i) => (
                  <Star key={i} className="size-4 fill-accent text-accent" />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground flex-wrap">
              <span className="flex items-center gap-1"><MapPin className="size-3.5" /> {property.address}</span>
              <span className="flex items-center gap-1"><RatingStars rating={property.rating} size={13} /> {property.rating} ({property.reviewCount} reviews)</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => { navigator.clipboard?.writeText(window.location.href).catch(() => {}); toast.success("Link copied to clipboard"); }}>
              <Share2 className="size-3.5" /> Share
            </Button>
            <Button variant="outline" size="sm" onClick={() => toggle(property.id, property.name)}>
              <Heart className={isSaved(property.id) ? "fill-destructive text-destructive size-3.5" : "size-3.5"} />
              {isSaved(property.id) ? "Saved" : "Save"}
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <PropertyGallery images={property.images} name={property.name} />
      </div>

      <div className="sticky top-18 z-20 bg-background/95 backdrop-blur-md border-b border-border mt-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex gap-1 overflow-x-auto scrollbar-none">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              className={`px-4 py-3.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeSection === s.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8 grid lg:grid-cols-[1fr_380px] gap-10">
        <div className="min-w-0 space-y-14">
          <section id="overview">
            <h2 className="font-display text-xl font-semibold mb-3">About this property</h2>
            <p className="text-muted-foreground leading-relaxed">{property.description}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {property.freeCancellation && <Badge variant="success">Free cancellation</Badge>}
              {property.instantConfirmation && <Badge variant="info">Instant confirmation</Badge>}
              {property.breakfastIncluded && <Badge variant="soft">Breakfast included</Badge>}
              <Badge variant="outline">{property.ownerResponseRate}% host response rate</Badge>
            </div>
          </section>

          <section id="rooms">
            <h2 className="font-display text-xl font-semibold mb-1">Choose your room</h2>
            <p className="text-sm text-muted-foreground mb-4">{property.rooms.length} room types available</p>
            <div className="space-y-4">
              {property.rooms.map((room) => (
                <RoomCard key={room.id} room={room} selected={selectedRoom?.id === room.id} onSelect={setSelectedRoom} />
              ))}
            </div>
          </section>

          <section id="amenities">
            <h2 className="font-display text-xl font-semibold mb-4">What this place offers</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {property.amenities.map((a) => {
                const meta = AMENITY_META[a];
                return (
                  <div key={a} className="flex items-center gap-3 text-sm">
                    <meta.icon className="size-4 text-primary" />
                    {meta.label}
                  </div>
                );
              })}
            </div>
          </section>

          <section id="reviews">
            <h2 className="font-display text-xl font-semibold mb-4">Guest reviews</h2>
            <div className="grid sm:grid-cols-[auto_1fr] gap-8 items-start">
              <div className="text-center sm:border-r sm:pr-8 border-border">
                <div className="font-display text-5xl font-bold">{property.rating.toFixed(1)}</div>
                <RatingStars rating={property.rating} className="justify-center mt-2" />
                <div className="text-sm text-muted-foreground mt-2">{property.reviewCount} reviews</div>
              </div>
              <RatingBreakdownBars breakdown={property.ratingBreakdown} />
            </div>
            <Separator className="my-6" />
            <div>
              {property.reviews.map((r) => (
                <ReviewCard key={r.id} review={r} />
              ))}
            </div>
          </section>

          <section id="location">
            <h2 className="font-display text-xl font-semibold mb-4">Location & nearby attractions</h2>
            <div className="rounded-2xl border border-border bg-secondary/30 h-56 flex items-center justify-center text-sm text-muted-foreground mb-5">
              <MapPin className="size-4 mr-1.5" /> {property.address} — map preview
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {property.nearbyAttractions.map((n) => (
                <div key={n.name} className="flex items-center justify-between rounded-xl border border-border px-4 py-3 text-sm">
                  <div>
                    <div className="font-medium">{n.name}</div>
                    <div className="text-xs text-muted-foreground">{n.type}</div>
                  </div>
                  <span className="text-xs text-muted-foreground">{n.distance}</span>
                </div>
              ))}
            </div>
          </section>

          <section id="policies">
            <h2 className="font-display text-xl font-semibold mb-4">Policies</h2>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <PolicyRow label="Check-in" value={property.policies.checkIn} />
              <PolicyRow label="Check-out" value={property.policies.checkOut} />
              <PolicyRow label="Cancellation" value={property.policies.cancellation} />
              <PolicyRow label="Children" value={property.policies.children} />
              <PolicyRow label="Pets" value={property.policies.pets} />
              <PolicyRow label="Extra bed" value={property.policies.extraBed} />
              <PolicyRow label="ID proof" value={property.policies.idProof} className="sm:col-span-2" />
            </div>
          </section>

          <section id="faqs">
            <h2 className="font-display text-xl font-semibold mb-4">Frequently asked questions</h2>
            <Accordion type="single" collapsible>
              {property.faqs.map((f, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger>{f.question}</AccordionTrigger>
                  <AccordionContent>{f.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </div>

        <div className="hidden lg:block">
          <BookingPanel property={property} selectedRoom={selectedRoom} />
        </div>
      </div>

      {/* Mobile sticky CTA */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-card border-t border-border p-4 flex items-center justify-between">
        <div>
          <div className="font-display font-bold text-lg">
            {formatINR((selectedRoom ?? property.rooms[0]).discountedPrice ?? (selectedRoom ?? property.rooms[0]).basePrice)}
          </div>
          <div className="text-xs text-muted-foreground">per night</div>
        </div>
        <Button onClick={() => scrollTo("rooms")}>Select room</Button>
      </div>

      {similar.length > 0 && (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
          <h2 className="font-display text-2xl font-semibold mb-6">You might also like</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {similar.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <PropertyCard property={p} />
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function PolicyRow({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={className}>
      <div className="font-medium mb-1">{label}</div>
      <div className="text-muted-foreground">{value}</div>
    </div>
  );
}

function UnavailableProperty({ status, name }: { status: string; name: string }) {
  const isUnderReview = status === "under-review";
  return (
    <div className="mx-auto max-w-lg px-4 sm:px-6 lg:px-8 py-28 text-center">
      <div className="flex items-center justify-center size-16 rounded-2xl bg-warning/10 text-warning mx-auto mb-6">
        {isUnderReview ? <Wrench className="size-7" /> : <ShieldAlert className="size-7" />}
      </div>
      <Badge variant="warning" className="mb-3"><Sparkles className="size-3" /> {isUnderReview ? "Under review" : "Temporarily unavailable"}</Badge>
      <h1 className="font-display text-2xl sm:text-3xl font-semibold text-balance">{name} isn't bookable right now</h1>
      <p className="text-muted-foreground mt-3">
        {isUnderReview
          ? "This property was recently listed and is currently being verified by our quality team. It'll be live again shortly."
          : "The host has temporarily paused bookings for this property. Please check back later or explore similar stays."}
      </p>
      <div className="flex items-center justify-center gap-3 mt-8">
        <Button variant="outline" asChild><Link to="/">Back to home</Link></Button>
        <Button asChild><Link to="/search"><Users2 className="size-4" /> Explore similar stays</Link></Button>
      </div>
    </div>
  );
}
