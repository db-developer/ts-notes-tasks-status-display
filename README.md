# Status Display for Tasks

**Define how each task status is displayed in Obsidian, without writing CSS.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Built with Grunt](https://cdn.gruntjs.com/builtwith.svg)](https://gruntjs.com/)
![Build & Test](https://github.com/db-developer/ts-notes-tasks-status-display/actions/workflows/ci.yml/badge.svg)
[![Obsidian>=1.15.1](https://img.shields.io/badge/Obsidian-%3E%3D1.15.1-7C4DFF)](https://obsidian.md)

[\[BOTTOM\]](#contributing) • [\[AI\]](AI.md) • [\[CHANGELOG\]](CHANGELOG.md) • [\[LICENSE\]](LICENSE)

[Overview](#overview) • [Features](#features) • [Quick Start](#quick-start) • [Usage](#usage) • [Configuration](#configuration) • [Scope](#what-this-plugin-does-not-do) • [Versioning](#versioning)

---

## Overview

The [Tasks](https://github.com/obsidian-tasks-group/obsidian-tasks) plugin
knows more than "open" and "done": a task can also be cancelled, in progress
or have a status of your own. In your notes, however, many of these statuses
look alike. This plugin is an add-on for Tasks. It lets you choose a symbol,
a color and a border for every status, so that you can tell them apart at a
glance.

> **Note:** This plugin is under development and not yet released.

## Features

- **A table of statuses that you can extend:** you decide which statuses it
  contains and how each of them is displayed.
- **Preview:** the table shows every status exactly as it appears in a note.
- **Strike-through that stops where it should:** only the text after the
  checkbox is struck through, not the list marker and not nested items.
- **Works everywhere:** Live Preview, reading view, the results of Tasks
  queries and pop-out windows. Changes apply at once.
- **Your notes stay as they are:** only the display changes. If you disable
  the plugin, everything looks as before.
- **English and German:** the settings follow the language of Obsidian.

## Quick Start

### Prerequisites

- Obsidian 1.15.1 or later
- The [Tasks](https://github.com/obsidian-tasks-group/obsidian-tasks) plugin

### Installation

As soon as the first version is released:

1. Download `main.js`, `manifest.json` and `styles.css` from the
   [latest release](https://github.com/db-developer/ts-notes-tasks-status-display/releases).
2. Put the three files into the folder
   `.obsidian/plugins/status-display-for-tasks/` of your vault. Create the
   folder if it does not exist.
3. Restart Obsidian and enable **Status Display for Tasks** under
   **Settings → Community plugins**.

## Usage

The plugin works right after you enable it. It starts with three statuses:

| Status | Name | Symbol | Strike through |
| --- | --- | --- | --- |
| `[ ]` | Todo | none | no |
| `[x]` | Done | ✔️ | yes |
| `[-]` | Cancelled | ❌ | yes |

To change them, open **Settings → Status Display for Tasks**:

- **Add status** adds a row to the table.
- The pencil opens a row for editing.
- The trash can removes a row at once. The status then looks as it does
  without this plugin.

A row opens in a window of its own:

- **Closing the window saves the status.** If a value is not valid, the
  window stays open and shows the problem at its field.
- **Esc discards your changes.**

### Examples

These three rows add an important task, a task in progress and a question:

| Status | Name | Symbol | Color | Border width | Border color | Corner radius | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `[!]` | Important | `!` | `red` | none | none | none | A red exclamation mark instead of the checkbox |
| `[/]` | In progress | none | `orange` | none | none | none | The ticked checkbox in orange |
| `[?]` | Question | `?` | `var(--color-blue)` | `2` | `var(--color-blue)` | `50%` | A blue question mark in a blue circle |

"none" means that the field stays empty. To see all six statuses, copy these
tasks into a note:

```markdown
- [ ] Buy bread
- [x] Buy milk
- [-] Buy butter
- [!] Pay the invoice
- [/] Clean the kitchen
- [?] Call the plumber
```

## Configuration

### Statuses

Only the status character is required. A field that you leave empty does not
change the display of Obsidian or of your theme.

| Field | Examples | Effect |
| --- | --- | --- |
| Status character | `x`, `-`, `!` | The character between the brackets. Each character can have one row. |
| Name | `Done` | Shown only in the settings. |
| Symbol | `✔️`, `?` | Shown instead of the checkbox. |
| Strike through | on, off | Strikes through the text after the checkbox. |
| Color | `#ff0000`, `red`, `var(--color-red)` | Color of the symbol or, without a symbol, of the ticked checkbox. Emojis keep their own colors. |
| Border width | `2`, `2px`, `0.1em` | Width of the border around the checkbox or the symbol. A number without a unit means pixels. |
| Border color | `#ff0000`, `red`, `var(--color-red)` | Color of the border. |
| Corner radius | `4`, `50%`, `8 0 8 0` | Rounds the corners. Up to four values, clockwise from the top left corner. |

A row for `x` also applies to `[X]`, unless `X` has a row of its own.

### Done date

| Option | Default | Effect |
| --- | --- | --- |
| Show the done date with a check mark | off | Shows ✔️ instead of the ✅ that Tasks writes in front of the done date. |

This option, too, only changes the display. Your note still contains the ✅,
so Tasks finds the done date as before.

## What This Plugin Does Not Do

To avoid misunderstandings, this plugin intentionally does **not**:

- change your notes,
- create statuses in Tasks or change what happens when you click a checkbox:
  that is set up in the settings of Tasks,
- read the statuses from the settings of Tasks: a status that you add there
  needs a row here before its display changes.

Good to know:

- Themes and CSS snippets can also style checkboxes. If one of them uses
  stricter rules for the same checkbox, its display wins.
- The plugin is not limited to the desktop app, but so far it has been tested
  only there.

## Documentation & Resources

- [Changelog](CHANGELOG.md): version history and release notes
- [Design decisions](docs/design-decisions.md): why the plugin is built the
  way it is
- [AI report](AI.md): about AI-assisted development in this repository
- [License](LICENSE): full license text

## Versioning

This plugin follows [Semantic Versioning](https://semver.org/).

The public interface of the plugin is:

- the settings: their fields, the values they accept and their defaults, as
  described under [Configuration](#configuration),
- the settings you have saved: a new version can read them,
- the lowest supported version of Obsidian (`minAppVersion` in
  `manifest.json`).

Not part of the public interface:

- the modules in `src/lib/`,
- the generated CSS and the CSS classes of the settings page,
- the texts and messages of the plugin.

Changes are classified as follows:

- **Major:** removing a setting or an accepted value; changing a default or
  documented behavior; a version that cannot read saved settings; raising the
  lowest supported version of Obsidian.
- **Minor:** new settings, additional accepted values; marking a part of the
  public interface as deprecated without removing it.
- **Patch:** bug fixes that restore documented behavior; documentation;
  internal changes that leave the public interface unchanged.
- In doubt, a change is major.

Breaking changes are announced: before a major release removes or changes a
part of the public interface, a minor release marks it as deprecated, in this
README and in the section "Deprecated" of the [CHANGELOG](CHANGELOG.md).

## Contributing

Contributions are welcome! Please open an issue on
[GitHub](https://github.com/db-developer/ts-notes-tasks-status-display/issues).

[\[TOP\]](#overview) • [\[AI\]](AI.md) • [\[CHANGELOG\]](CHANGELOG.md) • [\[LICENSE\]](LICENSE)
