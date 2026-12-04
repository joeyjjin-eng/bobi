/* 보비 자료실 상세 — 갤러리형 (폴더 탐색 + 자료 썸네일 카드) */
(function () {
  // 루트 카테고리를 index.html과 동일한 4색 체계(med/in/surg/off)에 매핑
  var TONE = ['med', 'in', 'surg', 'off'];

  // 데이터는 _data.js 한 곳에서 온다
  var TREE = LIB.TREE;
  var GALLERY_VIEW = LIB.GALLERY_VIEW;
  var DIRECT_POST = LIB.DIRECT_POST;
  var LINKS_VIEW = LIB.LINKS_VIEW;
  function docsOf(id) { return LIB.DOCS[id] || []; }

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
  var state = { active: byId[params.get('folder')] ? params.get('folder') : 'a', menu: -1,
                q: '', sort: 'date', period: null };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hasKids(n) { return !!(n.kids && n.kids.length); }

  function go(id) {
    state.active = id; state.menu = -1;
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
    document.getElementById('cur-summary').textContent = hasKids(cur) ? '하위 폴더 ' + cur.kids.length + '개' : '자료 ' + cur.docs + '개';
    document.title = cur.name + ' · 자료실 · BoBi';

    var folders = document.getElementById('folders');
    var docs = document.getElementById('docs');
    if (hasKids(cur)) {
      folders.hidden = false; docs.hidden = true;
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
    } else if (LINKS_VIEW[cur.id]) {
      location.replace('links.html?folder=' + cur.id);
    } else if (!GALLERY_VIEW[cur.id]) {
      location.replace('detail.html?folder=' + cur.id);
    } else {
      folders.hidden = true; docs.hidden = false;

      // 자료가 없는 폴더는 정렬·페이지를 띄우지 않는다
      var list = pickDocs(cur.id);
      var none = !list.length;
      document.getElementById('doc-toolbar').hidden = none;
      document.getElementById('doc-feed').hidden = none;
      document.getElementById('doc-pager').hidden = none;
      document.getElementById('doc-none').hidden = !none;
      // 시트 안 건수 · 빈 상태 문구 — 검색·기간으로 비었는지, 원래 없는지 구분한다
      var narrowed = !!(state.q.trim() || (state.period && (state.period.from || state.period.to)));
      var shown = document.getElementById('doc-shown');
      if (shown) shown.innerHTML = '총 <b>' + list.length + '건</b> 표시 중';
      var noneBox = document.getElementById('doc-none');
      if (noneBox && none) {
        noneBox.querySelector('p').textContent = narrowed ? '조건에 맞는 자료가 없습니다' : '등록된 자료가 없습니다';
        noneBox.querySelector('p.sub').textContent = narrowed
          ? '검색어나 기간을 바꿔 보세요'
          : '이 폴더에 자료가 등록되면 여기에 표시됩니다';
      }
      if (none) return;

      document.getElementById('doc-count').textContent = list.length;
      document.getElementById('doc-feed').innerHTML = list.map(function (d) {
        return '<a class="lib-feed-card" href="doc.html?folder=' + cur.id + '&doc=' + d.id + '">' +
          '<div class="lib-feed-thumb">' +
          (d.thumb ? '<img src="' + d.thumb + '" alt="" loading="lazy">' :
            '<svg class="ic-svg" width="40" height="40"><use href="#i-note"/></svg>') +
          (d.isNew ? '<span class="lib-new-badge">NEW</span>' : '') +
          '</div>' +
          '<span class="lib-feed-title">' + esc(d.title) + '</span>' +
          '<span class="lib-feed-meta">' + d.date + ' · 조회 ' + d.views + '</span>' +
          '</a>';
      }).join('');
    }
  }

  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-go]');
    if (g) { go(g.getAttribute('data-go')); return; }
    var m = e.target.closest('[data-menu]');
    if (m) { var i = +m.getAttribute('data-menu'); state.menu = state.menu === i ? -1 : i; render(); return; }
    if (state.menu !== -1 && !e.target.closest('.lib-dd-menu')) { state.menu = -1; render(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.menu !== -1) { state.menu = -1; render(); }
  });


  // ===== 검색 · 기간 · 정렬 =====
  // 폴더 안의 자료만 걸러 보여 준다. 날짜는 'YYYY.MM.DD'.
  function pickDocs(id) {
    var list = docsOf(id).slice();
    var q = state.q.trim();
    if (q) {
      list = list.filter(function (d) {
        return (d.title + ' ' + (d.summary || '')).indexOf(q) !== -1;
      });
    }
    if (state.period) {
      list = list.filter(function (d) { return state.period.inRange(d.date); });
    }
    list.sort(function (a, b) {
      if (state.sort === 'views') return (b.views || 0) - (a.views || 0);
      if (state.sort === 'title') return a.title.localeCompare(b.title, 'ko');
      return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
    });
    return list;
  }

  document.getElementById('in-folder-search').addEventListener('input', function (e) {
    state.q = e.target.value;
    render();
  });
  document.getElementById('sort-pills').addEventListener('click', function (e) {
    var el = e.target.closest('[data-sort]'); if (!el) return;
    state.sort = el.getAttribute('data-sort');
    document.querySelectorAll('#sort-pills .pill').forEach(function (b) {
      b.classList.toggle('on', b === el);
    });
    render();
  });
  state.period = window.bindPeriodPicker(function () { render(); });


  render();
})();
