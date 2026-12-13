/* Dev Desk — which side is showing, the theme button, the scan stamp. */
(function () {
  'use strict';
  const { $, $$, fmt } = DD;

  function route() {
    const view = location.hash.startsWith('#progress') ? 'progress' : 'issues';
    $('#view-issues').hidden = view !== 'issues';
    $('#view-progress').hidden = view !== 'progress';
    $$('.tab').forEach(t => { if (t.dataset.view === view) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current'); });
    document.title = view === 'progress' ? 'Progress · Dev Desk' : 'Dev Desk';
    if (view === 'progress') DD.progress.render();
    DD.tip.hide();
  }
  window.addEventListener('hashchange', route);

  /* theme: follows the system until you pick one */
  function effectiveTheme() {
    const set = document.documentElement.getAttribute('data-theme');
    if (set) return set;
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function paintThemeBtn() {
    const dark = effectiveTheme() === 'dark';
    $('#theme-btn').textContent = dark ? '☀' : '☾';
    $('#theme-btn').title = dark ? 'Switch to light' : 'Switch to dark';
  }
  $('#theme-btn').addEventListener('click', () => {
    const next = effectiveTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    DD.store.setPref('theme', next);
    paintThemeBtn();
    DD.progress.render();
  });
  paintThemeBtn();

  /* when the progress data was made */
  const gen = DD.data.generatedAt;
  const stamp = $('#scan-stamp');
  if (gen) {
    const days = DD.daysSince(gen);
    stamp.textContent = days >= 2 ? `Scanned ${days} days ago` : `Scanned ${fmt.dateTime(gen)}`;
    stamp.title = DD.data.public
      ? `Progress data from ${fmt.dateTime(gen)}. This website copy gets new numbers when it is refreshed from the Mac.`
      : `Progress data from ${fmt.dateTime(gen)}. Run Refresh Dev Desk.command to update it.`;
  } else stamp.textContent = 'No scan yet';

  route();
})();
