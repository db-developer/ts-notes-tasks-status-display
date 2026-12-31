# Changelog

[\[BOTTOM\]](#010---2026-12-30) • [\[AI\]](AI.md) • [\[LICENSE\]](LICENSE) • [\[README\]](README.md)

This file records every change that affects users of the package, including changes to what its documentation says. Changes to files that only concern the repository, updates of devDependencies and pure revisions of the documentation (typos, style, rewording) are not recorded. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), with the deviations listed in [docs/design-decisions.md](docs/design-decisions.md); versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased] - \<date\>

### Added

- No additions yet

### Changed

- No changes yet

### Deprecated

- No deprecations yet

### Removed

- No removals yet

### Fixed

- No fixes yet

### Security

- No security fixes yet

## [0.1.4] - 2026-12-31

### Added

- The README announces version 1.0.0: it has no breaking changes and says that the plugin is complete and ready for productive use. After that, new features follow only if users ask for them (#47)

## [0.1.3] - 2026-12-31

### Added

- The documentation has a contributing guide: how to propose and submit a change (#36)

### Changed

- The README shows the lowest supported version of Obsidian with an image from this repository, no longer with one from an external service (#35)

## [0.1.2] - 2026-12-31

### Added

- The files of a release carry an artifact attestation, so that users can verify that they were built from this repository (#25)
- The search in the settings of Obsidian finds the plugin by the titles of its tabs (#31)

### Changed

- The plugin asks Obsidian for its language and no longer reads it from the local storage. If no language is set in Obsidian, the settings page now follows the language of the system, like Obsidian itself; so far, it was in English (#29)

## [0.1.1] - 2026-12-30

### Fixed

- In Live Preview, the strike-through starts at the text of the task, no longer at the space before it (#21)

## [0.1.0] - 2026-12-30

### Added

- Configurable display of task statuses: a table in the settings defines symbol, strike-through, color and border of each status, in English and German (#1)
- Option to show the done date of a task with ✔️ instead of ✅, off by default (#1)

[\[TOP\]](#changelog) • [\[AI\]](AI.md) • [\[LICENSE\]](LICENSE) • [\[README\]](README.md)

<!-- markdownlint-configure-file { "MD024": { "siblings_only": true }, "template-version": "2026-12-30 05:53" } -->
