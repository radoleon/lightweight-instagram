# Lightweight Instagram (Chrome Extension)
<img width="128" height="128" alt="logo" src="https://github.com/user-attachments/assets/390766d6-9ade-4c1c-ba36-4d23a1ea63b7" />

### Description  
A minimal Chrome (MV3) extension that reduces distractions on Instagram by forcing the **Following** feed and hiding/redirecting away from Reels and Explore. It works entirely in-page via a content script that edits the DOM — no background scripts, no external services.

> [!WARNING]
> This extension targets the current Instagram (01/26) web UI and may break or become outdated after Instagram updates its layout/DOM structure.

### Features
- Redirects:
  - Forces the home page to open in `/?variant=following`
  - Redirects `/reels/...` and `/explore` back to the Following feed
- Hides UI elements (DOM removal), including navigation entries for Reels/Explore and selected distracting components on home/profile/direct pages
- Uses a `MutationObserver` to re-apply changes as Instagram dynamically updates the page

### Files
- `manifest.json` — MV3 manifest, registers the content script for `https://www.instagram.com/*`
- `content.js` — redirect + DOM cleanup logic
- `global.css` — minimal styling overrides (if needed)

### Privacy & Security
- No Chrome extension permissions are requested (`"permissions": []`).
- Runs only on `https://www.instagram.com/*`.
- No analytics, no tracking, no network requests—logic is limited to redirects and DOM manipulation.

### Local Installation
1. Open Chrome and go to:

        chrome://extensions

2. Enable **Developer mode** (top-right).
3. Click **Load unpacked**.
4. Select the folder containing `manifest.json`.

### Usage
- Open Instagram normally: `https://www.instagram.com/`
- The extension will automatically redirect to the Following feed and hide blocked elements.

### License
MIT License. See `LICENSE`.

### Technologies
![https://skillicons.dev/icons?i=js,css,chrome](https://skillicons.dev/icons?i=js,css)
