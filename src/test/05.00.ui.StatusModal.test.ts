/**
 * Dialog for one row of the table.
 *
 *//*
 *  src/test/05.00.ui.StatusModal.test.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import { App                } from "obsidian";
import { createStatus       } from "../lib/settings";
import { StatusModal        } from "../lib/ui/StatusModal";
import { defined,
         invalid            } from "./helpers";
import type { StatusDisplay } from "../lib/settings";

const APP = invalid<App>({});

/** The parts of the replacement for the dialog of Obsidian that a user can reach. */
interface Reachable { isOpen: boolean; bgEl: HTMLElement; closeEl: HTMLElement }

function openModal(display: StatusDisplay, others: string[] = []): { modal: StatusModal & Reachable; saved: StatusDisplay[] } {
  const saved: StatusDisplay[] = [];
  const modal = new StatusModal(APP, display, others, result => { saved.push(result); });
  modal.open();
  return { modal: invalid<StatusModal & Reachable>(modal), saved };
}

const inputs = (modal: StatusModal): HTMLInputElement[] => Array.from(modal.contentEl.querySelectorAll("input"));

function enter(input: HTMLInputElement | undefined, value: string): void {
  const element = defined(input, "input");
  element.value = value;
  element.dispatchEvent(new Event("input"));
}

const press = (modal: StatusModal, init: KeyboardEventInit = {}): KeyboardEvent => {
  const event = new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true, ...init });
  modal.contentEl.dispatchEvent(event);
  return event;
};

/** Returns the messages by the names of the fields they are shown at. */
const problems = (modal: StatusModal): Record<string, string> => Object.fromEntries(
  Array.from(modal.contentEl.querySelectorAll<HTMLElement>(".setting-item"))
    .map(item => [item.dataset["name"] ?? "", item.querySelector(".status-display-problem")?.textContent ?? ""] as const)
    .filter(([, message]) => message !== ""));

