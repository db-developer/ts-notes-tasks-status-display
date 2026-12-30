/**
 * Default settings.
 *
 *//*
 *  src/test/01.00.settings.test.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #3 Generate the CSS from the settings
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import { createDefaultSettings,
         createStatus } from "../lib/settings";

describe("01.00.settings.test.ts", () => {
  describe("Testing function 'createDefaultSettings'", () => {
    it("returns [ ] unchanged, [x] as a check mark and [-] as a cross", () => {
      expect(createDefaultSettings().statuses.map(s => [s.status, s.symbol, s.strikeThrough]))
        .toEqual([[" ", "", false], ["x", "✔️", true], ["-", "❌", true]]);
    });
    it("switches the check mark of the done date on", () => {
      expect(createDefaultSettings().doneDateCheckMark).toBe(true);
    });
    it("returns a new object on every call, so that changes never reach the defaults", () => {
      const first = createDefaultSettings();
      first.statuses.pop();
      expect(createDefaultSettings().statuses).toHaveLength(3);
    });
  });

  describe("Testing function 'createStatus'", () => {
    it("returns a status with empty fields", () => {
      expect(createStatus()).toEqual({
        status: "", name: "", symbol: "", strikeThrough: false,
        color: "", borderWidth: "", borderColor: "", borderRadius: ""
      });
    });
    it("takes over the given fields", () => {
      expect(createStatus({ status: "*", symbol: "⭐" })).toMatchObject({ status: "*", symbol: "⭐", name: "" });
    });
  });
});
