import type { Property, PropertyType, RoomType, AmenityKey } from "@/types";
import { propertyImages } from "./images";
import { generateReviews } from "./reviews";

const COORDS: Record<string, { lat: number; lng: number }> = {
  Goa: { lat: 15.2993, lng: 74.124 },
  Udaipur: { lat: 24.5854, lng: 73.7125 },
  Jaipur: { lat: 26.9124, lng: 75.7873 },
  Manali: { lat: 32.2432, lng: 77.1892 },
  Munnar: { lat: 10.0889, lng: 77.0595 },
  Alleppey: { lat: 9.4981, lng: 76.3388 },
  Rishikesh: { lat: 30.0869, lng: 78.2676 },
  Coorg: { lat: 12.3375, lng: 75.8069 },
  Shimla: { lat: 31.1048, lng: 77.1734 },
  Jodhpur: { lat: 26.2389, lng: 73.0243 },
  Mumbai: { lat: 19.076, lng: 72.8777 },
  Delhi: { lat: 28.6139, lng: 77.209 },
  Pondicherry: { lat: 11.9416, lng: 79.8083 },
  Andaman: { lat: 11.7401, lng: 92.6586 },
};

const NEARBY_BY_CITY: Record<string, { name: string; distance: string; type: string }[]> = {
  Goa: [
    { name: "Baga Beach", distance: "1.2 km", type: "Beach" },
    { name: "Fort Aguada", distance: "3.5 km", type: "Landmark" },
    { name: "Anjuna Flea Market", distance: "4.8 km", type: "Market" },
    { name: "Dudhsagar Falls", distance: "42 km", type: "Waterfall" },
  ],
  Udaipur: [
    { name: "City Palace", distance: "1.8 km", type: "Landmark" },
    { name: "Lake Pichola", distance: "0.9 km", type: "Lake" },
    { name: "Jagdish Temple", distance: "2.1 km", type: "Temple" },
    { name: "Saheliyon Ki Bari", distance: "3.4 km", type: "Garden" },
  ],
  Jaipur: [
    { name: "Hawa Mahal", distance: "2.3 km", type: "Landmark" },
    { name: "Amber Fort", distance: "8.6 km", type: "Fort" },
    { name: "City Palace Jaipur", distance: "2.9 km", type: "Landmark" },
    { name: "Jantar Mantar", distance: "2.6 km", type: "Observatory" },
  ],
  Manali: [
    { name: "Solang Valley", distance: "13 km", type: "Valley" },
    { name: "Hadimba Temple", distance: "2.4 km", type: "Temple" },
    { name: "Old Manali", distance: "1.7 km", type: "Neighbourhood" },
    { name: "Rohtang Pass", distance: "51 km", type: "Mountain Pass" },
  ],
  Munnar: [
    { name: "Tea Museum", distance: "3.1 km", type: "Museum" },
    { name: "Eravikulam National Park", distance: "13 km", type: "National Park" },
    { name: "Mattupetty Dam", distance: "12 km", type: "Reservoir" },
    { name: "Top Station", distance: "32 km", type: "Viewpoint" },
  ],
  Alleppey: [
    { name: "Alleppey Beach", distance: "2.5 km", type: "Beach" },
    { name: "Backwater Canals", distance: "0.4 km", type: "Waterway" },
    { name: "Krishnapuram Palace", distance: "14 km", type: "Palace" },
    { name: "Marari Beach", distance: "16 km", type: "Beach" },
  ],
  Rishikesh: [
    { name: "Laxman Jhula", distance: "1.9 km", type: "Landmark" },
    { name: "Triveni Ghat", distance: "2.7 km", type: "Ghat" },
    { name: "Beatles Ashram", distance: "3.2 km", type: "Landmark" },
    { name: "Neer Garh Waterfall", distance: "5.8 km", type: "Waterfall" },
  ],
  Coorg: [
    { name: "Abbey Falls", distance: "6.2 km", type: "Waterfall" },
    { name: "Raja's Seat", distance: "4.5 km", type: "Viewpoint" },
    { name: "Namdroling Monastery", distance: "34 km", type: "Monastery" },
    { name: "Dubare Elephant Camp", distance: "22 km", type: "Wildlife" },
  ],
  Shimla: [
    { name: "The Ridge", distance: "1.4 km", type: "Landmark" },
    { name: "Mall Road", distance: "1.1 km", type: "Market" },
    { name: "Jakhoo Temple", distance: "2.8 km", type: "Temple" },
    { name: "Kufri", distance: "16 km", type: "Hill Station" },
  ],
  Jodhpur: [
    { name: "Mehrangarh Fort", distance: "2.2 km", type: "Fort" },
    { name: "Umaid Bhawan Palace", distance: "4.1 km", type: "Palace" },
    { name: "Jaswant Thada", distance: "3.3 km", type: "Landmark" },
    { name: "Clock Tower Market", distance: "1.6 km", type: "Market" },
  ],
  Mumbai: [
    { name: "Gateway of India", distance: "3.8 km", type: "Landmark" },
    { name: "Marine Drive", distance: "2.1 km", type: "Promenade" },
    { name: "Elephanta Caves", distance: "11 km", type: "Heritage Site" },
    { name: "Colaba Causeway", distance: "3.4 km", type: "Market" },
  ],
  Delhi: [
    { name: "India Gate", distance: "4.2 km", type: "Landmark" },
    { name: "Humayun's Tomb", distance: "5.6 km", type: "Heritage Site" },
    { name: "Connaught Place", distance: "3.1 km", type: "Market" },
    { name: "Qutub Minar", distance: "9.4 km", type: "Heritage Site" },
  ],
  Pondicherry: [
    { name: "Promenade Beach", distance: "0.8 km", type: "Beach" },
    { name: "Auroville", distance: "9.2 km", type: "Landmark" },
    { name: "French Quarter", distance: "0.5 km", type: "Neighbourhood" },
    { name: "Paradise Beach", distance: "8.1 km", type: "Beach" },
  ],
  Andaman: [
    { name: "Radhanagar Beach", distance: "7.4 km", type: "Beach" },
    { name: "Cellular Jail", distance: "1.9 km", type: "Heritage Site" },
    { name: "Ross Island", distance: "3.2 km", type: "Island" },
    { name: "Havelock Ferry Point", distance: "0.6 km", type: "Port" },
  ],
};

