import type { RoomInstance, RoomLiveStatus } from "@/types";
import { getOwnerProperties } from "./owner";
import { STAFF } from "./staff";
import { OWNER_BOOKINGS } from "./owner-bookings";

// The employee persona is scoped to a single property, consistent with staff.ts.
export const EMPLOYEE_PROPERTY = getOwnerProperties()[0];

export const CURRENT_EMPLOYEE = {
  ...STAFF[1], // Sunita Rawat — Front Desk, The Regal Harbourfront
  initials: "SR",
};

function hashCode(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

const STATUS_WEIGHTS: [RoomLiveStatus, number][] = [
  ["occupied", 40],
  ["vacant", 28],
  ["reserved", 10],
  ["cleaning", 10],
  ["inspection", 4],
  ["maintenance", 4],
  ["blocked", 2],
  ["out-of-service", 2],
];

function pickStatus(seed: number): RoomLiveStatus {
  const total = STATUS_WEIGHTS.reduce((s, [, w]) => s + w, 0);
  let r = seed % total;
  for (const [status, weight] of STATUS_WEIGHTS) {
    if (r < weight) return status;
    r -= weight;
  }
  return "vacant";
}

const GUEST_NAMES = [
  "Rohan Mehta", "Priya Nair", "Vikram Singh", "Kavya Iyer", "Arjun Reddy",
  "Neha Gupta", "Aditya Kapoor", "Ishita Bose", "Karan Malhotra", "Sanya Kapadia",
];

function buildRooms(): RoomInstance[] {
  const property = EMPLOYEE_PROPERTY;
  if (!property) return [];
  const rooms: RoomInstance[] = [];
  const floors = [1, 2, 3, 4];
  let counter = 0;

  floors.forEach((floor) => {
    for (let i = 1; i <= 8; i++) {
      const number = `${floor}${String(i).padStart(2, "0")}`;
      const roomType = property.rooms[counter % property.rooms.length];
      const seed = hashCode(number + property.id);
      const status = pickStatus(seed);
      const guestName = status === "occupied" || status === "reserved" ? GUEST_NAMES[seed % GUEST_NAMES.length] : undefined;

      rooms.push({
        id: `room-${number}`,
        number,
        floor,
        roomTypeId: roomType.id,
        roomTypeName: roomType.name,
        status,
        guestName,
        checkOutToday: status === "occupied" && seed % 5 === 0,
        housekeepingNote: status === "maintenance" ? "AC unit not cooling — engineering notified" : undefined,
      });
      counter++;
    }
  });

  return rooms;
}

export const ROOMS: RoomInstance[] = buildRooms();

export function getRoomStatusCounts() {
  const counts: Record<RoomLiveStatus, number> = {
    vacant: 0, occupied: 0, reserved: 0, cleaning: 0,
    inspection: 0, maintenance: 0, blocked: 0, "out-of-service": 0,
  };
  ROOMS.forEach((r) => counts[r.status]++);
  return counts;
}

export function getPropertyBookings() {
  return OWNER_BOOKINGS.filter((b) => b.propertyId === EMPLOYEE_PROPERTY?.id);
}
