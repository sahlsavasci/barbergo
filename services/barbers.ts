import { BarberDetail, BarberService, BarberSummary } from "@/lib/types";
import { createApiClient, unwrapItem, unwrapList } from "@/services/api";

type RawService = {
  description?: string;
  durationMinutes?: number;
  duration_minutes?: number;
  id?: number | string;
  name?: string;
  price?: number | string;
};

type RawBarber = {
  bio?: string;
  id?: number | string;
  location?: string;
  name?: string;
  nextAvailable?: string;
  next_available?: string;
  priceRange?: string;
  price_range?: string;
  rating?: number | string;
  services?: RawService[];
};

function normaliseService(service: RawService, index: number): BarberService {
  return {
    description: service.description,
    durationMinutes: Number(
      service.durationMinutes ?? service.duration_minutes ?? 30,
    ),
    id: String(service.id ?? `service-${index}`),
    name: service.name ?? "Haircut Service",
    price: Number(service.price ?? 0),
  };
}

function normaliseBarber(barber: RawBarber, index: number): BarberDetail {
  const services = Array.isArray(barber.services) ? barber.services : [];

  return {
    bio:
      barber.bio ??
      "Experienced local barber focused on clean cuts, tidy fades, and efficient appointments.",
    id: String(barber.id ?? `barber-${index}`),
    location: barber.location ?? "Location unavailable",
    name: barber.name ?? "BarberGo Partner",
    nextAvailable: barber.nextAvailable ?? barber.next_available,
    priceRange: barber.priceRange ?? barber.price_range ?? "Mulai dari Rp50.000",
    rating: Number(barber.rating ?? 4.8),
    services: services.map(normaliseService),
  };
}

export async function getBarbers(query?: string): Promise<BarberSummary[]> {
  const response = await createApiClient().get("/barbers", {
    params: query ? { query } : undefined,
  });

  return unwrapList<RawBarber>(response.data).map((barber, index) => {
    const normalisedBarber = normaliseBarber(barber, index);

    return {
      bio: normalisedBarber.bio,
      id: normalisedBarber.id,
      location: normalisedBarber.location,
      name: normalisedBarber.name,
      nextAvailable: normalisedBarber.nextAvailable,
      priceRange: normalisedBarber.priceRange,
      rating: normalisedBarber.rating,
    };
  });
}

export async function getBarberById(id: string): Promise<BarberDetail | null> {
  const response = await createApiClient().get(`/barbers/${id}`);

  const barber = unwrapItem<RawBarber>(response.data);
  return barber ? normaliseBarber(barber, 0) : null;
}
