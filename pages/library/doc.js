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
  document.getElementById('doc-preview').innerHTML = '<div class="doc-body">' + renderBody(doc.body) + '</div>';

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
