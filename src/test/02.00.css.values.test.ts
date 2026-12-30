/**
 * Values of the settings on their way into the CSS.
 *
 *//*
 *  src/test/02.00.css.values.test.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #3 Generate the CSS from the settings
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import { cssColor,
         cssRadius,
         cssSize,
         cssString,
         isStatusCharacter } from "../lib/css/values";
import { invalid           } from "./helpers";

const NOT_A_STRING = [null, undefined, 5, {}];

describe("02.00.css.values.test.ts", () => {
  describe("Testing parameters", () => {
    it.each(NOT_A_STRING)("rejects %s as a value", value => {
      expect(cssColor(invalid<string>(value))).toBeNull();
      expect(cssSize(invalid<string>(value))).toBeNull();
      expect(cssRadius(invalid<string>(value))).toBeNull();
      expect(isStatusCharacter(invalid<string>(value))).toBe(false);
    });
    it.each(NOT_A_STRING)("throws a TypeError for the string %s", value => {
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
    it.each(["#f00", "#ff0000", "#ff000080", "red", "var(--color-red)", " #f00 "])("accepts '%s'", value => {
      expect(cssColor(value)).toBe(value.trim());
    });
    it.each(["", " ", "#ff", "#ggg", "red; }", "url(x)", "var(--a) }", "rgb(1,2,3)"])("rejects '%s'", value => {
      expect(cssColor(value)).toBeNull();
    });
  });

  describe("Testing function 'cssSize'", () => {
    it.each([["2", "2px"], ["0", "0px"], ["1.5px", "1.5px"], ["0.2em", "0.2em"], ["1rem", "1rem"], ["50%", "50%"], [" 3px ", "3px"]])("turns '%s' into '%s'", (value, expected) => {
      expect(cssSize(value)).toBe(expected);
    });
    it.each(["", "-1px", "a", "1 px", "1px;", "1px 2px"])("rejects '%s'", value => { expect(cssSize(value)).toBeNull(); });
  });

  describe("Testing function 'cssRadius'", () => {
    it.each([["4", "4px"], ["4px 0 0 4px", "4px 0px 0px 4px"], ["50%", "50%"]])("turns '%s' into '%s'", (value, expected) => {
      expect(cssRadius(value)).toBe(expected);
    });
    it.each(["", "1 2 3 4 5", "1 a"])("rejects '%s'", value => { expect(cssRadius(value)).toBeNull(); });
  });

  describe("Testing function 'isStatusCharacter'", () => {
    it.each([" ", "x", "*", "\"", "\\", "]", "✓"])("accepts '%s'", value => { expect(isStatusCharacter(value)).toBe(true); });
    it.each(["", "xx", "\n", "\t", "\r"])("rejects %j", value => { expect(isStatusCharacter(value)).toBe(false); });
  });
});
