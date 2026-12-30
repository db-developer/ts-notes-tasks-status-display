/**
 * Texts in English and German.
 *
 *//*
 *  src/test/03.00.i18n.test.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import { RESOURCES } from "../lib/i18n";

describe("03.00.i18n.test.ts", () => {
  describe("Testing the languages", () => {
    it("offers English and German", () => { expect(Object.keys(RESOURCES)).toEqual(["en", "de"]); });
    it.each(Object.entries(RESOURCES))("has no empty text in '%s'", (_language, texts) => {
      expect(Object.values(texts).filter(text => text.trim() === "")).toEqual([]);
    });
    it("has the same keys in both languages", () => {
      expect(Object.keys(RESOURCES["de"] ?? {}).sort()).toEqual(Object.keys(RESOURCES["en"] ?? {}).sort());
    });
  });
});
