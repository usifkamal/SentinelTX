   // public/background.js
   chrome.runtime.onInstalled.addListener(() => {
     console.log("SentinelTX background script loaded.");
   });

// Secure message handling example
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  // Only allow specific, validated message types
  if (message && message.type === 'CHECK_RISK' && typeof message.tx === 'object') {
    // Never handle private keys or sensitive data!
    // Optionally, you can call a risk analysis function here
    // For demo, just echo back a safe response
    sendResponse({ score: 100, explanation: ['No risk (demo)'] });
  }
  // Always return true if you want to send a response asynchronously
  return true;
});
