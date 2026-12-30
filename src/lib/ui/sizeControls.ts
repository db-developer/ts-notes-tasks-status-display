/**
 *  src/lib/ui/sizeControls.ts: ts-notes-tasks-status-display
 *
 *  A size of the dialog: a field for a whole number and a select box for its unit.
 *
 *  @module ts-notes-tasks-status-display/ui/sizeControls
 *
 *//*
 *  Issues:
 *  - #8 Select colors and units in the status dialog instead of typing them
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
import      { DropdownComponent,
              TextComponent } from "obsidian";
import      { toSize        } from "../settings";
import type { SizeUnit      } from "../settings";

// Every character that is no digit.
const NODIGIT = /\D/;

/**
 *  Adds the two controls to a setting. Without a number, the size is empty.
 *
 *  @param container - The element that gets the controls.
 *  @param units - The units that can be selected; the first one is the default.
 *  @param value - The size, e.g. `2px`; an invalid one is shown as it is.
 *  @param onChange - Gets number and unit as one text.
 *
 *  @returns The field for the number.
 *  @throws TypeError if there are no units.
 *
 *  @issues #8
 */
export function addSizeControls(container: HTMLElement, units: readonly SizeUnit[], value: string, onChange: (value: string) => void): HTMLInputElement {
  const size = toSize(value, units);
  const text = new TextComponent(container).setValue(size?.amount ?? value);
  const unit = new DropdownComponent(container);

  units.forEach(name => { unit.addOption(name, name); });
  if (size) unit.setValue(size.unit);

  const change = (): void => {
    const amount = text.getValue();
    onChange(amount && (amount + unit.getValue()));
  };

  text.onChange(change);
  unit.onChange(change);

  text.inputEl.inputMode = "numeric";
  text.inputEl.addEventListener("beforeinput", event => {
    if (event.data && NODIGIT.test(event.data)) event.preventDefault();
  });

  return text.inputEl;
}
