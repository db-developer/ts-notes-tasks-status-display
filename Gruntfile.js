/**
 *  Gruntfile.js: ts-notes-tasks-status-display
 *
 *  Tasks: build (bundle with Rollup), deploy (copy the build into the test
 *  vault), clean. The configuration of the single tasks is in .config/grunt/.
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
"use strict";

const path     = require( "node:path" );
const manifest = require( "./manifest.json" );

module.exports = function( grunt ) {
  const options = {
    // the test vault lies on the same drive as the project
    DEPLOYDIR: path.join( __dirname, "..", "..", "..", "obsidian", "development", ".obsidian", "plugins", manifest.id )
  };

  require( "load-grunt-config" )( grunt, { configPath: path.join( __dirname, ".config", "grunt" ), data: options });
  require( "load-grunt-tasks" )( grunt );

  grunt.registerTask( "build",  [ "call_rollup:build" ]);
  grunt.registerTask( "deploy", [ "build", "mkdir:deploy", "copy:deploy" ]);
};
