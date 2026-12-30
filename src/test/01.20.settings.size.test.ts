/**
 *  src/test/01.20.settings.size.test.ts: ts-notes-tasks-status-display
 *
 *  Sizes as the settings store them: a whole number and a unit.
 *
 *//*
 *  Issues:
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
import      { BORDERUNITS,
              RADIUSUNITS,
              toSize   } from "../lib/settings/size";
import      { invalid  } from "./helpers";
import type { SizeUnit } from "../lib/settings/size";

describe("01.20.settings.size.test.ts", () => {
  describe("Testing parameters of function 'toSize'", () => {
    it.each([null, undefined, 5, {}])("rejects %s as a value (#8)", value => {
      expect(toSize(invalid<string>(value), BORDERUNITS)).toBeNull();
    });

    it.each([null, undefined])("throws a TypeError for the units %s (#8)", value => {
      expect(() => toSize("2px", invalid<SizeUnit[]>(value))).toThrow(TypeError);
    });
  });

  describe("Testing function 'toSize'", () => {
    it("offers px first, and % for the corner radius only (#8)", () => {
      expect([BORDERUNITS, RADIUSUNITS]).toEqual([["px", "em", "rem"], ["px", "em", "rem", "%"]]);
    });

    it.each([["0px", "0", "px"], ["2px", "2", "px"], ["1em", "1", "em"], ["12rem", "12", "rem"], ["50%", "50", "%"]])("splits '%s' (#8)", (value, amount, unit) => {
      expect(toSize(value, RADIUSUNITS)).toEqual({ amount, unit });
    });

    it("rejects a unit that is not permitted (#8)", () => { expect(toSize("10%", BORDERUNITS)).toBeNull(); });

    it.each(["", "2", "px", "1.5px", "-1px", "apx", "2 px", "2px;", "2px 3px"])("rejects '%s' (#8)", value => {
      expect(toSize(value, RADIUSUNITS)).toBeNull();
    });
  });
});
