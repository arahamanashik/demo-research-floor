/* Research Floor — interactive D3 globe for home-globe.html.
   Progressive enhancement: main.js first draws the static globe into [data-globe]; once D3,
   topojson-client and the world atlas have loaded, this replaces it with a live orthographic globe.
   If anything fails to load, the static globe simply stays. Data: assets/js/researchers-sample.js */
(function () {
  'use strict';

  // Pinned versions; loaded after the page is ready so a slow CDN never blocks the rest of the page.
  var LIBS = ['https://cdnjs.cloudflare.com/ajax/libs/d3/7.9.0/d3.min.js',
    'https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js'];
  var ATLAS = 'https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json';
  var DATA = window.RF_RESEARCHERS || {}, LINKS = window.RF_LINKS || [];
  var SIZE = 660, C = 330, R = 296;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ic = window.RFicon || function () { return ''; };

  var NAME_FIX = { 'United States of America': 'United States', 'Dem. Rep. Congo': 'DR Congo', 'Central African Rep.': 'Central African Republic',
    'Dominican Rep.': 'Dominican Republic', 'Bosnia and Herz.': 'Bosnia and Herzegovina', 'Eq. Guinea': 'Equatorial Guinea', 'S. Sudan': 'South Sudan',
    'Solomon Is.': 'Solomon Islands', 'Falkland Is.': 'Falkland Islands', 'W. Sahara': 'Western Sahara', 'Fr. S. Antarctic Lands': 'French Southern Lands',
    'N. Cyprus': 'Northern Cyprus', 'Macedonia': 'North Macedonia', 'eSwatini': 'Eswatini' };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(n) { return Number(n).toLocaleString('en-US'); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function initials(name) {
    var w = name.replace(/^(Prof\.|Dr\.)\s+/g, '').replace(/^(Prof\.|Dr\.)\s+/g, '').split(/\s+/);
    return (w[0].charAt(0) + (w.length > 1 ? w[w.length - 1].charAt(0) : '')).toUpperCase();
  }
  function plural(n, one, many) { return fmt(n) + ' ' + (n === 1 ? one : many); }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src; s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var wrap = document.querySelector('[data-globe-d3]');
    if (!wrap) return;
    loadScript(LIBS[0])
      .then(function () { return loadScript(LIBS[1]); })
      .then(function () { return d3.json(ATLAS); })
      .then(function (world) { build(wrap, world); })
      .catch(function () { /* offline or blocked: the static globe from main.js stays */ });
  });

  function build(wrap, world) {
    var hero = wrap.closest('.hero') || document.body;
    var panel = document.getElementById('region-panel');
    var picker = document.getElementById('globe-pick');
    var features = topojson.feature(world, world.objects.countries).features.filter(function (f) { return f.id && f.id !== '010'; });
    var byId = {}, names = {};
    features.forEach(function (f) { byId[f.id] = f; names[f.id] = NAME_FIX[f.properties.name] || f.properties.name; });

    // Where to aim the camera for a country: its hub city, else the centroid of its largest polygon.
    function focusPoint(id) {
      if (DATA[id] && DATA[id].at) return DATA[id].at;
      var g = byId[id].geometry;
      if (g.type === 'MultiPolygon') {
        var best = null, area = -1;
        g.coordinates.forEach(function (poly) { var f = { type: 'Polygon', coordinates: poly }, a = d3.geoArea(f); if (a > area) { area = a; best = f; } });
        return d3.geoCentroid(best);
      }
      return d3.geoCentroid(byId[id]);
    }

    /* ---------- SVG scaffold ---------- */
    var rot = [-62, -16, 0];
    var proj = d3.geoOrthographic().scale(R).translate([C, C]).rotate(rot).precision(0.6);
    var path = d3.geoPath(proj);
    var maxR = d3.max(Object.keys(DATA), function (k) { return DATA[k].r; }) || 1;
    var halo = d3.scaleSqrt().domain([0, maxR]).range([5, 20]);

    var svg = d3.create('svg').attr('viewBox', '0 0 ' + SIZE + ' ' + SIZE).attr('class', 'globe-svg')
      .attr('role', 'img').attr('aria-label', 'Interactive globe of Research Floor researchers by country. Use the country menu to browse.');
    var defs = svg.append('defs');
    var g1 = defs.append('radialGradient').attr('id', 'gd3-sphere').attr('cx', '40%').attr('cy', '35%').attr('r', '70%');
    g1.append('stop').attr('offset', 0).attr('stop-color', '#1C8EC9').attr('stop-opacity', 0.34);
    g1.append('stop').attr('offset', 0.7).attr('stop-color', '#0F2238').attr('stop-opacity', 0.6);
    g1.append('stop').attr('offset', 1).attr('stop-color', '#0A1628').attr('stop-opacity', 0.3);
    var g2 = defs.append('radialGradient').attr('id', 'gd3-atmo');
    g2.append('stop').attr('offset', 0.86).attr('stop-color', '#3DD6C6').attr('stop-opacity', 0.16);
    g2.append('stop').attr('offset', 1).attr('stop-color', '#3DD6C6').attr('stop-opacity', 0);
    var fl = defs.append('filter').attr('id', 'gd3-glow').attr('x', '-50%').attr('y', '-50%').attr('width', '200%').attr('height', '200%');
    fl.append('feGaussianBlur').attr('stdDeviation', 3).attr('result', 'b');
    var fm = fl.append('feMerge'); fm.append('feMergeNode').attr('in', 'b'); fm.append('feMergeNode').attr('in', 'SourceGraphic');

    svg.append('circle').attr('class', 'g-atmo').attr('cx', C).attr('cy', C).attr('r', R + 34).attr('fill', 'url(#gd3-atmo)');
    var sphere = svg.append('path').datum({ type: 'Sphere' }).attr('class', 'g-sphere hit').attr('fill', 'url(#gd3-sphere)');
    var grat = svg.append('path').datum(d3.geoGraticule10()).attr('class', 'g-grat');
    var land = svg.append('g').attr('class', 'g-land').selectAll('path').data(features).join('path')
      .attr('class', function (d) { return 'g-country hit' + (DATA[d.id] ? ' has' : ''); });
    var rim = svg.append('path').datum({ type: 'Sphere' }).attr('class', 'g-rim');
    var links = LINKS.filter(function (l) { return DATA[l[0]] && DATA[l[0]].at && DATA[l[1]] && DATA[l[1]].at; });
    var arcs = svg.append('g').attr('class', 'g-arcs').selectAll('path').data(links).join('path')
      .attr('class', 'g-arc arc').attr('filter', 'url(#gd3-glow)').style('animation-delay', function (d, i) { return (i * 0.6) + 's'; });
    var hubIds = Object.keys(DATA).filter(function (k) { return DATA[k].at && byId[k]; });
    var hubs = svg.append('g').attr('class', 'g-hubs').selectAll('g').data(hubIds).join('g')
      .attr('class', function (k) { return 'g-hub hit' + (DATA[k].hq ? ' hq' : ''); });
    hubs.append('circle').attr('class', 'g-halo pulse').attr('r', function (k) { return halo(DATA[k].r); })
      .style('animation-delay', function (k, i) { return ((i % 6) * 0.5) + 's'; });
    hubs.append('circle').attr('class', 'g-core').attr('r', function (k) { return DATA[k].hq ? 4.5 : 3; }).attr('filter', 'url(#gd3-glow)');

    function arcPath(l) {
      var a = DATA[l[0]].at, b = DATA[l[1]].at, ip = d3.geoInterpolate(a, b), lift = 0.06 + d3.geoDistance(a, b) * 0.1, s = '';
      for (var i = 0; i <= 36; i++) {
        var t = i / 36, p = proj(ip(t)), h = 1 + lift * Math.sin(Math.PI * t);
        s += (i ? 'L' : 'M') + (C + (p[0] - C) * h).toFixed(1) + ' ' + (C + (p[1] - C) * h).toFixed(1);
      }
      return s;
    }
    function render() {
      var center = [-rot[0], -rot[1]], lim = Math.PI / 2 - 0.03;
      sphere.attr('d', path); grat.attr('d', path); land.attr('d', path); rim.attr('d', path);
      hubs.each(function (k) {
        var at = DATA[k].at, vis = d3.geoDistance(at, center) < lim;
        this.style.display = vis ? '' : 'none';
        if (vis) { var p = proj(at); this.setAttribute('transform', 'translate(' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ')'); }
      });
      arcs.each(function (l) {
        var vis = d3.geoDistance(DATA[l[0]].at, center) < lim && d3.geoDistance(DATA[l[1]].at, center) < lim;
        this.style.display = vis ? '' : 'none';
        if (vis) this.setAttribute('d', arcPath(l));
      });
    }
    render();

    // swap the static globe for the live one
    wrap.innerHTML = '';
    wrap.appendChild(svg.node());
    wrap.classList.add('live');
    hero.classList.add('globe-ready');
    var svgNode = svg.node();

    /* ---------- Tooltip ---------- */
    var tip = document.createElement('div');
    tip.className = 'gtip'; tip.setAttribute('aria-hidden', 'true');
    document.body.appendChild(tip);
    function showTip(ev, id) {
      var c = DATA[id];
      tip.innerHTML = '<b>' + esc(names[id]) + '</b><span>' + (c ? plural(c.r, 'researcher', 'researchers') : 'No researchers yet') + '</span>';
      tip.classList.add('on'); moveTip(ev);
    }
    function moveTip(ev) { tip.style.left = ev.clientX + 'px'; tip.style.top = ev.clientY + 'px'; }
    function hideTip() { tip.classList.remove('on'); }

    /* ---------- Motion state ---------- */
    var hover = false, dragging = false, spinning = false, selected = null, onScreen = true, last = null;
    d3.timer(function (elapsed) {
      var dt = last == null ? 0 : Math.min(elapsed - last, 64); last = elapsed;
      if (reduce || hover || dragging || spinning || selected || !onScreen || document.hidden) return;
      rot = [rot[0] + dt * 0.004, rot[1], 0];
      proj.rotate(rot); render();
    });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { onScreen = e[0].isIntersecting; }).observe(wrap);

    function rotateTo(at, offset) {
      var from = rot.slice(), tl = -at[0] - offset, dl = ((tl - from[0]) % 360 + 540) % 360 - 180;
      var to = [from[0] + dl, clamp(-at[1], -55, 55), 0];
      svg.interrupt('spin');
      if (reduce) { rot = to; proj.rotate(rot); render(); return; }
      spinning = true;
      svg.transition('spin').duration(950).ease(d3.easeCubicInOut)
        .tween('rotate', function () { var i = d3.interpolate(from, to); return function (t) { rot = i(t); proj.rotate(rot); render(); }; })
        .on('end interrupt', function () { spinning = false; });
    }

    /* ---------- Drag to spin ---------- */
    svg.call(d3.drag()
      .clickDistance(4)
      .on('start', function () { dragging = true; svg.interrupt('spin'); spinning = false; hideTip(); wrap.classList.add('grabbing'); })
      .on('drag', function (ev) {
        var scale = svgNode.getBoundingClientRect().width / SIZE || 1, k = 180 / Math.PI / (R * scale);
        var touch = ev.sourceEvent && ev.sourceEvent.type && ev.sourceEvent.type.indexOf('touch') === 0;
        rot = [rot[0] + ev.dx * k, touch ? rot[1] : clamp(rot[1] - ev.dy * k, -60, 60), 0];
        proj.rotate(rot); render();
      })
      .on('end', function () { dragging = false; wrap.classList.remove('grabbing'); }));

    /* ---------- Hover & click ---------- */
    svg.on('mouseover', function () { hover = true; })
      .on('mouseout', function (ev) { if (!ev.relatedTarget || !svgNode.contains(ev.relatedTarget)) { hover = false; hideTip(); } });
    land.on('mouseenter', function (ev, d) { if (spinning || dragging) return; this.classList.add('hover'); showTip(ev, d.id); })
      .on('mousemove', moveTip)
      .on('mouseleave', function () { this.classList.remove('hover'); hideTip(); })
      .on('click', function (ev, d) { select(d.id); });
    hubs.on('mouseenter', function (ev, k) { if (spinning || dragging) return; showTip(ev, k); land.filter(function (d) { return d.id === k; }).classed('hover', true); })
      .on('mousemove', moveTip)
      .on('mouseleave', function () { hideTip(); land.classed('hover', false); })
      .on('click', function (ev, k) { select(k); });
    sphere.on('click', function () { if (selected) close(); });

    /* ---------- Country picker (keyboard + touch friendly path) ---------- */
    if (picker) {
      var opts = Object.keys(DATA).filter(function (k) { return byId[k]; })
        .sort(function (a, b) { return names[a].localeCompare(names[b]); });
      picker.insertAdjacentHTML('beforeend', opts.map(function (k) {
        return '<option value="' + k + '">' + esc(names[k]) + ' (' + fmt(DATA[k].r) + ')</option>';
      }).join(''));
      picker.addEventListener('change', function () { if (picker.value) select(picker.value, true); else close(); });
    }

    /* ---------- Region panel ---------- */
    function overlayLayout() { return window.innerWidth > 1180; }
    function personRow(p, i, id) {
      return '<li><a href="profile.html?r=' + id + '-' + i + '" aria-label="' + esc(p[0]) + ' — view profile"><span class="avatar av-grad">' + esc(initials(p[0])) + '</span><div class="who">' +
        '<span class="lbl-m c-white">' + esc(p[0]) + '</span>' +
        '<span class="b-xs">' + esc(p[1]) + ' · ' + esc(p[2]) + '</span>' +
        '<span class="meta"><span class="tag tag-ondark">' + esc(p[3]) + '</span><span class="b-xs">' + plural(p[4], 'publication', 'publications') + '</span></span>' +
        '</div></a></li>';
    }
    function panelHtml(id) {
      var c = DATA[id], n = esc(names[id]);
      var head = '<div class="rp-head"><div class="stack g-4"><span class="overline">' + (c ? esc(c.region) + (c.hq ? ' · Headquarters' : '') : 'Not yet on the network') + '</span>' +
        '<h2 class="rp-title" id="rp-title" tabindex="-1">' + n + '</h2></div>' +
        '<button class="icon-btn glass rp-close" type="button" aria-label="Close researchers panel">' + ic('x', 'i-18') + '</button></div>';
      if (!c) {
        return head + '<div class="rp-empty"><span class="ibox ib-40" style="background:rgba(61,214,198,.14);color:var(--teal)">' + ic('user-plus') + '</span>' +
          '<p class="b-s">No researchers from ' + n + ' have joined Research Floor yet.</p>' +
          '<a class="btn btn-sm btn-primary" href="auth.html">Be the first: join Research Floor ' + ic('arrow-right') + '</a></div>';
      }
      var stats = '<div class="rp-stats"><div><b>' + fmt(c.r) + '</b><span>Researchers</span></div><div><b>' + fmt(c.p) + '</b><span>Publications</span></div><div><b>' + fmt(c.i) + '</b><span>Institutes</span></div></div>';
      var body = c.people
        ? '<span class="rp-sub">Featured researchers' + (c.city ? ' · ' + esc(c.city) + ' hub' : '') + '</span><ul class="rp-list">' + c.people.map(function (p, i) { return personRow(p, i, id); }).join('') + '</ul>'
        : '<div class="rp-empty sm">' + ic('users', 'i-18') + '<p class="b-xs">' + plural(c.r, 'researcher is', 'researchers are') + ' registered here. Profiles appear once they are made public.</p></div>';
      var foot = '<div class="rp-foot"><a class="btn btn-sm btn-primary" href="publications.html">' + (c.people ? 'View all ' + fmt(c.r) + ' researchers' : 'Browse publications') + ' ' + ic('arrow-right') + '</a>' +
        '<a class="rp-join" href="auth.html">' + ic('user-plus', 'i-16') + 'Join from ' + n + '</a></div><span class="rp-note">Sample data · concept</span>';
      return head + stats + body + foot;
    }
    function select(id, fromPicker) {
      if (!byId[id]) return;
      selected = id; hideTip();
      land.classed('sel', function (d) { return d.id === id; }).classed('hover', false);
      hubs.classed('sel', function (k) { return k === id; });
      if (picker) picker.value = DATA[id] ? id : '';
      if (panel) {
        panel.innerHTML = panelHtml(id);
        panel.hidden = false;
        panel.querySelector('.rp-close').addEventListener('click', function () { close(true); });
        // fade the bottom edge of the list only while there is more to scroll
        var list = panel.querySelector('.rp-list');
        if (list) {
          var edge = function () { list.classList.toggle('end', list.scrollTop + list.clientHeight >= list.scrollHeight - 4); };
          list.classList.toggle('scrolls', list.scrollHeight > list.clientHeight + 4);
          list.addEventListener('scroll', edge, { passive: true }); edge();
        }
        if (fromPicker) panel.querySelector('.rp-title').focus({ preventScroll: true });
      }
      hero.classList.add('globe-open');
      var overlay = overlayLayout();
      rotateTo(focusPoint(id), overlay ? 34 : 0);
      // stacked layouts put the panel beside or below the globe: bring it into view
      if (panel && !overlay && window.innerWidth <= 860) panel.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    }
    function close(returnFocus) {
      selected = null; last = null;
      land.classed('sel', false); hubs.classed('sel', false);
      if (panel) { panel.hidden = true; panel.innerHTML = ''; }
      if (picker) { picker.value = ''; if (returnFocus) picker.focus({ preventScroll: true }); }
      hero.classList.remove('globe-open');
    }
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && selected) close(true); });

    // Deep link: home-globe.html?country=050 opens that country's panel on load
    var deep = new URLSearchParams(location.search).get('country');
    if (deep && byId[deep]) select(deep);

    // QA hook: RFGlobe.select('050') from a test harness
    window.RFGlobe = { select: function (id) { select(id); }, close: close, selected: function () { return selected; },
      rotation: function () { return rot.slice(); }, rotate: function (l, p) { rot = [l, p, 0]; proj.rotate(rot); render(); } };
  }
})();
