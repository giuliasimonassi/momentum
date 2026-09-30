# Study Dashboard (Chrome extension, V1)

A personal study dashboard that replaces Chrome's new-tab page. Inspired by
the idea behind Momentum, but with its own design, code and artwork.

V1 has these features:

- **Clock**: the current time and date for where you are, from your computer's time zone.
- **Background selection**: three bundled, original backgrounds, and your choice is remembered.
- **Daily focus**: one main priority, shown large in the centre.
- **To-do list**: add, complete, reopen and delete tasks.

Everything is stored locally with `chrome.storage.local`. There is no backend,
no account and no network access, so the dashboard works offline.

## Install (Load unpacked)

1. Download or clone this repository.
2. Open Chrome and go to `chrome://extensions`.
3. Turn on **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the repository folder (the one that
   contains `manifest.json`).
5. Open a new tab (Ctrl+T / Cmd+T). The dashboard should appear.
   - The first time, Chrome may show a banner asking whether to keep the
     changed new-tab page. Choose **Keep it**.

After editing any file, click the reload icon on the extension's card in
`chrome://extensions`, then open a new tab.

## File structure

```
manifest.json            Manifest V3: new-tab override + "storage" permission only
newtab.html              Page markup for the dashboard
css/styles.css           All styling (layout grid, panels, focus indicators)
js/main.js               Entry point: starts each feature module
js/storage.js            Promise wrapper for chrome.storage.local and storage keys
js/background.js         Background list, selector UI, apply/save/restore
js/clock.js              Live local time, date and time-zone name
js/focus.js              Daily focus form, display and edit
js/tasks.js              To-do list: add, toggle, delete, render
assets/backgrounds/      dawn.svg, lake.svg, night.svg + CREDITS.md
docs/PRD.md              Product requirements document
docs/TEST_CHECKLIST.md   Manual test checklist with expected results
docs/GITHUB_ISSUES.md    Suggested GitHub issue per feature
```

### Extending it later

Each feature is a separate ES module with its own `init…()` function, and all
persistence goes through `js/storage.js`. To add a timer or white noise:

1. Add a key to `KEYS` in `js/storage.js`.
2. Create `js/timer.js` (or `js/noise.js`) exporting an `initTimer()` function.
3. Add its markup to `newtab.html` and call it from `js/main.js`.

Audio files for white noise would go in `assets/` and be loaded locally, so no
new permissions are needed for playback inside the new-tab page.

## Clock and location

The clock uses the time zone set on your computer, so no location permission
and no internet connection are needed. It shows the zone's city name (for
example "Rome" for `Europe/Rome`). When you travel, it follows your location as
long as your operating system updates its time zone automatically (Windows:
Settings → Time & language → "Set time zone automatically"; macOS: System
Settings → General → Date & Time → "Set time zone automatically using your
current location"). Time and date formats follow Chrome's language setting.
The clock is not stored anywhere.

## Stored data

| Key            | Type                                   | Example                     |
|----------------|----------------------------------------|-----------------------------|
| `backgroundId` | `"dawn"` \| `"lake"` \| `"night"`      | `"lake"`                    |
| `focus`        | string                                 | `"Revise chapter 3"`        |
| `tasks`        | array of `{ id, text, done }`          | `[{"id":"…","text":"Read paper","done":false}]` |

To reset everything, remove and re-add the extension, or run
`chrome.storage.local.clear()` in the DevTools console of the new-tab page.

## Permissions

Only `storage`. The new-tab override (`chrome_url_overrides`) is a manifest
key, not a permission.

## Credits

The background images are original SVG illustrations made for this project;
see `assets/backgrounds/CREDITS.md`. No Momentum assets or branding are used.
