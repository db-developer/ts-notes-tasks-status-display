# Grunt tasks

[\[BOTTOM\]](#feedback) • [\[AI\]](../AI.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

This guide describes how to test and build `ts-notes-tasks-status-display`
from its sources. It assumes that you are familiar with
[git](https://git-scm.com/), [npm](https://www.npmjs.com/) and
[Grunt](https://gruntjs.com/).

## Getting started

1. Fork or clone the repository
   <https://github.com/db-developer/ts-notes-tasks-status-display>.
2. Open a shell in the project root.
3. Make sure that a Node.js version that satisfies `engines.node` in
   `package.json` is on the `PATH`.
4. Run `npm install`. It installs the versions locked in
   `package-lock.json`.

Grunt is a devDependency of this project. Run its tasks with
`npx grunt <task>`. The npm scripts `build`, `deploy` and `clean` call the
Grunt tasks of the same name.

## Tasks

| Task | Steps | Result |
| --- | --- | --- |
| `build` | `call_rollup:build` | The bundled plugin, `main.js` in the project root |
| `deploy` | `build`, `mkdir:deploy`, `copy:deploy` | `main.js`, `manifest.json` and `styles.css` in the plugin folder of a test vault (see [Deploying to a test vault](#deploying-to-a-test-vault)) |
| `clean` | `clean:build` | Removes `main.js` and the whole folder `build/`, including the coverage report |

There is no default task: `npx grunt` without a task name fails. `Gruntfile.js`
registers the tasks; the configuration of the single steps is in
`.config/grunt/`, one file per step.

These npm scripts run without Grunt (see [Deviations](#deviations)):

| Script | Tool | Result |
| --- | --- | --- |
| `npm test` | Vitest | Runs all tests |
| `npm run coverage` | Vitest | Runs all tests and fails if the coverage is below 100 %; report in `build/coverage/` |
| `npm run lint` | ESLint | Fails on every error and every warning |
| `npm run typecheck` | TypeScript | Checks the types of the sources and the tests, writes no files |

## Deploying to a test vault

`npx grunt deploy` builds the plugin and copies the three files that Obsidian
installs into a vault, so that you can try a change in the running app. The
saved settings of the plugin in that vault (`data.json`) are not touched.
Reload the plugin or restart Obsidian afterwards.

The target folder is the constant `DEPLOYDIR` in `Gruntfile.js`. It leads to
the test vault of the developer, outside the repository, and the task creates
the folder if it does not exist. Set your own folder there before you run the
task, and leave this change out of your pull request.

## Testing

The code is tested with [Vitest](https://vitest.dev/), in the simulated browser
environment of [jsdom](https://github.com/jsdom/jsdom). The package `obsidian`
contains only types, so a hand-written replacement of its API in
`src/test/__mocks__/` takes its place. The coverage thresholds are 100 % for
lines, statements, functions and branches.

The tests run in a fixed order, from the most basic checks to the behavior. A
failing test thus shows whether a precondition is missing or the code under test
is wrong. Vitest finds only one file, `src/test/00.00.sequence.of.test.ts`. It
imports all other test files in their order:

| Number | Content |
| --- | --- |
| `00.05` | Tools of the project, in `src/test/@config/` |
| `00.10`, `00.20` | Preconditions: the bundled libraries and `manifest.json` |
| `01`, `04` | `src/lib/settings/`: values and defaults, then the check of a status |
| `02` | `src/lib/css/` |
| `03` | `src/lib/i18n/` |
| `05` | `src/lib/ui/` |
| `06` | `src/lib/plugin/` |
| `07` | The examples of `README.md` |
| `90` | The entry module `src/lib/main.ts` |

A new test file gets the number of its place in this order and is imported in
`00.00.sequence.of.test.ts`. A file that is not imported there never runs.

## The build bundles the entry module with Rollup

`npx grunt build` compiles and bundles the entry module `src/lib/main.ts` with
Rollup into `main.js` (CommonJS). The libraries that the plugin uses are part of
the bundle. Only `obsidian` is not: the app provides it.

### The common process

All Grunt packages of db-developer are built and packed by the same process:
lint, prepare an empty `build/`, copy the files of the package, write a reduced
`package.json`, bundle the entry module with Rollup, and pack `build/` with
`npm pack`. The guide of `grunt-call-rollup` describes
[the steps and their reasons](https://github.com/db-developer/grunt-call-rollup/blob/master/docs/grunt.md#the-build-bundles-the-entry-module-with-rollup).

### Deviations

This project is a plugin for Obsidian, not an npm package. Therefore it takes
over only the step with Rollup:

- **`main.js` is written into the project root, not into `build/`.** The release
  workflow takes it from there, together with `manifest.json` and `styles.css`.
  The file is not versioned.
- **Nothing is packed.** There is no task `dist` and no reduced `package.json`,
  because the plugin is not published on npm. The three files are attached to a
  GitHub release.
- **The tests run with Vitest, and npm starts them without Grunt.** Vitest
  runs TypeScript directly and measures the coverage itself. A Grunt task would
  only pass on the call.
- **Lint, type check, tests and build are separate commands.** No task runs them
  all. A change is done when `npm run coverage`, `npm run lint`,
  `npm run typecheck` and `npm run build` pass. The CI and the release workflow
  run all four.

## Outdated dependencies

In the Grunt packages of db-developer, the test run
[fails on outdated dependencies](https://github.com/db-developer/grunt-call-rollup/blob/master/docs/grunt.md#tests-fail-on-outdated-dependencies).
This project has no such check: neither the tests nor the CI compare the
installed versions with the latest ones.

- `npm outdated` lists the outdated packages.
- The package `obsidian` stays behind its latest version on purpose (see
  [design decisions](design-decisions.md#the-types-of-obsidian-are-older-than-its-lowest-supported-version)).

## Tested platforms

The plugin is developed on Windows, and the CI runs the tests again on Linux.
The CI uses Node.js 24, the lowest version that `engines.node` in
`package.json` allows. Newer versions are allowed, but the CI does not test
them.

## Feedback

Do you feel this guide is missing essential information? Found a typo?
Please file an issue on
[GitHub](https://github.com/db-developer/ts-notes-tasks-status-display/issues).

[\[TOP\]](#grunt-tasks) • [\[AI\]](../AI.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

<!-- markdownlint-configure-file { "MD024": { "siblings_only": true }, "template-version": "2026-12-30 05:53" } -->
