# Study Dashboard (Chrome extension, V1)

A personal study dashboard that replaces Chrome's new-tab page. Inspired by
the idea behind Momentum, but with its own design, code and artwork.

V1 has these features:

- **Focus mode**: a silent countdown timer that hides everything else while you study.
- **Clock**: the current time and date for where you are, from your computer's time zone.
- **Background selection**: four original backgrounds (sunny beach, rainy sea, rainforest,
  Monte Circeo from Sabaudia), and your choice is remembered.
- **Daily focus**: one main priority, shown large in the centre.
- **To-do list**: add, complete, reopen, delete and reorder tasks (drag, or the ↑ ↓ buttons).
- **Quote of the day**: a different motivational line each day.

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
css/fonts.css            Loads the bundled fonts
css/styles.css           All styling (layout grid, panels, focus indicators)
js/main.js               Entry point: starts each feature module
js/storage.js            Promise wrapper for chrome.storage.local and storage keys
js/background.js         Background list, selector UI, apply/save/restore
js/clock.js              Live local time, date and time-zone name
js/focus.js              Daily focus form, display and edit
js/focus-mode.js         Focus mode: silent countdown timer, pause/resume/end
js/tasks.js              To-do list: add, toggle, delete, reorder, render
js/quotes.js             Picks today's quote and shows it
js/quotes-list.js        The quotes themselves (edit this to use your own)
assets/backgrounds/      sunny-beach, rainy-sea, rainforest, circeo (.svg) + CREDITS.md
assets/fonts/            Cormorant Garamond + Jost (.woff2) and their OFL licences
docs/PRD.md              Product requirements document
docs/TEST_CHECKLIST.md   Manual test checklist with expected results
docs/GITHUB_ISSUES.md    Suggested GitHub issue per feature
```

### Extending it later

Each feature is a separate ES module with its own `init…()` function, and all
persistence goes through `js/storage.js`. To add another feature (e.g. white noise):

1. Add a key to `KEYS` in `js/storage.js`.
2. Create e.g. `js/noise.js` exporting an `initNoise()` function.
3. Add its markup to `newtab.html` and call it from `js/main.js`.

Audio files for white noise would go in `assets/` and be loaded locally, so no
new permissions are needed for playback inside the new-tab page.

## Focus mode

In the **Focus mode** panel (top-left), enter the number of minutes (1–180,
default 25) and press **Start**. The dashboard is replaced by a large
countdown and your daily focus, over your chosen background.

- **Pause / Resume** and **End session** buttons; all keyboard-accessible.
- The browser tab title shows the remaining time (e.g. `24:13 · Focus`).
- **No sound.** When the time is up, the timer turns gold, the message
  "Session complete. Well done!" appears and the tab title says "Time's up".
- The session keeps running if you close the tab, open new tabs or restart
  Chrome, and every open new-tab page shows the same timer. Your last duration
  is remembered.

## Fonts

Cormorant Garamond (an elegant serif) for the clock, focus, quote and timer,
and Jost (a clean sans-serif) for labels and tasks. Both are bundled in
`assets/fonts/` under the SIL Open Font License, so no internet is needed.

## Quotes

One quote is shown per day, taken in order from `js/quotes-list.js`; after the
last one the list starts again. The same quote stays all day and a new one
appears after midnight (your computer's time). The 31 starter lines were
written for this project. To use your own, edit that file, keeping each line
in quotes and ending with a comma, then reload the extension:

```js
export const QUOTES = [
  'My first quote.',
  'Another quote — Author Name',
];
```

## Reordering tasks

The list order is your priority order and is saved. Drag a task with the mouse
and drop it where you want it (a yellow line shows the drop position), or use
the ↑ and ↓ buttons next to each task, which also work with the keyboard.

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
| `backgroundId` | `"sunny-beach"` \| `"rainy-sea"` \| `"rainforest"` \| `"circeo"` | `"circeo"` |
| `focus`        | string                                 | `"Revise chapter 3"`        |
| `tasks`        | array of `{ id, text, done }`, in display order |
| `focusSession` | `{ status, durationMs, endsAt \| remainingMs }` while a session exists | `{"status":"running","durationMs":1500000,"endsAt":1790000000000}` |
| `focusSessionMinutes` | number, last duration used | `25` | `[{"id":"…","text":"Read paper","done":false}]` |

To reset everything, remove and re-add the extension, or run
`chrome.storage.local.clear()` in the DevTools console of the new-tab page.

## Permissions

Only `storage`. The new-tab override (`chrome_url_overrides`) is a manifest
key, not a permission.

## Credits

The background images are original SVG illustrations made for this project;
see `assets/backgrounds/CREDITS.md` (it also explains how to use your own
photo). Fonts: see `assets/fonts/README.md`. No Momentum assets or branding are used.
