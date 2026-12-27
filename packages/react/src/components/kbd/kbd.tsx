import { createPart } from "../../utils/part";
import type { KbdGroupProps, KbdProps } from "./kbd.types";

export const Kbd = createPart<KbdProps, HTMLElement>("Kbd", "kbd", "sora-kbd");
export const KbdGroup = createPart<KbdGroupProps, HTMLElement>(
  "KbdGroup",
  "kbd",
  "sora-kbd-group",
);
