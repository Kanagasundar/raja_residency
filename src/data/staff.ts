import type { StaffMember } from "@/types";
import { getOwnerProperties } from "./owner";

const properties = getOwnerProperties();

export const STAFF: StaffMember[] = [
  { id: "st-1", name: "Farhan Ali Khan", avatarSeed: 30, role: "Manager", property: properties[0]?.name ?? "", email: "farhan.khan@rajaresidency.in", phone: "+91 98450 11220", status: "active", joinedOn: "2023-01-10", permissions: ["Manage bookings", "Manage pricing", "View revenue"], shift: "Flexible" },
  { id: "st-2", name: "Sunita Rawat", avatarSeed: 31, role: "Front Desk", property: properties[0]?.name ?? "", email: "sunita.rawat@rajaresidency.in", phone: "+91 98450 22331", status: "active", joinedOn: "2023-04-22", permissions: ["Manage bookings", "Guest check-in/out"], shift: "Morning" },
  { id: "st-3", name: "Deepak Kumar", avatarSeed: 32, role: "Housekeeping", property: properties[0]?.name ?? "", email: "deepak.kumar@rajaresidency.in", phone: "+91 98450 33442", status: "active", joinedOn: "2022-11-05", permissions: ["Room status updates"], shift: "Morning" },
  { id: "st-4", name: "Meenal Joshi", avatarSeed: 33, role: "Accountant", property: "All properties", email: "meenal.joshi@rajaresidency.in", phone: "+91 98450 44553", status: "active", joinedOn: "2022-08-18", permissions: ["View revenue", "Manage invoices", "Manage payouts"], shift: "Flexible" },
  { id: "st-5", name: "Ravi Teja", avatarSeed: 34, role: "Front Desk", property: properties[1]?.name ?? "", email: "ravi.teja@rajaresidency.in", phone: "+91 98450 55664", status: "active", joinedOn: "2023-07-01", permissions: ["Manage bookings", "Guest check-in/out"], shift: "Evening" },
  { id: "st-6", name: "Ananya Krishnan", avatarSeed: 35, role: "Housekeeping", property: properties[1]?.name ?? "", email: "ananya.krishnan@rajaresidency.in", phone: "+91 98450 66775", status: "invited", joinedOn: "2026-07-28", permissions: ["Room status updates"], shift: "Morning" },
  { id: "st-7", name: "Imran Sheikh", avatarSeed: 36, role: "Maintenance", property: "All properties", email: "imran.sheikh@rajaresidency.in", phone: "+91 98450 77886", status: "active", joinedOn: "2022-05-30", permissions: ["Maintenance requests"], shift: "Flexible" },
  { id: "st-8", name: "Lakshmi Narayanan", avatarSeed: 37, role: "Manager", property: properties[2]?.name ?? "", email: "lakshmi.n@rajaresidency.in", phone: "+91 98450 88997", status: "active", joinedOn: "2023-02-14", permissions: ["Manage bookings", "Manage pricing", "View revenue"], shift: "Flexible" },
  { id: "st-9", name: "Devendra Patil", avatarSeed: 38, role: "Chef", property: properties[0]?.name ?? "", email: "devendra.patil@rajaresidency.in", phone: "+91 98450 99008", status: "suspended", joinedOn: "2022-09-09", permissions: ["Kitchen operations"], shift: "Morning" },
  { id: "st-10", name: "Preeti Malhotra", avatarSeed: 39, role: "Front Desk", property: properties[2]?.name ?? "", email: "preeti.malhotra@rajaresidency.in", phone: "+91 98450 10119", status: "active", joinedOn: "2024-01-20", permissions: ["Manage bookings", "Guest check-in/out"], shift: "Night" },
];

export const ROLE_PERMISSIONS: Record<string, string[]> = {
  Manager: ["Manage bookings", "Manage pricing", "Manage rooms", "View revenue", "Manage staff"],
  "Front Desk": ["Manage bookings", "Guest check-in/out", "View availability"],
  Housekeeping: ["Room status updates", "View housekeeping schedule"],
  Maintenance: ["Maintenance requests", "Room status updates"],
  Accountant: ["View revenue", "Manage invoices", "Manage payouts", "View reports"],
  Chef: ["Kitchen operations", "Inventory management"],
};
