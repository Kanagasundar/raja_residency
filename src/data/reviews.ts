import type { Review } from "@/types";

interface ReviewSeed {
  author: string;
  rating: number;
  title: string;
  body: string;
  tripType: Review["tripType"];
  daysAgo: number;
  helpful: number;
  ownerReply?: string;
}

const NAMES = [
  "Ananya Sharma", "Rohan Mehta", "Priya Nair", "Vikram Singh", "Kavya Iyer",
  "Arjun Reddy", "Neha Gupta", "Aditya Kapoor", "Ishita Bose", "Karan Malhotra",
  "Sanya Kapadia", "Rahul Verma", "Meera Pillai", "Aarav Chatterjee", "Divya Menon",
  "Siddharth Rao", "Tanvi Desai", "Yash Agarwal", "Riya Chawla", "Nikhil Joshi",
];

function initials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase();
}

const TEMPLATES: Omit<ReviewSeed, "author">[] = [
  { rating: 5, title: "Exceeded every expectation", body: "From the welcome drink to the late checkout they arranged for us, everything felt thoughtfully done. The room was spotless and the view from the balcony was worth waking up early for.", tripType: "Couple", daysAgo: 12, helpful: 34, ownerReply: "Thank you for the kind words — we're delighted your stay felt special. Hope to host you again soon!" },
  { rating: 5, title: "Perfect for a relaxed family trip", body: "Kids loved the pool and the staff kept checking in on us without being intrusive. Breakfast spread had enough variety that even our fussy eater was happy.", tripType: "Family", daysAgo: 28, helpful: 19 },
  { rating: 4, title: "Great location, minor hiccups", body: "Walking distance to everything we wanted to see. Check-in took a little longer than expected but the front desk was apologetic and upgraded our room as a gesture.", tripType: "Friends", daysAgo: 6, helpful: 11 },
  { rating: 5, title: "Would book again in a heartbeat", body: "Booked this for a work trip but it felt like a mini vacation. Fast wifi, quiet rooms, and the in-house restaurant is genuinely good — not just 'hotel food'.", tripType: "Business", daysAgo: 45, helpful: 27, ownerReply: "So glad the workspace and dining worked well for you — see you on your next trip!" },
  { rating: 4, title: "Beautiful property, book the sea-facing room", body: "The standard room was fine but our friends who got the sea-facing upgrade said it made a huge difference. Staff was warm throughout, especially at the reception.", tripType: "Couple", daysAgo: 3, helpful: 8 },
  { rating: 5, title: "Best stay in the region, hands down", body: "We compared five properties before booking and this was worth every rupee. The housekeeping is meticulous and the property genuinely looks like the photos.", tripType: "Solo", daysAgo: 19, helpful: 41 },
  { rating: 3, title: "Decent but a bit overpriced for the season", body: "Nothing wrong with the stay itself — clean, comfortable, friendly staff. Just felt the peak season pricing was steep compared to what's on offer elsewhere nearby.", tripType: "Couple", daysAgo: 52, helpful: 6 },
  { rating: 5, title: "Our go-to whenever we're in town", body: "Third time staying here and the consistency is what keeps us coming back. Same warmth, same attention to detail every single time.", tripType: "Family", daysAgo: 8, helpful: 22, ownerReply: "Having you back for the third time means the world to us. Thank you for your continued trust!" },
  { rating: 4, title: "Loved the quiet, peaceful setting", body: "If you want to actually switch off from city noise, this is the place. Only feedback would be a slightly faster breakfast service during the rush hour.", tripType: "Solo", daysAgo: 35, helpful: 14 },
  { rating: 5, title: "Impeccable service from start to finish", body: "The staff remembered our names by day two and went out of their way to arrange a surprise cake for our anniversary. Small touches that made a big difference.", tripType: "Couple", daysAgo: 15, helpful: 38 },
  { rating: 4, title: "Solid choice for groups", body: "Travelled with six friends and the property handled our group bookings smoothly. Common areas were great for hanging out in the evenings.", tripType: "Friends", daysAgo: 41, helpful: 9 },
  { rating: 5, title: "Stunning property, even better hosts", body: "Photos genuinely undersell how beautiful this place is in person. The owner personally checked in with us which felt like a rare, genuine touch.", tripType: "Couple", daysAgo: 22, helpful: 29 },
];

export function generateReviews(seedIndex: number, count = 6): Review[] {
  const out: Review[] = [];
  for (let i = 0; i < count; i++) {
    const t = TEMPLATES[(seedIndex + i * 5) % TEMPLATES.length];
    const author = NAMES[(seedIndex + i * 3) % NAMES.length];
    const d = new Date();
    d.setDate(d.getDate() - t.daysAgo - i);
    out.push({
      id: `rev-${seedIndex}-${i}`,
      author,
      authorInitials: initials(author),
      date: d.toISOString(),
      rating: t.rating,
      title: t.title,
      body: t.body,
      tripType: t.tripType,
      helpful: t.helpful,
      ownerReply: t.ownerReply,
    });
  }
  return out;
}
