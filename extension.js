// extension.js
console.log("✅ extension.js loaded and activating...");

// Import VS Code API
const vscode = require('vscode');

// Import modular components
const chatHandler = require("./src/chat/chat");
const codeReview = require("./src/editor/editor-code-review");
const aiService = require("./src/services/ai");
const settingsModule = require("./src/settings/settings");

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  console.log("🚀 Local Developer Extension is now ACTIVE!");
  console.log('🎉 Congratulations, your extension "local-developer" is now active!');

  // Register the default "Hello World" command
  const helloWorld = vscode.commands.registerCommand('local-developer.helloWorld', () => {
    vscode.window.showInformationMessage('Hello World from local developer!');
  });

  // Register modular features
  chatHandler.register(context);
  codeReview.register(context);
  aiService.initialize(context);
  settingsModule.load(context);

  // Add all disposables to context subscriptions
  context.subscriptions.push(helloWorld);

  console.log("🎉 All modules and commands registered and initialized.");
}

function deactivate() {
  console.log("🛑 extension.js deactivated.");
}

module.exports = { activate, deactivate };   