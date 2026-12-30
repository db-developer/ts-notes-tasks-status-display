/**
 * Default settings.
 *
 *//*
 *  src/lib/settings/defaults.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #3 Generate the CSS from the settings
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import type { StatusDisplay,
              StatusDisplaySettings } from "./types";

/** Returns a status with the given fields; all others are empty. */
export function createStatus(fields: Partial<StatusDisplay> = {}): StatusDisplay {
  return {
    status: "", name: "", symbol: "", strikeThrough: false,
    color: "", borderWidth: "", borderColor: "", borderRadius: "",
    ...fields
  };
}

/**
 * Returns the default settings. Every call returns a new object, because the
 * settings page changes the settings in place.
 */
export function createDefaultSettings(): StatusDisplaySettings {
  return {
    statuses: [
      createStatus({ status: " ", name: "Todo" }),
      createStatus({ status: "x", name: "Done",      symbol: "✔️", strikeThrough: true }),
      createStatus({ status: "-", name: "Cancelled", symbol: "❌", strikeThrough: true })
    ],
    doneDateCheckMark: false
  };
}
