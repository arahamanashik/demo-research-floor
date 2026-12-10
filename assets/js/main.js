/* Research Floor — design concept prototype: shared partials + interactions */
(function () {
  'use strict';

  var ic = function (name, cls) { return '<svg class="i ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; };
  window.RFicon = ic;

  var SUBJECTS = [
    ['Economics', 'trending-up', 248], ['Business Studies', 'briefcase', 196], ['ICT', 'cpu', 312], ['Agriculture', 'sprout', 174],
    ['Textile', 'shirt', 88], ['Marketing Studies', 'megaphone', 142], ['Statistics', 'chart-column', 121], ['Mathematics', 'sigma', 109],
    ['Physics', 'atom', 97], ['Chemistry', 'flask-conical', 103], ['FMCG', 'shopping-basket', 64], ['Tourism', 'plane', 131],
    ['Medical Science', 'stethoscope', 287], ['Social Awareness', 'heart-handshake', 92], ['Banking and Finance', 'landmark', 205], ['Psychology', 'brain', 138]
  ];
  window.RF_SUBJECTS = SUBJECTS;
  // one subject template, re-labelled by ?subject= (see subject-economics.html)
  function subjectUrl(name) { return 'subject-economics.html' + (name === 'Economics' ? '' : '?subject=' + encodeURIComponent(name)); }
  window.RFsubjectUrl = subjectUrl;

  var logo = function (dark, extra) {
    return '<a class="logo ' + (dark ? 'logo-dark ' : '') + (extra || '') + '" href="index.html" aria-label="Research Floor home">' +
      '<span class="logo-mark"><span>RF</span></span>' +
      '<span class="logo-word"><b>Research Floor</b><small>Research for bringing innovation</small></span></a>';
  };
  window.RFlogo = logo;

  function nav(theme, active) {
    var dark = theme === 'dark';
    var a = function (label, href) { return '<a href="' + href + '"' + (active === label ? ' class="active" aria-current="page"' : '') + '>' + label + '</a>'; };
    var mega = SUBJECTS.map(function (s) { return '<a href="' + subjectUrl(s[0]) + '">' + s[0] + '</a>'; }).join('');
    return '<header class="nav nav-' + theme + '"><div class="container nav-inner">' + logo(dark) +
      '<nav class="nav-menu" aria-label="Main">' + a('Home', 'index.html') +
      '<div class="has-mega"><a href="publications.html"' + (active === 'Publications' ? ' class="active"' : '') + '>Publications ' + ic('chevron-down', 'i-16') + '</a>' +
      '<div class="mega"><div class="mega-head"><span class="overline">16 research subjects</span><a class="link" href="publications.html">All publications ' + ic('arrow-right', 'i-14') + '</a></div>' + mega + '</div></div>' +
      a('Global Research Council', 'council.html') + a('Donate', 'donate.html') + a('About Us', 'index.html#about') + '</nav>' +
      '<div class="nav-actions">' +
      '<a class="icon-btn' + (dark ? ' glass' : '') + '" href="publications.html#search" aria-label="Search publications">' + ic('search', 'i-18') + '</a>' +
      '<a class="btn btn-sm ' + (dark ? 'btn-glass' : 'btn-secondary') + ' hide-md" href="auth.html?tab=login">Log in</a>' +
      '<a class="btn btn-sm btn-primary hide-md" href="auth.html">Register</a>' +
      '<button class="icon-btn nav-burger' + (dark ? ' glass' : '') + '" data-menu-open aria-label="Open menu">' + ic('menu') + '</button>' +
      '</div></div></header>';
  }

  function mobileMenu() {
    var tags = SUBJECTS.map(function (s) { return '<a class="tag tag-ondark" href="' + subjectUrl(s[0]) + '">' + s[0] + '</a>'; }).join('');
    var item = function (label, href, active, open) {
      return '<a class="mmenu-item' + (active ? ' active' : '') + '" href="' + href + '">' + label + ic(open ? 'chevron-down' : 'chevron-right', '') + '</a>';
    };
    return '<div class="mmenu" role="dialog" aria-label="Menu"><div class="mmenu-top">' + logo(true, 'logo-sm') +
      '<button class="icon-btn glass" data-menu-close aria-label="Close menu">' + ic('x') + '</button></div>' +
      '<div class="mmenu-body"><form class="searchbar glass" action="publications.html" role="search" style="padding:12px 16px">' + ic('search', 'i-18 c-dm') +
      '<input type="search" name="q" placeholder="Search papers, authors or DOI" aria-label="Search"></form><div style="height:12px"></div>' +
      item('Home', 'index.html', true) + item('Publications', 'publications.html', false, true) +
      '<div class="tags" style="padding:12px 0 16px">' + tags + '</div>' +
      item('Global Research Council', 'council.html') + item('Donate', 'donate.html') + item('About Us', 'index.html#about') +
      item('News &amp; Events', 'news.html') + item('Tourism', 'tourism.html') + item('Help &amp; User Guide', 'help.html') +
      '</div><div class="mmenu-foot"><a class="btn btn-lg btn-primary btn-block" href="auth.html">Register ' + ic('arrow-right') + '</a>' +
      '<a class="btn btn-lg btn-glass btn-block" href="auth.html?tab=login">Log in</a></div></div>';
  }

  function footer() {
    var cols = [
      ['Research Floor', [['Home', 'index.html'], ['About Us', 'index.html#about'], ['Global Research Council', 'council.html'], ['Publications', 'publications.html']]],
      ['Research Resources', [['User Guide', 'help.html#guide'], ['FAQ', 'help.html#faq'], ['Research Guidelines', 'help.html#guidelines'], ['Publication Policy', 'help.html#policy']]],
      ['Explore', [['Researchers Institute', 'directory.html'], ['Associate Organizations', 'directory.html?type=orgs'], ['News', 'news.html'], ['Awards', 'news.html?tab=awards'], ['Events', 'news.html?tab=events'], ['Tourism', 'tourism.html']]],
      ['Support', [['Donate', 'donate.html'], ['Contact Us', 'help.html#contact'], ['Editors', 'council.html#editors'], ['Login', 'auth.html?tab=login'], ['Register', 'auth.html']]]
    ];
    var ul = function (links) { return '<ul>' + links.map(function (l) { return '<li><a href="' + l[1] + '">' + l[0] + '</a></li>'; }).join('') + '</ul>'; };
    var col = function (c) { return '<div><h5 class="h5">' + c[0] + '</h5>' + ul(c[1]) + '</div>'; };
    return '<footer class="footer"><div class="container"><div class="footer-top">' +
      '<div class="footer-brand">' + logo(true) +
      '<p class="b-s">A borderless platform for researchers, academicians, professionals and innovators to publish research, share knowledge and create a better future.</p>' +
      '<a class="row g-8 lbl-m c-white" href="mailto:info@researchfloor.com">' + ic('mail', 'i-16 c-teal') + 'info@researchfloor.com</a>' +
      '<div class="social"><a href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Facebook">' + ic('facebook', 'i-16') + '</a><a href="https://x.com/" target="_blank" rel="noopener" aria-label="X">' + ic('twitter', 'i-16') + '</a><a href="https://www.linkedin.com/" target="_blank" rel="noopener" aria-label="LinkedIn">' + ic('linkedin', 'i-16') + '</a></div></div>' +
      '<div class="footer-cols">' +
      cols.map(col).join('') +
      '</div><div class="footer-acc">' + cols.map(function (c) { return '<details><summary>' + c[0] + ic('chevron-down', 'i-18 c-dm') + '</summary>' + ul(c[1]) + '</details>'; }).join('') + '</div>' +
      '</div><div class="footer-bottom"><span class="b-xs">Copyright © 2015–2026 Research Floor. All Rights Reserved.</span>' +
      '<span style="font:italic 400 18px/24px var(--serif);color:var(--teal)">Research for bringing innovation.</span></div></div></footer>';
  }

  /* ---------- Generative globe (same maths as the Figma hero art) ---------- */
  function globe(el) {
    var small = el.getAttribute('data-globe') === 'small';
    var C = 320, R = 300, s = '', k;
    var ns = 'g' + Math.random().toString(36).slice(2, 7);
    s += '<defs><radialGradient id="' + ns + 'sph" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#1C8EC9" stop-opacity=".32"/>' +
      '<stop offset=".7" stop-color="#0F2238" stop-opacity=".55"/><stop offset="1" stop-color="#0A1628" stop-opacity=".2"/></radialGradient>' +
      '<filter id="' + ns + 'glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
    s += '<circle cx="' + C + '" cy="' + C + '" r="' + R + '" fill="url(#' + ns + 'sph)" stroke="#3DD6C6" stroke-opacity=".35" stroke-width="1.25"/>';
    [22, 48, 72].forEach(function (l) { s += '<ellipse cx="' + C + '" cy="' + C + '" rx="' + (R * Math.sin(l * Math.PI / 180)).toFixed(1) + '" ry="' + R + '" fill="none" stroke="#fff" stroke-opacity=".09"/>'; });
    s += '<line x1="' + C + '" y1="' + (C - R) + '" x2="' + C + '" y2="' + (C + R) + '" stroke="#fff" stroke-opacity=".09"/>';
    [-60, -30, 0, 30, 60].forEach(function (p) { var rx = R * Math.cos(p * Math.PI / 180); s += '<ellipse cx="' + C + '" cy="' + (C - R * Math.sin(p * Math.PI / 180)).toFixed(1) + '" rx="' + rx.toFixed(1) + '" ry="' + (rx * 0.2).toFixed(1) + '" fill="none" stroke="#fff" stroke-opacity=".1"/>'; });
    var N = small ? 60 : 90, pts = [], tiltX = 0.38, rotY = 0.6;
    for (k = 0; k < N; k++) {
      var y = 1 - (k / (N - 1)) * 2, rr = Math.sqrt(1 - y * y), th = k * 2.39996323;
      var x = Math.cos(th) * rr, z = Math.sin(th) * rr;
      var x2 = x * Math.cos(rotY) + z * Math.sin(rotY), z2 = -x * Math.sin(rotY) + z * Math.cos(rotY);
      var y3 = y * Math.cos(tiltX) - z2 * Math.sin(tiltX), z3 = y * Math.sin(tiltX) + z2 * Math.cos(tiltX);
      if (z3 > 0.05) pts.push({ x: C + R * x2, y: C - R * y3, z: z3 });
    }
    var lines = '';
    pts.forEach(function (p, i) {
      pts.map(function (q, j) { return { j: j, d: Math.hypot(q.x - p.x, q.y - p.y) }; })
        .filter(function (o) { return o.j > i && o.d < (small ? 125 : 105); })
        .sort(function (a, b) { return a.d - b.d; }).slice(0, 2)
        .forEach(function (o) { lines += 'M' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + 'L' + pts[o.j].x.toFixed(1) + ' ' + pts[o.j].y.toFixed(1); });
    });
    s += '<path d="' + lines + '" stroke="#3DD6C6" stroke-opacity=".28" fill="none"/>';
    pts.forEach(function (p, i) { var r = (2 + p.z * 3.5) / 2; s += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + r.toFixed(2) + '" fill="' + (i % 3 === 0 ? '#3DD6C6' : '#A9D8F5') + '" fill-opacity="' + (0.35 + p.z * 0.6).toFixed(2) + '"/>'; });
    if (!small) {
      var front = pts.filter(function (p) { return p.z > 0.45; });
      var L = front.length;
      [[0, Math.floor(L * .55)], [Math.floor(L * .2), L - 1], [Math.floor(L * .35), Math.floor(L * .85)], [3, Math.floor(L * .7)]].forEach(function (pr, n) {
        var a = front[pr[0]], b = front[pr[1]]; if (!a || !b) return;
        var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = mx - C, dy = my - C, len = Math.hypot(dx, dy) || 1;
        var lift = 120 + Math.hypot(b.x - a.x, b.y - a.y) * .25, qx = mx + dx / len * lift, qy = my + dy / len * lift;
        s += '<path d="M' + a.x.toFixed(1) + ' ' + a.y.toFixed(1) + 'Q' + qx.toFixed(1) + ' ' + qy.toFixed(1) + ' ' + b.x.toFixed(1) + ' ' + b.y.toFixed(1) + '" fill="none" stroke="#3DD6C6" stroke-opacity=".85" stroke-width="1.5" filter="url(#' + ns + 'glow)" class="arc" style="animation-delay:' + (n * .6) + 's"/>';
        [a, b].forEach(function (p) {
          s += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="13" fill="#3DD6C6" fill-opacity=".16" class="pulse" style="animation-delay:' + (n * .5) + 's"/>' +
            '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4" fill="#fff" filter="url(#' + ns + 'glow)"/>';
        });
      });
    }
    el.innerHTML = '<svg viewBox="0 0 640 640" role="img" aria-label="Globe with a network of connected researchers">' + s + '</svg>';
  }

  var css = document.createElement('style');
  css.textContent = '.pulse{transform-box:fill-box;transform-origin:center;animation:rfPulse 3.2s ease-in-out infinite}' +
    '@keyframes rfPulse{0%,100%{transform:scale(.7);opacity:.5}50%{transform:scale(1.25);opacity:1}}' +
    '.arc{stroke-dasharray:6 5;animation:rfDash 12s linear infinite}@keyframes rfDash{to{stroke-dashoffset:-220}}' +
    '@media (prefers-reduced-motion: reduce){.pulse,.arc{animation:none}}';
  document.head.appendChild(css);

  /* ---------- Admin panel partials ---------- */
  var ADMIN_NAV = [
    ['Overview', [['dashboard', 'Dashboard', 'layout-dashboard', 'admin.html'], ['reports', 'Reports & Analytics', 'chart-line', 'admin.html#analytics']]],
    ['Publishing', [['publications', 'Publications', 'book-open', 'admin-publications.html', 12], ['workflow', 'Review Workflow', 'workflow', 'admin-workflow.html'], ['subjects', 'Subjects', 'layout-grid', 'admin-subjects.html']]],
    ['People & access', [['users', 'Users', 'users', 'admin-users.html', 23], ['council', 'Positions & Council', 'network', 'admin-council.html'], ['roles', 'Roles & Permissions', 'key-round', 'admin-roles.html']]],
    ['Website content', [['cms', 'Website CMS', 'layout-template', 'admin-cms.html'], ['news', 'News', 'newspaper', 'admin-content.html?type=news'], ['awards', 'Awards', 'award', 'admin-content.html?type=awards'],
      ['programs', 'Research Programs', 'lightbulb', 'admin-content.html?type=programs'], ['events', 'Events', 'calendar', 'admin-content.html?type=events'], ['tourism', 'Tourism', 'map', 'admin-tourism.html']]],
    ['Network', [['institutes', 'Research Institutes', 'graduation-cap', 'admin-directory.html', 5], ['orgs', 'Associate Organizations', 'handshake', 'admin-directory.html?type=orgs', 2]]],
    ['Finance', [['donations', 'Donations', 'hand-heart', 'admin-finance.html'], ['fees', 'Payments & Fees', 'credit-card', 'admin-finance.html?tab=fees']]],
    ['System', [['audit', 'Audit Logs', 'scroll-text', 'admin-audit.html'], ['settings', 'Settings', 'settings', 'admin-settings.html']]]
  ];
  window.RF_ADMIN_NAV = ADMIN_NAV;

  // data-active="news" or "?type:news" (read from the query string, with a default)
  function resolveActive(act) {
    if (act && act.charAt(0) === '?') { var p = act.slice(1).split(':'); return new URLSearchParams(location.search).get(p[0]) || p[1]; }
    return act;
  }

  function adminSidebar(active) {
    var html = '<aside class="sidebar sidebar-dark admin on-dark" aria-label="Admin navigation">' + logo(true, 'logo-sm') +
      '<div class="workspace"><div class="stack"><span class="b-xs">Admin Panel</span><span class="lbl-m c-white">Research Floor HQ</span></div>' + ic('chevron-down', 'i-16') + '</div>';
    ADMIN_NAV.forEach(function (g) {
      html += '<div class="side-label">' + g[0] + '</div>';
      g[1].forEach(function (it) {
        var on = it[0] === active;
        html += '<a class="side-item' + (on ? ' active' : '') + '" href="' + it[3] + '"' + (on ? ' aria-current="page"' : '') + '>' + ic(it[2]) + it[1] +
          (it[4] ? '<span class="count">' + it[4] + '</span>' : '') + '</a>';
      });
    });
    html += '<div class="me"><span class="avatar" style="background:var(--grad-mark);color:#fff">TH</span><div class="stack grow"><span class="lbl-m c-white">Tanvir Hasan</span>' +
      '<span class="role-pill">' + ic('shield-check', 'i-12') + 'Super Admin</span></div><a href="index.html" aria-label="Log out">' + ic('log-out', 'i-18') + '</a></div></aside>' +
      '<div class="side-scrim" data-side-close></div>';
    return html;
  }

  function adminTopbar(placeholder) {
    return '<header class="topbar">' +
      '<button class="icon-btn outline side-toggle" data-side-open aria-label="Open admin menu">' + ic('menu', 'i-18') + '</button>' +
      '<label class="admin-search">' + ic('search', 'i-18') + '<input placeholder="' + (placeholder || 'Search users, papers, pages, events…') + '" aria-label="Search the admin panel"><span class="kbd">Ctrl K</span></label>' +
      '<div class="row g-10"><a class="btn btn-sm btn-secondary hide-sm" href="index.html" target="_blank" rel="noopener">View website ' + ic('external-link') + '</a>' +
      '<button class="icon-btn outline" aria-label="Notifications">' + ic('bell') + '<span class="dot"></span></button></div></header>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-include="admin-sidebar"]').forEach(function (el) { el.outerHTML = adminSidebar(resolveActive(el.getAttribute('data-active'))); });
    document.querySelectorAll('[data-include="admin-topbar"]').forEach(function (el) { el.outerHTML = adminTopbar(el.getAttribute('data-placeholder')); });
    document.querySelectorAll('[data-include="nav"]').forEach(function (el) { el.outerHTML = nav(el.getAttribute('data-theme') || 'light', el.getAttribute('data-active') || ''); });
    document.querySelectorAll('[data-include="footer"]').forEach(function (el) { el.outerHTML = footer(); });
    if (document.querySelector('.nav')) document.body.insertAdjacentHTML('beforeend', mobileMenu());
    document.querySelectorAll('[data-globe]').forEach(globe);
    document.querySelectorAll('[data-logo]').forEach(function (el) { el.outerHTML = logo(el.getAttribute('data-logo') === 'dark', el.getAttribute('data-class') || ''); });

    // icon shorthand: <i data-i="search" class="i-18"></i>
    document.querySelectorAll('i[data-i]').forEach(function (el) { el.outerHTML = ic(el.getAttribute('data-i'), el.className); });

    // subject grids
    document.querySelectorAll('[data-subjects]').forEach(function (el) {
      var limit = parseInt(el.getAttribute('data-subjects'), 10) || 16;
      var featured = (el.getAttribute('data-featured') || 'Economics,Medical Science').split(',');
      el.innerHTML = SUBJECTS.slice(0, limit).map(function (s) {
        var f = featured.indexOf(s[0]) > -1;
        return '<a class="subject-card' + (f ? ' featured' : '') + '" href="' + subjectUrl(s[0]) + '"><div class="top"><span class="ibox ib-azure">' + ic(s[1], 'i-22') + '</span>' +
          ic('arrow-up-right', 'i-18 arrow') + '</div><div class="stack g-4"><span class="h4">' + s[0] + '</span><span class="b-xs c-muted meta">' + s[2] + ' publications</span></div></a>';
      }).join('');
    });

    // mobile menu
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-menu-open]')) document.body.classList.add('mmenu-open');
      if (e.target.closest('[data-menu-close]')) document.body.classList.remove('mmenu-open');
      var seg = e.target.closest('[data-seg] > *');
      if (seg) { Array.prototype.forEach.call(seg.parentNode.children, function (c) { c.classList.toggle('on', c === seg); }); }
      var open = e.target.closest('[data-modal-open]');
      if (open) { e.preventDefault(); var m = document.getElementById(open.getAttribute('data-modal-open')); if (m) m.classList.add('open'); }
      if (e.target.closest('[data-modal-close]') || e.target.classList.contains('modal')) { var mm = e.target.closest('.modal'); if (mm) mm.classList.remove('open'); }
      var app = document.querySelector('.app');
      if (app && e.target.closest('[data-side-open]')) app.classList.add('side-open');
      if (app && e.target.closest('[data-side-close]')) app.classList.remove('side-open');
      var tab = e.target.closest('[data-tab-to]');
      if (tab) { e.preventDefault(); showPane(tab.getAttribute('data-tab-to')); }
    });

    // tab panes: <button data-tab-to="fees"> shows <section data-pane="fees">; ?tab=fees opens it on load
    function showPane(name) {
      var panes = document.querySelectorAll('[data-pane]');
      if (!Array.prototype.some.call(panes, function (p) { return p.getAttribute('data-pane') === name; })) return;
      panes.forEach(function (p) { p.hidden = p.getAttribute('data-pane') !== name; });
      document.querySelectorAll('[data-tab-to]').forEach(function (t) { t.classList.toggle('on', t.getAttribute('data-tab-to') === name); });
    }
    var startTab = new URLSearchParams(location.search).get('tab');
    if (startTab) showPane(startTab);
    if (location.hash === '#menu') document.body.classList.add('mmenu-open');
    if (location.hash === '#modal') { var md = document.querySelector('.modal'); if (md) md.classList.add('open'); }

    /* ---------- Demo helpers: every link and action does something ---------- */
    // RFtoast('Saved') — small confirmation pill at the bottom of the screen
    var toastEl;
    function toast(msg) {
      if (!toastEl) {
        toastEl = document.createElement('div'); toastEl.className = 'rf-toast';
        toastEl.setAttribute('role', 'status'); toastEl.setAttribute('aria-live', 'polite');
        document.body.appendChild(toastEl);
      }
      toastEl.innerHTML = ic('circle-check', 'i-18') + '<span></span>';
      toastEl.querySelector('span').textContent = msg;
      toastEl.classList.add('on');
      clearTimeout(toast.t); toast.t = setTimeout(function () { toastEl.classList.remove('on'); }, 2800);
    }
    window.RFtoast = toast;

    function exportCsv(target, name) {
      if (!target) return;
      var rows = target.tagName === 'TABLE'
        ? Array.prototype.map.call(target.querySelectorAll('tr'), function (tr) { return Array.prototype.map.call(tr.querySelectorAll('th, td'), function (c) { return c.innerText; }); })
        : Array.prototype.map.call(target.children, function (r) { return r.innerText.split('\n'); });
      var csv = rows.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/\s+/g, ' ').trim().replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n');
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      toast('Exported ' + rows.length + ' rows to ' + name);
    }

    // numbered pagers: <nav class="pager"> with 1 2 3 … and prev/next arrows
    function pagerClick(a) {
      var nav = a.closest('.pager');
      var nums = Array.prototype.filter.call(nav.querySelectorAll('a, button'), function (x) { return /^\d[\d,]*$/.test(x.textContent.trim()); });
      var cur = nums.filter(function (x) { return x.classList.contains('on'); })[0] || nums[0];
      var i = nums.indexOf(cur), lbl = (a.getAttribute('aria-label') || '').toLowerCase(), txt = a.textContent.trim(), next = null;
      if (nums.indexOf(a) > -1) next = a;
      else if (/prev/.test(lbl) || txt === '‹' || txt === '←') next = nums[Math.max(0, i - 1)];
      else if (/next/.test(lbl) || txt === '›' || txt === '→') next = nums[Math.min(nums.length - 1, i + 1)];
      if (!next) return;
      nums.forEach(function (x) { x.classList.toggle('on', x === next); if (x === next) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
      var host = nav.closest('.panel, .card, section, main');
      if (host && host.getBoundingClientRect().top < 0) host.scrollIntoView({ behavior: 'smooth', block: 'start' });
      toast('Showing page ' + next.textContent.trim());
    }

    document.addEventListener('click', function (e) {
      var el;
      if ((el = e.target.closest('.pager a, .pager button'))) { e.preventDefault(); pagerClick(el); return; }
      if ((el = e.target.closest('[data-copy-link]'))) {
        e.preventDefault();
        var url = el.getAttribute('data-copy-link') || location.href;
        (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { toast('Link copied to clipboard'); }, function () { toast('Share link: ' + url); });
        return;
      }
      if ((el = e.target.closest('[data-save]'))) {
        e.preventDefault();
        var on = el.classList.toggle('saved'), lab = el.querySelector('[data-label]');
        if (lab) lab.textContent = on ? 'Saved' : 'Save';
        toast(on ? 'Saved to your library' : 'Removed from your library');
        return;
      }
      if ((el = e.target.closest('[data-expand]'))) {
        e.preventDefault();
        var tg = document.querySelector(el.getAttribute('data-expand'));
        if (tg) {
          tg.hidden = !tg.hidden; el.setAttribute('aria-expanded', String(!tg.hidden));
          var lb = el.querySelector('[data-label]'), alt = el.getAttribute('data-alt');
          if (lb && alt) { el.setAttribute('data-alt', lb.textContent); lb.textContent = alt; }
        }
        return;
      }
      if ((el = e.target.closest('[data-reset]'))) {
        e.preventDefault();
        var scope = document.querySelector(el.getAttribute('data-reset')) || el.closest('form, aside');
        if (scope) scope.querySelectorAll('input[type=checkbox], input[type=radio]').forEach(function (c) { c.checked = false; });
        toast('Filters cleared');
        return;
      }
      if ((el = e.target.closest('[data-export-csv]'))) { e.preventDefault(); exportCsv(document.querySelector(el.getAttribute('data-export-csv')), el.getAttribute('data-filename') || 'export.csv'); return; }
      if ((el = e.target.closest('[data-toast]'))) {
        if (el.tagName === 'A' && (el.getAttribute('href') || '#').charAt(0) === '#') e.preventDefault();
        toast(el.getAttribute('data-toast'));
      }
    });

    // <form data-success="#thanks">: validate, hide the form, show the confirmation block
    document.addEventListener('submit', function (e) {
      var f = e.target.closest('form[data-success]');
      if (!f) return;
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      var ok = document.querySelector(f.getAttribute('data-success'));
      f.hidden = true;
      if (ok) {
        ok.hidden = false;
        ok.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        var head = ok.querySelector('h1, h2, h3');
        if (head) { head.setAttribute('tabindex', '-1'); head.focus({ preventScroll: true }); }
      }
    });

    // sidebar items that point at #sections highlight as you jump between them
    function markSide() {
      var items = document.querySelectorAll('.sidebar .side-item[href*="#"]');
      if (!items.length || !location.hash) return;
      var match = null;
      items.forEach(function (a) { var h = a.getAttribute('href'); if (h.slice(h.indexOf('#')) === location.hash) match = a; });
      if (!match) return;
      document.querySelectorAll('.sidebar .side-item').forEach(function (a) { a.classList.toggle('active', a === match); });
    }
    window.addEventListener('hashchange', markSide); markSide();

    // concept bar (hidden inside device previews)
    if (window.self === window.top && !document.body.hasAttribute('data-no-bar')) {
      document.body.insertAdjacentHTML('beforeend', '<div class="concept-bar"><span>Research Floor · design concept</span><a href="screens.html">All screens</a><a href="styleguide.html">Style guide</a></div>');
    }
  });
})();
