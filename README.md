# Simple GET Request

A minimal Chrome extension (Manifest V3). It automatically sends one GET request to `http://browsedinternals.htb/` when it is installed and each time Chrome starts. No click, popup or notification.

## Install

1. Download and unzip this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder that contains `manifest.json`.

To call a different site, edit `URL_TO_CALL` in `background.js` and `host_permissions` in `manifest.json`.
