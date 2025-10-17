"use client";

import * as React from "react";

type Theme = "dark" | "light" | "system";

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
  enableColorCustomization?: boolean;
};

type ThemeProviderState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  primaryHue: number;
  setPrimaryHue: (hue: number) => void;
};

const initialState: ThemeProviderState = {
  theme: "system",
  setTheme: () => null,
  primaryHue: 207,
  setPrimaryHue: () => null,
};

const ThemeProviderContext = React.createContext<ThemeProviderState>(initialState);

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "hashify-theme",
  enableColorCustomization = true,
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = React.useState<Theme>(defaultTheme);
  const [primaryHue, setPrimaryHue] = React.useState<number>(207);

  React.useEffect(() => {
    const storedTheme = localStorage.getItem(storageKey) as Theme;
    const storedHue = localStorage.getItem(`${storageKey}-hue`);
    
    if (storedTheme) {
      setTheme(storedTheme);
    }
    
    if (storedHue) {
      setPrimaryHue(parseInt(storedHue));
    }
  }, [storageKey]);

  React.useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");

    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
  }, [theme]);

  React.useEffect(() => {
    if (!enableColorCustomization) return;

    const root = window.document.documentElement;
    
    // Light mode colors
    root.style.setProperty("--background", `${primaryHue} 88% 94%`);
    root.style.setProperty("--primary", `${primaryHue} 89% 68%`);
    root.style.setProperty("--secondary", `${primaryHue} 88% 90%`);
    root.style.setProperty("--muted", `${primaryHue} 88% 90%`);
    root.style.setProperty("--accent", `${primaryHue} 79% 77%`);
    root.style.setProperty("--border", `${primaryHue} 88% 88%`);
    root.style.setProperty("--input", `${primaryHue} 88% 88%`);
    root.style.setProperty("--ring", `${primaryHue} 89% 68%`);
    
    // Dark mode colors (applied via CSS variables that work with .dark class)
    const darkVars = {
      "--dark-background": `${primaryHue} 84% 5%`,
      "--dark-card": `${primaryHue} 84% 7%`,
      "--dark-primary": `${primaryHue} 79% 77%`,
      "--dark-ring": `${primaryHue} 79% 77%`,
    };
    
    Object.entries(darkVars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });

    localStorage.setItem(`${storageKey}-hue`, primaryHue.toString());
  }, [primaryHue, storageKey, enableColorCustomization]);

  const value = {
    theme,
    setTheme: (newTheme: Theme) => {
      localStorage.setItem(storageKey, newTheme);
      setTheme(newTheme);
    },
    primaryHue,
    setPrimaryHue,
  };

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = React.useContext(ThemeProviderContext);

  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider");

  return context;
};
