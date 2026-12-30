/**
 * Interface of the module `settings`.
 *
 *//*
 *  src/lib/settings/index.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #3 Generate the CSS from the settings
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
export type { StatusDisplay, StatusDisplaySettings } from "./types";
export type { StatusProblem, StatusProblems } from "./check";
export { checkStatus } from "./check";
export { createDefaultSettings, createStatus } from "./defaults";
