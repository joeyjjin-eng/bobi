/* 보비 자료실 상세 — 링크형 (폴더 탐색 + 탭 분류 + 보험사 링크 카드) */
(function () {
  // 루트 카테고리를 index.html과 동일한 4색 체계(med/in/surg/off)에 매핑
  var TONE = ['med', 'in', 'surg', 'off'];

  // 데이터는 _data.js 한 곳에서 온다
  var TREE = LIB.TREE;
  var GALLERY_VIEW = LIB.GALLERY_VIEW;
  var DIRECT_POST = LIB.DIRECT_POST;
  var LINKS_VIEW = LIB.LINKS_VIEW;
  function docsOf(id) { return LIB.DOCS[id] || []; }
  var LINKS_DATA = LIB.LINKS_DATA || {};

  var byId = {}, parent = {}, rootIdx = {};
  (function walk(nodes, p, root) {
    nodes.forEach(function (n, i) {
      var r = root === null ? i : root;
      byId[n.id] = n; parent[n.id] = p; rootIdx[n.id] = r;
      if (n.kids) walk(n.kids, n.id, r);
    });
  })(TREE, null, null);

  function tone(id) { return TONE[rootIdx[id] % TONE.length]; }

  var params = new URLSearchParams(location.search);
  var state = { active: byId[params.get('folder')] ? params.get('folder') : 'a', menu: -1, tab: 0, q: '' };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hasKids(n) { return !!(n.kids && n.kids.length); }

  // pages/claim·pages/coverage 에서 이미 쓰고 있는 실제 보험사 로고 — 있으면 이미지로, 없으면 이니셜 아바타로 대체
  var INSURER_LOGO = {
    '삼성생명': 'icn_blogo_ss_s.png', '삼성화재': 'icn_blogo_ss_s.png',
    '현대해상': 'icn_blogo_hd_s.png',
    'DB손해보험': 'icn_blogo_db_s.png',
    'KB손해보험': 'icn_blogo_kb_s.png',
    'NH농협생명': 'icn_blogo_nh_s.png', 'NH농협손해보험': 'icn_blogo_nh_s.png',
    '메리츠화재': 'icn_blogo_mz_s.png',
    '롯데손해보험': 'icn_blogo_lt_s.png',
    '하나손해보험': 'icn_blogo_hnsh_s.png',
    '흥국화재': 'icn_carinsu_hk_s.png',
    '한화생명': 'icn_blogo_hh_s.svg',
    'ABL생명': 'icn_logo_abl_s.png',
    '교보생명': 'icn_blogo_kyo_s.svg',
    '신한라이프': 'icn_blogo_sh_s.svg',
    '미래에셋생명': 'icn_blogo_mirae_s.svg',
    '동양생명': 'icn_logo_dy_s.svg',
    '새마을금고중앙회 공제': 'icn_blogo_mg_s.svg'
  };
  var LOGO_COLORS = ['#42BAFF', '#2ABBA7', '#9360F7', '#FF7A85', '#1C50A1', '#F6A609'];
  function initials(name) {
    var m = name.match(/^[A-Za-z]+/);
    return m ? m[0].slice(0, 2).toUpperCase() : name.charAt(0);
  }

  function go(id) {
    state.active = id; state.menu = -1; state.tab = 0; state.q = '';
    history.replaceState(null, '', '?folder=' + id);
    render();
  }

  function crumbsHTML(path) {
    return path.map(function (n, i) {
      var sibs = i === 0 ? TREE : byId[parent[n.id]].kids;
      var isLast = i === path.length - 1;
      var on = state.menu === i;
      var label = i === 0 ? '카테고리 이동' : byId[parent[n.id]].name + ' 안의 폴더';
      var cls = 'lib-crumb' + (isLast ? ' cur' : '') + (on ? ' open' : '');
      var menu = '';
      if (on) {
        menu = '<ul role="listbox" aria-label="' + esc(label) + '" class="lib-dd-menu">' +
          '<li class="lib-dd-label">' + esc(label) + '</li>' +
          sibs.map(function (s) {
            var cur = s.id === n.id;
            var optCls = 'lib-dd-opt tone-' + tone(s.id) + (i === 0 ? ' root' : '') + (cur ? ' cur' : '');
            return '<li role="option" aria-selected="' + cur + '"><button type="button" class="' + optCls + '" data-go="' + s.id + '">' +
              '<svg class="ic-svg ic" width="16" height="16"><use href="#i-folder"/></svg>' +
              '<span class="nm">' + esc(s.name) + '</span><span class="cnt">' + s.docs + '</span>' +
              (cur ? '<svg class="ic-svg chk" width="16" height="16" stroke-width="2.4"><use href="#i-check"/></svg>' : '') +
              '</button></li>';
          }).join('') + '</ul>';
      }
      return '<span class="sep" aria-hidden="true">›</span>' +
        '<span class="crumb-wrap">' +
        '<button type="button" class="' + cls + '" data-menu="' + i + '" aria-haspopup="listbox" aria-expanded="' + on + '"><span>' + esc(n.name) + '</span>' +
        '<svg class="ic-svg" width="14" height="14" stroke-width="2.2"><use href="#i-chevron-down"/></svg></button>' +
        menu + '</span>';
    }).join('');
  }

  function renderTabs(data) {
    document.getElementById('link-tabs').innerHTML = data.tabs.map(function (t, i) {
      return '<button type="button" class="link-tab' + (i === state.tab ? ' on' : '') + '" data-tab="' + i + '">' + esc(t.label) + '</button>';
    }).join('');
  }

  function renderGrid(data) {
    var items = data.tabs[state.tab].items;
    var q = state.q.trim().toLowerCase();
    if (q) items = items.filter(function (it) { return it.name.toLowerCase().indexOf(q) !== -1; });

    var grid = document.getElementById('link-grid');
    var empty = document.getElementById('link-empty');
    if (!items.length) {
      grid.hidden = true; empty.hidden = false;
      return;
    }
    grid.hidden = false; empty.hidden = true;
    grid.innerHTML = items.map(function (it, i) {
      var href = it.kind === 'tel' ? 'tel:' + it.value : it.value;
      var target = it.kind === 'tel' ? '' : ' target="_blank" rel="noopener"';
      var icon = it.kind === 'tel' ? 'i-phone' : 'i-arrow-right';
      var logoFile = INSURER_LOGO[it.name];
      var logo = logoFile
        ? '<span class="lk-logo lk-logo-img"><img src="../../assets/' + logoFile + '" alt="" loading="lazy"></span>'
        : '<span class="lk-logo" style="background:' + LOGO_COLORS[i % LOGO_COLORS.length] + '">' + esc(initials(it.name)) + '</span>';
      return '<a class="link-card" href="' + href + '"' + target + '>' +
        logo +
        '<span class="lk-info">' +
        '<span class="lk-name">' + esc(it.name) + '</span>' +
        '<span class="lk-sub"><svg class="ic-svg" width="13" height="13"><use href="#' + icon + '"/></svg>' + esc(it.sub) + '</span>' +
        '</span></a>';
    }).join('');
  }

  function render() {
    var cur = byId[state.active];
    if (DIRECT_POST[cur.id]) { location.replace('doc.html?folder=' + cur.id + '&doc=' + DIRECT_POST[cur.id]); return; }
    var t = tone(cur.id);
    var path = [];
    for (var p = cur.id; p; p = parent[p]) path.unshift(byId[p]);

    document.getElementById('crumbs').innerHTML = crumbsHTML(path);
    var chip = document.getElementById('cur-chip');
    chip.className = 'ht-ic tone-' + t;
    document.getElementById('cur-name').textContent = cur.name;
    document.title = cur.name + ' · 자료실 · BoBi';

    var folders = document.getElementById('folders');
    var linksSec = document.getElementById('links-sec');
    if (hasKids(cur)) {
      folders.hidden = false; linksSec.hidden = true;
      document.getElementById('cur-summary').textContent = '하위 폴더 ' + cur.kids.length + '개';
      document.getElementById('kid-count').textContent = cur.kids.length;
      document.getElementById('kid-grid').innerHTML = cur.kids.map(function (k) {
        return '<button type="button" class="lib-fold doc-folder" data-go="' + k.id + '">' +
          '<span class="df-doc df-doc--back" aria-hidden="true"><span class="df-line df-line--head" style="width:55%"></span><span class="df-line" style="width:85%"></span></span>' +
          '<span class="df-doc df-doc--front" aria-hidden="true"><span class="df-row"><span class="df-dot"></span><span class="df-line df-line--head" style="flex:1"></span></span><span class="df-line" style="width:90%"></span><span class="df-line" style="width:70%"></span></span>' +
          '<span class="df-tab" aria-hidden="true"></span>' +
          '<span class="df-body" aria-hidden="true"></span>' +
          '<span class="df-content">' +
          '<span class="lib-fold-name">' + esc(k.name) + '</span>' +
          '<span class="lib-fold-meta">자료 ' + k.docs + '개</span></span>' +
          '</button>';
      }).join('');
    } else if (!LINKS_VIEW[cur.id]) {
      // 이 페이지가 다루지 않는 폴더면 원래 보기(갤러리/리스트)로 넘긴다
      location.replace((GALLERY_VIEW[cur.id] ? 'gallery.html' : 'detail.html') + '?folder=' + cur.id);
    } else {
      folders.hidden = true; linksSec.hidden = false;
      var data = LINKS_DATA[cur.id];

      // 링크가 없는 폴더는 검색·탭을 띄우지 않는다
      var none = !data;
      document.getElementById('link-searchbox').hidden = none;
      document.getElementById('link-tabs').hidden = none;
      document.getElementById('link-grid').hidden = none;
      document.getElementById('link-empty').hidden = true;
      document.getElementById('links-none').hidden = !none;
      if (none) { document.getElementById('cur-summary').textContent = '보험사 0곳'; return; }

      var total = data.tabs.reduce(function (n, t) { return n + t.items.length; }, 0);
      document.getElementById('cur-summary').textContent = '보험사 ' + total + '곳';
      renderTabs(data);
      renderGrid(data);
    }
  }

  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-go]');
    if (g) { go(g.getAttribute('data-go')); return; }
    var m = e.target.closest('[data-menu]');
    if (m) { var i = +m.getAttribute('data-menu'); state.menu = state.menu === i ? -1 : i; render(); return; }
    var tb = e.target.closest('[data-tab]');
    if (tb && LINKS_DATA[state.active]) { state.tab = +tb.getAttribute('data-tab'); state.q = ''; document.getElementById('link-search').value = ''; renderTabs(LINKS_DATA[state.active]); renderGrid(LINKS_DATA[state.active]); return; }
    if (state.menu !== -1 && !e.target.closest('.lib-dd-menu')) { state.menu = -1; render(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.menu !== -1) { state.menu = -1; render(); }
  });
  document.getElementById('link-search').addEventListener('input', function (e) {
    if (!LINKS_DATA[state.active]) return;
    state.q = e.target.value;
    renderGrid(LINKS_DATA[state.active]);
  });

  render();
})();
