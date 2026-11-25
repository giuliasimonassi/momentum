// Thin promise wrapper around chrome.storage.local.
// Every feature module reads and writes through here, so storage can be
// swapped or extended (e.g. timer settings) without touching the UI code.
//
// When the page runs as an ordinary web page (the GitHub Pages demo) there is
// no chrome.storage, so the same functions fall back to the browser's
// localStorage. Inside the extension, chrome.storage.local is always used.

export const KEYS = Object.freeze({
  background: 'backgroundId',
  focus: 'focus',
  tasks: 'tasks',
});

const hasChromeStorage =
  typeof chrome !== 'undefined' && Boolean(chrome.storage && chrome.storage.local);

const PREFIX = 'studyDashboard.';

export async function load(key, fallback) {
  if (hasChromeStorage) {
    const result = await chrome.storage.local.get(key);
    return result[key] === undefined ? fallback : result[key];
  }
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export async function save(key, value) {
  if (hasChromeStorage) {
    await chrome.storage.local.set({ [key]: value });
    return;
  }
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable (e.g. blocked cookies); the demo then just doesn't persist.
  }
}
