// Matomo analytics (self-hosted at stats.kopina.si), cookieless: no consent banner needed.
var _paq = window._paq = window._paq || [];
_paq.push(['disableCookies']);
_paq.push(['trackPageView']);
_paq.push(['enableLinkTracking']);
(function() {
  var u = 'https://stats.kopina.si/';
  _paq.push(['setTrackerUrl', u + 'matomo.php']);
  _paq.push(['setSiteId', '40']);
  var d = document, g = d.createElement('script');
  g.async = true; g.src = u + 'matomo.js'; d.head.appendChild(g);
})();
