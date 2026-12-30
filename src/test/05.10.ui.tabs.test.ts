/**
 *  src/test/05.10.ui.tabs.test.ts: ts-notes-tasks-status-display
 *
 *  The tabs of the settings page.
 *
 *//*
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
import      { Modal                       } from "obsidian";
import type { PluginSettingsRenderContext } from "ts-obsidian-ui-settings";
import      { createDefaultSettings       } from "../lib/settings";
import      { DoneDateSubTab              } from "../lib/ui/DoneDateSubTab";
import      { StatusesSubTab              } from "../lib/ui/StatusesSubTab";
import      { notices                     } from "./__mocks__/obsidian";
import      { defined,
              invalid                     } from "./helpers";
import type { StatusDisplaySettings       } from "../lib/settings";

type Context = PluginSettingsRenderContext<StatusDisplaySettings> & { saves: number };

function context(saveSettings?: () => Promise<void>): Context {
  const result = {
    containerEl: document.createElement("div"), settings: createDefaultSettings(), saves: 0,
    plugin: invalid<Context["plugin"]>({ app: {} }),
    saveSettings: saveSettings ?? (async () => { result.saves++; })
  };

  return result;
}

const settled = (): Promise<void> => new Promise(resolve => { setTimeout(resolve, 0); });
const rows    = (ctx: Context): HTMLElement[] => Array.from(ctx.containerEl.querySelectorAll<HTMLElement>("tbody tr"));
const icon    = (row: HTMLElement | undefined, name: string): HTMLElement => defined(row?.querySelector<HTMLElement>(`[data-icon='${name}']`), name);
const dialog  = (): Modal => defined(invalid<{ last: Modal | null }>(Modal).last, "dialog");

function saveDialog(status: string): void {
  const input = defined(dialog().contentEl.querySelector("input"), "input");
  input.value = status;
  input.dispatchEvent(new Event("input"));

  dialog().close();
}

describe("05.10.ui.tabs.test.ts", () => {
  beforeEach(() => { notices.length = 0; });
  afterEach(() => { document.body.replaceChildren(); });

  describe("Testing class 'StatusesSubTab'", () => {
    it("has a header", () => { expect(new StatusesSubTab().header).toBe("Statuses"); });

    it("shows the status on the left and its display on the right", () => {
      const ctx = context();
      new StatusesSubTab().render(ctx);

      expect(rows(ctx).map(row => row.querySelector("code")?.textContent)).toEqual(["[ ]", "[x]", "[-]"]);
      expect(rows(ctx).map(row => row.querySelector(".tasks-list-text")?.textContent)).toEqual(["Todo", "Done", "Cancelled"]);
    });

    it("builds the display like a task in a note, so that the generated CSS applies", () => {
      const ctx = context();
      new StatusesSubTab().render(ctx);

      const items = Array.from(ctx.containerEl.querySelectorAll(".markdown-rendered li.task-list-item"));
      expect(items.map(item => item.getAttribute("data-task"))).toEqual([" ", "x", "-"]);
      expect(items.map(item => item.querySelector<HTMLInputElement>("input.task-list-item-checkbox")?.checked)).toEqual([false, true, true]);
    });

    it("shows an example text for a status without a name", () => {
      const ctx = context();
      defined(ctx.settings.statuses[0], "first status").name = "";

      new StatusesSubTab().render(ctx);

      expect(rows(ctx)[0]?.querySelector(".tasks-list-text")?.textContent).toBe("Example");
    });

    it("adds a row", async () => {
      const ctx = context();
      new StatusesSubTab().render(ctx);

      defined(ctx.containerEl.querySelector("button"), "add button").click();
      saveDialog("*");
      await settled();

      expect(ctx.settings.statuses.map(s => s.status)).toEqual([" ", "x", "-", "*"]);
      expect(ctx.saves).toBe(1);
      expect(rows(ctx)).toHaveLength(4);
    });

    it("edits a row; its own character is no duplicate", async () => {
      const ctx = context();
      new StatusesSubTab().render(ctx);

      icon(rows(ctx)[1], "pencil").click();
      saveDialog("x");
      icon(rows(ctx)[2], "pencil").click();
      saveDialog("/");
      await settled();

      expect(ctx.settings.statuses.map(s => s.status)).toEqual([" ", "x", "/"]);
      expect(ctx.saves).toBe(2);
    });

    it("rejects the character of another row", () => {
      const ctx = context();
      new StatusesSubTab().render(ctx);

      icon(rows(ctx)[2], "pencil").click();
      saveDialog("x");

      expect(ctx.settings.statuses.map(s => s.status)).toEqual([" ", "x", "-"]);
    });

    it("adds no row when the dialog is left with Escape", async () => {
      const ctx = context();
      new StatusesSubTab().render(ctx);

      defined(ctx.containerEl.querySelector("button"), "add button").click();
      dialog().contentEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
      await settled();

      expect([ctx.settings.statuses.length, rows(ctx).length, ctx.saves]).toEqual([3, 3, 0]);
    });

    it("removes a row", async () => {
      const ctx = context();
      new StatusesSubTab().render(ctx);

      icon(rows(ctx)[1], "trash-2").click();
      await settled();

      expect(ctx.settings.statuses.map(s => s.status)).toEqual([" ", "-"]);
      expect(rows(ctx)).toHaveLength(2);
      expect(ctx.saves).toBe(1);
    });

    it.each([new Error("disk full"), "disk full"])("reports a failed save (%s)", async reason => {
      const ctx = context(() => { return Promise.reject(invalid<Error>(reason)); });
      new StatusesSubTab().render(ctx);

      icon(rows(ctx)[1], "trash-2").click();
      await settled();

      expect(notices).toEqual(["Status Display for Tasks: The settings could not be saved. disk full"]);
    });
  });

  describe("Testing class 'DoneDateSubTab'", () => {
    it("has a header", () => { expect(new DoneDateSubTab().header).toBe("Done date"); });

    it("switches the check mark of the done date", async () => {
      const ctx = context();
      new DoneDateSubTab().render(ctx);

      const toggle = defined(ctx.containerEl.querySelector("input"), "toggle");
      expect(toggle.checked).toBe(false);

      toggle.click();
      await settled();

      expect(ctx.settings.donedatecheckmark).toBe(true);
      expect(ctx.saves).toBe(1);
    });
  });
});
