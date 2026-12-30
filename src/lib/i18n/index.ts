/**
 * Texts in the language of Obsidian; English if there is no translation.
 *
 *//*
 *  src/lib/i18n/index.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #4 Settings page with an extensible table of statuses
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
import { I18NService              } from "ts-obsidian-i18n";
import type { I18NResourcesByLang } from "ts-obsidian-i18n";
import { de                       } from "./de";
import { en                       } from "./en";
import type { TextKeys            } from "./types";

export { I18NService } from "ts-obsidian-i18n";

/** The texts of all languages. */
export const RESOURCES: I18NResourcesByLang<TextKeys> = { en, de };

/** Returns the text for a key. */
export const I18N = I18NService.init<TextKeys>({ resources: RESOURCES, fallbackLanguage: "en" });
