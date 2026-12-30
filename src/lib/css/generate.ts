/**
 *  src/lib/css/generate.ts: ts-notes-tasks-status-display
 *
 *  Generates the CSS from the settings.
 *
 *  Live Preview: `.HyperMD-task-line` is the line, `.cm-formatting-list` its list
 *  marker and `.cm-hmd-list-indent` its indentation. Reading view: Tasks renders
 *  `li.task-list-item` with the text in `.tasks-list-text`.
 *
 *  @module ts-notes-tasks-status-display/css/generate
 *
 *//*
 *  Issues:
 *  - #3 Generate the CSS from the settings
 *  - #8 Select colors and units in the status dialog instead of typing them
 *  - #21 The strike-through starts before the text in Live Preview
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
import      { DONEDATECSS           } from "./doneDate";
import      { cssColor,
              cssSize,
              cssString,
              isStatusCharacter     } from "./values";
import      { BORDERUNITS,
              RADIUSUNITS           } from "../settings";
import type { StatusDisplay,
              StatusDisplaySettings } from "../settings";

/**
 *  The parts of a task that get rules, as selectors for one status.
 */
interface Selectors {
  line:     string[];
  text:     string[];
  start:    string;
  checkbox: string[];
}

// The line of a task in Live Preview.
const EDITORLINE  = ".markdown-source-view.mod-cm6 .HyperMD-task-line";
// The list item of a task in the reading view.
const PREVIEWITEM = ".markdown-rendered li.task-list-item";
// The text of a task in Live Preview, without list marker and indentation.
const EDITORTEXT  = "> span:not(.cm-formatting-list):not(.cm-hmd-list-indent)";
// The element after the checkbox in Live Preview; it starts with a space.
const EDITORSTART = "> :is(.task-list-label + span, .task-list-label + .cm-widgetBuffer + span)";
// The width of that space, a little more than in most fonts.
const SPACEWIDTH  = "0.28em";

/**
 *  Returns the values of the attribute `data-task` that belong to the status:
 *  Obsidian treats `X` like `x`, and the reading view leaves the attribute of
 *  an open task empty.
 *
 *  @param status - The status character.
 *  @param known - The characters of all statuses in the settings.
 *
 *  @returns The values, at least one.
 *
 *  @issues #3
 */
function attributeValues(status: string, known: ReadonlySet<string>): string[] {
  if (status === " ") return [" ", ""];
  else if ((status === "x") && (!known.has("X"))) return ["x", "X"];
  else return [status];
}

/**
 *  Builds the selectors of all parts of a task with the status.
 *
 *  @param status - The status character.
 *  @param known - The characters of all statuses in the settings.
 *
 *  @returns The selectors for Live Preview and the reading view.
 *
 *  @issues #3
 */
function selectorsFor(status: string, known: ReadonlySet<string>): Selectors {
  const attribute = `:is(${attributeValues(status, known).map(value => `[data-task=${cssString(value)}]`).join(", ")})`;

  const line = `${EDITORLINE}${attribute}`;
  const item = `${PREVIEWITEM}${attribute}`;

  return {
    line:     [line, item],
    text:     [`${line} ${EDITORTEXT}`, `${item} > .tasks-list-text`],
    start:    `${line} ${EDITORSTART}`,
    checkbox: [`${line} .task-list-item-checkbox`, `${item} > .task-list-item-checkbox`, `${item} > p > .task-list-item-checkbox`]
  };
}

/**
 *  Builds a CSS rule.
 *
 *  @param selectors - The selectors the rule applies to.
 *  @param declarations - The declarations, without semicolons.
 *
 *  @returns The rule, or an empty text if it has no declarations.
 *
 *  @issues #3
 */
function rule(selectors: string[], declarations: string[]): string {
  if (declarations.length === 0) return "";
  else return `${selectors.join(", ")} {\n${declarations.map(line => `  ${line};\n`).join("")}}\n`;
}

/**
 *  Builds the declarations of the checkbox itself: border and background.
 *
 *  @param display - The status to display.
 *
 *  @returns The declarations, empty if nothing differs from the theme.
 *
 *  @issues #3, #8
 */
function checkboxDeclarations(display: StatusDisplay): string[] {
  const color       = cssColor(display.color, display.coloropacity);
  const width       = cssSize(display.borderWidth, BORDERUNITS);
  const borderColor = cssColor(display.borderColor, display.borderopacity);
  const radius      = cssSize(display.borderRadius, RADIUSUNITS);
  const result: string[] = [];

  if (display.symbol) {
    // the border of the checkbox is hidden, unless the user asks for one
    result.push("background-color: transparent",
                `border-color: ${borderColor ?? (width ? "var(--checkbox-border-color)" : "transparent")}`);
  }
  else {
    if (color)       result.push(`--checkbox-color: ${color}`, `--checkbox-color-hover: ${color}`);
    if (borderColor) result.push(`border-color: ${borderColor}`);
  }

  if (width)  result.push("border-style: solid", `border-width: ${width}`);
  if (radius) result.push(`border-radius: ${radius}`);

  return result;
}

