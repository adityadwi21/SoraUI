import {
  cloneElement,
  version,
  type CSSProperties,
  type ReactElement,
  type Ref,
} from "react";

type AnyProps = Record<string, any>;

// React 19 moved `ref` into props; reading it from the wrong place warns.
const REF_IS_PROP = parseInt(version, 10) >= 19;

function assignRef<T>(ref: Ref<T> | undefined, node: T | null) {
  if (typeof ref === "function") ref(node);
  else if (ref) (ref as { current: T | null }).current = node;
}

/**
 * Renders a component's props onto the consumer's own element (`asChild`).
 * Event handlers, refs, classNames and styles are combined, so nothing the
 * consumer put on the element is lost.
 */
export function cloneAsChild(
  child: ReactElement,
  { ref, ...slotProps }: AnyProps,
): ReactElement {
  const childProps = child.props as AnyProps;
  const childRef: Ref<any> | undefined = REF_IS_PROP
    ? childProps.ref
    : (child as any).ref;
  const merged: AnyProps = {};

  for (const [key, slotValue] of Object.entries(slotProps)) {
    if (slotValue === undefined) continue;
    const childValue = childProps[key];

    if (
      /^on[A-Z]/.test(key) &&
      typeof slotValue === "function" &&
      typeof childValue === "function"
    ) {
      merged[key] = (...args: unknown[]) => {
        childValue(...args);
        slotValue(...args);
      };
    } else if (key === "className") {
      merged[key] = [slotValue, childValue].filter(Boolean).join(" ");
    } else if (key === "style") {
      merged[key] = {
        ...(slotValue as CSSProperties),
        ...(childValue as CSSProperties | undefined),
      };
    } else {
      merged[key] = slotValue;
    }
  }

  merged.ref = (node: unknown) => {
    assignRef(ref, node);
    assignRef(childRef, node);
  };

  return cloneElement(child, merged);
}