type RoomTemplate = {
  name: string;
  description: string;
  size: number;
  maxGuests: number;
  bedType: string;
  multiplier: number;
  view?: string;
};

const ROOM_TEMPLATES: Record<PropertyType, RoomTemplate[]> = {
  hotel: [
    { name: "Deluxe Room", description: "Well-appointed room with city views, a work desk and a rain shower.", size: 28, maxGuests: 2, bedType: "King bed", multiplier: 1 },
    { name: "Executive Room", description: "Extra living space with lounge seating and premium bath amenities.", size: 34, maxGuests: 2, bedType: "King bed", multiplier: 1.35 },
    { name: "Premier Suite", description: "Separate living room, butler service and skyline views.", size: 52, maxGuests: 3, bedType: "King bed + Sofa bed", multiplier: 1.9 },
  ],
  resort: [
    { name: "Garden View Room", description: "Ground-floor room opening onto landscaped gardens.", size: 32, maxGuests: 2, bedType: "King bed", multiplier: 1, view: "Garden" },
    { name: "Pool Villa", description: "Private plunge pool with a sundeck just steps from your room.", size: 48, maxGuests: 3, bedType: "King bed", multiplier: 1.7, view: "Pool" },
    { name: "Beachfront Suite", description: "Uninterrupted sea views with a private balcony facing the water.", size: 56, maxGuests: 4, bedType: "King bed + Twin", multiplier: 2.2, view: "Sea" },
  ],
  villa: [
    { name: "1BHK Villa", description: "Compact private villa with a living area and kitchenette.", size: 60, maxGuests: 3, bedType: "King bed", multiplier: 1 },
    { name: "2BHK Villa", description: "Two bedrooms, a full kitchen and a private garden.", size: 95, maxGuests: 5, bedType: "2 King beds", multiplier: 1.6 },
    { name: "3BHK Pool Villa", description: "Three bedrooms with a private pool, ideal for groups.", size: 140, maxGuests: 8, bedType: "3 King beds", multiplier: 2.4 },
  ],
  homestay: [
    { name: "Cosy Double Room", description: "Home-style room with home-cooked meals available on request.", size: 20, maxGuests: 2, bedType: "Queen bed", multiplier: 1 },
    { name: "Family Room", description: "Larger room that comfortably fits a family, with a shared living space.", size: 30, maxGuests: 4, bedType: "Queen bed + Bunk", multiplier: 1.4 },
  ],
  hostel: [
    { name: "Mixed Dorm (6 Bed)", description: "Bunk bed in a shared, mixed-gender dorm with lockers.", size: 24, maxGuests: 1, bedType: "Bunk bed", multiplier: 1 },
    { name: "Female Dorm (4 Bed)", description: "Female-only dorm with individual reading lights and lockers.", size: 20, maxGuests: 1, bedType: "Bunk bed", multiplier: 1.1 },
    { name: "Private Pod", description: "Private single room with shared bathroom access.", size: 12, maxGuests: 1, bedType: "Single bed", multiplier: 1.6 },
  ],
  apartment: [
    { name: "Studio Apartment", description: "Self-contained studio with a compact kitchen, ideal for short stays.", size: 32, maxGuests: 2, bedType: "Queen bed", multiplier: 1 },
    { name: "1BHK Apartment", description: "Separate bedroom and living room with a fully-equipped kitchen.", size: 48, maxGuests: 3, bedType: "King bed", multiplier: 1.35 },
    { name: "2BHK Apartment", description: "Two bedrooms and a spacious living area, great for longer stays.", size: 68, maxGuests: 5, bedType: "2 King beds", multiplier: 1.85 },
  ],
  "guest-house": [
    { name: "Standard Room", description: "Simple, clean room with the essentials and a personal touch.", size: 18, maxGuests: 2, bedType: "Double bed", multiplier: 1 },
    { name: "Deluxe Room", description: "Slightly larger room with a courtyard-facing window.", size: 24, maxGuests: 3, bedType: "Queen bed", multiplier: 1.3 },
  ],
  "farm-stay": [
    { name: "Cottage Room", description: "Standalone cottage surrounded by the farm, with a private porch.", size: 26, maxGuests: 2, bedType: "Queen bed", multiplier: 1 },
    { name: "Farmhouse Suite", description: "The largest room in the main farmhouse with a sit-out overlooking the fields.", size: 38, maxGuests: 4, bedType: "King bed + Sofa bed", multiplier: 1.5 },
  ],
  heritage: [
    { name: "Heritage Room", description: "Restored room with period furniture and hand-painted details.", size: 30, maxGuests: 2, bedType: "King bed", multiplier: 1 },
    { name: "Royal Suite", description: "Expansive suite once used by the royal family, with a sit-out and antique decor.", size: 55, maxGuests: 3, bedType: "King bed", multiplier: 1.95 },
    { name: "Maharaja Suite", description: "The property's flagship suite with a private terrace and courtyard view.", size: 75, maxGuests: 4, bedType: "King bed + Sofa bed", multiplier: 2.6 },
  ],
};

