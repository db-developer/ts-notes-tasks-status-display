/**
 *  src/lib/settings/index.ts: ts-notes-tasks-status-display
 *
 *  Interface of the module `settings`: the types of the settings, their default
 *  values and the functions that check and convert them.
 *
 *  @module ts-notes-tasks-status-display/settings
 *
 *//*
 *  Issues:
 *  - #3 Generate the CSS from the settings
 *  - #4 Settings page with an extensible table of statuses
 *  - #7 Code review before the first release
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
export type { StatusDisplay,
              StatusDisplaySettings         } from "./types";
export type { StatusProblem, StatusProblems } from "./check";
export type { Color, ColorName, HexColor    } from "./color";
export type { Size, SizeUnit                } from "./size";
export      { typedCharacter                } from "./character";
export      { checkStatus                   } from "./check";
export      { COLORNAMES,
              FULLOPACITY,
              isColorName,
              isOpacity,
              rgbToHex,
              toColor,
              toHexByte,
              toHexColor                    } from "./color";
export      { createDefaultSettings,
              createStatus                  } from "./defaults";
export      { BORDERUNITS,
              RADIUSUNITS,
              toSize                        } from "./size";
