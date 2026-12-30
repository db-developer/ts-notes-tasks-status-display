/**
 * English texts. They define the keys for all languages.
 *
 *//*
 *  src/lib/i18n/en.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
export const en = {
  "button.add":               "Add status",
  "button.edit":              "Edit",
  "button.remove":            "Remove",
  "error.save":               "The settings could not be saved.",
  "tab.statuses":             "Statuses",
  "tab.done.date":            "Done date",
  "statuses.intro":           "Define how each task status is displayed. The notes themselves are not changed.",
  "statuses.column.status":   "Status",
  "statuses.column.display":  "Display",
  "statuses.example":         "Example",
  "done.date.name":           "Show the done date with a check mark",
  "done.date.desc":           "Shows ✔️ instead of the symbol that Tasks stores in front of the done date.",
  "modal.title":              "Status display",
  "modal.hint":               "Closing saves the status, Esc discards the changes.",
  "field.status.name":        "Status character",
  "field.status.desc":        "The character between the brackets, e.g. x for [x].",
  "field.name.name":          "Name",
  "field.name.desc":          "Shown only in these settings.",
  "field.symbol.name":        "Symbol",
  "field.symbol.desc":        "Shown instead of the checkbox. Empty: normal checkbox.",
  "field.strike.name":        "Strike through",
  "field.strike.desc":        "Strikes through the text after the checkbox.",
  "field.color.name":         "Color",
  "field.color.desc":         "Color of the symbol or, without a symbol, of the ticked checkbox. Emojis keep their own colors.",
  "field.border.width.name":  "Border width",
  "field.border.width.desc":  "For example 2 or 2px.",
  "field.border.color.name":  "Border color",
  "field.border.color.desc":  "For example #ff0000, red or var(--color-red).",
  "field.border.radius.name": "Corner radius",
  "field.border.radius.desc": "For example 4 or 50%. Up to four values, one per corner.",
  "problem.status.character": "Enter exactly one status character.",
  "problem.status.duplicate": "This status character is already in the table.",
  "problem.color":            "The color is not valid.",
  "problem.border.width":     "The border width is not valid.",
  "problem.border.color":     "The border color is not valid.",
  "problem.border.radius":    "The corner radius is not valid."
} as const;
