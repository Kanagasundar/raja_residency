import * as React from "react";
import { Link } from "react-router-dom";
import type { Property } from "@/types";
import { formatINR } from "@/lib/format";
import { cn } from "@/lib/utils";

function hashPercent(seed: string, salt: number) {
  let h = 0;
  const s = seed + salt;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return 8 + (h % 84); // keep within 8%-92% so pins don't clip edges
}

export function ResultsMap({ properties }: { properties: Property[] }) {
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const active = properties.find((p) => p.id === activeId);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden border border-border bg-[#EAE6DA]">
      <svg className="absolute inset-0 size-full opacity-60" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D6CFBB" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 30% 20%, rgba(15,110,81,0.08), transparent 45%), radial-gradient(circle at 75% 65%, rgba(201,154,68,0.10), transparent 40%)" }} />

      {properties.map((p) => {
        const left = hashPercent(p.id, 1);
        const top = hashPercent(p.id, 2);
        const isActive = activeId === p.id;
        return (
          <button
            key={p.id}
            style={{ left: `${left}%`, top: `${top}%` }}
            className={cn(
              "absolute -translate-x-1/2 -translate-y-full z-10 transition-transform",
              isActive && "z-20 scale-110"
            )}
            onClick={() => setActiveId(isActive ? null : p.id)}
          >
            <div
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-bold shadow-md border-2 whitespace-nowrap",
                isActive ? "bg-primary text-primary-foreground border-primary" : "bg-white text-foreground border-white hover:scale-105"
              )}
            >
              {formatINR(p.discountedPrice ?? p.basePrice, { compact: true })}
            </div>
            <div
              className={cn(
                "size-2.5 rotate-45 mx-auto -mt-1",
                isActive ? "bg-primary" : "bg-white"
              )}
            />
          </button>
        );
      })}

      {active && (
        <Link
          to={`/property/${active.slug}`}
          className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-72 bg-card rounded-2xl shadow-elevated border border-border overflow-hidden flex z-30"
        >
          <img src={active.images[0]} alt="" className="w-24 object-cover" />
          <div className="p-3 min-w-0">
            <div className="text-xs text-muted-foreground truncate">{active.area}, {active.city}</div>
            <div className="font-display font-semibold text-sm truncate">{active.name}</div>
            <div className="text-sm font-bold mt-1">{formatINR(active.discountedPrice ?? active.basePrice)} <span className="text-xs font-normal text-muted-foreground">/ night</span></div>
          </div>
        </Link>
      )}

      <div className="absolute top-4 left-4 bg-card/95 backdrop-blur-sm rounded-xl px-3 py-2 text-xs text-muted-foreground shadow-sm">
        {properties.length} stays in this area
      </div>
    </div>
  );
}
