/**
 *  src/test/07.00.readme.test.ts: ts-notes-tasks-status-display
 *
 *  The examples of README.md: they have the effect the README describes, and
 *  the README shows exactly the examples that are tested here.
 *
 *//*
 *  Issues:
 *  - #5 README and project documentation
 *  - #8 Select colors and units in the status dialog instead of typing them
 *  - #9 Offer more colors of the theme, with translated names
 *  - #35 The Obsidian badge is missing in the community directory
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
import      { readFileSync  } from "node:fs";
import        path            from "node:path";
import      { generateCss   } from "../lib/css";
import      { en            } from "../lib/i18n/en";
import      { BORDERUNITS,
              checkStatus,
              COLORNAMES,
              createDefaultSettings,
              createStatus,
              isColorName,
              RADIUSUNITS   } from "../lib/settings";
import        manifest        from "../../manifest.json";
import type { ColorName,
              StatusDisplay } from "../lib/settings";

const README = readFileSync(path.resolve(import.meta.dirname, "../../README.md"), "utf8").replaceAll("\r\n", "\n");

/**
 *  An example row of the table, what the README says about it, and its CSS.
 */
interface Example {
  fields: Partial<StatusDisplay>;
  effect: string;
  css:    string[];
}

const EXAMPLES: Example[] = [
  {
    fields: { status: "!", name: "Important", symbol: "!", color: "color-red" },
    effect: "A red exclamation mark instead of the checkbox",
    css:    ["content: \"!\";", "  color: var(--color-red);", "border-color: transparent;"]
  },
  {
    fields: { status: "/", name: "In progress", color: "color-orange" },
    effect: "The ticked checkbox in orange",
    css:    ["--checkbox-color: var(--color-orange);"]
  },
  {
    fields: { status: "?", name: "Question", symbol: "?", color: "color-blue", borderWidth: "2px", borderColor: "color-blue", borderRadius: "50%" },
    effect: "A blue question mark in a blue circle",
    css:    ["content: \"?\";", "  color: var(--color-blue);", "border-color: var(--color-blue);", "border-width: 2px;", "border-radius: 50%;"]
  }
];

/**
 *  The colors in the groups of the README.
 */
const GROUPS: [string, ColorName[]][] = [
  ["Palette",  ["color-red", "color-orange", "color-yellow", "color-green", "color-cyan", "color-blue", "color-purple", "color-pink"]],
  ["Accent",   ["interactive-accent"]],
  ["Text",     ["text-normal", "text-muted", "text-faint", "text-accent"]],
  ["Meaning",  ["text-success", "text-warning", "text-error"]],
  ["Checkbox", ["checkbox-color", "checkbox-border-color"]],
  ["Border",   ["background-modifier-border"]]
];

const TASKS = `\`\`\`markdown
- [ ] Buy bread
- [x] Buy milk
- [-] Buy butter
- [!] Pay the invoice
- [/] Clean the kitchen
- [?] Call the plumber
\`\`\``;

const css   = (fields: Partial<StatusDisplay>): string => generateCss({ statuses: [createStatus(fields)], donedatecheckmark: false });
const code  = (value: string): string => value ? `\`${value}\`` : "none";
const row   = (...cells: string[]): string => `| ${cells.join(" | ")} |`;
// Returns the color as the select box of the dialog shows it.
const label = (color: string): string => isColorName(color) ? en[`color.${color}`] : en["color.default"];

describe("07.00.readme.test.ts", () => {
  describe("Testing the effect of the examples", () => {
    it.each(EXAMPLES)("$fields.name can be saved and is displayed as described (#5)", ({ fields, css: expected }) => {
      expect(checkStatus(createStatus(fields), [" ", "x", "-"])).toEqual({});
      expected.forEach(declaration => { expect(css(fields)).toContain(declaration); });
    });

    it("leaves the checkbox where the example has no symbol (#5)", () => {
      EXAMPLES.filter(({ fields }) => !fields.symbol).forEach(({ fields }) => { expect(css(fields)).not.toContain("content:"); });
    });

    it("has a row for every status of the example tasks (#5)", () => {
      const known = [...createDefaultSettings().statuses, ...EXAMPLES.map(({ fields }) => createStatus(fields))].map(({ status }) => status);
      expect(Array.from(TASKS.matchAll(/^- \[(.)\]/gm), match => match[1])).toEqual(known);
    });
  });

  describe("Comparing README.md with the tested examples", () => {
    it("shows the default statuses (#5)", () => {
      createDefaultSettings().statuses.forEach(({ status, name, symbol, strikethrough }) => {
        expect(README).toContain(row(code(`[${status}]`), name, symbol || "none", strikethrough ? "yes" : "no"));
      });
    });

    it("shows the example rows (#5)", () => {
      EXAMPLES.forEach(({ fields, effect }) => {
        const { status, name, symbol, color, borderWidth, borderColor, borderRadius } = createStatus(fields);
        expect(README).toContain(row(code(`[${status}]`), name, code(symbol), label(color), code(borderWidth), label(borderColor), code(borderRadius), effect));
      });
    });

    it("names all colors that can be selected (#9)", () => {
      expect(GROUPS.flatMap(([, names]) => names)).toEqual(COLORNAMES);
      GROUPS.forEach(([group, names]) => { expect(README).toContain(row(group, names.map(name => code(label(name))).join(", "))); });
      expect(README).toContain(`| Color | ${en["color.default"]}, a color of the theme or a color from the color picker |`);
    });

    it("names all units that can be selected (#8)", () => {
      const units = (list: readonly string[]): string => list.map(code).join(", ");
      expect(README).toContain(`| Border width | A whole number and a unit: ${units(BORDERUNITS)} |`);
      expect(README).toContain(`| Corner radius | A whole number and a unit: ${units(RADIUSUNITS)} |`);
    });

    it("shows the example tasks and no other code block (#5)", () => {
      expect(README.match(/^```\w+\n[^]*?^```$/gm)).toEqual([TASKS]);
    });

    it("names the plugin, its folder and the minimum version of Obsidian (#5)", () => {
      expect(README).toContain(`# ${manifest.name}\n`);
      expect(README).toContain(`.obsidian/plugins/${manifest.id}/`);
      expect(README).toContain(`Obsidian ${manifest.minAppVersion} or later`);
    });

    it("shows the minimum version of Obsidian in a badge from the repository (#35)", () => {
      const file    = "docs/images/obsidian-version.svg";
      const version = `&gt;=${manifest.minAppVersion}`;
      const badge   = readFileSync(path.resolve(import.meta.dirname, "../..", file), "utf8");

      expect(README).toContain(`[![Obsidian>=${manifest.minAppVersion}](${file})](https://obsidian.md)`);
      expect(badge).toContain(`aria-label="Obsidian: ${version}"`);
      expect(badge).toContain(`<title>Obsidian: ${version}</title>`);
      // the visible text and its two shadows
      expect(badge.match(/&gt;=[\d.]+(?=<\/text>)/g)).toEqual([version, version, version]);
    });
  });
});
