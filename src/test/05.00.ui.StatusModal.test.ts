/**
 *  src/test/05.00.ui.StatusModal.test.ts: ts-notes-tasks-status-display
 *
 *  Dialog for one row of the table.
 *
 *//*
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *  - #7 Code review before the first release
 *  - #8 Select colors and units in the status dialog instead of typing them
 *  - #9 Offer more colors of the theme, with translated names
 *  - #14 The color picker shows black for theme colors in other forms than rgb()
 *  - #15 Discard changes in the status dialog on mobile devices
 *  - #16 The status dialog leaves a listener at its window
 *  - #27 Create the canvas of the color field with createEl()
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
              Platform      } from "obsidian";
import      { COLORNAMES,
              createStatus  } from "../lib/settings";
import      { StatusModal   } from "../lib/ui/StatusModal";
import      { defined,
              invalid       } from "./helpers";
import type { StatusDisplay } from "../lib/settings";

const APP = invalid<App>({});

// The parts of the replacement for the dialog of Obsidian that a user can reach.
interface Reachable { isOpen: boolean; bgEl: HTMLElement; closeEl: HTMLElement }

function openModal(display: StatusDisplay, others: string[] = []): { modal: StatusModal & Reachable; saved: StatusDisplay[] } {
  const saved: StatusDisplay[] = [];
  const modal = new StatusModal(APP, display, others, result => { saved.push(result); });
  modal.open();

  return { modal: invalid<StatusModal & Reachable>(modal), saved };
}

/**
 *  The control of a field, found by the name of the field like a user does.
 */
function control<T extends HTMLElement = HTMLInputElement>(modal: StatusModal, name: string, selector = "input"): T {
  return defined(modal.contentEl.querySelector<T>(`[data-name='${name}'] ${selector}`), `${selector} of ${name}`);
}

const select = (modal: StatusModal, name: string): HTMLSelectElement => control<HTMLSelectElement>(modal, name, "select");
const texts  = (element: HTMLSelectElement): string[] => Array.from(element.options, option => option.text);
const values = (element: HTMLSelectElement): string[] => Array.from(element.options, option => option.value);

function enter(input: HTMLInputElement, value: string): void {
  input.value = value;
  input.dispatchEvent(new Event("input"));
}

function choose(element: HTMLSelectElement, value: string): void {
  element.value = value;
  element.dispatchEvent(new Event("change"));
}

/**
 *  Tells whether the field accepts the typed or pasted text.
 */
const accepts = (input: HTMLInputElement, data: string | null): boolean =>
  input.dispatchEvent(new InputEvent("beforeinput", { data, cancelable: true }));

const press = (modal: StatusModal, init: KeyboardEventInit = {}): KeyboardEvent => {
  const event = new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true, ...init });
  modal.contentEl.dispatchEvent(event);
  return event;
};

/**
 *  Returns the messages by the names of the fields they are shown at.
 */
const problems = (modal: StatusModal): Record<string, string> => Object.fromEntries(
  Array.from(modal.contentEl.querySelectorAll<HTMLElement>(".setting-item"))
    .map(item => [item.dataset["name"] ?? "", item.querySelector(".status-display-problem")?.textContent ?? ""] as const)
    .filter(([, message]) => message !== ""));

const CHARACTERFIELDS = [
  { name: "Status character", field: "status" },
  { name: "Symbol",           field: "symbol" }
] as const;

const COLORFIELDS = [
  { name: "Color",        opacity: "Opacity of the color",        field: "color",       opacityfield: "coloropacity"  },
  { name: "Border color", opacity: "Opacity of the border color", field: "borderColor", opacityfield: "borderopacity" }
] as const;

const SIZEFIELDS = [
  { name: "Border width",  field: "borderWidth",  units: ["px", "em", "rem"]      },
  { name: "Corner radius", field: "borderRadius", units: ["px", "em", "rem", "%"] }
] as const;

