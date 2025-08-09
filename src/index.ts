/**
 * isOdd(value)
 *
 * Safely determines whether the provided value is an odd integer.
 * - Returns `true` only for integers where `abs(value) % 2 === 1`.
 * - Returns `false` for even integers, non-integers, `NaN`, `null`, `undefined`, and non-number inputs.
 *
 * The function is intentionally small, pure, and fully typed.
 */

export function isOdd(value: unknown): boolean {
  // Quick type check (covers null, undefined, objects, strings, etc.)
  if (typeof value !== "number" || Number.isNaN(value)) return false;

  // Must be a safe integer to be treated as an integer
  if (!Number.isInteger(value)) return false;

  // Use absolute value to correctly handle negative odd numbers
  return Math.abs(value) % 2 === 1;
}

export default isOdd;
