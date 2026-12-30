/**
 * Tab for the display of the done date.
 *
 *//*
 *  src/lib/ui/DoneDateSubTab.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import { Setting                    } from "obsidian";
import type { PluginSettingsRenderContext,
              PluginSettingsSubTab  } from "ts-obsidian-ui-settings";
import { I18N                       } from "../i18n";
import { save                       } from "./save";
import type { StatusDisplaySettings } from "../settings";

/** The switch for the check mark in front of the done date. */
export class DoneDateSubTab implements PluginSettingsSubTab<StatusDisplaySettings> {
  get header(): string { return I18N("tab.done.date"); }

  render(context: PluginSettingsRenderContext<StatusDisplaySettings>): void {
    const { containerEl, settings } = context;
    new Setting(containerEl)
      .setName(I18N("done.date.name"))
      .setDesc(I18N("done.date.desc"))
      .addToggle(toggle => {
        toggle.setValue(settings.doneDateCheckMark).onChange(value => {
          settings.doneDateCheckMark = value;
          save(() => context.saveSettings());
        });
      });
  }
}
