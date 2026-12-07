/* Shared lab helpers: readout strip, hover values on plots, slider marks, double-click reset. */
var LabUI = (function () {
  function css(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }

  /* canvas font in the hub's own typefaces */
  function font(size, weight, mono) {
    return (weight ? weight + ' ' : '') + size + 'px ' + (css(mono ? '--hub-mono' : '--hub-sans') || (mono ? 'monospace' : 'sans-serif'));
  }

  /* a true minus sign in front of numbers */
  function minus(text) { return String(text).replace(/-(?=[\d.])/g, '\u2212'); }

  /* stats(el, [{label, value, sub, tone}]): tone is good | warn | bad | '' */
  function stats(el, items) {
    items.forEach(function (it, i) {
      var cell = el.children[i];
      if (!cell) {
        cell = document.createElement('div');
        cell.innerHTML = '<div class="lab-stat-label"></div><div class="lab-stat-value"></div><div class="lab-stat-sub"></div>';
        el.appendChild(cell);
      }
      cell.className = 'lab-stat' + (it.tone ? ' ' + it.tone : '');
      cell.children[0].textContent = it.label;
      cell.children[1].textContent = minus(it.value);
      cell.children[2].textContent = minus(it.sub || '');
    });
    while (el.children.length > items.length) el.removeChild(el.lastChild);
  }

  /* hover(canvas, fn): fn(x, y) in CSS pixels returns null or {text, x}; x draws a guide line */
  function hover(canvas, fn) {
    var wrap = canvas.parentElement;
    var tip = document.createElement('div');
    var guide = document.createElement('div');
    tip.className = 'lab-tip';
    guide.className = 'lab-guide';
    tip.hidden = guide.hidden = true;
    wrap.appendChild(guide);
    wrap.appendChild(tip);
    function hide() { tip.hidden = guide.hidden = true; }
    function show(e) {
      var r = canvas.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top;
      var out = fn(x, y);
      if (!out) return hide();
      tip.textContent = out.text;
      tip.hidden = false;
      var left = x + 14;
      if (left + tip.offsetWidth > r.width) left = x - tip.offsetWidth - 14;
      tip.style.left = Math.max(0, left) + 'px';
      tip.style.top = Math.max(0, Math.min(r.height - tip.offsetHeight, y - 34)) + 'px';
      guide.hidden = out.x == null;
      if (out.x != null) guide.style.left = out.x + 'px';
    }
    canvas.addEventListener('pointermove', show);
    canvas.addEventListener('pointerdown', show);
    canvas.addEventListener('pointerleave', hide);
  }

  function set(input, value) {
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }

  /* marks(input, [{value, label}]): clickable labelled ticks under a slider */
  function marks(input, list) {
    var row = document.createElement('div');
    var min = +input.min, max = +input.max;
    row.className = 'lab-marks';
    list.forEach(function (m) {
      var b = document.createElement('button');
      var p = (m.value - min) / (max - min);
      b.type = 'button';
      b.textContent = m.label;
      b.title = 'Set to ' + m.value;
      b.style.left = 'calc(9px + (100% - 18px) * ' + p + ')';
      if (p < 0.08) b.classList.add('start');
      if (p > 0.92) b.classList.add('end');
      b.addEventListener('click', function () { set(input, m.value); });
      row.appendChild(b);
    });
    input.insertAdjacentElement('afterend', row);
  }

  /* a slider with data-default goes back to it on double-click */
  document.addEventListener('dblclick', function (e) {
    var t = e.target;
    if (t.matches && t.matches('input[type=range][data-default]')) set(t, t.dataset.default);
  });

  return { css: css, font: font, stats: stats, hover: hover, marks: marks, set: set };
})();
