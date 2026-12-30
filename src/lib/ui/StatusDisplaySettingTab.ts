/**
 * The settings page of the plugin.
 *
 *//*
 *  src/lib/ui/StatusDisplaySettingTab.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import { App,
         Plugin                       } from "obsidian";
import { PluginSettingsTabWithSubTabs } from "ts-obsidian-ui-settings";
import type { PluginWithSettings      } from "ts-obsidian-plugin";
import { DoneDateSubTab               } from "./DoneDateSubTab";
import { StatusesSubTab               } from "./StatusesSubTab";
import type { StatusDisplaySettings   } from "../settings";

/** The tabs of the settings page. */
interface SubTabIds { statuses: true; doneDate: true }

export class StatusDisplaySettingTab extends PluginSettingsTabWithSubTabs<StatusDisplaySettings, SubTabIds> {
  /**
   * @param onShow  gets the document of the page whenever it is shown. Obsidian
   *                can show the settings in a window of their own, which is new
   *                every time and does not fire `window-open`.
   */
  constructor(app: App, plugin: Plugin & PluginWithSettings<StatusDisplaySettings>, private readonly onShow: (doc: Document) => void) {
    super(app, plugin, { statuses: new StatusesSubTab(), doneDate: new DoneDateSubTab() }, "statuses");
  }

  override display(): void {
    this.onShow(this.containerEl.ownerDocument);
    super.display();
  }
}
