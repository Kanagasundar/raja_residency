import { PROPERTIES } from "./properties";
import type { Property } from "@/types";

const HILL_STATIONS = ["Manali", "Shimla", "Munnar", "Coorg", "Rishikesh"];
const BEACH_CITIES = ["Goa", "Andaman", "Pondicherry", "Alleppey"];

function live(list: Property[]) {
  return list.filter((p) => p.status === "live");
}

export function getFeaturedCollection() {
  return live(PROPERTIES.filter((p) => p.featured));
}
export function getTrendingCollection() {
  return live(PROPERTIES.filter((p) => p.trending));
}
export function getNewListingsCollection() {
  return live(PROPERTIES.filter((p) => p.newlyAdded));
}
export function getRecentlyAddedCollection() {
  return live([...PROPERTIES].sort((a, b) => b.id.localeCompare(a.id))).slice(0, 8);
}
export function getLuxuryCollection() {
  return live(PROPERTIES.filter((p) => p.starRating >= 5)).sort((a, b) => b.basePrice - a.basePrice);
}
export function getBudgetCollection() {
  return live([...PROPERTIES].sort((a, b) => a.basePrice - b.basePrice)).slice(0, 8);
}
export function getFamilyCollection() {
  return live(
    PROPERTIES.filter(
      (p) => ["resort", "villa", "homestay", "farm-stay"].includes(p.type) && (p.amenities.includes("pool") || p.amenities.includes("kitchen"))
    )
  );
}
export function getBusinessHotelsCollection() {
  return live(PROPERTIES.filter((p) => p.type === "hotel" && (p.amenities.includes("workspace") || p.amenities.includes("wifi"))));
}
export function getPetFriendlyCollection() {
  return live(PROPERTIES.filter((p) => p.amenities.includes("pet-friendly")));
}
export function getBeachResortsCollection() {
  return live(PROPERTIES.filter((p) => BEACH_CITIES.includes(p.city) && (p.type === "resort" || p.amenities.includes("beach-access"))));
}
export function getHillStationsCollection() {
  return live(PROPERTIES.filter((p) => HILL_STATIONS.includes(p.city)));
}
export function getHeritageCollection() {
  return live(PROPERTIES.filter((p) => p.type === "heritage"));
}
export function getBestValueCollection() {
  return live(PROPERTIES.filter((p) => p.rating >= 4.5))
    .sort((a, b) => a.basePrice / a.rating - b.basePrice / b.rating)
    .slice(0, 8);
}
export function getRecommendedCollection() {
  return live([...PROPERTIES].sort((a, b) => b.reviewCount - a.reviewCount)).slice(0, 8);
}
export function getSeasonalCollection() {
  return live(PROPERTIES.filter((p) => HILL_STATIONS.includes(p.city) || p.city === "Alleppey" || p.city === "Munnar"));
}
