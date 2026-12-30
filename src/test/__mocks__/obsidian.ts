/**
 * Hand-written replacement for the Obsidian API, which exists only in the app.
 * The components create real elements, so that tests can use the page like a user.
 *
 *//*
 *  src/test/__mocks__/obsidian.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import { installDomMethods } from "./dom";

installDomMethods();

/** Every notice shown since the last reset. */
export const notices: string[] = [];

export class Notice {
  constructor(message: string) { notices.push(message); }
}

export class Plugin {
  tabs: unknown[]     = [];
  registered: unknown[] = [];
  data: unknown       = null;
  constructor(public app: unknown, public manifest: unknown) {}
  addSettingTab(tab: unknown): void { this.tabs.push(tab); }
  registerEvent(ref: unknown): void { this.registered.push(ref); }
  async loadData(): Promise<unknown> { return this.data; }
  async saveData(data: unknown): Promise<void> { this.data = structuredClone(data); }
}

export class PluginSettingTab {
  containerEl = document.createElement("div");
  constructor(public app: unknown, public plugin: unknown) {}
}

/** Closes like the dialog of Obsidian: with its button, a click next to it, and Escape. */
export class Modal {
  containerEl = document.createElement("div");
  bgEl        = this.containerEl.appendChild(document.createElement("div"));
  modalEl     = this.containerEl.appendChild(document.createElement("div"));
  closeEl     = this.modalEl.appendChild(document.createElement("div"));
  titleEl     = this.modalEl.appendChild(document.createElement("div"));
  contentEl   = this.modalEl.appendChild(document.createElement("div"));
  isOpen      = false;
  static last: Modal | null = null;
  constructor(public app: unknown) {
    this.closeEl.addEventListener("click", () => this.close());
    this.bgEl.addEventListener("click", () => this.close());
    this.containerEl.addEventListener("keydown", event => { if (event.key === "Escape") this.onEscapeKey(event); });
  }
  open(): void { this.isOpen = true; Modal.last = this; document.body.appendChild(this.containerEl); this.onOpen(); }
  close(): void { this.isOpen = false; this.containerEl.remove(); this.onClose(); }
  onEscapeKey(event: KeyboardEvent): void { if (!event.defaultPrevented) this.close(); }
  onOpen(): void { /* overridden */ }
  onClose(): void { /* overridden */ }
  setTitle(title: string): this { this.titleEl.textContent = title; return this; }
}

class InputComponent {
  inputEl: HTMLInputElement;
  constructor(container: HTMLElement, type: string) {
    this.inputEl = container.appendChild(document.createElement("input"));
    this.inputEl.type = type;
  }
  setPlaceholder(text: string): this { this.inputEl.placeholder = text; return this; }
}

export class TextComponent extends InputComponent {
  constructor(container: HTMLElement) { super(container, "text"); }
  getValue(): string { return this.inputEl.value; }
  setValue(value: string): this { this.inputEl.value = value; return this; }
  onChange(callback: (value: string) => void): this {
    this.inputEl.addEventListener("input", () => callback(this.inputEl.value));
    return this;
  }
}

export class ColorComponent extends InputComponent {
  constructor(container: HTMLElement) { super(container, "color"); }
  setValue(value: string): this { this.inputEl.value = value; return this; }
  onChange(callback: (value: string) => void): this {
    this.inputEl.addEventListener("input", () => callback(this.inputEl.value));
    return this;
  }
}

export class ToggleComponent extends InputComponent {
  constructor(container: HTMLElement) { super(container, "checkbox"); }
  setValue(value: boolean): this { this.inputEl.checked = value; return this; }
  onChange(callback: (value: boolean) => void): this {
    // jsdom fires "change" only for elements that are part of the page
    this.inputEl.addEventListener("click", () => callback(this.inputEl.checked));
    return this;
  }
}

export class ButtonComponent {
  buttonEl: HTMLButtonElement;
  constructor(container: HTMLElement) { this.buttonEl = container.appendChild(document.createElement("button")); }
  setButtonText(text: string): this { this.buttonEl.textContent = text; return this; }
  setCta(): this { return this; }
  onClick(callback: () => void): this { this.buttonEl.addEventListener("click", callback); return this; }
}

export class ExtraButtonComponent {
  extraSettingsEl: HTMLElement;
  constructor(container: HTMLElement) { this.extraSettingsEl = container.appendChild(document.createElement("a")); }
  setIcon(icon: string): this { this.extraSettingsEl.dataset["icon"] = icon; return this; }
  setTooltip(text: string): this { this.extraSettingsEl.title = text; return this; }
  onClick(callback: () => void): this { this.extraSettingsEl.addEventListener("click", callback); return this; }
}

export class Setting {
  settingEl: HTMLElement;
  constructor(container: HTMLElement) {
    this.settingEl = container.appendChild(document.createElement("div"));
    this.settingEl.className = "setting-item";
  }
  setName(name: string): this { this.settingEl.dataset["name"] = name; return this; }
  setDesc(text: string): this { this.settingEl.dataset["desc"] = text; return this; }
  addText(callback: (component: TextComponent) => void): this { callback(new TextComponent(this.settingEl)); return this; }
  addToggle(callback: (component: ToggleComponent) => void): this { callback(new ToggleComponent(this.settingEl)); return this; }
  addColorPicker(callback: (component: ColorComponent) => void): this { callback(new ColorComponent(this.settingEl)); return this; }
  addButton(callback: (component: ButtonComponent) => void): this { callback(new ButtonComponent(this.settingEl)); return this; }
}
