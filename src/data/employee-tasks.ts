import type {
  GuestRequest,
  HousekeepingTask,
  MaintenanceTask,
  LostFoundItem,
  InventoryItem,
  EmployeeNotification,
} from "@/types";

export const GUEST_REQUESTS: GuestRequest[] = [
  { id: "gr-1", type: "Extra towels", roomNumber: "204", guestName: "Priya Nair", details: "2 extra bath towels requested", priority: "low", status: "pending", requestedAt: "10 min ago" },
  { id: "gr-2", type: "VIP request", roomNumber: "401", guestName: "Kavya Iyer", details: "Anniversary — requesting room decoration and cake by 6 PM", priority: "high", status: "in-progress", requestedAt: "25 min ago", assignedTo: "Farhan Ali Khan" },
  { id: "gr-3", type: "Wake-up call", roomNumber: "112", guestName: "Aditya Kapoor", details: "Wake-up call at 5:30 AM for early flight", priority: "medium", status: "pending", requestedAt: "1 hour ago" },
  { id: "gr-4", type: "Maintenance", roomNumber: "308", guestName: "Ishita Bose", details: "TV remote not working", priority: "medium", status: "in-progress", requestedAt: "1.5 hours ago", assignedTo: "Imran Sheikh" },
  { id: "gr-5", type: "Taxi booking", roomNumber: "201", guestName: "Karan Malhotra", details: "Airport drop tomorrow 4 AM, need a cab arranged", priority: "medium", status: "pending", requestedAt: "2 hours ago" },
  { id: "gr-6", type: "Extra bed", roomNumber: "115", guestName: "Sanya Kapadia", details: "Extra bed for child, staying 3 nights", priority: "low", status: "completed", requestedAt: "3 hours ago", assignedTo: "Sunita Rawat" },
  { id: "gr-7", type: "Special request", roomNumber: "301", guestName: "Rohan Mehta", details: "Gluten-free breakfast options needed", priority: "low", status: "completed", requestedAt: "5 hours ago", assignedTo: "Sunita Rawat" },
  { id: "gr-8", type: "Room service", roomNumber: "203", guestName: "Neha Gupta", details: "Late-night snacks — club sandwich and coffee", priority: "medium", status: "pending", requestedAt: "12 min ago" },
];

export const HOUSEKEEPING_TASKS: HousekeepingTask[] = [
  { id: "hk-1", roomNumber: "202", type: "Turnover", assignedTo: "Deepak Kumar", status: "in-progress", priority: "high", startedAt: "9:10 AM" },
  { id: "hk-2", roomNumber: "305", type: "Standard cleaning", assignedTo: "Deepak Kumar", status: "pending", priority: "medium" },
  { id: "hk-3", roomNumber: "108", type: "Deep cleaning", assignedTo: "Ananya Krishnan", status: "pending", priority: "low" },
  { id: "hk-4", roomNumber: "402", type: "Inspection", assignedTo: "Farhan Ali Khan", status: "completed", priority: "medium", startedAt: "8:00 AM", completedAt: "8:20 AM", notes: "Room ready — passed inspection" },
  { id: "hk-5", roomNumber: "116", type: "Standard cleaning", assignedTo: "Deepak Kumar", status: "completed", priority: "medium", startedAt: "7:30 AM", completedAt: "8:05 AM" },
  { id: "hk-6", roomNumber: "310", type: "Turnover", assignedTo: "Ananya Krishnan", status: "verified", priority: "high", startedAt: "7:00 AM", completedAt: "7:45 AM", notes: "Verified by manager" },
  { id: "hk-7", roomNumber: "205", type: "Standard cleaning", assignedTo: "Deepak Kumar", status: "pending", priority: "low" },
];

export const MAINTENANCE_TASKS: MaintenanceTask[] = [
  { id: "mt-1", location: "Room 308", category: "Electrical", issue: "TV remote not working — batteries checked, needs replacement unit", assignedTo: "Imran Sheikh", status: "in-progress", priority: "medium", reportedAt: "1.5 hours ago", reportedBy: "Sunita Rawat" },
  { id: "mt-2", location: "Room 4th floor corridor", category: "AC/HVAC", issue: "Corridor AC making unusual noise", assignedTo: "Imran Sheikh", status: "open", priority: "low", reportedAt: "Yesterday", reportedBy: "Housekeeping" },
  { id: "mt-3", location: "Room 210", category: "Plumbing", issue: "Bathroom tap leaking", assignedTo: "Imran Sheikh", status: "open", priority: "high", reportedAt: "3 hours ago", reportedBy: "Front Desk" },
  { id: "mt-4", location: "Lobby", category: "IT/Wifi", issue: "Guest wifi intermittently dropping in lobby area", assignedTo: "Imran Sheikh", status: "completed", priority: "urgent", reportedAt: "2 days ago", reportedBy: "Farhan Ali Khan", completedAt: "1 day ago" },
  { id: "mt-5", location: "Room 115", category: "Furniture", issue: "Wardrobe door hinge loose", assignedTo: "Imran Sheikh", status: "completed", priority: "low", reportedAt: "3 days ago", reportedBy: "Housekeeping", completedAt: "2 days ago" },
];

