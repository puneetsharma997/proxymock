import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

// User object interface (matches backend)
export interface User {
  id: string;
  name: string;
  email: string;
  provider: "local" | "google";
};

// Auth state interface
interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
};

// Zustand Auth Store
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,

      // action to save user data and token after login/signup
      setAuth: (user, token) => {
        set({ user, token });
      },

      // action to clear data and logout the user
      logout: () => {
        set({ user: null, token: null });
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),

      // persist all fields
      partialize: (state) => ({ user: state.user, token: state.token }),
    }
  )
);