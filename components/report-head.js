/* ============================================================
   진료기록 리포트 공통 머리 — 고객 머리줄 + 최상단 탭 + (사전확인자료) 하위 칩·안내
   쓰는 법: <div class="rh-host" data-tab="precheck" data-sub="healthcheck"></div>
            <script src="../../components/report-head.js"></script>  (injectShell 보다 먼저)
   data-tab: report | precheck | records | car
   data-sub: (사전확인자료 하위) healthcheck | simplecheck
   페이지 안의 [data-rh-action] 요소는 탭 줄 오른쪽으로 옮겨진다.
   스타일은 styles/report-head.css
   ============================================================ */
(function () {
  var host = document.querySelector('.rh-host');
  if (!host) return;
  var P = (window.BOBI_PATIENT && window.BOBI_PATIENT.profile) || {};
  var name = P.name || '홍길동';
  var tab = host.dataset.tab || 'report';
  var sub = host.dataset.sub || '';

  var TABS = [
    { key: 'report',   label: '리포트',       href: 'main.html',        icon: 'i-file-text' },
    { key: 'precheck', label: '사전확인자료', short: '사전확인', href: 'healthcheck.html', icon: 'i-shield' },
    { key: 'records',  label: '전체진료기록', short: '전체기록', href: 'records.html',     icon: 'i-layers' },
    { key: 'car',      label: '교통사고',     href: 'main.html#car',    icon: 'i-car', cls: ' car' }
  ];
  var SUBS = [
    { key: 'healthcheck', label: '표준체 일반심사', href: 'healthcheck.html' },
    { key: 'simplecheck', label: '유병자 간편심사',  href: 'simplecheck.html' },
    { key: 'medsummary',  label: '장기투약',         href: 'medsummary.html' }
  ];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ago() {
    var q = (P.queriedAt || '').replace(/\./g, '-'), t = (P.to || '').replace(/\./g, '-');
    if (!q || !t) return '';
    var d = Math.round((new Date(t) - new Date(q)) / 86400000);
    return d > 0 ? d + '일 전 기준' : '오늘 기준';
  }

  var head = ''
    + '<div class="rep-head">'
    +   '<div class="rep-id">'
    +     '<a class="patient-avatar" href="../customer/detail.html" data-name="' + esc(name) + '" aria-label="' + esc(name) + '님 상세정보 보기"></a>'
    +     '<div class="rep-id-body">'
    +       '<h1><a class="cust-link" href="../customer/detail.html" title="고객 상세정보 보기">' + esc(name) + '님</a>의 진료기록 리포트</h1>'
    +       '<button class="rep-toggle" type="button" aria-expanded="false"><span>고객 정보</span><svg class="ic-svg" width="14" height="14"><use href="#i-chevron-down"/></svg></button>'
    +       '<div class="rep-meta">'
    +         '<span>성별 <b>' + esc(P.gender || '') + '</b></span>'
    +         '<span>생년월일 <b>' + esc(P.birth || '') + '</b> (만 ' + esc(P.age || '') + '세)</span>'
    +         '<span>보험나이 <b>' + esc(P.insAge || '') + '세</b></span>'
    +         '<span>연락처 <b>' + esc(P.phone || '') + '</b></span>'
    +         '<span>지역 <b>' + esc(P.region || '') + '</b></span>'
    +       '</div>'
    +     '</div>'
    +   '</div>'
    +   '<div class="rep-head-right">'
    +     '<a class="rep-refetch-btn" href="new.html"><svg class="ic-svg" width="14" height="14"><use href="#i-rotate-ccw"/></svg> 오늘 기준 재조회</a>'
    +     '<div class="rep-asof">조회일자<br /><b style="color:var(--ink);font-size:var(--fs-option)">' + esc(P.queriedAt || '') + '</b><span class="rep-asof-ago">' + ago() + '</span></div>'
    +     '<div class="menu-popover">'
    +       '<button class="menu-trigger" type="button" aria-expanded="false" aria-haspopup="true" aria-label="더보기"><svg class="ic-svg" width="20" height="20"><use href="#i-more-vertical"/></svg></button>'
    +       '<div class="menu-list" hidden role="menu">'
    +         '<button class="menu-item danger" type="button" role="menuitem" data-act="delete"><svg class="ic-svg" width="16" height="16"><use href="#i-trash"/></svg> 삭제</button>'
    +         '<button class="menu-item" type="button" role="menuitem" data-act="print"><svg class="ic-svg" width="16" height="16"><use href="#i-printer"/></svg> 리포트 출력하기</button>'
    +         '<button class="menu-item" type="button" role="menuitem" data-act="send"><svg class="ic-svg" width="16" height="16"><use href="#i-send"/></svg> 리포트 전송하기</button>'
    +       '</div>'
    +     '</div>'
    +   '</div>'
    + '</div>';

  var tabs = '<nav class="rtabs" aria-label="진료기록 보기"><div class="rtabs-top" role="tablist">'
    + TABS.map(function (t) {
        var on = t.key === tab;
        return '<a class="rtabs-t' + (t.cls || '') + (on ? ' on' : '') + '" role="tab" aria-selected="' + on + '" href="' + t.href + '">'
          + '<svg class="ic-svg" width="18" height="18" aria-hidden="true"><use href="#' + t.icon + '"/></svg>' + (t.short ? '<span class="t-l">' + t.label + '</span><span class="t-s">' + t.short + '</span>' : t.label) + '</a>';
      }).join('')
    + '</div><div class="rtabs-actions"></div>';
  if (tab === 'precheck') {
    tabs += '<div class="rtabs-sub" role="tablist">' + SUBS.map(function (s) {
      var on = s.key === sub;
      return '<a class="rtabs-c' + (on ? ' on' : '') + '" role="tab" aria-selected="' + on + '"' + (on ? ' aria-current="page"' : '') + ' href="' + s.href + '">' + s.label + '</a>';
    }).join('') + '</div>'
      + '<div class="rp-tab-notice"><ul>'
      + '<li><b>건강보험 급여 진료</b>만 나와요. 비급여 진료와 부진단은 확인되지 않아요.</li>'
      + '<li>참고용이에요. 최종 가입 여부는 <b>보험사 심사</b>로 정해져요.</li></ul></div>';
  }
  tabs += '</nav>';
  host.innerHTML = head + tabs;

  // 페이지의 버튼(알릴의무 보기 · 진단코드 검색 등)을 탭 줄 오른쪽으로
  // 버튼이 이 스크립트보다 뒤에 있을 수 있어 문서를 다 읽은 뒤에도 한 번 더 옮긴다
  var slot = host.querySelector('.rtabs-actions');
  function moveActions() {
    document.querySelectorAll('[data-rh-action]').forEach(function (el) { if (el.parentNode !== slot) slot.appendChild(el); });
    slot.hidden = !slot.children.length;
  }
  moveActions();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', moveActions);

  // 고른 하위 칩이 보이게 가로 스크롤
  var onChip = host.querySelector('.rtabs-sub .on');
  if (onChip) { var row = onChip.parentNode; if (row.scrollWidth > row.clientWidth) row.scrollLeft = Math.max(0, onChip.offsetLeft - 16); }

  // 고객 정보 접기/펼치기 (모바일)
  var tg = host.querySelector('.rep-toggle'), rh = host.querySelector('.rep-head');
  tg.addEventListener('click', function () {
    var open = rh.classList.toggle('is-expanded');
    tg.setAttribute('aria-expanded', String(open));
    tg.querySelector('span').textContent = open ? '고객 정보 접기' : '고객 정보';
  });

  // 더보기 메뉴
  var mb = host.querySelector('.menu-trigger'), ml = host.querySelector('.menu-list');
  function closeMenu() { ml.hidden = true; mb.setAttribute('aria-expanded', 'false'); }
  mb.addEventListener('click', function (e) { e.stopPropagation(); ml.hidden = !ml.hidden; mb.setAttribute('aria-expanded', String(!ml.hidden)); });
  document.addEventListener('click', function (e) { if (!ml.hidden && !mb.parentNode.contains(e.target)) closeMenu(); });
  ml.addEventListener('click', function (e) {
    var it = e.target.closest('[data-act]'); if (!it) return;
    closeMenu();
    if (it.dataset.act === 'print') window.print();
    else if (it.dataset.act === 'send') alert('고객에게 리포트 링크를 보냈어요. (데모)');
    else if (confirm('이 리포트를 삭제하시겠습니까?')) alert('데모에서는 삭제할 수 없어요.');
  });
})();

// 탭(1차·2차) 이동은 방문 기록에 쌓지 않음 — 브라우저 뒤로가기는 탭이 아니라 이전 화면으로
document.addEventListener('click', function (e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  var a = e.target.closest && e.target.closest('.rtabs-top a[href], .rtabs-sub a[href]');
  if (!a || a.target === '_blank') return;
  e.preventDefault();
  location.replace(a.href);
});