const AMENITIES_BY_TYPE: Record<PropertyType, AmenityKey[]> = {
  hotel: ["wifi", "pool", "gym", "spa", "restaurant", "bar", "ac", "parking", "room-service", "workspace"],
  resort: ["wifi", "pool", "spa", "restaurant", "bar", "beach-access", "ac", "parking", "bonfire", "room-service"],
  villa: ["wifi", "pool", "kitchen", "parking", "ac", "pet-friendly", "workspace", "laundry"],
  homestay: ["wifi", "breakfast", "ac", "mountain-view", "pet-friendly", "parking"],
  hostel: ["wifi", "laundry", "workspace", "ac", "parking"],
  apartment: ["wifi", "kitchen", "ac", "workspace", "laundry", "parking", "ev-charging"],
  "guest-house": ["wifi", "breakfast", "ac", "parking", "pet-friendly"],
  "farm-stay": ["wifi", "breakfast", "bonfire", "mountain-view", "parking", "pet-friendly"],
  heritage: ["wifi", "pool", "restaurant", "spa", "ac", "parking", "room-service", "accessible"],
};

interface Seed {
  name: string;
  type: PropertyType;
  city: string;
  area: string;
  starRating: number;
  basePrice: number;
  discountPercent?: number;
  shortDescription: string;
  description: string;
  featured?: boolean;
  trending?: boolean;
  newlyAdded?: boolean;
  status?: Property["status"];
}

