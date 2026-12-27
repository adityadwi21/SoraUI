import type { HTMLAttributes } from "react";

export interface DirectionProviderProps extends HTMLAttributes<HTMLDivElement> {
  dir: "ltr" | "rtl";
}
