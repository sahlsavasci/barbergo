"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { BookingCard } from "@/components/bookings/booking-card";
import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { Button } from "@/components/ui/button";
import { Booking } from "@/lib/types";
import { getBookings } from "@/services/bookings";
import { useAuthStore } from "@/store/auth-store";

export function BookingsClient() {
  const { hydrated, token } = useAuthStore();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadBookings() {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await getBookings(token);
        setBookings(response);
      } catch (requestError) {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load bookings right now.",
        );
      } finally {
        setLoading(false);
      }
    }

    if (hydrated) {
      void loadBookings();
    }
  }, [hydrated, token]);

  if (!hydrated || loading) {
    return (
      <div className="space-y-4">
        <div className="h-28 animate-pulse rounded-[28px] bg-white/60" />
        <div className="h-28 animate-pulse rounded-[28px] bg-white/60" />
      </div>
    );
  }

  if (!token) {
    return (
      <EmptyState
        actionHref="/login"
        actionLabel="Login to continue"
        description="Your bookings are tied to your account session. Login first to review pending and confirmed appointments."
        title="No active session"
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">My bookings</h1>
          <p className="mt-2 text-sm leading-6 text-muted">
            Track pending, confirmed, and completed appointments in one place.
          </p>
        </div>
        <Link href="/home">
          <Button variant="secondary">Book another slot</Button>
        </Link>
      </div>

      {error ? <ErrorState description={error} title="Failed to load bookings" /> : null}

      {bookings.length === 0 ? (
        <EmptyState
          actionHref="/home"
          actionLabel="Browse barbers"
          description="You have not created any bookings yet. Pick a barber and reserve a slot from the home page."
          title="No bookings yet"
        />
      ) : (
        <div className="grid gap-4">
          {bookings.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </div>
      )}
    </div>
  );
}
