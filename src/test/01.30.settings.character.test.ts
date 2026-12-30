/**
 *  src/test/01.30.settings.character.test.ts: ts-notes-tasks-status-display
 *
 *  Characters as the user sees them: an emoji counts as one.
 *
 *//*
 *  Issues:
 *  - #7 Code review before the first release
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
import { typedCharacter } from "../lib/settings/character";
import { invalid        } from "./helpers";

// Emojis that consist of 1, 2, 4, 4 and 8 UTF-16 units.
const EMOJIS = ["\u274c", "\u26a0\ufe0f", "\u{1f1e9}\u{1f1ea}", "\u{1f44d}\u{1f3fd}", "\u{1f468}\u200d\u{1f469}\u200d\u{1f467}"];

describe("01.30.settings.character.test.ts", () => {
  describe("Testing parameters of function 'typedCharacter'", () => {
    it.each([null, undefined, 5, {}])("returns an empty text for the text %s (#7)", value => {
      expect(typedCharacter(invalid<string>(value), 1)).toBe("");
    });

    it.each([null, undefined])("takes the end of the text for the caret %s (#7)", value => {
      expect(typedCharacter("ab", invalid<number>(value))).toBe("b");
    });
  });

  describe("Testing function 'typedCharacter'", () => {
    it("returns an empty text for an empty text (#7)", () => { expect(typedCharacter("", 0)).toBe(""); });

    it.each(["x", " ", "a\u0308", ...EMOJIS])("keeps '%s' as one character (#7)", value => {
      expect(typedCharacter(value, value.length)).toBe(value);
    });

    it.each(EMOJIS)("replaces the old character by '%s' behind it (#7)", value => {
      expect(typedCharacter(`x${value}`, value.length + 1)).toBe(value);
    });

    it.each(EMOJIS)("replaces the old character by '%s' in front of it (#7)", value => {
      expect(typedCharacter(`${value}x`, value.length)).toBe(value);
    });

    it("keeps the last one of several characters (#7)", () => { expect(typedCharacter("abc", 3)).toBe("c"); });

    it("takes the last character if there is none in front of the caret (#7)", () => { expect(typedCharacter("abc", 0)).toBe("c"); });
  });
});
