import type { OwnerBooking, OwnerBookingStatus } from "@/types";
import { getOwnerProperties } from "./owner";

const GUEST_NAMES = [
  "Rohan Mehta", "Priya Nair", "Vikram Singh", "Kavya Iyer", "Arjun Reddy",
  "Neha Gupta", "Aditya Kapoor", "Ishita Bose", "Karan Malhotra", "Sanya Kapadia",
  "Rahul Verma", "Meera Pillai", "Aarav Chatterjee", "Divya Menon", "Siddharth Rao",
  "Tanvi Desai", "Yash Agarwal", "Riya Chawla", "Nikhil Joshi", "Ananya Sharma",
];

function addDays(base: Date, days: number) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
}
function iso(d: Date) {
  return d.toISOString().slice(0, 10);
}
function code(i: number) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "RR-";
  let seed = i * 7919 + 13;
  for (let k = 0; k < 6; k++) {
    seed = (seed * 48271) % 2147483647;
    out += chars[seed % chars.length];
  }
  return out;
}

const properties = getOwnerProperties();
const today = new Date();

interface Seed {
  dayOffset: number;
  nights: number;
  status: OwnerBookingStatus;
  paymentStatus: OwnerBooking["paymentStatus"];
  source: OwnerBooking["source"];
}

const SEEDS: Seed[] = [
  { dayOffset: 0, nights: 3, status: "checked-in", paymentStatus: "paid", source: "website" },
  { dayOffset: 0, nights: 2, status: "checked-in", paymentStatus: "paid", source: "direct" },
  { dayOffset: -2, nights: 2, status: "checked-out", paymentStatus: "paid", source: "website" },
  { dayOffset: -5, nights: 4, status: "completed", paymentStatus: "paid", source: "website" },
  { dayOffset: -10, nights: 2, status: "completed", paymentStatus: "paid", source: "walk-in" },
  { dayOffset: -14, nights: 3, status: "completed", paymentStatus: "paid", source: "phone" },
  { dayOffset: 1, nights: 2, status: "confirmed", paymentStatus: "paid", source: "website" },
  { dayOffset: 2, nights: 5, status: "confirmed", paymentStatus: "paid", source: "direct" },
  { dayOffset: 4, nights: 1, status: "pending", paymentStatus: "pending", source: "website" },
  { dayOffset: 6, nights: 3, status: "confirmed", paymentStatus: "paid", source: "website" },
  { dayOffset: 9, nights: 2, status: "pending", paymentStatus: "pending", source: "phone" },
  { dayOffset: 12, nights: 4, status: "confirmed", paymentStatus: "paid", source: "website" },
  { dayOffset: -3, nights: 2, status: "cancelled", paymentStatus: "refunded", source: "website" },
  { dayOffset: -1, nights: 3, status: "refund-requested", paymentStatus: "paid", source: "website" },
  { dayOffset: 18, nights: 2, status: "confirmed", paymentStatus: "paid", source: "direct" },
  { dayOffset: -7, nights: 1, status: "completed", paymentStatus: "paid", source: "walk-in" },
  { dayOffset: 0, nights: 4, status: "checked-in", paymentStatus: "paid", source: "website" },
  { dayOffset: 3, nights: 2, status: "confirmed", paymentStatus: "paid", source: "website" },
  { dayOffset: -20, nights: 3, status: "completed", paymentStatus: "paid", source: "website" },
  { dayOffset: 7, nights: 2, status: "pending", paymentStatus: "pending", source: "website" },
];

export const OWNER_BOOKINGS: OwnerBooking[] = SEEDS.map((s, i) => {
  const property = properties[i % properties.length];
  const room = property.rooms[i % property.rooms.length];
  const checkIn = addDays(today, s.dayOffset);
  const checkOut = addDays(checkIn, s.nights);
  const price = room.discountedPrice ?? room.basePrice;
  const amount = price * s.nights;
  const commission = Math.round(amount * 0.12);
  const guestName = GUEST_NAMES[i % GUEST_NAMES.length];

  return {
    id: `obk-${i + 1}`,
    confirmationCode: code(i),
    propertyId: property.id,
    propertyName: property.name,
    propertyImage: property.images[0],
    roomName: room.name,
    guestName,
    guestEmail: `${guestName.toLowerCase().replace(" ", ".")}@gmail.com`,
    guestPhone: `+91 9${(800000000 + i * 137).toString().slice(0, 9)}`,
    guestAvatarSeed: i,
    checkIn: iso(checkIn),
    checkOut: iso(checkOut),
    nights: s.nights,
    guests: 1 + (i % 3),
    amount,
    commission,
    payout: amount - commission,
    paymentStatus: s.paymentStatus,
    status: s.status,
    source: s.source,
    bookedOn: iso(addDays(checkIn, -(4 + (i % 10)))),
    specialRequests: i % 4 === 0 ? "High floor room if available, celebrating an anniversary." : undefined,
  };
});

export function getTodayArrivals() {
  const t = iso(today);
  return OWNER_BOOKINGS.filter((b) => b.checkIn === t && b.status !== "cancelled");
}
export function getTodayDepartures() {
  const t = iso(today);
  return OWNER_BOOKINGS.filter((b) => b.checkOut === t && b.status !== "cancelled");
}
export function getPendingBookings() {
  return OWNER_BOOKINGS.filter((b) => b.status === "pending");
}
export function getRefundRequests() {
  return OWNER_BOOKINGS.filter((b) => b.status === "refund-requested");
}
