import type { LucideIcon } from "lucide-react";
import { PropertyCard } from "@/components/property/property-card";
import type { Property } from "@/types";

export function PropertyShelf({
  id,
  title,
  subtitle,
  icon: Icon,
  properties,
}: {
  id?: string;
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  properties: Property[];
}) {
  if (properties.length === 0) return null;

  return (
    <section id={id} className="scroll-mt-24">
      <div className="flex items-end justify-between mb-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold flex items-center gap-2">
            {Icon && <Icon className="size-5 text-primary" />}
            {title}
          </h2>
          {subtitle && <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
        </div>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
        {properties.map((p) => (
          <PropertyCard key={p.id} property={p} className="w-72 shrink-0" showCompare />
        ))}
      </div>
    </section>
  );
}
