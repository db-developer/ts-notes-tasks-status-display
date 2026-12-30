/**
 * Checks a row of the table before it is saved.
 *
 *//*
 *  src/lib/settings/check.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import { cssColor,
         cssRadius,
         cssSize,
         isStatusCharacter  } from "../css/values";
import type { StatusDisplay } from "./types";

/** The problems a row can have; each one is the key of its message. */
export type StatusProblem =
  | "problem.status.character"
  | "problem.status.duplicate"
  | "problem.color"
  | "problem.border.width"
  | "problem.border.color"
  | "problem.border.radius";

/** Tells whether an optional field is filled, but not usable. */
function isInvalid(value: string, convert: (value: string) => string | null): boolean {
  return value.trim() !== "" && convert(value) === null;
}

/** The problems of a row by the fields that have to be corrected. */
export type StatusProblems = Partial<Record<keyof StatusDisplay, StatusProblem>>;

/**
 * Returns the problems of the row, an empty object if it can be saved.
 *
 * @param others  the status characters of all other rows
 * @throws {TypeError} if a parameter is missing
 */
export function checkStatus(display: StatusDisplay, others: string[]): StatusProblems {
  if (!display)               throw new TypeError(`checkStatus: expected a status, got ${String(display)}`);
  if (!Array.isArray(others)) throw new TypeError(`checkStatus: expected the other characters, got ${String(others)}`);
  const problems: StatusProblems = {};
  if (!isStatusCharacter(display.status))         problems.status       = "problem.status.character";
  else if (others.includes(display.status))       problems.status       = "problem.status.duplicate";
  if (isInvalid(display.color, cssColor))         problems.color        = "problem.color";
  if (isInvalid(display.borderWidth, cssSize))    problems.borderWidth  = "problem.border.width";
  if (isInvalid(display.borderColor, cssColor))   problems.borderColor  = "problem.border.color";
  if (isInvalid(display.borderRadius, cssRadius)) problems.borderRadius = "problem.border.radius";
  return problems;
}
