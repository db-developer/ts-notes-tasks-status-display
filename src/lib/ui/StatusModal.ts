/**
 *  src/lib/ui/StatusModal.ts: ts-notes-tasks-status-display
 *
 *  Dialog for one row of the table.
 *
 *  The dialog shows and changes only a copy of the row. Closing it checks the
 *  copy (`checkStatus`) and hands it over if it is valid. Escape discards it, and
 *  on mobile devices, which have no such key, a button.
 *
 *  @module ts-notes-tasks-status-display/ui/StatusModal
 *
 *//*
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *  - #7 Code review before the first release
 *  - #8 Select colors and units in the status dialog instead of typing them
 *  - #15 Discard changes in the status dialog on mobile devices
 *  - #16 The status dialog leaves a listener at its window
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
              Modal,
              Platform,
              Setting         } from "obsidian";
import      { I18N            } from "../i18n";
import      { BORDERUNITS,
              checkStatus,
              RADIUSUNITS,
              typedCharacter  } from "../settings";
import      { ColorField      } from "./ColorField";
import      { addSizeControls } from "./sizeControls";
import type { SizeUnit,
              StatusDisplay   } from "../settings";

// The fields of a row with a text the user types.
type TextField = "status" | "name" | "symbol" | "borderWidth" | "borderRadius";

// The elements of a field that show a problem.
interface FieldElements { inputEl: HTMLInputElement; problemEl: HTMLElement }

/**
 *  Edits a copy of the row; the row itself changes only when it is saved.
 */
export class StatusModal extends Modal {
  private readonly draft: StatusDisplay;
  private readonly fields = new Map<TextField, FieldElements>();
  // Removes the listener at the window, which outlives the dialog.
  private readonly listeners = new AbortController();

  private isdone          = false;
  private iswindowclosing = false;

  /**
   *  Creates the dialog with a copy of the row.
   *
   *  @param app - The app of Obsidian.
   *  @param display - The row to edit; it is not changed.
   *  @param others - The status characters of all other rows.
   *  @param onSave - Gets the changed copy of the row.
   *
   *  @issues #4
   */
  constructor(app: App, display: StatusDisplay, private readonly others: string[], private readonly onSave: (result: StatusDisplay) => void) {
    super(app);
    this.draft = { ...display };

    // the second click of a double click on "Edit" would land next to the new dialog and close it
    this.containerEl.addEventListener("click", event => {
      if ((event.detail > 1) && (!event.composedPath().includes(this.modalEl))) event.stopPropagation();
    }, { capture: true });
  }

  /**
   *  Builds the fields of the dialog. Obsidian calls this when the dialog opens.
   *
   *  @issues #4, #8, #15, #16
   */
  override onOpen(): void {
    this.setTitle(I18N("modal.title"));
    this.contentEl.createEl("p", { cls: "setting-item-description", text: I18N(Platform.isMobile ? "modal.hint.mobile" : "modal.hint") });

    this.addCharacterField("status", I18N("field.status.name"), I18N("field.status.desc"));
    this.addTextField("name",        I18N("field.name.name"),   I18N("field.name.desc"));
    this.addCharacterField("symbol", I18N("field.symbol.name"), I18N("field.symbol.desc"));

    new Setting(this.contentEl)
      .setName(I18N("field.strike.name"))
      .setDesc(I18N("field.strike.desc"))
      .addToggle(toggle => { toggle.setValue(this.draft.strikethrough).onChange(value => { this.draft.strikethrough = value; }); });

    new ColorField(this.contentEl, {
      name:         I18N("field.color.name"),
      desc:         I18N("field.color.desc"),
      opacityname:  I18N("field.color.alpha.name"),
      opacitydesc:  I18N("field.color.alpha.desc"),
      defaultcolor: "var(--checkbox-color)",
      color:        this.draft.color,
      opacity:      this.draft.coloropacity,
      onChange:     (color, coloropacity) => { Object.assign(this.draft, { color, coloropacity }); }
    });

    this.addSizeField("borderWidth",  I18N("field.border.width.name"),  I18N("field.border.width.desc"),  BORDERUNITS);

    new ColorField(this.contentEl, {
      name:         I18N("field.border.color.name"),
      desc:         I18N("field.border.color.desc"),
      opacityname:  I18N("field.border.alpha.name"),
      opacitydesc:  I18N("field.border.alpha.desc"),
      defaultcolor: "var(--checkbox-border-color)",
      color:        this.draft.borderColor,
      opacity:      this.draft.borderopacity,
      onChange:     (borderColor, borderopacity) => { Object.assign(this.draft, { borderColor, borderopacity }); }
    });

    this.addSizeField("borderRadius", I18N("field.border.radius.name"), I18N("field.border.radius.desc"), RADIUSUNITS);

    if (Platform.isMobile) {
      new Setting(this.contentEl).addButton(button => { button.setButtonText(I18N("button.discard")).onClick(() => { this.finish(); }); });
    }

    // Obsidian closes the dialog together with its window; it must not stay open then
    this.containerEl.win.addEventListener("pagehide", () => { this.iswindowclosing = true; }, { signal: this.listeners.signal });
  }

  /**
   *  Removes the fields and the listener at the window. Obsidian calls this when
   *  the dialog was closed.
   *
   *  @issues #4, #16
   */
  override onClose(): void {
    this.listeners.abort();
    this.contentEl.empty();
  }

