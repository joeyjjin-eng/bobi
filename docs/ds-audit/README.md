# 디자인 규칙 점검 결과

- 기준: `docs/design-system.md` · 커밋 9273e15 · `python3 scripts/ds-audit.py`
- 대상 파일: 122개 · 위반 위치 11,074건 · 위반 파일 97개
- 원본: `findings.csv` (위치별) · `by-file.csv` · `by-rule.csv`

## 규칙별

| 규칙 | 내용 | 건수 | 파일 수 |
| --- | --- | --- | --- |
| C1 | 글자 대비 — 캡션 회색 #7C8B97(--ink-3) · 비활성 외 #AEB9C2(--ink-4) 글자 | 1,112 | 80 |
| C2 | 흰 글자 + 밝은 바탕 (대비 4.5:1 미만) | 100 | 41 |
| C8 | 색 날값 (hex · rgb · white) | 2,194 | 86 |
| S1 | 글자 크기 날값 (px 직접 지정) | 167 | 38 |
| S1b | 글자 크기 단계 밖 값 | 58 | 32 |
| S2 | 굵기 800 · 900 | 398 | 44 |
| S3 | 컨트롤 높이 사다리 밖 (22 · 32 · 40 · 44 · 48) | 100 | 42 |
| P1 | 간격 4의 배수 밖 | 2,706 | 80 |
| P1b | 간격 날값 (4의 배수지만 토큰 아님) | 2,560 | 81 |
| P2 | 컨트롤 높이 ↔ 좌우 여백 불일치 (표 1) | 50 | 28 |
| R1 | 둥글기 단계 밖 (4 · 8 · 12 · 16 · 24 · full) | 265 | 58 |
| X1 | !important | 879 | 51 |
| X2 | style="" 인라인 스타일 | 433 | 54 |
| B1 | 브레이크포인트 960 · 1320 밖 | 52 | 23 |

## 영역별

| 영역 | 합계 | C1 | C2 | C8 | S1b | S2 | S3 | P1 | P2 | R1 | X1 | X2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `styles` | 3,433 | 334 | 43 | 685 | 21 | 118 | 26 | 891 | 11 | 92 | 337 | 0 |
| `pages/report` | 1,799 | 181 | 13 | 336 | 8 | 0 | 16 | 359 | 7 | 35 | 388 | 73 |
| `pages/customer` | 1,005 | 109 | 9 | 195 | 5 | 55 | 9 | 273 | 18 | 30 | 10 | 1 |
| `pages/jjaepity` | 802 | 81 | 4 | 234 | 4 | 54 | 3 | 185 | 3 | 36 | 14 | 31 |
| `pages/coverage` | 733 | 79 | 6 | 97 | 6 | 18 | 10 | 228 | 4 | 14 | 49 | 23 |
| `pages/claim` | 700 | 76 | 7 | 123 | 0 | 47 | 5 | 196 | 2 | 20 | 13 | 32 |
| `pages/unclaimed` | 512 | 54 | 10 | 83 | 7 | 22 | 7 | 145 | 2 | 3 | 39 | 1 |
| `pages/library` | 432 | 64 | 2 | 87 | 0 | 9 | 4 | 98 | 0 | 18 | 8 | 24 |
| `pages/consult` | 388 | 19 | 0 | 12 | 2 | 1 | 0 | 63 | 0 | 0 | 0 | 173 |
| `pages/plan` | 379 | 43 | 1 | 93 | 1 | 34 | 2 | 82 | 1 | 1 | 5 | 2 |
| `pages/admin` | 312 | 27 | 2 | 111 | 2 | 20 | 9 | 64 | 0 | 5 | 3 | 5 |
| `pages/mypage` | 201 | 14 | 1 | 55 | 1 | 12 | 6 | 41 | 1 | 3 | 5 | 5 |
| `(루트)` | 197 | 10 | 0 | 44 | 1 | 4 | 0 | 44 | 0 | 2 | 0 | 59 |
| `pages/news` | 106 | 14 | 2 | 16 | 0 | 4 | 2 | 22 | 1 | 2 | 8 | 0 |
| `components` | 75 | 7 | 0 | 23 | 0 | 0 | 1 | 15 | 0 | 4 | 0 | 4 |

