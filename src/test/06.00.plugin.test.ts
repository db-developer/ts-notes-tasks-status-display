/**
 *  src/test/06.00.plugin.test.ts: ts-notes-tasks-status-display
 *
 *  The plugin in the life cycle of Obsidian.
 *
 *//*
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *  - #11 Statuses are not displayed after a start of Obsidian
 *  - #31 Build the settings page with getSettingDefinitions() instead of display()
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
import { App,
         PluginManifest          } from "obsidian";
import { StatusDisplayPlugin     } from "../lib/plugin";
import { createStatus            } from "../lib/settings";
import { StatusDisplaySettingTab } from "../lib/ui";
import { openPage                } from "./__mocks__/obsidian";
import { defined,
         invalid                 } from "./helpers";

class FakeSheet {
  text = "";

  replaceSync(text: string): void { this.text = text; }
}

type Listener = (win: { doc: Document }) => void;

const fakeDocument = (): Document => invalid<Document>({ defaultView: { CSSStyleSheet: FakeSheet }, adoptedStyleSheets: [] });
const texts        = (doc: Document): string[] => doc.adoptedStyleSheets.map(sheet => invalid<FakeSheet>(sheet).text);

// What a test gets to act like Obsidian.
interface Obsidian {
  plugin: StatusDisplayPlugin;
  main:   Document;
  popout: Document;
  // Reports a window that opens or closes.
  fire:   (name: string, doc: Document) => void;
  // Finishes the start of Obsidian: only now the workspace has its tabs.
  finish: () => void;
}

/**
 *  Creates the plugin, either in a running Obsidian or, with `isready` set to
 *  `false`, during its start: then the workspace has no tabs yet.
 */
function setup(data: unknown = null, isready = true): Obsidian {
  const listeners = new Map<string, Listener>(), main = fakeDocument(), popout = fakeDocument();
  const waiting: (() => void)[] = [];
  let documents = isready ? [main, main, popout] : [];
  const leaf = (doc: Document): unknown => ({ view: { containerEl: { ownerDocument: doc } } });

  const app = invalid<App>({
    vault: { getConfig: () => null },
    workspace: {
      on: (name: string, listener: Listener) => {
        listeners.set(name, listener);
        return name;
      },
      iterateAllLeaves: (callback: (leaf: unknown) => void) => { documents.forEach(doc => callback(leaf(doc))); },
      onLayoutReady: (callback: () => void) => {
        if (isready) callback();
        else waiting.push(callback);
      }
    }
  });

  const plugin = new StatusDisplayPlugin(app, invalid<PluginManifest>({ name: "Status Display for Tasks" }));
  invalid<{ data: unknown }>(plugin).data = data;

  return {
    plugin, main, popout,
    fire:   (name, doc) => defined(listeners.get(name), name)({ doc }),
    finish: () => {
      documents = [main, main, popout];
      waiting.forEach(callback => callback());
    }
  };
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

    it("adds its CSS once to every window when Obsidian has started (#11)", async () => {
      const { plugin, main, popout, fire, finish } = setup(null, false);

      await plugin.onload();
      expect([main, popout].map(doc => texts(doc).length)).toEqual([0, 0]);

      // Obsidian restores a pop-out window of the last session
      fire("window-open", popout);
      finish();

      expect([main, popout].map(doc => texts(doc).length)).toEqual([1, 1]);
      expect(texts(main)[0]).toContain("content: \"❌\"");
    });

    it("adds no CSS if it is unloaded before Obsidian has started (#11)", async () => {
      const { plugin, main, popout, finish } = setup(null, false);
      await plugin.onload();

      plugin.onunload();
      finish();

      expect([main, popout].map(texts)).toEqual([[], []]);
    });

    it("keeps all windows up to date until it is unloaded (#11)", async () => {
      const { plugin, main, fire } = setup({ statuses: [createStatus({ status: "*", symbol: "A" })] }), doc = fakeDocument();
      const symbols = (): string[][] => [main, doc].map(win => texts(win).map(text => /content: "(.)"/.exec(text)?.[1] ?? "none"));

      await plugin.onload();
      fire("window-open", doc);
      expect(symbols()).toEqual([["A"], ["A"]]);

      plugin.settings.statuses = [createStatus({ status: "*", symbol: "B" })];
      await plugin.saveSettings();
      expect(symbols()).toEqual([["B"], ["B"]]);

      invalid<{ data: unknown }>(plugin).data = { statuses: [createStatus({ status: "*", symbol: "C" })] };
      await plugin.onExternalSettingsChange();
      expect(symbols()).toEqual([["C"], ["C"]]);

      fire("window-close", doc);
      expect(symbols()).toEqual([["C"], []]);

      plugin.settings.statuses = [createStatus({ status: "*", symbol: "D" })];
      await plugin.saveSettings();
      expect(symbols()).toEqual([["D"], []]);

      plugin.onunload();
      expect(symbols()).toEqual([[], []]);
    });

    it("uses the saved settings", async () => {
      const { plugin, main } = setup({ statuses: [], donedatecheckmark: false });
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
      plugin.settings.donedatecheckmark = false;
      await plugin.saveSettings();

      expect(texts(main)).toEqual([""]);
    });

    it("applies settings that were changed outside of Obsidian", async () => {
      const { plugin, main } = setup();
      await plugin.onload();

      invalid<{ data: unknown }>(plugin).data = { statuses: [], donedatecheckmark: false };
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
      openPage(tab);

      expect(Array.from(tab.containerEl.querySelectorAll(".plugin-settings-subtab-nav-tab-name"), el => el.textContent)).toEqual(["Statuses", "Done date"]);
      expect(tab.containerEl.querySelectorAll("tbody tr")).toHaveLength(3);
    });

    it("adds the CSS to its window, which can be a window of its own", async () => {
      const { plugin } = setup(), doc = fakeDocument();
      await plugin.onload();

      const tab = defined(invalid<{ tabs: StatusDisplaySettingTab[] }>(plugin).tabs[0], "settings page");
      Object.defineProperty(tab.containerEl, "ownerDocument", { value: doc });

      openPage(tab);
      openPage(tab);

      expect(texts(doc)).toHaveLength(1);
      expect(texts(doc)[0]).toContain("content: \"❌\"");
    });

    it("reports its document whenever it is opened, but not when the tab changes (#31)", async () => {
      const { plugin } = setup(), documents: Document[] = [], other = fakeDocument();
      await plugin.onload();

      const tab = new StatusDisplaySettingTab(plugin.app, plugin, doc => { documents.push(doc); });
      expect(documents).toHaveLength(0);

      openPage(tab);
      defined(tab.containerEl.querySelectorAll<HTMLElement>(".plugin-settings-subtab-nav-tab")[1], "second tab").click();
      expect(tab.containerEl.querySelector(".plugin-settings-subtab-nav-tab-active")?.textContent).toBe("Done date");
      expect(documents).toHaveLength(1);

      Object.defineProperty(tab.containerEl, "ownerDocument", { value: other });
      openPage(tab);
      expect(documents).toHaveLength(2);
      expect(documents[0]).toBe(document);
      expect(documents[1]).toBe(other);
    });

    it("is found by the search of Obsidian with the titles of its tabs (#31)", () => {
      const { plugin } = setup();
      const definitions = new StatusDisplaySettingTab(plugin.app, plugin, () => undefined).getSettingDefinitions();

      expect(definitions).toMatchObject([{ name: "Status Display for Tasks", aliases: ["Statuses", "Done date"] }]);
    });
  });
});
