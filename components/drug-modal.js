// ===== 의약품 정보 창 — 어느 화면이든 <button class="rx-nm" data-drug="약품명" [data-cat="분류"]> 를 누르면 연다 =====
// 짝 CSS: styles/drug-modal.css · 아이콘(#i-x, #i-pill, #i-arrow-up-right)은 layout.js 아이콘 세트
(function(){
  // 데모: 운영에서는 식약처 의약품안전나라 정보를 불러온다. 여기엔 화면 시안용으로 한 개만 넣어 둠
  var INFO = {
    '에어페낙정': { maker:'(주)동구바이오제약', kind:'전문의약품', cls:'해열.진통.소염제', ingr:'아세클로페낙', shape:'흰색의 원형 필름코팅정제',
      eff:'류마티스관절염, 강직척추염, 골관절염(퇴행관절염) 및 견갑상완골의 관절주위염, 치통, 외상 후 생기는 염증, 요통, 좌골통, 비관절성 류머티즘으로 인한 통증' }
  };
  var RX = (window.BOBI_PATIENT && window.BOBI_PATIENT.rx) || [];
  function base(n){ return String(n).split('_(')[0].replace(/\(.*$/, '').trim(); }
  function esc(t){ return String(t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  var dg = document.createElement('div'); dg.className = 'dg'; dg.hidden = true;
  dg.setAttribute('role', 'dialog'); dg.setAttribute('aria-modal', 'true'); dg.setAttribute('aria-labelledby', 'dg-title');
  document.body.appendChild(dg);
  var last = null;

  function open(btn){
    var name = btn.dataset.drug, key = base(name), info = INFO[key] || {};
    var rows = RX.filter(function(r){ return base(r[2]) === key; });
    var full = rows[0] ? rows[0][2] : name, ingr = info.ingr || ((full.split('_(')[0].match(/\(([^)]+)\)/) || [])[1]) || (rows[0] ? rows[0][3].replace(/\+/g, ' ') : '');
    var dates = rows.map(function(r){ return r[0]; }).sort(), cls = info.cls || btn.dataset.cat || '';
    var title = key + (ingr ? '(' + ingr + ')' : '');
    var meta = '';
    if (ingr) meta += '<li>주성분<b>' + esc(ingr) + '</b></li>';
    if (info.shape) meta += '<li>모양<b>' + esc(info.shape) + '</b></li>';
    if (rows.length) meta += '<li>이 고객 처방<b>' + rows.length + '번 · ' + dates[0] + (dates.length > 1 ? ' ~ ' + dates[dates.length - 1] : '') + '</b></li>';
    var badges = (info.kind ? '<span class="dg-b ' + (info.kind === '전문의약품' ? 'pro' : 'otc') + '">' + esc(info.kind) + '</span>' : '') + (cls ? '<span class="dg-b">' + esc(cls) + '</span>' : '');
    var q = encodeURIComponent(key);
    dg.innerHTML = '<div class="dg-panel">'
      + '<div class="dg-head"><div><h3 id="dg-title">' + esc(title) + '</h3>' + (info.maker ? '<p>' + esc(info.maker) + '</p>' : '') + '</div>'
      + '<button class="dg-x" type="button" aria-label="닫기"><svg class="ic-svg" width="20" height="20"><use href="#i-x"/></svg></button></div>'
      + '<div class="dg-body"><div class="dg-top"><div class="dg-img"><svg class="ic-svg" width="36" height="36" aria-hidden="true"><use href="#i-pill"/></svg></div>'
      + '<div>' + (badges ? '<div class="dg-badges">' + badges + '</div>' : '') + '<ul class="dg-meta">' + meta + '</ul></div></div>'
      + '<div class="dg-tabs" role="tablist"><button class="dg-tab on" type="button" role="tab" aria-selected="true" data-k="eff">효능·효과</button><button class="dg-tab" type="button" role="tab" aria-selected="false" data-k="use">용법·용량</button><button class="dg-tab" type="button" role="tab" aria-selected="false" data-k="warn">주의사항</button></div>'
      + '<div class="dg-pane" role="tabpanel"></div></div>'
      + '<div class="dg-foot"><span>출처: 식품의약품안전처 의약품안전나라</span><div class="dg-links">'
      + '<a href="https://nedrug.mfds.go.kr/searchDrug?itemName=' + q + '" target="_blank" rel="noopener">의약품안전나라 원문<svg class="ic-svg" width="14" height="14"><use href="#i-arrow-up-right"/></svg></a>'
      + '<a href="https://www.health.kr/searchDrug/search_total_result.asp?search_value=' + q + '" target="_blank" rel="noopener">약학정보원에서 찾기<svg class="ic-svg" width="14" height="14"><use href="#i-arrow-up-right"/></svg></a>'
      + '</div></div></div>';
    var pane = dg.querySelector('.dg-pane');
    function show(k){
      dg.querySelectorAll('.dg-tab').forEach(function(t){ var on = t.dataset.k === k; t.classList.toggle('on', on); t.setAttribute('aria-selected', on); });
      var v = info[k]; pane.classList.toggle('empty', !v);
      pane.textContent = v || '시안 화면이라 이 약의 정보는 넣지 않았어요. 운영에서는 의약품안전나라 정보를 불러와 보여줘요.';
    }
    dg.querySelectorAll('.dg-tab').forEach(function(t){ t.addEventListener('click', function(){ show(t.dataset.k); }); });
    dg.querySelector('.dg-x').addEventListener('click', close);
    show('eff');
    last = btn; dg.hidden = false; document.body.style.overflow = 'hidden'; dg.querySelector('.dg-x').focus();
  }
  function close(){ dg.hidden = true; document.body.style.overflow = ''; if (last) last.focus(); }
  document.addEventListener('click', function(e){ var b = e.target.closest('.rx-nm'); if (b) open(b); });
  dg.addEventListener('click', function(e){ if (e.target === dg) close(); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && !dg.hidden) close(); });
})();
