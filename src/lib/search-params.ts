export interface SearchState {
  destination: string;
  checkIn: Date | null;
  checkOut: Date | null;
  adults: number;
  children: number;
  rooms: number;
}

export const DEFAULT_SEARCH: SearchState = {
  destination: "",
  checkIn: null,
  checkOut: null,
  adults: 2,
  children: 0,
  rooms: 1,
};

export function searchStateToParams(state: SearchState): URLSearchParams {
  const params = new URLSearchParams();
  if (state.destination) params.set("dest", state.destination);
  if (state.checkIn) params.set("in", state.checkIn.toISOString().slice(0, 10));
  if (state.checkOut) params.set("out", state.checkOut.toISOString().slice(0, 10));
  params.set("adults", String(state.adults));
  params.set("children", String(state.children));
  params.set("rooms", String(state.rooms));
  return params;
}

export function paramsToSearchState(params: URLSearchParams): SearchState {
  const inStr = params.get("in");
  const outStr = params.get("out");
  return {
    destination: params.get("dest") ?? "",
    checkIn: inStr ? new Date(inStr) : null,
    checkOut: outStr ? new Date(outStr) : null,
    adults: Number(params.get("adults") ?? 2),
    children: Number(params.get("children") ?? 0),
    rooms: Number(params.get("rooms") ?? 1),
  };
}

const RECENT_KEY = "raja-residency:recent-searches";

export function getRecentSearches(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function pushRecentSearch(destination: string) {
  if (!destination) return;
  const existing = getRecentSearches().filter((d) => d.toLowerCase() !== destination.toLowerCase());
  const next = [destination, ...existing].slice(0, 5);
  localStorage.setItem(RECENT_KEY, JSON.stringify(next));
}
