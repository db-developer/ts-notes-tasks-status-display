/**
 *  src/test/02.20.css.StyleSheets.test.ts: ts-notes-tasks-status-display
 *
 *  Style sheets in the documents of the main window and the pop-out windows.
 *
 *//*
 *  Issues:
 *  - #3 Generate the CSS from the settings
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
import { StyleSheets } from "../lib/css";
import { defined,
         invalid     } from "./helpers";

/**
 *  jsdom has no constructed style sheets.
 */
class FakeSheet {
  text = "";

  replaceSync(text: string): void { this.text = text; }
}

const OTHER = invalid<CSSStyleSheet>({ text: "other" });

function fakeDocument(): Document {
  return invalid<Document>({ defaultView: { CSSStyleSheet: FakeSheet }, adoptedStyleSheets: [OTHER] });
}

const texts = (doc: Document): string[] => doc.adoptedStyleSheets.map(sheet => invalid<FakeSheet>(sheet).text);

describe("02.20.css.StyleSheets.test.ts", () => {
  describe("Testing parameters of class 'StyleSheets'", () => {
    it.each([null, undefined])("throws a TypeError for the document %s", value => {
      expect(() => new StyleSheets().attach(invalid<Document>(value))).toThrow(TypeError);
    });

    it("throws an error for a document without a window", () => {
      expect(() => new StyleSheets().attach(invalid<Document>({ defaultView: null }))).toThrow("document has no window");
    });

    it.each([null, undefined])("ignores %s in detach", value => {
      expect(() => new StyleSheets().detach(invalid<Document>(value))).not.toThrow();
    });
  });

  describe("Testing class 'StyleSheets'", () => {
    it("adds its sheet behind the existing ones", () => {
      const doc = fakeDocument(), sheets = new StyleSheets();

      sheets.update("a");
      sheets.attach(doc);

      expect(texts(doc)).toEqual(["other", "a"]);
    });

    it("adds its sheet only once per document", () => {
      const doc = fakeDocument(), sheets = new StyleSheets();

      sheets.attach(doc);
      sheets.attach(doc);

      expect(doc.adoptedStyleSheets).toHaveLength(2);
    });

    it("updates all documents at once", () => {
      const docs = [fakeDocument(), fakeDocument()], sheets = new StyleSheets();

      docs.forEach(doc => sheets.attach(doc));
      sheets.update("b");

      expect(docs.map(texts)).toEqual([["other", "b"], ["other", "b"]]);
    });

    it("forgets documents whose window is closed", () => {
      const closed = fakeDocument(), sheets = new StyleSheets();
      sheets.update("a");
      sheets.attach(closed);

      Object.assign(closed, { defaultView: null });
      sheets.attach(fakeDocument());
      sheets.update("b");

      expect(texts(closed)).toEqual(["other", "a"]);
    });

    it("removes only its own sheet", () => {
      const docs = [fakeDocument(), fakeDocument()], sheets = new StyleSheets();
      docs.forEach(doc => sheets.attach(doc));

      sheets.detach(defined(docs[0], "first document"));
      expect(docs.map(doc => doc.adoptedStyleSheets.length)).toEqual([1, 2]);

      sheets.detachAll();
      expect(docs.map(texts)).toEqual([["other"], ["other"]]);
    });
  });
});
