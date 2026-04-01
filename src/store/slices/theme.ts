import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type ThemeMode = "light" | "dark";

type ThemeState = {
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  /** Same as `setTheme`; persists via localStorage (zustand persist). */
  presetTheme: (mode: ThemeMode) => void;
};

const STORAGE_KEY = "snapcart-theme";

function applyDomTheme(mode: ThemeMode) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", mode === "dark");
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: "light",

      setTheme: (mode) => {
        applyDomTheme(mode);
        set({ theme: mode });
      },

      toggleTheme: () => {
        const next: ThemeMode = get().theme === "dark" ? "light" : "dark";
        get().setTheme(next);
      },

      presetTheme: (mode) => {
        get().setTheme(mode);
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ theme: state.theme }),
      onRehydrateStorage: () => (state) => {
        if (state?.theme) applyDomTheme(state.theme);
      },
    },
  ),
);
