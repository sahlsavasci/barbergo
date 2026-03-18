"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";

const links = [
  { href: "/home", label: "Home" },
  { href: "/bookings", label: "My Bookings" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { hydrated, clearSession, token, user } = useAuthStore();

  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-[rgba(246,241,232,0.82)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link href="/home" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-foreground text-sm font-bold text-background">
            BG
          </div>
          <div>
            <p className="font-display text-lg font-bold tracking-tight">BarberGo</p>
            <p className="text-xs text-muted">Skip the queue, own your time.</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium text-muted",
                pathname === link.href && "bg-surface text-foreground shadow-sm",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {hydrated && token && user ? (
            <>
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold">{user.name}</p>
                <p className="text-xs text-muted">{user.email}</p>
              </div>
              <Button
                variant="ghost"
                onClick={() => {
                  clearSession();
                  router.push("/login");
                }}
              >
                Logout
              </Button>
            </>
          ) : (
            <Button variant="primary" onClick={() => router.push("/login")}>
              {hydrated ? "Login" : "Loading"}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