describe("05.00.ui.StatusModal.test.ts", () => {
  beforeEach(() => { COLORNAMES.forEach(name => { document.body.style.setProperty(`--${name}`, "#123456"); }); });

  afterEach(() => {
    document.body.replaceChildren();
    document.body.removeAttribute("style");
    vi.restoreAllMocks();
  });

  describe("Testing class 'StatusModal'", () => {
    it("shows the values of the row, and how to save", () => {
      const { modal } = openModal(createStatus({ status: "x", name: "Done", symbol: "✔️", strikethrough: true, color: "#ff0000", coloropacity: 40, borderWidth: "2px", borderColor: "color-red", borderRadius: "50%" }));

      expect(["Status character", "Name", "Symbol", "Border width", "Corner radius"].map(name => control(modal, name).value)).toEqual(["x", "Done", "✔️", "2", "50"]);
      expect(["Color", "Border width", "Border color", "Corner radius"].map(name => select(modal, name).value)).toEqual(["#ff0000", "px", "color-red", "%"]);
      expect(["Opacity of the color", "Opacity of the border color"].map(name => control(modal, name).value)).toEqual(["40", "100"]);
      expect(control(modal, "Strike through").checked).toBe(true);
      expect(modal.contentEl.querySelector("p")?.textContent).toBe("Closing saves the status, Esc discards the changes.");
      expect(modal.contentEl.querySelector("button")).toBeNull();
    });

    it("saves the changed values when it is closed", () => {
      const { modal, saved } = openModal(createStatus());

      enter(control(modal, "Status character"), "*");
      enter(control(modal, "Name"), "Star");
      enter(control(modal, "Symbol"), "⭐");
      control(modal, "Strike through").click();
      choose(select(modal, "Color"), "color-orange");
      enter(control(modal, "Opacity of the color"), "50");
      choose(select(modal, "Border color"), "color-red");
      enter(control(modal, "Border width"), "1");
      enter(control(modal, "Corner radius"), "50");
      choose(select(modal, "Corner radius"), "%");
      modal.closeEl.click();

      expect(saved).toEqual([{ status: "*", name: "Star", symbol: "⭐", strikethrough: true, color: "color-orange", coloropacity: 50, borderWidth: "1px", borderColor: "color-red", borderopacity: 100, borderRadius: "50%" }]);
      expect(modal.isOpen).toBe(false);
    });

    it("saves only once", () => {
      const { modal, saved } = openModal(createStatus({ status: "*" }));

      modal.close();
      modal.close();

      expect(saved).toHaveLength(1);
    });

    it("shows every problem at its field, saves nothing and stays open", () => {
      const { modal, saved } = openModal(createStatus({ status: "x", borderWidth: "a", borderRadius: "1.5px" }), ["x"]);

      modal.closeEl.click();

      expect(problems(modal)).toEqual({
        "Status character": "This status character is already in the table.",
        "Border width":     "Enter a whole number.",
        "Corner radius":    "Enter a whole number."
      });
      expect(saved).toEqual([]);
      expect(modal.isOpen).toBe(true);
    });

    it("moves the focus to the first wrong field", () => {
      const { modal } = openModal(createStatus({ status: "*", borderWidth: "a", borderRadius: "b" }));
      modal.closeEl.click();
      expect(document.activeElement).toBe(control(modal, "Border width"));
    });

    it("does not save a new, empty row", () => {
      const { modal, saved } = openModal(createStatus());

      modal.closeEl.click();

      expect(problems(modal)).toEqual({ "Status character": "Enter exactly one character. Obsidian accepts most emojis only as a symbol." });
      expect([saved.length, modal.isOpen]).toEqual([0, true]);
    });

    it("removes a problem when its field is changed", () => {
      const { modal } = openModal(createStatus({ status: "x", borderWidth: "a" }), ["x"]);
      modal.closeEl.click();

      enter(control(modal, "Status character"), "y");
      expect(problems(modal)).toEqual({ "Border width": "Enter a whole number." });

      enter(control(modal, "Border width"), "1");
      expect(problems(modal)).toEqual({});
    });

    it("saves on the next attempt, after the problems are solved", () => {
      const { modal, saved } = openModal(createStatus({ status: "x" }), ["x"]);

      modal.closeEl.click();
      enter(control(modal, "Status character"), "y");
      modal.closeEl.click();

      expect(saved.map(row => row.status)).toEqual(["y"]);
      expect(modal.isOpen).toBe(false);
    });

    it("does not change the row before it is saved", () => {
      const row = createStatus({ status: "x" });
      enter(control(openModal(row).modal, "Status character"), "y");
      expect(row.status).toBe("x");
    });
  });

  describe.each(CHARACTERFIELDS)("Testing the field '$name'", ({ name, field }) => {
    it("replaces the old character by the new one (#7)", () => {
      const { modal, saved } = openModal(createStatus({ status: "*", [field]: "x" }));
      const input = control(modal, name);

      enter(input, "xy");
      expect(input.value).toBe("y");

      modal.closeEl.click();
      expect(saved[0]).toMatchObject({ [field]: "y" });
    });

    it("replaces it as well if the caret stands in front of it (#7)", () => {
      const input = control(openModal(createStatus({ [field]: "x" })).modal, name);

      input.value = "yx";
      input.setSelectionRange(1, 1);
      input.dispatchEvent(new Event("input"));

      expect(input.value).toBe("y");
    });

    it("keeps an emoji of several code points complete (#7)", () => {
      const input = control(openModal(createStatus({ [field]: "x" })).modal, name);
      enter(input, "x\u26a0\ufe0f");
      expect(input.value).toBe("\u26a0\ufe0f");
    });

    it("can be emptied (#7)", () => {
      const input = control(openModal(createStatus({ [field]: "x" })).modal, name);
      enter(input, "");
      expect(input.value).toBe("");
    });

    it("waits until an input method has finished the character (#7)", () => {
      const { modal, saved } = openModal(createStatus({ status: "*", [field]: "x" }));
      const input = control(modal, name);

      input.value = "x\u00b4";
      input.dispatchEvent(new InputEvent("input", { isComposing: true }));
      expect(input.value).toBe("x\u00b4");

      input.value = "x\u00e9";
      input.dispatchEvent(new CompositionEvent("compositionend"));
      expect(input.value).toBe("\u00e9");

      modal.closeEl.click();
      expect(saved[0]).toMatchObject({ [field]: "\u00e9" });
    });
  });

  describe.each(COLORFIELDS)("Testing the field '$name'", ({ name, opacity, field, opacityfield }) => {
    const picker = (modal: StatusModal): HTMLInputElement => control(modal, name, "input[type='color']");
    // Replaces what only a browser with a theme can compute.
    const computed = (color: string): void => { vi.spyOn(window, "getComputedStyle").mockReturnValue(invalid<CSSStyleDeclaration>({ color })); };

    it("offers the default and the colors of Obsidian, with names that are easy to read (#8, #9)", () => {
      const { modal } = openModal(createStatus());

      expect(values(select(modal, name))).toEqual(["", ...COLORNAMES]);
      expect(texts(select(modal, name))).toEqual([
        "Default",
        "color: red", "color: orange", "color: yellow", "color: green", "color: cyan", "color: blue", "color: purple", "color: pink",
        "color: accent",
        "text: normal", "text: muted", "text: faint", "text: accent", "text: success", "text: warning", "text: error",
        "checkbox: color", "checkbox: border",
        "border: normal"
      ]);
      expect(select(modal, name).value).toBe("");
    });

    it("offers only colors that the theme defines (#9)", () => {
      document.body.style.removeProperty("--color-orange");
      document.body.style.setProperty("--text-muted", " ");
      expect(values(select(openModal(createStatus()).modal, name))).toEqual(["", ...COLORNAMES.filter(color => (color !== "color-orange") && (color !== "text-muted"))]);
    });

    it("offers only the default if the theme defines no color (#9)", () => {
      document.body.removeAttribute("style");
      expect(values(select(openModal(createStatus()).modal, name))).toEqual([""]);
    });

    it("keeps a saved color that the theme does not define (#9)", () => {
      document.body.removeAttribute("style");

      const { modal, saved } = openModal(createStatus({ status: "*", [field]: "text-success" }));
      expect([values(select(modal, name)), select(modal, name).value]).toEqual([["", "text-success"], "text-success"]);

      modal.closeEl.click();
      expect(saved[0]).toMatchObject({ [field]: "text-success" });
    });

    it("shows the selected color in the color picker (#8)", () => {
      const { modal, saved } = openModal(createStatus({ status: "*" }));
      computed("rgb(2, 122, 255)");

      choose(select(modal, name), "color-blue");
      expect(picker(modal).value).toBe("#027aff");

      modal.closeEl.click();
      expect(saved[0]).toMatchObject({ [field]: "color-blue" });
    });

    it("shows black in the color picker if the theme defines no usable color (#8)", () => {
      const { modal } = openModal(createStatus());
      computed("");

      choose(select(modal, name), "color-blue");

      expect(picker(modal).value).toBe("#000000");
    });

    it("shows a color of the theme that only the browser can convert (#14)", () => {
      const { modal, saved } = openModal(createStatus({ status: "*" }));
      const drawn: unknown[] = [];
      const context = {
        fillStyle: "",
        fillRect(...area: number[]): void { drawn.push(this.fillStyle, area); },
        getImageData: () => ({ data: Uint8ClampedArray.from([1, 2, 255, 128]) })
      };
      vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(invalid<null>(context));
      computed("oklch(0.6 0.1 20)");

      choose(select(modal, name), "color-blue");
      expect(picker(modal).value).toBe("#0102ff");
      expect(drawn).toEqual(["oklch(0.6 0.1 20)", [0, 0, 1, 1]]);

      modal.closeEl.click();
      expect(saved[0]).toMatchObject({ [field]: "color-blue" });
    });

    it("draws on a canvas from the helper of Obsidian, which is no longer in the dialog then (#27)", () => {
      const { modal } = openModal(createStatus());
      const createEl  = vi.spyOn(Node.prototype, "createEl");
      computed("oklch(0.6 0.1 20)");

      choose(select(modal, name), "color-blue");

      expect(createEl).toHaveBeenCalledWith("canvas");
      expect(modal.contentEl.querySelector("canvas")).toBeNull();
    });

    it("leaves no element behind when it reads the color of the theme (#8)", () => {
      const { modal } = openModal(createStatus());
      const count = modal.contentEl.querySelectorAll("*").length;

      choose(select(modal, name), "color-blue");

      expect(modal.contentEl.querySelectorAll("*")).toHaveLength(count);
    });

    it("adds the color of the color picker as an option and selects it (#8)", () => {
      const { modal, saved } = openModal(createStatus({ status: "*" }));

      enter(picker(modal), "#aa5500");
      expect([select(modal, name).value, texts(select(modal, name)).at(-1)]).toEqual(["#aa5500", "#aa5500"]);

      modal.closeEl.click();
      expect(saved[0]).toMatchObject({ [field]: "#aa5500" });
    });

    it("replaces this option with the next color, and keeps it when another color is selected (#8)", () => {
      const { modal, saved } = openModal(createStatus({ status: "*" }));

      enter(picker(modal), "#aa5500");
      enter(picker(modal), "#00ff00");
      choose(select(modal, name), "color-red");
      expect(texts(select(modal, name)).slice(-2)).toEqual(["border: normal", "#00ff00"]);

      choose(select(modal, name), "#00ff00");
      expect(picker(modal).value).toBe("#00ff00");

      modal.closeEl.click();
      expect(saved[0]).toMatchObject({ [field]: "#00ff00" });
    });

    it("shows a saved hash value again (#8)", () => {
      const { modal } = openModal(createStatus({ [field]: "#aa5500" }));
      expect([select(modal, name).value, picker(modal).value]).toEqual(["#aa5500", "#aa5500"]);
    });

    it("shows an unknown color as the default, e.g. after a manual change of data.json (#8)", () => {
      const { modal, saved } = openModal(createStatus({ status: "*", [field]: "kackbraun", [opacityfield]: "a" }));
      expect([select(modal, name).value, control(modal, opacity).value]).toEqual(["", "100"]);

      modal.closeEl.click();
      expect(saved[0]).toMatchObject({ [field]: "", [opacityfield]: 100 });
    });

    it("changes the opacity only if there is a color (#8)", () => {
      const { modal, saved } = openModal(createStatus({ status: "*" }));
      const slider = control(modal, opacity);
      expect([slider.type, slider.min, slider.max, slider.disabled]).toEqual(["range", "0", "100", true]);

      choose(select(modal, name), "color-red");
      expect(slider.disabled).toBe(false);

      enter(slider, "40");
      expect(slider.dataset["display"]).toBe("40 %");

      modal.closeEl.click();
      expect(saved[0]).toMatchObject({ [field]: "color-red", [opacityfield]: 40 });
    });

    it("enables the opacity with a color of the color picker, and disables it with the default (#8)", () => {
      const { modal } = openModal(createStatus());

      enter(picker(modal), "#aa5500");
      expect(control(modal, opacity).disabled).toBe(false);

      choose(select(modal, name), "");
      expect(control(modal, opacity).disabled).toBe(true);
    });

    it("shows the opacity in the color picker as well, but not for the default (#8)", () => {
      const { modal } = openModal(createStatus({ [field]: "color-red", [opacityfield]: 40 }));
      const shown = (): string => defined(picker(modal).parentElement, "control").style.getPropertyValue("--status-display-opacity");
      expect(shown()).toBe("0.4");

      enter(control(modal, opacity), "75");
      expect(shown()).toBe("0.75");

      choose(select(modal, name), "");
      expect(shown()).toBe("1");

      enter(picker(modal), "#aa5500");
      expect(shown()).toBe("0.75");
    });
  });

  describe.each(SIZEFIELDS)("Testing the field '$name'", ({ name, field, units }) => {
    it("offers the units, px first (#8)", () => {
      const { modal } = openModal(createStatus());
      expect([texts(select(modal, name)), select(modal, name).value]).toEqual([units, "px"]);
    });

    it("lets the user enter digits only (#8)", () => {
      const input = control(openModal(createStatus()).modal, name);

      expect(["1", "25", ".", "-", "e", "2px"].map(data => accepts(input, data))).toEqual([true, true, false, false, false, false]);
      // e.g. the backspace key
      expect(accepts(input, null)).toBe(true);
      expect(input.inputMode).toBe("numeric");
    });

    it("saves number and unit together, and nothing without a number (#8)", () => {
      const first = openModal(createStatus({ status: "*" })), second = openModal(createStatus({ status: "*", [field]: "3em" }));

      enter(control(first.modal, name), "2");
      choose(select(first.modal, name), "rem");
      enter(control(second.modal, name), "");
      first.modal.close();
      second.modal.close();

      expect([first.saved[0]?.[field], second.saved[0]?.[field]]).toEqual(["2rem", ""]);
    });
  });

  describe("Testing the ways to close class 'StatusModal'", () => {
    it.each([createStatus(), createStatus({ status: "*" })])("discards everything with Escape", row => {
      const { modal, saved } = openModal(row);

      enter(control(modal, "Name"), "changed");

      expect(press(modal).defaultPrevented).toBe(true);
      expect([saved.length, modal.isOpen]).toEqual([0, false]);
    });

    it("leaves Escape to a control that has used it", () => {
      const { modal } = openModal(createStatus());
      const input = control(modal, "Status character");
      input.addEventListener("keydown", event => { event.preventDefault(); });

      input.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));

      expect(modal.isOpen).toBe(true);
    });

    it("saves with a click next to the dialog, but not with the second click of a double click", () => {
      const { modal, saved } = openModal(createStatus({ status: "*" }));

      modal.bgEl.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 2 }));
      expect([saved.length, modal.isOpen]).toEqual([0, true]);

      modal.bgEl.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 1 }));
      expect([saved.length, modal.isOpen]).toEqual([1, false]);
    });

    it("passes on a double click within the dialog", () => {
      const { modal } = openModal(createStatus({ status: "*" }));
      modal.closeEl.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 2 }));
      expect(modal.isOpen).toBe(false);
    });

    it("has no button on a computer (#15)", () => {
      expect(openModal(createStatus()).modal.contentEl.querySelector("button")).toBeNull();
    });

    it.each([createStatus(), createStatus({ status: "*" }), createStatus({ status: "*", borderWidth: "a" })])("discards everything with a button on mobile devices (#15)", row => {
      vi.spyOn(Platform, "isMobile", "get").mockReturnValue(true);
      const { modal, saved } = openModal(row);
      expect(modal.contentEl.querySelector("p")?.textContent).toBe("Closing saves the status, the button \"Discard\" at the end discards the changes.");

      const button = defined(modal.contentEl.querySelector("button"), "button");
      expect(button.textContent).toBe("Discard");

      enter(control(modal, "Name"), "changed");
      button.click();

      expect([saved.length, modal.isOpen]).toEqual([0, false]);
    });

    it("cannot be swiped away on a phone with a problem, and shows it instead (#15)", () => {
      const wrong = openModal(createStatus()).modal, right = openModal(createStatus({ status: "*" })).modal;

      expect([wrong.canDismiss(), right.canDismiss()]).toEqual([false, true]);
      expect([problems(wrong), problems(right)].map(found => Object.keys(found))).toEqual([["Status character"], []]);
      expect([wrong.isOpen, right.isOpen]).toEqual([true, true]);
    });

    it.each([
      ["the close button", (modal: StatusModal & Reachable): void => { modal.closeEl.click(); }],
      ["Escape",           (modal: StatusModal & Reachable): void => { press(modal); }]
    ])("leaves no listener at its window after it was closed with %s (#16)", (_, leave) => {
      const { modal } = openModal(createStatus({ status: "*" }));

      leave(modal);
      window.dispatchEvent(new Event("pagehide"));

      expect(invalid<{ iswindowclosing: boolean }>(modal).iswindowclosing).toBe(false);
    });

    it("closes together with its window, and saves only a valid row", () => {
      const wrong = openModal(createStatus()), right = openModal(createStatus({ status: "*" }));

      window.dispatchEvent(new Event("pagehide"));
      wrong.modal.close();
      right.modal.close();

      expect([wrong.saved.length, wrong.modal.isOpen]).toEqual([0, false]);
      expect([right.saved.length, right.modal.isOpen]).toEqual([1, false]);
    });
  });
});