## 위반 상위 파일 20

| 파일 | 합계 | C2 흰 글자 | C8 색 | S 글자·높이 | P 간격 | R1 둥글기 | X 덮어쓰기 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `styles/landing.css` | 802 | 8 | 223 | 78 | 342 | 31 | 3 |
| `styles/concept-e.css` | 456 | 6 | 72 | 7 | 240 | 12 | 72 |
| `styles/consult.css` | 442 | 2 | 64 | 9 | 285 | 4 | 6 |
| `pages/coverage/result.html` | 438 | 0 | 57 | 22 | 252 | 11 | 47 |
| `pages/jjaepity/style.css` | 392 | 3 | 118 | 33 | 166 | 24 | 3 |
| `styles/mobile.css` | 330 | 10 | 64 | 35 | 167 | 17 | 0 |
| `styles/mobile-rules.css` | 304 | 3 | 30 | 5 | 70 | 6 | 167 |
| `pages/jjaepity/mobile.css` | 278 | 1 | 78 | 26 | 131 | 4 | 11 |
| `pages/claim/new.html` | 262 | 3 | 34 | 14 | 141 | 6 | 31 |
| `pages/report/healthcheck.html` | 243 | 1 | 80 | 3 | 109 | 6 | 5 |
| `pages/report/main.html` | 236 | 0 | 23 | 3 | 91 | 1 | 87 |
| `pages/customer/detail-progress.html` | 217 | 2 | 41 | 12 | 129 | 6 | 1 |
| `pages/customer/detail.html` | 216 | 1 | 43 | 12 | 127 | 9 | 1 |
| `pages/admin/planner/detail.html` | 208 | 0 | 75 | 21 | 88 | 5 | 5 |
| `pages/mypage/index.html` | 201 | 1 | 55 | 19 | 97 | 3 | 10 |
| `pages/unclaimed/new.html` | 198 | 5 | 34 | 18 | 106 | 0 | 17 |
| `pages/customer/detail-ready.html` | 197 | 2 | 35 | 12 | 120 | 6 | 1 |
| `pages/unclaimed/result.html` | 194 | 2 | 27 | 13 | 116 | 1 | 8 |
| `pages/report/history.html` | 184 | 4 | 45 | 1 | 87 | 6 | 18 |
| `styles/report-head.css` | 169 | 1 | 50 | 2 | 68 | 0 | 32 |

## 자주 나온 값

- C8 색 날값: `#FFF` 927, `#C92238` 104, `#15967F` 36, `#FFF0F1` 35, `#B07816` 31, `RGBA(0,0,0,0.25)` 26, `#E7FAF6` 23, `#E0445A` 22, `#1C50A1` 19, `#FFF4E4` 17
- S1b 글자 크기 단계 밖: `22px` 12, `28px` 11, `26px` 8, `max(16px, 1em) !important` 5, `18px` 4, `34px` 4, `32px` 3, `30px` 2, `16px` 2, `36px` 2
- S2 굵기: `800` 398
- S3 컨트롤 높이 사다리 밖: `46px` 28, `36px` 16, `38px` 12, `42px` 10, `18px` 7, `26px` 5, `24px` 5, `52px` 4, `28px` 3, `58px` 3
- P1 간격 4의 배수 밖: `6px` 378, `10px` 309, `14px` 237, `2px` 149, `18px` 86, `14px 16px` 74, `7px` 67, `5px` 51, `3px` 42, `0 14px` 36
- R1 둥글기 단계 밖: `10px` 57, `18px` 23, `3px` 23, `6px` 20, `2px` 19, `20px` 14, `9px` 12, `14px` 10, `11px` 10, `18px 18px 0 0` 9
- B1 브레이크포인트: `768px)` 31, `640px)` 8, `760px)` 5, `540px)` 2, `1040px)` 1, `860px)` 1, `1240px)` 1, `1100px)` 1, `700px)` 1, `1260px)` 1

## C2 흰 글자 + 밝은 바탕 — 전체 위치

