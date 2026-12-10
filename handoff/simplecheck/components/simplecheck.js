/* ============================================================
   유병자 간편심사(3.N.5) — 질문 카드 그리기 공용 모듈
   - pages/report/simplecheck.html        실제 화면
   - pages/report/simplecheck-states.html 상태 정의서 (모든 경우를 한 장에)
   두 화면이 같은 함수로 그려서 모양·문구가 어긋나지 않게 한다.

   질문 문구는 운영 charts/simplecheck.php 와 같음 (2026-12-09 확인)
     1번  최근 3개월 이내 입원·수술·추가검사(재검사) 소견        — 모든 유형 같음
     2번  최근 N년 이내 질병·상해로 입원 또는 수술               — 3.N.5 의 N (3.0.5는 질문 없음)
     3번  최근 5년 이내 암 / 암·심장·뇌·간·신장 진단·입원·수술   — 범위는 화면에서 선택

   판정 배지
     yes   해당 가능  기간 안에 근거 기록이 있음
     check 확인 필요  기록만으로 단정할 수 없음 (1번 소견, 진료기록 5년보다 긴 2번 질문)
     no    해당 없음  기간 안에 근거 기록이 없음
     na    질문 없음  그 유형에 질문이 없음 (3.0.5의 2번)
   ============================================================ */
