/**
 *  .config/grunt/copy.js: ts-notes-tasks-status-display
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
"use strict";

module.exports = function( grunt, options ) {
  return {
    deploy: {
      files: [{
        expand: true,
        cwd:    ".",
        src:    [ "main.js", "manifest.json", "styles.css" ],
        dest:   options.DEPLOYDIR,
        filter: "isFile"
      }]
    }
  };
};
