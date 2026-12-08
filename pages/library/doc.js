/* 보비 자료실 — 자료 상세(콘텐츠) 화면 */
(function () {
  // 데이터는 _data.js 한 곳에서 온다
  var TREE = LIB.TREE;
  var GALLERY_VIEW = LIB.GALLERY_VIEW;
  var DIRECT_POST = LIB.DIRECT_POST;
  var LINKS_VIEW = LIB.LINKS_VIEW;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  // 엑셀 셀 안의 줄바꿈을 그대로 살린다
  function escML(s) { return esc(s).replace(/\n/g, '<br>'); }

  function folderHref(id) {
    if (DIRECT_POST[id]) return 'index.html';
    if (LINKS_VIEW[id]) return 'links.html?folder=' + id;
    return (GALLERY_VIEW[id] ? 'gallery.html' : 'detail.html') + '?folder=' + id;
  }

  var byId = {}, parent = {};
  (function walk(nodes, p) {
    nodes.forEach(function (n) {
      byId[n.id] = n; parent[n.id] = p;
      if (n.kids) walk(n.kids, n.id);
    });
  })(TREE, null);

  /* ===== 현재 위치 — 폴더 화면(detail.html)과 같은 경로 줄 ===== */
  var crumbMenu = -1;

  function crumbsHTML(folderId, docId, docTitle) {
    var path = [];
    for (var p = folderId; p; p = parent[p]) path.unshift(byId[p]);
    // 문서 자체도 경로의 마지막 칸이다
    var crumbs = path.map(function (n) { return { id: n.id, name: n.name, folder: true }; });
    if (docId) crumbs.push({ id: docId, name: docTitle, folder: false });

    return crumbs.map(function (c, i) {
      var isLast = i === crumbs.length - 1;
      var par = c.folder ? parent[c.id] : folderId;
      var sibs = (c.folder && i === 0) ? TREE : (byId[par] ? byId[par].kids || [] : []);
      var opts = sibs.map(function (sv) {
        return { name: sv.name, icon: 'i-folder', cur: sv.id === c.id, href: folderHref(sv.id) };
      });
      // 맨 끝 칸은 그 자리에 함께 있는 자료까지 보여 준다
      if (isLast && par) {
        opts = opts.concat((LIB.DOCS[par] || []).map(function (d) {
          return { name: d.title, icon: 'i-note', cur: d.id === c.id,
                   href: 'doc.html?folder=' + par + '&doc=' + d.id };
        }));
      }
      var only = opts.length < 2;
      var on = !only && crumbMenu === i;
      var label = (c.folder && i === 0) ? '카테고리 이동'
        : (isLast ? (byId[par] ? byId[par].name : '') + ' 안' : (byId[par] ? byId[par].name : '') + ' 안의 폴더');
      var menu = on
        ? '<ul role="listbox" aria-label="' + esc(label) + '" class="lib-dd-menu">' +
          '<li class="lib-dd-label">' + esc(label) + '</li>' +
          opts.map(function (o) {
            return '<li role="option" aria-selected="' + o.cur + '">' +
              '<a class="lib-dd-opt' + (o.cur ? ' cur' : '') + '" href="' + esc(o.href) + '">' +
              '<svg class="ic-svg ic" width="16" height="16"><use href="#' + o.icon + '"/></svg>' +
              '<span class="nm">' + esc(o.name) + '</span>' +
              (o.cur ? '<svg class="ic-svg chk" width="16" height="16" stroke-width="2.4"><use href="#i-check"/></svg>' : '') +
              '</a></li>';
          }).join('') + '</ul>'
        : '';
      return '<span class="sep" aria-hidden="true">›</span>' +
        '<span class="crumb-wrap">' +
        '<button type="button" class="lib-crumb' + (isLast ? ' cur' : '') + (on ? ' open' : '') + (only ? ' is-only' : '') + '"' +
        (only ? ' disabled' : ' data-crumb="' + i + '" aria-haspopup="listbox" aria-expanded="' + on + '"') +
        '><span>' + esc(c.name) + '</span>' +
        (only ? '' : '<svg class="ic-svg" width="14" height="14" stroke-width="2.2"><use href="#i-chevron-down"/></svg>') +
        '</button>' + menu + '</span>';
    }).join('');
  }

  function paintCrumbs(folderId, docId, docTitle) {
    document.getElementById('crumbs').innerHTML = crumbsHTML(folderId, docId, docTitle);
  }

  /* ===== 본문 블록 ===== */

  // 보험사 카드 — 로고 + 이름 + 바로가기 버튼 + 항목 행
  // 로고 파일이 없는 보험사는 보장분석(coverage/result.html)과 같이 우산 아이콘으로 대체한다
  function logoHTML(file, cls) {
    cls = cls || 'ic-logo';
    return file
      ? '<span class="' + cls + ' ic-logo--img"><img src="../../assets/' + esc(file) + '" alt="" loading="lazy"></span>'
      : '<svg class="' + cls + ' ic-svg" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-umbrella"/></svg>';
  }

  function cardHTML(it, i) {
    var logo = logoHTML(it.logo);

    var stack = (it.actions || []).some(function (a) { return a.primary; });
    var acts = (it.actions || []).map(function (a) {
      // 주소가 없어도 자리는 남긴다 — 카드마다 버튼 줄 수가 달라지지 않게
      if (!a.href) {
        return '<span class="ic-btn is-off" aria-disabled="true">' + esc(a.label) + '</span>';
      }
      return '<a class="ic-btn' + (a.primary ? ' primary' : '') + '" href="' + esc(a.href) + '" target="_blank" rel="noopener">' +
        esc(a.label) + '<svg class="ic-svg" width="13" height="13"><use href="#i-arrow-right"/></svg></a>';
    }).join('');

    var rows = (it.rows || []).map(function (r) {
      if (r.copy) {
        return '<div class="ic-row"><span class="ic-k">' + esc(r.k) + '</span>' +
          '<button type="button" class="ic-copy" data-copy="' + esc(r.v) + '">' +
          '<svg class="ic-svg" width="13" height="13"><use href="#i-copy"/></svg>' + esc(r.v) + '</button></div>';
      }
      var off = !r.v || r.v === '-';
      return '<div class="ic-row"><span class="ic-k">' + esc(r.k) + '</span>' +
        '<span class="ic-v' + (off ? ' is-off' : '') + '">' + escML(r.v || '-') + '</span></div>';
    }).join('');

    return '<article class="ic-card">' +
      '<header class="ic-head">' + logo + '<h3>' + esc(it.name) + '</h3></header>' +
      (acts ? '<div class="ic-acts' + (stack ? ' ic-acts--full' : '') + '">' + acts + '</div>' : '') +
      (rows ? '<div class="ic-rows">' + rows + '</div>' : '') +
      '</article>';
  }

  // 탭 이름 뒤의 건수('손해보험 13개사')는 떼어 탭 아래 줄로 내린다
  function tabParts(label) {
    var m = String(label == null ? '' : label).match(/^(.*\S)\s+(\d[\d,]*\s*\S*)$/);
    return m ? { name: m[1], count: m[2] } : { name: label, count: '' };
  }

  function cardsHTML(b, bi) {
    var tabs = b.tabs || [];
    var parts = tabs.map(function (t) { return tabParts(t.label); });
    var nav = tabs.length > 1
      ? '<div class="ic-tabs" role="tablist">' + parts.map(function (p, i) {
          return '<button type="button" role="tab" class="ic-tab' + (i === 0 ? ' on' : '') +
            '" aria-selected="' + (i === 0) + '" data-cards="' + bi + '" data-tab="' + i + '">' + esc(p.name) + '</button>';
        }).join('') + '</div>'
      : '';
    var cols = b.cols ? ' ic-grid--' + b.cols : '';
    // 건수 줄과 카드 칸은 같은 data-pane 을 쓴다 — 탭을 누르면 함께 바뀐다
    var panes = tabs.map(function (t, i) {
      var hide = i === 0 ? '' : ' hidden';
      return (parts[i].count
          ? '<p class="ic-count" data-pane="' + bi + '-' + i + '"' + hide + '>' + esc(parts[i].count) + '</p>'
          : '') +
        '<div class="ic-grid' + cols + '" data-pane="' + bi + '-' + i + '"' + hide + '>' +
        t.items.map(cardHTML).join('') + '</div>';
    }).join('');
    return '<div class="blk-cards">' + nav + panes + '</div>';
  }

  /* ===== 모바일 카드 보기 — 열이 많은 표를 카드 목록으로 (table.mView) =====
     mView.kind 가 보여 주는 방식을 고른다 —
       'pairs'  (기본) 첫 칸으로 묶어 알약 + 카드   (무이자카드)
       'matrix' 2단 머리글 표를 구간 아코디언으로   (주행거리 할인율)
  ====================================================================
     데이터(_data.js)는 그대로 두고 좁은 화면에서 보여 주는 방식만 바꾼다.
     표 한 행 = 카드 하나. 첫 칸(보험사)으로 묶어 알약으로 하나씩 고르고,
     그 안의 카드사만 세로로 쌓는다. 표를 가로로 밀어 보게 하지 않는다.
     mView = { group, name, lead, pairs — 열 번호
               nameSuffix, groupLabel, unitLabel, leadLabel, pairsLabel, pairSuffix — 붙는 말 }
     데스크탑에서는 .mv 가 숨고 표가 보인다 (doc.html · styles/mobile-rules.css). */

  // '7개월(1~3)  ·  11개월(1~5)' → [7개월 | 1~3회차 고객부담, ...]
  function mvPairsHTML(cell, suffix) {
    return String(cell == null ? '' : cell).split('·')
      .map(function (s) { return s.trim(); })
      .filter(function (s) { return s && s !== '-'; })
      .map(function (s) {
        var m = s.match(/^(.+?)\s*\(([^)]*)\)\s*$/);
        var k = m ? m[1].trim() : s;
        var v = m ? m[2].trim() : '';
        return '<li><span class="mv-p-k">' + escML(k) + '</span>' +
          (v ? '<span class="mv-p-v">' + escML(v) + esc(suffix || '') + '</span>' : '') + '</li>';
      }).join('');
  }

  function mvHTML(b, bi) {
    var mv = b.mView;
    var groups = [], at = {};
    (b.rows || []).forEach(function (r, ri) {
      var g = String(r[mv.group] == null ? '' : r[mv.group]);
      if (!(g in at)) { at[g] = groups.length; groups.push({ name: g, logo: (b.logos || [])[ri], rows: [] }); }
      groups[at[g]].rows.push(ri);
    });

    var pills = groups.map(function (g, gi) {
      return '<button type="button" class="pill' + (gi === 0 ? ' on' : '') +
        '" data-mvg="' + gi + '">' + esc(g.name) + '</button>';
    }).join('');

    var list = groups.map(function (g, gi) {
      var cards = g.rows.map(function (ri) {
        var r = b.rows[ri];
        var lead = String(r[mv.lead] == null ? '' : r[mv.lead]).trim();
        var on = lead && lead !== '-';
        var pairs = mvPairsHTML(r[mv.pairs], mv.pairSuffix);
        // 검색은 그 행의 모든 칸을 본다 (보험사 이름 포함)
        var q = (g.name + ' ' + r.join(' ')).replace(/\s+/g, ' ').toLowerCase();
        return '<article class="mv-card" data-q="' + esc(q) + '">' +
          // 표에서는 칸 제목이 '카드사' 라고 말해 주지만 카드에는 그 줄이 없다
          '<h4 class="mv-nm">' + escML(r[mv.name]) + esc(mv.nameSuffix || '') + '</h4>' +
          '<div class="mv-rows">' +
            '<div class="mv-line">' +
              '<span class="mv-k">' + esc(mv.leadLabel || '') + '</span>' +
              '<span class="mv-v' + (on ? '' : ' is-off') + '">' + (on ? escML(lead) : '없음') + '</span>' +
            '</div>' +
            (pairs
              ? '<div class="mv-part"><span class="mv-k">' + esc(mv.pairsLabel || '') + '</span>' +
                '<ul class="mv-plist">' + pairs + '</ul></div>'
              : '') +
          '</div></article>';
      }).join('');
      // 묶음 제목은 검색 중에만 보인다 — 알약으로 고른 동안은 알약이 이미 보험사를 말한다
      return '<section class="mv-group" data-mvg="' + gi + '"' + (gi === 0 ? '' : ' hidden') + '>' +
        '<h3 class="mv-gh">' + logoHTML(g.logo, 'mv-logo') + esc(g.name) + '</h3>' +
        cards + '</section>';
    }).join('');

    return '<div class="mv" data-cur="0" data-unit="' + esc(mv.unitLabel || '') + '">' +
      '<div class="doc-pick">' +
        '<div class="filter-bar lib-filter mv-filter"><div class="filter-group">' +
          '<span class="fg-l">' + esc(mv.groupLabel || '') + '</span>' +
          '<div class="pills mv-pills">' + pills + '</div>' +
        '</div></div>' +
      '</div>' +
      '<p class="mv-count"></p>' +
      '<div class="mv-list">' + list + '</div>' +
      '</div>';
  }

  // 알약으로 고른 묶음만 보이고, 검색 중에는 묶음을 넘어 전부 뒤진다
  function mvApply(box, q) {
    var cur = box.getAttribute('data-cur') || '0';
    var hit = 0;
    [].forEach.call(box.querySelectorAll('.mv-group'), function (g) {
      var gi = g.getAttribute('data-mvg'), n = 0;
      [].forEach.call(g.querySelectorAll('.mv-card'), function (c) {
        var ok = q ? c.getAttribute('data-q').indexOf(q) !== -1 : gi === cur;
        c.hidden = !ok;
        if (ok) n++;
      });
      g.hidden = !n;
      hit += n;
    });
    box.classList.toggle('is-searching', !!q);
    [].forEach.call(box.querySelectorAll('.mv-pills .pill'), function (p) {
      p.classList.toggle('on', !q && p.getAttribute('data-mvg') === cur);
    });
    var cnt = box.querySelector('.mv-count');
    if (cnt) {
      cnt.innerHTML = q
        ? '총 <b>' + hit + '건</b> 표시 중'
        : esc(box.getAttribute('data-unit')) + ' <b>' + hit + '곳</b>';
    }
    return hit;
  }

  /* ===== 모바일 표 보기 — 2단 머리글 표를 한 칸씩 (mView.kind === 'matrix') =====
     열이 10개라 그대로는 화면에 못 담는다. 윗줄 알약으로 보험사를,
     연령으로 갈리는 보험사는 아랫줄 칩으로 구간을 고른다.
     표는 늘 두 열이다 — 주행거리 | 고른 칸의 값. 다른 보험사 값은 섞지 않는다.
     고른 칸이 그 줄 1위면 노란 칸이 된다 (데스크탑 표와 같은 표시).
     '가장 높은 할인율' 버튼을 켜면 줄마다 1위 칸만 모아 보여 준다.
     그 값은 표에서 노란 칸·빨간 글씨로 표시하던 바로 그 칸이라 같은 모양으로 둔다.
     알약 줄은 켜든 끄든 늘 그 자리에 있다 — 켜져 있는 동안은 전부 꺼진 모양이고,
     보험사를 누르면 버튼이 꺼지면서 그 보험사 표로 간다. */

  // 윗단(보험사·가로 병합) + 아랫단(연령 구간)을 열 하나씩으로 편다
  function mxCols(b) {
    var cols = [], i = 1;
    (b.headTop || []).forEach(function (g) {
      var span = g.span || 1;
      for (var k = 0; k < span; k++) {
        cols.push({ co: g.label, logo: g.logo, band: (b.headSub || [])[i - 1] || '',
                    i: i, first: k === 0 });
        i++;
      }
    });
    return cols;
  }

  function mxHTML(b) {
    var mv = b.mView;
    var cols = mxCols(b);

    // 보험사 하나 = 알약 하나. 그 안의 연령 구간이 둘 이상이면 아랫줄 칩이 생긴다
    var groups = [];
    cols.forEach(function (c) {
      if (c.first) groups.push({ co: c.co, logo: c.logo, bands: [] });
      groups[groups.length - 1].bands.push(c);
    });

    var pills = groups.map(function (g) {
      return '<button type="button" class="pill' + (g.bands[0].i === 1 ? ' on' : '') +
        '" data-col="' + g.bands[0].i + '">' + esc(g.co) + '</button>';
    }).join('');

    var bandBars = groups.filter(function (g) { return g.bands.length > 1; })
      .map(function (g) {
        return '<div class="pills mx-bands" data-co="' + esc(g.co) + '" hidden>' +
          g.bands.map(function (c) {
            return '<button type="button" class="pill" data-col="' + c.i + '">' +
              escML(c.band) + '</button>';
          }).join('') + '</div>';
      }).join('');
    // 연령 줄은 바로 위 보험사 줄에 딸린 아랫단이다 — 앞에 이름표를 달아 그 관계를 보인다
    var bandBlock = bandBars
      ? '<div class="mx-bandbar"><span class="fg-sub">' + esc(mv.bandLabel || '') + '</span>' +
        '<div class="mx-bandwrap">' + bandBars + '</div></div>'
      : '';

    // 연령으로 갈리는 보험사는 1위 보기에서 구간까지 적는다
    var multi = {};
    groups.forEach(function (g) { multi[g.co] = g.bands.length > 1; });

    var panes = cols.map(function (c) {
      var rows = (b.rows || []).map(function (r, ri) {
        var hi = (b.hi || [])[ri] || [];
        var v = String(r[c.i] == null ? '' : r[c.i]).trim();
        var off = !v || v === '-';
        var cn = (hi.indexOf(c.i) !== -1 ? 'is-top' : '') + (off ? ' is-off' : '');
        // 검색은 그 줄에 보이는 것만 본다 (보험사 · 연령 구간 · 주행거리 · 값)
        var q = (c.co + ' ' + c.band + ' ' + r[0] + ' ' + v).replace(/\s+/g, ' ').toLowerCase();
        return '<tr data-q="' + esc(q) + '">' +
          '<th scope="row" class="mx-d">' + escML(r[0]) + '</th>' +
          '<td' + (cn.trim() ? ' class="' + cn.trim() + '"' : '') + '>' + (off ? '-' : escML(v)) + '</td>' +
          '</tr>';
      }).join('');

      return '<section class="mx-pane" data-col="' + c.i + '"' + (c.i === 1 ? '' : ' hidden') + '>' +
        '<h3 class="mx-gh">' + logoHTML(c.logo, 'mx-logo') + esc(c.co) +
        '<span class="mx-gb">' + escML(c.band) + '</span></h3>' +
        '<div class="mx-wrap"><table class="mx-tbl">' +
        '<colgroup><col class="c-d"><col class="c-v"></colgroup>' +
        '<thead><tr><th class="mx-h-d">' + esc(mv.distLabel || '') + '</th>' +
        '<th class="mx-h-v">' + escML(c.band) + '</th></tr></thead>' +
        '<tbody>' + rows + '</tbody></table></div></section>';
    }).join('');

    // 가장 높은 할인율 — 줄마다 1위 칸(표의 hi) 하나만 모은다
    var bestRows = (b.rows || []).map(function (r, ri) {
      var hi = (b.hi || [])[ri] || [];
      var top = cols.filter(function (t) { return t.i === hi[0]; })[0];
      var v = top ? String(r[top.i] == null ? '' : r[top.i]).trim() : '';
      var q = (r[0] + ' ' + (top ? top.co + ' ' + top.band : '') + ' ' + v)
        .replace(/\s+/g, ' ').toLowerCase();
      return '<tr data-q="' + esc(q) + '">' +
        '<th scope="row" class="mx-d">' + escML(r[0]) + '</th>' +
        (top && v && v !== '-'
          ? '<td class="mx-best is-top"><b>' + escML(v) + '</b><span>' + escML(top.co) + '</span>' +
            (multi[top.co] ? '<span class="mx-bb">' + escML(top.band) + '</span>' : '') + '</td>'
          : '<td class="mx-best is-off">-</td>') +
        '</tr>';
    }).join('');

    var bestPane = '<section class="mx-pane" data-col="best" hidden>' +
      '<div class="mx-wrap"><table class="mx-tbl">' +
      '<colgroup><col class="c-d"><col class="c-v"></colgroup>' +
      '<thead><tr><th class="mx-h-d">' + esc(mv.distLabel || '') + '</th>' +
      '<th class="mx-h-v">' + esc(mv.bestLabel || '') + '</th></tr></thead>' +
      '<tbody>' + bestRows + '</tbody></table></div></section>';


    return '<div class="mx" data-cur="1" data-view="co">' +
      // 고르는 줄은 상단바 바로 아래 붙어 있는다 — 표를 내려 읽어도 반쯤 가리지 않게
      '<div class="doc-pick">' +
        '<div class="filter-bar lib-filter mx-filter"><div class="filter-group">' +
          '<span class="fg-l">' + esc(mv.groupLabel || '') + '</span>' +
          '<div class="pills mx-pills">' + pills + '</div>' +
        '</div></div>' + bandBlock +
      '</div>' +
      '<div class="mx-bar">' +
        '<button type="button" class="mx-tg" aria-pressed="false">' +
          '<svg class="ic-svg" width="15" height="15"><use href="#i-filter"/></svg>' +
          esc(mv.bestLabel || '') +
        '</button>' +
        '<span class="mx-count"></span>' +
      '</div>' +
      '<div class="mx-list">' + panes + bestPane + '</div></div>';
  }

  // 고른 칸의 표만 보이고, 검색 중에는 보험사·구간을 넘어 전부 뒤진다.
  // '가장 높은 할인율' 보기에서는 1위 표 하나만 본다.
  function mxApply(box, q) {
    var cur = box.getAttribute('data-cur') || '1';
    var best = box.getAttribute('data-view') === 'best';
    var hit = 0;

    [].forEach.call(box.querySelectorAll('.mx-pane'), function (p) {
      var col = p.getAttribute('data-col'), n = 0;
      var inView = best === (col === 'best');
      [].forEach.call(p.querySelectorAll('tbody tr'), function (tr) {
        var ok = !q || tr.getAttribute('data-q').indexOf(q) !== -1;
        tr.hidden = !ok;
        if (ok) n++;
      });
      p.hidden = !inView || (q ? !n : !best && col !== cur);
      if (!p.hidden) hit += n;
    });

    box.classList.toggle('is-searching', !!q);

    // 버튼은 켜고 끄는 상태만 맞춘다 — 알약 줄은 켜든 끄든 그 자리에 둔다
    var tg = box.querySelector('.mx-tg');
    if (tg) {
      tg.classList.toggle('on', best);
      tg.setAttribute('aria-pressed', best ? 'true' : 'false');
    }

    // 윗줄 — 고른 칸이 들어 있는 보험사. 아랫줄 — 그 보험사의 연령 구간
    var curBands = null;
    [].forEach.call(box.querySelectorAll('.mx-bands'), function (row) {
      var on = !q && [].some.call(row.querySelectorAll('.pill'), function (p) {
        return p.getAttribute('data-col') === cur;
      });
      row.hidden = !on;
      if (on) curBands = row;
      [].forEach.call(row.querySelectorAll('.pill'), function (p) {
        p.classList.toggle('on', !q && !best && p.getAttribute('data-col') === cur);
      });
    });
    // 연령 구간이 하나뿐인 보험사는 칩 줄 자체를 쓰지 않는다 (빈 자리도 남기지 않는다)
    var bandbar = box.querySelector('.mx-bandbar');
    if (bandbar) bandbar.hidden = !curBands;   // 이름표까지 함께 접힌다
    [].forEach.call(box.querySelectorAll('.mx-pills .pill'), function (p) {
      var col = p.getAttribute('data-col');
      var on = !q && !best && (col === cur ||
        (curBands && [].some.call(curBands.querySelectorAll('.pill'), function (x) {
          return x.getAttribute('data-col') === col;
        })));
      p.classList.toggle('on', !!on);
    });

    var cnt = box.querySelector('.mx-count');
    if (cnt) cnt.innerHTML = q ? '총 <b>' + hit + '건</b> 표시 중' : '';
    return hit;
  }

  /* ===== 상황별 가이드 — 5열 표를 상황·담보 카드로 (doc.view === 'guide') =====
     데이터(_data.js)는 그대로 두고 보여 주는 방식만 바꾼다.
     표 한 행 = 카드 하나. 기본 필요서류 / 추가·대체 서류 / 발급처 / 유의사항으로 나눠 담는다. */

  // 줄 머리에 붙는 보험사명은 배지로 떼어낸다. 긴 이름부터 본다 (처브(라이나손보) > 처브)
  var CO_NAMES = ['처브(라이나손보)', 'DB손보', '농협생명', '한화생명', '삼성화재', '현대해상', '신한라이프',
    '삼성생명', '교보생명', 'KB손보', '우체국', '라이나', '메리츠', '흥국', '처브', 'AIG']
    .sort(function (a, b) { return b.length - a.length; });

  function gdCo(line) {
    for (var i = 0; i < CO_NAMES.length; i++) {
      var n = CO_NAMES[i];
      if (line.indexOf(n) !== 0) continue;
      // '처브: + 진료비세부산정내역서' 처럼 보험사명을 뗀 뒤 남는 이음표도 걷어낸다
      var rest = line.slice(n.length).replace(/^\s*[:：]?\s*\+?\s*/, '');
      if (rest) return { co: n, text: rest };
    }
    return { co: '', text: line };
  }

  function gdLines(cell) {
    return String(cell || '').split('\n')
      .map(function (s) { return s.trim(); })
      .filter(Boolean)
      .map(gdCo);
  }

  // 기본 필요서류 — ①②③ 번호와 ' + ' 로 이어 붙인 서류를 한 줄씩 끊는다.
  // '-' 로 시작하는 줄은 바로 위 항목의 하위 항목이다
  function gdBase(cell) {
    var out = [];
    String(cell || '').split('\n').forEach(function (raw) {
      var line = raw.trim();
      var sub = /^[-–]\s*/.test(line);
      line = line.replace(/^[-–+]\s*/, '').replace(/^[①②③④⑤⑥⑦⑧⑨⑩]\s*/, '').trim();
      if (!line) return;
      if (sub) { out.push({ sub: true, text: line }); return; }
      line.split(/\s\+\s/).forEach(function (p) {
        p = p.trim();
        if (p) out.push({ sub: false, text: p });
      });
    });
    return out;
  }

  // 강조는 '필수' 하나만 — 기본 필요서류에서 놓치면 안 되는 말
  function gdEm(html) { return html.replace(/필수(?:기재)?/g, '<em class="gd-em">$&</em>'); }

  // 접힌 줄에 보이는 한 줄 요약 — 서류 이름만 앞에서 셋
  function gdBrief(items) {
    return items.filter(function (x) { return !x.sub; })
      .map(function (x) { return x.text.split(/\s\(|\s-\s|[:：]/)[0].trim(); })
      .filter(Boolean).slice(0, 3).join(' · ');
  }

  function gdListHTML(arr) {
    return arr.map(function (e) {
      return '<li>' + (e.co ? '<b class="gd-co">' + esc(e.co) + '</b>' : '') + escML(e.text) + '</li>';
    }).join('');
  }

  // 칸 제목에 맞는 아이콘 — 표마다 칸 이름이 다르므로 이름을 보고 고른다
  function gdIcon(label) {
    var s = String(label || '');
    if (/한도|금액/.test(s)) return 'i-won';
    if (/주소|발급처|접수처/.test(s)) return 'i-map-pin';
    if (/팩스|fax/i.test(s)) return 'i-printer';
    if (/번호|연락|전화|센터/.test(s)) return 'i-phone';
    if (/유의|비고|주의|차이/.test(s)) return 'i-alert';
    if (/추가|대체|조건/.test(s)) return 'i-plus';
    return 'i-file-text';
  }

  // 카드 안의 칸 — 모두 같은 제목 레벨(아이콘 + 본문 굵게)에 같은 간격
  function gdSecHTML(title, inner, full) {
    if (!inner) return '';
    return '<section class="gd-sec' + (full ? ' gd-sec--full' : '') + '">' +
      '<h4 class="gd-sh"><svg class="ic-svg" width="16" height="16"><use href="#' + gdIcon(title) + '"/></svg>' +
      esc(title) + '</h4>' + inner + '</section>';
  }

  // 한 줄짜리는 점을 찍지 않는다 — 외톨이 글머리표는 목록이 아니다
  function gdBody(lines) {
    if (!lines.length) return '';
    if (lines.length === 1) {
      var e = lines[0];
      return '<p class="gd-val">' +
        (e.co ? '<b class="gd-co">' + esc(e.co) + '</b>' : '') + escML(e.text) + '</p>';
    }
    return '<ul class="gd-ul gd-ul--dot">' + gdListHTML(lines) + '</ul>';
  }

  function gdItemHTML(row, head, cat, open, logo) {
    // 첫 칸이 '서류' 면 준비물 체크 목록, 그 밖(번호·한도 등)이면 값 그대로 읽는다
    var checklist = /서류/.test(head[1] || '');
    var base = checklist ? gdBase(row[1]) : gdLines(row[1]).map(function (e) {
      return { sub: false, text: e.text, co: e.co };
    });
    var extra = gdLines(row[2]);
    var third = String(row[3] || '').trim();
    var notes = gdLines(row[4]);
    // 검색은 그 행의 모든 칸을 본다 (담보·분류 이름 포함)
    var q = (cat + ' ' + row.join(' ')).replace(/\s+/g, ' ').toLowerCase();

    var firstHTML = checklist
      ? '<ul class="gd-ul gd-ul--base">' + base.map(function (b) {
          if (b.sub) return '<li class="gd-li-sub">' + gdEm(escML(b.text)) + '</li>';
          return '<li><svg class="ic-svg gd-ck" width="16" height="16"><use href="#i-check-circle"/></svg>' +
            '<span>' + gdEm(escML(b.text)) + '</span></li>';
        }).join('') + '</ul>'
      : gdBody(base);

    var body =
      gdSecHTML(head[1] || '기본 필요서류', firstHTML, !extra.length) +
      gdSecHTML(head[2] || '추가·대체 서류', gdBody(extra)) +
      // 주소·발급처 칸은 줄바꿈과 글머리표가 원문 그대로여야 한다
      (third ? gdSecHTML(head[3] || '발급처', '<p class="gd-val">' + escML(third) + '</p>', true) : '') +
      (notes.length
        ? gdSecHTML(head[4] || '유의사항', '<div class="gd-note">' + gdBody(notes) + '</div>', true)
        : '');

    return '<details class="gd-item" data-q="' + esc(q) + '"' + (open ? ' open' : '') + '>' +
      '<summary class="gd-sum">' +
        (logo || '') +
        '<span class="gd-sum-t">' +
          '<span class="gd-t">' + escML(row[0]) + '</span>' +
          '<span class="gd-b">' + esc(gdBrief(base)) + '</span>' +
        '</span>' +
        '<svg class="ic-svg gd-chev" width="18" height="18"><use href="#i-chevron-down"/></svg>' +
      '</summary>' +
      '<div class="gd-body">' + body + '</div></details>';
  }

  function guideHTML(g) {
    // 담보는 하나씩 고른다 ('전체' 없음). 검색은 담보와 상관없이 전체를 뒤진다
    var pills = g.cats.map(function (c, i) {
      return '<button type="button" class="pill' + (i === 0 ? ' on' : '') +
        '" data-cat="' + i + '">' + esc(c.name) + '</button>';
    }).join('');

    var groups = g.cats.map(function (c, i) {
      return '<section class="gd-group" data-cat="' + i + '"' + (i === 0 ? '' : ' hidden') + '>' +
        '<h2 class="gd-gh">' + esc(c.name) +
        (c.count ? '<span class="gd-gn">' + esc(c.count) + '</span>' : '') + '</h2>' +
        c.rows.map(function (r, ri) {
          // 첫 칸이 보험사면 카드에도 로고를 붙인다 (보험사 카드와 같은 맨 로고)
          var logo = c.logoCol === 0 ? logoHTML((c.logos || [])[ri], 'gd-logo') : '';
          return gdItemHTML(r, c.head, c.name, i === 0 && ri === 0, logo);
        }).join('') + '</section>';
    }).join('');

    // 검색바 · 필터바는 목록 화면과 같은 묶음 (styles/searchbar.css · 모바일은 바텀시트)
    return '<div class="gd" id="gd">' +
      '<div class="search-bar">' +
        '<div class="sb-field">' +
          '<span class="si-ic"><svg class="ic-svg" width="18" height="18"><use href="#i-search"/></svg></span>' +
          '<label class="sr-only" for="gd-q">이 문서에서 검색</label>' +
          '<input id="gd-q" type="search" autocomplete="off" placeholder="이 문서에서 검색">' +
        '</div>' +
        // 담보 버튼은 모바일에서만 보인다 (데스크탑은 아래 필터바가 늘 펼쳐져 있다)
        '<button class="filter-trigger lib-filter-trigger" id="filter-trigger" type="button" ' +
          'aria-expanded="false" aria-controls="filter-sheet" aria-label="담보 선택">' +
          '<svg class="ic-svg" width="14" height="14"><use href="#i-filter"/></svg>' +
          '<span id="filter-label">담보</span>' +
          '<svg class="ic-svg" width="12" height="12"><use href="#i-chevron-down"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="filter-bar lib-filter" id="filter-sheet">' +
        '<div class="filter-group"><span class="fg-l">담보</span>' +
        '<div class="pills" id="gd-pills">' + pills + '</div></div>' +
        '<span class="fb-count" id="gd-count"></span>' +
      '</div>' +
      '<div class="gd-list">' + groups + '</div>' +
      '<p class="gd-empty" hidden>찾는 상황이 없습니다. 다른 말로 검색해 보세요.</p>' +
      '</div>';
  }

  /* 검색어 표시 — 글자 마디(텍스트 노드)만 건드려서 안쪽 태그(배지·강조·아이콘)를 깨지 않는다 */
  function gdClearHits(root) {
    [].forEach.call(root.querySelectorAll('mark.gd-hit'), function (m) {
      var p = m.parentNode;
      p.replaceChild(document.createTextNode(m.textContent), m);
      p.normalize();
    });
  }

  function gdMarkHits(root, q) {
    if (!q) return;
    var walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var hits = [], n;
    while ((n = walk.nextNode())) {
      if (n.nodeValue.toLowerCase().indexOf(q) !== -1) hits.push(n);
    }
    hits.forEach(function (t) {
      var s = t.nodeValue, low = s.toLowerCase();
      var frag = document.createDocumentFragment(), i = 0, k;
      while ((k = low.indexOf(q, i)) !== -1) {
        if (k > i) frag.appendChild(document.createTextNode(s.slice(i, k)));
        var m = document.createElement('mark');
        m.className = 'gd-hit';
        m.textContent = s.slice(k, k + q.length);
        frag.appendChild(m);
        i = k + q.length;
      }
      if (i < s.length) frag.appendChild(document.createTextNode(s.slice(i)));
      t.parentNode.replaceChild(frag, t);
    });
  }

  // 구분 제목 + 표 짝을 가이드 블록 하나로 모은다 (sub·note 등 나머지 블록은 그대로 둔다)
  function toGuide(blocks) {
    var cats = [], out = [], at = -1;
    (blocks || []).forEach(function (b, i) {
      if (b.t === 'h' && (blocks[i + 1] || {}).t === 'table') {
        var tb = blocks[i + 1];
        cats.push({ name: b.text, count: b.count, head: tb.head || [], rows: tb.rows || [],
                    logoCol: tb.logoCol, logos: tb.logos });
        if (at < 0) { at = out.length; out.push(null); }
        return;
      }
      if (b.t === 'table' && (blocks[i - 1] || {}).t === 'h') return;   // 바로 위 제목과 함께 담았다
      out.push(b);
    });
    if (at < 0) return blocks;
    out[at] = { t: 'guide', cats: cats };
    return out;
  }

  function renderBody(blocks) {
    return (blocks || []).map(function (b, bi) {
      if (b.t === 'p') return '<p>' + escML(b.text) + '</p>';
      if (b.t === 'h') {
        // 표 위 제목은 표의 첫 칸 글자와 시작선을 맞춘다
        var nx = (blocks[bi + 1] || {}).t;
        var label = b.tone
          ? '<span class="blk-tag tone-' + esc(b.tone) + '">' + esc(b.text) + '</span>'
          : esc(b.text);
        var indent = nx === 'table' ? ' is-indent' : '';
        return '<h2 class="blk-h' + indent + '">' + label +
          (b.count ? '<span class="blk-h-n">' + esc(b.count) + '</span>' : '') + '</h2>';
      }
      if (b.t === 'sub') return '<p class="blk-sub">' + esc(b.text) + '</p>';
      if (b.t === 'note') return '<p class="blk-note">' + escML(b.text) + '</p>';
      if (b.t === 'cards') return cardsHTML(b, bi);
      if (b.t === 'guide') return guideHTML(b);
      if (b.t === 'img') {
        return '<figure class="blk-fig"><img class="blk-img" src="' + esc(b.src) + '" alt="' + esc(b.caption || '') + '">' +
          (b.caption ? '<figcaption>' + esc(b.caption) + '</figcaption>' : '') + '</figure>';
      }
      if (b.t === 'table') {
        // 열이 많은 표는 칸 밖으로 넘기지 말고 표 안에서만 가로로 민다
        var ncol = b.head ? b.head.length : (b.headSub || []).length + 1;
        var wide = ncol > 4 ? ' is-wide' : '';
        // 같은 값이 세로로 이어지는 칸은 하나로 합친다 (원본 엑셀의 병합을 되살린다)
        var span = null;
        if (b.mergeCol !== undefined) {
          span = [];
          for (var si = 0; si < b.rows.length; si++) {
            if (si > 0 && b.rows[si - 1][b.mergeCol] === b.rows[si][b.mergeCol]) { span[si] = 0; continue; }
            var n = 1;
            while (si + n < b.rows.length && b.rows[si + n][b.mergeCol] === b.rows[si][b.mergeCol]) n++;
            span[si] = n;
          }
        }
        // 머리글이 2단인 표 — 윗단은 보험사(가로 병합 + 로고), 아랫단은 그 안의 구분
        var thead;
        if (b.headTop) {
          thead = '<tr><th rowspan="2" class="hd-first">' + escML(b.headFirst || '') + '</th>' +
            b.headTop.map(function (gcol) {
              return '<th class="hd-co"' + (gcol.span > 1 ? ' colspan="' + gcol.span + '"' : '') + '>' +
                '<span class="hd-co-in">' + logoHTML(gcol.logo, 'hd-logo') + escML(gcol.label) + '</span></th>';
            }).join('') + '</tr><tr>' +
            b.headSub.map(function (h) { return '<th class="hd-sub">' + escML(h) + '</th>'; }).join('') + '</tr>';
        } else {
          thead = '<tr>' + b.head.map(function (h) { return '<th>' + escML(h) + '</th>'; }).join('') + '</tr>';
        }
        return '<div class="blk-table-wrap' + wide + (b.grid ? ' is-grid' : '') +
          (b.mView ? ' has-mv' : '') + '"><table><thead>' + thead + '</thead><tbody>' +
          b.rows.map(function (r, ri) {
            return '<tr>' + r.map(function (c, i) {
              if (span && b.mergeCol === i) {
                if (!span[ri]) return '';                       // 위 칸에 합쳐진 줄
                var rs = span[ri] > 1 ? ' rowspan="' + span[ri] + '"' : '';
                if (b.logoCol === i) {
                  return '<td class="co"' + rs + '><span class="co-cell">' +
                    logoHTML((b.logos || [])[ri], 'co-logo') + escML(c) + '</span></td>';
                }
                return '<td' + rs + '>' + escML(c) + '</td>';
              }
              if (b.logoCol === i) {
                return '<td class="co"><span class="co-cell">' +
                  logoHTML((b.logos || [])[ri], 'co-logo') + escML(c) + '</span></td>';
              }
              // 셀 안에 링크 묶음이 들어가는 칸 (청구서 양식)
              if (b.headTop && i === 0) return '<td class="hd-row">' + escML(c) + '</td>';
              if (c && c.links) {
                return '<td class="lk"><span class="lk-cell">' + c.links.map(function (l) {
                  return '<a class="lk-chip" href="' + esc(l.url) + '" target="_blank" rel="noopener">' +
                    esc(l.label) + '<svg class="ic-svg" width="12" height="12"><use href="#i-arrow-right"/></svg></a>';
                }).join('') + '</span></td>';
              }
              var cn = [];
              if (b.hi && b.hi[ri] && b.hi[ri].indexOf(i) !== -1) cn.push('is-top');
              if (b.amtCols && b.amtCols.indexOf(i) !== -1) cn.push('amt');
              if (b.keyCol === i) cn.push('key' + (b.keyTone ? ' key--' + b.keyTone : ''));
              var cls = cn.length ? ' class="' + cn.join(' ') + '"' : '';
              return '<td' + cls + '>' + escML(c) + '</td>';
            }).join('') + '</tr>';
          }).join('') +
          '</tbody></table></div>' +
          // 모바일은 같은 데이터를 카드로 세운다 (좁은 화면에서는 표가 숨는다)
          (b.mView ? (b.mView.kind === 'matrix' ? mxHTML(b) : mvHTML(b, bi)) : '');
      }
      return '';
    }).join('');
  }

  /* ===== 화면 ===== */

  var params = new URLSearchParams(location.search);
  var folderId = byId[params.get('folder')] ? params.get('folder') : (TREE[0] || {}).id;

  var all = [];
  Object.keys(LIB.DOCS).forEach(function (k) { all = all.concat(LIB.DOCS[k]); });
  var doc = all.filter(function (d) { return d.id === params.get('doc'); })[0];

  if (!doc) {
    document.querySelector('.doc-head').hidden = true;
    document.getElementById('doc-attachments').hidden = true;
    paintCrumbs(folderId);
    document.getElementById('doc-none').hidden = false;
    return;
  }
  if (doc.folder) folderId = doc.folder;

  document.title = doc.title + ' · 자료실 · BoBi';
  paintCrumbs(folderId, doc.id, doc.title);
  // 모바일은 경로 줄 대신 상단바를 쓴다. 상단바에는 '온 곳', 본문에는 '지금 제목'.
  // 첫화면에서 폴더를 거치지 않고 바로 연 글(from=index)은 첫화면으로 돌아간다 —
  // 들러 본 적 없는 폴더로 내보내지 않는다.
  if (window.setDetailTopbar) {
    var fromIndex = params.get('from') === 'index';
    window.setDetailTopbar(
      fromIndex || !byId[folderId] ? '자료실' : byId[folderId].name,
      fromIndex ? 'index.html' : folderHref(folderId));
  }

  // 모든 게시물은 글이다 — 아이콘은 첨부파일 종류가 아니라 게시물 자체를 나타낸다
  document.getElementById('doc-ic').innerHTML = '<svg class="ic-svg" width="22" height="22"><use href="#i-note"/></svg>';

  document.getElementById('doc-title-text').textContent = doc.title;
  document.getElementById('doc-meta').textContent = doc.date;

  // 첨부파일은 구분선 아래, 본문 위에 칩으로 붙는다 (0~N개, 게시물 본문과는 별개)
  var attachList = document.getElementById('doc-attachments');
  var attachments = doc.attachments || [];
  if (!attachments.length) {
    attachList.hidden = true;
  } else {
    attachList.hidden = false;
    attachList.innerHTML =
      '<div class="at-head">첨부파일 <span>' + attachments.length + '건</span></div>' +
      attachments.map(function (a) {
        var link = a.kind === 'link';
        return '<a class="at-row" href="' + esc(a.url) + '"' +
          (link ? ' target="_blank" rel="noopener"' : ' download') + '>' +
          '<svg class="ic-svg at-ic" width="18" height="18"><use href="#i-file-text"/></svg>' +
          '<span class="at-name">' + esc(a.name || a.ext || '첨부파일') + '</span>' +
          (a.ext ? '<span class="at-ext">' + esc(a.ext) + '</span>' : '') +
          '<svg class="ic-svg at-go" width="16" height="16"><use href="#' +
          (link ? 'i-arrow-up-right' : 'i-download') + '"/></svg></a>';
      }).join('');
  }

  // 게시물 본문 — 모든 게시물이 글/표/카드로 구성된 본문을 가진다
  var isGuide = doc.view === 'guide';
  document.getElementById('doc-preview').innerHTML =
    '<div class="doc-body">' + renderBody(isGuide ? toGuide(doc.body) : doc.body) + '</div>';

  /* ===== 가이드가 아닌 문서의 검색 — 보험사 카드와 표를 한 입력으로 걸러 낸다 ===== */
  if (!isGuide) (function () {
    var body = document.querySelector('.doc-body');
    if (!body) return;

    var bar = document.createElement('div');
    bar.className = 'search-bar doc-search';
    bar.innerHTML = '<div class="sb-field">' +
      '<span class="si-ic"><svg class="ic-svg" width="18" height="18"><use href="#i-search"/></svg></span>' +
      '<label class="sr-only" for="doc-q">이 문서에서 검색</label>' +
      '<input id="doc-q" type="search" autocomplete="off" placeholder="이 문서에서 검색">' +
      '</div>';
    var sub = body.querySelector('.blk-sub');
    body.insertBefore(bar, sub ? sub.nextSibling : body.firstChild);

    var none = document.createElement('p');
    none.className = 'gd-empty';
    none.hidden = true;
    none.textContent = '찾는 내용이 없습니다. 다른 말로 검색해 보세요.';
    body.appendChild(none);

    var cards = [].slice.call(body.querySelectorAll('.ic-card'));
    var rows = [].slice.call(body.querySelectorAll('.blk-table-wrap tbody tr'));
    var wraps = [].slice.call(body.querySelectorAll('.blk-table-wrap'));
    var grids = [].slice.call(body.querySelectorAll('.ic-grid'));
    var counts = [].slice.call(body.querySelectorAll('.ic-count'));
    var tabRows = [].slice.call(body.querySelectorAll('.ic-tabs'));
    var mvBoxes = [].slice.call(body.querySelectorAll('.mv'));
    var mxBoxes = [].slice.call(body.querySelectorAll('.mx'));
    if (!cards.length && !rows.length) { bar.remove(); none.remove(); return; }

    cards.concat(rows).forEach(function (el) {
      el.setAttribute('data-q', (el.textContent || '').replace(/\s+/g, ' ').toLowerCase());
    });

    // 앞 블록이 구분 제목이면 그 제목도 같이 숨긴다
    function headOf(el) {
      var prev = el.previousElementSibling;
      return prev && prev.classList.contains('blk-h') ? prev : null;
    }

    function restoreTabs() {
      tabRows.forEach(function (t) { t.hidden = false; });
      [].forEach.call(body.querySelectorAll('.ic-tab'), function (tb) {
        var key = tb.getAttribute('data-cards') + '-' + tb.getAttribute('data-tab');
        var on = tb.classList.contains('on');
        [].forEach.call(body.querySelectorAll('[data-pane="' + key + '"]'), function (p) { p.hidden = !on; });
      });
    }

    document.getElementById('doc-q').addEventListener('input', function () {
      var q = this.value.trim().toLowerCase();
      var hit = 0;

      if (q) {
        // 검색 중에는 탭을 넘어 전부 뒤진다
        tabRows.forEach(function (t) { t.hidden = true; });
        counts.forEach(function (c) { c.hidden = true; });
        grids.forEach(function (g) { g.hidden = false; });
      } else {
        counts.forEach(function (c) { c.hidden = false; });
        restoreTabs();
      }

      cards.forEach(function (c) {
        var ok = !q || c.getAttribute('data-q').indexOf(q) !== -1;
        c.hidden = !ok;
        if (ok) hit++;
      });
      rows.forEach(function (r) {
        var ok = !q || r.getAttribute('data-q').indexOf(q) !== -1;
        r.hidden = !ok;
        if (ok) hit++;
      });
      // 모바일 카드·구간 보기도 같은 검색어를 받는다 — 표와 같은 데이터다
      mvBoxes.forEach(function (box) { mvApply(box, q); });
      mxBoxes.forEach(function (box) { mxApply(box, q); });

      // 남은 것이 없는 칸과 그 제목은 접는다
      if (q) {
        grids.forEach(function (g) {
          var n = [].filter.call(g.querySelectorAll('.ic-card'), function (c) { return !c.hidden; }).length;
          g.hidden = !n;
        });
      }
      wraps.forEach(function (w) {
        var n = [].filter.call(w.querySelectorAll('tbody tr'), function (r) { return !r.hidden; }).length;
        w.hidden = !!q && !n;
        var h = headOf(w);
        if (h) h.hidden = w.hidden;
      });

      none.hidden = !q || hit > 0;
    });
  })();

  /* 모바일 카드·표 보기 — 보험사 알약. 검색은 위 문서 검색이 함께 건다 */
  (function () {
    var boxes = [].slice.call(document.querySelectorAll('.mv, .mx'));
    if (!boxes.length) return;
    var input = document.getElementById('doc-q');
    function apply(box, q) {
      return box.classList.contains('mx') ? mxApply(box, q) : mvApply(box, q);
    }
    boxes.forEach(function (box) {
      var mx = box.classList.contains('mx');
      // 알약 줄은 가로로 민다 (mx 는 보험사 줄 + 연령 칩 줄)
      [].forEach.call(box.querySelectorAll('.mv-pills, .mx-pills, .mx-bands'), function (row) {
        if (window.bindDragScroll) window.bindDragScroll(row);
      });
      box.addEventListener('click', function (e) {
        var tg = mx && e.target.closest('.mx-tg');
        if (tg) {
          box.setAttribute('data-view', tg.classList.contains('on') ? 'co' : 'best');
          // 보기를 바꾸면 그 보기를 처음부터 본다
          if (input) { input.value = ''; input.dispatchEvent(new Event('input')); }
          else apply(box, '');
          return;
        }
        var p = e.target.closest(mx ? '.pill[data-col]' : '.mv-pills .pill');
        if (!p) return;
        box.setAttribute('data-cur', p.getAttribute(mx ? 'data-col' : 'data-mvg'));
        // 보험사를 고른다는 건 그 보험사를 보겠다는 뜻이다 — 1위 보기는 끈다
        if (mx) box.setAttribute('data-view', 'co');
        // 고르면 그 칸을 처음부터 본다 — 검색어를 비우고 표까지 되돌린다
        if (input) { input.value = ''; input.dispatchEvent(new Event('input')); }
        else boxes.forEach(function (b) { apply(b, ''); });
      });
      apply(box, '');
    });
  })();

  /* 고정 바 — 상단 바에 붙었을 때만 떠 있는 층으로 보이게 한다.
     붙기 전에는 본문 흐름의 한 줄이므로 그림자를 깔지 않는다. */
  (function () {
    var bars = [].slice.call(document.querySelectorAll('.doc-pick'));
    if (!bars.length) return;
    var barTop = 0, tick = false;

    function measure() {
      var tb = document.querySelector('.m-topbar');
      // 상단 바가 없는(=데스크탑) 화면에서는 붙을 일이 없다
      barTop = tb && tb.offsetParent !== null ? tb.getBoundingClientRect().height : -1;
    }
    function paint() {
      tick = false;
      bars.forEach(function (b) {
        b.classList.toggle('is-stuck', barTop >= 0 && b.getBoundingClientRect().top <= barTop + 0.5);
      });
    }
    function onScroll() {
      if (tick) return;
      tick = true;
      window.requestAnimationFrame(paint);
    }

    measure();
    paint();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () { measure(); onScroll(); });
  })();

  // 가이드 — 담보 필터와 검색. 담보는 하나씩 보고, 검색은 담보를 넘어 전체를 뒤진다
  var gd = document.getElementById('gd');
  if (gd) {
    var gdQ = document.getElementById('gd-q');
    var gdItems = [].slice.call(gd.querySelectorAll('.gd-item'));
    var gdGroups = [].slice.call(gd.querySelectorAll('.gd-group'));
    var gdPills = [].slice.call(gd.querySelectorAll('#gd-pills .pill'));
    var gdCount = document.getElementById('gd-count');
    var gdEmpty = gd.querySelector('.gd-empty');
    var gdList = gd.querySelector('.gd-list');
    var gdCat = '0';

    var gdApply = function () {
      var q = (gdQ.value || '').trim().toLowerCase();
      var hit = 0;
      gdClearHits(gdList);
      gdGroups.forEach(function (g) {
        var gc = g.getAttribute('data-cat');
        var n = 0;
        [].forEach.call(g.querySelectorAll('.gd-item'), function (it) {
          // 검색 중이면 담보를 가리지 않는다 — 어느 담보에서 나왔는지는 묶음 제목이 알려 준다
          var ok = q ? it.getAttribute('data-q').indexOf(q) !== -1 : gc === gdCat;
          it.hidden = !ok;
          // 찾은 항목은 펼쳐 두고 검색어 자리를 칠한다 — 한 번 더 누르거나 눈으로 훑지 않게
          if (ok) { n++; if (q) { it.open = true; gdMarkHits(it, q); } }
        });
        g.hidden = !n;
        hit += n;
      });
      gd.classList.toggle('is-searching', !!q);
      // 검색 중에는 고른 담보를 끈다 (지금 보는 것이 담보 하나가 아니므로)
      gdPills.forEach(function (p) {
        p.classList.toggle('on', !q && p.getAttribute('data-cat') === gdCat);
      });
      gdCount.innerHTML = '총 <b>' + hit + '건</b> 표시 중';
      if (!q) {
        // 검색어가 없으면 맨 위 하나만 펼친 처음 상태로 돌아간다
        var first = gdItems.filter(function (it) { return !it.hidden; })[0];
        gdItems.forEach(function (it) { it.open = (it === first); });
      }
      gdEmpty.hidden = hit > 0;
    };

    gdQ.addEventListener('input', gdApply);
    gd.addEventListener('click', function (e) {
      var p = e.target.closest('#gd-pills .pill');
      if (!p) return;
      gdCat = p.getAttribute('data-cat');
      gdQ.value = '';            // 담보를 고르면 그 담보를 처음부터 본다
      gdApply();
    });

    // 필터바를 지금 그려 넣었으니 모바일 바텀시트를 다시 묶는다
    if (window.bindFilterSheet) window.bindFilterSheet();
    if (window.bindDragScroll) window.bindDragScroll(document.getElementById('gd-pills'));
    gdApply();
  }

  // 카드 탭 전환
  document.addEventListener('click', function (e) {
    var cb = e.target.closest('[data-crumb]');
    if (cb) {
      var ci = +cb.getAttribute('data-crumb');
      crumbMenu = crumbMenu === ci ? -1 : ci;
      paintCrumbs(folderId, doc && doc.id, doc && doc.title);
      return;
    }
    if (crumbMenu !== -1 && !e.target.closest('.lib-dd-menu')) {
      crumbMenu = -1;
      paintCrumbs(folderId, doc && doc.id, doc && doc.title);
    }
    var tb = e.target.closest('[data-cards]');
    if (tb) {
      var bi = tb.getAttribute('data-cards'), ti = tb.getAttribute('data-tab');
      [].forEach.call(document.querySelectorAll('[data-cards="' + bi + '"]'), function (b) {
        var on = b === tb;
        b.classList.toggle('on', on);
        b.setAttribute('aria-selected', on);
      });
      [].forEach.call(document.querySelectorAll('[data-pane^="' + bi + '-"]'), function (p) {
        p.hidden = p.getAttribute('data-pane') !== bi + '-' + ti;
      });
      return;
    }
    // 번호 복사
    var cp = e.target.closest('[data-copy]');
    if (cp) {
      var text = cp.getAttribute('data-copy');
      copyText(text).then(function (ok) {
        if (ok) {
          cp.classList.add('done');
          setTimeout(function () { cp.classList.remove('done'); }, 1200);
          toast(text + ' 복사됨');
        } else {
          toast('복사하지 못했습니다. 길게 눌러 직접 복사해 주세요.');
        }
      });
    }
  });

  /* ===== 복사 + 알림 ===== */
  // file:// 이나 http 에서는 navigator.clipboard 를 못 쓴다. 그럴 때는 옛 방식으로 받는다.
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; },
                                                      function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-100px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  var toastEl, toastTimer;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('p');
      toastEl.className = 'copy-toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 1600);
  }
})();
