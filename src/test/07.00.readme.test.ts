/**
 * The examples of README.md: they have the effect the README describes, and
 * the README shows exactly the examples that are tested here.
 *
 *//*
 *  src/test/07.00.readme.test.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #5 README and project documentation
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import { readFileSync       } from "node:fs";
import   path                 from "node:path";
import { generateCss        } from "../lib/css";
import { checkStatus,
         createDefaultSettings,
         createStatus       } from "../lib/settings";
import   manifest             from "../../manifest.json";
import type { StatusDisplay } from "../lib/settings";

const README = readFileSync(path.resolve(import.meta.dirname, "../../README.md"), "utf8").replaceAll("\r\n", "\n");

/** An example row of the table, what the README says about it, and its CSS. */
interface Example {
  fields: Partial<StatusDisplay>;
  effect: string;
  css:    string[];
}

const EXAMPLES: Example[] = [
  {
    fields: { status: "!", name: "Important", symbol: "!", color: "red" },
    effect: "A red exclamation mark instead of the checkbox",
    css:    ["content: \"!\";", "color: red;", "border-color: transparent;"]
  },
  {
    fields: { status: "/", name: "In progress", color: "orange" },
    effect: "The ticked checkbox in orange",
    css:    ["--checkbox-color: orange;"]
  },
  {
    fields: { status: "?", name: "Question", symbol: "?", color: "var(--color-blue)", borderWidth: "2", borderColor: "var(--color-blue)", borderRadius: "50%" },
    effect: "A blue question mark in a blue circle",
    css:    ["content: \"?\";", "color: var(--color-blue);", "border-color: var(--color-blue);", "border-width: 2px;", "border-radius: 50%;"]
  }
];

/** The values the README names for a field, and the CSS each of them becomes. */
const VALUES: { label: string; field: keyof StatusDisplay; values: Record<string, string> }[] = [
  { label: "Color",         field: "color",        values: { "#ff0000": "#ff0000", "red": "red", "var(--color-red)": "var(--color-red)" } },
  { label: "Border width",  field: "borderWidth",  values: { "2": "2px", "2px": "2px", "0.1em": "0.1em" } },
  { label: "Border color",  field: "borderColor",  values: { "#ff0000": "#ff0000", "red": "red", "var(--color-red)": "var(--color-red)" } },
  { label: "Corner radius", field: "borderRadius", values: { "4": "4px", "50%": "50%", "8 0 8 0": "8px 0px 8px 0px" } }
];

const TASKS = `\`\`\`markdown
- [ ] Buy bread
- [x] Buy milk
- [-] Buy butter
- [!] Pay the invoice
- [/] Clean the kitchen
- [?] Call the plumber
\`\`\``;

const css  = (fields: Partial<StatusDisplay>): string => generateCss({ statuses: [createStatus(fields)], doneDateCheckMark: false });
const code = (value: string): string => value ? `\`${value}\`` : "none";
const row  = (...cells: string[]): string => `| ${cells.join(" | ")} |`;

describe("07.00.readme.test.ts", () => {
  describe("Testing the effect of the examples", () => {
    it.each(EXAMPLES)("$fields.name can be saved and is displayed as described (#5)", ({ fields, css: expected }) => {
      expect(checkStatus(createStatus(fields), [" ", "x", "-"])).toEqual({});
      expected.forEach(declaration => { expect(css(fields)).toContain(declaration); });
    });
    it("leaves the checkbox where the example has no symbol (#5)", () => {
      EXAMPLES.filter(({ fields }) => !fields.symbol).forEach(({ fields }) => { expect(css(fields)).not.toContain("content:"); });
    });
    it.each(VALUES)("accepts every value named for $label (#5)", ({ field, values }) => {
      for (const [value, expected] of Object.entries(values)) {
        expect(checkStatus(createStatus({ status: "a", [field]: value }), [])).toEqual({});
        expect(css({ status: "a", [field]: value })).toContain(`: ${expected};`);
      }
    });
    it("has a row for every status of the example tasks (#5)", () => {
      const known = [...createDefaultSettings().statuses, ...EXAMPLES.map(({ fields }) => createStatus(fields))].map(({ status }) => status);
      expect(Array.from(TASKS.matchAll(/^- \[(.)\]/gm), match => match[1])).toEqual(known);
    });
  });

  describe("Comparing README.md with the tested examples", () => {
    it("shows the default statuses (#5)", () => {
      createDefaultSettings().statuses.forEach(({ status, name, symbol, strikeThrough }) => {
        expect(README).toContain(row(code(`[${status}]`), name, symbol || "none", strikeThrough ? "yes" : "no"));
      });
    });
    it("shows the example rows (#5)", () => {
      EXAMPLES.forEach(({ fields, effect }) => {
        const { status, name, symbol, color, borderWidth, borderColor, borderRadius } = createStatus(fields);
        expect(README).toContain(row(code(`[${status}]`), name, code(symbol), code(color), code(borderWidth), code(borderColor), code(borderRadius), effect));
      });
    });
    it.each(VALUES)("names the values for $label (#5)", ({ label, values }) => {
      expect(README).toContain(`| ${label} | ${Object.keys(values).map(code).join(", ")} |`);
    });
    it("shows the example tasks and no other code block (#5)", () => {
      expect(README.match(/^```\w+\n[^]*?^```$/gm)).toEqual([TASKS]);
    });
    it("names the plugin, its folder and the minimum version of Obsidian (#5)", () => {
      expect(README).toContain(`# ${manifest.name}\n`);
      expect(README).toContain(`.obsidian/plugins/${manifest.id}/`);
      expect(README).toContain(`Obsidian ${manifest.minAppVersion} or later`);
      expect(README).toContain(`Obsidian-%3E%3D${manifest.minAppVersion}-`);
    });
  });
});
