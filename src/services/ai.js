// src/services/ai.js

console.log("🧠 ai.js service module loaded");

/**
 * @param {import('vscode').ExtensionContext} context
 */
function initialize(context) {
  console.log("🤖 AI service initialized");
  // Simulate AI service setup
  context.globalState.update("aiReady", true);
}

module.exports = { initialize };