const SEEDS: Seed[] = [
  {
    name: "The Regal Harbourfront",
    type: "hotel",
    city: "Mumbai",
    area: "Colaba",
    starRating: 5,
    basePrice: 12500,
    discountPercent: 15,
    shortDescription: "A landmark five-star hotel overlooking the harbour, minutes from Gateway of India.",
    description:
      "The Regal Harbourfront pairs old-world hospitality with a prime Colaba address. Rooms are dressed in warm woods and brass accents, the rooftop bar looks out over the harbour, and the spa is one of the most requested in the city. A favourite for both business travellers and couples marking an occasion.",
    featured: true,
  },
  {
    name: "Palm Cove Beach Resort",
    type: "resort",
    city: "Goa",
    area: "Candolim",
    starRating: 5,
    basePrice: 9800,
    discountPercent: 20,
    shortDescription: "Beachfront resort with three pools, a private stretch of sand and sunset cabanas.",
    description:
      "Palm Cove sits directly on Candolim beach, with palm-shaded pools, a spa built around Ayurvedic rituals, and a beach bar that turns into the best sundowner spot in the area. Rooms range from garden-facing doubles to fully private pool villas.",
    featured: true,
    trending: true,
  },
  {
    name: "Casa Serena Villas",
    type: "villa",
    city: "Goa",
    area: "Assagao",
    starRating: 4,
    basePrice: 14000,
    shortDescription: "Portuguese-style private villas tucked into Assagao's leafy lanes.",
    description:
      "Casa Serena is a cluster of restored Portuguese-era villas, each with a private plunge pool, a fully equipped kitchen and a resident caretaker. Popular with groups and families wanting the space of a home with the service of a hotel.",
    trending: true,
  },
  {
    name: "Misty Meadows Homestay",
    type: "homestay",
    city: "Munnar",
    area: "Pothamedu",
    starRating: 4,
    basePrice: 3200,
    shortDescription: "Family-run homestay overlooking tea estates, with meals cooked to order.",
    description:
      "Run by the Thomas family for over a decade, Misty Meadows is the kind of stay where the hosts remember your coffee order by day two. Every room looks out over rolling tea gardens, and dinners are a home-style Kerala spread on request.",
  },
  {
    name: "Ganga Vibes Hostel",
    type: "hostel",
    city: "Rishikesh",
    area: "Tapovan",
    starRating: 3,
    basePrice: 900,
    shortDescription: "Riverside backpacker hostel with a rooftop cafe and daily yoga sessions.",
    description:
      "Ganga Vibes is where solo travellers end up staying three extra days. Dorms and private pods sit a two-minute walk from the river, the rooftop cafe hosts live music most weekends, and the in-house travel desk arranges everything from rafting to Himalayan treks.",
    newlyAdded: true,
  },
  {
    name: "Marine Drive Serviced Suites",
    type: "apartment",
    city: "Mumbai",
    area: "Marine Lines",
    starRating: 4,
    basePrice: 6800,
    shortDescription: "Fully serviced apartments on Marine Drive, built for stays of a week or longer.",
    description:
      "Designed for extended stays, these apartments come with a proper kitchen, a dedicated workspace and housekeeping on request. The sea-facing units on higher floors are the most requested, especially around sunset.",
  },
  {
    name: "Haveli Rose Guest House",
    type: "guest-house",
    city: "Jaipur",
    area: "Bani Park",
    starRating: 3,
    basePrice: 2400,
    shortDescription: "A converted family haveli with a plant-filled courtyard and rooftop breakfast.",
    description:
      "Haveli Rose has been in the same family for three generations. The rooms are simple but immaculate, breakfast is served on the rooftop with views of the old city walls, and the owners are happy to plan your entire Jaipur itinerary over chai.",
  },
  {
    name: "Coffee Blossom Farmstay",
    type: "farm-stay",
    city: "Coorg",
    area: "Madikeri",
    starRating: 4,
    basePrice: 4500,
    discountPercent: 10,
    shortDescription: "Working coffee estate with cottage stays and guided plantation walks.",
    description:
      "Set inside a 40-acre coffee estate, Coffee Blossom lets you pick, roast and brew your own coffee during a stay. Cottages are simple and comfortable, evenings are spent around a bonfire, and the estate walk with the resident planter is not to be missed.",
    trending: true,
  },
  {
    name: "Lake Palace Heritage Residency",
    type: "heritage",
    city: "Udaipur",
    area: "Lake Pichola",
    starRating: 5,
    basePrice: 16500,
    discountPercent: 12,
    shortDescription: "A restored 18th-century haveli on the banks of Lake Pichola.",
    description:
      "Once the residence of a local noble family, Lake Palace Heritage Residency has been meticulously restored — hand-painted ceilings, courtyard fountains and all — while adding the comforts modern guests expect. Every room has a lake or courtyard view.",
    featured: true,
  },
  {
    name: "Backwater Bliss Resort & Houseboats",
    type: "resort",
    city: "Alleppey",
    area: "Punnamada",
    starRating: 4,
    basePrice: 8200,
    shortDescription: "Resort rooms and traditional houseboats moored along the Punnamada backwaters.",
    description:
      "Choose between a resort room on land or a night aboard a traditional Kerala houseboat, complete with a private chef preparing meals as you drift through the backwaters. Either way, mornings start with the same view of coconut palms and still water.",
    trending: true,
  },
  {
    name: "Capital Grand Hotel",
    type: "hotel",
    city: "Delhi",
    area: "Connaught Place",
    starRating: 5,
    basePrice: 11200,
    discountPercent: 18,
    shortDescription: "A business-ready five-star in the heart of Connaught Place.",
    description:
      "Capital Grand is built for the traveller who needs a serious workspace by day and a serious rooftop bar by night. The gym is open 24 hours, the executive lounge serves breakfast till noon, and the concierge can get you into restaurants that are otherwise booked out weeks in advance.",
  },
  {
    name: "Snowline Pine Resort",
    type: "resort",
    city: "Manali",
    area: "Old Manali",
    starRating: 4,
    basePrice: 7400,
    shortDescription: "Pine-forest resort with mountain-facing rooms and a bonfire deck.",
    description:
      "Snowline Pine backs directly onto a pine forest with the Beas river within earshot. Rooms have wood-panelled interiors and floor-to-ceiling windows facing the mountains, and the in-house cafe does a mean bowl of thukpa after a day on the slopes.",
  },
  {
    name: "Willow Cottage Homestay",
    type: "homestay",
    city: "Shimla",
    area: "Chharabra",
    starRating: 4,
    basePrice: 3800,
    shortDescription: "Colonial-era cottage homestay just outside the main town, run by a retired army family.",
    description:
      "Willow Cottage feels like staying with extended family — the hosts, a retired army couple, have opinions on every trail worth walking and a fireplace that's lit every evening from October onward. Breakfast is included and genuinely home-cooked.",
    newlyAdded: true,
  },
  {
    name: "Sunset Ridge Villas",
    type: "villa",
    city: "Coorg",
    area: "Galibeedu",
    starRating: 4,
    basePrice: 10500,
    shortDescription: "Hilltop villas with private plunge pools and views across the Western Ghats.",
    description:
      "Perched on a ridge overlooking the Western Ghats, Sunset Ridge's villas each come with a private plunge pool positioned for the evening light show. Fully staffed with a private chef available on request.",
  },
  {
    name: "Anchor Bay Hostel",
    type: "hostel",
    city: "Goa",
    area: "Anjuna",
    starRating: 3,
    basePrice: 750,
    shortDescription: "Beach-adjacent hostel with a party-friendly rooftop and daily sunset sessions.",
    description:
      "Anchor Bay is five minutes from Anjuna beach and built around a central courtyard that turns into the social hub every evening. Dorms are air-conditioned, lockers are provided, and the hostel runs its own flea-market and beach-party shuttle.",
  },
  {
    name: "Bluestone Haveli",
    type: "heritage",
    city: "Jodhpur",
    area: "Old City",
    starRating: 4,
    basePrice: 9200,
    discountPercent: 8,
    shortDescription: "A blue-city haveli with rooftop views straight up to Mehrangarh Fort.",
    description:
      "Tucked into the narrow blue-washed lanes of the old city, Bluestone Haveli's rooftop restaurant has one of the best fort views in Jodhpur, especially at dinner when the ramparts are lit up. Rooms retain original stone jaali work and hand-block-printed textiles.",
    trending: true,
  },
  {
    name: "French Quarter Residences",
    type: "apartment",
    city: "Pondicherry",
    area: "White Town",
    starRating: 4,
    basePrice: 5600,
    shortDescription: "Colonial-facade apartments in the heart of Pondicherry's French Quarter.",
    description:
      "Behind a mustard-yellow colonial facade, French Quarter Residences offers modern, fully serviced apartments just streets from the Promenade. Bicycles are provided free of charge — the best way to explore White Town's grid of cafe-lined streets.",
  },
  {
    name: "Coral Bay Beach Resort",
    type: "resort",
    city: "Andaman",
    area: "Havelock Island",
    starRating: 5,
    basePrice: 13800,
    discountPercent: 10,
    shortDescription: "Beachfront resort on Havelock Island, steps from Radhanagar Beach.",
    description:
      "Coral Bay's over-water and beachfront rooms open directly onto one of Asia's most photographed beaches. The dive centre runs daily trips to nearby reefs, and the resort's seafood shack is worth the short walk even if you're not staying the night.",
    featured: true,
  },
];

