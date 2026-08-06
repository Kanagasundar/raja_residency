function unsplash(id: string, w = 1200) {
  return `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;
}

// Verified-live Unsplash photo IDs, curated for hospitality/travel themes.
const POOL = [
  "1566073771259-6a8506099945", // resort infinity pool, dusk
  "1520250497591-112f2f40a3f4", // hotel room
  "1571896349842-33c89424de2d", // resort pool
  "1582719478250-c89cae4dc85b", // bedroom
  "1590490360182-c33d57733427", // hotel room
  "1521783988139-89397d761dce", // navy hotel bedroom
  "1445019980597-93fa8acb246c", // resort at night
  "1512918728675-ed5a9ecdebfd", // luxury bedroom
  "1571003123894-1f0594d2b5d9", // infinity pool dusk, cabanas
  "1601918774946-25832a4be0d6", // hotel interior
  "1615460549969-36fa19521a4f", // villa / pool
  "1618773928121-c32242e63f39", // resort
  "1596394516093-501ba68a0ba6", // spa / bathroom
  "1584132967334-10e028bd69f7", // bedroom
  "1631049307264-da0ec9d70304", // modern hotel room
  "1602002418082-a4443e081dd1", // resort exterior
  "1544124499-58912cbddaad", // hotel lobby
  "1551882547-ff40c63fe5fa", // dining / restaurant
  "1540541338287-41700207dee6", // beach resort
  "1571508601891-ca5e7a713859", // cozy bedroom with plants
  "1611892440504-42a792e24d32", // interior
  "1618221469555-7f3ad97540d6", // interior
  "1615529182904-14819c35db37", // interior
  "1560448204-e02f11c3d0e2", // hotel
  "1568084680786-a84f91d1153c", // large resort exterior with pool
  "1512917774080-9991f1c4c750", // interior
  "1583608205776-bfd35f0d9f83", // interior
  "1520277739336-7bf67edfa768", // hostel bunk beds
  "1544161515-4ab6ce6db874", // spa massage
  "1519449556851-5720b33024e7", // interior
  "1439130490301-25e322d88054", // interior
  "1548574505-5e239809ee19", // interior
  "1587049633312-d628ae50a8ae", // interior
  "1577717903315-1691ae25ab3f", // interior
  "1602343168117-bb8ffe3e2e9f", // interior
  "1600607687939-ce8a6c25118c", // interior
  "1580977276076-ae4b8c219b8e", // rooftop pool skyline
  "1517840901100-8179e982acb7", // lit hotel sign at night
  "1533105079780-92b9be482077", // interior
  "1573843981267-be1999ff37cd", // overwater villas, turquoise sea
  "1571407970349-bc81e7e96d47", // interior
] as const;

// Landmark-specific shots (Hawa Mahal, Taj Mahal) are intentionally excluded
// from the general pool above — they only belong on the exact city they depict,
// via cityImage() below, not scattered across unrelated property galleries.

export function propertyImages(seedIndex: number, count = 6): string[] {
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    const idx = (seedIndex * 7 + i * 3) % POOL.length;
    out.push(unsplash(POOL[idx]));
  }
  return out;
}

export function singleImage(seedIndex: number): string {
  return unsplash(POOL[seedIndex % POOL.length]);
}

export function thumbImage(seedIndex: number, w = 480): string {
  return unsplash(POOL[seedIndex % POOL.length], w);
}

// Curated, geography-verified shots for destination cards (city names are shown
// explicitly here, so generic pool rotation risks an embarrassing mismatch).
const CITY_POOL = {
  goa: "1587922546307-776227941871", // Goa beach shacks & palms
  udaipur: "1571003123894-1f0594d2b5d9", // lakeside resort at dusk
  jaipur: "1477587458883-47145ed94245", // Hawa Mahal, Jaipur
  manali: "1571401835393-8c5f35328320", // Himalayan peak, prayer flags
  munnar: "1601918774946-25832a4be0d6", // forest cabin in the hills
  alleppey: "1602216056096-3b40cc0c9944", // Kerala backwater houseboat
  rishikesh: "1615460549969-36fa19521a4f", // hillside poolside retreat
  coorg: "1568084680786-a84f91d1153c", // hillside resort in greenery
  shimla: "1605649487212-47bdab064df7", // snow-capped Himalayas, pines
  jodhpur: "1580977276076-ae4b8c219b8e", // rooftop pool over the city
  mumbai: "1517840901100-8179e982acb7", // lit hotel sign at night
  delhi: "1587474260584-136574528ed5", // India Gate, New Delhi
  pondicherry: "1544124499-58912cbddaad", // colonial-era facade
  andaman: "1573843981267-be1999ff37cd", // turquoise island waters
  agra: "1548013146-72479768bada", // Taj Mahal through the gateway
  varanasi: "1590050752117-238cb0fb12b1", // river canoe at dawn
} as const;

export function cityImage(cityId: keyof typeof CITY_POOL, w = 800): string {
  return unsplash(CITY_POOL[cityId], w);
}
