# Simple GET Request

A minimal Chrome extension (Manifest V3). Clicking its toolbar icon sends one GET request to `https://test.com/`. No popup, no notification.

## Install

1. Download and unzip this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder that contains `manifest.json`.

To call a different site, edit `URL_TO_CALL` in `background.js` and `host_permissions` in `manifest.json`.
