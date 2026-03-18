"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { ApiUser, AuthSession } from "@/lib/types";

type AuthState = {
  hydrated: boolean;
  token: string | null;
  user: ApiUser | null;
  clearSession: () => void;
  markHydrated: () => void;
  setSession: (session: AuthSession) => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      hydrated: false,
      token: null,
      user: null,
      clearSession: () => set({ token: null, user: null }),
      markHydrated: () => set({ hydrated: true }),
      setSession: (session) =>
        set({
          token: session.token,
          user: session.user,
        }),
    }),
    {
      name: "barbergo-auth",
      onRehydrateStorage: () => (state) => {
        state?.markHydrated();
      },
      partialize: (state) => ({
        token: state.token,
        user: state.user,
      }),
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
