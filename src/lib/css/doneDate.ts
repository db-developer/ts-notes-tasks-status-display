/**
 * CSS that shows the done date of Tasks with a check mark.
 *
 *//*
 *  src/lib/css/doneDate.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #3 Generate the CSS from the settings
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
/**
 * A self-made font with a single glyph, a green check mark, at the code point
 * U+2705, the symbol of the done date. A font is needed because in Live
 * Preview symbol and date are plain text without an element of their own.
 * Every other character comes from the normal text font. Only the display
 * changes: the stored character is part of the data format of Tasks.
 */
const CHECK_MARK_FONT = "AAEAAAAMAIAAAwBAQ09MUgAHACcAAADMAAAAHENQQUwX/wzYAAAA6AAAABZPUy8yhnOFbAAAAQAAAABgY21hcAAMJzgAAAFgAAAALGdseWYVPxyLAAABjAAAAKhoZWFkZGJDtgAAAjQAAAA2aGhlYQmEBN0AAAJsAAAAJGhtdHgVdAI6AAACkAAAABBsb2NhAAABmAAAAqAAAAAUbWF4cAAGAAcAAAK0AAAAIG5hbWUKoRpwAAAC1AAAAKBwb3N0/58AMgAAA3QAAAAgAAAAAQAAAA4AAAAUAAIAAQAAAAIAAgAAAAMAAQAAAAIAAQACAAAADgAAAAAA/wzGFv8AAAAEBV0BkAAFAAACigJYAAAASwKKAlgAAAFeADIBLAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABOT05FAEAnBScFBDf/BQAABDcA+wAAAAEAAAAAAfQCvAAAACAAAAAAAAEAAwABAAAADAAEACAAAAAEAAQAAQAAJwX//wAAJwX//9j8AAEAAAAAAAEAZP/OBLADIAADAAABAQEBAGQETAAA+7QDIAAA/K4AAAAAAAEAff+rBOcDJQAFAAABAQEBAQEAfQDDAOYCCAC5/T8BVADD/xoB9P9H/T8AAQB9/6sE5wMlAAUAAAEBAQEBAQB9AMMA5gIIALn9PwFUAMP/GgH0/0f9PwABANwACgSIAsYABQAAAQEBAQEBANwAZADmAggAWv2eAVQAZP8aAfT/pv2eAAEAAAABAACcLInFXw889QADA+gAAAAAAAAAAAAAAAAAAAAAAGT/qwTnAyUAAAAIAAIAAQAAAAAAAQAABDf/BQAABV0AZAB2BOcAAQAAAAAAAAAAAAAAAAAAAAQFXQBkBV0AfQVdAH0FXQDcAAAAAAAAACQAAABQAAAAfAAAAKgAAQAAAAQABgABAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAQANgADAAEECQABACAAAAADAAEECQACAA4AIAADAAEECQAEACAALgADAAEECQAGABwATgBUAGEAcwBrAHMAIABEAG8AbgBlACAAQwBoAGUAYwBrAFIAZQBnAHUAbABhAHIAVABhAHMAawBzACAARABvAG4AZQAgAEMAaABlAGMAawBUAGEAcwBrAHMARABvAG4AZQBDAGgAZQBjAGsAAwAAAAAAAP+cADIAAAAAAAAAAAAAAAAAAAAAAAAAAA==";

export const DONE_DATE_CSS = `@font-face {
  font-family: "status-display-done-date";
  src: url("data:font/ttf;base64,${CHECK_MARK_FONT}") format("truetype");
  unicode-range: U+2705;
}
.markdown-source-view.mod-cm6 .HyperMD-task-line, .tasks-list-text .task-done {
  font-family: "status-display-done-date", var(--font-text);
}
`;
