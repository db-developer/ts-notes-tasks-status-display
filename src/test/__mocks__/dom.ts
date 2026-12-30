/**
 *  src/test/__mocks__/dom.ts: ts-notes-tasks-status-display
 *
 *  The methods Obsidian adds to the elements of the DOM, as far as the plugin
 *  and its packages use them.
 *
 *//*
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *  - #14 The color picker shows black for theme colors in other forms than rgb()
 *  - #31 Build the settings page with getSettingDefinitions() instead of display()
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
interface ElementInfo { cls?: string; text?: string; attr?: Record<string, string> }

function createEl(this: Node, tag: string, info: ElementInfo = {}): HTMLElement {
  const element = document.createElement(tag);

  if (info.cls)                element.className   = info.cls;
  if (info.text !== undefined) element.textContent = info.text;
  Object.entries(info.attr ?? {}).forEach(([name, value]) => element.setAttribute(name, value));

  this.appendChild(element);
  return element;
}

/**
 *  Installs the methods; called once by the replacement of the API.
 */
export function installDomMethods(): void {
  Object.assign(Node.prototype, {
    createEl,
    createDiv(this: Node, info?: ElementInfo) { return createEl.call(this, "div", info); },
    createSpan(this: Node, info?: ElementInfo) { return createEl.call(this, "span", info); },
    empty(this: Element) { this.replaceChildren(); },
    setText(this: Node, text: string) { this.textContent = text; }
  });

  Object.defineProperty(Node.prototype, "win", { get: () => window });

  Object.assign(Element.prototype, {
    addClass(this: Element, ...names: string[]) { this.classList.add(...names); },
    removeClass(this: Element, ...names: string[]) { this.classList.remove(...names); }
  });

  // jsdom cannot draw; a test that needs a color replaces this
  Object.assign(HTMLCanvasElement.prototype, { getContext: () => null });
}
