import { useEffect, useRef, type RefObject } from "react";

type ElementRef = RefObject<HTMLElement | null>;

interface Layer {
  refs: ElementRef[];
  onDismiss: (event: PointerEvent) => void;
}

// Open layers, most recent last.
const layers: { current: Layer }[] = [];

function layerContains(layer: { current: Layer }, node: Node | null) {
  return layer.current.refs.some((ref) => ref.current?.contains(node));
}

/** Position of the topmost layer that holds the node, or -1. */
function layerIndexOf(node: Node | null) {
  for (let i = layers.length - 1; i >= 0; i--) {
    if (layerContains(layers[i]!, node)) return i;
  }
  return -1;
}

/** Whether the node is in a layer that was opened on top of the container's. */
export function isInLayerAbove(container: Node, node: Node | null) {
  return layerIndexOf(node) > layerIndexOf(container);
}

function handlePointerDown(event: PointerEvent) {
  const inside = layerIndexOf(event.target as Node | null);
  for (const layer of layers.slice(inside + 1).reverse()) {
    layer.current.onDismiss(event);
  }
}

/**
 * Registers the refs as a layer above the ones already open, such as a Select
 * inside a Popover inside a Dialog. A press closes only the layers above the
 * pressed one, although their content sits in separate portals.
 */
export function useDismissableLayer(
  refs: ElementRef | ElementRef[],
  onDismiss: (event: PointerEvent) => void,
  active: boolean = true,
) {
  const layer = useRef<Layer>({ refs: [], onDismiss });

  useEffect(() => {
    layer.current = { refs: Array.isArray(refs) ? refs : [refs], onDismiss };
  });

  useEffect(() => {
    if (!active) return;
    if (layers.length === 0) {
      document.addEventListener("pointerdown", handlePointerDown);
    }
    layers.push(layer);

    return () => {
      layers.splice(layers.indexOf(layer), 1);
      if (layers.length === 0) {
        document.removeEventListener("pointerdown", handlePointerDown);
      }
    };
  }, [active]);
}
