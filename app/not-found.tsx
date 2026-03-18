import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="page-shell flex min-h-screen items-center justify-center px-4 py-10">
      <div className="hero-card w-full max-w-xl rounded-[32px] border border-white/80 p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">404</p>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight">Page not found</h1>
        <p className="mt-4 text-sm leading-6 text-muted">
          The page you are looking for does not exist, or the barber detail could not be resolved.
        </p>
        <div className="mt-6">
          <Link href="/home">
            <Button>Back to home</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
