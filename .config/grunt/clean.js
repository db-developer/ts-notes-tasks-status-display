/**
 *  .config/grunt/clean.js: ts-notes-tasks-status-display
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
"use strict";

module.exports = function() {
  return {
    build: { src: [ "main.js", "build/" ] }
  };
};
