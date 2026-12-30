/**
 *  src/lib/ui/StatusesSubTab.ts: ts-notes-tasks-status-display
 *
 *  Tab with the table of the statuses.
 *
 *  @module ts-notes-tasks-status-display/ui/StatusesSubTab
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
import      { ExtraButtonComponent,
              Setting               } from "obsidian";
import type { PluginSettingsRenderContext,
              PluginSettingsSubTab  } from "ts-obsidian-ui-settings";
import      { I18N                  } from "../i18n";
import      { createStatus          } from "../settings";
import      { StatusModal           } from "./StatusModal";
import      { save                  } from "./save";
import type { StatusDisplay,
              StatusDisplaySettings } from "../settings";

// What the tab gets to show itself: its element, the settings and how to save them.
type Context = PluginSettingsRenderContext<StatusDisplaySettings>;

/**
 *  The table: on the left the status, on the right how it is displayed.
 */
export class StatusesSubTab implements PluginSettingsSubTab<StatusDisplaySettings> {
  /**
   *  The title of the tab.
   *
   *  @returns The title in the language of Obsidian.
   *
   *  @issues #4
   */
  get header(): string { return I18N("tab.statuses"); }

  /**
   *  Shows the table and the button for a new status. What the tab showed before
   *  is replaced.
   *
   *  @param context - The element of the tab, the settings and how to save them.
   *
   *  @issues #4
   */
  render(context: Context): void {
    const { containerEl, settings } = context;

    containerEl.empty();
    containerEl.createEl("p", { cls: "setting-item-description", text: I18N("statuses.intro") });

    const table = containerEl.createEl("table", { cls: "status-display-table" });
    const head  = table.createEl("thead").createEl("tr");
    head.createEl("th", { text: I18N("statuses.column.status") });
    head.createEl("th", { text: I18N("statuses.column.display") });
    head.createEl("th");

    const body = table.createEl("tbody");
    settings.statuses.forEach((display, index) => { this.renderRow(context, body.createEl("tr"), display, index); });

    new Setting(containerEl)
      .addButton(button => {
        button.setButtonText(I18N("button.add")).setCta().onClick(() => { this.edit(context, createStatus(), settings.statuses.length); });
      });
  }

  /**
   *  Fills a row: the status, its display and the buttons to edit and remove it.
   *
   *  @param context - The element of the tab, the settings and how to save them.
   *  @param row - The empty table row.
   *  @param display - The status to show.
   *  @param index - The position of the status in the settings.
   *
   *  @issues #4
   */
  private renderRow(context: Context, row: HTMLElement, display: StatusDisplay, index: number): void {
    row.createEl("td").createEl("code", { text: `[${display.status}]` });
    this.renderPreview(row.createEl("td"), display);

    const buttons = row.createEl("td", { cls: "status-display-buttons" });
    new ExtraButtonComponent(buttons).setIcon("pencil").setTooltip(I18N("button.edit"))
      .onClick(() => { this.edit(context, display, index); });
    new ExtraButtonComponent(buttons).setIcon("trash-2").setTooltip(I18N("button.remove"))
      .onClick(() => { this.change(context, index); });
  }

  /**
   *  Builds a task like the reading view does. The CSS of the plugin applies
   *  to it as to every note, so the preview shows the real display.
   *
   *  @param cell - The table cell for the preview.
   *  @param display - The status to show.
   *
   *  @issues #4
   */
  private renderPreview(cell: HTMLElement, display: StatusDisplay): void {
    const list = cell.createDiv({ cls: "markdown-rendered status-display-preview" }).createEl("ul", { cls: "contains-task-list" });
    const item = list.createEl("li", { cls: "task-list-item", attr: { "data-task": display.status } });
    const box  = item.createEl("input", { cls: "task-list-item-checkbox", attr: { type: "checkbox", tabindex: "-1" } });

    box.checked = display.status !== " ";
    item.createSpan({ cls: "tasks-list-text", text: display.name || I18N("statuses.example") });
  }

  /**
   *  Opens the dialog for the row at the index, or for a new row at the end.
   *
   *  @param context - The element of the tab, the settings and how to save them.
   *  @param display - The status to edit; the dialog changes only a copy.
   *  @param index - The position of the status in the settings.
   *
   *  @issues #4
   */
  private edit(context: Context, display: StatusDisplay, index: number): void {
    const others = context.settings.statuses.filter((_, other) => other !== index).map(other => other.status);
    new StatusModal(context.plugin.app, display, others, result => { this.change(context, index, result); }).open();
  }

  /**
   *  Replaces the row at the index, or removes it if there is no new one. Then
   *  saves the settings and shows the table again.
   *
   *  @param context - The element of the tab, the settings and how to save them.
   *  @param index - The position of the status in the settings.
   *  @param replacement - The new row; none to remove the row.
   *
   *  @issues #4
   */
  private change(context: Context, index: number, ...replacement: StatusDisplay[]): void {
    context.settings.statuses.splice(index, 1, ...replacement);
    save(() => context.saveSettings());
    this.render(context);
  }
}
