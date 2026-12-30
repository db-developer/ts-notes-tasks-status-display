/**
 *  src/test/03.00.i18n.test.ts: ts-notes-tasks-status-display
 *
 *  Texts in English and German.
 *
 *//*
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *  - #9 Offer more colors of the theme, with translated names
 *  - #29 Ask Obsidian for its language instead of reading the local storage
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
import { I18N,
         RESOURCES   } from "../lib/i18n";
import { COLORNAMES  } from "../lib/settings";
import { setLanguage } from "./__mocks__/obsidian";

describe("03.00.i18n.test.ts", () => {
  describe("Testing the languages", () => {
    it("offers English and German", () => { expect(Object.keys(RESOURCES)).toEqual(["en", "de"]); });

    it.each(Object.entries(RESOURCES))("has no empty text in '%s'", (_language, texts) => {
      expect(Object.values(texts).filter(text => text.trim() === "")).toEqual([]);
    });

    it.each(Object.entries(RESOURCES))("names every color, and no two alike, in '%s' (#9)", (_language, texts) => {
      const names = COLORNAMES.map(name => texts[`color.${name}`]);
      expect(names.every(name => /^\S+: \S+$/.test(name))).toBe(true);
      expect(new Set(names).size).toBe(COLORNAMES.length);
    });

    it("has the same keys in both languages", () => {
      expect(Object.keys(RESOURCES["de"] ?? {}).sort()).toEqual(Object.keys(RESOURCES["en"] ?? {}).sort());
    });
  });

  describe("Testing the language of Obsidian", () => {
    afterEach(() => { setLanguage(); });

    it.each([
      ["en",    "Remove"   ],
      ["de",    "Entfernen"],
      ["de-AT", "Entfernen"],
      ["fr",    "Remove"   ]
    ])("follows '%s' (#29)",(language, expected) => {
      setLanguage(language);
      expect(I18N("button.remove")).toBe(expected);
    });
  });
});
