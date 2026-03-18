"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

import { ErrorState } from "@/components/feedback/error-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { login, register } from "@/services/auth";
import { useAuthStore } from "@/store/auth-store";

type AuthFormProps = {
  mode: "login" | "register";
};

export function AuthForm({ mode }: AuthFormProps) {
  const isRegister = mode === "register";
  const router = useRouter();
  const { setSession } = useAuthStore();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const payload = {
      email: String(formData.get("email") ?? ""),
      name: String(formData.get("name") ?? ""),
      password: String(formData.get("password") ?? ""),
    };

    try {
      const session = isRegister ? await register(payload) : await login(payload);

      if (!session.token) {
        throw new Error("No token returned by API.");
      }

      setSession(session);
      router.push("/home");
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Unable to complete authentication request.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="hero-card w-full max-w-md rounded-[32px] border border-white/80 p-6 sm:p-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          {isRegister ? "Create account" : "Welcome back"}
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">
          {isRegister ? "Start booking in minutes." : "Login and book without waiting."}
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          {isRegister
            ? "Create your BarberGo account to discover barbers and lock your next slot."
            : "Access your saved bookings and keep your haircut schedule moving."}
        </p>
      </div>

      <form className="mt-8 flex flex-col gap-4" onSubmit={handleSubmit}>
        {isRegister ? <Input label="Full name" name="name" placeholder="Raka Pratama" required /> : null}
        <Input
          autoComplete="email"
          label="Email"
          name="email"
          placeholder="you@example.com"
          required
          type="email"
        />
        <Input
          autoComplete={isRegister ? "new-password" : "current-password"}
          label="Password"
          name="password"
          placeholder="Minimum 8 characters"
          required
          type="password"
        />

        {error ? <ErrorState description={error} title="Authentication failed" /> : null}

        <Button disabled={loading} fullWidth type="submit">
          {loading ? "Please wait..." : isRegister ? "Create account" : "Login"}
        </Button>
      </form>

      <p className="mt-6 text-sm text-muted">
        {isRegister ? "Already have an account?" : "New to BarberGo?"}{" "}
        <Link
          href={isRegister ? "/login" : "/register"}
          className="font-semibold text-accent hover:text-accent-strong"
        >
          {isRegister ? "Login here" : "Create an account"}
        </Link>
      </p>
    </div>
  );
}
