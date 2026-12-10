/* Shared light/dark theme: system preference until the visitor chooses. */
(function () {
  var root = document.documentElement;
  var key = 'yunlin-he-theme';
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  var preference = null;
  try {
    var saved = localStorage.getItem(key);
    if (saved === 'dark' || saved === 'light') preference = saved;
  } catch (_) {}
  function apply(theme) {
    root.setAttribute('data-theme', theme);
    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      var next = theme === 'dark' ? 'light' : 'dark';
      var zh = root.lang === 'zh-CN';
      var title = zh ? (next === 'dark' ? '切换至深色模式' : '切换至浅色模式') : 'Switch to ' + next + ' mode';
      button.setAttribute('aria-label', title);
      button.title = title;
      var label = button.querySelector('[data-theme-label]');
      if (label) label.textContent = zh ? (next === 'dark' ? '深色' : '浅色') : (next === 'dark' ? 'Dark' : 'Light');
    });
  }
  function preferredTheme() { return preference || (media.matches ? 'dark' : 'light'); }
  apply(preferredTheme());
  function init() {
    apply(preferredTheme());
    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      button.addEventListener('click', function () {
        preference = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem(key, preference); } catch (_) {}
        apply(preference);
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  function onSystemChange() { if (!preference) apply(preferredTheme()); }
  if (media.addEventListener) media.addEventListener('change', onSystemChange);
  else if (media.addListener) media.addListener(onSystemChange);
  window.addEventListener('storage', function (event) {
    if (event.key === key || event.key === null) {
      preference = event.newValue === 'dark' || event.newValue === 'light' ? event.newValue : null;
      apply(preferredTheme());
    }
  });
})();
