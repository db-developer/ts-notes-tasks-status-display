/**
 *  src/test/04.00.settings.check.test.ts: ts-notes-tasks-status-display
 *
 *  Checks of a row before it is saved.
 *
 *//*
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *  - #8 Select colors and units in the status dialog instead of typing them
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
import      { checkStatus,
              createStatus  } from "../lib/settings";
import      { invalid       } from "./helpers";
import type { StatusDisplay } from "../lib/settings";

const check = (fields: Partial<StatusDisplay>, others: string[] = []): ReturnType<typeof checkStatus> =>
  checkStatus(createStatus({ status: "*", ...fields }), others);

describe("04.00.settings.check.test.ts", () => {
  describe("Testing parameters of function 'checkStatus'", () => {
    it.each([null, undefined])("throws a TypeError for the status %s", value => {
      expect(() => checkStatus(invalid<StatusDisplay>(value), [])).toThrow(TypeError);
    });

    it.each([null, undefined])("throws a TypeError for the other characters %s", value => {
      expect(() => checkStatus(createStatus(), invalid<string[]>(value))).toThrow(TypeError);
    });
  });

  describe("Testing function 'checkStatus'", () => {
    it("accepts a row with empty fields", () => { expect(check({})).toEqual({}); });

    it("accepts a completely filled row", () => {
      expect(check({ symbol: "⭐", color: "color-red", borderWidth: "2px", borderColor: "#ff0000", borderRadius: "50%" }, ["x"])).toEqual({});
    });

    it.each(["", "xx", "🔥"])("reports the status character '%s'", status => {
      expect(check({ status })).toEqual({ status: "problem.status.character" });
    });

    it("reports a character that is already in the table", () => { expect(check({}, ["x", "*"])).toEqual({ status: "problem.status.duplicate" }); });

    it("reports every invalid value by its field", () => {
      expect(check({ borderWidth: "apx", borderRadius: "1.5px" })).toEqual({ borderWidth: "problem.size", borderRadius: "problem.size" });
    });

    it("reports a percentage for the border width (#8)", () => {
      expect(check({ borderWidth: "10%", borderRadius: "10%" })).toEqual({ borderWidth: "problem.size" });
    });
  });
});
