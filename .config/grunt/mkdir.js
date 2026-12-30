/**
 *  .config/grunt/mkdir.js: ts-notes-tasks-status-display
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
"use strict";

module.exports = function( grunt, options ) {
  return {
    deploy: { options: { create: [ options.DEPLOYDIR ] } }
  };
};
