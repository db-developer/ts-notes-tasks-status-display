/**
 * Attaches generated CSS to documents, without `<style>` elements.
 *
 *//*
 *  src/lib/css/StyleSheets.ts: ts-notes-tasks-status-display
 *
 *  Issues:
 *  - #3 Generate the CSS from the settings
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
/**
 * One constructed style sheet per document. A constructed sheet belongs to the
 * document of its window, so every pop-out window needs a sheet of its own.
 */
export class StyleSheets {
  private readonly sheets = new Map<Document, CSSStyleSheet>();
  private css = "";

  /**
   * Adds the current CSS to the document, unless it is there already.
   *
   * @throws {TypeError} if there is no document
   * @throws {Error}     if the document has no window
   */
  attach(doc: Document): void {
    if (!doc) throw new TypeError(`StyleSheets.attach: expected a document, got ${String(doc)}`);
    if (this.sheets.has(doc)) return;
    const view = doc.defaultView;
    if (!view) throw new Error("StyleSheets.attach: the document has no window");
    this.forgetClosed();
    const sheet = new view.CSSStyleSheet();
    sheet.replaceSync(this.css);
    doc.adoptedStyleSheets = [...doc.adoptedStyleSheets, sheet];
    this.sheets.set(doc, sheet);
  }

  /** Replaces the CSS in all documents. */
  update(css: string): void {
    this.css = css;
    this.sheets.forEach(sheet => sheet.replaceSync(css));
  }

  /** Removes the CSS from the document; other style sheets stay. */
  detach(doc: Document): void {
    const sheet = this.sheets.get(doc);
    if (!sheet) return;
    doc.adoptedStyleSheets = doc.adoptedStyleSheets.filter(other => other !== sheet);
    this.sheets.delete(doc);
  }

  /** Removes the CSS from all documents. */
  detachAll(): void {
    Array.from(this.sheets.keys()).forEach(doc => this.detach(doc));
  }

  /**
   * Drops the documents of closed windows. Not every window reports that it
   * closes: the settings window of Obsidian does not.
   */
  private forgetClosed(): void {
    Array.from(this.sheets.keys()).filter(doc => !doc.defaultView).forEach(doc => this.sheets.delete(doc));
  }
}
