/**
 *  src/test/01.10.settings.color.test.ts: ts-notes-tasks-status-display
 *
 *  Colors and opacities as the settings store them.
 *
 *//*
 *  Issues:
 *  - #8 Select colors and units in the status dialog instead of typing them
 *  - #9 Offer more colors of the theme, with translated names
 *  - #14 The color picker shows black for theme colors in other forms than rgb()
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
import { COLORNAMES,
         isOpacity,
         rgbToHex,
         toColor,
         toHexByte,
         toHexColor } from "../lib/settings/color";
import { invalid    } from "./helpers";

const NOTASTRING = [null, undefined, 5, {}];

describe("01.10.settings.color.test.ts", () => {
  describe("Testing parameters", () => {
    it.each(NOTASTRING)("rejects %s as a color (#8)", value => {
      expect(toColor(value)).toBeNull();
      expect(toHexColor(invalid<string>(value))).toBeNull();
      expect(rgbToHex(invalid<string>(value))).toBeNull();
    });

    it.each([[null, "null"], [undefined, "undefined"], ["5", "5"], [{}, "[object Object]"]])("throws a TypeError for %s as a byte (#8)", (value, text) => {
      expect(() => toHexByte(invalid<number>(value))).toThrow(new TypeError(`toHexByte: expected a number, got ${text}`));
    });
  });

  describe("Testing function 'toHexColor'", () => {
    it.each([["#ff0000", "#ff0000"], ["#AA55fF", "#aa55ff"]])("turns '%s' into '%s' (#8)", (value, expected) => {
      expect(toHexColor(value)).toBe(expected);
    });

    it.each(["", "#", "#f00", "#f00f", "#ff000", "#ff00000", "#ff000080", "#gg0000", "ff0000", " #ff0000", "#ff0000;"])("rejects '%s' (#8)", value => {
      expect(toHexColor(value)).toBeNull();
    });
  });

  describe("Testing function 'toColor'", () => {
    it("knows the colors of Obsidian that can be selected (#9)", () => {
      expect(COLORNAMES).toEqual([
        "color-red", "color-orange", "color-yellow", "color-green", "color-cyan", "color-blue", "color-purple", "color-pink",
        "interactive-accent",
        "text-normal", "text-muted", "text-faint", "text-accent", "text-success", "text-warning", "text-error",
        "checkbox-color", "checkbox-border-color",
        "background-modifier-border"
      ]);
      expect(COLORNAMES.map(toColor)).toEqual(COLORNAMES);
    });

    it("accepts an empty color and a hash value (#8)", () => { expect([toColor(""), toColor("#AA5500")]).toEqual(["", "#aa5500"]); });
    it.each(["kackbraun", "tomato", "var(--color-red)", "color-red; }", " "])("rejects '%s' (#8)", value => { expect(toColor(value)).toBeNull(); });
    it.each(["red", "Color-Red", "scrollbar-bg", "--color-red"])("rejects '%s', which cannot be selected (#9)", value => { expect(toColor(value)).toBeNull(); });
  });

  describe("Testing function 'isOpacity'", () => {
    it.each([0, 40, 100])("accepts %s (#8)", value => { expect(isOpacity(value)).toBe(true); });
    it.each([-1, 101, 0.5, NaN, Infinity, "40", null, undefined])("rejects %s (#8)", value => { expect(isOpacity(value)).toBe(false); });
  });

  describe("Testing function 'toHexByte'", () => {
    it.each([[0, "00"], [15, "0f"], [16, "10"], [255, "ff"]])("turns %s into '%s' (#8)", (value, expected) => { expect(toHexByte(value)).toBe(expected); });

    it.each([-1, 256, 0.5, NaN, Infinity])("throws a RangeError for %s (#8)", value => {
      expect(() => toHexByte(value)).toThrow(new RangeError(`toHexByte: expected a whole number from 0 to 255, got ${value}`));
    });
  });

  describe("Testing function 'rgbToHex'", () => {
    it.each([["rgb(251, 70, 76)", "#fb464c"], ["rgb(0, 0, 0)", "#000000"]])("turns '%s' into '%s' (#8)", (value, expected) => {
      expect(rgbToHex(value)).toBe(expected);
    });

    it.each([["rgba(1, 2, 3, 0.5)", "#010203"], ["rgba(251, 70, 76, 0)", "#fb464c"]])("leaves the transparency of '%s' out: '%s' (#14)", (value, expected) => {
      expect(rgbToHex(value)).toBe(expected);
    });

    it.each(["", "red", "rgb(1, 2)", "rgb(256, 0, 0)", "rgba(1, 2, 3, x)", "color(srgb 1 0 0)", "oklch(0.6 0.1 20)"])("rejects '%s' (#8)", value => {
      expect(rgbToHex(value)).toBeNull();
    });
  });
});
