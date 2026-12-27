function countDecimals(value: number): number {
  if (!Number.isFinite(value)) return 0;
  const [mantissa = "", exponent = "0"] = String(value).split("e");
  const fraction = mantissa.split(".")[1]?.length ?? 0;
  return Math.max(0, fraction - Number(exponent));
}

/**
 * Rounds away binary floating point drift (0.1 + 0.2 -> 0.3) using the
 * precision of the operands that produced `value`.
 */
export function roundToPrecisionOf(
  value: number,
  ...operands: number[]
): number {
  if (!Number.isFinite(value)) return value;
  const decimals = Math.min(100, Math.max(0, ...operands.map(countDecimals)));
  return Number(value.toFixed(decimals));
}
