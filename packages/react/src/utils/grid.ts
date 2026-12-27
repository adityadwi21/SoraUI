/**
 * Grid tracks for up to `columns` equal columns that never get narrower than
 * `minWidth`. The grid drops columns to fit its own container, so it also
 * adapts inside sidebars and split layouts, without media queries.
 */
export function responsiveColumns(
  columns: number,
  minWidth: string,
  gap: string,
): string {
  const share = `(100% - ${columns - 1} * ${gap}) / ${columns}`;
  return `repeat(auto-fill, minmax(min(100%, max(${minWidth}, ${share})), 1fr))`;
}
