/**
 * Types of the settings.
 *
 *//*
 *  src/lib/settings/types.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #3 Generate the CSS from the settings
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
/**
 * How one task status is displayed. All fields are texts as the user entered
 * them; an empty text leaves the display of Obsidian or the theme unchanged.
 */
export interface StatusDisplay {
  /** The status as written between the brackets, one character. */
  status: string;
  /** Name of the status, shown in the settings only. */
  name: string;
  /** Shown instead of the checkbox. */
  symbol: string;
  /** Strikes through the text after the checkbox. */
  strikeThrough: boolean;
  /** Color of the symbol or, without a symbol, of the checkbox. */
  color: string;
  /** Width of the border, e.g. `2` or `2px`. */
  borderWidth: string;
  /** Color of the border. */
  borderColor: string;
  /** Radius of the corners: one size for all, or up to four sizes. */
  borderRadius: string;
}

/** The settings of the plugin, as stored in its `data.json`. */
export interface StatusDisplaySettings {
  /** The table of the statuses. */
  statuses: StatusDisplay[];
  /** Shows the done date of Tasks with a check mark. */
  doneDateCheckMark: boolean;
}
