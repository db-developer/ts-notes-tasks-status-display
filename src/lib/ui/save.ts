/**
 * Saves the settings from the settings page.
 *
 *//*
 *  src/lib/ui/save.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import { Notice } from "obsidian";
import { I18N   } from "../i18n";

const PLUGIN_NAME = "Status Display for Tasks";

/** Saves the settings and shows a notice if that fails. */
export function save(saveSettings: () => Promise<void>): void {
  saveSettings().catch((error: unknown) => {
    new Notice(`${PLUGIN_NAME}: ${I18N("error.save")} ${error instanceof Error ? error.message : String(error)}`);
  });
}
