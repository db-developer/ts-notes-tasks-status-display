/**
 * The entry point exports the plugin class.
 *
 *//*
 *  src/test/90.00.main.test.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #2 Set up build, tests and CI
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import   main                  from "../lib/main";
import { StatusDisplayPlugin } from "../lib/plugin";

describe("90.00.main.test.ts", () => {
  describe("Testing the default export of 'main.ts'", () => {
    it("is the plugin class", () => {
      expect(main).toBe(StatusDisplayPlugin);
    });
  });
});
