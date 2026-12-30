/**
 *  src/lib/ui/DoneDateSubTab.ts: ts-notes-tasks-status-display
 *
 *  Tab for the display of the done date.
 *
 *  @module ts-notes-tasks-status-display/ui/DoneDateSubTab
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
import      { Setting               } from "obsidian";
import type { PluginSettingsRenderContext,
              PluginSettingsSubTab  } from "ts-obsidian-ui-settings";
import      { I18N                  } from "../i18n";
import      { save                  } from "./save";
import type { StatusDisplaySettings } from "../settings";

/**
 *  The switch for the check mark in front of the done date.
 */
export class DoneDateSubTab implements PluginSettingsSubTab<StatusDisplaySettings> {
  /**
   *  The title of the tab.
   *
   *  @returns The title in the language of Obsidian.
   *
   *  @issues #4
   */
  get header(): string { return I18N("tab.done.date"); }

  /**
   *  Shows the switch. Every change is saved at once.
   *
   *  @param context - The element of the tab, the settings and how to save them.
   *
   *  @issues #4
   */
  render(context: PluginSettingsRenderContext<StatusDisplaySettings>): void {
    const { containerEl, settings } = context;

    new Setting(containerEl)
      .setName(I18N("done.date.name"))
      .setDesc(I18N("done.date.desc"))
      .addToggle(toggle => {
        toggle.setValue(settings.donedatecheckmark).onChange(value => {
          settings.donedatecheckmark = value;
          save(() => context.saveSettings());
        });
      });
  }
}
