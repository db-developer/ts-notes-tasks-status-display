/**
 * Generates the CSS from the settings.
 *
 * Live Preview: `.HyperMD-task-line` is the line, `.cm-formatting-list` its list
 * marker and `.cm-hmd-list-indent` its indentation. Reading view: Tasks renders
 * `li.task-list-item` with the text in `.tasks-list-text`.
 *
 *//*
 *  src/lib/css/generate.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #3 Generate the CSS from the settings
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import { DONE_DATE_CSS              } from "./doneDate";
import { cssColor,
         cssRadius,
         cssSize,
         cssString,
         isStatusCharacter          } from "./values";
import type { StatusDisplay,
              StatusDisplaySettings } from "../settings";

/** The parts of a task that get rules, as selectors for one status. */
interface Selectors {
  line:     string[];
  text:     string[];
  checkbox: string[];
}

const EDITOR_LINE  = ".markdown-source-view.mod-cm6 .HyperMD-task-line";
const PREVIEW_ITEM = ".markdown-rendered li.task-list-item";
const EDITOR_TEXT  = "> span:not(.cm-formatting-list):not(.cm-hmd-list-indent)";

/**
 * Returns the values of the attribute `data-task` that belong to the status:
 * Obsidian treats `X` like `x`, and the reading view leaves the attribute of
 * an open task empty.
 */
function attributeValues(status: string, known: ReadonlySet<string>): string[] {
  if (status === " ") return [" ", ""];
  if (status === "x" && !known.has("X")) return ["x", "X"];
  return [status];
}

function selectorsFor(status: string, known: ReadonlySet<string>): Selectors {
  const attribute = `:is(${attributeValues(status, known).map(value => `[data-task=${cssString(value)}]`).join(", ")})`;
  const line = `${EDITOR_LINE}${attribute}`;
  const item = `${PREVIEW_ITEM}${attribute}`;
  return {
    line:     [line, item],
    text:     [`${line} ${EDITOR_TEXT}`, `${item} > .tasks-list-text`],
    checkbox: [`${line} .task-list-item-checkbox`, `${item} > .task-list-item-checkbox`, `${item} > p > .task-list-item-checkbox`]
  };
}

/** Returns a rule, or an empty text if it has no declarations. */
function rule(selectors: string[], declarations: string[]): string {
  if (declarations.length === 0) return "";
  return `${selectors.join(", ")} {\n${declarations.map(line => `  ${line};\n`).join("")}}\n`;
}

/** Declarations of the checkbox itself: border and background. */
function checkboxDeclarations(display: StatusDisplay): string[] {
  const color       = cssColor(display.color);
  const width       = cssSize(display.borderWidth);
  const borderColor = cssColor(display.borderColor);
  const radius      = cssRadius(display.borderRadius);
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

/** Declarations of the symbol, centered on the checkbox whatever its border. */
function symbolDeclarations(display: StatusDisplay): string[] {
  if (!display.symbol) return [];
  const color = cssColor(display.color);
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

function statusRules(display: StatusDisplay, known: ReadonlySet<string>): string {
  const selectors = selectorsFor(display.status, known);
  return rule(selectors.checkbox, checkboxDeclarations(display))
       + rule(selectors.checkbox.map(selector => `${selector}::after`), symbolDeclarations(display))
       // Obsidian strikes through the whole line; it has to go in both cases
       + rule(selectors.line, ["text-decoration: none"])
       + (display.strikeThrough ? rule(selectors.text, ["text-decoration: line-through"]) : "");
}

/** Tells whether the row can be used: an object with a valid character. */
function isUsable(row: unknown): row is StatusDisplay {
  return typeof row === "object" && row !== null && "status" in row && isStatusCharacter(row.status);
}

/** Returns the usable statuses by character; the first row of a character wins. */
function usableStatuses(settings: StatusDisplaySettings): Map<string, StatusDisplay> {
  const result = new Map<string, StatusDisplay>();
  // data.json can be edited by hand, so its content is not trusted
  const rows: unknown = settings?.statuses;
  if (!Array.isArray(rows)) return result;
  for (const row of rows.filter(isUsable)) {
    const symbol = typeof row.symbol === "string" ? row.symbol : "";
    if (!result.has(row.status)) result.set(row.status, { ...row, symbol });
  }
  return result;
}
/**
 * Returns the CSS for the settings. Rows and values that are not valid are
 * left out.
 */
export function generateCss(settings: StatusDisplaySettings): string {
  const statuses = usableStatuses(settings);
  const known    = new Set(statuses.keys());
  const rules    = Array.from(statuses.values(), display => statusRules(display, known)).join("");
  return settings?.doneDateCheckMark ? rules + DONE_DATE_CSS : rules;
}
