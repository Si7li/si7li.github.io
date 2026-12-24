// CRT monitor mode: a light hint of an old monitor (glass, scanlines, darker edges), drawn in style.css.
// On every time the browser opens; switched off and on from Display Properties or the monitor icon in the tray.
// Turning it off lasts until the browser is closed (sessionStorage), so the next visit starts with it on again.
window.crt = (() => {
  'use strict';

  const root = document.documentElement;
  // On unless the visitor has turned it off during this visit
  let on = (() => { try { return sessionStorage.getItem('crt') !== '0'; } catch { return true; } })();
  try { localStorage.removeItem('crt'); } catch { /* storage blocked */ } // an older version kept the choice forever

  function set(value) {
    on = Boolean(value);
    try { sessionStorage.setItem('crt', on ? '1' : '0'); } catch { /* storage blocked */ }
    root.classList.toggle('crt', on);
    document.dispatchEvent(new CustomEvent('crtchange', { detail: on }));
  }

  root.classList.toggle('crt', on);
  return { set, get on() { return on; } };
})();
