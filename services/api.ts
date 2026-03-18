import axios from "axios";

type MaybeObject = Record<string, unknown> | null | undefined;

export function createApiClient(token?: string) {
  return axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      "Content-Type": "application/json",
    },
    timeout: 10000,
  });
}

export function unwrapList<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) {
    return payload as T[];
  }

  if (!payload || typeof payload !== "object") {
    return [];
  }

  const objectPayload = payload as MaybeObject;

  for (const key of ["data", "items", "barbers", "bookings"]) {
    const value = objectPayload?.[key];
    if (Array.isArray(value)) {
      return value as T[];
    }
  }

  if (objectPayload?.data && typeof objectPayload.data === "object") {
    return unwrapList<T>(objectPayload.data);
  }

  return [];
}

export function unwrapItem<T>(payload: unknown): T | null {
  if (!payload) {
    return null;
  }

  if (typeof payload !== "object") {
    return payload as T;
  }

  const objectPayload = payload as MaybeObject;

  for (const key of ["data", "item", "barber", "booking", "user"]) {
    const value = objectPayload?.[key];
    if (value) {
      return unwrapItem<T>(value);
    }
  }

  return payload as T;
}
