/**
 *  src/lib/settings/types.ts: ts-notes-tasks-status-display
 *
 *  Types of the settings.
 *
 *  @module ts-notes-tasks-status-display/settings/types
 *
 *//*
 *  Issues:
 *  - #3 Generate the CSS from the settings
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
import type { Color } from "./color";

/**
 *  How one task status is displayed. An empty text leaves the display of
 *  Obsidian or the theme unchanged.
 */
export interface StatusDisplay {
  // The status as written between the brackets, one character.
  status: string;
  // Name of the status, shown in the settings only.
  name: string;
  // Shown instead of the checkbox.
  symbol: string;
  // Strikes through the text after the checkbox.
  strikethrough: boolean;
  // Color of the symbol or, without a symbol, of the checkbox.
  color: Color;
  // Opacity of the color in percent, from 0 to 100.
  coloropacity: number;
  // Width of the border: a whole number and a unit, e.g. `2px`.
  borderWidth: string;
  // Color of the border.
  borderColor: Color;
  // Opacity of the border color in percent, from 0 to 100.
  borderopacity: number;
  // Radius of all corners: a whole number and a unit, e.g. `50%`.
  borderRadius: string;
}

/**
 *  The settings of the plugin, as stored in its `data.json`.
 */
export interface StatusDisplaySettings {
  // The table of the statuses.
  statuses: StatusDisplay[];
  // Shows the done date of Tasks with a ✔️ check mark instead of ✅
  donedatecheckmark: boolean;
}
