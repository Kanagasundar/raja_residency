import * as React from "react";
import { toast } from "sonner";

const STORAGE_KEY = "raja-residency:wishlist";

interface WishlistContextValue {
  ids: Set<string>;
  toggle: (propertyId: string, propertyName?: string) => void;
  isSaved: (propertyId: string) => boolean;
  count: number;
}

const WishlistContext = React.createContext<WishlistContextValue | null>(null);

function readStored(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = React.useState<Set<string>>(() => new Set(readStored()));

  React.useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(ids)));
  }, [ids]);

  const toggle = React.useCallback((propertyId: string, propertyName?: string) => {
    setIds((prev) => {
      const next = new Set(prev);
      if (next.has(propertyId)) {
        next.delete(propertyId);
        toast(propertyName ? `Removed ${propertyName} from wishlist` : "Removed from wishlist");
      } else {
        next.add(propertyId);
        toast.success(propertyName ? `Saved ${propertyName} to wishlist` : "Saved to wishlist");
      }
      return next;
    });
  }, []);

  const isSaved = React.useCallback((propertyId: string) => ids.has(propertyId), [ids]);

  const value = React.useMemo(
    () => ({ ids, toggle, isSaved, count: ids.size }),
    [ids, toggle, isSaved]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = React.useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
