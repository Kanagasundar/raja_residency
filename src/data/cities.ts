import type { City } from "@/types";
import { cityImage } from "./images";

export const CITIES: City[] = [
  { id: "goa", name: "Goa", state: "Goa", tagline: "Beaches, shacks & sunsets", image: cityImage("goa"), propertyCount: 412, trending: true },
  { id: "udaipur", name: "Udaipur", state: "Rajasthan", tagline: "The City of Lakes", image: cityImage("udaipur"), propertyCount: 186, trending: true },
  { id: "jaipur", name: "Jaipur", state: "Rajasthan", tagline: "Palaces & pink sandstone", image: cityImage("jaipur"), propertyCount: 244 },
  { id: "manali", name: "Manali", state: "Himachal Pradesh", tagline: "Snow peaks & pine forests", image: cityImage("manali"), propertyCount: 298, trending: true },
  { id: "munnar", name: "Munnar", state: "Kerala", tagline: "Rolling tea estates", image: cityImage("munnar"), propertyCount: 152 },
  { id: "alleppey", name: "Alleppey", state: "Kerala", tagline: "Backwaters & houseboats", image: cityImage("alleppey"), propertyCount: 97 },
  { id: "rishikesh", name: "Rishikesh", state: "Uttarakhand", tagline: "Yoga on the Ganges", image: cityImage("rishikesh"), propertyCount: 134 },
  { id: "coorg", name: "Coorg", state: "Karnataka", tagline: "Coffee plantations & mist", image: cityImage("coorg"), propertyCount: 121, trending: true },
  { id: "shimla", name: "Shimla", state: "Himachal Pradesh", tagline: "Colonial charm in the hills", image: cityImage("shimla"), propertyCount: 176 },
  { id: "jodhpur", name: "Jodhpur", state: "Rajasthan", tagline: "The Blue City", image: cityImage("jodhpur"), propertyCount: 108 },
  { id: "mumbai", name: "Mumbai", state: "Maharashtra", tagline: "The city that never sleeps", image: cityImage("mumbai"), propertyCount: 521 },
  { id: "delhi", name: "New Delhi", state: "Delhi", tagline: "History meets the capital", image: cityImage("delhi"), propertyCount: 487 },
  { id: "pondicherry", name: "Pondicherry", state: "Puducherry", tagline: "French quarters by the sea", image: cityImage("pondicherry"), propertyCount: 88 },
  { id: "andaman", name: "Andaman Islands", state: "Andaman & Nicobar", tagline: "Turquoise waters, coral reefs", image: cityImage("andaman"), propertyCount: 63, trending: true },
  { id: "agra", name: "Agra", state: "Uttar Pradesh", tagline: "Home of the Taj Mahal", image: cityImage("agra"), propertyCount: 142 },
  { id: "varanasi", name: "Varanasi", state: "Uttar Pradesh", tagline: "The eternal city on the Ganges", image: cityImage("varanasi"), propertyCount: 96 },
];

export const TRENDING_CITIES = CITIES.filter((c) => c.trending);
