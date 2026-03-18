"use client";

import Link from "next/link";
import { useState } from "react";

import { ErrorState } from "@/components/feedback/error-state";
import { Button } from "@/components/ui/button";
import { BarberDetail } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { createBooking } from "@/services/bookings";
import { useAuthStore } from "@/store/auth-store";

type BookingFormProps = {
  barber: BarberDetail;
};

function buildTimeSlots() {
  const slots: string[] = [];
  const base = new Date();
  base.setMinutes(0, 0, 0);

  for (let dayOffset = 0; dayOffset < 4; dayOffset += 1) {
    for (let hour = 10; hour <= 19; hour += 2) {
      const slot = new Date(base);
      slot.setDate(base.getDate() + dayOffset);
      slot.setHours(hour);
      slots.push(slot.toISOString());
    }
  }

  return slots;
}

const timeSlots = buildTimeSlots();

export function BookingForm({ barber }: BookingFormProps) {
  const { token } = useAuthStore();
  const [selectedServiceId, setSelectedServiceId] = useState(barber.services[0]?.id ?? "");
  const [selectedTime, setSelectedTime] = useState(timeSlots[0] ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const selectedService = barber.services.find((service) => service.id === selectedServiceId);

  async function handleBooking() {
    if (!token) {
      setError("Please login first to create a booking.");
      return;
    }

    if (!selectedServiceId || !selectedTime) {
      setError("Please select a service and a time slot.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const booking = await createBooking(
        {
          barberId: barber.id,
          scheduledAt: selectedTime,
          serviceId: selectedServiceId,
        },
        token,
      );

      setSuccess(
        booking
          ? `Booking confirmed for ${booking.serviceName}.`
          : "Booking request submitted successfully.",
      );
    } catch (bookingError) {
      setError(
        bookingError instanceof Error
          ? bookingError.message
          : "Unable to create booking right now.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="book-now"
      className="hero-card rounded-[32px] border border-white/80 p-6 sm:p-8"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Booking flow
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
            Reserve your seat in three quick steps.
          </h2>
        </div>
        {selectedService ? (
          <p className="text-sm font-semibold text-muted">
            Estimated total: <span className="text-foreground">{formatCurrency(selectedService.price)}</span>
          </p>
        ) : null}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold">1. Select service</p>
            <div className="mt-3 grid gap-3">
              {barber.services.map((service) => (
                <button
                  key={service.id}
                  className={`rounded-[24px] border p-4 text-left ${
                    selectedServiceId === service.id
                      ? "border-accent bg-[rgba(199,120,36,0.08)]"
                      : "border-border bg-surface-strong"
                  }`}
                  onClick={() => setSelectedServiceId(service.id)}
                  type="button"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold">{service.name}</p>
                      <p className="mt-1 text-sm text-muted">
                        {service.durationMinutes} min appointment
                      </p>
                    </div>
                    <p className="font-semibold">{formatCurrency(service.price)}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold">2. Select time</p>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  className={`rounded-2xl border px-4 py-3 text-sm ${
                    selectedTime === slot
                      ? "border-accent bg-[rgba(199,120,36,0.08)] text-foreground"
                      : "border-border bg-surface-strong text-muted"
                  }`}
                  onClick={() => setSelectedTime(slot)}
                  type="button"
                >
                  {new Intl.DateTimeFormat("id-ID", {
                    day: "2-digit",
                    hour: "2-digit",
                    month: "short",
                    minute: "2-digit",
                  }).format(new Date(slot))}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="soft-card rounded-[28px] border border-white/70 p-5">
          <p className="text-sm font-semibold">3. Confirm booking</p>
          <div className="mt-4 space-y-4 text-sm">
            <div className="rounded-2xl border border-border/80 bg-white/50 p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-muted">Barber</p>
              <p className="mt-1 font-semibold text-foreground">{barber.name}</p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-white/50 p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-muted">Service</p>
              <p className="mt-1 font-semibold text-foreground">
                {selectedService?.name ?? "Select a service"}
              </p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-white/50 p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-muted">Time</p>
              <p className="mt-1 font-semibold text-foreground">
                {selectedTime
                  ? new Intl.DateTimeFormat("id-ID", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    }).format(new Date(selectedTime))
                  : "Select a time"}
              </p>
            </div>
          </div>

          {!token ? (
            <p className="mt-5 text-sm text-muted">
              Please{" "}
              <Link href="/login" className="font-semibold text-accent hover:text-accent-strong">
                login
              </Link>{" "}
              before confirming your booking.
            </p>
          ) : null}

          {error ? (
            <div className="mt-5">
              <ErrorState description={error} title="Booking failed" />
            </div>
          ) : null}
          {success ? (
            <div className="mt-5 rounded-[24px] border border-[rgba(34,115,94,0.18)] bg-[rgba(34,115,94,0.08)] p-4 text-sm text-success">
              {success}
            </div>
          ) : null}

          <Button className="mt-6" disabled={loading} fullWidth onClick={handleBooking}>
            {loading ? "Confirming..." : "Confirm Booking"}
          </Button>
        </div>
      </div>
    </section>
  );
}