| 파일 | 줄 | 선택자 |
| --- | --- | --- |
| `pages/admin/planner/list.html` | 55 | `.cE .pill.on` |
| `pages/admin/planner/list.html` | 132 | `.cE .pg-btn.on` |
| `pages/claim/direct-sign.css` | 41 | `.ds-consent.on .ds-consent-box` |
| `pages/claim/list.html` | 76 | `.cE .pill.on` |
| `pages/claim/list.html` | 124 | `.cE .pg-btn.on` |
| `pages/claim/new.html` | 45 | `.cE .step.on .num` |
| `pages/claim/new.html` | 47 | `.cE .step.done .num` |
| `pages/claim/new.html` | 108 | `.cE .minor-row.on .minor-box` |
| `pages/claim/sign-mobile.html` | 64 | `.consent-row.on .consent-box` |
| `pages/coverage/history.html` | 68 | `.cE .pg-btn.on` |
| `pages/coverage/new.html` | 38 | `.cE .step.on .num` |
| `pages/coverage/new.html` | 40 | `.cE .step.done .num` |
| `pages/coverage/new.html` | 58 | `.cE .new-cust-btn:hover` |
| `pages/coverage/new.html` | 72 | `.cE .cust-row:hover .go-btn` |
| `pages/coverage/new.html` | 77 | `.cE .cust-pg-btn.on` |
| `pages/customer/detail-new.html` | 37 | `.cE .cust-rep-right .resend-cta` |
| `pages/customer/detail-progress.html` | 154 | `.edit-modal-card .em-btn.save` |
| `pages/customer/detail-progress.html` | 198 | `.cE .empty-state .es-cta` |
| `pages/customer/detail-ready.html` | 131 | `.cE .empty-state .es-cta` |
| `pages/customer/detail-ready.html` | 166 | `.edit-modal-card .em-btn.save` |
| `pages/customer/detail.html` | 159 | `.edit-modal-card .em-btn.save` |
| `pages/customer/list.html` | 69 | `.cE .pill.on` |
| `pages/customer/list.html` | 162 | `.cE .pg-btn.on` |
| `pages/customer/new.html` | 95 | `.confirm-card .cf-btn.send` |
| `pages/jjaepity/mobile.css` | 500 | `.jm-conf-num` |
| `pages/jjaepity/style.css` | 133 | `.cE .sm-form-add .sm-add-ic` |
| `pages/jjaepity/style.css` | 203 | `.cE .sm-cal-day.selected` |
| `pages/jjaepity/style.css` | 446 | `.cE .pill.on` |
| `pages/library/doc.html` | 183 | `.cE .ic-btn.primary` |
| `pages/library/gallery.html` | 137 | `.cE .pg-btn.on` |
| `pages/mypage/index.html` | 119 | `.cE .pc-tag` |
| `pages/news/index.html` | 51 | `.cE .ns-sec-ic.today` |
| `pages/news/index.html` | 113 | `.cE .ns-chip.on` |
| `pages/plan/checkout.html` | 48 | `.cE .co-plan-tag` |
| `pages/report/healthcheck.html` | 240 | `.cpm-btn` |
| `pages/report/history.html` | 43 | `.cE .sb-btn` |
| `pages/report/history.html` | 68 | `.cE .pp-apply` |
| `pages/report/history.html` | 78 | `.cE .pill.on` |
| `pages/report/history.html` | 134 | `.cE .pg-btn.on` |
| `pages/report/medsummary.html` | 121 | `.cpm-btn` |
| `pages/report/new.html` | 39 | `.cE .step.on .num` |
| `pages/report/new.html` | 41 | `.cE .step.done .num` |
| `pages/report/new.html` | 61 | `.cE .new-cust-btn:hover` |
| `pages/report/new.html` | 75 | `.cE .cust-row:hover .auth-btn` |
| `pages/report/new.html` | 147 | `.cE .cust-pg-btn.on` |
| `pages/report/recheck.html` | 25 | `.cE .tr-fc-chip.on` |
| `pages/report/simplecheck.html` | 64 | `.cpm-btn` |
| `pages/unclaimed/history.html` | 65 | `.cE .pp-apply` |
| `pages/unclaimed/history.html` | 77 | `.cE .pill.on` |
| `pages/unclaimed/history.html` | 106 | `.cE .pg-btn.on` |
| `pages/unclaimed/new.html` | 41 | `.cE .step.on .num` |
| `pages/unclaimed/new.html` | 43 | `.cE .step.done .num` |
| `pages/unclaimed/new.html` | 63 | `.cE .new-cust-btn:hover` |
| `pages/unclaimed/new.html` | 77 | `.cE .cust-row:hover .auth-btn` |
| `pages/unclaimed/new.html` | 170 | `.cE .cust-pg-btn.on` |
| `pages/unclaimed/result.html` | 138 | `.wp-modal-cta` |
| `pages/unclaimed/result.html` | 148 | `.cE .uc-pg.on` |
| `styles/auth.css` | 54 | `.onb-btn.primary` |
| `styles/auth.css` | 93 | `.lg-submit` |
| `styles/auth.css` | 151 | `.sg-step.cur .num` |
| `styles/cases.css` | 154 | `.pr-acts .cs-btn.primary` |
| `styles/cases.css` | 222 | `.cE .cs-btn.primary` |
| `styles/cases.css` | 223 | `.cE .cs-btn.primary:hover` |
| `styles/concept-a.css` | 76 | `.cA .tile.feature` |
| `styles/concept-a.css` | 125 | `.cA .search-btn` |
| `styles/concept-a.css` | 194 | `.cA .dis .rank` |
| `styles/concept-e.css` | 290 | `.cE .page-btn.current` |
| `styles/concept-e.css` | 315 | `.cE .modal-btn.primary` |
| `styles/concept-e.css` | 316 | `.cE .modal-btn.primary:hover` |
| `styles/concept-e.css` | 326 | `.cE .sort-chip.on, .cE .sort-chip.on:hover` |
| `styles/concept-e.css` | 377 | `.print-modal .modal-btn.primary` |
| `styles/concept-e.css` | 378 | `.print-modal .modal-btn.primary:hover` |
| `styles/consult.css` | 219 | `.cE .ct-seg > div.on` |
| `styles/consult.css` | 766 | `.cE .ct-check.on .bx` |
| `styles/detail-mobile.css` | 120 | `.tr-fc-chip.on` |
| `styles/dx-card.css` | 8 | `.dx-code` |
| `styles/landing.css` | 225 | `.preview .floaty.dz .dz-rk` |
| `styles/landing.css` | 315 | `.feat-media .mk-claim` |
| `styles/landing.css` | 331 | `.feat-media .mk-topdx .rk` |
| `styles/landing.css` | 359 | `.feat-media .mk-doc-btn` |
| `styles/landing.css` | 415 | `.pre-doc-btn` |
| `styles/landing.css` | 475 | `.claim-total` |
| `styles/landing.css` | 505 | `/* 다섯 태그 중 유일한 그라디언트 — 색은 AI 인사이트 박스의 보더와 같은 시안→보라. 레벨 2 태그(단색)보다 강해야 ` |
| `styles/landing.css` | 985 | `.inq-check input:checked + .inq-check-box` |
| `styles/mobile-rules.css` | 459 | `trigger[aria-expanded="true"], .cE .search-bar .filter-trigger.on, .cE` |
| `styles/mobile-rules.css` | 486 | `.cE .filter-trigger.on` |
| `styles/mobile-rules.css` | 722 | `/* 저장 · 고객 삭제 */ .cE .cm-save` |
| `styles/mobile.css` | 86 | `.m-period .search` |
| `styles/mobile.css` | 117 | `.m-dis .rank` |
| `styles/mobile.css` | 163 | `.m-a .m-feature` |
| `styles/mobile.css` | 191 | `.m-a .save` |
| `styles/mobile.css` | 225 | `.m-b .m-appbar .m-avatar` |
| `styles/mobile.css` | 242 | `.m-b .m-feature` |
| `styles/mobile.css` | 273 | `.m-b .m-rbar .save` |
| `styles/mobile.css` | 307 | `.m-b .bdis .rank` |
| `styles/mobile.css` | 333 | `.m-e .m-feature` |
| `styles/mobile.css` | 360 | `.m-e .save` |
| `styles/report-head.css` | 147 | `.cE .paging ul li.now_page` |
| `styles/searchbar.css` | 60 | `.cE .pp-apply` |
| `styles/searchbar.css` | 70 | `.cE .pill.on` |

