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

function openModal(display: StatusDisplay, others: string[] = []): { modal: StatusModal; saved: StatusDisplay[] } {
  const saved: StatusDisplay[] = [];
  const modal = new StatusModal(APP, display, others, result => { saved.push(result); });
  modal.open();
  return { modal, saved };
}

const inputs = (modal: StatusModal): HTMLInputElement[] => Array.from(modal.contentEl.querySelectorAll("input"));

function enter(input: HTMLInputElement | undefined, value: string): void {
  const element = defined(input, "input");
  element.value = value;
  element.dispatchEvent(new Event("input"));
}

function clickSave(modal: StatusModal): void { defined(modal.contentEl.querySelector("button"), "save button").click(); }

const problems = (modal: StatusModal): string[] => Array.from(modal.contentEl.querySelectorAll(".status-display-problems li"), li => li.textContent ?? "");

describe("05.00.ui.StatusModal.test.ts", () => {
  describe("Testing class 'StatusModal'", () => {
    it("shows the values of the row", () => {
      const { modal } = openModal(createStatus({ status: "x", name: "Done", symbol: "✔️", strikeThrough: true, color: "#ff0000", borderWidth: "2", borderColor: "red", borderRadius: "4" }));
      expect(inputs(modal).map(input => input.type === "checkbox" ? input.checked : input.value))
        .toEqual(["x", "Done", "✔️", true, "#ff0000", "#ff0000", "2", "red", "#000000", "4"]);
    });
    it("saves the changed values and closes", () => {
      const { modal, saved } = openModal(createStatus());
      const [status, name, symbol, strike, color, , width, borderColor, , radius] = inputs(modal);
      enter(status, "*"); enter(name, "Star"); enter(symbol, "⭐"); enter(color, "gold"); enter(width, "1"); enter(borderColor, "red"); enter(radius, "50%");
      defined(strike, "strike-through").click();
      clickSave(modal);
      expect(saved).toEqual([{ status: "*", name: "Star", symbol: "⭐", strikeThrough: true, color: "gold", borderWidth: "1", borderColor: "red", borderRadius: "50%" }]);
      expect(invalid<{ isOpen: boolean }>(modal).isOpen).toBe(false);
    });
    it("takes over the colors of the color pickers", () => {
      const { modal, saved } = openModal(createStatus({ status: "*" }));
      enter(inputs(modal)[5], "#00ff00");
      enter(inputs(modal)[8], "#0000ff");
      expect([inputs(modal)[4]?.value, inputs(modal)[7]?.value]).toEqual(["#00ff00", "#0000ff"]);
      clickSave(modal);
      expect(saved[0]).toMatchObject({ color: "#00ff00", borderColor: "#0000ff" });
    });
    it("shows the problems, saves nothing and stays open", () => {
      const { modal, saved } = openModal(createStatus({ status: "x", color: "#x" }), ["x"]);
      clickSave(modal);
      expect(problems(modal)).toHaveLength(2);
      expect(saved).toEqual([]);
      expect(invalid<{ isOpen: boolean }>(modal).isOpen).toBe(true);
    });
    it("replaces the problems on the next attempt", () => {
      const { modal, saved } = openModal(createStatus({ status: "x" }), ["x"]);
      clickSave(modal);
      enter(inputs(modal)[0], "y");
      clickSave(modal);
      expect(problems(modal)).toEqual([]);
      expect(saved).toHaveLength(1);
    });
    it("does not change the row before it is saved", () => {
      const row = createStatus({ status: "x" });
      enter(inputs(openModal(row).modal)[0], "y");
      expect(row.status).toBe("x");
    });
  });
});
