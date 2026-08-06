import { Link } from "react-router-dom";
import type { City } from "@/types";

export function CityCard({ city }: { city: City }) {
  return (
    <Link
      to={`/search?dest=${encodeURIComponent(`${city.name}, ${city.state}`)}`}
      className="group relative shrink-0 w-44 sm:w-52 rounded-2xl overflow-hidden aspect-3/4 block"
    >
      <img
        src={city.image}
        alt={city.name}
        loading="lazy"
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
      {city.trending && (
        <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-wide bg-accent text-accent-foreground px-2 py-1 rounded-full">
          Trending
        </span>
      )}
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
        <div className="font-display font-semibold text-lg leading-tight">{city.name}</div>
        <div className="text-xs text-white/80 mt-0.5">{city.tagline}</div>
        <div className="text-[11px] text-white/60 mt-1.5">{city.propertyCount}+ stays</div>
      </div>
    </Link>
  );
}