## P2 높이 ↔ 여백 불일치 — 전체 위치

| 파일 | 줄 | 선택자 | 값 |
| --- | --- | --- | --- |
| `pages/claim/detail.html` | 36 | `.cE .status-pill` | 높이 32 · 좌우 14 (기준 12) |
| `pages/claim/new.html` | 87 | `.cE .input-box` | 높이 44 · 좌우 14 (기준 16) |
| `pages/coverage/new.html` | 75 | `.cE .cust-pg-btn` | 높이 32 · 좌우 9 (기준 12) |
| `pages/coverage/result.html` | 370 | `.cE .edt-status-btn` | 높이 32 · 좌우 10 (기준 12) |
| `pages/coverage/result.html` | 413 | `.cE .edt-add-row-btn` | 높이 40 · 좌우 18 (기준 16) |
| `pages/coverage/share.html` | 32 | `.cE .shr-share-btn` | 높이 44 · 좌우 20 (기준 16) |
| `pages/customer/detail-new.html` | 27 | `.cE .cust-rep-head .h-eyebrow .status-pill` | 높이 22 · 좌우 9 (기준 8) |
| `pages/customer/detail-new.html` | 51 | `.cE .trig .tc-tag` | 높이 22 · 좌우 9 (기준 8) |
| `pages/customer/detail-new.html` | 86 | `.cE .rel-tag` | 높이 22 · 좌우 9 (기준 8) |
| `pages/customer/detail-progress.html` | 27 | `.cE .cust-rep-head .h-eyebrow .status-pill` | 높이 22 · 좌우 9 (기준 8) |
| `pages/customer/detail-progress.html` | 49 | `.cE .trig .tc-tag` | 높이 22 · 좌우 9 (기준 8) |
| `pages/customer/detail-progress.html` | 79 | `.cE .rel-tag` | 높이 22 · 좌우 9 (기준 8) |
| `pages/customer/detail-progress.html` | 137 | `.edit-modal-card .f-input` | 높이 44 · 좌우 14 (기준 16) |
| `pages/customer/detail-progress.html` | 151 | `.edit-modal-card .em-btn` | 높이 44 · 좌우 22 (기준 16) |
| `pages/customer/detail-ready.html` | 27 | `.cE .cust-rep-head .h-eyebrow .status-pill` | 높이 22 · 좌우 9 (기준 8) |
| `pages/customer/detail-ready.html` | 48 | `.cE .trig .tc-tag` | 높이 22 · 좌우 9 (기준 8) |
| `pages/customer/detail-ready.html` | 75 | `.cE .rel-tag` | 높이 22 · 좌우 9 (기준 8) |
| `pages/customer/detail-ready.html` | 149 | `.edit-modal-card .f-input` | 높이 44 · 좌우 14 (기준 16) |
| `pages/customer/detail-ready.html` | 163 | `.edit-modal-card .em-btn` | 높이 44 · 좌우 22 (기준 16) |
| `pages/customer/detail.html` | 47 | `.cE .trig .tc-tag` | 높이 22 · 좌우 9 (기준 8) |
| `pages/customer/detail.html` | 78 | `.cE .rel-tag` | 높이 22 · 좌우 9 (기준 8) |
| `pages/customer/detail.html` | 138 | `.edit-modal-card .f-input` | 높이 44 · 좌우 14 (기준 16) |
| `pages/customer/detail.html` | 156 | `.edit-modal-card .em-btn` | 높이 44 · 좌우 22 (기준 16) |
| `pages/customer/new.html` | 118 | `.cE .btn-cancel, .cE .btn-submit` | 높이 48 · 좌우 16 (기준 20) |
| `pages/jjaepity/style.css` | 173 | `.cE .sm-date-input` | 높이 44 · 좌우 36 (기준 16) |
| `pages/jjaepity/style.css` | 218 | `.cE .sm-num-input` | 높이 44 · 좌우 14 (기준 16) |
| `pages/jjaepity/style.css` | 513 | `/* 입력 */ .sm-fb-input` | 높이 44 · 좌우 14 (기준 16) |
| `pages/mypage/index.html` | 154 | `.cE .sb-r .btn-primary` | 높이 40 · 좌우 20 (기준 16) |
| `pages/news/index.html` | 111 | `.cE .ns-chip` | 높이 40 · 좌우 18 (기준 16) |
| `pages/plan/manage.html` | 64 | `.cE .mg-act .mg-btn` | 높이 40 · 좌우 18 (기준 16) |
| `pages/report/code.html` | 119 | `.cv-tab` | 높이 40 · 좌우 12 (기준 16) |
| `pages/report/new.html` | 145 | `.cE .cust-pg-btn` | 높이 32 · 좌우 9 (기준 12) |
| `pages/report/new.html` | 267 | `/* 입력 필드 컴팩션 */ .cE .input-box` | 높이 44 · 좌우 12 (기준 16) |
| `pages/report/precheck.html` | 66 | `.cE .card-pad.period-host .period > .search-btn` | 높이 44 · 좌우 20 (기준 16) |
| `pages/report/recheck.html` | 38 | `.cE .card-pad.tr-filter .tr-filter-actions .search-btn` | 높이 44 · 좌우 20 (기준 16) |
| `pages/report/records.html` | 58 | `.cE .page-btn` | 높이 32 · 좌우 8 (기준 12) |
| `pages/report/records.html` | 187 | `.cE .cd-tabs .cd-tab` | 높이 40 · 좌우 12 (기준 16) |
| `pages/unclaimed/new.html` | 168 | `.cE .cust-pg-btn` | 높이 32 · 좌우 9 (기준 12) |
| `pages/unclaimed/new.html` | 291 | `/* 입력 필드 컴팩션 */ .cE .input-box` | 높이 44 · 좌우 12 (기준 16) |
| `styles/cases.css` | 109 | `.case-page-btn` | 높이 40 · 좌우 18 (기준 16) |
| `styles/cases.css` | 153 | `.pr-acts .cs-btn` | 높이 44 · 좌우 20 (기준 16) |
| `styles/cases.css` | 220 | `.cE .cs-btn` | 높이 44 · 좌우 20 (기준 16) |
| `styles/concept-e.css` | 521 | `.cE .rec-tab` | 높이 40 · 좌우 12 (기준 16) |
| `styles/consult.css` | 259 | `/* 패널 안쪽에서 쓰는 치수 — 글자는 본문 그대로 두고 상자만 줄인다 */ .cE .ct-btn.sm` | 높이 32 · 좌우 13 (기준 12) |
| `styles/detail-mobile.css` | 213 | `.cE .tr-filter-actions .search-btn, .cE .card-pad.period-hos` | 높이 44 · 좌우 20 (기준 16) |
| `styles/detail-mobile.css` | 224 | `.cE .cd-tab` | 높이 40 · 좌우 12 (기준 16) |
| `styles/drug-modal.css` | 24 | `.dg-tab` | 높이 44 · 좌우 18 (기준 16) |
| `styles/mobile-rules.css` | 824 | `.cE .pg-btn, .cE .pager button` | 높이 32 · 좌우 8 (기준 12) |
| `styles/policies.css` | 38 | `.policy-field select` | 높이 44 · 좌우 44 (기준 16) |
| `styles/report-head.css` | 177 | `.sc-cta-btn` | 높이 40 · 좌우 14 (기준 16) |

## 한계

- 정규식 기반 정적 점검 · JS 계산 값 제외
- C2: 같은 선언 블록 안의 글자색 · 바탕색 조합만 (상속 · 다른 선택자 조합 제외)
- S3 · P2: 클래스 이름 기준 컨트롤 추정 (btn · chip · pill · tab · badge · input · select · page 등)
- 메뉴 테마 화면의 `var(--brand)` 바탕: 테마색 치환 전제로 C2 포함
