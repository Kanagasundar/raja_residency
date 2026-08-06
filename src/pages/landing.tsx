import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import {
  ShieldCheck,
  BadgePercent,
  Headset,
  Building2,
  Home,
  Trees,
  Tent,
  Landmark,
  Warehouse,
  Hotel,
  ArrowRight,
  Quote,
} from "lucide-react";
import { SearchBar } from "@/components/search/search-bar";
import { Seo } from "@/components/common/seo";
import { CityCard } from "@/components/home/city-card";
import { PropertyCard } from "@/components/property/property-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "@/components/common/rating-stars";
import { CITIES } from "@/data/cities";
import { getFeaturedProperties, getTrendingProperties } from "@/data/properties";
import { OFFERS } from "@/data/offers";
import { thumbImage } from "@/data/images";
import type { PropertyType } from "@/types";

const PROPERTY_TYPES: { type: PropertyType; label: string; icon: typeof Hotel }[] = [
  { type: "hotel", label: "Hotels", icon: Hotel },
  { type: "resort", label: "Resorts", icon: Trees },
  { type: "villa", label: "Villas", icon: Home },
  { type: "homestay", label: "Homestays", icon: Building2 },
  { type: "heritage", label: "Heritage", icon: Landmark },
  { type: "farm-stay", label: "Farm Stays", icon: Warehouse },
  { type: "hostel", label: "Hostels", icon: Tent },
];