describe("05.00.ui.StatusModal.test.ts", () => {
  afterEach(() => { document.body.replaceChildren(); });

  describe("Testing class 'StatusModal'", () => {
    it("shows the values of the row, and how to save", () => {
      const { modal } = openModal(createStatus({ status: "x", name: "Done", symbol: "✔️", strikeThrough: true, color: "#ff0000", borderWidth: "2", borderColor: "red", borderRadius: "4" }));
      expect(inputs(modal).map(input => input.type === "checkbox" ? input.checked : input.value))
        .toEqual(["x", "Done", "✔️", true, "#ff0000", "#ff0000", "2", "red", "#000000", "4"]);
      expect(modal.contentEl.querySelector("p")?.textContent).toBe("Closing saves the status, Esc discards the changes.");
      expect(modal.contentEl.querySelector("button")).toBeNull();
    });
    it("saves the changed values when it is closed", () => {
      const { modal, saved } = openModal(createStatus());
      const [status, name, symbol, strike, color, , width, borderColor, , radius] = inputs(modal);
      enter(status, "*"); enter(name, "Star"); enter(symbol, "⭐"); enter(color, "gold"); enter(width, "1"); enter(borderColor, "red"); enter(radius, "50%");
      defined(strike, "strike-through").click();
      modal.closeEl.click();
      expect(saved).toEqual([{ status: "*", name: "Star", symbol: "⭐", strikeThrough: true, color: "gold", borderWidth: "1", borderColor: "red", borderRadius: "50%" }]);
      expect(modal.isOpen).toBe(false);
    });
    it("saves only once", () => {
      const { modal, saved } = openModal(createStatus({ status: "*" }));
      modal.close();
      modal.close();
      expect(saved).toHaveLength(1);
    });
    it("takes over the colors of the color pickers", () => {
      const { modal, saved } = openModal(createStatus({ status: "*" }));
      enter(inputs(modal)[5], "#00ff00");
      enter(inputs(modal)[8], "#0000ff");
      expect([inputs(modal)[4]?.value, inputs(modal)[7]?.value]).toEqual(["#00ff00", "#0000ff"]);
      modal.closeEl.click();
      expect(saved[0]).toMatchObject({ color: "#00ff00", borderColor: "#0000ff" });
    });
    it("shows every problem at its field, saves nothing and stays open", () => {
      const { modal, saved } = openModal(createStatus({ status: "x", color: "#x", borderWidth: "a", borderColor: "1", borderRadius: "b" }), ["x"]);
      modal.closeEl.click();
      expect(problems(modal)).toEqual({
        "Status character": "This status character is already in the table.",
        "Color":            "The color is not valid.",
        "Border width":     "The border width is not valid.",
        "Border color":     "The border color is not valid.",
        "Corner radius":    "The corner radius is not valid."
      });
      expect(saved).toEqual([]);
      expect(modal.isOpen).toBe(true);
    });
    it("moves the focus to the first wrong field", () => {
      const { modal } = openModal(createStatus({ status: "*", color: "#x", borderRadius: "b" }));
      modal.closeEl.click();
      expect(document.activeElement).toBe(inputs(modal)[4]);
    });
    it("does not save a new, empty row", () => {
      const { modal, saved } = openModal(createStatus());
      modal.closeEl.click();
      expect(problems(modal)).toEqual({ "Status character": "Enter exactly one status character." });
      expect([saved.length, modal.isOpen]).toEqual([0, true]);
    });
    it("removes a problem when its field is changed, also by the color picker", () => {
      const { modal } = openModal(createStatus({ status: "x", color: "#x" }), ["x"]);
      modal.closeEl.click();
      enter(inputs(modal)[0], "y");
      expect(problems(modal)).toEqual({ "Color": "The color is not valid." });
      enter(inputs(modal)[5], "#00ff00");
      expect(problems(modal)).toEqual({});
    });
    it("saves on the next attempt, after the problems are solved", () => {
      const { modal, saved } = openModal(createStatus({ status: "x" }), ["x"]);
      modal.closeEl.click();
      enter(inputs(modal)[0], "y");
      modal.closeEl.click();
      expect(saved.map(row => row.status)).toEqual(["y"]);
      expect(modal.isOpen).toBe(false);
    });
    it("does not change the row before it is saved", () => {
      const row = createStatus({ status: "x" });
      enter(inputs(openModal(row).modal)[0], "y");
      expect(row.status).toBe("x");
    });
  });

  describe("Testing the ways to close class 'StatusModal'", () => {
    it.each([createStatus(), createStatus({ status: "*" })])("discards everything with Escape", row => {
      const { modal, saved } = openModal(row);
      enter(inputs(modal)[1], "changed");
      expect(press(modal).defaultPrevented).toBe(true);
      expect([saved.length, modal.isOpen]).toEqual([0, false]);
    });
    it("leaves Escape to a control that has used it", () => {
      const { modal } = openModal(createStatus());
      defined(inputs(modal)[0], "input").addEventListener("keydown", event => { event.preventDefault(); });
      defined(inputs(modal)[0], "input").dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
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
    it("removes each pagehide listener from its original window on close or Escape", () => {
      const win = new EventTarget();
      const added = vi.spyOn(win, "addEventListener");
      const removed = vi.spyOn(win, "removeEventListener");
      for (const escape of [false, true]) {
        const modal = new StatusModal(APP, createStatus({ status: "*" }), [], vi.fn());
        Object.defineProperty(modal.containerEl, "win", { value: win, configurable: true });
        modal.open();
        Object.defineProperty(modal.containerEl, "win", { value: window });
        if (escape) press(modal);
        else invalid<Reachable>(modal).closeEl.click();
        expect(removed.mock.calls).toEqual(added.mock.calls.map(([event, listener]) => [event, listener]));
      }
      expect(added).toHaveBeenCalledTimes(2);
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