/**
 *  Builds the declarations of the symbol, centered on the checkbox whatever its
 *  border.
 *
 *  @param display - The status to display.
 *
 *  @returns The declarations, empty if the status has no symbol.
 *
 *  @issues #3, #8
 */
function symbolDeclarations(display: StatusDisplay): string[] {
  if (!display.symbol) return [];

  const color = cssColor(display.color, display.coloropacity);

  return [
    `content: ${cssString(display.symbol)}`,
    ...(color ? [`color: ${color}`] : []),
    "-webkit-mask-image: none",
    "mask-image: none",
    "background-color: transparent",
    "position: absolute",
    "inset: 0",
    "width: auto",
    "height: auto",
    "display: flex",
    "align-items: center",
    "justify-content: center",
    "font-size: calc(var(--checkbox-size) * 0.8)",
    "line-height: 1",
    "white-space: nowrap"
  ];
}

/**
 *  Builds the declaration that hides the line on the space before the text. The
 *  space and the text share one element, and CSS cannot start a line later, so a
 *  mask hides the space. Its second layer keeps the lower part of the element,
 *  where a letter like `j` reaches into the space.
 *
 *  @param shift - How far the mask is moved: to the right, or to the left if
 *    negative.
 *
 *  @returns The declaration, without semicolon.
 *
 *  @issues #21
 */
function spaceMask(shift: string): string {
  return `mask: linear-gradient(#000, #000) ${shift} 0 repeat-y no-clip, linear-gradient(transparent 75%, #000 0) no-clip`;
}

/**
 *  Builds the rules that strike through the text of a task.
 *
 *  @param selectors - The selectors of the status.
 *
 *  @returns The rules as CSS.
 *
 *  @issues #3, #21
 */
function strikeRules(selectors: Selectors): string {
  return rule(selectors.text, ["text-decoration: line-through"])
       + rule([`${selectors.start}:dir(ltr)`], [spaceMask(SPACEWIDTH)])
       + rule([`${selectors.start}:dir(rtl)`], [spaceMask(`-${SPACEWIDTH}`)]);
}

/**
 *  Builds all rules of one status.
 *
 *  @param display - The status to display.
 *  @param known - The characters of all statuses in the settings.
 *
 *  @returns The rules as CSS.
 *
 *  @issues #3
 */
function statusRules(display: StatusDisplay, known: ReadonlySet<string>): string {
  const selectors = selectorsFor(display.status, known);

  return rule(selectors.checkbox, checkboxDeclarations(display))
       + rule(selectors.checkbox.map(selector => `${selector}::after`), symbolDeclarations(display))
       // Obsidian strikes through the whole line; it has to go in both cases
       + rule(selectors.line, ["text-decoration: none"])
       + (display.strikethrough ? strikeRules(selectors) : "");
}

/**
 *  Tells whether the row can be used: an object with a valid character.
 *
 *  @param row - The row of the settings, of any type.
 *
 *  @returns `true` if the row can be used.
 *
 *  @issues #3
 */
function isUsable(row: unknown): row is StatusDisplay {
  return (typeof row === "object") && (row !== null) && ("status" in row) && isStatusCharacter(row.status);
}

/**
 *  Collects the usable statuses; the first row of a character wins.
 *
 *  @param settings - The settings, also incomplete ones.
 *
 *  @returns The statuses by character, empty if there are none.
 *
 *  @issues #3
 */
function usableStatuses(settings: StatusDisplaySettings): Map<string, StatusDisplay> {
  const result = new Map<string, StatusDisplay>();

  // data.json can be edited by hand, so its content is not trusted
  const rows: unknown = settings?.statuses;
  if (!Array.isArray(rows)) return result;

  for (const row of rows.filter(isUsable)) {
    const symbol = (typeof row.symbol === "string") ? row.symbol : "";
    if (!result.has(row.status)) result.set(row.status, { ...row, symbol });
  }

  return result;
}

/**
 *  Generates the CSS for the settings. Rows and values that are not valid are
 *  left out.
 *
 *  @param settings - The settings; without settings there is no CSS.
 *
 *  @returns The CSS, or an empty text if there is nothing to display.
 *
 *  @issues #3, #8
 */
export function generateCss(settings: StatusDisplaySettings): string {
  const statuses = usableStatuses(settings);
  const known    = new Set(statuses.keys());
  const rules    = Array.from(statuses.values(), display => statusRules(display, known)).join("");

  return settings?.donedatecheckmark ? rules + DONEDATECSS : rules;
}
