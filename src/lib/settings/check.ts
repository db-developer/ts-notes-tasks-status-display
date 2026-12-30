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

/**
 * Returns the problems of the row, none if it can be saved.
 *
 * @param others  the status characters of all other rows
 * @throws {TypeError} if a parameter is missing
 */
export function checkStatus(display: StatusDisplay, others: string[]): StatusProblem[] {
  if (!display)               throw new TypeError(`checkStatus: expected a status, got ${String(display)}`);
  if (!Array.isArray(others)) throw new TypeError(`checkStatus: expected the other characters, got ${String(others)}`);
  const problems: StatusProblem[] = [];
  if (!isStatusCharacter(display.status))         problems.push("problem.status.character");
  else if (others.includes(display.status))       problems.push("problem.status.duplicate");
  if (isInvalid(display.color, cssColor))         problems.push("problem.color");
  if (isInvalid(display.borderWidth, cssSize))    problems.push("problem.border.width");
  if (isInvalid(display.borderColor, cssColor))   problems.push("problem.border.color");
  if (isInvalid(display.borderRadius, cssRadius)) problems.push("problem.border.radius");
  return problems;
}
