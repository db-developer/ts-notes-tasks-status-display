/**
 *  src/test/helpers.ts: ts-notes-tasks-status-display
 *
 *  Helpers for the tests; never imported by production code.
 *
 *//*
 *  Issues:
 *  - #2 Set up build, tests and CI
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
 *  Returns `value` typed as `T`, so a test can pass a deliberately invalid
 *  value (wrong type, `null`, ...) to a typed parameter.
 */
export function invalid<T>(value: unknown): T {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- tests pass invalid input on purpose
  return value as T;
}

/**
 *  Returns `value` if it is defined and throws otherwise, so a test can use a
 *  value that the compiler types as possibly missing without an assertion.
 */
export function defined<T>(value: T | null | undefined, what: string): T {
  if ((value === undefined) || (value === null)) throw new Error(`expected ${what} to be defined`);
  return value;
}
