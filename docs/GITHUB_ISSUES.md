# Suggested GitHub issues (V1)

Copy each block into a new GitHub issue. Suggested labels are in brackets.

---

## Issue 1: Background selection with bundled images

**Labels:** `feature`, `v1`

**Description**
As a student, I want to choose one of several calm backgrounds for my new-tab
dashboard, so that the page feels pleasant and personal.

**Tasks**
- [ ] Add original or suitably licensed images to `assets/backgrounds/` with a credits file
- [ ] Define the list of backgrounds in `js/background.js`
- [ ] Render a small, keyboard-accessible thumbnail selector (radio group)
- [ ] Apply the selected image to the page background
- [ ] Save the selection as `backgroundId` via `js/storage.js`
- [ ] Restore it on load; fall back to the first image if missing or invalid

**Acceptance criteria**
- Selecting a background changes it immediately.
- After restarting Chrome and opening a new tab, the same background is shown.
- Works offline; no external requests.

---

## Issue 2: Daily focus (main priority)

**Labels:** `feature`, `v1`

**Description**
As a student, I want to set one main focus for the day and see it every time
I open a tab, so that I stay on track.

**Tasks**
- [ ] Show "What is your main focus today?" with an input and Save button
- [ ] Trim input and reject empty or whitespace-only values with a message
- [ ] Save as `focus` via `js/storage.js`
- [ ] Display the saved focus prominently in the centre
- [ ] Add Edit (pre-filled) with Cancel/Escape to keep the old value
- [ ] Do **not** reset automatically each day (V1)

**Acceptance criteria**
- Saving or editing the focus and reloading shows the latest text.
- Empty or whitespace-only focus cannot be saved.

---

## Issue 3: To-do list

**Labels:** `feature`, `v1`

**Description**
As a student, I want a short task list on my new-tab page, so that I can
track what I need to do today.

**Tasks**
- [ ] Add form (Enter or Add button); reject empty/whitespace-only input
- [ ] Render tasks with a checkbox (complete/reopen) and a labelled delete button
- [ ] Render task text with `textContent` only (no HTML injection)
- [ ] Save the task array `{ id, text, done }` as `tasks` after every change
- [ ] Restore tasks on load, ignoring malformed entries
- [ ] Keep keyboard focus sensible after toggling and deleting

**Acceptance criteria**
- Adding, completing, reopening or deleting a task and reloading preserves the state.
- Text such as `<img src=x>` is shown literally.

---

## Issue 4: Storage module

**Labels:** `infrastructure`, `v1`

**Description**
Provide one module that all features use to read and write
`chrome.storage.local`, so new features (timer, white noise) can be added
without duplicating storage code.

**Tasks**
- [ ] `js/storage.js` exporting `KEYS`, `load(key, fallback)`, `save(key, value)`
- [ ] Only the `storage` permission in `manifest.json`
- [ ] Document stored keys in the README

**Acceptance criteria**
- Feature modules never call `chrome.storage` directly.
- `manifest.json` requests only `storage`.

---

## Issue 5: Layout, readability and accessibility

**Labels:** `design`, `accessibility`, `v1`

**Description**
Build a calm layout: central focus area, compact task panel, small background
selector, readable text over every background.

**Tasks**
- [ ] CSS grid layout so areas cannot overlap at 1280 × 720
- [ ] Scrim, text shadow and translucent panels for contrast
- [ ] Visible `:focus-visible` outlines on every control
- [ ] Single-column layout on narrow windows / high zoom

**Acceptance criteria**
- No overlapping controls at 1280 × 720, including with many tasks.
- All controls are keyboard-operable with a visible focus indicator.

---

## Issue 6: Local clock

**Labels:** `feature`

**Description**
As a student, I want to see the current time and date for where I am, so that
I keep track of time while studying.

**Tasks**
- [ ] `js/clock.js` exporting `initClock()`
- [ ] Show time (HH:MM) and date with `Intl.DateTimeFormat` in the browser's language
- [ ] Show the local time-zone city from `resolvedOptions().timeZone`
- [ ] Update at each minute boundary and on `visibilitychange`
- [ ] No new permissions and no network (no Geolocation API)

**Acceptance criteria**
- Matches the computer's clock and time zone.
- Changes when the minute changes, including after returning to the tab.
- No overlap with other areas at 1280 × 720.

---

## Issue 7: Reorder tasks by priority

**Labels:** `feature`, `accessibility`

**Description**
As a student, I want to move tasks up and down the list, so that the most
important one is at the top.

**Tasks**
- [ ] Drag and drop tasks within the list, with a drop-position indicator
- [ ] ↑ / ↓ buttons per task with accessible labels, disabled at the ends
- [ ] Keep keyboard focus on the moved task
- [ ] Save the new order (array order in `tasks`)

**Acceptance criteria**
- "eat, sleep, repeat" can become "repeat, eat, sleep" by mouse and by keyboard.
- Order and completed state survive reload and Chrome restart.

---

## Issue 8: Quote of the day

**Labels:** `feature`

**Description**
As a student, I want a different motivational quote each day, so that the
dashboard feels fresh and encouraging.

**Tasks**
- [ ] `js/quotes-list.js` with an editable list of original or properly credited quotes
- [ ] `js/quotes.js` choosing one quote per local calendar day, cycling through the list
- [ ] Refresh after midnight and when the tab becomes visible
- [ ] Show it below the focus area without overlapping other areas

**Acceptance criteria**
- Same quote all day; a different one on consecutive days.
- Works offline; no new permissions.

---

## Issue 9: New backgrounds: sea, rain, rainforest and Circeo

**Labels:** `design`

**Description**
Replace the first three backgrounds with scenes I like: a sunny beach, a
rainy sea, a rainforest and Monte Circeo (Latina) seen from Sabaudia.

**Tasks**
- [ ] Four original SVG illustrations in `assets/backgrounds/`, credited in `CREDITS.md`
- [ ] Update the list in `js/background.js`; unknown saved IDs fall back to the first
- [ ] Fit four thumbnails in the selector without overlap at 1280 × 720
- [ ] Document how to swap in your own photo

**Acceptance criteria**
- Four backgrounds selectable and restored after restart; text readable on each.

---

## Issue 10: Elegant typography

**Labels:** `design`

**Tasks**
- [ ] Bundle Cormorant Garamond and Jost (`.woff2`, OFL licence files) in `assets/fonts/`
- [ ] `css/fonts.css` with `@font-face`; serif for clock/focus/quote/timer, sans for UI
- [ ] Re-check layout at 1280 × 720

**Acceptance criteria**
- Fonts load offline with no external requests.

---

## Issue 11: Focus mode with a silent timer

**Labels:** `feature`, `accessibility`

**Description**
As a student, I want to start a timed focus session that hides distractions
and tells me when time is up, without any sound.

**Tasks**
- [ ] `js/focus-mode.js` with `initFocusMode()`
- [ ] Minutes input (1–180, validated, last value remembered) and Start
- [ ] Session view: countdown, daily focus, Pause/Resume, End
- [ ] Store `{ status, endsAt | remainingMs, durationMs }` so it survives restarts; sync tabs with `chrome.storage.onChanged`
- [ ] Remaining time in the tab title; silent visual end state announced via `aria-live`
- [ ] No audio and no new permissions

**Acceptance criteria**
- Start, pause, resume, end work by mouse and keyboard.
- The session continues across new tabs and a Chrome restart.
- When time is up: 00:00, completion message, title change, no sound.
