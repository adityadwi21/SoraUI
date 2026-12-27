import {
  createElement,
  forwardRef,
  isValidElement,
  type HTMLAttributes,
  type ReactElement,
} from "react";
import { cloneAsChild } from "./as-child";

export function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

type PartProps = HTMLAttributes<HTMLElement> & { asChild?: boolean };

/**
 * A component that only adds a class to an element. The props named in
 * `modifiers` become modifier classes, such as `sora-item--outline`.
 */
export function createPart<P extends object, E extends HTMLElement>(
  name: string,
  tag: string,
  baseClass: string,
  modifiers: { [K in keyof P]?: P[K] } = {},
  attributes: Record<string, unknown> = {},
) {
  const Part = forwardRef<E, P>((props, ref) => {
    const { className, children, asChild, ...rest } = props as PartProps &
      Record<string, unknown>;
    const classes = [baseClass];
    for (const key of Object.keys(modifiers)) {
      const value = rest[key] ?? modifiers[key as keyof P];
      delete rest[key];
      if (value === true) classes.push(`${baseClass}--${key}`);
      else if (value) classes.push(`${baseClass}--${value}`);
    }
    const slot = {
      ...attributes,
      ...rest,
      ref,
      className: cx(...classes, className),
    };
    return asChild && isValidElement(children)
      ? cloneAsChild(children as ReactElement, slot)
      : createElement(tag, slot, children);
  });
  Part.displayName = name;
  return Part;
}
