/**
 * Imports all tests in their fixed, staged order. It is the only file Vitest discovers.
 *
 *//*
 *  src/test/00.00.sequence.of.test.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #2 Set up build, tests and CI
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import "./00.10.preconditions.test";
import "./00.20.manifest.test";
import "./01.00.settings.test";
import "./02.00.css.values.test";
import "./02.10.css.generate.test";
import "./02.20.css.StyleSheets.test";
import "./03.00.i18n.test";
import "./04.00.settings.check.test";
import "./05.00.ui.StatusModal.test";
import "./05.10.ui.tabs.test";
import "./06.00.plugin.test";
import "./07.00.readme.test";
import "./90.00.main.test";
