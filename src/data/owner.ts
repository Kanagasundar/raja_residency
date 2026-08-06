import { PROPERTIES } from "./properties";
import type { Coupon, ActivityItem } from "@/types";

export const CURRENT_OWNER = {
  id: "owner-1",
  name: "Vikram Malhotra",
  businessName: "Malhotra Hospitality Group",
  email: "vikram.malhotra@rajaresidency.in",
  phone: "+91 98200 11234",
  avatarSeed: 5,
  joinedOn: "2022-03-14",
  verified: true,
  gstin: "27ABCDE1234F1Z5",
  payoutAccount: "HDFC Bank •••• 4821",
};

export function getOwnerProperties() {
  return PROPERTIES.filter((p) => p.ownerId === CURRENT_OWNER.id);
}

export const OWNER_PROPERTY_IDS = getOwnerProperties().map((p) => p.id);

export const COUPONS: Coupon[] = [
  {
    id: "cpn-1",
    code: "WELCOME15",
    discountPercent: 15,
    maxDiscount: 2500,
    minBooking: 4000,
    appliesTo: "All properties",
    validFrom: "2026-01-01",
    validTill: "2026-12-31",
    usageLimit: 500,
    usedCount: 214,
    status: "active",
  },
  {
    id: "cpn-2",
    code: "MUMBAI2026",
    discountPercent: 10,
    maxDiscount: 1500,
    minBooking: 3000,
    appliesTo: "The Regal Harbourfront",
    validFrom: "2026-06-01",
    validTill: "2026-08-31",
    usageLimit: 150,
    usedCount: 89,
    status: "active",
  },
  {
    id: "cpn-3",
    code: "MONSOONMUNNAR",
    discountPercent: 20,
    maxDiscount: 2000,
    minBooking: 2500,
    appliesTo: "Misty Meadows Homestay",
    validFrom: "2026-07-01",
    validTill: "2026-09-30",
    usageLimit: 100,
    usedCount: 41,
    status: "active",
  },
  {
    id: "cpn-4",
    code: "DIWALI2025",
    discountPercent: 25,
    maxDiscount: 3500,
    minBooking: 5000,
    appliesTo: "All properties",
    validFrom: "2025-10-15",
    validTill: "2025-11-05",
    usageLimit: 300,
    usedCount: 300,
    status: "expired",
  },
  {
    id: "cpn-5",
    code: "NEWYEAR2027",
    discountPercent: 18,
    maxDiscount: 3000,
    minBooking: 6000,
    appliesTo: "Capital Grand Hotel",
    validFrom: "2026-12-20",
    validTill: "2027-01-05",
    usageLimit: 200,
    usedCount: 0,
    status: "scheduled",
  },
];

export const ACTIVITY_FEED: ActivityItem[] = [
  { id: "act-1", type: "booking", title: "New booking confirmed", description: "Rohan Mehta booked Executive Room at The Regal Harbourfront for 3 nights", time: "12 minutes ago", propertyName: "The Regal Harbourfront" },
  { id: "act-2", type: "review", title: "New 5-star review", description: "\"Impeccable service from start to finish\" — Arjun Reddy", time: "1 hour ago", propertyName: "The Regal Harbourfront" },
  { id: "act-3", type: "message", title: "Guest message received", description: "Priya Nair asked about early check-in for tomorrow's stay", time: "2 hours ago", propertyName: "Capital Grand Hotel" },
  { id: "act-4", type: "payout", title: "Payout processed", description: "₹1,84,200 transferred to HDFC Bank •••• 4821", time: "5 hours ago" },
  { id: "act-5", type: "cancellation", title: "Booking cancelled", description: "Ishita Bose cancelled her stay at Misty Meadows Homestay — free cancellation window", time: "8 hours ago", propertyName: "Misty Meadows Homestay" },
  { id: "act-6", type: "refund", title: "Refund request received", description: "Karan Malhotra requested a refund for a booking at Capital Grand Hotel", time: "1 day ago", propertyName: "Capital Grand Hotel" },
  { id: "act-7", type: "booking", title: "New booking confirmed", description: "Sanya Kapadia booked Cosy Double Room at Misty Meadows Homestay for 2 nights", time: "1 day ago", propertyName: "Misty Meadows Homestay" },
  { id: "act-8", type: "review", title: "New review", description: "\"Great location, minor hiccups\" — 4 stars from Rahul Verma", time: "2 days ago", propertyName: "Capital Grand Hotel" },
];

interface MonthPoint {
  month: string;
  revenue: number;
  bookings: number;
  occupancy: number;
  adr: number;
}

export const REVENUE_TREND: MonthPoint[] = [
  { month: "Feb", revenue: 842000, bookings: 74, occupancy: 61, adr: 9850 },
  { month: "Mar", revenue: 918000, bookings: 81, occupancy: 65, adr: 9960 },
  { month: "Apr", revenue: 1046000, bookings: 88, occupancy: 70, adr: 10120 },
  { month: "May", revenue: 1184000, bookings: 96, occupancy: 76, adr: 10380 },
  { month: "Jun", revenue: 1092000, bookings: 90, occupancy: 72, adr: 10210 },
  { month: "Jul", revenue: 1256000, bookings: 103, occupancy: 79, adr: 10540 },
  { month: "Aug", revenue: 1338000, bookings: 108, occupancy: 82, adr: 10780 },
];

export const WEEKLY_BOOKING_TREND = [
  { day: "Mon", bookings: 12 },
  { day: "Tue", bookings: 9 },
  { day: "Wed", bookings: 14 },
  { day: "Thu", bookings: 11 },
  { day: "Fri", bookings: 22 },
  { day: "Sat", bookings: 28 },
  { day: "Sun", bookings: 19 },
];

export const REVENUE_BY_PROPERTY = getOwnerProperties().map((p, i) => ({
  name: p.name,
  value: [612000, 398000, 328000][i] ?? 250000,
}));
