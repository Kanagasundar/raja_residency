export type PropertyType =
  | "hotel"
  | "resort"
  | "villa"
  | "homestay"
  | "hostel"
  | "apartment"
  | "guest-house"
  | "farm-stay"
  | "heritage";

export type AmenityKey =
  | "wifi"
  | "pool"
  | "parking"
  | "breakfast"
  | "gym"
  | "spa"
  | "ac"
  | "pet-friendly"
  | "bar"
  | "restaurant"
  | "beach-access"
  | "mountain-view"
  | "kitchen"
  | "workspace"
  | "airport-shuttle"
  | "bonfire"
  | "accessible"
  | "ev-charging"
  | "laundry"
  | "room-service";

export interface Amenity {
  key: AmenityKey;
  label: string;
}

export interface City {
  id: string;
  name: string;
  state: string;
  tagline: string;
  image: string;
  propertyCount: number;
  trending?: boolean;
}

export interface Review {
  id: string;
  author: string;
  authorInitials: string;
  date: string;
  rating: number;
  title: string;
  body: string;
  tripType: "Couple" | "Family" | "Solo" | "Business" | "Friends";
  helpful: number;
  ownerReply?: string;
}

export interface RoomType {
  id: string;
  propertyId: string;
  name: string;
  description: string;
  size: number;
  maxGuests: number;
  bedType: string;
  images: string[];
  amenities: AmenityKey[];
  basePrice: number;
  discountedPrice?: number;
  refundable: boolean;
  breakfastIncluded: boolean;
  inventory: number;
  view?: string;
}

export interface Property {
  id: string;
  slug: string;
  name: string;
  type: PropertyType;
  city: string;
  state: string;
  area: string;
  address: string;
  coordinates: { lat: number; lng: number };
  description: string;
  shortDescription: string;
  images: string[];
  rating: number;
  reviewCount: number;
  ratingBreakdown: {
    cleanliness: number;
    comfort: number;
    location: number;
    facilities: number;
    staff: number;
    value: number;
  };
  starRating: number;
  amenities: AmenityKey[];
  basePrice: number;
  discountedPrice?: number;
  discountPercent?: number;
  currency: "INR";
  freeCancellation: boolean;
  instantConfirmation: boolean;
  breakfastIncluded: boolean;
  featured?: boolean;
  trending?: boolean;
  newlyAdded?: boolean;
  ownerResponseRate?: number;
  distanceFromCenter: number;
  rooms: RoomType[];
  reviews: Review[];
  policies: {
    checkIn: string;
    checkOut: string;
    cancellation: string;
    children: string;
    pets: string;
    extraBed: string;
    idProof: string;
  };
  nearbyAttractions: { name: string; distance: string; type: string }[];
  faqs: { question: string; answer: string }[];
  status: "live" | "under-review" | "unavailable";
  ownerId: string;
}

export interface Offer {
  id: string;
  code: string;
  title: string;
  description: string;
  discountPercent: number;
  maxDiscount: number;
  minBooking: number;
  validTill: string;
  image: string;
  bankPartner?: string;
}

export interface Booking {
  id: string;
  confirmationCode: string;
  propertyId: string;
  propertyName: string;
  propertyImage: string;
  city: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: { adults: number; children: number };
  rooms: number;
  nights: number;
  guestName: string;
  status: "upcoming" | "completed" | "cancelled" | "ongoing";
  totalPaid: number;
  paymentMethod: string;
  bookedOn: string;
  freeCancellation: boolean;
  cancellationDeadline?: string;
}

// ---- Owner Portal ----

export type OwnerBookingStatus =
  | "pending"
  | "confirmed"
  | "checked-in"
  | "checked-out"
  | "completed"
  | "cancelled"
  | "refund-requested";

export interface OwnerBooking {
  id: string;
  confirmationCode: string;
  propertyId: string;
  propertyName: string;
  propertyImage: string;
  roomName: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  guestAvatarSeed: number;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  amount: number;
  commission: number;
  payout: number;
  paymentStatus: "paid" | "pending" | "refunded" | "partially-refunded";
  status: OwnerBookingStatus;
  source: "direct" | "website" | "walk-in" | "phone";
  bookedOn: string;
  specialRequests?: string;
}

export interface StaffMember {
  id: string;
  name: string;
  avatarSeed: number;
  role: "Manager" | "Front Desk" | "Housekeeping" | "Maintenance" | "Accountant" | "Chef";
  property: string;
  email: string;
  phone: string;
  status: "active" | "invited" | "suspended";
  joinedOn: string;
  permissions: string[];
  shift: "Morning" | "Evening" | "Night" | "Flexible";
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: "Booking issue" | "Payment" | "Technical" | "Guest complaint" | "Account" | "Other";
  status: "open" | "in-progress" | "resolved" | "closed";
  priority: "low" | "medium" | "high" | "urgent";
  property?: string;
  createdOn: string;
  updatedOn: string;
  messages: { author: string; isOwner: boolean; body: string; time: string }[];
}

