import { BarberService } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

type ServiceCardProps = {
  service: BarberService;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="soft-card rounded-[24px] border border-white/70 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-bold">{service.name}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">
            {service.description ?? "Professional grooming service with a comfortable in-shop flow."}
          </p>
        </div>
        <span className="status-pill bg-[rgba(199,120,36,0.1)] text-accent">
          {service.durationMinutes} min
        </span>
      </div>
      <p className="mt-4 text-base font-semibold">{formatCurrency(service.price)}</p>
    </article>
  );
}
