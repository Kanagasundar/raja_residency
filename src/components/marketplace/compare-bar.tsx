import { useNavigate } from "react-router-dom";
import { Scale, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCompare } from "@/lib/compare";
import { PROPERTIES } from "@/data/properties";

export function CompareBar() {
  const navigate = useNavigate();
  const { ids, remove, clear } = useCompare();

  if (ids.length === 0) return null;

  const properties = ids.map((id) => PROPERTIES.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 print:hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="flex items-center gap-3 rounded-full bg-foreground text-background shadow-elevated pl-2 pr-2 py-2 max-w-[92vw]">
        <div className="flex items-center -space-x-3 pl-1">
          {properties.map((p) => (
            <button key={p.id} onClick={() => remove(p.id)} className="relative group transition-transform hover:-translate-y-0.5" title={`Remove ${p.name}`}>
              <img src={p.images[0]} alt={p.name} className="size-9 rounded-full border-2 border-foreground object-cover" />
              <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity">
                <X className="size-3.5 text-white" />
              </span>
            </button>
          ))}
        </div>
        <span className="text-sm font-medium hidden sm:flex items-center gap-1.5 pl-1">
          <Scale className="size-3.5" /> {ids.length} of 3 selected
        </span>
        <Button size="sm" variant="white" className="rounded-full" disabled={ids.length < 2} onClick={() => navigate(`/compare?ids=${ids.join(",")}`)}>
          Compare
        </Button>
        <button onClick={clear} className="text-background/60 hover:text-background transition-colors pr-1.5" aria-label="Clear compare list">
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
}
