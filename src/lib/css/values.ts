/**
 * Checks and converts the values of the settings before they become CSS. A value
 * that is not recognized is rejected, so that no value can break out of a rule.
 *
 *//*
 *  src/lib/css/values.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #3 Generate the CSS from the settings
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
const COLOR           = /^(#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})|[a-z]+|var\(--[\w-]+\))$/i;
const SIZE            = /^(\d+(?:\.\d+)?)(px|em|rem|%)?$/;
const MAX_RADII       = 4;
// eslint-disable-next-line no-control-regex -- control characters are what has to be found
const CONTROL         = /[\u0000-\u001f\u007f]/;
// eslint-disable-next-line no-control-regex -- control characters are what has to be found
const NEEDS_ESCAPE    = /["\\\u0000-\u001f\u007f]/g;
const NULL_CHARACTER  = "\u0000";
const REPLACEMENT_HEX = "fffd"; // CSS allows no escape for the null character

/**
 * Returns the text as a CSS string, with its quotes.
 *
 * @throws {TypeError} if the value is no string
 */
export function cssString(value: string): string {
  if (typeof value !== "string") throw new TypeError(`cssString: expected a string, got ${String(value)}`);
  const escaped = value.replace(NEEDS_ESCAPE, character =>
    `\\${character === NULL_CHARACTER ? REPLACEMENT_HEX : character.charCodeAt(0).toString(16)} `);
  return `"${escaped}"`;
}

/** Returns the color (hex, name or CSS variable), or `null` if it is none. */
export function cssColor(value: string): string | null {
  if (typeof value !== "string") return null;
  const color = value.trim();
  return COLOR.test(color) ? color : null;
}

/** Returns the size, in `px` if it has no unit, or `null` if it is none. */
export function cssSize(value: string): string | null {
  if (typeof value !== "string") return null;
  const match = SIZE.exec(value.trim());
  return match ? `${match[1]}${match[2] ?? "px"}` : null;
}

/** Returns one to four sizes for the corners, or `null` if a size is invalid. */
export function cssRadius(value: string): string | null {
  if (typeof value !== "string") return null;
  const sizes = value.trim().split(/\s+/).map(cssSize);
  return sizes.length <= MAX_RADII && !sizes.includes(null) ? sizes.join(" ") : null;
}

/** Tells whether the value can stand between the brackets of a task. */
export function isStatusCharacter(value: unknown): value is string {
  return typeof value === "string" && Array.from(value).length === 1 && !CONTROL.test(value);
}
