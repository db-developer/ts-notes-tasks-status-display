/**
 *  src/test/02.00.css.values.test.ts: ts-notes-tasks-status-display
 *
 *  Values of the settings on their way into the CSS.
 *
 *//*
 *  Issues:
 *  - #3 Generate the CSS from the settings
 *  - #8 Select colors and units in the status dialog instead of typing them
 *  - #9 Offer more colors of the theme, with translated names
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
import      { cssColor,
              cssSize,
              cssString,
              isStatusCharacter } from "../lib/css/values";
import      { RADIUSUNITS       } from "../lib/settings/size";
import      { invalid           } from "./helpers";
import type { Color             } from "../lib/settings/color";

const NOTASTRING = [null, undefined, 5, {}];

describe("02.00.css.values.test.ts", () => {
  describe("Testing parameters", () => {
    it.each(NOTASTRING)("rejects %s as a value", value => {
      expect(cssColor(invalid<Color>(value), 100)).toBeNull();
      expect(cssSize(invalid<string>(value), RADIUSUNITS)).toBeNull();
      expect(isStatusCharacter(invalid<string>(value))).toBe(false);
    });

    it.each([null, undefined, -1, 101, 0.5, "40"])("treats the opacity %s as 100 % (#8)", value => {
      expect(cssColor("#ff0000", invalid<number>(value))).toBe("#ff0000");
    });

    it.each(NOTASTRING)("throws a TypeError for the string %s", value => {
      expect(() => cssString(invalid<string>(value))).toThrow(TypeError);
    });
  });

  describe("Testing function 'cssString'", () => {
    it("quotes the text", () => { expect(cssString("a")).toBe("\"a\""); });
    it("escapes quotes and backslashes", () => { expect(cssString("\"\\")).toBe("\"\\22 \\5c \""); });
    it("escapes line breaks and other control characters", () => { expect(cssString("a\nb\u0000")).toBe("\"a\\a b\\fffd \""); });
    it("keeps emojis", () => { expect(cssString("✔️❌")).toBe("\"✔️❌\""); });
  });

  describe("Testing function 'cssColor'", () => {
    it.each<Color>(["color-red", "interactive-accent", "text-success", "checkbox-border-color", "background-modifier-border"])("uses the variable of the color '%s' (#9)", color => {
      expect([cssColor(color, 100), cssColor(color, 40)]).toEqual([`var(--${color})`, `color-mix(in srgb, var(--${color}) 40%, transparent)`]);
    });

    it("keeps a color with full opacity; a color of Obsidian follows the theme (#8)", () => {
      expect([cssColor("#AA5500", 100), cssColor("color-red", 100)]).toEqual(["#aa5500", "var(--color-red)"]);
    });

    it.each([[0, "#ff000000"], [2, "#ff000005"], [40, "#ff000066"], [99, "#ff0000fc"]])("adds %s % opacity to a hash value: %s (#8)", (opacity, expected) => {
      expect(cssColor("#ff0000", opacity)).toBe(expected);
    });

    it.each([0, 40])("mixes a color of Obsidian with %s % opacity (#8)", opacity => {
      expect(cssColor("color-blue", opacity)).toBe(`color-mix(in srgb, var(--color-blue) ${opacity}%, transparent)`);
    });

    it.each(["", "kackbraun", "tomato", "#f00", "red; }", "url(x)"])("returns null for '%s' (#8)", value => {
      expect(cssColor(invalid<Color>(value), 100)).toBeNull();
    });
  });

  describe("Testing function 'cssSize'", () => {
    it.each(["0px", "2px", "1em", "1rem", "50%"])("keeps '%s'", value => { expect(cssSize(value, RADIUSUNITS)).toBe(value); });
    it.each(["", "2", "-1px", "1.5px", "1px;", "1px 2px"])("rejects '%s'", value => { expect(cssSize(value, RADIUSUNITS)).toBeNull(); });
  });

  describe("Testing function 'isStatusCharacter'", () => {
    it.each([" ", "x", "*", "\"", "\\", "]", "✓", "\u26a0"])("accepts '%s'", value => { expect(isStatusCharacter(value)).toBe(true); });
    it.each(["", "xx", "\n", "\t", "\r"])("rejects %j", value => { expect(isStatusCharacter(value)).toBe(false); });

    it.each(["🔥", "\u26a0\ufe0f", "\ud83d"])("rejects '%s', which Obsidian does not accept between the brackets (#8)", value => {
      expect(isStatusCharacter(value)).toBe(false);
    });
  });
});
