import * as React from "react";
import { toast } from "sonner";

const MAX_COMPARE = 3;

interface CompareContextValue {
  ids: string[];
  toggle: (propertyId: string, propertyName?: string) => void;
  remove: (propertyId: string) => void;
  clear: () => void;
  isComparing: (propertyId: string) => boolean;
}

const CompareContext = React.createContext<CompareContextValue | null>(null);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = React.useState<string[]>([]);

  const toggle = React.useCallback((propertyId: string, propertyName?: string) => {
    setIds((prev) => {
      if (prev.includes(propertyId)) return prev.filter((id) => id !== propertyId);
      if (prev.length >= MAX_COMPARE) {
        toast.error(`You can compare up to ${MAX_COMPARE} properties at a time`);
        return prev;
      }
      toast.success(propertyName ? `Added ${propertyName} to compare` : "Added to compare");
      return [...prev, propertyId];
    });
  }, []);

  const remove = React.useCallback((propertyId: string) => {
    setIds((prev) => prev.filter((id) => id !== propertyId));
  }, []);

  const clear = React.useCallback(() => setIds([]), []);
  const isComparing = React.useCallback((propertyId: string) => ids.includes(propertyId), [ids]);

  const value = React.useMemo(() => ({ ids, toggle, remove, clear, isComparing }), [ids, toggle, remove, clear, isComparing]);

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare() {
  const ctx = React.useContext(CompareContext);
  if (!ctx) throw new Error("useCompare must be used within CompareProvider");
  return ctx;
}
