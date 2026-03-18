import { BarberCard } from "@/components/barbers/barber-card";
import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BarberSummary } from "@/lib/types";
import { normaliseQueryValue } from "@/lib/utils";
import { getBarbers } from "@/services/barbers";

type HomePageProps = {
  searchParams: Promise<{
    query?: string | string[];
  }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const query = normaliseQueryValue(params.query);
  let errorMessage = "";
  let barbers: BarberSummary[] = [];

  try {
    barbers = await getBarbers(query);
  } catch (error) {
    errorMessage =
      error instanceof Error ? error.message : "Unable to fetch barber list from the API.";
  }

  return (
    <div className="space-y-8">
      <section className="hero-card rounded-[36px] border border-white/80 p-6 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Faster grooming days
            </p>
            <h1 className="mt-4 max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Find a barber, see availability, and book without the wait.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-muted">
              BarberGo keeps the booking journey simple. Search by barber name or area, compare
              essentials at a glance, and confirm a slot in seconds.
            </p>
          </div>

          <form action="/home" className="soft-card rounded-[28px] border border-white/70 p-5">
            <p className="text-sm font-semibold">Search barbers</p>
            <div className="mt-4 space-y-3">
              <Input
                defaultValue={query}
                label="Name or location"
                name="query"
                placeholder="Try 'Andi' or 'Makassar'"
              />
              <Button fullWidth type="submit">
                Search now
              </Button>
            </div>
          </form>
        </div>
      </section>

      {errorMessage ? (
        <ErrorState
          description={errorMessage}
          title="Failed to load /barbers"
        />
      ) : (
        <>
          <section className="grid gap-4 sm:grid-cols-3">
            <div className="soft-card rounded-[28px] border border-white/70 p-5">
              <p className="text-sm text-muted">Queue time</p>
              <p className="mt-2 font-display text-3xl font-bold">Almost none</p>
            </div>
            <div className="soft-card rounded-[28px] border border-white/70 p-5">
              <p className="text-sm text-muted">Booking flow</p>
              <p className="mt-2 font-display text-3xl font-bold">3 steps</p>
            </div>
            <div className="soft-card rounded-[28px] border border-white/70 p-5">
              <p className="text-sm text-muted">Search result</p>
              <p className="mt-2 font-display text-3xl font-bold">{barbers.length} barbers</p>
            </div>
          </section>

          <section className="space-y-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-bold tracking-tight">Available barbers</h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Simple cards with the key details customers need before they book.
                </p>
              </div>
            </div>

            {barbers.length === 0 ? (
              <EmptyState
                actionHref="/home"
                actionLabel="Reset search"
                description="No barbers matched your search. Try a different barber name or a broader location keyword."
                title="No results found"
              />
            ) : (
              <div className="grid gap-5 lg:grid-cols-2">
                {barbers.map((barber, index) => (
                  <BarberCard key={barber.id} barber={barber} priority={index === 0} />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
