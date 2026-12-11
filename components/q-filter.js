/* 사전 확인 자료 질문 카드 — 구분(입원·수술·7일 치료·30일 투약 …) 건수 칩을 필터 탭으로.
   .sc-q 안의 근거 표(.sc-gtbl) 각 줄의 구분 배지(.tyc .ty)를 세어 "전체 + 구분별" 칩을 만든다.
   카드에 data-cats="입원,수술" 처럼 적으면 기록이 없는 구분도 0건 칩으로 보여 준다. 구분이 하나뿐이면 만들지 않는다. */
(function (w) {
  var ORDER = ['통원', '검사', '정밀검사', '입원', '수술', '7일 치료', '30일 투약', '투약'];
  var TC = { '통원': 't-op', '검사': 't-ex', '정밀검사': 't-ex', '입원': 't-ip', '수술': 't-sg', '7일 치료': 't-sg', '30일 투약': 't-rx', '투약': 't-rx' };   // 표 구분 배지와 같은 색
  function rank(k) { var i = ORDER.indexOf(k); return i < 0 ? 99 : i; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function chip(k, label, n, tc) {
    return '<button type="button" class="q-flt-chip' + (tc ? ' ' + tc : '') + (k === '' ? ' on' : '') + '" data-cat="' + esc(k) + '"' + (n ? '' : ' disabled')
      + ' aria-pressed="' + (k === '' ? 'true' : 'false') + '">' + esc(label) + '<span class="n">' + n + '건</span></button>';
  }
  function build(q) {
    var tb = q.querySelector('.sc-gtbl tbody'), tx = q.querySelector('.sc-q-tx');
    if (!tb || !tx || q.querySelector('.q-flt')) return;
    var rows = [].slice.call(tb.rows), cnt = {}, tcs = {};
    rows.forEach(function (r) {
      var s = [];
      r.querySelectorAll('.tyc .ty').forEach(function (t) { var k = t.textContent.trim(), m = t.className.match(/\bt-\w+/); if (m) tcs[k] = m[0]; if (s.indexOf(k) < 0) s.push(k); });
      r.setAttribute('data-cats', '|' + s.join('|') + '|');
      s.forEach(function (k) { cnt[k] = (cnt[k] || 0) + 1; });
    });
    (q.getAttribute('data-cats') || '').split(',').forEach(function (k) { k = k.trim(); if (k && !(k in cnt)) cnt[k] = 0; });
    var cats = Object.keys(cnt).sort(function (a, b) { return rank(a) - rank(b); });
    if (cats.length < 2) return;
    var bar = document.createElement('div');
    bar.className = 'q-flt';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', '구분으로 거르기');
    bar.innerHTML = chip('', '전체', rows.length) + cats.map(function (k) { return chip(k, k, cnt[k], tcs[k] || TC[k]); }).join('');
    tx.appendChild(bar);
    var c = q.querySelector('.sc-q-head .sc-cnt'); if (c) c.remove();   // 건수는 '전체' 칩이 대신 보여 준다
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('.q-flt-chip'); if (!b || b.disabled) return;
      var k = b.getAttribute('data-cat');
      bar.querySelectorAll('.q-flt-chip').forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      rows.forEach(function (r) { r.hidden = !!k && r.getAttribute('data-cats').indexOf('|' + k + '|') < 0; });
    });
  }
  // 판정(해당 가능·확인 필요·해당 없음)은 필터 배지와 헷갈리지 않게 알약 대신 아이콘 + 글자
  var STI = { yes: 'i-alert', check: 'i-help-circle', no: 'i-check-circle', unknown: 'i-help-circle', na: 'i-minus-circle' };
  function stIcon(el) {
    if (el.querySelector('svg')) return;
    var k = Object.keys(STI).filter(function (c) { return el.classList.contains(c); })[0]; if (!k) return;
    el.insertAdjacentHTML('afterbegin', '<svg class="ic-svg" width="16" height="16" aria-hidden="true"><use href="#' + STI[k] + '"></use></svg>');
  }
  w.qFilter = function (root) { root = root || document; root.querySelectorAll('.sc-q').forEach(build); root.querySelectorAll('.sc-q-head .sc-st').forEach(stIcon); };
})(window);
