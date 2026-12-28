// Swaps each chart image for its inline SVG so that hovering or tapping shows the numbers.
// Without JavaScript the plain images stay in place.
(function () {
  var tip = document.createElement('div');
  tip.className = 'mr-tip';
  tip.hidden = true;
  document.body.appendChild(tip);
  var active = null;

  function hide() {
    if (active) active.setAttribute('fill-opacity', '0');
    active = null;
    tip.hidden = true;
  }

  function show(e) {
    var hit = e.target.closest ? e.target.closest('.hit') : null;
    if (!hit) return hide();
    if (hit !== active) {
      hide();
      active = hit;
      hit.setAttribute('fill-opacity', '0.1');
      var parts = hit.getAttribute('data-tip').split('|');
      tip.textContent = parts[0];
      var value = document.createElement('strong');
      value.textContent = parts[1];
      tip.appendChild(value);
      tip.hidden = false;
    }
    tip.style.left = '0';
    var width = tip.offsetWidth;
    var left = Math.min(Math.max(e.clientX - width / 2, 8), document.documentElement.clientWidth - width - 8);
    var above = e.clientY - tip.offsetHeight - 14;
    tip.style.left = left + 'px';
    tip.style.top = (above < 8 ? e.clientY + 20 : above) + 'px';
  }

  function load(picture) {
    var img = picture.querySelector('img');
    var small = picture.querySelector('source');
    var query = window.matchMedia(small.media);

    function draw() {
      var src = query.matches ? small.getAttribute('srcset') : img.getAttribute('src');
      fetch(src).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.text();
      }).then(function (text) {
        var svg = document.importNode(new DOMParser().parseFromString(text, 'image/svg+xml').documentElement, true);
        if (svg.nodeName.toLowerCase() !== 'svg') return;
        hide();
        svg.setAttribute('aria-label', img.alt);
        var old = picture.parentNode.querySelector('svg');
        if (old) old.remove();
        picture.parentNode.insertBefore(svg, picture);
        picture.style.display = 'none';
        svg.addEventListener('pointermove', show);
        svg.addEventListener('pointerdown', show);
        svg.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') hide(); });
      }).catch(function () {});
    }

    draw();
    if (query.addEventListener) query.addEventListener('change', draw);
  }

  document.querySelectorAll('.mr-chart picture').forEach(load);
  document.addEventListener('pointerdown', function (e) {
    if (!e.target.closest || !e.target.closest('.hit')) hide();
  });
  window.addEventListener('scroll', hide, { passive: true });
})();
