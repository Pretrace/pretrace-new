/* Local preview helper.
   Active ONLY when the site is opened straight from disk (file://).
   Rewrites the site's clean, root-relative links (/products/tc56-vehicle-tracker)
   into the matching .html file so every page can be opened by double-clicking.
   On the live site (https) this file does nothing and costs one tiny request. */
(function () {
  if (location.protocol !== 'file:') return;

  var self = document.currentScript || (function () {
    var all = document.scripts, i;
    for (i = all.length - 1; i >= 0; i--) {
      if (all[i].src && /local-preview\.js(\?|$)/.test(all[i].src)) return all[i];
    }
    return null;
  })();

  // The script lives at <site-root>/js/local-preview.js, so its own URL gives us the site root.
  var base = self && self.src ? self.src.replace(/js\/local-preview\.js.*$/, '')
                             : location.href.replace(/[^\/]*$/, '');

  function toFile(href) {
    if (!href || href.charAt(0) !== '/' || href.charAt(1) === '/') return href;

    var hash = '', query = '', cut = -1, slash;
    cut = href.indexOf('#');
    if (cut > -1) { hash = href.slice(cut); href = href.slice(0, cut); }
    cut = href.indexOf('?');
    if (cut > -1) { query = href.slice(cut); href = href.slice(0, cut); }

    var path = href.replace(/^\/+/, '');
    // Directory routes that are served by their own index.html.
    var dirRoutes = { 'products': 'products/index.html' };
    if (path === '') {
      path = 'index.html';
    } else if (dirRoutes[path]) {
      path = dirRoutes[path];
    } else {
      slash = path.split('/').pop();
      // A clean URL has no dot in its last segment; assets keep their extension.
      if (slash.indexOf('.') === -1) path += '.html';
    }
    return base + path + query + hash;
  }

  function rewrite() {
    var links = document.querySelectorAll('a[href^="/"]'), i;
    for (i = 0; i < links.length; i++) {
      links[i].setAttribute('href', toFile(links[i].getAttribute('href')));
    }
    var refresh = document.querySelector('meta[http-equiv="refresh"]');
    if (refresh) {
      var content = refresh.getAttribute('content') || '';
      var m = content.match(/url\s*=\s*(.+)$/i);
      if (m) {
        var target = m[1].replace(/^['"]|['"]$/g, '').replace(/\s+$/, '');
        refresh.setAttribute('content', content.slice(0, content.indexOf(m[1])) + toFile(target));
      }
    }
  }

  rewrite();
  document.addEventListener('DOMContentLoaded', rewrite);
})();
