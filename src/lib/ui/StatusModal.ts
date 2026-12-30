/**
 * Dialog for one row of the table.
 *
 * The dialog shows and changes only a copy of the row. Closing it checks the
 * copy (`checkStatus`) and hands it over if it is valid; Escape discards it.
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
         Setting             } from "obsidian";
import type { TextComponent  } from "obsidian";
import { I18N                } from "../i18n";
import { checkStatus         } from "../settings";
import type { StatusDisplay,
              StatusProblems } from "../settings";

/** The fields of a row that hold a text. */
type TextField = Exclude<keyof StatusDisplay, "strikeThrough">;

/** The elements of a field that show a problem. */
interface FieldElements { inputEl: HTMLInputElement; problemEl: HTMLElement }

/** The only form of a color that a color picker can show. */
const PICKER_COLOR = /^#[0-9a-f]{6}$/i;

/** Edits a copy of the row; the row itself changes only when it is saved. */
export class StatusModal extends Modal {
  private readonly draft: StatusDisplay;
  private readonly fields = new Map<TextField, FieldElements>();
  private isDone          = false;
  private isWindowClosing = false;
  private dialogWindow: Window | undefined;
  private readonly onPageHide = (): void => { this.isWindowClosing = true; };

  /**
   * @param others  the status characters of all other rows
   * @param onSave  gets the changed copy of the row
   */
  constructor(app: App, display: StatusDisplay, private readonly others: string[], private readonly onSave: (result: StatusDisplay) => void) {
    super(app);
    this.draft = { ...display };
    // the second click of a double click on "Edit" would land next to the new dialog and close it
    this.containerEl.addEventListener("click", event => {
      if (event.detail > 1 && !event.composedPath().includes(this.modalEl)) event.stopPropagation();
    }, { capture: true });
  }

  override onOpen(): void {
    this.setTitle(I18N("modal.title"));
    this.contentEl.createEl("p", { cls: "setting-item-description", text: I18N("modal.hint") });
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
    // Obsidian closes the dialog together with its window; it must not stay open then
    this.dialogWindow = this.containerEl.win;
    this.dialogWindow.addEventListener("pagehide", this.onPageHide, { once: true });
  }

  override onClose(): void {
    this.dialogWindow?.removeEventListener("pagehide", this.onPageHide);
    this.dialogWindow = undefined;
    this.contentEl.empty();
  }

  /**
   * Saves the row and closes the dialog. With a problem, the dialog shows it
   * and stays open. Obsidian calls this for the close button and for a click
   * next to the dialog.
   */
  override close(): void {
    if (this.isDone) return;
    const problems = checkStatus(this.draft, this.others);
    const isValid  = Object.keys(problems).length === 0;
    if (!isValid && !this.isWindowClosing) {
      this.showProblems(problems);
      return;
    }
    this.finish();
    if (isValid) this.onSave(this.draft);
  }

  /**
   * Discards the changes. Obsidian calls this method for Escape, but does not
   * document it: without the call, Escape would work like the close button.
   */
  onEscapeKey(event: KeyboardEvent): void {
    if (event.defaultPrevented) return;
    event.preventDefault();
    this.finish();
  }

  /** Closes the dialog without a check. */
  private finish(): void {
    this.isDone = true;
    super.close();
  }

  /** Adds a text field; `extend` can add more controls that change it. */
  private addTextField(field: TextField, name: string, desc: string, extend?: (setting: Setting, text: TextComponent) => void): void {
    const setting = new Setting(this.contentEl).setName(name).setDesc(desc);
    setting.settingEl.addClass("status-display-field");
    setting.addText(text => {
      text.setValue(this.draft[field]).onChange(value => { this.change(field, value); });
      extend?.(setting, text);
      const problemEl = setting.settingEl.createDiv({ cls: "status-display-problem" });
      this.fields.set(field, { inputEl: text.inputEl, problemEl });
    });
  }

  /** Adds a text field for a color, with a color picker next to it. */
  private addColorField(field: TextField, name: string, desc: string): void {
    this.addTextField(field, name, desc, (setting, text) => {
      setting.addColorPicker(picker => {
        if (PICKER_COLOR.test(this.draft[field])) picker.setValue(this.draft[field]);
        picker.onChange(value => {
          this.change(field, value);
          text.setValue(value);
        });
      });
    });
  }

  /** Changes the copy of the row; an old problem of the field no longer applies. */
  private change(field: TextField, value: string): void {
    this.draft[field] = value;
    this.fields.get(field)?.problemEl.empty();
  }

  /** Shows every problem at its field and moves the focus to the first one. */
  private showProblems(problems: StatusProblems): void {
    // from the last field to the first one, so that the first one keeps the focus
    Array.from(this.fields).reverse().forEach(([field, { inputEl, problemEl }]) => {
      const problem = problems[field];
      problemEl.setText(problem ? I18N(problem) : "");
      if (problem) inputEl.focus();
    });
  }
}
