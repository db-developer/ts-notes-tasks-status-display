/**
 *  src/test/00.10.preconditions.test.ts: ts-notes-tasks-status-display
 *
 *  Stage 1: the libraries the plugin bundles are installed.
 *
 *//*
 *  Issues:
 *  - #2 Set up build, tests and CI
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
import { existsSync } from "node:fs";
import   path         from "node:path";

describe("00.10.preconditions.test.ts", () => {
  describe("Testing required libraries", () => {
    it.each(["ts-obsidian-i18n", "ts-obsidian-plugin", "ts-obsidian-ui-settings"])("finds '%s'", name => {
      expect(existsSync(path.resolve(process.cwd(), "node_modules", name, "package.json")), `Missing library '${name}'`).toBe(true);
    });
  });
});
