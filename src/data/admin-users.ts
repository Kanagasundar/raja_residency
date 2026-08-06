import type { PlatformUser } from "@/types";
import { PLATFORM_OWNERS } from "./admin";
import { STAFF } from "./staff";

const GUESTS: PlatformUser[] = [
  { id: "usr-g1", name: "Ananya Sharma", email: "ananya.sharma@gmail.com", role: "Guest", status: "active", joinedOn: "2023-03-12", lastActive: "5 Aug 2026" },
  { id: "usr-g2", name: "Rohan Mehta", email: "rohan.mehta@gmail.com", role: "Guest", status: "active", joinedOn: "2022-11-08", lastActive: "5 Aug 2026" },
  { id: "usr-g3", name: "Priya Nair", email: "priya.nair@gmail.com", role: "Guest", status: "active", joinedOn: "2023-06-21", lastActive: "4 Aug 2026" },
  { id: "usr-g4", name: "Kavya Iyer", email: "kavya.iyer@gmail.com", role: "Guest", status: "active", joinedOn: "2021-09-15", lastActive: "3 Aug 2026" },
  { id: "usr-g5", name: "Karan Malhotra", email: "karan.malhotra@gmail.com", role: "Guest", status: "suspended", joinedOn: "2024-01-30", lastActive: "20 Jul 2026" },
];

const SUPPORT_AGENTS: PlatformUser[] = [
  { id: "usr-s1", name: "Meher Chopra", email: "meher.chopra@rajaresidency.in", role: "Support Agent", status: "active", joinedOn: "2023-02-01", lastActive: "5 Aug 2026" },
  { id: "usr-s2", name: "Aakash Verma", email: "aakash.verma@rajaresidency.in", role: "Support Agent", status: "active", joinedOn: "2023-05-18", lastActive: "5 Aug 2026" },
];

const ADMINS: PlatformUser[] = [
  { id: "usr-a1", name: "Anjali Desai", email: "anjali.desai@rajaresidency.in", role: "Administrator", status: "active", joinedOn: "2021-06-01", lastActive: "5 Aug 2026" },
  { id: "usr-a2", name: "Rahul Nanda", email: "rahul.nanda@rajaresidency.in", role: "Administrator", status: "active", joinedOn: "2021-08-14", lastActive: "5 Aug 2026" },
];

export const PLATFORM_USERS: PlatformUser[] = [
  ...GUESTS,
  ...PLATFORM_OWNERS.map((o) => ({
    id: `usr-${o.id}`,
    name: o.name,
    email: o.email,
    role: "Owner" as const,
    status: o.status === "suspended" ? ("suspended" as const) : o.status === "onboarding" ? ("invited" as const) : ("active" as const),
    joinedOn: o.joinedOn,
    lastActive: "5 Aug 2026",
  })),
  ...STAFF.map((s) => ({
    id: `usr-${s.id}`,
    name: s.name,
    email: s.email,
    role: "Employee" as const,
    status: s.status === "suspended" ? ("suspended" as const) : s.status === "invited" ? ("invited" as const) : ("active" as const),
    joinedOn: s.joinedOn,
    lastActive: "5 Aug 2026",
  })),
  ...SUPPORT_AGENTS,
  ...ADMINS,
];

export const CURRENT_ADMIN = ADMINS[0];
