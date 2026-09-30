# Manual Test Checklist: Study Dashboard V1

Run in desktop Chrome with the extension loaded unpacked (see README).
Mark each row Pass/Fail and note the Chrome version and OS.

Chrome version: ________ OS: ________ Tester: ________ Date: ________

## A. Installation and permissions

| # | Steps | Expected result | Pass/Fail |
|---|-------|-----------------|-----------|
| A1 | Load unpacked from `chrome://extensions`. | Extension card appears with no errors. | |
| A2 | Open a new tab (Ctrl/Cmd+T). If Chrome asks about the new-tab change, choose "Keep it". | The dashboard appears with the sunny beach background and the question "What is your main focus today?". | |
| A3 | On the extension card, click **Details** and check the permissions. | No site access or other permissions are listed. `manifest.json` lists only `"storage"`. | |
| A4 | Click **Errors** on the extension card (if shown) after using every feature. | No errors are listed. | |

## A2. Clock

| # | Steps | Expected result | Pass/Fail |
|---|-------|-----------------|-----------|
| K1 | Open a new tab and compare with the computer's clock. | Same hours and minutes; today's weekday, day and month; your time-zone city (e.g. "Rome"). | |
| K2 | Leave the tab open across a minute change. | The time changes within about a second of the system clock. | |
| K3 | Switch to another tab for a few minutes, then come back. | The time is correct immediately. | |
| K4 | Change the computer's time zone (e.g. to New York), restart Chrome and open a new tab. | Time and city name match the new zone. Change the zone back afterwards. | |
| K5 | Check the permissions on the extension's Details page. | Still no location permission; only storage in `manifest.json`. | |

## B. Background selection

| # | Steps | Expected result | Pass/Fail |
|---|-------|-----------------|-----------|
| B0 | Look at the selector. | Four thumbnails: sunny beach, rainy sea, rainforest, Circeo. Hovering shows each name. | |
| B1 | Click the third thumbnail. | Background changes to the rainforest; that thumbnail gets a white border. | |
| B2 | Press Tab until the selected thumbnail shows a yellow focus outline, then press Left Arrow. | Selection moves to the rainy sea and the background changes. | |
| B3 | Open another new tab. | Rainy sea background is shown. | |
| B4 | Quit Chrome completely, reopen it, then open a new tab. | Rainy sea background is still shown. | |
| B5 | Select each of the four backgrounds in turn. | Text stays readable on every one, including the bright sunny beach. | |

## C. Daily focus

| # | Steps | Expected result | Pass/Fail |
|---|-------|-----------------|-----------|
| C1 | With no focus saved, click Save with the input empty. | Message "Please enter a focus before saving." appears; nothing is saved. | |
| C2 | Type only spaces and press Enter. | Same message; the question is still shown. | |
| C3 | Type `  Finish chapter 3  ` and press Enter. | "Finish chapter 3" (without surrounding spaces) appears large in the centre with an "Edit focus" button. | |
| C4 | Reload the tab (F5). | "Finish chapter 3" is still shown. | |
| C5 | Click Edit focus. | Input appears pre-filled with "Finish chapter 3"; a Cancel button is shown. | |
| C6 | Clear the input and press Enter. | Error message appears; the edit form stays open. | |
| C7 | Press Escape (or click Cancel). | "Finish chapter 3" is shown again, unchanged. | |
| C8 | Edit the focus to "Revise statistics" and save, then reload. | "Revise statistics" is shown. | |
| C9 | Leave the focus in place, and open a new tab the next day (or change the system date). | The focus is unchanged (no automatic reset in V1). | |

## D. To-do list

| # | Steps | Expected result | Pass/Fail |
|---|-------|-----------------|-----------|
| D1 | With no tasks, look at the task panel. | "No tasks yet." is shown. | |
| D2 | Press Enter in the empty task input, then try spaces only. | "Please enter a task before adding it." appears; no task is added. | |
| D3 | Add "Read paper", "Email tutor" and "Make flashcards". | All three appear in order; the input clears after each add. | |
| D4 | Add the text `<b>bold</b> <img src=x>`. | It appears literally as typed: no bold text and no image. | |
| D5 | Tick "Read paper". | It is struck through and muted. | |
| D6 | Reload. | "Read paper" is still ticked; the other tasks are unticked. | |
| D7 | Untick "Read paper", then reload. | "Read paper" is shown as open (not struck through). | |
| D8 | Delete "Email tutor" with the × button, then reload. | "Email tutor" is gone; the others remain. | |
| D9 | Using only the keyboard: Tab to a checkbox and press Space; Tab to a × and press Enter. | Task toggles; task is deleted; keyboard focus stays in the list. | |
| D10 | Add "eat", "sleep", "repeat". Look at the arrows. | ↑ on "eat" and ↓ on "repeat" are greyed out (disabled). | |
| D11 | Click ↑ on "repeat" twice. | Order becomes repeat, eat, sleep. | |
| D12 | Tab to ↑ on a task and press Enter repeatedly. | Task moves up each time; focus stays on that task's arrows. | |
| D13 | Drag "sleep" with the mouse and drop it above "repeat". | A yellow line shows where it will land; order becomes sleep, repeat, eat. | |
| D14 | Tick a task, then move it. | It keeps its ticked state in the new position. | |
| D15 | Reload, then restart Chrome. | The new order is kept both times. | |

