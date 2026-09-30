// Thin promise wrapper around chrome.storage.local.
// Every feature module reads and writes through here, so storage can be
// swapped or extended (e.g. timer settings) without touching the UI code.

export const KEYS = Object.freeze({
  background: 'backgroundId',
  focus: 'focus',
  tasks: 'tasks',
});

export async function load(key, fallback) {
  const result = await chrome.storage.local.get(key);
  return result[key] === undefined ? fallback : result[key];
}

export async function save(key, value) {
  await chrome.storage.local.set({ [key]: value });
}
