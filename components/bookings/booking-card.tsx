import { Booking } from "@/lib/types";
import { cn, formatCurrency, formatDateTime } from "@/lib/utils";

type BookingCardProps = {
  booking: Booking;
};

const statusMap = {
  completed: "bg-[rgba(34,115,94,0.12)] text-success",
  confirmed: "bg-[rgba(199,120,36,0.14)] text-accent",
  pending: "bg-[rgba(183,121,31,0.14)] text-warning",
};

export function BookingCard({ booking }: BookingCardProps) {
  return (
    <article className="soft-card rounded-[28px] border border-white/70 p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-display text-lg font-bold">{booking.serviceName}</p>
          <p className="mt-1 text-sm text-muted">{booking.barberName}</p>
        </div>
        <span className={cn("status-pill capitalize", statusMap[booking.status])}>
          {booking.status}
        </span>
      </div>

      <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
        <div className="rounded-2xl border border-border/80 bg-white/50 p-4">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">Schedule</p>
          <p className="mt-1 font-semibold text-foreground">{formatDateTime(booking.scheduledAt)}</p>
        </div>
        <div className="rounded-2xl border border-border/80 bg-white/50 p-4">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">Total</p>
          <p className="mt-1 font-semibold text-foreground">{formatCurrency(booking.totalPrice)}</p>
        </div>
      </div>
    </article>
  );
}
