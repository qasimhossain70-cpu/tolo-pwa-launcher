# Tolo Appliances Repair — PWA Pack (Free)

This pack makes **toloappliances.com** installable as an app on iPhone and Android with offline support.
No app-store fees, no monthly costs.

## What’s inside
- `manifest.json` – app metadata (name, icons, colors)
- `service-worker.js` – offline cache for speedy loads
- `head-snippet.html` – code to paste into your site’s `<head>`
- `install.html`, `install.js`, `install.css` – a simple page with an Install button and instructions
- `icons/icon-192.png` and `icons/icon-512.png` – app icons

## How to add to your site (cPanel/FTP/any host)
1. Upload `manifest.json`, `service-worker.js`, `install.html`, `install.js`, `install.css`, and the `icons/` folder to your site **root** (same place as `index.html` or WordPress webroot).
2. Open your theme header (or site builder head settings) and paste the contents of `head-snippet.html` right before `</head>`.
3. Add a menu or button link to `/install.html` called **“Install our App”**.
4. Make sure your site uses **HTTPS** (required for service workers).
5. Visit your homepage on a phone, then **Add to Home Screen** / **Install App**.

## WordPress (no-code)
- Option A: Paste `head-snippet.html` in your theme’s Header (Appearance → Theme File Editor → header.php), upload the files via Media Library or FTP.
- Option B: Install a free PWA plugin (e.g., “Super PWA”). Use the icons in `/icons/` and set your app name. You can still link to `/install.html`.

## Optional tweaks
- Update colors and icons to match your brand (replace the PNGs with your own at the same sizes).
- Add more URLs in `PRECACHE_URLS` inside `service-worker.js` if you want certain pages available offline.
- Change `start_url` in `manifest.json` if you want the app to open to a specific page.

## Test
- In Chrome Desktop: open DevTools → Application → Manifest; verify no errors.
- On Android Chrome: open your site; you should get an **Install** prompt or use the 3‑dot menu → Install app.
- On iPhone Safari: Share → **Add to Home Screen**.

## Rollback
Remove the `<link rel="manifest">` line and unregister the service worker via DevTools → Application → Service Workers → Unregister.