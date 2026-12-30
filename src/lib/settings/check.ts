/**
 *  src/lib/settings/check.ts: ts-notes-tasks-status-display
 *
 *  Checks a row of the table before it is saved.
 *
 *  @module ts-notes-tasks-status-display/settings/check
 *
 *//*
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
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
import      { isStatusCharacter } from "../css/values";
import      { BORDERUNITS,
              RADIUSUNITS,
              toSize            } from "./size";
import type { SizeUnit          } from "./size";
import type { StatusDisplay     } from "./types";

/**
 *  The problems a row can have; each one is the key of its message.
 */
export type StatusProblem =
  | "problem.status.character"
  | "problem.status.duplicate"
  | "problem.size";

/**
 *  Tells whether an optional size is filled, but not usable.
 *
 *  @param value - The size of the row, empty if there is none.
 *  @param units - The units that are allowed for this size.
 *
 *  @returns `true` if the size has to be corrected, `false` if it is empty or valid.
 *  @throws TypeError if the size is filled and there are no units.
 *
 *  @issues #4, #8
 */
function isInvalidSize(value: string, units: readonly SizeUnit[]): boolean {
  return (value !== "") && (toSize(value, units) === null);
}

/**
 *  The problems of a row: the key is the field that has to be corrected, the
 *  value is its problem. Fields without a problem are missing.
 */
export type StatusProblems = Partial<Record<keyof StatusDisplay, StatusProblem>>;

/**
 *  Returns the problems of the row, an empty object if it can be saved. Colors
 *  and opacities need no check: the user can only select them.
 *
 *  @param display - The row to check.
 *  @param others - The status characters of all other rows.
 *
 *  @returns The problems by field, see {@link StatusProblems}.
 *  @throws TypeError if a parameter is missing.
 *
 *  @issues #4, #8
 */
export function checkStatus(display: StatusDisplay, others: string[]): StatusProblems {
  if (!display)               throw new TypeError(`checkStatus: expected a status, got ${String(display)}`);
  if (!Array.isArray(others)) throw new TypeError(`checkStatus: expected the other characters, got ${String(others)}`);

  const problems: StatusProblems = {};

  if      (!isStatusCharacter(display.status))          problems.status       = "problem.status.character";
  else if (others.includes(display.status))             problems.status       = "problem.status.duplicate";

  if (isInvalidSize(display.borderWidth, BORDERUNITS))  problems.borderWidth  = "problem.size";
  if (isInvalidSize(display.borderRadius, RADIUSUNITS)) problems.borderRadius = "problem.size";

  return problems;
}
