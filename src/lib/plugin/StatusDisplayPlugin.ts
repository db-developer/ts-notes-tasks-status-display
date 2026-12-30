/**
 *  src/lib/plugin/StatusDisplayPlugin.ts: ts-notes-tasks-status-display
 *
 *  The plugin class.
 *
 *  @module ts-notes-tasks-status-display/plugin/StatusDisplayPlugin
 *
 *//*
 *  Issues:
 *  - #2 Set up build, tests and CI
 *  - #3 Generate the CSS from the settings
 *  - #4 Settings page with an extensible table of statuses
 *  - #11 Statuses are not displayed after a start of Obsidian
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
              PluginManifest                     } from "obsidian";
import      { AbstractObsidianPluginWithSettings } from "ts-obsidian-plugin";
import      { generateCss,
              StyleSheets                        } from "../css";
import      { I18NService                        } from "../i18n";
import      { createDefaultSettings              } from "../settings";
import      { StatusDisplaySettingTab            } from "../ui";
import type { StatusDisplaySettings              } from "../settings";

/**
 *  Displays the statuses of tasks as defined in the settings.
 */
export class StatusDisplayPlugin extends AbstractObsidianPluginWithSettings<StatusDisplaySettings> {
  private readonly stylesheets = new StyleSheets();
  private isunloaded = false;

  /**
   *  Creates the plugin and sets the language of its texts.
   *
   *  @param app - The app of Obsidian.
   *  @param manifest - The manifest of the plugin.
   *
   *  @issues #4
   */
  constructor(app: App, manifest: PluginManifest) {
    super(app, manifest);
    I18NService.init({ app });
  }

  /**
   *  Returns the settings for a vault without saved settings.
   *
   *  @returns New default settings.
   *
   *  @issues #4
   */
  getDefaultSettings(): StatusDisplaySettings {
    return createDefaultSettings();
  }

  /**
   *  Loads the settings, displays the statuses in all windows and adds the settings page.
   *
   *  @returns A promise that is fulfilled when the plugin is ready.
   *
   *  @issues #4, #11
   */
  override async onload(): Promise<void> {
    await this.loadSettings();
    this.applySettings();

    this.registerEvent(this.app.workspace.on("window-open",  win => { this.stylesheets.attach(win.doc); }));
    this.registerEvent(this.app.workspace.on("window-close", win => { this.stylesheets.detach(win.doc); }));

    // during the start of Obsidian there are no tabs yet, and so no windows to find
    this.app.workspace.onLayoutReady(() => { this.attachToOpenWindows(); });

    this.addSettingTab(new StatusDisplaySettingTab(this.app, this, doc => { this.stylesheets.attach(doc); }));
  }

  /**
   *  Removes the CSS from all windows.
   *
   *  @issues #4, #11
   */
  override onunload(): void {
    this.isunloaded = true;
    this.stylesheets.detachAll();
  }

  /**
   *  Saves the settings and displays the statuses with them.
   *
   *  @returns A promise that is rejected if the settings cannot be saved.
   *
   *  @issues #4
   */
  override async saveSettings(): Promise<void> {
    await super.saveSettings();
    this.applySettings();
  }

  /**
   *  Displays the statuses again after the settings were changed outside of this window, e.g. by a sync.
   *
   *  @returns A promise that is fulfilled when the new settings apply.
   *
   *  @issues #4
   */
  override async onExternalSettingsChange(): Promise<void> {
    await super.onExternalSettingsChange();
    this.applySettings();
  }

  /**
   *  Displays the statuses in all windows that are open already. Obsidian calls
   *  this also if the plugin was switched off in the meantime.
   *
   *  @issues #11
   */
  private attachToOpenWindows(): void {
    if (this.isunloaded) return;

    this.app.workspace.iterateAllLeaves(leaf => { this.stylesheets.attach(leaf.view.containerEl.ownerDocument); });
  }

  /**
   *  Generates the CSS from the settings and replaces it in all windows.
   *
   *  @issues #4
   */
  private applySettings(): void {
    this.stylesheets.update(generateCss(this.settings));
  }
}
