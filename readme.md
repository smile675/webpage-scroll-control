# Scroll Control Chrome Extension

A lightweight Chrome extension to control smooth automatic scrolling using keyboard shortcuts — without interfering with default browser keys.

---

## Features

- Smooth scrolling using `requestAnimationFrame`
- Scroll up and down continuously
- Pause scrolling anytime
- Adjustable speed (with persistence)
- Jump to top or bottom instantly
- No conflicts with default browser shortcuts

---

## Keyboard Shortcuts

All controls use: **ALT + SHIFT + key**

| Key | Action |
|-----|--------|
| J | Start scrolling down |
| K | Start scrolling up |
| X | Pause scrolling |
| L | Increase speed |
| H | Decrease speed |
| U | Go to top of page |
| O | Go to bottom of page |

---

## Installation (Manual)

1. Clone or download this repository
2. Open Chrome and go to:
   ```
   chrome://extensions/
   ```
3. Enable **Developer mode** (top right)
4. Click **Load unpacked**
5. Select the extension folder

---

## Updating the Extension

After making changes:

1. Go to `chrome://extensions/`
2. Click the **Reload** button on the extension

No need to remove and re-add.

---

## How It Works

- Uses `requestAnimationFrame` for smooth scrolling
- Uses fractional pixel accumulation to avoid jitter
- Automatically stops at top and bottom of page
- Scroll speed is saved using browser storage

---

## Persistence

Scroll speed is saved locally and reused across sessions.

---

## 🛠 Future Improvements

- On-screen speed indicator
- Smooth acceleration (inertia)
- Customizable hotkeys
- Toggle enable/disable
