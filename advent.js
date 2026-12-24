// Hide the Advent notice once the last Adventssamstag has passed.
// Loaded without defer in <head>: it catches the notice while the page is being parsed, before it is painted.
(function () {
  function check() {
    var n = document.getElementById('advent-notice');
    if (!n) return false;
    if (new Date() > new Date(n.dataset.until + 'T23:59:59')) n.remove();
    return true;
  }
  var observer = new MutationObserver(function () { if (check()) observer.disconnect(); });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  // Stop watching once the page is parsed, also when it has no notice at all.
  document.addEventListener('DOMContentLoaded', function () { observer.disconnect(); check(); });
})();