export const LOST_FOUND_ITEMS: LostFoundItem[] = [
  { id: "lf-1", item: "Black leather wallet", category: "Personal item", foundLocation: "Room 204", foundDate: "5 Aug 2026", foundBy: "Deepak Kumar", guestName: "Priya Nair", status: "matched", storageLocation: "Front desk safe" },
  { id: "lf-2", item: "Prescription sunglasses", category: "Accessories", foundLocation: "Pool deck", foundDate: "4 Aug 2026", foundBy: "Pool attendant", status: "unclaimed", storageLocation: "Lost & found locker" },
  { id: "lf-3", item: "iPhone charger cable", category: "Electronics", foundLocation: "Room 116", foundDate: "3 Aug 2026", foundBy: "Deepak Kumar", status: "unclaimed", storageLocation: "Lost & found locker" },
  { id: "lf-4", item: "Child's storybook", category: "Personal item", foundLocation: "Restaurant", foundDate: "1 Aug 2026", foundBy: "Restaurant staff", guestName: "Sanya Kapadia", status: "returned", storageLocation: "Returned to guest" },
  { id: "lf-5", item: "Umbrella (navy blue)", category: "Personal item", foundLocation: "Lobby", foundDate: "31 Jul 2026", foundBy: "Farhan Ali Khan", status: "unclaimed", storageLocation: "Lost & found locker" },
];

export const INVENTORY_ITEMS: InventoryItem[] = [
  { id: "inv-1", name: "Bath towels (large)", category: "Linen", currentStock: 84, minThreshold: 60, unit: "pcs", status: "ok" },
  { id: "inv-2", name: "Bedsheets (king)", category: "Linen", currentStock: 22, minThreshold: 40, unit: "pcs", status: "low" },
  { id: "inv-3", name: "Pillow covers", category: "Linen", currentStock: 130, minThreshold: 80, unit: "pcs", status: "ok" },
  { id: "inv-4", name: "Shampoo bottles (30ml)", category: "Toiletries", currentStock: 45, minThreshold: 100, unit: "pcs", status: "critical" },
  { id: "inv-5", name: "Soap bars", category: "Toiletries", currentStock: 210, minThreshold: 120, unit: "pcs", status: "ok" },
  { id: "inv-6", name: "Mineral water bottles", category: "Minibar", currentStock: 96, minThreshold: 80, unit: "pcs", status: "ok" },
  { id: "inv-7", name: "Coffee sachets", category: "Minibar", currentStock: 38, minThreshold: 50, unit: "pcs", status: "low" },
  { id: "inv-8", name: "All-purpose cleaner", category: "Cleaning supplies", currentStock: 18, minThreshold: 15, unit: "bottles", status: "ok" },
  { id: "inv-9", name: "Guest stationery sets", category: "Stationery", currentStock: 12, minThreshold: 30, unit: "sets", status: "critical" },
];

export const EMPLOYEE_NOTIFICATIONS: EmployeeNotification[] = [
  { id: "en-1", type: "vip", title: "VIP guest arriving today", body: "Kavya Iyer (Room 401) — anniversary stay, room decoration requested by 6 PM", time: "12 min ago", read: false },
  { id: "en-2", type: "arrival", title: "Early check-in request", body: "Rohan Mehta requested check-in 2 hours before standard time", time: "40 min ago", read: false },
  { id: "en-3", type: "maintenance", title: "Maintenance task completed", body: "Wifi issue in lobby resolved by Imran Sheikh", time: "1 hour ago", read: false },
  { id: "en-4", type: "cleaning", title: "Room 402 ready", body: "Housekeeping inspection passed — room 402 is guest-ready", time: "2 hours ago", read: true },
  { id: "en-5", type: "complaint", title: "Guest complaint logged", body: "Noise complaint from Room 305 regarding corridor AC unit", time: "3 hours ago", read: true },
  { id: "en-6", type: "emergency", title: "Fire drill scheduled", body: "Mandatory fire safety drill tomorrow 11 AM — all staff to attend", time: "5 hours ago", read: true },
];
