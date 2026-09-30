// Entry point for the new-tab page. Each feature lives in its own module;
// future features (e.g. white noise) can be initialised here the same way.
import { initBackground } from './background.js';
import { initClock } from './clock.js';
import { initFocus } from './focus.js';
import { initFocusMode } from './focus-mode.js';
import { initQuote } from './quotes.js';
import { initTasks } from './tasks.js';

initBackground(document.getElementById('bg-options'));
initClock();
initFocus();
initFocusMode();
initTasks();
initQuote();
