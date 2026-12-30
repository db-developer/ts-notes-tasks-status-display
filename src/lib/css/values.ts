/**
 *  src/lib/css/values.ts: ts-notes-tasks-status-display
 *
 *  Checks and converts the values of the settings before they become CSS. A value
 *  that is not recognized is rejected, so that no value can break out of a rule.
 *
 *  @module ts-notes-tasks-status-display/css/values
 *
 *//*
 *  Issues:
 *  - #3 Generate the CSS from the settings
 *  - #8 Select colors and units in the status dialog instead of typing them
 *  - #9 Offer more colors of the theme, with translated names
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
import      { FULLOPACITY,
              isColorName,
              isOpacity,
              toHexByte,
              toHexColor } from "../settings/color";
import      { toSize     } from "../settings/size";
import type { Color      } from "../settings/color";
import type { SizeUnit   } from "../settings/size";

// Obsidian accepts a single UTF-16 unit; most emojis consist of two (surrogates).
const SURROGATE      = /[\ud800-\udfff]/;
// The highest value of two hexadecimal digits: full opacity in a hash value.
const MAXBYTE        = 255;
// A control character, e.g. a line break.
// eslint-disable-next-line no-control-regex -- control characters are what has to be found
const CONTROL        = /[\u0000-\u001f\u007f]/;
// Every character that has a meaning in a CSS string, or cannot stand in it.
// eslint-disable-next-line no-control-regex -- control characters are what has to be found
const NEEDSESCAPE    = /["\\\u0000-\u001f\u007f]/g;
// The null character, which needs a replacement.
const NULLCHARACTER  = "\u0000";
/*
 *  Code point of the character that stands for one that cannot be displayed. It
 *  replaces the null character, because CSS allows no escape for it.
 */
const REPLACEMENTHEX = "fffd";

/**
 *  Converts a text to a CSS string, with its quotes.
 *
 *  @param value - The text; characters with a meaning in CSS are escaped.
 *
 *  @returns The CSS string.
 *  @throws TypeError if the value is no string.
 *
 *  @issues #3
 */
export function cssString(value: string): string {
  if (typeof value !== "string") throw new TypeError(`cssString: expected a string, got ${String(value)}`);

  const escaped = value.replace(NEEDSESCAPE, character =>
    `\\${(character === NULLCHARACTER) ? REPLACEMENTHEX : character.charCodeAt(0).toString(16)} `);

  return `"${escaped}"`;
}

/**
 *  Combines a color of the settings with its opacity. A color of Obsidian
 *  becomes its CSS variable, so that it follows the theme; a hash value gets
 *  the opacity as its last two digits.
 *
 *  @param color - The color of the settings.
 *  @param opacity - The opacity in percent; an invalid one counts as 100 %.
 *
 *  @returns The CSS color, or `null` if the color is empty or unknown.
 *
 *  @issues #3, #8, #9
 */
export function cssColor(color: Color, opacity: number): string | null {
  const isopaque = (!isOpacity(opacity)) || (opacity === FULLOPACITY);

  if (isColorName(color)) return isopaque ? `var(--${color})` : `color-mix(in srgb, var(--${color}) ${opacity}%, transparent)`;

  const hex = toHexColor(color);
  return (hex && (!isopaque)) ? hex + toHexByte(Math.round((opacity * MAXBYTE) / FULLOPACITY)) : hex;
}

/**
 *  Checks a size of the settings before it becomes CSS.
 *
 *  @param value - The size, e.g. `2px`.
 *  @param units - The units that are allowed for this size.
 *
 *  @returns The size, or `null` if it is not a whole number with one of the units.
 *  @throws TypeError if there are no units.
 *
 *  @issues #3, #8
 */
export function cssSize(value: string, units: readonly SizeUnit[]): string | null {
  return toSize(value, units) ? value : null;
}

/**
 *  Tells whether the value can stand between the brackets of a task.
 *
 *  @param value - The value to check, of any type.
 *
 *  @returns `true` if the value is a single character that Obsidian accepts.
 *
 *  @issues #3, #8
 */
export function isStatusCharacter(value: unknown): value is string {
  return (typeof value === "string") && (value.length === 1) && (!CONTROL.test(value)) && (!SURROGATE.test(value));
}
