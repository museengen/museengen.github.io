
(function initTheme(doc,win) {
  const key = 'museengen-theme';
  const root = doc.documentElement;
  const system = win.matchMedia('(prefers-color-scheme: dark)');
  let saved = null;
  try {
    const value = win.localStorage.getItem(key);
    if (value === 'light' || value === 'dark') saved = value;
  } catch {}
  let button = null;
  function apply(theme) {
    root.dataset.theme = theme;
    if (button) {
      const next = theme === 'dark' ? 'light' : 'dark';
      button.setAttribute('aria-label', 'Switch to ' + next + ' mode');
      doc.getElementById('theme-label').textContent = next === 'dark' ? 'Dark mode' : 'Light mode';
      doc.getElementById('theme-icon').textContent = next === 'dark' ? '☾' : '☀';
    }
  }
  apply(saved || (system.matches ? 'dark' : 'light'));
  doc.addEventListener('DOMContentLoaded', () => {
    button = doc.getElementById('theme-toggle');
    if (!button) return;
    apply(root.dataset.theme);
    button.hidden = false;
    button.addEventListener('click', () => {
      saved = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { win.localStorage.setItem(key, saved); } catch {}
      apply(saved);
    });
  }, {once: true});
  const onSystemChange = e => { if (!saved) apply(e.matches ? 'dark' : 'light'); };
  if (system.addEventListener) system.addEventListener('change', onSystemChange);
  else if (system.addListener) system.addListener(onSystemChange);
})(document, window);

(function preserveLegacyLinks() {
  const home = location.pathname === "/" || location.pathname === "/index.html";
  const education = location.pathname === "/research.html";
  if (!home && !education) return;
  const routes = {
    "#models": "/explore.html#models",
    "#education": "/research.html#education",
    "#results": "/explore.html#results",
    "#monitoring": "/development.html#monitoring",
    "#documents": "/development.html#documents",
    "#architecture": "/development.html#architecture",
    "#methodology": "/development.html#methodology",
    "#claims": "/development.html#claims",
    "#news": "/about.html#news",
    "#founder": "/about.html#founder"
  };
  function route() {
    if (education && !["#results", "#monitoring", "#documents"].includes(location.hash)) return;
    if (Object.hasOwn(routes, location.hash)) location.replace(routes[location.hash]);
  }
  route();
  addEventListener("hashchange", route);
})();
