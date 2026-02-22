/**
 * Auth state with Zustand. Token is persisted to localStorage.
 * Swap api.login/register with real endpoints when backend is ready.
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { api } from "@/services/api";

interface User {
  name: string;
  email: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
  updateProfile: (name: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const res = await api.login(email, password);
          set({ user: res.user, token: res.token, isLoading: false });
        } catch (e: any) {
          set({ error: e.message || "Login failed", isLoading: false });
          throw e;
        }
      },

      register: async (name, email, password) => {
        set({ isLoading: true, error: null });
        try {
          const res = await api.register(name, email, password);
          set({ user: res.user, token: res.token, isLoading: false });
        } catch (e: any) {
          set({ error: e.message || "Registration failed", isLoading: false });
          throw e;
        }
      },

      logout: () => set({ user: null, token: null }),
      clearError: () => set({ error: null }),
      updateProfile: (name) => set((s) => ({ user: s.user ? { ...s.user, name } : null })),
    }),
    { name: "auth-storage", partialize: (state) => ({ user: state.user, token: state.token }) }
  )
);
