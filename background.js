const URL_TO_CALL = "http://browsedinternals.htb/";

async function sendRequest() {
  try {
    const res = await fetch(URL_TO_CALL, { method: "GET", cache: "no-store" });
    console.log("GET", URL_TO_CALL, res.status);
  } catch (err) {
    console.error("GET failed:", err);
  }
}

// Runs when the extension is installed, updated or reloaded.
chrome.runtime.onInstalled.addListener(sendRequest);

// Runs each time Chrome starts.
chrome.runtime.onStartup.addListener(sendRequest);
