/* 주요 진단코드 — 리포트 메인(main.html)과 진단코드 전체(codes.html)가 함께 쓴다.
   BobiDx.list(from, to)  : 'YYYY-MM-DD' 기간 안에서 이 고객이 받은 진단코드 전부
                            (양방·한방 앞글자 A/B는 떼고 같은 코드로 묶음)
                            정렬: 10대 주요질환 → 진단 건수 많은 순 → 진료일 많은 순
   BobiDx.card(x, q)      : 카드 한 장 HTML (누르면 code.html#코드 — 코드별 진료 모아보기) */
(function(){
  var P = window.BOBI_PATIENT || {};
  var iso = function(s){ return String(s).replace(/\./g, '-'); };
  function esc(t){ return String(t == null ? '' : t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  // 'AE1120' → 'E11.20', 'M81.99*' → 'M81.99'
  function norm(raw){
    var c = String(raw || '').toUpperCase().replace(/\*/g, '').trim();
    if (/^[AB][A-Z]\d/.test(c)) c = c.slice(1);
    c = c.replace(/\./g, '');
    if (!/^[A-Z]\d{2}/.test(c)) return '';
    return c.length > 3 ? c.slice(0, 3) + '.' + c.slice(3) : c;
  }
  // 10대 주요질환 (KCD 범위) — 해당하면 질환명, 아니면 ''
  function top(code){
    var L = code[0], n = parseInt(code.slice(1, 3), 10), f = code.slice(0, 5);
    if (L === 'C') return (n >= 91 && n <= 95) ? '백혈병' : '암';
    if (L === 'I') {
      if (n >= 10 && n <= 15) return '고혈압';
      if (n === 20) return '협심증';
      if (n === 21 || n === 22 || f === 'I25.2') return '심근경색';
      if ((n >= 5 && n <= 8) || (n >= 34 && n <= 39)) return '심장판막증';
      if (n >= 60 && n <= 64) return '뇌졸중';
    }
    if (L === 'K' && (n === 74 || f === 'K70.3')) return '간경화증';
    if (L === 'E' && n >= 10 && n <= 14) return '당뇨병';
    if ((L === 'B' && n >= 20 && n <= 24) || code.slice(0, 3) === 'Z21') return '에이즈·HIV';
    return '';
  }
  // "(양방)제2형 당뇨병(E11.20*)(내과)" → "제2형 당뇨병"
  function name(raw){
    var m = String(raw).match(/^(.*)\(([^()]*)\)$/);
    return (m ? m[1] : raw).replace(/^\((양방|한방)\)/, '').replace(/\([A-Z]\d{2}[0-9.]*\*?\)\s*$/, '').trim();
  }

  function list(from, to){
    var map = {}, inR = function(d){ return (!from || d >= from) && (!to || d <= to); };
    (P.basic || []).forEach(function(r){
      var d = iso(r[0]);
      if (!inR(d) || /약국/.test(r[1]) || r[3] === '$') return;
      var k = norm(r[3]); if (!k) return;
      var x = map[k] || (map[k] = { code: k, name: name(r[2]), top: top(k), n: 0, days: {}, out: 0, first: d, rx: {} });
      x.n++; x.days[d] = 1;
      if (r[4] !== '입원') x.out++;
      if (d < x.first) x.first = d;
    });
    // 입원 — 입원 이력의 주상병코드 기준, 입원일수 합계 / 수술 — 수술 이력의 진단코드 기준 건수
    (P.inpatient || []).forEach(function(r){
      var d = iso(r[0]); if (!inR(d)) return;
      var x = map[norm(r[4])]; if (x) { x.ipN = (x.ipN || 0) + 1; x.ipDays = (x.ipDays || 0) + (parseInt(String(r[2]).replace(/[^0-9]/g, ''), 10) || 0); }
    });
    (P.surgery || []).forEach(function(r){
      var d = iso(r[0]); if (!inR(d)) return;
      var x = map[norm(r[4])]; if (x) x.sgN = (x.sgN || 0) + 1;
    });
    (P.medication || []).forEach(function(r){
      var d = iso(r[0]); if (!inR(d)) return;
      var x = map[norm(r[6])]; if (x) x.rx[d + '|' + r[1]] = 1;
    });
    return Object.keys(map).map(function(k){
      var x = map[k]; x.ipN = x.ipN || 0; x.ipDays = x.ipDays || 0; x.sgN = x.sgN || 0; x.dayN = Object.keys(x.days).length; x.rxN = Object.keys(x.rx).length; return x;
    }).sort(function(a, b){
      return (b.top ? 1 : 0) - (a.top ? 1 : 0) || b.n - a.n || b.dayN - a.dayN || a.code.localeCompare(b.code);
    });
  }

  function hl(t, q){
    t = esc(t); if (!q) return t;
    q.split(/\s+/).filter(Boolean).forEach(function(w){
      var re = new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
      t = t.replace(re, '<mark>$1</mark>');
    });
    return t;
  }
  function stat(k, v, u){ return '<span class="dx-st">' + k + ' ' + (v ? '<b>' + v + '</b>' + u : '<b class="nil">-</b>') + '</span>'; }
  function card(x, q){
    return '<a class="dx-card' + (x.top ? ' top' : '') + '" href="code.html#' + x.code + '" title="' + x.code + ' 진료 모아보기">' +
      '<div class="dx-row">' +
        '<span class="dx-code">' + hl(x.code, q) + '</span>' +
        '<span class="dx-nm"><span class="t">' + hl(x.name, q) + '</span>' + (x.top ? '<span class="dx-top">10대 주요질환 · ' + x.top + '</span>' : '') + '</span>' +
        '<span class="dx-sts">' + stat('외래', x.out, '회') + stat('입원', x.ipDays, '일') + stat('수술', x.sgN, '건') + stat('투약', x.rxN, '건') + '</span>' +
        '<svg class="ic-svg dx-go" width="18" height="18" aria-hidden="true"><use href="#i-arrow-right"/></svg>' +
      '</div>' +
      '<div class="dx-first">최초진단 ' + x.first.replace(/-/g, '.') + ' · 진료일 ' + x.dayN + '일</div>' +
    '</a>';
  }

  window.BobiDx = { norm: norm, top: top, list: list, card: card };
})();
