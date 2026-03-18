import Link from "next/link";

import { Button } from "@/components/ui/button";
import { BarberSummary } from "@/lib/types";
import { cn, getInitials } from "@/lib/utils";

type BarberCardProps = {
  barber: BarberSummary;
  priority?: boolean;
};

export function BarberCard({ barber, priority }: BarberCardProps) {
  return (
    <article
      className={cn(
        "soft-card flex h-full flex-col gap-5 rounded-[28px] border border-white/70 p-5",
        priority && "hero-card",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-foreground text-sm font-bold text-background">
            {getInitials(barber.name)}
          </div>
          <div>
            <h3 className="font-display text-xl font-bold">{barber.name}</h3>
            <p className="text-sm text-muted">{barber.location}</p>
          </div>
        </div>
        <span className="status-pill bg-[rgba(34,115,94,0.12)] text-success">
          {barber.rating.toFixed(1)} / 5
        </span>
      </div>

      <div className="grid gap-3 text-sm text-muted sm:grid-cols-2">
        <div className="rounded-2xl border border-border/80 bg-white/50 p-4">
          <p className="text-xs uppercase tracking-[0.16em]">Price</p>
          <p className="mt-1 text-base font-semibold text-foreground">{barber.priceRange}</p>
        </div>
        <div className="rounded-2xl border border-border/80 bg-white/50 p-4">
          <p className="text-xs uppercase tracking-[0.16em]">Next Slot</p>
          <p className="mt-1 text-base font-semibold text-foreground">
            {barber.nextAvailable ?? "Check detail"}
          </p>
        </div>
      </div>

      <p className="text-sm leading-6 text-muted">
        {barber.bio ??
          "Fast-moving chair, strong attention to detail, and a clean experience for busy days."}
      </p>

      <div className="mt-auto">
        <Link href={`/barbers/${barber.id}`}>
          <Button fullWidth>View Detail</Button>
        </Link>
      </div>
    </article>
  );
}
