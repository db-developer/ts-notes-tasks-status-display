/**
 *  src/lib/settings/defaults.ts: ts-notes-tasks-status-display
 *
 *  Default settings.
 *
 *  @module ts-notes-tasks-status-display/settings/defaults
 *
 *//*
 *  Issues:
 *  - #3 Generate the CSS from the settings
 *  - #4 Settings page with an extensible table of statuses
 *  - #8 Select colors and units in the status dialog instead of typing them
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
import      { FULLOPACITY           } from "./color";
import type { StatusDisplay,
              StatusDisplaySettings } from "./types";

// Value of a text field that leaves the display unchanged.
const EMPTY = "";

/**
 *  Creates a status with the given fields. All others are empty, and the colors
 *  are not transparent.
 *
 *  @param fields - The fields that differ from an empty status; default: none.
 *
 *  @returns A new status. It throws no exception, also not for `null`.
 *
 *  @issues #3, #8
 */
export function createStatus(fields: Partial<StatusDisplay> = {}): StatusDisplay {
  return {
    status: EMPTY, name: EMPTY, symbol: EMPTY, strikethrough: false,
    color: EMPTY, coloropacity: FULLOPACITY, borderWidth: EMPTY,
    borderColor: EMPTY, borderopacity: FULLOPACITY, borderRadius: EMPTY,
    ...fields
  };
}

/**
 *  Creates the default settings. Every call returns a new object, because the
 *  settings page changes the settings in place.
 *
 *  @returns The settings with the statuses Todo, Done and Cancelled.
 *
 *  @issues #3, #4
 */
export function createDefaultSettings(): StatusDisplaySettings {
  return {
    statuses: [
      createStatus({ status: " ", name: "Todo" }),
      createStatus({ status: "x", name: "Done",      symbol: "✔️", strikethrough: true }),
      createStatus({ status: "-", name: "Cancelled", symbol: "❌", strikethrough: true })
    ],
    donedatecheckmark: false
  };
}
