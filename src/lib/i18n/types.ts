/**
 * Types of the texts.
 *
 *//*
 *  src/lib/i18n/types.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import type { en } from "./en";

/** All keys of the texts, in the form `ts-obsidian-i18n` expects. */
export type TextKeys = Record<keyof typeof en, true>;
