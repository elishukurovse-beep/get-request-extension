const URL_TO_CALL = "https://test.com/";

async function sendRequest() {
  try {
    const res = await fetch(URL_TO_CALL, { method: "GET", cache: "no-store" });
    console.log("GET", URL_TO_CALL, res.status);
  } catch (err) {
    console.error("GET failed:", err);
  }
}

// Runs when you click the extension's toolbar icon.
chrome.action.onClicked.addListener(sendRequest);

// To also send it every time Chrome starts, uncomment this line:
// chrome.runtime.onStartup.addListener(sendRequest);
