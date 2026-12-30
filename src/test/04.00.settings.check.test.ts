/**
 * Checks of a row before it is saved.
 *
 *//*
 *  src/test/04.00.settings.check.test.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import { checkStatus,
         createStatus       } from "../lib/settings";
import { invalid            } from "./helpers";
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
      expect(check({ symbol: "⭐", color: "red", borderWidth: "2", borderColor: "#f00", borderRadius: "4 0" }, ["x"])).toEqual({});
    });
    it("reports a missing or too long status character", () => {
      expect([check({ status: "" }), check({ status: "xx" })]).toEqual([{ status: "problem.status.character" }, { status: "problem.status.character" }]);
    });
    it("reports a character that is already in the table", () => { expect(check({}, ["x", "*"])).toEqual({ status: "problem.status.duplicate" }); });
    it("reports every invalid value by its field", () => {
      expect(check({ color: "#x", borderWidth: "a", borderColor: "1", borderRadius: "b" }))
        .toEqual({ color: "problem.color", borderWidth: "problem.border.width", borderColor: "problem.border.color", borderRadius: "problem.border.radius" });
    });
  });
});
