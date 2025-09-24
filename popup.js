// Get current tab and check if it's the target website
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
	const url = tabs[0].url;
	const isTargetSite = url.includes("inventwithpython.com");

	if (!isTargetSite) {
		document.body.innerHTML =
			"<h3>📖 Better Book Reader</h3><p>This extension only works on automatetheboringstuff.com</p>";
		return;
	}

	// Get current status
	chrome.tabs.sendMessage(tabs[0].id, { action: "getStatus" }, (response) => {
		if (response) {
			updateUI(response);
		}
	});
});

function updateUI(settings) {
	const readingToggle = document.getElementById("readingToggle");
	const darkToggle = document.getElementById("darkToggle");

	if (settings.enabled) {
		readingToggle.classList.add("active");
	}
	if (settings.darkMode) {
		darkToggle.classList.add("active");
	}
}

// Toggle reading mode
document.getElementById("readingToggle").addEventListener("click", function () {
	chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
		chrome.tabs.sendMessage(
			tabs[0].id,
			{ action: "toggleReading" },
			(response) => {
				this.classList.toggle("active");
			}
		);
	});
});

// Toggle dark mode
document.getElementById("darkToggle").addEventListener("click", function () {
	chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
		chrome.tabs.sendMessage(
			tabs[0].id,
			{ action: "toggleDark" },
			(response) => {
				this.classList.toggle("active");
			}
		);
	});
});
