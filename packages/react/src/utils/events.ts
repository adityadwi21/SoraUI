/**
 * Runs the handler a consumer passed next to the component's own, so that
 * `onClick` on a trigger adds to its behaviour instead of replacing it.
 */
export function chain<E>(
  consumer: ((event: E) => void) | undefined,
  own: (event: E) => void,
): (event: E) => void {
  return (event) => {
    consumer?.(event);
    own(event);
  };
}
