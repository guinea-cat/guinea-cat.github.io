/* Keep the visitor's chosen language across the homepage and CV.
   Both languages are complete static pages, so the links also work without JS. */
(function () {
  var key = 'yunlin-he-language';
  var page = document.documentElement.lang === 'zh-CN' ? 'zh' : 'en';
  var url = new URL(window.location.href);
  var explicit = url.searchParams.get('lang');
  var saved = null;
  try { saved = localStorage.getItem(key); } catch (_) {}
  var isCV = /\/cv(?:-zh)?\.html$/.test(url.pathname);
  var next = explicit === 'zh' || explicit === 'en' ? explicit :
    (page === 'zh' ? 'zh' : (saved === 'zh' ? 'zh' : 'en'));
  if (next !== page) {
    var target = new URL((isCV ? 'cv' : 'index') + (next === 'zh' ? '-zh' : '') + '.html', url);
    target.search = url.search;
    target.searchParams.set('lang', next);
    target.hash = url.hash;
    window.location.replace(target.href);
    return;
  }
  try { localStorage.setItem(key, page); } catch (_) {}
  function init() {
    document.querySelectorAll('[data-language-switch]').forEach(function (link) {
      function syncHash() {
        var destination = new URL(link.href);
        destination.hash = window.location.hash;
        link.href = destination.href;
      }
      syncHash();
      window.addEventListener('hashchange', syncHash);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
