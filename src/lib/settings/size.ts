/**
 *  src/lib/settings/size.ts: ts-notes-tasks-status-display
 *
 *  Sizes as the settings store them: a whole number with its unit, e.g. `2px`.
 *
 *  @module ts-notes-tasks-status-display/settings/size
 *
 *//*
 *  Issues:
 *  - #8 Select colors and units in the status dialog instead of typing them
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */

// Units of the border width. CSS allows no percentage there.
export const BORDERUNITS = ["px", "em", "rem"] as const;

// Units of the corner radius.
export const RADIUSUNITS = [...BORDERUNITS, "%"] as const;

// The form of a size: the number, then a unit in lower case or `%`.
const SIZE = /^(\d+)([a-z]+|%)$/;

// A unit that can be selected for a size.
export type SizeUnit = typeof RADIUSUNITS[number];

/**
 *  A size in its parts, as the dialog shows them.
 */
export interface Size {
  // The whole number, as text.
  amount: string;
  // The unit behind the number.
  unit: SizeUnit;
}

/**
 *  Splits a size into its number and its unit.
 *
 *  @param value - The size, e.g. `2px`.
 *  @param units - The units that are allowed for this size.
 *
 *  @returns The parts, or `null` if the value is not a whole number with one of the units.
 *  @throws TypeError if there are no units.
 *
 *  @issues #8
 */
export function toSize(value: string, units: readonly SizeUnit[]): Size | null {
  if (!units) throw new TypeError(`toSize: expected the units, got ${String(units)}`);
  if (typeof value !== "string") return null;

  const [, amount, suffix] = SIZE.exec(value) ?? [];
  const unit = units.find(known => known === suffix);

  return ((amount !== undefined) && (unit !== undefined)) ? { amount, unit } : null;
}
