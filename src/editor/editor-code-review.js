const vscode = require('vscode');
// src/editor/editor-code-review.js
console.log("🔍 editor-code-review.js module loaded");


/**
 * @param {import('vscode').ExtensionContext} context
 */
function register(context) {
  console.log("📝 Code review module registered");
  const disposable = vscode.commands.registerCommand(
    "local-developer.reviewCode",
    () => {
      vscode.window.showInformationMessage("Reviewing code...");
    }
  );
  context.subscriptions.push(disposable);
}

module.exports = { register };