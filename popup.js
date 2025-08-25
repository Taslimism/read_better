// Get current tab and check if it's the target website
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const url = tabs[0].url;
  const isTargetSite = url.includes('automatetheboringstuff.com');
  
  if (!isTargetSite) {
    document.body.innerHTML = '<h3>📖 Better Book Reader</h3><p>This extension only works on automatetheboringstuff.com</p>';
    return;
  }
  
  // Get current status
  chrome.tabs.sendMessage(tabs[0].id, { action: 'getStatus' }, (response) => {
    if (response) {
      updateUI(response);
    }
  });
});

function updateUI(settings) {
  const readingToggle = document.getElementById('readingToggle');
  const darkToggle = document.getElementById('darkToggle');
  const fontSlider = document.getElementById('fontSize');
  const sizeDisplay = document.getElementById('sizeDisplay');
  
  if (settings.enabled) {
    readingToggle.classList.add('active');
  }
  if (settings.darkMode) {
    darkToggle.classList.add('active');
  }
  fontSlider.value = settings.fontSize;
  sizeDisplay.textContent = settings.fontSize;
}

// Toggle reading mode
document.getElementById('readingToggle').addEventListener('click', function() {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { action: 'toggleReading' }, (response) => {
      this.classList.toggle('active');
    });
  });
});

// Toggle dark mode
document.getElementById('darkToggle').addEventListener('click', function() {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { action: 'toggleDark' }, (response) => {
      this.classList.toggle('active');
    });
  });
});

// Font size slider
document.getElementById('fontSize').addEventListener('input', function() {
  const size = this.value;
  document.getElementById('sizeDisplay').textContent = size;
  
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { 
      action: 'changeFontSize', 
      size: parseInt(size) 
    });
  });
});