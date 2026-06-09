"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { OnboardingData, User } from "@/types";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  pendingVerification: string | null;
  login: (email: string, password?: string) => Promise<boolean>;
  signup: (email: string, name: string, password?: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<boolean>;
  verifyCode: (code: string) => boolean;
  logout: () => void;
  completeOnboarding: (data: OnboardingData) => void;
  updateUser: (partial: Partial<User>) => void;
}

const DEMO_CODE = "123456";

/** Client-side auth store for demo; replace with NextAuth in production */
export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      pendingVerification: null,

      login: async (email: string) => {
        const existing = get().user;
        if (existing?.email === email) {
          set({ isAuthenticated: true, pendingVerification: null });
          return true;
        }
        const user: User = {
          id: crypto.randomUUID(),
          email,
          name: email.split("@")[0],
          onboardingComplete: false,
        };
        set({ user, isAuthenticated: true, pendingVerification: null });
        return true;
      },

      signup: async (email: string, name: string) => {
        const user: User = {
          id: crypto.randomUUID(),
          email,
          name,
          onboardingComplete: false,
        };
        set({ user, isAuthenticated: false, pendingVerification: email });
        return true;
      },

      loginWithGoogle: async () => {
        const user: User = {
          id: crypto.randomUUID(),
          email: "amirmkafrashi@gmail.com",
          name: "Amir Mohammad",
          onboardingComplete: false,
        };
        set({ user, isAuthenticated: true, pendingVerification: null });
        return true;
      },

      verifyCode: (code: string) => {
        if (code === DEMO_CODE) {
          set({ isAuthenticated: true, pendingVerification: null });
          return true;
        }
        return false;
      },

      logout: () => set({ user: null, isAuthenticated: false, pendingVerification: null }),

      completeOnboarding: (data: OnboardingData) => {
        const user = get().user;
        if (!user) return;
        set({
          user: {
            ...user,
            company: data.companyName,
            role: data.role,
            onboardingComplete: true,
            onboarding: data,
          },
        });
      },

      updateUser: (partial: Partial<User>) => {
        const user = get().user;
        if (!user) return;
        set({ user: { ...user, ...partial } });
      },
    }),
    { name: "ync-auth" }
  )
);
