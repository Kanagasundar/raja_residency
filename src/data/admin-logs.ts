import type { AuditLogEntry } from "@/types";

export const AUDIT_LOGS: AuditLogEntry[] = [
  { id: "log-1", actor: "Anjali Desai", actorRole: "Admin", action: "Approved property submission", category: "property", target: "Coral Bay Beach Resort", time: "14 Jun 2026, 11:20 AM", ipAddress: "103.21.244.10" },
  { id: "log-2", actor: "Vikram Malhotra", actorRole: "Owner", action: "Updated seasonal pricing", category: "property", target: "The Regal Harbourfront", time: "3 Aug 2026, 9:05 AM", ipAddress: "49.36.88.21" },
  { id: "log-3", actor: "Rahul Nanda", actorRole: "Admin", action: "Processed refund", category: "refund", target: "Booking RR-F38VL9", time: "2 Aug 2026, 4:40 PM", ipAddress: "103.21.244.11" },
  { id: "log-4", actor: "Sunita Rawat", actorRole: "Employee", action: "Logged in", category: "login", time: "5 Aug 2026, 6:02 AM", ipAddress: "117.55.10.4" },
  { id: "log-5", actor: "System", actorRole: "System", action: "Suspended owner account (payment compliance flag)", category: "user", target: "Rajiv Sharma", time: "1 Aug 2026, 2:15 AM" },
  { id: "log-6", actor: "Anjali Desai", actorRole: "Admin", action: "Requested changes on submission", category: "property", target: "Emerald Bay Villas", time: "25 Jul 2026, 3:30 PM", ipAddress: "103.21.244.10" },
  { id: "log-7", actor: "Vikram Malhotra", actorRole: "Owner", action: "Logged in", category: "login", time: "5 Aug 2026, 8:00 AM", ipAddress: "49.36.88.21" },
  { id: "log-8", actor: "Rahul Nanda", actorRole: "Admin", action: "Updated commission rate", category: "settings", target: "Kapoor Resorts & Villas — 14%", time: "20 Jul 2026, 1:00 PM", ipAddress: "103.21.244.11" },
  { id: "log-9", actor: "Ananya Sharma", actorRole: "Owner", action: "Cancelled booking", category: "booking", target: "RR-9D2R7T", time: "19 Jul 2026, 5:45 PM", ipAddress: "223.19.44.2" },
  { id: "log-10", actor: "Anjali Desai", actorRole: "Admin", action: "Featured property on homepage", category: "property", target: "Lake Palace Heritage Residency", time: "18 Jul 2026, 10:10 AM", ipAddress: "103.21.244.10" },
  { id: "log-11", actor: "System", actorRole: "System", action: "Automated payout batch processed", category: "booking", target: "₹18,42,000 across 5 owners", time: "1 Aug 2026, 3:00 AM" },
  { id: "log-12", actor: "Rahul Nanda", actorRole: "Admin", action: "Rejected property submission", category: "property", target: "Budget Stay Andheri", time: "10 Apr 2026, 11:15 AM", ipAddress: "103.21.244.11" },
];
