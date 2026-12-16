// The gold box: what a sum of toman bought in grams of 18k gold in Azar 1404 and what it buys in Azar 1405.
// The two prices are fixed tgju figures (toman a gram); the page says so. Change them here and in index.html together
// (the default figures, the source line, the percent, and the short bar's width in style.css).
(function () {
  var THEN = 12.7e6, NOW = 26.8e6, MAX = 999999999999;
  var FA = '۰۱۲۳۴۵۶۷۸۹';
  var form = document.getElementById('calc');
  if (!form) return;
  var input = form.querySelector('input');
  var field = form.querySelector('.field');
  var result = form.querySelector('.result');
  var gThen = document.getElementById('g-then'), gNow = document.getElementById('g-now');

  function fa(s) { return String(s).replace(/\d/g, function (d) { return FA[d]; }).replace('.', '٫'); }

  // Persian, Arabic and Latin digits; everything else (separators, spaces, letters) is dropped.
  function parse(s) {
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c >= 48 && c <= 57) out += s[i];
      else if (c >= 0x06F0 && c <= 0x06F9) out += c - 0x06F0;
      else if (c >= 0x0660 && c <= 0x0669) out += c - 0x0660;
    }
    return Math.min(Number(out || 0), MAX);
  }

  function group(n) { return fa(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '٬')); }

  function grams(x) {
    if (x >= 100) return group(Math.round(x));
    return fa(x.toFixed(x >= 10 ? 1 : 2));
  }

  function digitsBefore(s, pos) { return s.slice(0, pos).replace(/[^0-9۰-۹٠-٩]/g, '').length; }

  // Rewrites the field with separators and puts the caret back after the same digit, so editing mid-number works.
  function show(n, keepCaret) {
    var before = keepCaret ? digitsBefore(input.value, input.selectionStart) : -1;
    input.value = n ? group(n) : '';
    if (before >= 0) {
      var pos = 0, seen = 0;
      while (pos < input.value.length && seen < before) { if (input.value[pos] !== '٬') seen++; pos++; }
      input.setSelectionRange(pos, pos);
    }
    field.classList.toggle('long', input.value.length > 11);
    result.classList.toggle('empty', !n);
    gThen.textContent = n ? grams(n / THEN) : '—';
    gNow.textContent = n ? grams(n / NOW) : '—';
  }

  input.addEventListener('input', function () { show(parse(input.value), true); });
  form.addEventListener('click', function (e) {
    var chip = e.target.closest('button[data-v]');
    if (chip) show(Number(chip.dataset.v));
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
})();
