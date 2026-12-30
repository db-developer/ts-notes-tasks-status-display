/**
 * Imports all tests in their fixed, staged order. It is the only file Vitest discovers.
 *
 *//*
 *  src/test/00.00.sequence.of.test.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #2 Set up build, tests and CI
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import "./00.10.preconditions.test";
import "./00.20.manifest.test";
import "./90.00.main.test";