  /**
   *  Saves the row and closes the dialog. With a problem, the dialog shows it
   *  and stays open. Obsidian calls this for the close button and for a click
   *  next to the dialog.
   *
   *  @issues #4
   */
  override close(): void {
    if (this.isdone) return;

    const isvalid = this.isValid();

    if ((!isvalid) && (!this.iswindowclosing)) {
      this.showProblems();
      return;
    }

    this.finish();
    if (isvalid) this.onSave(this.draft);
  }

  /**
   *  Tells whether a swipe may close the dialog; with a problem, the dialog shows
   *  it. Obsidian calls this method on phones before it moves the dialog out of
   *  the screen, but does not document it: without the call, the dialog would
   *  stay open there, where nobody can see it.
   *
   *  @returns `true` if the row can be saved.
   *
   *  @issues #15
   */
  canDismiss(): boolean {
    if (this.isValid()) return true;

    this.showProblems();
    return false;
  }

  /**
   *  Discards the changes. Obsidian calls this method for Escape, but does not
   *  document it: without the call, Escape would work like the close button.
   *
   *  @param event - The key press; it is ignored if something else handled it.
   *
   *  @issues #4
   */
  onEscapeKey(event: KeyboardEvent): void {
    if (event.defaultPrevented) return;

    event.preventDefault();
    this.finish();
  }

  /**
   *  Tells whether the row can be saved.
   *
   *  @returns `true` if no field has a problem.
   *
   *  @issues #15
   */
  private isValid(): boolean {
    return Object.keys(checkStatus(this.draft, this.others)).length === 0;
  }

  /**
   *  Closes the dialog without a check.
   *
   *  @issues #4
   */
  private finish(): void {
    this.isdone = true;
    super.close();
  }

  /**
   *  Adds a text field that takes the whole width.
   *
   *  @param field - The field of the row.
   *  @param name - The name of the setting.
   *  @param desc - The description of the setting.
   *
   *  @issues #4, #8
   */
  private addTextField(field: TextField, name: string, desc: string): void {
    const setting = new Setting(this.contentEl).setName(name).setDesc(desc);
    setting.addText(text => {
      text.setValue(this.draft[field]).onChange(value => { this.change(field, value); });
      this.addProblem(field, setting, text.inputEl);
    });
  }

  /**
   *  Adds a field for a single character or emoji: a new one replaces the old one.
   *
   *  @param field - The field of the row.
   *  @param name - The name of the setting.
   *  @param desc - The description of the setting.
   *
   *  @issues #7
   */
  private addCharacterField(field: TextField, name: string, desc: string): void {
    const setting = new Setting(this.contentEl).setName(name).setDesc(desc);
    setting.addText(text => {
      const { inputEl } = text.setValue(this.draft[field]);

      const keepTyped = (): void => {
        const character = typedCharacter(inputEl.value, inputEl.selectionEnd);
        if (character !== inputEl.value) text.setValue(character);
        this.change(field, character);
      };

      // an input method that still composes the character must not be interrupted
      inputEl.addEventListener("input", event => { if (!(("isComposing" in event) && event.isComposing)) keepTyped(); });
      inputEl.addEventListener("compositionend", keepTyped);

      this.addProblem(field, setting, inputEl);
    });
  }

  /**
   *  Adds a field for a number, with a select box for its unit.
   *
   *  @param field - The field of the row.
   *  @param name - The name of the setting.
   *  @param desc - The description of the setting.
   *  @param units - The units that can be selected.
   *
   *  @issues #4, #8
   */
  private addSizeField(field: TextField, name: string, desc: string, units: readonly SizeUnit[]): void {
    const setting = new Setting(this.contentEl).setName(name).setDesc(desc);
    this.addProblem(field, setting, addSizeControls(setting.controlEl, units, this.draft[field], value => { this.change(field, value); }));
  }

  /**
   *  Adds the line below a field that shows its problem.
   *
   *  @param field - The field of the row.
   *  @param setting - The setting that holds the field.
   *  @param inputEl - The element that gets the focus if there is a problem.
   *
   *  @issues #8
   */
  private addProblem(field: TextField, setting: Setting, inputEl: HTMLInputElement): void {
    setting.settingEl.addClass("status-display-field");
    this.fields.set(field, { inputEl, problemEl: setting.settingEl.createDiv({ cls: "status-display-problem" }) });
  }

  /**
   *  Changes the copy of the row; an old problem of the field no longer applies.
   *
   *  @param field - The field of the row.
   *  @param value - The new text.
   *
   *  @issues #4
   */
  private change(field: TextField, value: string): void {
    this.draft[field] = value;
    this.fields.get(field)?.problemEl.empty();
  }

  /**
   *  Shows every problem at its field and moves the focus to the first one.
   *
   *  @issues #4
   */
  private showProblems(): void {
    const problems = checkStatus(this.draft, this.others);

    // from the last field to the first one, so that the first one keeps the focus
    Array.from(this.fields).reverse().forEach(([field, { inputEl, problemEl }]) => {
      const problem = problems[field];
      problemEl.setText(problem ? I18N(problem) : "");
      if (problem) inputEl.focus();
    });
  }
}
