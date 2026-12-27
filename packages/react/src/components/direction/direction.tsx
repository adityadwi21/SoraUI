import { forwardRef, useContext } from "react";
import { DirectionContext } from "../../theme/theme-scope";
import type { DirectionProviderProps } from "./direction.types";

/**
 * Sets the reading direction of everything inside, including menus and dialogs,
 * which render at the end of the page. Its own div takes no part in the layout.
 */
export const DirectionProvider = forwardRef<
  HTMLDivElement,
  DirectionProviderProps
>(({ dir, style, ...props }, ref) => (
  <DirectionContext.Provider value={dir}>
    <div
      ref={ref}
      dir={dir}
      style={{ display: "contents", ...style }}
      {...props}
    />
  </DirectionContext.Provider>
));
DirectionProvider.displayName = "DirectionProvider";

/** The direction set by the nearest DirectionProvider, `ltr` by default. */
export function useReadingDirection(): "ltr" | "rtl" {
  return useContext(DirectionContext) ?? "ltr";
}
