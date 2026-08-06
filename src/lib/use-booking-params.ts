import { useSearchParams } from "react-router-dom";
import { getPropertyBySlug } from "@/data/properties";
import { differenceInCalendarDays } from "date-fns";

export function useBookingParams() {
  const [params] = useSearchParams();
  const propertySlug = params.get("property");
  const roomId = params.get("room");
  const checkInStr = params.get("in");
  const checkOutStr = params.get("out");
  const guests = Number(params.get("guests") ?? 2);

  const property = propertySlug ? getPropertyBySlug(propertySlug) : undefined;
  const room = property?.rooms.find((r) => r.id === roomId) ?? property?.rooms[0];
  const checkIn = checkInStr ? new Date(checkInStr) : null;
  const checkOut = checkOutStr ? new Date(checkOutStr) : null;
  const nights = checkIn && checkOut ? Math.max(1, differenceInCalendarDays(checkOut, checkIn)) : null;

  const isValid = Boolean(property && room && checkIn && checkOut && nights && nights > 0);

  return { property, room, checkIn, checkOut, guests, nights, isValid, queryString: params.toString() };
}
