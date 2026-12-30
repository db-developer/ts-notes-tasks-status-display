/**
 * The plugin in the life cycle of Obsidian.
 *
 *//*
 *  src/test/06.00.plugin.test.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import { App,
         PluginManifest          } from "obsidian";
import { StatusDisplayPlugin     } from "../lib/plugin";
import { StatusDisplaySettingTab } from "../lib/ui";
import { defined,
         invalid                 } from "./helpers";

class FakeSheet { text = ""; replaceSync(text: string): void { this.text = text; } }
type Listener = (win: { doc: Document }) => void;

const fakeDocument = (): Document => invalid<Document>({ defaultView: { CSSStyleSheet: FakeSheet }, adoptedStyleSheets: [] });
const texts        = (doc: Document): string[] => doc.adoptedStyleSheets.map(sheet => invalid<FakeSheet>(sheet).text);

function setup(data: unknown = null): { plugin: StatusDisplayPlugin; main: Document; popout: Document; fire: (name: string, doc: Document) => void } {
  const listeners = new Map<string, Listener>(), main = fakeDocument(), popout = fakeDocument();
  const leaf = (doc: Document): unknown => ({ view: { containerEl: { ownerDocument: doc } } });
  const app = invalid<App>({
    vault: { getConfig: () => null },
    workspace: {
      on: (name: string, listener: Listener) => { listeners.set(name, listener); return name; },
      iterateAllLeaves: (callback: (leaf: unknown) => void) => { [main, main, popout].forEach(doc => callback(leaf(doc))); }
    }
  });
  const plugin = new StatusDisplayPlugin(app, invalid<PluginManifest>({}));
  invalid<{ data: unknown }>(plugin).data = data;
  return { plugin, main, popout, fire: (name, doc) => defined(listeners.get(name), name)({ doc }) };
}

describe("06.00.plugin.test.ts", () => {
  describe("Testing class 'StatusDisplayPlugin'", () => {
    it("starts with the default settings", async () => {
      const { plugin } = setup();
      await plugin.onload();
      expect(plugin.settings).toEqual(plugin.getDefaultSettings());
    });
    it("adds its CSS to all open windows, and its settings page", async () => {
      const { plugin, main, popout } = setup();
      await plugin.onload();
      expect([main, popout].map(doc => texts(doc).length)).toEqual([1, 1]);
      expect(texts(main)[0]).toContain("content: \"❌\"");
      expect(invalid<{ tabs: unknown[] }>(plugin).tabs[0]).toBeInstanceOf(StatusDisplaySettingTab);
    });
    it("uses the saved settings", async () => {
      const { plugin, main } = setup({ statuses: [], doneDateCheckMark: false });
      await plugin.onload();
      expect(texts(main)).toEqual([""]);
    });
    it("follows windows that open and close", async () => {
      const { plugin, fire } = setup(), doc = fakeDocument();
      await plugin.onload();
      fire("window-open", doc);
      expect(doc.adoptedStyleSheets).toHaveLength(1);
      fire("window-close", doc);
      expect(doc.adoptedStyleSheets).toHaveLength(0);
    });
    it("applies changed settings at once", async () => {
      const { plugin, main } = setup();
      await plugin.onload();
      plugin.settings.statuses = [];
      plugin.settings.doneDateCheckMark = false;
      await plugin.saveSettings();
      expect(texts(main)).toEqual([""]);
    });
    it("applies settings that were changed outside of Obsidian", async () => {
      const { plugin, main } = setup();
      await plugin.onload();
      invalid<{ data: unknown }>(plugin).data = { statuses: [], doneDateCheckMark: false };
      await plugin.onExternalSettingsChange();
      expect(texts(main)).toEqual([""]);
    });
    it("removes its CSS when it is unloaded", async () => {
      const { plugin, main, popout } = setup();
      await plugin.onload();
      plugin.onunload();
      expect([main, popout].map(texts)).toEqual([[], []]);
    });
  });

  describe("Testing class 'StatusDisplaySettingTab'", () => {
    it("shows the tabs for the statuses and the done date", async () => {
      const { plugin } = setup();
      await plugin.onload();
      const tab = new StatusDisplaySettingTab(plugin.app, plugin, () => undefined);
      tab.display();
      expect(Array.from(tab.containerEl.querySelectorAll(".plugin-settings-subtab-nav-tab-name"), el => el.textContent)).toEqual(["Statuses", "Done date"]);
      expect(tab.containerEl.querySelectorAll("tbody tr")).toHaveLength(3);
    });
    it("adds the CSS to its window, which can be a window of its own", async () => {
      const { plugin } = setup(), doc = fakeDocument();
      await plugin.onload();
      const tab = defined(invalid<{ tabs: StatusDisplaySettingTab[] }>(plugin).tabs[0], "settings page");
      Object.defineProperty(tab.containerEl, "ownerDocument", { value: doc });
      tab.display();
      tab.display();
      expect(texts(doc)).toHaveLength(1);
      expect(texts(doc)[0]).toContain("content: \"❌\"");
    });
  });
});