export interface Coupon {
  id: string;
  code: string;
  discountPercent: number;
  maxDiscount: number;
  minBooking: number;
  appliesTo: string;
  validFrom: string;
  validTill: string;
  usageLimit: number;
  usedCount: number;
  status: "active" | "scheduled" | "expired";
}

export interface ActivityItem {
  id: string;
  type: "booking" | "review" | "cancellation" | "payout" | "message" | "refund";
  title: string;
  description: string;
  time: string;
  propertyName?: string;
}

// ---- Employee Portal ----

export type RoomLiveStatus =
  | "vacant"
  | "occupied"
  | "reserved"
  | "cleaning"
  | "inspection"
  | "maintenance"
  | "blocked"
  | "out-of-service";

export interface RoomInstance {
  id: string;
  number: string;
  floor: number;
  roomTypeId: string;
  roomTypeName: string;
  status: RoomLiveStatus;
  guestName?: string;
  checkOutToday?: boolean;
  housekeepingNote?: string;
}

export type RequestType =
  | "Extra towels"
  | "Extra bed"
  | "Room service"
  | "Taxi booking"
  | "Wake-up call"
  | "Maintenance"
  | "VIP request"
  | "Special request";

export interface GuestRequest {
  id: string;
  type: RequestType;
  roomNumber: string;
  guestName: string;
  details: string;
  priority: "low" | "medium" | "high";
  status: "pending" | "in-progress" | "completed";
  requestedAt: string;
  assignedTo?: string;
}

export interface HousekeepingTask {
  id: string;
  roomNumber: string;
  type: "Standard cleaning" | "Deep cleaning" | "Inspection" | "Turnover";
  assignedTo: string;
  status: "pending" | "in-progress" | "completed" | "verified";
  priority: "low" | "medium" | "high";
  startedAt?: string;
  completedAt?: string;
  notes?: string;
}

export interface MaintenanceTask {
  id: string;
  location: string;
  category: "Electrical" | "Plumbing" | "AC/HVAC" | "Furniture" | "IT/Wifi" | "Other";
  issue: string;
  assignedTo: string;
  status: "open" | "in-progress" | "completed";
  priority: "low" | "medium" | "high" | "urgent";
  reportedAt: string;
  reportedBy: string;
  completedAt?: string;
}

export interface LostFoundItem {
  id: string;
  item: string;
  category: string;
  foundLocation: string;
  foundDate: string;
  foundBy: string;
  guestName?: string;
  status: "unclaimed" | "matched" | "returned";
  storageLocation: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: "Linen" | "Toiletries" | "Minibar" | "Cleaning supplies" | "Stationery";
  currentStock: number;
  minThreshold: number;
  unit: string;
  status: "ok" | "low" | "critical";
}

export interface EmployeeNotification {
  id: string;
  type: "arrival" | "vip" | "cleaning" | "maintenance" | "complaint" | "emergency";
  title: string;
  body: string;
  time: string;
  read: boolean;
}

// ---- Super Admin Portal ----

export interface PlatformOwner {
  id: string;
  name: string;
  businessName: string;
  email: string;
  phone: string;
  avatarInitials: string;
  city: string;
  joinedOn: string;
  status: "active" | "suspended" | "onboarding";
  verified: boolean;
  propertyCount: number;
  totalRevenue: number;
  commissionRate: number;
  payoutAccount: string;
}

export interface PendingSubmission {
  id: string;
  propertyName: string;
  type: PropertyType;
  city: string;
  ownerName: string;
  ownerEmail: string;
  submittedOn: string;
  status: "pending" | "approved" | "rejected" | "changes-requested";
  documentsSubmitted: string[];
  notes?: string;
}

export interface ApprovalHistoryEntry {
  id: string;
  propertyName: string;
  action: "approved" | "rejected" | "changes-requested";
  reviewedBy: string;
  reviewedOn: string;
  reason?: string;
}

export interface Transaction {
  id: string;
  type: "booking-payment" | "refund" | "payout" | "commission";
  reference: string;
  party: string;
  property?: string;
  amount: number;
  method: string;
  status: "completed" | "pending" | "failed";
  date: string;
}

export interface PayoutRecord {
  id: string;
  ownerName: string;
  period: string;
  grossRevenue: number;
  commission: number;
  netPayout: number;
  status: "paid" | "processing" | "on-hold";
  paidOn?: string;
  bankAccount: string;
}

export interface CmsContentItem {
  id: string;
  title: string;
  type: "Blog post" | "Travel guide" | "Banner" | "Hero slide" | "Page";
  status: "published" | "draft" | "scheduled";
  author: string;
  updatedOn: string;
}

export interface SeoPageMeta {
  id: string;
  page: string;
  path: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  ogImageSet: boolean;
  indexable: boolean;
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  actorRole: "Admin" | "Owner" | "Employee" | "System";
  action: string;
  category: "login" | "property" | "booking" | "refund" | "user" | "settings";
  target?: string;
  time: string;
  ipAddress?: string;
}

export interface PlatformUser {
  id: string;
  name: string;
  email: string;
  role: "Guest" | "Owner" | "Employee" | "Support Agent" | "Administrator";
  status: "active" | "suspended" | "invited";
  joinedOn: string;
  lastActive: string;
}
