import { Users, Building2, MapPin, Star } from "lucide-react";
import { thumbImage } from "@/data/images";
import { Seo } from "@/components/common/seo";

const STATS = [
  { icon: Building2, value: "2,400+", label: "Properties onboarded" },
  { icon: MapPin, value: "180+", label: "Cities across India" },
  { icon: Users, value: "3.2M+", label: "Happy travellers" },
  { icon: Star, value: "4.7/5", label: "Average guest rating" },
];

export default function AboutPage() {
  return (
    <div>
      <Seo
        title="About Us"
        description="Raja Residency is built for the way India travels — 2,400+ verified properties across 180+ cities."
        path="/about"
      />
      <div className="relative h-80">
        <img src={thumbImage(17, 1600)} alt="" className="size-full object-cover" />
        <div className="absolute inset-0 bg-black/45 flex items-center">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center text-white">
            <h1 className="font-display text-4xl sm:text-5xl font-medium">Built for the way India travels</h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-lg text-muted-foreground leading-relaxed">
          Raja Residency started with a simple frustration: booking a stay in India meant wading
          through listings that didn't match reality, hidden fees, and support that went silent
          the moment something went wrong. We set out to build the opposite — a platform where
          every property is personally verified, every price is transparent from the first click,
          and every guest is treated the way our name promises: like <em>raja</em>, royalty, not a
          transaction.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed mt-5">
          Today we work with independent hotels, family-run homestays, heritage havelis and
          boutique resorts across the country — helping small hosts reach travellers with the
          same polish as international chains, while giving guests a single, trustworthy place to
          book any kind of stay, anywhere in India.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-14">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <s.icon className="size-5 text-primary mx-auto mb-2" />
              <div className="font-display text-2xl font-semibold">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
