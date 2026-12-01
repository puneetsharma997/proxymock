import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ThemeState {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

// Zustand Theme Store
export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "light",

      toggleTheme: () => set((state) => {
        const newTheme = state.theme === "light" ? "dark" : "light";

        if (newTheme === "dark") {
          document.documentElement.setAttribute("data-theme", "dark");
        }
        else {
          document.documentElement.removeAttribute("data-theme");
        }

        return { theme: newTheme };
      }),
    }),
    {
      name: "theme-storage",
    }
  )
);