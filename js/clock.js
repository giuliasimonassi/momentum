// Live clock in the computer's own time zone and the browser's language.
// No location permission or network is needed: the operating system already
// knows the local time zone, so this updates automatically when travelling
// as long as the computer's time zone setting follows the location.

function zoneLabel(timeZone) {
  // "Europe/Rome" -> "Rome", "America/Argentina/Buenos_Aires" -> "Buenos Aires"
  return timeZone ? timeZone.split('/').pop().replace(/_/g, ' ') : '';
}

export function initClock() {
  const timeEl = document.getElementById('clock-time');
  const dateEl = document.getElementById('clock-date');
  const zoneEl = document.getElementById('clock-zone');

  const timeFormat = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' });
  const dateFormat = new Intl.DateTimeFormat(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  zoneEl.textContent = zoneLabel(timeZone);
  zoneEl.title = timeZone ?? '';

  let timer;

  function tick() {
    const now = new Date();
    timeEl.textContent = timeFormat.format(now);
    timeEl.dateTime = now.toISOString();
    dateEl.textContent = dateFormat.format(now);

    // Wake up just after the next minute starts.
    clearTimeout(timer);
    timer = setTimeout(tick, 60000 - (now.getSeconds() * 1000 + now.getMilliseconds()) + 50);
  }

  // Timers are throttled in background tabs, so refresh when the tab is shown.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) tick();
  });

  tick();
}