const VALUE_PROPS = [
  {
    icon: ShieldCheck,
    title: "Verified, every time",
    description: "Every property is personally inspected before it goes live — no surprises at check-in.",
  },
  {
    icon: BadgePercent,
    title: "Best price, guaranteed",
    description: "Find it cheaper elsewhere within 24 hours and we'll match it, plus give you 5% off.",
  },
  {
    icon: Headset,
    title: "Support that answers",
    description: "Real humans on call 24/7 — average response time under two minutes.",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export default function LandingPage() {
  const featured = getFeaturedProperties();
  const trending = getTrendingProperties();

  return (
    <div>
      <Seo
        title="Premium Stays Across India"
        description="Discover hotels, resorts, villas, homestays and heritage properties across India — handpicked, verified, and booked effortlessly."
        path="/"
      />
      {/* Hero — pulled up beneath the sticky transparent header so the header truly overlays the image */}
      <section className="relative -mt-18 min-h-[640px] flex items-end sm:items-center pb-28 sm:pb-0">
        <div className="absolute inset-0">
          <img
            src={thumbImage(0, 1920)}
            alt="Premium resort at dusk"
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/15 to-black/75" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full pt-32 sm:pt-0">
          <motion.div initial="hidden" animate="show" variants={fadeUp} className="max-w-2xl">
            <Badge variant="accent" className="mb-5">India's premium stays, curated</Badge>
            <h1 className="font-display text-4xl sm:text-6xl font-medium text-white leading-[1.05] text-balance">
              Stays worth the journey.
            </h1>
            <p className="mt-5 text-lg text-white/85 max-w-lg text-balance">
              From cliffside villas to heritage havelis — book premium hotels, resorts and
              homestays across India, without the guesswork.
            </p>
          </motion.div>
        </div>

        <div className="absolute left-0 right-0 bottom-0 translate-y-1/2 px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-5xl"
          >
            <SearchBar variant="hero" />
          </motion.div>
        </div>
      </section>

      <div className="h-16 sm:h-24" />

      {/* Trust strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid sm:grid-cols-3 gap-4">
          {VALUE_PROPS.map((v, i) => (
            <motion.div
              key={v.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              custom={i}
              variants={fadeUp}
              className="flex items-start gap-3.5 rounded-2xl border border-border bg-card p-5"
            >
              <div className="flex items-center justify-center size-11 rounded-xl bg-primary/10 text-primary shrink-0">
                <v.icon className="size-5" />
              </div>
              <div>
                <div className="font-semibold text-sm">{v.title}</div>
                <div className="text-sm text-muted-foreground mt-0.5">{v.description}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Property types */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="flex flex-wrap gap-3 justify-center">
          {PROPERTY_TYPES.map((pt) => (
            <Link
              key={pt.type}
              to={`/search?type=${pt.type}`}
              className="group flex items-center gap-2.5 rounded-full border border-border bg-card px-5 py-3 hover:border-primary/40 hover:shadow-soft transition-all"
            >
              <pt.icon className="size-4 text-primary" />
              <span className="text-sm font-medium">{pt.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending destinations */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">Trending destinations</h2>
            <p className="text-muted-foreground mt-1">Where India is booking right now</p>
          </div>
          <Link to="/search" className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary hover:gap-2 transition-all">
            View all <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
          {CITIES.map((city) => (
            <CityCard key={city.id} city={city} />
          ))}
        </div>
      </section>

      {/* Featured stays */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">Handpicked for you</h2>
            <p className="text-muted-foreground mt-1">Our editors' favourite stays this season</p>
          </div>
          <Link to="/search" className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary hover:gap-2 transition-all">
            View all <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((p, i) => (
            <motion.div key={p.id} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} custom={i} variants={fadeUp}>
              <PropertyCard property={p} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Offers strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="rounded-3xl bg-primary text-primary-foreground px-6 sm:px-10 py-10 sm:py-12 relative overflow-hidden">
          <div className="absolute -right-16 -top-16 size-64 rounded-full bg-white/10" />
          <div className="absolute -right-4 -bottom-24 size-64 rounded-full bg-white/5" />
          <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <Badge variant="accent" className="mb-3">Limited-time offers</Badge>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold max-w-md text-balance">
                Save more on your next escape
              </h2>
            </div>
            <Button variant="white" asChild>
              <Link to="/offers">View all offers <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
          <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {OFFERS.map((offer) => (
              <Link
                key={offer.id}
                to="/offers"
                className="rounded-2xl bg-white/10 backdrop-blur-sm p-4 hover:bg-white/15 transition-colors"
              >
                <div className="text-2xl font-display font-bold">{offer.discountPercent}% OFF</div>
                <div className="text-sm font-medium mt-1 line-clamp-2">{offer.title}</div>
                <div className="text-xs text-primary-foreground/70 mt-2 font-mono tracking-wide">CODE: {offer.code}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending stays */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">Trending this week</h2>
            <p className="text-muted-foreground mt-1">Booked most in the last 7 days</p>
          </div>
          <Link to="/search" className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary hover:gap-2 transition-all">
            View all <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {trending.map((p, i) => (
            <motion.div key={p.id} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} custom={i} variants={fadeUp}>
              <PropertyCard property={p} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mt-24 text-center">
        <Quote className="size-8 text-accent mx-auto mb-4" />
        <p className="font-display text-2xl sm:text-3xl leading-snug text-balance">
          "We've booked over a dozen trips through Raja Residency and every single stay has matched
          the photos exactly. That kind of consistency is rare."
        </p>
        <div className="mt-5 flex items-center justify-center gap-3">
          <RatingStars rating={5} size={16} />
        </div>
        <div className="mt-2 text-sm text-muted-foreground">Kavya Iyer · Booked 14 stays via Raja Residency</div>
      </section>

      {/* Owner CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24">
        <div className="rounded-3xl border border-border bg-secondary/40 p-8 sm:p-12 grid sm:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-balance">
              List your property, reach travellers across India
            </h2>
            <p className="text-muted-foreground mt-3 max-w-md">
              Join thousands of hosts already growing their bookings with Raja Residency's owner
              dashboard, zero setup fees and dedicated onboarding support.
            </p>
            <Button className="mt-6" asChild>
              <Link to="/become-a-partner">Get started as a host <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[6, 14, 21, 28].map((seed, i) => (
              <img
                key={i}
                src={thumbImage(seed, 400)}
                className={`rounded-xl object-cover aspect-square ${i % 3 === 1 ? "translate-y-4" : ""}`}
                alt=""
              />
            ))}
          </div>
        </div>
      </section>

      <div className="h-20" />
    </div>
  );
}
