/* Payment-method logos: pay-bkash / pay-nagad / pay-rocket / pay-cod (.png .svg .webp .jpg).
   Looked up in assets/images/ first, then in the main folder. If missing, the text badge stays. */
(function () {
  var EXT = ['png', 'svg', 'webp', 'jpg'], DIRS = ['assets/images/', ''];
  function put(el) {
    var key = el.getAttribute('data-logo'); if (!key || el.querySelector('img')) return;
    var img = new Image(), n = 0, tries = [];
    DIRS.forEach(function (d) { EXT.forEach(function (e) { tries.push(d + 'pay-' + key + '.' + e); }); });
    img.alt = el.textContent; img.decoding = 'async';
    img.onload = function () { el.classList.add('has-img'); };
    img.onerror = function () { n++; if (n < tries.length) img.src = tries[n]; else img.remove(); };
    img.src = tries[0];
    el.appendChild(img);
  }
  function run() { document.querySelectorAll('.pay-logo[data-logo]').forEach(put); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
