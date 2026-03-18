import { Booking, CreateBookingPayload } from "@/lib/types";
import { createApiClient, unwrapItem, unwrapList } from "@/services/api";

type RawBooking = {
  barber?: {
    id?: string | number;
    name?: string;
  };
  barberId?: string | number;
  barberName?: string;
  id?: string | number;
  scheduledAt?: string;
  scheduled_at?: string;
  service?: {
    name?: string;
    price?: number | string;
  };
  serviceName?: string;
  status?: string;
  totalPrice?: number | string;
  total_price?: number | string;
};

function normaliseBooking(booking: RawBooking, index: number): Booking {
  return {
    barberId: String(booking.barberId ?? booking.barber?.id ?? ""),
    barberName: booking.barberName ?? booking.barber?.name ?? "BarberGo Partner",
    id: String(booking.id ?? `booking-${index}`),
    scheduledAt:
      booking.scheduledAt ??
      booking.scheduled_at ??
      new Date(Date.now() + index * 60 * 60 * 1000).toISOString(),
    serviceName: booking.serviceName ?? booking.service?.name ?? "Haircut",
    status:
      booking.status === "completed" || booking.status === "confirmed"
        ? booking.status
        : "pending",
    totalPrice: Number(
      booking.totalPrice ?? booking.total_price ?? booking.service?.price ?? 0,
    ),
  };
}

export async function getBookings(token: string) {
  const response = await createApiClient(token).get("/bookings");
  return unwrapList<RawBooking>(response.data).map(normaliseBooking);
}

export async function createBooking(payload: CreateBookingPayload, token: string) {
  const response = await createApiClient(token).post("/bookings", payload);
  const booking = unwrapItem<RawBooking>(response.data);
  return booking ? normaliseBooking(booking, 0) : null;
}
