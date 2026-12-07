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

  var byId = {};
  (function walk(nodes) {
    nodes.forEach(function (n) {
      byId[n.id] = n;
      if (n.kids) walk(n.kids);
    });
  })(TREE);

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

  function cardsHTML(b, bi) {
    var tabs = b.tabs || [];
    var nav = tabs.length > 1
      ? '<div class="ic-tabs" role="tablist">' + tabs.map(function (t, i) {
          return '<button type="button" role="tab" class="ic-tab' + (i === 0 ? ' on' : '') +
            '" aria-selected="' + (i === 0) + '" data-cards="' + bi + '" data-tab="' + i + '">' + esc(t.label) + '</button>';
        }).join('') + '</div>'
      : '';
    var cols = b.cols ? ' ic-grid--' + b.cols : '';
    var panes = tabs.map(function (t, i) {
      return '<div class="ic-grid' + cols + '" data-pane="' + bi + '-' + i + '"' + (i === 0 ? '' : ' hidden') + '>' +
        t.items.map(cardHTML).join('') + '</div>';
    }).join('');
    return '<div class="blk-cards">' + nav + panes + '</div>';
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

  // 카드 안의 칸 — 네 칸 모두 같은 제목 레벨(아이콘 + 본문 굵게)에 같은 간격
  function gdSecHTML(icon, title, inner, full) {
    return '<section class="gd-sec' + (full ? ' gd-sec--full' : '') + '">' +
      '<h4 class="gd-sh"><svg class="ic-svg" width="16" height="16"><use href="#' + icon + '"/></svg>' +
      esc(title) + '</h4>' + inner + '</section>';
  }

  function gdItemHTML(row, head, cat, open) {
    var base = gdBase(row[1]);
    var extra = gdLines(row[2]);
    var issuer = String(row[3] || '').trim();
    var notes = gdLines(row[4]);
    // 검색은 그 행의 모든 칸을 본다 (담보 이름 포함)
    var q = (cat + ' ' + row.join(' ')).replace(/\s+/g, ' ').toLowerCase();

    var baseHTML = base.map(function (b) {
      if (b.sub) return '<li class="gd-li-sub">' + gdEm(escML(b.text)) + '</li>';
      return '<li><svg class="ic-svg gd-ck" width="16" height="16"><use href="#i-check-circle"/></svg>' +
        '<span>' + gdEm(escML(b.text)) + '</span></li>';
    }).join('');

    var body =
      gdSecHTML('i-file-text', head[1] || '기본 필요서류',
        '<ul class="gd-ul gd-ul--base">' + baseHTML + '</ul>', !extra.length) +
      (extra.length
        ? gdSecHTML('i-plus', head[2] || '추가·대체 서류',
            '<ul class="gd-ul gd-ul--dot">' + gdListHTML(extra) + '</ul>')
        : '') +
      (issuer
        ? gdSecHTML('i-map-pin', head[3] || '발급처',
            '<p class="gd-val">' + escML(issuer) + '</p>', true)
        : '') +
      (notes.length
        ? gdSecHTML('i-alert', head[4] || '유의사항',
            '<div class="gd-note"><ul class="gd-ul gd-ul--dot">' + gdListHTML(notes) + '</ul></div>', true)
        : '');

    return '<details class="gd-item" data-q="' + esc(q) + '"' + (open ? ' open' : '') + '>' +
      '<summary class="gd-sum">' +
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
          return gdItemHTML(r, c.head, c.name, i === 0 && ri === 0);
        }).join('') + '</section>';
    }).join('');

    // 검색바 · 필터바는 목록 화면과 같은 묶음 (styles/searchbar.css · 모바일은 바텀시트)
    return '<div class="gd" id="gd">' +
      '<div class="search-bar">' +
        '<div class="sb-field">' +
          '<span class="si-ic"><svg class="ic-svg" width="18" height="18"><use href="#i-search"/></svg></span>' +
          '<label class="sr-only" for="gd-q">청구서류 검색</label>' +
          '<input id="gd-q" type="search" autocomplete="off" ' +
            'placeholder="상황·담보·서류명으로 검색 (예: 골절, 임플란트, 진단서)">' +
        '</div>' +
        // 담보 버튼은 모바일에서만 보인다 (데스크탑은 아래 필터바가 늘 펼쳐져 있다)
        '<button class="filter-trigger" id="filter-trigger" type="button" ' +
          'aria-expanded="false" aria-controls="filter-sheet" aria-label="담보 선택">' +
          '<svg class="ic-svg" width="14" height="14"><use href="#i-filter"/></svg>' +
          '<span id="filter-label">담보</span>' +
          '<svg class="ic-svg" width="12" height="12"><use href="#i-chevron-down"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="filter-bar" id="filter-sheet">' +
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
        cats.push({ name: b.text, count: b.count, head: tb.head || [], rows: tb.rows || [] });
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
          '"><table><thead>' + thead + '</thead><tbody>' +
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
          '</tbody></table></div>';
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
    document.getElementById('doc-back').href = folderHref(folderId);
    document.getElementById('doc-none').hidden = false;
    return;
  }
  if (doc.folder) folderId = doc.folder;

  document.title = doc.title + ' · 자료실 · BoBi';
  document.getElementById('doc-back').href = folderHref(folderId);

  // 모든 게시물은 글이다 — 아이콘은 첨부파일 종류가 아니라 게시물 자체를 나타낸다
  document.getElementById('doc-ic').innerHTML = '<svg class="ic-svg" width="22" height="22"><use href="#i-note"/></svg>';

  document.getElementById('doc-new').hidden = !doc.isNew;
  document.getElementById('doc-title-text').textContent = doc.title;
  document.getElementById('doc-meta').textContent = doc.date + ' · 조회 ' + doc.views;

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
    gdApply();
  }

  // 카드 탭 전환
  document.addEventListener('click', function (e) {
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
    if (cp && navigator.clipboard) {
      navigator.clipboard.writeText(cp.getAttribute('data-copy'));
      cp.classList.add('done');
      setTimeout(function () { cp.classList.remove('done'); }, 1200);
    }
  });
})();
