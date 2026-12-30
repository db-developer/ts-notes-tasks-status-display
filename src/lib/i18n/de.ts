/**
 *  src/lib/i18n/de.ts: ts-notes-tasks-status-display
 *
 *  German texts.
 *
 *  @module ts-notes-tasks-status-display/i18n/de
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
import type { I18NResource } from "ts-obsidian-i18n";
import type { TextKeys     } from "./types";

/**
 *  The German texts by key.
 */
export const de: I18NResource<TextKeys> = {
  "button.add":                       "Status hinzufügen",
  "button.edit":                      "Bearbeiten",
  "button.discard":                   "Verwerfen",
  "button.remove":                    "Entfernen",
  "error.save":                       "Die Einstellungen konnten nicht gespeichert werden.",
  "tab.statuses":                     "Status",
  "tab.done.date":                    "Erledigt-Datum",
  "statuses.intro":                   "Lege fest, wie jeder Task-Status angezeigt wird. Die Notizen selbst werden nicht verändert.",
  "statuses.column.status":           "Status",
  "statuses.column.display":          "Anzeige",
  "statuses.example":                 "Beispiel",
  "done.date.name":                   "Erledigt-Datum mit Häkchen anzeigen",
  "done.date.desc":                   "Zeigt ✔️ statt des Symbols, das Tasks vor dem Erledigt-Datum speichert.",
  "color.default":                    "Standard",
  "color.color-red":                  "Farbe: Rot",
  "color.color-orange":               "Farbe: Orange",
  "color.color-yellow":               "Farbe: Gelb",
  "color.color-green":                "Farbe: Grün",
  "color.color-cyan":                 "Farbe: Cyan",
  "color.color-blue":                 "Farbe: Blau",
  "color.color-purple":               "Farbe: Violett",
  "color.color-pink":                 "Farbe: Rosa",
  "color.interactive-accent":         "Farbe: Akzent",
  "color.text-normal":                "Text: Normal",
  "color.text-muted":                 "Text: Gedämpft",
  "color.text-faint":                 "Text: Blass",
  "color.text-accent":                "Text: Akzent",
  "color.text-success":               "Text: Erfolg",
  "color.text-warning":               "Text: Warnung",
  "color.text-error":                 "Text: Fehler",
  "color.checkbox-color":             "Checkbox: Farbe",
  "color.checkbox-border-color":      "Checkbox: Rahmen",
  "color.background-modifier-border": "Rahmen: Normal",
  "modal.title":                      "Anzeige des Status",
  "modal.hint":                       "Schließen speichert den Status, Esc verwirft die Änderungen.",
  "modal.hint.mobile":                "Schließen speichert den Status, der Knopf „Verwerfen“ am Ende verwirft die Änderungen.",
  "field.status.name":                "Statuszeichen",
  "field.status.desc":                "Das Zeichen zwischen den Klammern, z. B. x für [x].",
  "field.name.name":                  "Name",
  "field.name.desc":                  "Wird nur in diesen Einstellungen angezeigt.",
  "field.symbol.name":                "Symbol",
  "field.symbol.desc":                "Wird statt der Checkbox angezeigt. Leer: normale Checkbox.",
  "field.strike.name":                "Durchstreichen",
  "field.strike.desc":                "Streicht den Text nach der Checkbox durch.",
  "field.color.name":                 "Farbe",
  "field.color.desc":                 "Farbe des Symbols oder, ohne Symbol, der abgehakten Checkbox. Emojis behalten ihre eigenen Farben.",
  "field.color.alpha.name":           "Deckkraft der Farbe",
  "field.color.alpha.desc":           "100 % ist voll deckend. Auch Emojis werden blasser.",
  "field.border.width.name":          "Rahmenbreite",
  "field.border.width.desc":          "Ganze Zahl. Leer: Rahmen des Themes.",
  "field.border.color.name":          "Rahmenfarbe",
  "field.border.color.desc":          "Eine Farbe des Themes oder deine eigene aus dem Farbwähler.",
  "field.border.alpha.name":          "Deckkraft der Rahmenfarbe",
  "field.border.alpha.desc":          "100 % ist voll deckend.",
  "field.border.radius.name":         "Eckenradius",
  "field.border.radius.desc":         "Ganze Zahl, für alle Ecken. Leer: Ecken des Themes.",
  "problem.status.character":         "Gib genau ein Zeichen ein. Die meisten Emojis akzeptiert Obsidian nur als Symbol.",
  "problem.status.duplicate":         "Dieses Statuszeichen steht schon in der Tabelle.",
  "problem.size":                     "Gib eine ganze Zahl ein."
};
