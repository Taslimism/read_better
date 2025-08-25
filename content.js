// Auto-enable reading mode on page load
let settings = {
  enabled: true,
  darkMode: false,
  fontSize: 18
};

// Load saved settings
chrome.storage.local.get(['readingSettings'], (result) => {
  if (result.readingSettings) {
    settings = result.readingSettings;
    applySettings();
  } else {
    // First time - enable by default
    applySettings();
  }
});

function applySettings() {
  if (settings.enabled) {
    document.body.classList.add('reading-mode');
  } else {
    document.body.classList.remove('reading-mode');
  }
  
  if (settings.darkMode) {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }
  
  // Apply custom font size
  if (settings.enabled) {
    const mainContent = document.querySelector('.main');
    if (mainContent) {
      mainContent.style.fontSize = settings.fontSize + 'px';
    }
  }
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'toggleReading') {
    settings.enabled = !settings.enabled;
    applySettings();
    chrome.storage.local.set({ readingSettings: settings });
    sendResponse({ enabled: settings.enabled });
  } else if (request.action === 'toggleDark') {
    settings.darkMode = !settings.darkMode;
    applySettings();
    chrome.storage.local.set({ readingSettings: settings });
    sendResponse({ darkMode: settings.darkMode });
  } else if (request.action === 'changeFontSize') {
    settings.fontSize = request.size;
    applySettings();
    chrome.storage.local.set({ readingSettings: settings });
  } else if (request.action === 'getStatus') {
    sendResponse(settings);
  }
});