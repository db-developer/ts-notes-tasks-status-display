/**
 * Stage 1: the libraries the plugin bundles are installed.
 *
 *//*
 *  src/test/00.10.preconditions.test.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #2 Set up build, tests and CI
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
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
