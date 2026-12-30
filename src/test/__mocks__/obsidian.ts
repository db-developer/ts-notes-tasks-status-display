/**
 * Hand-written replacement for the Obsidian API, which exists only in the app.
 *
 *//*
 *  src/test/__mocks__/obsidian.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #2 Set up build, tests and CI
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
export class Plugin {
  constructor(public app: unknown, public manifest: unknown) {}
}
