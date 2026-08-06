import * as React from "react";
import { getOwnerProperties } from "@/data/owner";

interface OwnerScopeContextValue {
  selectedId: string | "all";
  setSelectedId: (id: string | "all") => void;
  isPortfolioView: boolean;
}

const OwnerScopeContext = React.createContext<OwnerScopeContextValue | null>(null);

export function OwnerScopeProvider({ children }: { children: React.ReactNode }) {
  const [selectedId, setSelectedId] = React.useState<string | "all">("all");
  const value = React.useMemo(
    () => ({ selectedId, setSelectedId, isPortfolioView: selectedId === "all" }),
    [selectedId]
  );
  return <OwnerScopeContext.Provider value={value}>{children}</OwnerScopeContext.Provider>;
}

export function useOwnerScope() {
  const ctx = React.useContext(OwnerScopeContext);
  if (!ctx) throw new Error("useOwnerScope must be used within OwnerScopeProvider");
  return ctx;
}

export function useScopedProperties() {
  const { selectedId } = useOwnerScope();
  const all = getOwnerProperties();
  return selectedId === "all" ? all : all.filter((p) => p.id === selectedId);
}
