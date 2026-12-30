/**
 *  src/lib/settings/color.ts: ts-notes-tasks-status-display
 *
 *  Colors and opacities as the settings store them. A color is selected, never
 *  typed: from the list of names or with the color picker.
 *
 *  @module ts-notes-tasks-status-display/settings/color
 *
 *//*
 *  Issues:
 *  - #8 Select colors and units in the status dialog instead of typing them
 *  - #9 Offer more colors of the theme, with translated names
 *  - #14 The color picker shows black for theme colors in other forms than rgb()
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */

/**
 *  The colors of Obsidian that can be selected, by the names of their CSS
 *  variables without the leading hyphens. Only the names are fixed: which of
 *  them exist and how they look is up to the theme.
 */
export const COLORNAMES = [
  "color-red", "color-orange", "color-yellow", "color-green", "color-cyan", "color-blue", "color-purple", "color-pink",
  "interactive-accent",
  "text-normal", "text-muted", "text-faint", "text-accent", "text-success", "text-warning", "text-error",
  "checkbox-color", "checkbox-border-color",
  "background-modifier-border"
] as const;

// Opacity of a color that is not transparent, in percent.
export const FULLOPACITY = 100;

// The form of a color of the color picker, in lower or upper case.
const HEXCOLOR = /^#[0-9a-f]{6}$/i;
// The form in which a browser returns most computed colors, with or without transparency.
const RGBCOLOR = /^rgba?\((\d+), (\d+), (\d+)(?:, [\d.]+)?\)$/;
// The highest value of the red, green or blue part of a color.
const MAXCOLOR = 255;

// A color of Obsidian; how it looks depends on the theme.
export type ColorName = typeof COLORNAMES[number];

// A color of the color picker, `#nnnnnn` in lower case.
export type HexColor = `#${string}`;

// A color of the settings; empty is the color of Obsidian or the theme.
export type Color = "" | ColorName | HexColor;

/**
 *  Tells whether the value is the name of a color of Obsidian.
 *
 *  @param value - The value to check, of any type.
 *
 *  @returns `true` if the value is one of {@link COLORNAMES}.
 *
 *  @issues #8
 */
export function isColorName(value: unknown): value is ColorName {
  return COLORNAMES.some(name => name === value);
}

/**
 *  Converts a hash value to lower case.
 *
 *  @param value - The value to convert, of any type.
 *
 *  @returns The hash value, or `null` if the value is not `#nnnnnn`.
 *
 *  @issues #8
 */
export function toHexColor(value: unknown): HexColor | null {
  return ((typeof value === "string") && HEXCOLOR.test(value)) ? `#${value.slice(1).toLowerCase()}` : null;
}

/**
 *  Recognizes a color of the settings. They can be edited by hand, so their
 *  content is not trusted.
 *
 *  @param value - The value to recognize, of any type.
 *
 *  @returns The color, empty for the default, or `null` if the value is no color.
 *
 *  @issues #8
 */
export function toColor(value: unknown): Color | null {
  return ((value === "") || isColorName(value)) ? value : toHexColor(value);
}

/**
 *  Tells whether the value is an opacity: a whole number from 0 to 100.
 *
 *  @param value - The value to check, of any type.
 *
 *  @returns `true` if the value is an opacity in percent.
 *
 *  @issues #8
 */
export function isOpacity(value: unknown): value is number {
  return (typeof value === "number") && Number.isInteger(value) && (value >= 0) && (value <= FULLOPACITY);
}

/**
 *  Converts a number to two hexadecimal digits.
 *
 *  @param value - A whole number from 0 to 255.
 *
 *  @returns The digits in lower case, e.g. `0f` for 15.
 *  @throws TypeError if the value is no number.
 *  @throws RangeError if it is not a whole number from 0 to 255.
 *
 *  @issues #8
 */
export function toHexByte(value: number): string {
  if (typeof value !== "number") throw new TypeError(`toHexByte: expected a number, got ${String(value)}`);
  if ((!Number.isInteger(value)) || (value < 0) || (value > MAXCOLOR)) throw new RangeError(`toHexByte: expected a whole number from 0 to ${MAXCOLOR}, got ${value}`);

  return value.toString(16).padStart(2, "0");
}

/**
 *  Converts a color as a browser computes it to a hash value. Its transparency
 *  is left out, because a color picker cannot show it.
 *
 *  @param text - The computed color, e.g. `rgb(251, 70, 76)`.
 *
 *  @returns The hash value, or `null` if the text has another form.
 *
 *  @issues #8, #14
 */
export function rgbToHex(text: string): HexColor | null {
  const parts = (RGBCOLOR.exec(text) ?? []).slice(1).map(Number);
  return ((parts.length > 0) && parts.every(part => part <= MAXCOLOR)) ? `#${parts.map(toHexByte).join("")}` : null;
}
