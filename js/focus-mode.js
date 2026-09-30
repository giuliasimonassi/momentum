import { KEYS, load, save, remove, onChange } from './storage.js';

// Focus mode: a silent countdown that hides everything except the timer and
// today's focus. The session is stored with an absolute end time, so it keeps
// running across new tabs and browser restarts, and all open tabs stay in sync.
//
// Stored session shapes:
//   { status: 'running',  durationMs, endsAt }
//   { status: 'paused',   durationMs, remainingMs }
//   { status: 'finished', durationMs }
//   (no value)            -> no session

const MIN_MINUTES = 1;
const MAX_MINUTES = 180;
const DEFAULT_TITLE = document.title;

export function formatRemaining(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

function isValidSession(session) {
  return session && ['running', 'paused', 'finished'].includes(session.status)
    && Number.isFinite(session.durationMs);
}

export async function initFocusMode() {
  const form = document.getElementById('session-form');
  const minutesInput = document.getElementById('session-minutes');
  const error = document.getElementById('session-error');
  const startButton = form.querySelector('button[type="submit"]');
  const view = document.getElementById('session-view');
  const focusEl = document.getElementById('session-focus');
  const timeEl = document.getElementById('session-time');
  const statusEl = document.getElementById('session-status');
  const pauseButton = document.getElementById('session-pause');
  const endButton = document.getElementById('session-end');

  let session = null;
  let ticker = null;

  const savedMinutes = await load(KEYS.sessionMinutes, 25);
  if (Number.isInteger(savedMinutes)) minutesInput.value = savedMinutes;

  function remainingMs() {
    if (session.status === 'running') return session.endsAt - Date.now();
    if (session.status === 'paused') return session.remainingMs;
    return 0;
  }

  function stopTicker() {
    clearInterval(ticker);
    ticker = null;
  }

  async function finish() {
    stopTicker();
    await save(KEYS.session, { status: 'finished', durationMs: session.durationMs });
  }

  function tick() {
    const left = remainingMs();
    const text = formatRemaining(left);
    if (timeEl.textContent !== text) {
      timeEl.textContent = text;
      if (session.status === 'running') document.title = `${text} · Focus`;
    }
    if (session.status === 'running' && left <= 0) finish();
  }

  async function showFocusText() {
    const focus = await load(KEYS.focus, '');
    focusEl.textContent = typeof focus === 'string' ? focus : '';
    focusEl.hidden = !focusEl.textContent;
  }

  function render() {
    const active = Boolean(session);
    document.body.classList.toggle('in-session', active);
    view.hidden = !active;
    stopTicker();

    if (!active) {
      document.title = DEFAULT_TITLE;
      statusEl.textContent = '';
      return;
    }

    showFocusText();
    tick();
    // The pause button disappears when the session ends; don't lose keyboard focus.
    if (session.status === 'finished' && document.activeElement === pauseButton) endButton.focus();
    pauseButton.hidden = session.status === 'finished';
    pauseButton.textContent = session.status === 'paused' ? 'Resume' : 'Pause';
    endButton.textContent = session.status === 'finished' ? 'Back to dashboard' : 'End session';
    view.classList.toggle('is-finished', session.status === 'finished');

    if (session.status === 'running') {
      statusEl.textContent = '';
      ticker = setInterval(tick, 250);
    } else if (session.status === 'paused') {
      statusEl.textContent = 'Paused';
      document.title = 'Paused · Focus';
    } else {
      statusEl.textContent = 'Session complete. Well done!';
      document.title = "Time's up · Focus";
    }
  }

  function setSession(next) {
    session = isValidSession(next) ? next : null;
    render();
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const raw = minutesInput.value.trim();
    const minutes = Number(raw);
    if (!raw || !Number.isInteger(minutes) || minutes < MIN_MINUTES || minutes > MAX_MINUTES) {
      error.textContent = `Enter a whole number of minutes from ${MIN_MINUTES} to ${MAX_MINUTES}.`;
      minutesInput.focus();
      return;
    }
    error.textContent = '';
    const durationMs = minutes * 60000;
    const next = { status: 'running', durationMs, endsAt: Date.now() + durationMs };
    setSession(next);
    pauseButton.focus();
    await save(KEYS.sessionMinutes, minutes);
    await save(KEYS.session, next);
  });

  minutesInput.addEventListener('input', () => { error.textContent = ''; });

  pauseButton.addEventListener('click', async () => {
    let next;
    if (session.status === 'running') {
      next = { status: 'paused', durationMs: session.durationMs, remainingMs: Math.max(0, remainingMs()) };
    } else if (session.status === 'paused') {
      next = { status: 'running', durationMs: session.durationMs, endsAt: Date.now() + session.remainingMs };
    } else {
      return;
    }
    setSession(next);
    await save(KEYS.session, next);
  });

  endButton.addEventListener('click', async () => {
    setSession(null);
    startButton.focus();
    await remove(KEYS.session);
  });

  // Keep every open new-tab page in sync (start, pause, finish, end).
  onChange(KEYS.session, setSession);
  onChange(KEYS.focus, () => { if (session) showFocusText(); });

  // Timers are throttled in hidden tabs; catch up as soon as the tab is shown.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && session) tick();
  });

  setSession(await load(KEYS.session, null));
}
