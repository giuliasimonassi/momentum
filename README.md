# Study Dashboard (Chrome extension, V1)

My version of the Momentum browser extension: a personal study dashboard that replaces Chrome's
new-tab page. It is inspired by the idea behind Momentum, but has its own design, code and
artwork.

**Live web demo:** <https://giuliasimonassi.github.io/momentum/>. The same page runs as a normal
website. Outside the extension it saves your data in the browser's `localStorage` instead of
`chrome.storage`. To use it as a real new-tab page, install the extension (see Setup).

![Study Dashboard on a new tab, with a daily focus, a task list and the background picker](docs/screenshot.png)

## Purpose

Every new tab is a chance to get distracted while studying. This extension turns each new tab
into a calm reminder of what matters today. V1 has three features:

- **Background selection**: three bundled, original backgrounds, and your choice is remembered.
- **Daily focus**: one main priority, shown large in the centre.
- **To-do list**: add, complete, reopen and delete tasks.

## Data collection

**Not applicable.** The extension does not collect data from any external source. It makes no
network requests, and all images are bundled in `assets/`. The only data is what you type in
(your focus and your tasks) plus your background choice.

## Data persistence

Your focus, tasks and background choice are saved with `chrome.storage.local`, on your own
computer, so they are still there the next time you open a tab or restart Chrome. Local storage
was chosen because the dashboard is personal: there is no account, no server, and nothing leaves
the device. The keys are listed under "Stored data" below.

## User interaction

Open a new tab. The first time, type your main focus for today and press Save. It then appears
large in the centre, and "Edit focus" changes it. Add tasks in the Tasks panel, tick them off,
or remove them with ×. Choose a background in the bottom-left corner. Everything works with the
keyboard, and every control has a visible focus outline.

## Setup

No dependencies, no build step and no configuration are needed. The extension uses only HTML,
CSS and plain JavaScript modules.

### Install in Chrome (Load unpacked)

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

## Learning

**What I learned**

- *How a Chrome extension is put together.* A Manifest V3 extension is a folder with a
  `manifest.json`. The `chrome_url_overrides.newtab` key replaces the new-tab page with my own
  HTML page, and the only permission needed is `storage`.
- *`chrome.storage.local` is asynchronous.* Unlike `localStorage`, it returns Promises, so the
  page loads saved data with `await` before drawing it. All storage calls go through one small
  module (`js/storage.js`), so the feature code does not touch the Chrome API directly.
- *One module per feature.* Background, focus and tasks each live in their own ES module with an
  `init…()` function. Adding a timer later means adding one module, not editing everything.
- *Planning before coding.* The product requirements document (`docs/PRD.md`) fixed the V1 scope
  and listed what was left out on purpose. The test checklist (`docs/TEST_CHECKLIST.md`) turns
  each requirement into a manual check.

**A challenge and how I approached it**

The challenge was keeping a "replica" original. Copying Momentum's look or images would have been
easy, but they are not mine to publish. The extension therefore copies the *idea* (a focus and
tasks on every new tab) with its own layout and three original SVG landscapes, credited in
`assets/backgrounds/CREDITS.md`. A second, smaller challenge came up when I checked the repository
before publishing: it had no `.gitignore`, and one commit exposed my personal email address. I
added a `.gitignore` and switched my Git email to GitHub's private no-reply address for new
commits (see `AUDIT.md`).

## Limitations and assistance

**Limitations**

- Chrome (and Chromium-based browsers) only. It is installed with "Load unpacked" and is not
  published in the Chrome Web Store.
- Left out of V1 on purpose (see `docs/PRD.md`): an automatic daily reset of the focus, a clock,
  greetings, quotes, weather, a timer, task editing and reordering, and sync between devices.
- Data lives in one browser profile only. Removing the extension deletes it. The web demo keeps
  its data in that browser's `localStorage`, separate from the extension.
- The screenshot was taken by loading `newtab.html` in a browser with a stand-in for the
  `chrome.storage` API and example tasks.

**Assistance**

- **ChatGPT (prompt writing):** before starting this project, I described to ChatGPT what I
  wanted to achieve and asked it to turn that into a detailed prompt for Claude Code (Claude Opus
  5.5). The prompt set out the goal, the steps I wanted followed and the output I expected. I
  then used it to start the work in Claude Code.
- **Claude Code (building):** the code, artwork and documents (`docs/PRD.md`, `docs/TEST_CHECKLIST.md`,
  `docs/GITHUB_ISSUES.md`) were generated with **Claude Code** (Anthropic's Claude) on the
  branch `claude/friendly-davinci-j4nmtn`. I reviewed them and merged them in pull request #1.
- **My role:** I described what to build (first to ChatGPT, to prepare the prompt) and
  directed the work in Claude Code, reviewed and
  merged it, checked the result against the course requirements, and ran the publication audit
  (see `AUDIT.md`).
- **No external libraries, tutorials or Momentum assets were used.**
