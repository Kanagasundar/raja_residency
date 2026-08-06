import * as React from "react";

const STORAGE_KEY = "raja-residency:recently-viewed";
const MAX_ITEMS = 12;

interface RecentlyViewedContextValue {
  ids: string[];
  record: (propertyId: string) => void;
  clear: () => void;
}

const RecentlyViewedContext = React.createContext<RecentlyViewedContextValue | null>(null);

function readStored(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function RecentlyViewedProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = React.useState<string[]>(() => readStored());

  React.useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  }, [ids]);

  const record = React.useCallback((propertyId: string) => {
    setIds((prev) => [propertyId, ...prev.filter((id) => id !== propertyId)].slice(0, MAX_ITEMS));
  }, []);

  const clear = React.useCallback(() => setIds([]), []);

  const value = React.useMemo(() => ({ ids, record, clear }), [ids, record, clear]);

  return <RecentlyViewedContext.Provider value={value}>{children}</RecentlyViewedContext.Provider>;
}

export function useRecentlyViewed() {
  const ctx = React.useContext(RecentlyViewedContext);
  if (!ctx) throw new Error("useRecentlyViewed must be used within RecentlyViewedProvider");
  return ctx;
}
