/**
 * Dialog for one row of the table.
 *
 *//*
 *  src/lib/ui/StatusModal.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import { App,
         Modal,
         Setting            } from "obsidian";
import type { TextComponent } from "obsidian";
import { I18N               } from "../i18n";
import { checkStatus        } from "../settings";
import type { StatusDisplay } from "../settings";

/** The fields of a row that hold a text. */
type TextField = Exclude<keyof StatusDisplay, "strikeThrough">;

/** The only form of a color that a color picker can show. */
const PICKER_COLOR = /^#[0-9a-f]{6}$/i;

/** Edits a copy of the row; the row itself changes only when it is saved. */
export class StatusModal extends Modal {
  private readonly draft: StatusDisplay;

  /**
   * @param others  the status characters of all other rows
   * @param onSave  gets the changed copy of the row
   */
  constructor(app: App, display: StatusDisplay, private readonly others: string[], private readonly onSave: (result: StatusDisplay) => void) {
    super(app);
    this.draft = { ...display };
  }

  override onOpen(): void {
    this.setTitle(I18N("modal.title"));
    this.addTextField("status",       I18N("field.status.name"),        I18N("field.status.desc"));
    this.addTextField("name",         I18N("field.name.name"),          I18N("field.name.desc"));
    this.addTextField("symbol",       I18N("field.symbol.name"),        I18N("field.symbol.desc"));
    new Setting(this.contentEl)
      .setName(I18N("field.strike.name"))
      .setDesc(I18N("field.strike.desc"))
      .addToggle(toggle => { toggle.setValue(this.draft.strikeThrough).onChange(value => { this.draft.strikeThrough = value; }); });
    this.addColorField("color",       I18N("field.color.name"),         I18N("field.color.desc"));
    this.addTextField("borderWidth",  I18N("field.border.width.name"),  I18N("field.border.width.desc"));
    this.addColorField("borderColor", I18N("field.border.color.name"),  I18N("field.border.color.desc"));
    this.addTextField("borderRadius", I18N("field.border.radius.name"), I18N("field.border.radius.desc"));
    const problemsEl = this.contentEl.createEl("ul", { cls: "status-display-problems" });
    new Setting(this.contentEl)
      .addButton(button => { button.setButtonText(I18N("button.save")).setCta().onClick(() => { this.submit(problemsEl); }); });
  }

  override onClose(): void {
    this.contentEl.empty();
  }

  /** Adds a text field; `extend` can add more controls that change it. */
  private addTextField(field: TextField, name: string, desc: string, extend?: (setting: Setting, text: TextComponent) => void): void {
    const setting = new Setting(this.contentEl).setName(name).setDesc(desc);
    setting.addText(text => {
      text.setValue(this.draft[field]).onChange(value => { this.draft[field] = value; });
      extend?.(setting, text);
    });
  }

  /** Adds a text field for a color, with a color picker next to it. */
  private addColorField(field: TextField, name: string, desc: string): void {
    this.addTextField(field, name, desc, (setting, text) => {
      setting.addColorPicker(picker => {
        if (PICKER_COLOR.test(this.draft[field])) picker.setValue(this.draft[field]);
        picker.onChange(value => {
          this.draft[field] = value;
          text.setValue(value);
        });
      });
    });
  }

  /** Saves the row, or shows what has to be corrected first. */
  private submit(problemsEl: HTMLElement): void {
    problemsEl.empty();
    const problems = checkStatus(this.draft, this.others);
    problems.forEach(problem => { problemsEl.createEl("li", { text: I18N(problem) }); });
    if (problems.length > 0) return;
    this.onSave(this.draft);
    this.close();
  }
}
