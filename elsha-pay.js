/* Payment-method logos. Put the official logo files in assets/images/pay/ :
   bkash.png  nagad.png  rocket.png   (.svg / .webp also accepted)
   If a file is missing, the coloured text badge is shown instead, so checkout never breaks. */
(function () {
  var EXT = ["png", "svg", "webp", "jpg"];
  function put(el) {
    var key = el.getAttribute('data-logo'); if (!key || el.querySelector('img')) return;
    var img = new Image(), i = 0, label = el.textContent;
    img.alt = label; img.decoding = 'async';
    img.onload = function () { el.classList.add('has-img'); };
    img.onerror = function () { i++; if (i < EXT.length) img.src = 'assets/images/pay/' + key + '.' + EXT[i]; else img.remove(); };
    img.src = 'assets/images/pay/' + key + '.' + EXT[0];
    el.appendChild(img);
  }
  function run() { document.querySelectorAll('.pay-logo[data-logo]').forEach(put); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
