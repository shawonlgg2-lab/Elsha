/* Payment logos: pay-bkash / pay-nagad / pay-rocket / pay-cod
   Works for popups created later too. */
(function () {
  var EXT = ['png', 'svg', 'webp', 'jpg'], DIRS = ['', 'assets/images/'];
  function put(el) {
    var key = (el.getAttribute('data-logo') || '').toLowerCase();
    if (!key || el.querySelector('img')) return;
    var img = new Image(), n = 0, tries = [];
    DIRS.forEach(function (d) { EXT.forEach(function (e) { tries.push(d + 'pay-' + key + '.' + e); }); });
    img.alt = el.textContent.trim(); img.decoding = 'async';
    img.onload = function () { el.classList.add('has-img'); };
    img.onerror = function () { n++; if (n < tries.length) img.src = tries[n]; else img.remove(); };
    img.src = tries[0];
    el.appendChild(img);
  }
  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    if (root.matches && root.matches('.pay-logo[data-logo]')) put(root);
    root.querySelectorAll('.pay-logo[data-logo]').forEach(put);
  }
  function start() {
    scan(document);
    new MutationObserver(function (list) {
      list.forEach(function (m) { m.addedNodes.forEach(scan); });
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.elshaPayLogos = scan;
})();
