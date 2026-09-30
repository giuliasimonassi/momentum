// Thin promise wrapper around chrome.storage.local.
// Every feature module reads and writes through here, so storage can be
// swapped or extended (e.g. timer settings) without touching the UI code.

export const KEYS = Object.freeze({
  background: 'backgroundId',
  focus: 'focus',
  tasks: 'tasks',
  session: 'focusSession',
  sessionMinutes: 'focusSessionMinutes',
});

export async function load(key, fallback) {
  const result = await chrome.storage.local.get(key);
  return result[key] === undefined ? fallback : result[key];
}

export async function save(key, value) {
  await chrome.storage.local.set({ [key]: value });
}

export async function remove(key) {
  await chrome.storage.local.remove(key);
}

// Calls back with the new value whenever `key` changes, including from other tabs.
export function onChange(key, callback) {
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && key in changes) callback(changes[key].newValue);
  });
}
