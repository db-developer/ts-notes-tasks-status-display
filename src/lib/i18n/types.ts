/**
 *  src/lib/i18n/types.ts: ts-notes-tasks-status-display
 *
 *  Types of the texts.
 *
 *  @module ts-notes-tasks-status-display/i18n/types
 *
 *//*
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
import type { en } from "./en";

// All keys of the texts, in the form `ts-obsidian-i18n` expects.
export type TextKeys = Record<keyof typeof en, true>;
