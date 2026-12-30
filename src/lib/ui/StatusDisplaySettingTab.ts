/**
 *  src/lib/ui/StatusDisplaySettingTab.ts: ts-notes-tasks-status-display
 *
 *  The settings page of the plugin.
 *
 *  @module ts-notes-tasks-status-display/ui/StatusDisplaySettingTab
 *
 *//*
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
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
import      { App,
              Plugin                       } from "obsidian";
import      { PluginSettingsTabWithSubTabs } from "ts-obsidian-ui-settings";
import type { PluginWithSettings           } from "ts-obsidian-plugin";
import      { DoneDateSubTab               } from "./DoneDateSubTab";
import      { StatusesSubTab               } from "./StatusesSubTab";
import type { StatusDisplaySettings        } from "../settings";

// The tabs of the settings page.
interface SubTabIds { statuses: true; donedate: true }

/**
 *  The settings page with one tab for the statuses and one for the done date.
 */
export class StatusDisplaySettingTab extends PluginSettingsTabWithSubTabs<StatusDisplaySettings, SubTabIds> {
  /**
   *  Creates the settings page with its tabs.
   *
   *  @param app - The app of Obsidian.
   *  @param plugin - The plugin the settings belong to.
   *  @param onShow - Gets the document of the page whenever it is opened. Obsidian
   *    can show the settings in a window of their own, which is new every time and
   *    does not fire `window-open`.
   *
   *  @issues #4
   */
  constructor(app: App, plugin: Plugin & PluginWithSettings<StatusDisplaySettings>, private readonly onShow: (doc: Document) => void) {
    super(app, plugin, { statuses: new StatusesSubTab(), donedate: new DoneDateSubTab() }, "statuses");
  }

  /**
   *  Reports the document of the page to `onShow`, before the page is rendered.
   *
   *  @issues #4, #31
   */
  protected override onOpen(): void { this.onShow(this.containerEl.ownerDocument); }
}