function makeRooms(propertyId: string, type: PropertyType, basePrice: number, discountPercent?: number): RoomType[] {
  const templates = ROOM_TEMPLATES[type];
  return templates.map((t, i) => {
    const price = Math.round((basePrice * t.multiplier) / 100) * 100;
    const discounted = discountPercent ? Math.round((price * (1 - discountPercent / 100)) / 100) * 100 : undefined;
    return {
      id: `${propertyId}-room-${i}`,
      propertyId,
      name: t.name,
      description: t.description,
      size: t.size,
      maxGuests: t.maxGuests,
      bedType: t.bedType,
      images: propertyImages(propertyId.length + i, 4),
      amenities: AMENITIES_BY_TYPE[type].slice(0, 6),
      basePrice: price,
      discountedPrice: discounted,
      refundable: i !== 0 || type !== "hostel",
      breakfastIncluded: i > 0,
      inventory: type === "hostel" ? 12 : type === "villa" ? 2 : 5,
      view: t.view,
    };
  });
}

function hashCode(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

export const PROPERTIES: Property[] = SEEDS.map((seed, index) => {
  const id = `prop-${index + 1}`;
  const slug = seed.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const seedIndex = hashCode(seed.name);
  const reviews = generateReviews(seedIndex, 4 + (seedIndex % 4));
  const avgRating =
    Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 10) / 10;
  const discountedPrice = seed.discountPercent
    ? Math.round((seed.basePrice * (1 - seed.discountPercent / 100)) / 100) * 100
    : undefined;

  const property: Property = {
    id,
    slug,
    name: seed.name,
    type: seed.type,
    city: seed.city,
    state: COORDS[seed.city] ? cityState(seed.city) : "",
    area: seed.area,
    address: `${seed.area}, ${seed.city}`,
    coordinates: COORDS[seed.city],
    description: seed.description,
    shortDescription: seed.shortDescription,
    images: propertyImages(seedIndex, 7),
    rating: avgRating,
    reviewCount: 80 + (seedIndex % 420),
    ratingBreakdown: {
      cleanliness: clampRating(avgRating + 0.1),
      comfort: clampRating(avgRating),
      location: clampRating(avgRating + 0.2),
      facilities: clampRating(avgRating - 0.1),
      staff: clampRating(avgRating + 0.15),
      value: clampRating(avgRating - 0.2),
    },
    starRating: seed.starRating,
    amenities: AMENITIES_BY_TYPE[seed.type],
    basePrice: seed.basePrice,
    discountedPrice,
    discountPercent: seed.discountPercent,
    currency: "INR",
    freeCancellation: seedIndex % 3 !== 0,
    instantConfirmation: seedIndex % 4 !== 0,
    breakfastIncluded: ["hotel", "resort", "homestay", "guest-house", "farm-stay", "heritage"].includes(seed.type),
    featured: seed.featured,
    trending: seed.trending,
    newlyAdded: seed.newlyAdded,
    ownerResponseRate: 85 + (seedIndex % 15),
    distanceFromCenter: Math.round(((seedIndex % 80) / 10 + 0.5) * 10) / 10,
    rooms: makeRooms(id, seed.type, seed.basePrice, seed.discountPercent),
    reviews,
    policies: {
      checkIn: "2:00 PM",
      checkOut: "11:00 AM",
      cancellation: seedIndex % 3 !== 0
        ? "Free cancellation up to 48 hours before check-in. After that, the first night is non-refundable."
        : "Non-refundable booking. Full amount is charged and no cancellation or date change is permitted.",
      children: "Children of all ages are welcome. Kids under 6 stay free when using existing bedding.",
      pets: AMENITIES_BY_TYPE[seed.type].includes("pet-friendly")
        ? "Pets are welcome with prior notice. An additional cleaning fee may apply."
        : "Pets are not allowed on the property, with the exception of trained service animals.",
      extraBed: "Extra bed available on request at ₹1,200 per night, subject to room capacity.",
      idProof: "A valid government-issued photo ID is mandatory for all guests at check-in.",
    },
    nearbyAttractions: NEARBY_BY_CITY[seed.city] ?? [],
    faqs: [
      { question: "Is breakfast included in the room price?", answer: property_breakfast_answer(seed.type) },
      { question: "What is the cancellation policy?", answer: seedIndex % 3 !== 0 ? "Free cancellation up to 48 hours before check-in." : "This rate is non-refundable once booked." },
      { question: "Is parking available on-site?", answer: AMENITIES_BY_TYPE[seed.type].includes("parking") ? "Yes, complimentary self-parking is available for all guests." : "On-site parking is limited; street parking is available nearby." },
      { question: "Can I check in early or check out late?", answer: "Early check-in and late check-out are subject to availability and can be requested at the front desk, sometimes for a small fee." },
    ],
    status: seedIndex % 17 === 0 ? "under-review" : "live",
    ownerId: `owner-${(seedIndex % 6) + 1}`,
  };
  return property;
});

