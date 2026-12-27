import React, { createContext, useContext, forwardRef } from "react";
import { cx } from "@soraui/core";

export interface ThemeScopeProps extends React.HTMLAttributes<HTMLDivElement> {
  theme: string;
  mode?: "light" | "dark";
  children?: React.ReactNode;
}

export const ScopedThemeContext = createContext<string | null>(null);
const ScopedModeContext = createContext<"light" | "dark" | null>(null);

/**
 * Hook to retrieve the nearest active ThemeScope theme name, if any.
 */
export function useScopedTheme(): string | null {
  return useContext(ScopedThemeContext);
}

/**
 * Theme attributes for content rendered through a Portal. The portal leaves the
 * ThemeScope element, so the content has to repeat its theme and mode.
 */
export function useScopedThemeAttributes(): {
  "data-theme"?: string;
  "data-mode"?: "light" | "dark";
} {
  const theme = useContext(ScopedThemeContext);
  const mode = useContext(ScopedModeContext);
  return theme && mode ? { "data-theme": theme, "data-mode": mode } : {};
}

const DARK_PRESETS = new Set([
  "midnight",
  "aurora",
  "twilight",
  "nebula",
  "eclipse",
  "starlight",
]);

/**
 * Scoped theme wrapper that overrides the visual palette for a subtree.
 * Relies purely on CSS cascade ([data-theme="..."][data-mode="..."]) without unnecessary React re-renders,
 * while propagating theme context to teleported Portal modals (AlertDialog, Dialog, Drawer, etc.).
 */
export const ThemeScope = forwardRef<HTMLDivElement, ThemeScopeProps>(
  ({ theme, mode, className, children, ...props }, ref) => {
    const resolvedMode =
      mode || (DARK_PRESETS.has(theme) ? "dark" : "light");

    return (
      <ScopedThemeContext.Provider value={theme}>
        <ScopedModeContext.Provider value={resolvedMode}>
          <div
            ref={ref}
            data-theme={theme}
            data-mode={resolvedMode}
            className={cx("sora-theme-scope", className)}
            {...props}
          >
            {children}
          </div>
        </ScopedModeContext.Provider>
      </ScopedThemeContext.Provider>
    );
  },
);

ThemeScope.displayName = "ThemeScope";
