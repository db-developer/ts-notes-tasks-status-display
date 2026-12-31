# Status Display for Tasks

**Define how each task status is displayed in Obsidian, without writing CSS.**

**Compatible with the Obsidian plugin [Tasks](https://github.com/obsidian-tasks-group/obsidian-tasks):**
your statuses look the same in your notes and in the results of Tasks queries.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Built with Grunt](https://cdn.gruntjs.com/builtwith.svg)](https://gruntjs.com/)
![Build & Test](https://github.com/db-developer/ts-notes-tasks-status-display/actions/workflows/ci.yml/badge.svg)
[![codecov](https://codecov.io/gh/db-developer/ts-notes-tasks-status-display/branch/master/graph/badge.svg)](https://codecov.io/gh/db-developer/ts-notes-tasks-status-display)
[![Obsidian>=1.15.1](docs/images/obsidian-version.svg)](https://obsidian.md)

[\[BOTTOM\]](#contributing) • [\[AI\]](AI.md) • [\[CHANGELOG\]](CHANGELOG.md) • [\[LICENSE\]](LICENSE)

[Overview](#overview) • [Features](#features) • [Quick Start](#quick-start) • [Usage](#usage) • [Configuration](#configuration) • [Scope](#what-this-plugin-does-not-do) • [Versioning](#versioning)

---

> **Version 1.0.0 is coming.** It has no breaking changes: the plugin works as
> before, and your settings stay as they are. The new number only says that the
> plugin is complete and ready for productive use. After that, new features follow
> only if users ask for them. Do you miss something, such as
> [colors for the text of a task](docs/roadmap.md#ideas-and-open-questions)?
> Please open an [issue](https://github.com/db-developer/ts-notes-tasks-status-display/issues).

## Overview

The [Tasks](https://github.com/obsidian-tasks-group/obsidian-tasks) plugin
knows more than "open" and "done": a task can also be cancelled, in progress
or have a status of your own. In your notes, however, many of these statuses
look alike. This plugin is an add-on for Tasks. It lets you choose a symbol,
a color and a border for every status, so that you can tell them apart at a
glance:

![A note with six tasks: an open task with an empty checkbox, a done task with a green check mark and a cancelled task with a red cross, both struck through, an important task with a red exclamation mark, a task in progress with an orange checkbox and a question with a blue question mark in a circle](docs/images/note.png)

The section [Examples](#examples) shows how to set up these six statuses.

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

The plugin is listed in the
[Obsidian community directory](https://community.obsidian.md/plugins/status-display-for-tasks):

1. In Obsidian, open **Settings → Community plugins** and select **Browse**.
2. Search for **Status Display for Tasks** and select **Install**.
3. Select **Enable**.

You can also install it with [BRAT](https://github.com/TfTHacker/obsidian42-brat),
a plugin that installs and updates other plugins directly from their GitHub
releases:

1. Install and enable **BRAT** under **Settings → Community plugins**.
2. Run the command **BRAT: Plugins: Add a beta plugin for testing (with or
   without version)**.
3. Enter `https://github.com/db-developer/ts-notes-tasks-status-display`, select
   **Latest version** and then **Add plugin**.

To install it by hand instead:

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

With the three rows from the [examples](#examples), the table looks like this:

![The settings page with a table of the six statuses: each row shows the status character, the name as the task is displayed in a note, a pencil and a trash can; below the table is the button "Add status"](docs/images/settings.png)

A row opens in a window of its own:

- **Closing the window saves the status.** If a value is not valid, the
  window stays open and shows the problem at its field.
- **Esc discards your changes.** On phones and tablets, the button **Discard**
  at the end of the window does the same.

### Examples

These three rows add an important task, a task in progress and a question:

| Status | Name | Symbol | Color | Border width | Border color | Corner radius | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `[!]` | Important | `!` | color: red | none | Default | none | A red exclamation mark instead of the checkbox |
| `[/]` | In progress | none | color: orange | none | Default | none | The ticked checkbox in orange |
| `[?]` | Question | `?` | color: blue | `2px` | color: blue | `50%` | A blue question mark in a blue circle |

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

| Field | Values | Effect |
| --- | --- | --- |
| Status character | One character | The character between the brackets. Each character can have one row. Obsidian accepts most emojis only as a symbol, not as a status character. |
| Name | Any text | Shown only in the settings. |
| Symbol | One character or emoji | Shown instead of the checkbox. |
| Strike through | on, off | Strikes through the text after the checkbox. |
| Color | Default, a color of the theme or a color from the color picker | Color of the symbol or, without a symbol, of the ticked checkbox. Emojis keep their own colors. |
| Opacity of the color | 0 % to 100 % | Makes the color transparent, and emojis paler. |
| Border width | A whole number and a unit: `px`, `em`, `rem` | Width of the border around the checkbox or the symbol. |
| Border color | The same as for the color | Color of the border. |
| Opacity of the border color | 0 % to 100 % | Makes the border transparent. |
| Corner radius | A whole number and a unit: `px`, `em`, `rem`, `%` | Rounds all corners. |

You can select these colors of the theme:

| Group | Colors |
| --- | --- |
| Palette | `color: red`, `color: orange`, `color: yellow`, `color: green`, `color: cyan`, `color: blue`, `color: purple`, `color: pink` |
| Accent | `color: accent` |
| Text | `text: normal`, `text: muted`, `text: faint`, `text: accent` |
| Meaning | `text: success`, `text: warning`, `text: error` |
| Checkbox | `checkbox: color`, `checkbox: border` |
| Border | `border: normal` |

They follow your theme: `color: red` looks as your theme defines red. A color
that your theme does not define is not in the list. A color from the color
picker appears in the list as a value such as `#aa5500` and stays the same in
every theme.

A row for `x` also applies to `[X]`, unless `X` has a row of its own.

### Done date

| Option | Default | Effect |
| --- | --- | --- |
| Show the done date with a check mark | off | Shows ✔️ instead of the ✅ that Tasks writes in front of the done date. |

This option, too, only changes the display. Your note still contains the ✅,
so Tasks finds the done date as before.

In Live Preview, the option applies to the whole line of a task: a ✅ that you
write into the text of the task is shown as ✔️ as well. In the reading view, only
the done date changes.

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
- [Roadmap](docs/roadmap.md): goal, planned releases, known limits and ideas
- [Grunt tasks](docs/grunt.md): how to test, build and deploy the plugin from its
  sources
- [Obsidian vault](docs/obsidian.md): why this repository is a vault, and which
  plugins it contains
- [Contributing guidelines](CONTRIBUTING.md): how to propose and submit a
  change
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

Contributions are welcome! Please read the
[contributing guidelines](CONTRIBUTING.md) or open an issue on
[GitHub](https://github.com/db-developer/ts-notes-tasks-status-display/issues).

[\[TOP\]](#overview) • [\[AI\]](AI.md) • [\[CHANGELOG\]](CHANGELOG.md) • [\[LICENSE\]](LICENSE)
