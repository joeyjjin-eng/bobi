/* 보비 자료실 상세 — 리스트형 (폴더 탐색 + 자료 리스트) */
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
                q: '', group: null };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hasKids(n) { return !!(n.kids && n.kids.length); }

  // 폴더 카드 그림 — 종이 두 장이 폴더에 꽂힌 모양
  function cardArt() {
    return '<span class="df-doc df-doc--back" aria-hidden="true"><span class="df-line df-line--head" style="width:55%"></span><span class="df-line" style="width:85%"></span></span>' +
      '<span class="df-doc df-doc--front" aria-hidden="true"><span class="df-row"><span class="df-dot"></span><span class="df-line df-line--head" style="flex:1"></span></span><span class="df-line" style="width:90%"></span><span class="df-line" style="width:70%"></span></span>' +
      '<span class="df-tab" aria-hidden="true"></span>' +
      '<span class="df-body" aria-hidden="true"></span>';
  }

  // 보험사 로고 — 파일이 없으면 보험사 카드와 같은 우산 아이콘으로 대체한다
  function logoHTML(file) {
    return file
      ? '<span class="lr-logo"><img src="../../assets/' + esc(file) + '" alt="" loading="lazy"></span>'
      : '<svg class="ic-svg lr-logo lr-logo--fallback" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-umbrella"/></svg>';
  }

  // 폴더의 마지막 업데이트 — 그 안에 든 자료 중 가장 최근 날짜 (하위 폴더까지 본다)
  function lastUpdated(id) {
    var d = '';
    docsOf(id).forEach(function (x) { if (x.date > d) d = x.date; });
    var n = byId[id];
    ((n && n.kids) || []).forEach(function (k) {
      var kd = lastUpdated(k.id);
      if (kd > d) d = kd;
    });
    return d;
  }

  // 분류 탭 — 자료 summary 의 ' · ' 앞부분이 분류 이름이다
  function groupOf(d) { return String(d.summary || '').split(' · ')[0]; }
  function groupKeys(id) {
    var keys = [];
    docsOf(id).forEach(function (d) {
      var k = groupOf(d);
      if (k && keys.indexOf(k) === -1) keys.push(k);
    });
    return keys;
  }

  // 폴더 이동도 방문 기록에 남긴다 — 뒤로가기가 '왔던 자리'로 돌아가야 한다
  function go(id) {
    state.active = id; state.menu = -1; state.group = null;
    history.pushState({ folder: id }, '', '?folder=' + id);
    render();
  }

  window.addEventListener('popstate', function () {
    var id = new URLSearchParams(location.search).get('folder');
    state.active = byId[id] ? id : (TREE[0] || {}).id;
    state.menu = -1; state.group = null; state.q = '';
    var box = document.getElementById('in-folder-search');
    if (box) box.value = '';
    render();
  });

  // 폴더가 품은 자료 수 — 하위 폴더까지 더한다 (index.html 의 countAll 과 같은 셈법)
  function countAll(id) {
    var n = docsOf(id).length;
    var node = byId[id];
    ((node && node.kids) || []).forEach(function (k) { n += countAll(k.id); });
    return n;
  }

  function crumbsHTML(path) {
    return path.map(function (n, i) {
      var isLast = i === path.length - 1;
      var par = parent[n.id];
      // 같은 단계의 폴더. 맨 끝 칸은 그 자리에 함께 있는 자료까지 보여 준다
      var sibs = i === 0 ? TREE : byId[par].kids;
      var opts = sibs.map(function (sv) {
        return { id: sv.id, name: sv.name, cnt: countAll(sv.id), icon: 'i-folder',
                 cur: sv.id === n.id, go: sv.id };
      });
      if (isLast && par) {
        opts = opts.concat(docsOf(par).map(function (d) {
          return { id: d.id, name: d.title, cnt: '', icon: 'i-note', cur: false,
                   href: 'doc.html?folder=' + par + '&doc=' + d.id };
        }));
      }
      // 갈 곳이 자기 자신뿐이면 꺾쇠를 달지 않는다
      var only = opts.length < 2;
      var on = !only && state.menu === i;
      var label = i === 0 ? '카테고리 이동'
        : (isLast ? byId[par].name + ' 안' : byId[par].name + ' 안의 폴더');
      var cls = 'lib-crumb' + (isLast ? ' cur' : '') + (on ? ' open' : '');
      var menu = '';
      if (on) {
        menu = '<ul role="listbox" aria-label="' + esc(label) + '" class="lib-dd-menu">' +
          '<li class="lib-dd-label">' + esc(label) + '</li>' +
          opts.map(function (o) {
            var optCls = 'lib-dd-opt tone-' + tone(o.go || n.id) + (i === 0 ? ' root' : '') + (o.cur ? ' cur' : '');
            var inner = '<svg class="ic-svg ic" width="16" height="16"><use href="#' + o.icon + '"/></svg>' +
              '<span class="nm">' + esc(o.name) + '</span>' +
              (o.cnt === '' ? '' : '<span class="cnt">' + o.cnt + '</span>') +
              (o.cur ? '<svg class="ic-svg chk" width="16" height="16" stroke-width="2.4"><use href="#i-check"/></svg>' : '');
            var el = o.href
              ? '<a class="' + optCls + '" href="' + esc(o.href) + '">' + inner + '</a>'
              : '<button type="button" class="' + optCls + '" data-go="' + o.go + '">' + inner + '</button>';
            return '<li role="option" aria-selected="' + o.cur + '">' + el + '</li>';
          }).join('') + '</ul>';
      }
      return '<span class="sep" aria-hidden="true">›</span>' +
        '<span class="crumb-wrap">' +
        '<button type="button" class="' + cls + (only ? ' is-only' : '') + '"' +
        (only ? ' disabled' : ' data-menu="' + i + '" aria-haspopup="listbox" aria-expanded="' + on + '"') +
        '><span>' + esc(n.name) + '</span>' +
        (only ? '' : '<svg class="ic-svg" width="14" height="14" stroke-width="2.2"><use href="#i-chevron-down"/></svg>') +
        '</button>' + menu + '</span>';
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
    // 모바일은 경로 줄 대신 상단바를 쓴다. 상단바에는 '온 곳', 본문에는 '지금 제목'
    if (window.setDetailTopbar) {
      var up = parent[cur.id];
      window.setDetailTopbar(up ? byId[up].name : '자료실', up ? '?folder=' + up : 'index.html');
    }

    var docs = document.getElementById('docs');
    if (LINKS_VIEW[cur.id]) { location.replace('links.html?folder=' + cur.id); return; }
    if (GALLERY_VIEW[cur.id]) { location.replace('gallery.html?folder=' + cur.id); return; }

    // 분류 탭 — 자료가 많은 폴더에서만. 검색 중에는 분류를 넘어 전부 뒤진다
    var gb = (LIB.GROUP_BY || {})[cur.id];
    var groupWrap = document.getElementById('group-filter');
    var keys = gb ? groupKeys(cur.id) : [];
    if (!keys.length) {
      groupWrap.hidden = true;
      state.group = null;
    } else {
      if (keys.indexOf(state.group) === -1) state.group = keys[0];
      groupWrap.hidden = false;
      groupWrap.querySelector('.fg-l').textContent = gb.label || '분류';
      var searching = !!state.q.trim();
      var gp = document.getElementById('group-pills');
      gp.innerHTML = keys.map(function (k) {
        return '<button type="button" class="pill' + (!searching && k === state.group ? ' on' : '') +
          '" data-group="' + esc(k) + '">' + esc(k) + '</button>';
      }).join('');
      if (window.bindDragScroll) window.bindDragScroll(gp);
    }
    document.getElementById('filter-sheet').hidden = !keys.length;
    document.getElementById('filter-trigger').hidden = !keys.length;

    docs.hidden = false;
    // 폴더가 먼저, 그 뒤로 자료 — 한 칸에 나란히 선다
    var inline = (LIB.EXPAND_IN_LIST || {})[cur.id];
    var q = state.q.trim();
    var kids = (cur.kids || []).filter(function (k) { return !q || k.name.indexOf(q) !== -1; });
    var list = pickDocs(cur.id);
    var none = !(kids.length + list.length);

    document.getElementById('doc-none').hidden = !none;
    document.getElementById('doc-grid').hidden = none;

    // 제목 밑 한 줄이 건수를 맡는다 — 검색 중에는 찾은 수로 바뀐다
    var narrowed = !!q;
    var _sum = [];
    if (narrowed) {
      _sum.push('검색 결과 ' + (kids.length + list.length) + '건');
    } else {
      if (hasKids(cur)) _sum.push('하위 폴더 ' + cur.kids.length + '개');
      _sum.push('자료 ' + docsOf(cur.id).length + '개');
    }
    document.getElementById('cur-summary').textContent = _sum.join(' · ');
    var noneBox = document.getElementById('doc-none');
    if (noneBox && none) {
      noneBox.querySelector('p').textContent = narrowed ? '조건에 맞는 자료가 없습니다' : '등록된 자료가 없습니다';
      noneBox.querySelector('p.sub').textContent = narrowed
        ? '다른 말로 검색해 보세요'
        : '이 폴더에 자료가 등록되면 여기에 표시됩니다';
    }
    if (!none) {
      // 기본은 폴더 그림 카드 — 폴더와 자료가 한 칸에 나란히 선다.
      // 첨부 링크뿐인 폴더(EXPAND_IN_LIST)만 목록으로 깔고 줄에서 바로 펼친다.
      var grid = document.getElementById('doc-grid');
      grid.className = inline ? 'lib-list' : 'lib-fold-grid';

      grid.innerHTML =
        kids.map(function (k) {
          if (inline) {
            return '<button type="button" class="lib-row" data-go="' + k.id + '">' +
              '<svg class="ic-svg lr-ic lr-ic--folder" width="20" height="20"><use href="#i-folder"/></svg>' +
              '<span class="lr-name"><span class="t">' + esc(k.name) + '</span></span>' +
              '<span class="lr-meta">' + lastUpdated(k.id) + '</span></button>';
          }
          return '<button type="button" class="lib-fold doc-folder" data-go="' + k.id + '">' +
            cardArt() +
            '<span class="df-content">' +
            '<span class="lib-fold-name">' + esc(k.name) + '</span>' +
            '<span class="lib-fold-meta">' + lastUpdated(k.id) + '</span></span></button>';
        }).join('') +
        list.map(function (d, di) {
          if (inline) {
            var openFirst = di === 0;
            var ats = d.attachments || [];
            // 여닫기는 details 기본 동작에 기대지 않고 아래 클릭 핸들러가 직접 한다
            return '<div class="lib-item' + (openFirst ? ' is-open' : '') + '">' +
              '<button type="button" class="lib-row" aria-expanded="' + openFirst + '">' +
                logoHTML(d.logo) +
                '<span class="lr-name"><span class="t">' + esc(d.title) + '</span></span>' +
                '<span class="lr-meta">양식 ' + ats.length + '건</span>' +
                '<svg class="ic-svg lr-chev" width="16" height="16"><use href="#i-chevron-down"/></svg>' +
              '</button>' +
              '<div class="lr-links"' + (openFirst ? '' : ' hidden') + '>' + ats.map(function (a) {
                return '<a class="lr-link" href="' + esc(a.url) + '" target="_blank" rel="noopener">' +
                  '<svg class="ic-svg lr-link-ic" width="16" height="16"><use href="#i-file-text"/></svg>' +
                  '<span class="t">' + esc(a.name || a.ext || '양식') + '</span>' +
                  (a.ext ? '<span class="ext">' + esc(a.ext) + '</span>' : '') +
                  '<svg class="ic-svg lr-link-go" width="13" height="13"><use href="#i-arrow-up-right"/></svg>' +
                  '</a>';
              }).join('') + '</div></div>';
          }
          return '<a class="lib-fold doc-folder doc-folder--doc" href="doc.html?folder=' + cur.id + '&doc=' + d.id + '">' +
            cardArt() +
            '<span class="df-content">' +
            '<span class="lib-fold-name">' + esc(d.title) + '</span>' +
            '<span class="lib-fold-meta">' + d.date + '</span></span></a>';
        }).join('');
    }

    // 자료마다 똑같이 들어 있는 안내문은 목록 아래 한 줄로 모은다
    var noteBox = document.getElementById('doc-note');
    var note = '';
    if (inline && list.length) {
      (list[0].body || []).forEach(function (b) { if (b.t === 'note' && !note) note = b.text; });
    }
    noteBox.hidden = !note;
    noteBox.textContent = note;
  }

  document.addEventListener('click', function (e) {
    // 자료 줄 펼치기·접기 — 같은 줄을 다시 누르면 접힌다 (PC·모바일 동일)
    var accRow = e.target.closest('.lib-item > .lib-row');
    if (accRow) {
      var item = accRow.parentElement;
      var open = !item.classList.contains('is-open');
      item.classList.toggle('is-open', open);
      accRow.setAttribute('aria-expanded', open);
      var links = item.querySelector('.lr-links');
      if (links) links.hidden = !open;
      return;
    }
    // 분류를 고르면 그 분류를 처음부터 본다 (검색어는 지운다)
    var gp = e.target.closest('[data-group]');
    if (gp) {
      state.group = gp.getAttribute('data-group');
      state.q = '';
      document.getElementById('in-folder-search').value = '';
      render();
      return;
    }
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
      // 검색 중에는 분류를 가리지 않는다 — 폴더 안 전부를 뒤진다
      list = list.filter(function (d) {
        return (d.title + ' ' + (d.summary || '')).indexOf(q) !== -1;
      });
    } else if (state.group) {
      list = list.filter(function (d) { return groupOf(d) === state.group; });
    }
    // 정렬은 가나다순 하나 — 자료실은 주기적으로 쌓이는 곳이 아니라 고정 정보를 찾아보는 곳이다
    list.sort(function (a, b) { return a.title.localeCompare(b.title, 'ko'); });
    return list;
  }

  document.getElementById('in-folder-search').addEventListener('input', function (e) {
    state.q = e.target.value;
    render();
  });
  render();
})();
