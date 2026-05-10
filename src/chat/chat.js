const vscode = require('vscode');

// src/chat/chat.js
console.log("📦 chat.js module loaded");


/**
 * @param {import('vscode').ExtensionContext} context
 */
function register(context) {
  console.log("💬 Chat module registered");
  // Example command registration
  const disposable = vscode.commands.registerCommand(
    "local-developer.startChat",
    () => {
      vscode.window.showInformationMessage("Chat started!");
    }
  );
  context.subscriptions.push(disposable);
}

module.exports = { register };