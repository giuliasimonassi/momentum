import { QUOTES } from './quotes-list.js';

// Picks one quote per calendar day (in the computer's time zone), so the same
// quote shows all day and a new one appears after midnight. No storage needed.
function dayNumber(date) {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
}

export function quoteForDate(date, quotes = QUOTES) {
  if (quotes.length === 0) return '';
  return quotes[dayNumber(date) % quotes.length];
}

export function initQuote() {
  const textEl = document.getElementById('quote-text');
  let timer;

  function show() {
    const now = new Date();
    textEl.textContent = quoteForDate(now);

    // Refresh just after the next local midnight if the tab stays open.
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    clearTimeout(timer);
    timer = setTimeout(show, midnight - now + 1000);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) show();
  });

  show();
}
