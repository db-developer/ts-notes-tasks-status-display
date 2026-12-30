/**
 * German texts.
 *
 *//*
 *  src/lib/i18n/de.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import type { I18NResource } from "ts-obsidian-i18n";
import type { TextKeys     } from "./types";

export const de: I18NResource<TextKeys> = {
  "button.add":               "Status hinzufügen",
  "button.edit":              "Bearbeiten",
  "button.remove":            "Entfernen",
  "error.save":               "Die Einstellungen konnten nicht gespeichert werden.",
  "tab.statuses":             "Status",
  "tab.done.date":            "Erledigt-Datum",
  "statuses.intro":           "Lege fest, wie jeder Task-Status angezeigt wird. Die Notizen selbst werden nicht verändert.",
  "statuses.column.status":   "Status",
  "statuses.column.display":  "Anzeige",
  "statuses.example":         "Beispiel",
  "done.date.name":           "Erledigt-Datum mit Häkchen anzeigen",
  "done.date.desc":           "Zeigt ✔️ statt des Symbols, das Tasks vor dem Erledigt-Datum speichert.",
  "modal.title":              "Anzeige des Status",
  "modal.hint":               "Schließen speichert den Status, Esc verwirft die Änderungen.",
  "field.status.name":        "Statuszeichen",
  "field.status.desc":        "Das Zeichen zwischen den Klammern, z. B. x für [x].",
  "field.name.name":          "Name",
  "field.name.desc":          "Wird nur in diesen Einstellungen angezeigt.",
  "field.symbol.name":        "Symbol",
  "field.symbol.desc":        "Wird statt der Checkbox angezeigt. Leer: normale Checkbox.",
  "field.strike.name":        "Durchstreichen",
  "field.strike.desc":        "Streicht den Text nach der Checkbox durch.",
  "field.color.name":         "Farbe",
  "field.color.desc":         "Farbe des Symbols oder, ohne Symbol, der abgehakten Checkbox. Emojis behalten ihre eigenen Farben.",
  "field.border.width.name":  "Rahmenbreite",
  "field.border.width.desc":  "Zum Beispiel 2 oder 2px.",
  "field.border.color.name":  "Rahmenfarbe",
  "field.border.color.desc":  "Zum Beispiel #ff0000, red oder var(--color-red).",
  "field.border.radius.name": "Eckenradius",
  "field.border.radius.desc": "Zum Beispiel 4 oder 50%. Bis zu vier Werte, einer je Ecke.",
  "problem.status.character": "Gib genau ein Statuszeichen ein.",
  "problem.status.duplicate": "Dieses Statuszeichen steht schon in der Tabelle.",
  "problem.color":            "Die Farbe ist ungültig.",
  "problem.border.width":     "Die Rahmenbreite ist ungültig.",
  "problem.border.color":     "Die Rahmenfarbe ist ungültig.",
  "problem.border.radius":    "Der Eckenradius ist ungültig."
};
