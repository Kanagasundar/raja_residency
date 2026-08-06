import type { Transaction, PayoutRecord } from "@/types";
import { PLATFORM_OWNERS } from "./admin";

export const PLATFORM_REVENUE_TREND = [
  { month: "Feb", revenue: 8420000, bookings: 742, occupancy: 58, adr: 9640 },
  { month: "Mar", revenue: 9180000, bookings: 812, occupancy: 62, adr: 9820 },
  { month: "Apr", revenue: 10460000, bookings: 884, occupancy: 67, adr: 10040 },
  { month: "May", revenue: 11840000, bookings: 962, occupancy: 73, adr: 10310 },
  { month: "Jun", revenue: 10920000, bookings: 901, occupancy: 69, adr: 10150 },
  { month: "Jul", revenue: 12560000, bookings: 1034, occupancy: 76, adr: 10480 },
  { month: "Aug", revenue: 13380000, bookings: 1092, occupancy: 79, adr: 10720 },
];

export const REVENUE_BY_CITY = [
  { name: "Mumbai", value: 3120000 },
  { name: "Goa", value: 2680000 },
  { name: "Jaipur", value: 1840000 },
  { name: "Udaipur", value: 1520000 },
  { name: "Others", value: 4220000 },
];

const TXN_METHODS = ["UPI", "Credit Card", "Debit Card", "Net Banking", "Wallet"];

export const TRANSACTIONS: Transaction[] = Array.from({ length: 14 }).map((_, i) => {
  const types: Transaction["type"][] = ["booking-payment", "booking-payment", "booking-payment", "refund", "payout", "commission"];
  const type = types[i % types.length];
  const owner = PLATFORM_OWNERS[i % PLATFORM_OWNERS.length];
  const amount = type === "payout" ? 40000 + i * 3200 : type === "refund" ? -(2000 + i * 450) : 3500 + i * 780;
  return {
    id: `txn-${i + 1}`,
    type,
    reference: `RR-${(2026080000 + i * 37).toString().slice(-8)}`,
    party: type === "payout" || type === "commission" ? owner.name : ["Rohan Mehta", "Priya Nair", "Kavya Iyer", "Arjun Reddy", "Ishita Bose"][i % 5],
    property: owner.businessName,
    amount,
    method: type === "payout" ? "Bank Transfer" : TXN_METHODS[i % TXN_METHODS.length],
    status: i % 9 === 0 ? "pending" : i % 11 === 0 ? "failed" : "completed",
    date: `${5 - Math.floor(i / 4)} Aug 2026`,
  };
});

export const PAYOUTS: PayoutRecord[] = PLATFORM_OWNERS.filter((o) => o.propertyCount > 0).map((o, i) => ({
  id: `po-${i + 1}`,
  ownerName: o.name,
  period: "July 2026",
  grossRevenue: o.totalRevenue,
  commission: Math.round(o.totalRevenue * (o.commissionRate / 100)),
  netPayout: Math.round(o.totalRevenue * (1 - o.commissionRate / 100)),
  status: o.status === "suspended" ? "on-hold" : i % 4 === 0 ? "processing" : "paid",
  paidOn: o.status === "suspended" ? undefined : i % 4 === 0 ? undefined : "2 Aug 2026",
  bankAccount: o.payoutAccount,
}));

export const REFUND_QUEUE = [
  { id: "rf-1", guestName: "Karan Malhotra", property: "Capital Grand Hotel", amount: 17500, reason: "Change of travel plans", requestedOn: "4 Aug 2026", status: "pending" as const },
  { id: "rf-2", guestName: "Ishita Bose", property: "Misty Meadows Homestay", amount: 6400, reason: "Property did not match listing photos", requestedOn: "3 Aug 2026", status: "pending" as const },
  { id: "rf-3", guestName: "Rahul Verma", property: "The Regal Harbourfront", amount: 31800, reason: "Medical emergency", requestedOn: "2 Aug 2026", status: "approved" as const },
  { id: "rf-4", guestName: "Neha Gupta", property: "Palm Cove Beach Resort", amount: 9800, reason: "Duplicate booking", requestedOn: "1 Aug 2026", status: "approved" as const },
  { id: "rf-5", guestName: "Aditya Kapoor", property: "Bluestone Haveli", amount: 12200, reason: "Guest no-show dispute", requestedOn: "30 Jul 2026", status: "declined" as const },
];