function cityState(city: string) {
  const map: Record<string, string> = {
    Goa: "Goa",
    Udaipur: "Rajasthan",
    Jaipur: "Rajasthan",
    Manali: "Himachal Pradesh",
    Munnar: "Kerala",
    Alleppey: "Kerala",
    Rishikesh: "Uttarakhand",
    Coorg: "Karnataka",
    Shimla: "Himachal Pradesh",
    Jodhpur: "Rajasthan",
    Mumbai: "Maharashtra",
    Delhi: "Delhi",
    Pondicherry: "Puducherry",
    Andaman: "Andaman & Nicobar",
  };
  return map[city] ?? "";
}

function clampRating(n: number) {
  return Math.max(1, Math.min(5, Math.round(n * 10) / 10));
}

function property_breakfast_answer(type: PropertyType) {
  if (["hotel", "resort", "homestay", "guest-house", "farm-stay", "heritage"].includes(type)) {
    return "Yes, complimentary breakfast is included with most room rates. Room-only rates are also available at checkout.";
  }
  return "Breakfast is not included by default but can be added for a small additional charge during booking.";
}

// Demo edge case: one room type sold out for its dates.
if (PROPERTIES[12]?.rooms[0]) {
  PROPERTIES[12].rooms[0].inventory = 0;
}

export function getPropertyBySlug(slug: string) {
  return PROPERTIES.find((p) => p.slug === slug);
}

export function getFeaturedProperties() {
  return PROPERTIES.filter((p) => p.featured);
}

export function getTrendingProperties() {
  return PROPERTIES.filter((p) => p.trending);
}

export function getSimilarProperties(property: Property, count = 4) {
  return PROPERTIES.filter((p) => p.id !== property.id && (p.city === property.city || p.type === property.type)).slice(0, count);
}
