/**
 *  src/test/01.00.settings.test.ts: ts-notes-tasks-status-display
 *
 *  Default settings.
 *
 *//*
 *  Issues:
 *  - #3 Generate the CSS from the settings
 *  - #8 Select colors and units in the status dialog instead of typing them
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
import      { createDefaultSettings,
              createStatus  } from "../lib/settings";
import      { invalid       } from "./helpers";
import type { StatusDisplay } from "../lib/settings";

describe("01.00.settings.test.ts", () => {
  describe("Testing function 'createDefaultSettings'", () => {
    it("returns [ ] unchanged, [x] as a check mark and [-] as a cross", () => {
      expect(createDefaultSettings().statuses.map(s => [s.status, s.symbol, s.strikethrough]))
        .toEqual([[" ", "", false], ["x", "✔️", true], ["-", "❌", true]]);
    });

    it("leaves the done date as Tasks shows it", () => {
      expect(createDefaultSettings().donedatecheckmark).toBe(false);
    });

    it("returns a new object on every call, so that changes never reach the defaults", () => {
      const first = createDefaultSettings();
      first.statuses.pop();
      expect(createDefaultSettings().statuses).toHaveLength(3);
    });
  });

  describe("Testing parameters of function 'createStatus'", () => {
    it.each([null, undefined])("returns a status with empty fields for %s (#14)", value => {
      expect(createStatus(invalid<Partial<StatusDisplay>>(value))).toEqual(createStatus());
    });
  });

  describe("Testing function 'createStatus'", () => {
    it("returns a status with empty fields", () => {
      expect(createStatus()).toEqual({
        status: "", name: "", symbol: "", strikethrough: false,
        color: "", coloropacity: 100, borderWidth: "", borderColor: "", borderopacity: 100, borderRadius: ""
      });
    });

    it("takes over the given fields", () => {
      expect(createStatus({ status: "*", symbol: "⭐" })).toMatchObject({ status: "*", symbol: "⭐", name: "" });
    });
  });
});