(function (root) {
  var SC = {};
  SC.BASE = '2026.12.04';      // 기준일 (진료기록 조회 기준)
  SC.DATA_YEARS = 5;           // 심평원 진료기록은 최대 5년치
  SC.TYPES = [0, 1, 2, 3, 4, 5, 10];
  SC.SCOPE = {
    cancer: { key: 'cancer', label: '암', keep: ['암'] },
    wide:   { key: 'wide',   label: '암·심장·뇌·간·신장', keep: ['암', '심장', '뇌', '간', '신장'] }
  };

  /* ----- 데모 고객 근거 기록 (진료일 · 의료기관 · 구분 · 진단코드 · 진단명 · 진료내용/수술명) ----- */
  // 1번: 최근 3개월 진료
  SC.Q1 = [
    ['2026.09.22', '한솔병원', '통원', 'M81.99', '(양방)상세불명의 골다공증, 상세불명 부분', '주사 유드론주, 생리식염수'],
    ['2026.09.07', '예미담치과의원', '통원', 'K04.01', '(양방)비가역적 치수염', '처치 가압근관충전'],
    ['2026.09.04', '윤당내과의원', '통원', 'E11.20, N08.3*', '(양방)초기 당뇨병성 신장병증을 동반한 2형 당뇨병', ''],
    ['2026.09.04', '예미담치과의원', '통원', 'K04.01', '(양방)비가역적 치수염', '처치 근관세척']
  ];
  // 2번: 입원·수술 한 건씩 (최근 → 과거). 같은 날 수술이 여럿이면 수술명을 | 로 나눈다
  SC.Q2 = [
    ['2026.07.23', '예미담치과의원', '수술', 'K04.01', '(양방)비가역적 치수염', '근관성형[1근관1회당]'],
    ['2026.07.20', '예미담치과의원', '수술', 'K04.01', '(양방)비가역적 치수염', '근관성형[1근관1회당]'],
    ['2026.06.25', '예미담치과의원', '수술', 'K04.01', '(양방)비가역적 치수염', '근관성형[1근관1회당]'],
    ['2026.06.18', '예미담치과의원', '수술', 'K04.01', '(양방)비가역적 치수염', '근관성형[1근관1회당]'],
    ['2025.05.23', '한솔병원', '수술', 'S92.50', '(양방)기타 발가락의 골절, 폐쇄성', '체내고정용금속제거술-골에삽입한금속핀이나 금속정등을근막절개없이 간단히제거한경우'],
    ['2025.04.16', '한솔병원', '입원', 'S92.50', '(양방)기타 발가락의 골절, 폐쇄성', '10일'],
    ['2025.04.16', '한솔병원', '수술', 'S92.50', '(양방)기타 발가락의 골절, 폐쇄성', '사지골절정복술[복잡골절포함]-closed pinning[중수골,중족골,지골]'],
    ['2025.01.17', '한솔병원', '수술', 'S22.460', '(양방)제1늑골을 침범하지 않은 다발골절, 폐쇄성', '늑골골절 비관혈적정복술'],
    ['2024.11.11', '한솔병원', '수술', 'M79.54', '(양방)연조직내의 잔류이물, 손', '피부 및 피하조직, 근육내 이물제거술[봉침, 파편 등]-기타'],
    ['2024.08.30', '예미담치과의원', '수술', 'K04.01', '(양방)비가역적 치수염', '근관성형[1근관1회당]'],
    ['2024.08.29', '365상쾌한속연합내과의원', '수술', 'E78.5', '(양방)상세불명의 고지질혈증', '결장경하 종양 수술-점막절제술 및 점막하종양절제술|결장경하 종양 수술-폴립 절제술'],
    ['2024.08.23', '예미담치과의원', '수술', 'K04.01', '(양방)비가역적 치수염', '근관성형[1근관1회당]'],
    ['2022.02.16', '예미담치과의원', '수술', 'K02.1', '(양방)상아질의 우식', '근관성형[1근관1회당]'],
    ['2022.02.08', '예미담치과의원', '수술', 'K02.1', '(양방)상아질의 우식', '근관성형[1근관1회당]']
  ];
  // 3번: 최근 5년 주진단코드 진료 중 질환 범위에 드는 것 (마지막 칸 = 질환 분류)
  SC.Q3 = [
    ['2026.08.28', '한국건강관리협회+건강증진의원', '통원', 'K76.0', '(양방)달리 분류되지 않은 지방(변화성)간', '간']
  ];

  /* ----- 도우미 ----- */
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function uniq(a) { var o = []; a.forEach(function (v) { if (o.indexOf(v) < 0) o.push(v); }); return o; }
  function more(list, max, unit) { return list.length > max ? list.slice(0, max).join(', ') + ' 외 ' + (list.length - max) + unit : list.join(', '); }
  function since(years) { var p = SC.BASE.split('.'); return (+p[0] - years) + '.' + p[1] + '.' + p[2]; }
  function cdLinks(codes) {
    return codes.map(function (c) { var k = c.replace(/\*/g, '').trim(); return '<a class="cd-ln" href="code.html#' + k + '" title="' + k + ' 진료 모아보기">' + esc(c) + '</a>'; }).join(', ');
  }
  function code3(c) { return c.split(',')[0].split('.')[0].trim(); }
  var TYC = { '입원': 't-ip', '수술': 't-sg', '통원': 't-op' };
  SC.STATUS = { yes: '해당 가능', check: '확인 필요', no: '해당 없음', na: '질문 없음' };

  function head(no, h3, cnt, st) {
    return '<div class="sc-q-head"><span class="sc-q-no">' + no + '</span><div class="sc-q-tx"><h3>' + h3 + '</h3></div>'
      + (cnt ? '<span class="sc-cnt">' + cnt + '건</span>' : '')
      + '<span class="sc-st ' + st + '">' + SC.STATUS[st] + '</span></div>';
  }
  function table(lastTh, body) {
    return '<table class="sc-tbl sc-gtbl"><colgroup><col class="g-pd"><col class="g-cd"><col class="g-ty"><col class="g-hp"><col></colgroup>'
      + '<thead><tr><th>진료일</th><th>진단코드</th><th>구분</th><th>의료기관</th><th>' + lastTh + '</th></tr></thead><tbody>' + body + '</tbody></table>';
  }
  function row(date, codes, type, hosp, cell) {
    return '<tr><td class="pdc"><span class="pd">' + date + '</span></td><td class="cd">' + cdLinks(codes) + '</td>'
      + '<td class="tyc"><span class="ty ' + TYC[type] + '">' + type + '</span></td><td class="hpc"><b class="hp">' + esc(hosp) + '</b></td><td class="itc">' + cell + '</td></tr>';
  }
  // 진단명 아래 둘째 줄 — 앞에 이름표(주사·처치·수술·범위)를 붙여 진단명이 줄바꿈된 것처럼 보이지 않게
  function subLine(label, text) { return '<span class="sub"><b>' + esc(label) + '</b>' + esc(text) + '</span>'; }
  function empty(t) { return '<p class="sc-empty">' + t + '</p>'; }

  /* ----- 기록 고르기 ----- */
  SC.rowsQ2 = function (n) { var f = since(n); return SC.Q2.filter(function (r) { return r[0] > f; }); };
  SC.rowsQ3 = function (scope) { var s = SC.SCOPE[scope], f = since(5); return SC.Q3.filter(function (r) { return s.keep.indexOf(r[5]) >= 0 && r[0] > f; }); };

  /* ----- 1번: 3개월 소견 ----- */
  SC.q1 = function (rows) {
    var h3 = '최근 <b>3개월</b> 이내에 의사로부터 <b>입원·수술·추가검사(재검사)가 필요하다는 소견</b>을 받은 적이 있나요?';
    var q = '1) 최근 3개월 이내에 의사로부터 입원·수술·추가검사(재검사)가 필요하다는 소견을 받은 적이 있나요?\n';
    if (!rows.length) return { state: 'no', html: head(1, h3, 0, 'no') + empty('최근 3개월 안에 진료 기록이 없어요.'), text: q + '   → 해당 없음 · 최근 3개월 안에 진료 기록이 없습니다.' };
    return {
      state: 'check',
      html: head(1, h3, rows.length, 'check') + table('진단명 · 진료내용', rows.map(function (r) {
        return row(r[0], r[3].split(', '), r[2], r[1], esc(r[4]) + (r[5] ? subLine(r[5].split(' ')[0], r[5].slice(r[5].indexOf(' ') + 1)) : ''));
      }).join('')),
      text: q + '   → 확인 필요 · 최근 3개월 안에 진료·정밀검사 기록이 있습니다. 이때 입원·수술·추가검사가 필요하다는 말을 들었는지 고객에게 확인해 주세요.\n'
        + rows.slice().reverse().map(function (r) { return '   - ' + r[0] + ' 외래 ' + r[1] + ' / ' + r[4] + '(' + code3(r[3]) + ')'; }).join('\n')
    };
  };

  /* ----- 2번: N년 입원·수술 ----- */
  SC.q2 = function (n, rows) {
    if (n === 0) return {
      state: 'na',
      html: head(2, '(3.0.5 — 입원·수술 질문 없음)', 0, 'na') + empty('3.0.5 상품은 이 질문이 없어요.'),
      text: '2) (3.0.5 — 입원·수술 질문 없음)\n   → 질문 없음 · 3.0.5 상품은 이 질문이 없습니다.'
    };
    var h3 = '최근 <b>' + n + '년</b> 이내에 질병이나 상해로 <b>입원 또는 수술</b>을 받은 적이 있나요?';
    var q = '2) 최근 ' + n + '년 이내에 질병이나 상해로 입원 또는 수술을 받은 적이 있나요?\n';
    var D = SC.DATA_YEARS;
    if (!rows.length && n > D) return {   // 진료기록(5년)보다 긴 질문 — 기록이 없어도 단정하지 않는다
      state: 'check',
      html: head(2, h3, 0, 'check') + empty('진료기록은 최근 ' + D + '년치만 있어요. ' + D + '~' + n + '년 전 입원·수술은 고객에게 직접 확인해 주세요.'),
      text: q + '   → 확인 필요 · 최근 ' + D + '년 안에는 입원·수술 기록이 없습니다. ' + D + '~' + n + '년 전 입원·수술은 고객에게 확인해 주세요.'
    };
    if (!rows.length) return {
      state: 'no',
      html: head(2, h3, 0, 'no') + empty('최근 ' + n + '년 안에 입원·수술 기록이 없어요.'),
      text: q + '   → 해당 없음 · 최근 ' + n + '년 안에 입원·수술 기록이 없습니다.'
    };
    // 같은 의료기관 · 같은 구분(입원/수술)은 한 줄로 묶는다. 최근 진료가 있는 묶음부터.
    var g = {}, order = [];
    rows.forEach(function (r) { var k = r[1] + '|' + r[2]; if (!g[k]) { g[k] = []; order.push(k); } g[k].push(r); });
    var body = order.map(function (k) {
      var L = g[k], first = L[L.length - 1][0], last = L[0][0], cnt = {};
      L.forEach(function (r) { cnt[r[3]] = (cnt[r[3]] || 0) + 1; });
      var codes = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; });   // 많이 나온 코드부터
      var names = uniq(L.map(function (r) { return r[4]; }));
      var sub = L[0][2] === '입원'
        ? '<span class="note">' + esc(L.map(function (r) { return r[5]; }).join(', ')) + '</span>'
        : subLine('수술', more(uniq([].concat.apply([], L.map(function (r) { return r[5].split('|'); }))), 2, '건'));
      var range = L.length > 1 ? '<span class="note">' + first + ' ~ ' + last + ' · ' + L.length + '건</span>' : '';
      return row(first, codes, L[0][2], L[0][1], esc(more(names, 2, '종')) + sub + range);
    }).join('');
    return {
      state: 'yes',
      html: head(2, h3, rows.length, 'yes') + table('진단명 · 수술명', body),
      text: q + '   → 해당 가능 · 최근 ' + n + '년 안에 입원·수술 기록이 ' + rows.length + '건 있습니다.\n'
        + rows.slice().reverse().map(function (r) { return '   - ' + r[0] + ' ' + r[2] + ' ' + r[1] + ' / ' + r[4] + '(' + code3(r[3]) + ') · ' + r[5].split('|').join(', '); }).join('\n')
    };
  };

  /* ----- 3번: 5년 암 / 암·심장·뇌·간·신장 ----- */
  SC.q3 = function (scope, rows) {
    var lab = SC.SCOPE[scope].label;
    var h3 = '최근 <b>5년</b> 이내에 <b>' + lab + '</b>으로 진단·입원·수술을 받은 적이 있나요?';
    var q = '3) 최근 5년 이내에 ' + lab + '으로 진단·입원·수술을 받은 적이 있나요?\n';
    if (!rows.length) return {
      state: 'no',
      html: head(3, h3, 0, 'no') + empty('최근 5년 안에 ' + lab + ' 관련 진단코드로 남은 진료가 없어요.'),
      text: q + '   → 해당 없음 · 최근 5년 안에 ' + lab + ' 관련 진단코드 진료가 없습니다.'
    };
    return {
      state: 'yes',
      html: head(3, h3, rows.length, 'yes') + table('진단명', rows.map(function (r) {
        return row(r[0], r[3].split(', '), r[2], r[1], esc(r[4]) + subLine('범위', r[5] + ' 질환'));
      }).join('')),
      text: q + '   → 해당 가능 · 최근 5년 안에 ' + lab + ' 관련 진단코드 진료가 ' + rows.length + '건 있습니다.\n'
        + rows.map(function (r) { return '   - ' + r[0] + ' ' + (r[2] === '통원' ? '외래' : r[2]) + ' ' + r[1] + ' / ' + r[4] + '(' + code3(r[3]) + ')'; }).join('\n')
    };
  };

  /* ----- 요약 텍스트 (알릴의무 텍스트 확인하기) ----- */
  SC.copyText = function (n, name, parts) {
    return '[간편심사 3.' + n + '.5 사전 확인] ' + name + ' 님\n'
      + '자료: 진료기록 리포트 2021.12.03 ~ 2026.12.03 (심평원)\n'
      + parts.map(function (p) { return p.text; }).join('\n') + '\n'
      + '※ 참고용입니다. 질문 문구는 보험사·상품마다 다르며 최종 가입 여부는 보험사 심사로 정해집니다.';
  };

  root.SC = SC;
})(window);
