/**
 *  src/lib/ui/save.ts: ts-notes-tasks-status-display
 *
 *  Saves the settings from the settings page.
 *
 *  @module ts-notes-tasks-status-display/ui/save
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
import { Notice } from "obsidian";
import { I18N   } from "../i18n";

// The name of the plugin, as it stands in front of a notice.
const PLUGINNAME = "Status Display for Tasks";

/**
 *  Saves the settings and shows a notice if that fails. The function does not
 *  wait for the result and throws no exception for a failed save.
 *
 *  @param saveSettings - Saves the settings, e.g. of the plugin.
 *
 *  @issues #4
 */
export function save(saveSettings: () => Promise<void>): void {
  saveSettings().catch((error: unknown) => {
    new Notice(`${PLUGINNAME}: ${I18N("error.save")} ${(error instanceof Error) ? error.message : String(error)}`);
  });
}
