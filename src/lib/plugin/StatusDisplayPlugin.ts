/**
 * The plugin class.
 *
 *//*
 *  src/lib/plugin/StatusDisplayPlugin.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #2 Set up build, tests and CI
 *  - #3 Generate the CSS from the settings
 *  - #4 Settings page with an extensible table of statuses
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import { App,
         PluginManifest                     } from "obsidian";
import { AbstractObsidianPluginWithSettings } from "ts-obsidian-plugin";
import { generateCss,
         StyleSheets                        } from "../css";
import { I18NService                        } from "../i18n";
import { createDefaultSettings              } from "../settings";
import { StatusDisplaySettingTab            } from "../ui";
import type { StatusDisplaySettings         } from "../settings";

/** Displays the statuses of tasks as defined in the settings. */
export class StatusDisplayPlugin extends AbstractObsidianPluginWithSettings<StatusDisplaySettings> {
  private readonly styleSheets = new StyleSheets();

  constructor(app: App, manifest: PluginManifest) {
    super(app, manifest);
    I18NService.init({ app });
  }

  getDefaultSettings(): StatusDisplaySettings {
    return createDefaultSettings();
  }

  override async onload(): Promise<void> {
    await this.loadSettings();
    this.applySettings();
    // windows that are open already, e.g. when the plugin is switched on
    this.app.workspace.iterateAllLeaves(leaf => { this.styleSheets.attach(leaf.view.containerEl.ownerDocument); });
    this.registerEvent(this.app.workspace.on("window-open",  win => { this.styleSheets.attach(win.doc); }));
    this.registerEvent(this.app.workspace.on("window-close", win => { this.styleSheets.detach(win.doc); }));
    this.addSettingTab(new StatusDisplaySettingTab(this.app, this, doc => { this.styleSheets.attach(doc); }));
  }

  override onunload(): void {
    this.styleSheets.detachAll();
  }

  override async saveSettings(): Promise<void> {
    await super.saveSettings();
    this.applySettings();
  }

  override async onExternalSettingsChange(): Promise<void> {
    await super.onExternalSettingsChange();
    this.applySettings();
  }

  private applySettings(): void {
    this.styleSheets.update(generateCss(this.settings));
  }
}
