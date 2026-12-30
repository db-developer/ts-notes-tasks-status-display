/**
 *  src/lib/i18n/en.ts: ts-notes-tasks-status-display
 *
 *  English texts. They define the keys for all languages.
 *
 *  @module ts-notes-tasks-status-display/i18n/en
 *
 *//*
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *  - #8 Select colors and units in the status dialog instead of typing them
 *  - #9 Offer more colors of the theme, with translated names
 *  - #15 Discard changes in the status dialog on mobile devices
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */

/**
 *  The English texts by key.
 */
export const en = {
  "button.add":                       "Add status",
  "button.edit":                      "Edit",
  "button.discard":                   "Discard",
  "button.remove":                    "Remove",
  "error.save":                       "The settings could not be saved.",
  "tab.statuses":                     "Statuses",
  "tab.done.date":                    "Done date",
  "statuses.intro":                   "Define how each task status is displayed. The notes themselves are not changed.",
  "statuses.column.status":           "Status",
  "statuses.column.display":          "Display",
  "statuses.example":                 "Example",
  "done.date.name":                   "Show the done date with a check mark",
  "done.date.desc":                   "Shows ✔️ instead of the symbol that Tasks stores in front of the done date.",
  "color.default":                    "Default",
  "color.color-red":                  "color: red",
  "color.color-orange":               "color: orange",
  "color.color-yellow":               "color: yellow",
  "color.color-green":                "color: green",
  "color.color-cyan":                 "color: cyan",
  "color.color-blue":                 "color: blue",
  "color.color-purple":               "color: purple",
  "color.color-pink":                 "color: pink",
  "color.interactive-accent":         "color: accent",
  "color.text-normal":                "text: normal",
  "color.text-muted":                 "text: muted",
  "color.text-faint":                 "text: faint",
  "color.text-accent":                "text: accent",
  "color.text-success":               "text: success",
  "color.text-warning":               "text: warning",
  "color.text-error":                 "text: error",
  "color.checkbox-color":             "checkbox: color",
  "color.checkbox-border-color":      "checkbox: border",
  "color.background-modifier-border": "border: normal",
  "modal.title":                      "Status display",
  "modal.hint":                       "Closing saves the status, Esc discards the changes.",
  "modal.hint.mobile":                "Closing saves the status, the button \"Discard\" at the end discards the changes.",
  "field.status.name":                "Status character",
  "field.status.desc":                "The character between the brackets, e.g. x for [x].",
  "field.name.name":                  "Name",
  "field.name.desc":                  "Shown only in these settings.",
  "field.symbol.name":                "Symbol",
  "field.symbol.desc":                "Shown instead of the checkbox. Empty: normal checkbox.",
  "field.strike.name":                "Strike through",
  "field.strike.desc":                "Strikes through the text after the checkbox.",
  "field.color.name":                 "Color",
  "field.color.desc":                 "Color of the symbol or, without a symbol, of the ticked checkbox. Emojis keep their own colors.",
  "field.color.alpha.name":           "Opacity of the color",
  "field.color.alpha.desc":           "100 % is fully opaque. Emojis become paler, too.",
  "field.border.width.name":          "Border width",
  "field.border.width.desc":          "Whole number. Empty: the border of the theme.",
  "field.border.color.name":          "Border color",
  "field.border.color.desc":          "A color of the theme or your own from the color picker.",
  "field.border.alpha.name":          "Opacity of the border color",
  "field.border.alpha.desc":          "100 % is fully opaque.",
  "field.border.radius.name":         "Corner radius",
  "field.border.radius.desc":         "Whole number, for all corners. Empty: the corners of the theme.",
  "problem.status.character":         "Enter exactly one character. Obsidian accepts most emojis only as a symbol.",
  "problem.status.duplicate":         "This status character is already in the table.",
  "problem.size":                     "Enter a whole number."
} as const;
