import type { SupportTicket } from "@/types";

export const TICKETS: SupportTicket[] = [
  {
    id: "tkt-1",
    subject: "Payout delayed for July bookings",
    category: "Payment",
    status: "open",
    priority: "high",
    property: "The Regal Harbourfront",
    createdOn: "2026-08-02",
    updatedOn: "2026-08-04",
    messages: [
      { author: "Vikram Malhotra", isOwner: true, body: "Our July payout hasn't reflected yet, it's been 6 business days. Can someone check?", time: "2 Aug, 10:12 AM" },
      { author: "Raja Residency Support", isOwner: false, body: "Thanks for flagging this — we're looking into it with our payments team and will update you within 24 hours.", time: "2 Aug, 2:45 PM" },
      { author: "Vikram Malhotra", isOwner: true, body: "Any update? This is affecting our cash flow.", time: "4 Aug, 9:03 AM" },
    ],
  },
  {
    id: "tkt-2",
    subject: "Unable to update seasonal pricing for Misty Meadows",
    category: "Technical",
    status: "in-progress",
    priority: "medium",
    property: "Misty Meadows Homestay",
    createdOn: "2026-07-28",
    updatedOn: "2026-08-01",
    messages: [
      { author: "Vikram Malhotra", isOwner: true, body: "The seasonal pricing calendar throws an error when I try to save rates for December.", time: "28 Jul, 4:20 PM" },
      { author: "Raja Residency Support", isOwner: false, body: "We've reproduced the issue and our engineering team is working on a fix — expected by end of week.", time: "29 Jul, 11:00 AM" },
    ],
  },
  {
    id: "tkt-3",
    subject: "Guest requesting refund outside policy window",
    category: "Guest complaint",
    status: "resolved",
    priority: "medium",
    property: "Capital Grand Hotel",
    createdOn: "2026-07-15",
    updatedOn: "2026-07-18",
    messages: [
      { author: "Vikram Malhotra", isOwner: true, body: "A guest is asking for a full refund though they cancelled after the free-cancellation window. How should I proceed?", time: "15 Jul, 1:10 PM" },
      { author: "Raja Residency Support", isOwner: false, body: "You're within your rights to decline per policy, but a partial goodwill refund is also an option. Let us know how you'd like to proceed and we can process it on your behalf.", time: "16 Jul, 9:40 AM" },
      { author: "Vikram Malhotra", isOwner: true, body: "Let's do a 50% goodwill refund this time.", time: "16 Jul, 3:15 PM" },
      { author: "Raja Residency Support", isOwner: false, body: "Done — 50% refund processed. Marking this resolved.", time: "18 Jul, 10:00 AM" },
    ],
  },
  {
    id: "tkt-4",
    subject: "How do I add a new staff member with limited permissions?",
    category: "Account",
    status: "closed",
    priority: "low",
    createdOn: "2026-06-30",
    updatedOn: "2026-07-01",
    messages: [
      { author: "Vikram Malhotra", isOwner: true, body: "Want to add a front desk staffer who can only manage bookings, not pricing.", time: "30 Jun, 5:00 PM" },
      { author: "Raja Residency Support", isOwner: false, body: "You can do this from Staff Management → Invite Staff, then choose the 'Front Desk' role which has that exact permission set by default.", time: "1 Jul, 8:30 AM" },
    ],
  },
  {
    id: "tkt-5",
    subject: "Booking.com style rate parity question",
    category: "Other",
    status: "open",
    priority: "low",
    createdOn: "2026-08-03",
    updatedOn: "2026-08-03",
    messages: [
      { author: "Vikram Malhotra", isOwner: true, body: "Do I need to keep the same rates across all channels, or can Raja Residency rates differ from my direct website?", time: "3 Aug, 6:45 PM" },
    ],
  },
];
