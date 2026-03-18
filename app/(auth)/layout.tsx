export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="page-shell flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
      <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <section className="hidden rounded-[40px] bg-foreground p-10 text-background lg:block">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[rgba(255,255,255,0.66)]">
            BarberGo MVP
          </p>
          <h1 className="mt-6 max-w-lg font-display text-5xl font-bold leading-tight tracking-tight">
            Book a fresh cut before you leave the office.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-[rgba(255,255,255,0.72)]">
            BarberGo helps customers discover trusted barbers, compare prices, and reserve
            time slots instantly without standing in line.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[24px] border border-white/10 bg-white/6 p-4">
              <p className="text-3xl font-bold">60s</p>
              <p className="mt-2 text-sm text-[rgba(255,255,255,0.66)]">Average booking flow</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/6 p-4">
              <p className="text-3xl font-bold">4.9</p>
              <p className="mt-2 text-sm text-[rgba(255,255,255,0.66)]">Trusted barber ratings</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/6 p-4">
              <p className="text-3xl font-bold">Fast</p>
              <p className="mt-2 text-sm text-[rgba(255,255,255,0.66)]">Queue-free experience</p>
            </div>
          </div>
        </section>
        <section className="flex justify-center">{children}</section>
      </div>
    </main>
  );
}
