# Product Requirements Document: Study Dashboard V1

## 1. Purpose

Students open many browser tabs while studying, and each new tab is a chance
to get distracted. Study Dashboard replaces Chrome's new-tab page with a calm
personal dashboard that reminds the user of their main priority and their
tasks every time they open a tab.

## 2. Target user

A single student using Chrome on their own computer, who wants a lightweight
reminder of what to work on, with no sign-up and no data leaving the device.

## 3. Scope

### In scope (V1)

- Chrome extension, Manifest V3, loaded unpacked.
- New-tab override showing the dashboard.
- A clock showing the local time, date and time-zone name.
- Background selection from four bundled images (sunny beach, rainy sea, rainforest, Monte Circeo).
- Focus mode: a silent countdown timer session.
- Bundled elegant fonts (Cormorant Garamond, Jost).
- One daily focus (priority) that can be entered, saved and edited.
- A to-do list with add, complete, reopen, delete and reorder.
- A motivational quote that changes every day.
- Local persistence with `chrome.storage.local`.
- Keyboard-accessible controls with visible focus indicators.

### Out of scope (V1)

- Automatic daily reset of the focus.
- Sound of any kind (timer alarms, white noise), weather, greetings.
- Browser notifications when a session ends; automatic Pomodoro breaks/cycles.
- Editing quotes from inside the page, or quotes from an online service.
- Precise location (Geolocation API) or choosing a different time zone.
- Accounts, sync across devices (`chrome.storage.sync`), backend, external APIs.
- User-uploaded backgrounds.
- Task editing, due dates or categories.
- Frameworks and build tools.

## 4. Constraints

- HTML, CSS and vanilla JavaScript (ES modules) only; no build step.
- Only the `storage` permission.
- No network requests; all assets bundled.
- Original or appropriately licensed assets; no Momentum branding or assets.
- Background, focus, task and storage logic in separate modules.

## 5. Functional requirements

### FR-0 Clock
- FR-0.1 The centre of the page shows the current time (hours and minutes) above the focus.
- FR-0.2 Below it, the date (weekday, day, month) and the name of the local time zone (e.g. "Rome").
- FR-0.3 Time and date use the computer's time zone and the browser's language; no location permission or network is used.
- FR-0.4 The time updates at the start of each minute and when the tab becomes visible again.

### FR-1 Background selection
- FR-1.1 The extension bundles four background images: sunny beach, rainy sea, rainforest and Monte Circeo (Latina) seen from Sabaudia.
- FR-1.2 A small selector shows the four options as thumbnails.
- FR-1.3 Selecting an option changes the page background immediately.
- FR-1.4 The selection is saved to `chrome.storage.local` (`backgroundId`).
- FR-1.5 On every new tab, the saved background is restored; if none is saved
  or the saved value is unknown, the first background is used.
- FR-1.6 The selector is operable with the keyboard (Tab to reach, arrow keys to change).

### FR-5 Focus mode
- FR-5.1 A Focus mode panel lets the user enter a duration in whole minutes (1–180, default 25; last value remembered) and start a session.
- FR-5.2 Invalid durations (empty, non-integer, out of range) are rejected with a message.
- FR-5.3 During a session, the dashboard (clock, focus form, quote, tasks, pickers) is hidden; the view shows the countdown (MM:SS, or H:MM:SS for an hour or more) and the daily focus if one is set.
- FR-5.4 The user can pause, resume and end the session; ending returns to the dashboard.
- FR-5.5 The tab title shows the remaining time while running.
- FR-5.6 When time runs out there is no sound: the timer shows 00:00 in the accent colour, a "Session complete" message appears (announced to screen readers), and the tab title changes.
- FR-5.7 The session is stored with an absolute end time, so it continues across new tabs and browser restarts and all open dashboard tabs stay in sync.

### FR-2 Daily focus
- FR-2.1 When no focus is saved, the page shows "What is your main focus today?"
  with a text input and a Save button.
- FR-2.2 Saving trims surrounding whitespace and stores the text (`focus`).
- FR-2.3 Empty or whitespace-only input is rejected with a visible message and nothing is saved.
- FR-2.4 A saved focus is displayed prominently in the centre.
- FR-2.5 An Edit control lets the user change the focus; the input is pre-filled.
  Cancel (or Escape) leaves the saved focus unchanged.
- FR-2.6 The focus persists until the user changes it (no automatic reset).

### FR-3 To-do list
- FR-3.1 The user can add a task by typing and pressing Enter or Add.
- FR-3.2 Empty or whitespace-only tasks are rejected with a visible message.
- FR-3.3 Each task has a checkbox to mark it complete; unchecking reopens it.
- FR-3.4 Completed tasks are visually distinct (struck through, muted).
- FR-3.5 Each task has a delete button with an accessible label.
- FR-3.6 Tasks and their completion states are saved (`tasks`) after every change.
- FR-3.7 Task text is rendered as plain text (never interpreted as HTML).
- FR-3.8 The user can change the order of tasks by dragging a task to a new position.
- FR-3.9 Each task has "Move up" and "Move down" buttons (keyboard-operable); they are
  disabled at the top and bottom of the list, and keyboard focus stays on the moved task.
- FR-3.10 The order is saved and restored; a task keeps its completed state when moved.

### FR-4 Quote of the day
- FR-4.1 A short motivational quote is shown below the focus area.
- FR-4.2 The quote is chosen from a bundled list by calendar day (computer's time zone):
  the same quote all day, the next one in the list the following day, cycling at the end.
- FR-4.3 If the tab is open over midnight, or shown again after midnight, the new quote appears.
- FR-4.4 Quotes live in one editable file (`js/quotes-list.js`); no network or storage is used.

## 6. Non-functional requirements

- NFR-1 Works fully offline.
- NFR-2 Text is readable over every background (scrim + text shadow + panels).
- NFR-3 No overlapping controls at 1280 × 720.
- NFR-4 All controls reachable and usable by keyboard, with a visible focus indicator.
- NFR-5 Minimum permissions (`storage` only).
- NFR-6 Elegant typography with bundled, openly licensed fonts (no font CDN).

## 7. Acceptance criteria

1. After installation, opening a new Chrome tab displays the dashboard.
2. Selecting a background, restarting Chrome and opening a new tab restores that background.
3. Saving or editing a priority and reloading preserves the latest text.
4. Adding, completing, reopening or deleting a task and reloading preserves the updated state.
5. Empty priorities and tasks cannot be saved.
6. All V1 functionality works offline.
7. The interface has no overlapping controls at 1280 × 720.
8. The extension requests only the permissions needed for V1.
9. Tasks can be reordered by drag and drop and by keyboard, and the new order survives reload and restart.
10. A different quote is shown on each consecutive day.
11. A focus session can be started, paused, resumed and ended; it survives restart and ends silently with a visible message.
12. The clock shows the same time and time zone as the computer's own clock, and changes when the minute changes.

## 8. Future ideas (not V1)

White-noise player, optional end-of-session sound, 12/24-hour toggle, optional daily focus reset, task editing.
