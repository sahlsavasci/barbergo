import Link from "next/link";
import { notFound } from "next/navigation";

import { ServiceCard } from "@/components/barbers/service-card";
import { BookingForm } from "@/components/bookings/booking-form";
import { EmptyState } from "@/components/feedback/empty-state";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { getBarberById } from "@/services/barbers";

type BarberDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function BarberDetailPage({ params }: BarberDetailPageProps) {
  const { id } = await params;
  const barber = await getBarberById(id);

  if (!barber) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <section className="hero-card rounded-[36px] border border-white/80 p-6 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Link href="/home" className="text-sm font-semibold text-accent hover:text-accent-strong">
              Back to home
            </Link>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {barber.name}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-muted">{barber.bio}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="status-pill bg-[rgba(34,115,94,0.12)] text-success">
                {barber.rating.toFixed(1)} rating
              </span>
              <span className="status-pill bg-white/60 text-foreground">{barber.location}</span>
              <span className="status-pill bg-white/60 text-foreground">{barber.priceRange}</span>
            </div>
          </div>

          <aside className="soft-card rounded-[28px] border border-white/70 p-5">
            <p className="text-sm font-semibold">Shop snapshot</p>
            <div className="mt-4 space-y-4 text-sm">
              <div className="rounded-2xl border border-border/80 bg-white/50 p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-muted">Starting price</p>
                <p className="mt-1 font-semibold text-foreground">
                  {barber.services[0] ? formatCurrency(barber.services[0].price) : barber.priceRange}
                </p>
              </div>
              <div className="rounded-2xl border border-border/80 bg-white/50 p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-muted">Next availability</p>
                <p className="mt-1 font-semibold text-foreground">
                  {barber.nextAvailable ?? "Choose from available slots below"}
                </p>
              </div>
            </div>
            <Link href="#book-now" className="mt-6 block">
              <Button fullWidth>Book Now</Button>
            </Link>
          </aside>
        </div>
      </section>

      <section className="space-y-5">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight">Services & prices</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Customers can review services before jumping into booking.
          </p>
        </div>

        {barber.services.length === 0 ? (
          <EmptyState
            description="This barber does not have service data yet. Once the backend sends available services, they will appear here."
            title="No services listed"
          />
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {barber.services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </section>

      <BookingForm barber={barber} />
    </div>
  );
}
