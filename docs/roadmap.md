# Roadmap

[\[BOTTOM\]](#feedback) • [\[AI\]](../AI.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

Where `ts-notes-tasks-status-display` is meant to go: the goal of its
further development, the current state, the planned releases, known limits
and collected ideas. Nothing here is a promise. There are no dates, the
content of a planned release can change, and an idea is not a decision.
Work is tracked as issues in the repository; released changes are listed
in [CHANGELOG.md](../CHANGELOG.md).

## Goal

Everyone who uses the Tasks plugin can tell the statuses of their tasks apart
at a glance, without writing CSS. The plugin stays a small add-on for Tasks:
the user decides how each status looks, and only the display changes, never a
note.

## Current state

- A table in the settings defines the display of each status: symbol,
  strike-through, color and border. The plugin generates the CSS from it and
  applies it to all windows of Obsidian.
- Colors are selected from the theme or with a color picker, sizes have a unit
  from a list.
- The settings page is available in English and German. On phones and tablets,
  its dialog has a button to discard changes.
- The code has been reviewed by the developer.
- In the opinion of its developer, the plugin is complete. It is still
  maintained: bugs are fixed, dependencies are updated, and the plugin is
  adapted to new versions of Obsidian and Tasks if necessary. New features
  follow only if users ask for them.

## Planned releases

The README, section [versioning](../README.md#versioning), defines what a
major, a minor and a patch release may change. Patch releases are not
planned: they follow when a bug is fixed.

| Version | Kind | Topic | State |
| --- | --- | --- | --- |
| 1.0.0 | major | Ready for productive use, without breaking changes | announced |

<!-- volatile begin: legend of the marks; check it on every update, do not copy it unchanged -->

<!-- volatile end -->

### 1.0.0: ready for productive use

- **The version shows that the plugin is no longer experimental.** Nothing
  changes for users, and saved settings stay valid
  ([design decision](design-decisions.md#version-100-comes-without-breaking-changes),
  [#48](https://github.com/db-developer/ts-notes-tasks-status-display/issues/48)).

No release is planned after 1.0.0.

## Known limits

- Themes and CSS snippets can also style checkboxes. If one of them uses
  stricter rules for the same checkbox, its display wins.
- Obsidian accepts most emojis only as a symbol, not as a status character.
- In Live Preview, a short piece of the strike-through stays visible before the
  text if the font has a very wide space, e.g. a monospace font.
- In Live Preview, the check mark for the done date applies to the whole line
  of a task: symbol and date are plain text there, which CSS cannot select.
- Obsidian documents no way to tell Escape from the close button of a dialog,
  or to refuse a swipe on phones. The plugin relies on undocumented methods for
  both ([design decision](design-decisions.md#the-dialog-of-a-status-has-no-save-button)).
- The plugin has been tested in the desktop app only, the display for mobile
  devices with the emulation of Obsidian.

## Ideas and open questions

These ideas are implemented only if users ask for them. If you would like to have
one of them, please open an
[issue](https://github.com/db-developer/ts-notes-tasks-status-display/issues).

- **Colors for the text of a task.** The text gets a color of its own, or one that
  depends on the urgency of the task (its priority or due date) or on whether it
  is open or done.
- **Colors for the background of a task.** Like the color of the text, the
  background depends on the urgency or on the status of the task.

Open question: Tasks marks priority and dates for CSS only in the reading view and
in the results of its queries, not in Live Preview
([documentation of Tasks](https://publish.obsidian.md/tasks/Advanced/Styling)).
Colors that depend on the urgency need another way there.

## Feedback

Do you feel this page is missing essential information? Found a typo?
Please file an issue in the repository of this project.

[\[TOP\]](#roadmap) • [\[AI\]](../AI.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

<!-- template version: 2026-12-30 05:53 -->
