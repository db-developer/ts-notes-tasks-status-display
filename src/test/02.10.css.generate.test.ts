/**
 * The CSS generated from the settings, applied to the markup of Obsidian.
 *
 *//*
 *  src/test/02.10.css.generate.test.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #3 Generate the CSS from the settings
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import { generateCss                } from "../lib/css";
import { createDefaultSettings,
         createStatus               } from "../lib/settings";
import { defined,
         invalid                    } from "./helpers";
import type { StatusDisplay,
              StatusDisplaySettings } from "../lib/settings";

const css = (...statuses: Partial<StatusDisplay>[]): string =>
  generateCss({ statuses: statuses.map(createStatus), doneDateCheckMark: false });

/** Applies the CSS to a document with one task per status, in both views. */
function page(text: string, ...characters: string[]): Document {
  // jsdom reads style sheets only in the document of its window
  const doc = document;
  doc.head.replaceChildren();
  doc.body.replaceChildren();
  doc.head.appendChild(doc.createElement("style")).textContent = text;
  const preview = doc.body.appendChild(doc.createElement("div"));
  const editor  = doc.body.appendChild(doc.createElement("div"));
  preview.className = "markdown-rendered";
  editor.className  = "markdown-source-view mod-cm6";
  for (const character of characters) {
    const li = preview.appendChild(doc.createElement("li"));
    li.className = "task-list-item";
    li.innerHTML = "<input class='task-list-item-checkbox'><span class='tasks-list-text'></span>";
    // the reading view leaves the attribute of an open task empty
    li.setAttribute("data-task", character === " " ? "" : character);
    const line = editor.appendChild(doc.createElement("div"));
    line.className = "HyperMD-task-line";
    line.innerHTML = "<span class='cm-formatting-list'></span><label><input class='task-list-item-checkbox'></label><span class='cm-list-1'></span>";
    line.setAttribute("data-task", character);
  }
  return doc;
}

/** All rules of the document that match the element. */
function rulesFor(doc: Document, element: Element): string {
  const sheet = defined(doc.styleSheets[0], "style sheet");
  return Array.from(sheet.cssRules).filter(rule => element.matches(invalid<CSSStyleRule>(rule).selectorText ?? "none")).map(rule => rule.cssText).join("\n");
}

const all = (doc: Document, selector: string): Element[] => Array.from(doc.querySelectorAll(selector));

describe("02.10.css.generate.test.ts", () => {
  describe("Testing parameters of function 'generateCss'", () => {
    it.each([null, undefined, 5, {}, { statuses: null }, { statuses: [null, 5, {}] }])("returns no rules for %j", value => {
      expect(generateCss(invalid<StatusDisplaySettings>(value))).toBe("");
    });
  });

  afterAll(() => {
    document.head.replaceChildren();
    document.body.replaceChildren();
  });

  describe("Testing function 'generateCss'", () => {
    it("returns no rules for no statuses", () => { expect(css()).toBe(""); });
    it("shows the symbol of a status", () => {
      expect(css({ status: "-", symbol: "❌" })).toContain("content: \"❌\";");
    });
    it("leaves the checkbox alone if no symbol, color or border is set", () => {
      expect(css({ status: "*" })).not.toContain("checkbox");
    });
    it("reaches exactly the checkboxes of the status, in both views", () => {
      const doc = page(css({ status: "*", symbol: "⭐", borderWidth: "2" }), "*", "x");
      expect(all(doc, ".task-list-item-checkbox").map(box => rulesFor(doc, box).includes("border-width: 2px")))
        .toEqual([true, false, true, false]);
    });
    it("reaches open tasks in both views", () => {
      const doc = page(css({ status: " ", borderColor: "red" }), " ");
      expect(all(doc, ".task-list-item-checkbox").map(box => rulesFor(doc, box).includes("border-color: red"))).toEqual([true, true]);
    });
    it("applies x to X as well", () => {
      const doc = page(css({ status: "x", borderColor: "red" }), "X");
      expect(all(doc, ".task-list-item-checkbox").map(box => rulesFor(doc, box).includes("border-color: red"))).toEqual([true, true]);
    });
    it("does not apply x to X if X has a row of its own", () => {
      const doc = page(css({ status: "x", borderColor: "red" }, { status: "X", borderColor: "blue" }), "X");
      expect(all(doc, ".task-list-item-checkbox").map(box => rulesFor(doc, box).includes("border-color: red"))).toEqual([false, false]);
    });
    it.each(["\"", "\\", "]"])("reaches the status character %s", character => {
      const doc = page(css({ status: character, borderColor: "red" }), character);
      expect(all(doc, ".task-list-item-checkbox").map(box => rulesFor(doc, box).includes("border-color: red"))).toEqual([true, true]);
    });
    it("strikes through the text only, not the list marker", () => {
      const doc  = page(css({ status: "-", strikeThrough: true }), "-");
      const mark = (selector: string): boolean => rulesFor(doc, defined(doc.querySelector(selector), selector)).includes("line-through");
      expect([".tasks-list-text", ".cm-list-1", ".cm-formatting-list", "li", ".HyperMD-task-line"].map(mark))
        .toEqual([true, true, false, false, false]);
    });
    it("removes the strike-through of Obsidian if it is off", () => {
      const text = css({ status: "x", strikeThrough: false });
      expect(text).toContain("text-decoration: none");
      expect(text).not.toContain("line-through");
    });
    it("uses the color for the symbol, and for the checkbox if there is no symbol", () => {
      expect(css({ status: "*", symbol: "A", color: "red" })).toContain("color: red;");
      expect(css({ status: "*", color: "red" })).toContain("--checkbox-color: red;");
    });
    it("sets border, border color and radius", () => {
      const text = css({ status: "*", borderWidth: "2", borderColor: "#f00", borderRadius: "4 0" });
      expect(text).toContain("border-style: solid;");
      expect(text).toContain("border-width: 2px;");
      expect(text).toContain("border-color: #f00;");
      expect(text).toContain("border-radius: 4px 0px;");
    });
    it("hides the border of a symbol only if no border is set", () => {
      expect(css({ status: "*", symbol: "A" })).toContain("border-color: transparent;");
      expect(css({ status: "*", symbol: "A", borderWidth: "2" })).toContain("border-color: var(--checkbox-border-color);");
    });
    it("ignores invalid values, so that they cannot break out of a rule", () => {
      expect(css({ status: "*", color: "red; } body { display: none", borderWidth: "x", borderRadius: "}" })).not.toMatch(/body|x;|\}\}/);
    });
    it("ignores a status with an invalid character", () => { expect(css({ status: "xx", symbol: "A" })).toBe(""); });
    it("treats fields that are no text as empty, e.g. after a manual change of data.json", () => {
      expect(css({ status: "*", symbol: invalid<string>(5), color: invalid<string>(null) })).not.toContain("content");
    });
    it("uses the first of two rows with the same character", () => {
      expect(css({ status: "*", symbol: "A" }, { status: "*", symbol: "B" })).not.toContain("\"B\"");
    });
    it("adds the font of the done date only if it is switched on", () => {
      expect(generateCss({ statuses: [], doneDateCheckMark: true })).toContain("unicode-range: U+2705;");
      expect(css()).not.toContain("@font-face");
    });
    it("generates CSS that a browser can read completely", () => {
      const text = generateCss(createDefaultSettings());
      const doc  = page(text);
      expect(defined(doc.styleSheets[0], "style sheet").cssRules).toHaveLength(text.split("}\n").length - 1);
    });
  });
});
