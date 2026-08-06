import type { PlatformOwner, PendingSubmission, ApprovalHistoryEntry } from "@/types";
import { PROPERTIES } from "./properties";

function ownerProps(ownerId: string) {
  return PROPERTIES.filter((p) => p.ownerId === ownerId);
}

function totalRevenue(ownerId: string) {
  return ownerProps(ownerId).reduce((s, p) => s + (p.discountedPrice ?? p.basePrice) * 30, 0);
}

export const PLATFORM_OWNERS: PlatformOwner[] = [
  { id: "owner-1", name: "Vikram Malhotra", businessName: "Malhotra Hospitality Group", email: "vikram.malhotra@rajaresidency.in", phone: "+91 98200 11234", avatarInitials: "VM", city: "Mumbai", joinedOn: "2022-03-14", status: "active", verified: true, propertyCount: ownerProps("owner-1").length, totalRevenue: totalRevenue("owner-1"), commissionRate: 12, payoutAccount: "HDFC Bank •••• 4821" },
  { id: "owner-2", name: "Ananya Reddy", businessName: "Reddy Coastal Retreats", email: "ananya.reddy@rajaresidency.in", phone: "+91 98450 22456", avatarInitials: "AR", city: "Alleppey", joinedOn: "2022-07-02", status: "active", verified: true, propertyCount: ownerProps("owner-2").length, totalRevenue: totalRevenue("owner-2"), commissionRate: 12, payoutAccount: "ICICI Bank •••• 7712" },
  { id: "owner-3", name: "Suresh Iyer", businessName: "Iyer Heritage Stays", email: "suresh.iyer@rajaresidency.in", phone: "+91 97400 33567", avatarInitials: "SI", city: "Rishikesh", joinedOn: "2021-11-19", status: "active", verified: true, propertyCount: ownerProps("owner-3").length, totalRevenue: totalRevenue("owner-3"), commissionRate: 10, payoutAccount: "SBI •••• 3345" },
  { id: "owner-4", name: "Meera Kapoor", businessName: "Kapoor Resorts & Villas", email: "meera.kapoor@rajaresidency.in", phone: "+91 96500 44678", avatarInitials: "MK", city: "Goa", joinedOn: "2023-01-08", status: "active", verified: true, propertyCount: ownerProps("owner-4").length, totalRevenue: totalRevenue("owner-4"), commissionRate: 14, payoutAccount: "Axis Bank •••• 9981" },
  { id: "owner-5", name: "Rajiv Sharma", businessName: "Sharma Hospitality Ventures", email: "rajiv.sharma@rajaresidency.in", phone: "+91 99100 55789", avatarInitials: "RS", city: "Jodhpur", joinedOn: "2022-05-25", status: "suspended", verified: true, propertyCount: ownerProps("owner-5").length, totalRevenue: totalRevenue("owner-5"), commissionRate: 12, payoutAccount: "Kotak Bank •••• 6623" },
  { id: "owner-6", name: "Divya Nair", businessName: "Nair Hospitality", email: "divya.nair@rajaresidency.in", phone: "+91 90800 66890", avatarInitials: "DN", city: "Kochi", joinedOn: "2026-07-20", status: "onboarding", verified: false, propertyCount: 0, totalRevenue: 0, commissionRate: 12, payoutAccount: "Pending KYC" },
];

const UNDER_REVIEW = PROPERTIES.filter((p) => p.status === "under-review");

export const ADMIN_PENDING_SUBMISSIONS: PendingSubmission[] = [
  ...UNDER_REVIEW.map((p, i) => ({
    id: `sub-${i + 1}`,
    propertyName: p.name,
    type: p.type,
    city: p.city,
    ownerName: PLATFORM_OWNERS.find((o) => o.id === p.ownerId)?.name ?? "Unknown owner",
    ownerEmail: PLATFORM_OWNERS.find((o) => o.id === p.ownerId)?.email ?? "",
    submittedOn: "2026-07-30",
    status: "pending" as const,
    documentsSubmitted: ["Property ownership proof", "GST certificate", "Photographs (12)"],
  })),
  {
    id: "sub-3",
    propertyName: "Whispering Pines Cottage",
    type: "homestay",
    city: "Shimla",
    ownerName: "Divya Nair",
    ownerEmail: "divya.nair@rajaresidency.in",
    submittedOn: "2026-08-02",
    status: "pending",
    documentsSubmitted: ["Property ownership proof", "ID proof"],
    notes: "First submission — KYC documents still pending verification.",
  },
  {
    id: "sub-4",
    propertyName: "Riverside Retreat Rishikesh",
    type: "resort",
    city: "Rishikesh",
    ownerName: "Suresh Iyer",
    ownerEmail: "suresh.iyer@rajaresidency.in",
    submittedOn: "2026-08-03",
    status: "pending",
    documentsSubmitted: ["Property ownership proof", "GST certificate", "Fire safety NOC", "Photographs (24)"],
  },
  {
    id: "sub-5",
    propertyName: "Emerald Bay Villas",
    type: "villa",
    city: "Goa",
    ownerName: "Meera Kapoor",
    ownerEmail: "meera.kapoor@rajaresidency.in",
    submittedOn: "2026-07-25",
    status: "changes-requested",
    documentsSubmitted: ["Property ownership proof", "Photographs (8)"],
    notes: "Requested higher-resolution exterior photographs and a valid fire safety certificate.",
  },
];

export const APPROVAL_HISTORY: ApprovalHistoryEntry[] = [
  { id: "ah-1", propertyName: "Coral Bay Beach Resort", action: "approved", reviewedBy: "Anjali Desai", reviewedOn: "2026-06-14", reason: "All documents verified, property meets quality standards." },
  { id: "ah-2", propertyName: "Bluestone Haveli", action: "approved", reviewedBy: "Rahul Nanda", reviewedOn: "2026-05-30" },
  { id: "ah-3", propertyName: "Sunset Ridge Villas", action: "approved", reviewedBy: "Anjali Desai", reviewedOn: "2026-04-22" },
  { id: "ah-4", propertyName: "Budget Stay Andheri", action: "rejected", reviewedBy: "Rahul Nanda", reviewedOn: "2026-04-10", reason: "Photographs did not match the physical inspection report." },
  { id: "ah-5", propertyName: "Green Valley Homestay", action: "changes-requested", reviewedBy: "Anjali Desai", reviewedOn: "2026-03-18", reason: "Missing fire safety NOC." },
];

export function getPlatformKpis() {
  const live = PROPERTIES.filter((p) => p.status === "live").length;
  const pending = ADMIN_PENDING_SUBMISSIONS.filter((s) => s.status === "pending").length;
  return {
    totalProperties: PROPERTIES.length,
    activeProperties: live,
    pendingApprovals: pending,
    totalOwners: PLATFORM_OWNERS.length,
  };
}
