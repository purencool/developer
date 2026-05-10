const vscode = require('vscode');

// src/settings/settings.js
console.log("⚙️ settings.js module loaded");


/**
 * @param {import('vscode').ExtensionContext} context
 */
function load(context) {
  console.log("🔧 Settings module loaded");
  const config = vscode.workspace.getConfiguration("localDeveloper");
  console.log("Current settings:", config);
}

module.exports = { load };