## Q. Quote of the day

| # | Steps | Expected result | Pass/Fail |
|---|-------|-----------------|-----------|
| Q1 | Open a new tab. | A quote in italics appears below the focus area. | |
| Q2 | Open several more tabs the same day. | The same quote each time. | |
| Q3 | Open a new tab the next day (or change the computer's date forward one day and open a new tab). | A different quote. Change the date back afterwards. | |
| Q4 | Edit a line in `js/quotes-list.js`, reload the extension, open a tab on the day that line is used (or temporarily leave only one quote in the list). | Your edited text appears. | |

## M. Focus mode

| # | Steps | Expected result | Pass/Fail |
|---|-------|-----------------|-----------|
| M1 | Look at the top-left panel. | "Focus mode" with a Minutes box showing 25 and a Start button. | |
| M2 | Try to start with: empty, 0, 181, 2.5. | Each time an error message appears and no session starts. | |
| M3 | Set a focus, enter 2 and press Enter. | Everything else disappears; your focus and a large 02:00 counting down are shown; keyboard focus is on Pause. | |
| M4 | Look at the browser tab. | Title shows the remaining time, e.g. "01:45 · Focus". | |
| M5 | Click Pause, wait 10 seconds, click Resume. | Time stops while paused ("Paused" shown), then continues from the same value. | |
| M6 | While running, open another new tab. | It shows the same timer with the same time. | |
| M7 | While running, quit and reopen Chrome, open a new tab. | Session is still running with the correct remaining time. | |
| M8 | Wait until the timer reaches zero. | **No sound.** Timer shows 00:00 in gold, "Session complete. Well done!" appears, tab title says "Time's up · Focus", button reads "Back to dashboard". | |
| M9 | Click Back to dashboard (or End session during a session). | The normal dashboard returns; the Minutes box still shows the last value. | |
| M10 | Do M3–M9 with the keyboard only. | Everything works; focus outlines are visible. | |

## T. Typography

| # | Steps | Expected result | Pass/Fail |
|---|-------|-----------------|-----------|
| T1 | Look at the clock, focus, quote and timer. | Elegant serif font (Cormorant Garamond), not Times/Arial. | |
| T2 | Look at labels, buttons and tasks. | Clean sans-serif (Jost). | |
| T3 | Disconnect from the internet and open a new tab. | Fonts look the same (they are bundled). | |
| T4 | Type a focus with accents, e.g. "Ripassare è importante". | Accented letters display correctly in the serif font. | |

## E. Offline

| # | Steps | Expected result | Pass/Fail |
|---|-------|-----------------|-----------|
| E1 | Turn off Wi-Fi / unplug the network, then open a new tab. | Dashboard loads fully with the saved background, focus and tasks. | |
| E2 | While offline, change background, edit focus, add/tick/delete a task, then reload. | All changes are kept. | |
| E3 | Open DevTools → Network and reload. | Only `chrome-extension://` requests; no external requests. | |

## F. Layout and accessibility

| # | Steps | Expected result | Pass/Fail |
|---|-------|-----------------|-----------|
| F1 | In DevTools device toolbar, set the viewport to 1280 × 720. Check with (a) no focus and no tasks, (b) a long focus and 20+ tasks. | Focus mode panel, clock, focus area, quote, task panel and background selector never overlap; the task list scrolls inside its panel. | |
| F2 | Check each of the three backgrounds. | All text is clearly readable. | |
| F3 | Tab through the whole page. | Every control can be reached, in a sensible order, and shows a yellow focus outline. | |
| F4 | Zoom to 200% (Ctrl/Cmd +). | Content stacks in one column and remains usable (page may scroll). | |
