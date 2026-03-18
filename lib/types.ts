export type ApiUser = {
  email: string;
  id: string;
  name: string;
};

export type AuthSession = {
  token: string;
  user: ApiUser;
};

export type BarberService = {
  description?: string;
  durationMinutes?: number;
  id: string;
  name: string;
  price: number;
};

export type BarberSummary = {
  bio?: string;
  id: string;
  location: string;
  name: string;
  nextAvailable?: string;
  priceRange: string;
  rating: number;
};

export type BarberDetail = BarberSummary & {
  services: BarberService[];
};

export type BookingStatus = "pending" | "confirmed" | "completed";

export type Booking = {
  barberId: string;
  barberName: string;
  id: string;
  scheduledAt: string;
  serviceName: string;
  status: BookingStatus;
  totalPrice: number;
};

export type CreateBookingPayload = {
  barberId: string;
  scheduledAt: string;
  serviceId: string;
};
