/* 보비 자료실 데이터 — 2026.12 공지자료 기준
   자료실 모든 화면(index · detail · gallery · links · doc)이 이 파일 하나를 본다. */
window.LIB = {
  // 폴더 구조 — 카테고리 4개
  TREE: [
    {
      "id": "a",
      "name": "보험사 자료",
      "docs": 1
    },
    {
      "id": "b",
      "name": "계약 및 청약 관리",
      "docs": 1
    },
    {
      "id": "d",
      "name": "보험금 청구",
      "docs": 2,
      "kids": [
        {
          "id": "d-form",
          "name": "청구서 양식",
          "docs": 35
        }
      ]
    },
    {
      "id": "e",
      "name": "자동차 관리",
      "docs": 2
    }
  ],

  // 폴더별 보기 방식. 비어 있으면 리스트형(detail.html)
  GALLERY_VIEW: {},
  LINKS_VIEW: {},
  DIRECT_POST: {},

  // 내용이 첨부 링크뿐인 폴더는 목록에서 바로 펼친다 (화면 이동 없음)
  EXPAND_IN_LIST: {
    "d-form": true
  },

  // 자료가 많은 폴더는 분류 탭으로 나눈다.
  // 분류 이름은 각 자료 summary 의 ' · ' 앞부분에서 가져온다 (예: "손해보험 · 양식 2건" → 손해보험)
  GROUP_BY: {
    "d-form": { "label": "분류" }
  },

  // 폴더 id 별 자료
  DOCS: {
    "a": [
      {
        "id": "a1",
        "folder": "a",
        "title": "보험사 업무지원",
        "date": "2026.12.01",
        "views": 0,
        "isNew": true,
        "summary": "39개사 인콜 모니터링·고객센터 번호와 홈페이지·설계사 전산 주소",
        "body": [
          {
            "t": "sub",
            "text": "인콜 모니터링 · 고객센터 · 홈페이지 · 설계사 전산 | 2026.11 기준"
          },
          {
            "t": "cards",
            "tabs": [
              {
                "id": "손해보험",
                "label": "손해보험 13개사",
                "items": [
                  {
                    "name": "AIG손보",
                    "logo": "icn_blogo_aig_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://sso.aig.co.kr/gaLogin/gaLogin.jsp",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.aig.co.kr/wm/dpwmm001.html"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1544-2792",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1600-4600",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "DB손보",
                    "logo": "icn_blogo_db_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://www.mdbins.com/chrome.html?ver=202611051306",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.idbins.com/FWMAIV0001.do"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-0100",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1566-0757",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "KB손보",
                    "logo": "icn_blogo_kb_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://nsales.kbinsure.co.kr/eus/ch/ch_index.jsp",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.kbinsure.co.kr/main.ec?mdmn=0101"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1544-0114",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1544-0019",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "예별손보",
                    "logo": "icn_blogo_yb_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://mganet.mggeneralins.com/jsp/loginIndex.jsp",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.yebyeol.co.kr/HO011010DM.scp"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-5959",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1577-3777",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "농협손보",
                    "logo": "icn_blogo_nh_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://ss.nhfire.co.kr/smartweb_prj/index_t.jsp",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.nhfire.co.kr/index.nhfire"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1644-9000",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1644-9600",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "라이나손보",
                    "logo": "icn_blogo_cb_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://ga.linagi.com/html/gap/GA/GAZ911M0.html",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.chubb.com/kr-kr/"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1566-5800",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1566-5800",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "롯데손보",
                    "logo": "icn_blogo_lt_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://lottero.lotteins.co.kr/ncrmwebroot/webfw/html/nawlogon.jsp",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.lotteins.co.kr/web/main.jsp"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-3344",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1600-5182",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "메리츠화재",
                    "logo": "icn_blogo_mz_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://nsso.meritzfire.com/LoginServer/loginFormPageMulti.jsp?InitechEamNoCacheNonce=pjAAA%2B09SgKSCIuirlmDcw%3D%3D",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.meritzfire.com/main.do#!/"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1566-7711",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1577-7711",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "삼성화재",
                    "logo": "icn_blogo_ss_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://login.samsungfire.com/nl/p/login/ui/SPGENLP00000",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.samsungfire.com/"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-5114",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1566-0553",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "하나손보",
                    "logo": "icn_blogo_hnsh_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://sfa.saleshana.com/wq/login",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.hanainsure.co.kr/"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1566-3000",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1660-4590",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "한화손보",
                    "logo": "icn_blogo_hh_s.svg",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://portal.hwgeneralins.com",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.hwgeneralins.com/"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1566-8000",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1670-1882",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "현대해상",
                    "logo": "icn_blogo_hd_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://sp.hi.co.kr/websquare/websquare.html?w2xPath=/common/xml/Login.xml",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.hi.co.kr/serviceAction.do"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-5656",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1577-3223",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "흥국화재",
                    "logo": "icn_blogo_hk_s.svg",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://salesup.heungkukfire.co.kr/",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.heungkukfire.co.kr/MAW/main1.do"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1688-1688",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1688-6997",
                        "copy": true
                      }
                    ]
                  }
                ]
              },
              {
                "id": "생명보험",
                "label": "생명보험 21개사",
                "items": [
                  {
                    "name": "ABL생명",
                    "logo": "icn_logo_abl_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://ga.abllife.co.kr/ui2/login/login.jsp",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.abllife.co.kr/"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-4404",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1566-1002",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "AIA생명",
                    "logo": "icn_blogo_aia_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://omni.aia.co.kr/imap/login",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.aia.co.kr/ko.html"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-9898",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1588-2513",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "DB생명",
                    "logo": "icn_blogo_db_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://etopia.idblife.com/",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.idblife.com/#"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-3131",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "02-6470-7663",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "IM라이프",
                    "logo": "icn_blogo_iml_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://fgs.imlifeins.co.kr:8443/",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.imlifeins.co.kr/main.do"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-4770",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1588-4770",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "KB라이프",
                    "logo": "icn_blogo_kb_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://sfa.kblife.co.kr/scr/m/sfa-login?request=sfaLogin",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.kblife.co.kr/customer-common/home.do"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-3374",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1588-9922",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "KDB생명",
                    "logo": "icn_logo_kdb_s.svg",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://sfa.kdblife.co.kr/",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.kdblife.co.kr/"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-4040",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1588-4040",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "NH생명",
                    "logo": "icn_blogo_nh_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://sfa.nhlife.co.kr:8443/",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.nhlife.co.kr/main.nhl"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1833-4100",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1544-4422",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "교보생명",
                    "logo": "icn_blogo_kyo_s.svg",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://sso.kyobo.com:5443/3rdParty/certLoginFormPage.jsp?NONCE=EMRcqqTGUDs7PuuefN9XPvC%2FRSq8Y6XS%2FSbTsggDGNl4%2Fz%2B9I1l2t7YvERwFDcJ8sg3FW1w9t0qbKmstOGFvvA%3D%3D&UURL=https%3A%2F%2Fsso.kyobo.com%3A5443%2Fnls3%2Ffcs",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.kyobo.com/dgt/web/dtm/co/main"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-1810",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1588-1636",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "동양생명",
                    "logo": "icn_logo_dy_s.svg",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://1004.myangel.co.kr/colgnsf001m.wqv",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.myangel.co.kr/Mn"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1577-1004",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "080-899-1004",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "라이나생명",
                    "logo": "icn_blogo_lina_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://ga.lina.co.kr/html/gap/GA/GAZ911M0.html",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.lina.co.kr/"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-0058",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1588-2442",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "메트라이프",
                    "logo": "icn_logo_met_s.svg",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://clogin.metlife.co.kr/as/authorization.oauth2?response_type=code&client_id=metplus-11250-01-prod&redirect_uri=https%3A%2F%2Fmetplus.metlife.co.kr%2Fcallback.do&scope=openid&state=1de16b7575664791abf437886aff26a9&nonce=MJ--G-21zCTRB60dCvuXFA&code_challenge=Or7KF_2Tytn4ZfPxS8R4pADxdFWsDAnkIArX0kBYSW8&code_challenge_method=S256",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.metlife.co.kr/"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-9600",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1588-9609",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "미래에셋",
                    "logo": "icn_blogo_mirae_s.svg",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://www.loveageplan.com/websquare/websquare.jsp?w2xPath=/view/lap/ui/lg/lga/PLGA010M00.xml",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://life.miraeasset.com/home/index.do#MO-HO-000000-000000"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-0220",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1588-0220",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "삼성생명",
                    "logo": "icn_blogo_ss_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://ga.samsunglife.com/loading.html?ticket=75292751793851480206",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.samsunglife.com/main/PDP-MAMAI000000M"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1577-4118",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1588-3115",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "신한라이프",
                    "logo": "icn_blogo_sh_s.svg",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://ga.shinhanlife.co.kr:11043/colomga010m.msv",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.shinhanlife.co.kr/hp/cdha0010.do"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-5580",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1522-2285",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "처브라이프",
                    "logo": "icn_blogo_cb2_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://esmart.chubblife.co.kr/index.do",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.chubblife.co.kr/index.do"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1599-4600",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1599-4600",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "카디프생명",
                    "logo": "icn_blogo_cardif_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://ga.cardif.co.kr/",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.cardif.co.kr/"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1688-1118",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1688-1118",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "하나생명",
                    "logo": "icn_blogo_hnsh_s.png",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://ga.hanalife.co.kr/",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://hanalife.co.kr/home/main.do"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1577-1112",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1577-1112",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "한화생명",
                    "logo": "icn_blogo_hh_s.svg",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://hmp.hanwhalife.com/online/solutions/websquare/websquare.html?w2xPath=/online/ui/uv/gmn/uvgmn010mvw.xml",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.hanwhalife.com/main/MN_0000000_P10000.do"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-6363",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1800-6633",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "흥국생명",
                    "logo": "icn_blogo_hk_s.svg",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://sales.heungkuklife.co.kr/",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.heungkuklife.co.kr/index.do#"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-2288",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1877-7006",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "푸본현대생명",
                    "logo": "icn_blogo_fubon_s.svg",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://ez.fubonhyundai.com/",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.fubonhyundai.com/#COM010103000000"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1577-3311",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "02-2037-3968~79(아웃콜)",
                        "copy": true
                      }
                    ]
                  },
                  {
                    "name": "IBK연금보험",
                    "logo": null,
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": "https://sf.ibki.co.kr/websquare/websquare.html?w2xPath=/ui/SF/CO/SFCO100M01.xml",
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.ibki.co.kr/process/HP_MAIN_FRAME"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1577-4117",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "1577-4117",
                        "copy": true
                      }
                    ]
                  }
                ]
              },
              {
                "id": "우체국·공제",
                "label": "우체국·공제 5개사",
                "items": [
                  {
                    "name": "우체국",
                    "logo": "icn_blogo_postinsu_s.svg",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": null,
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.epostlife.go.kr/MNDMDM0000.do"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1599-0100",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "-",
                        "copy": false
                      }
                    ]
                  },
                  {
                    "name": "수협",
                    "logo": null,
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": null,
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://www.suhyup-bank.com/"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1588-4119",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "-",
                        "copy": false
                      }
                    ]
                  },
                  {
                    "name": "신협",
                    "logo": null,
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": null,
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://openbank.cu.co.kr/?sub=6000"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1544-3030",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "-",
                        "copy": false
                      }
                    ]
                  },
                  {
                    "name": "새마을금고",
                    "logo": "icn_blogo_mg_s.svg",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": null,
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": "https://insure.kfcc.co.kr/#/"
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1599-9010",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "-",
                        "copy": false
                      }
                    ]
                  },
                  {
                    "name": "The-K 교직원공제",
                    "logo": "icn_blogo_tk_s.svg",
                    "actions": [
                      {
                        "label": "전산 접속",
                        "href": null,
                        "primary": true
                      },
                      {
                        "label": "홈페이지",
                        "href": null
                      }
                    ],
                    "rows": [
                      {
                        "k": "고객센터",
                        "v": "1577-3993",
                        "copy": true
                      },
                      {
                        "k": "완전판매 모니터링",
                        "v": "-",
                        "copy": false
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ],
    "b": [
      {
        "id": "b1",
        "folder": "b",
        "title": "보험사별 청약 · 배서 처리 방법",
        "date": "2026.12.01",
        "views": 0,
        "isNew": true,
        "summary": "14개사 담보변경·계약자/수익자 변경·납입방법 변경·전자청약 처리 기준",
        "body": [
          {
            "t": "sub",
            "text": "담보변경 · 계약자/수익자 변경 · 납입방법 변경 · 전자청약 | 2026.11 기준"
          },
          {
            "t": "cards",
            "cols": 2,
            "tabs": [
              {
                "id": "all",
                "label": "전체 14개사",
                "items": [
                  {
                    "name": "DB손보",
                    "logo": "icn_blogo_db_s.png",
                    "rows": [
                      {
                        "k": "배서방법 (담보변경)",
                        "v": "지점가능 (신분증)"
                      },
                      {
                        "k": "배서방법 (계약자.수익자변경)",
                        "v": "지점불가 / 고객센터 내방만 가능"
                      },
                      {
                        "k": "배서시 필요서류",
                        "v": "-"
                      },
                      {
                        "k": "카드납/자동이체변경",
                        "v": "자동이체, 카드납 지점가능 (신분증)\n가족카드 (가족관계증명서. 신분증)"
                      },
                      {
                        "k": "계.피 상이시 전자청약 방법",
                        "v": "계.피 성인 각 전자서명\n만15세미만은 친권자서명\n15세이상은 피보험자 본인핸드폰+지문서명"
                      }
                    ]
                  },
                  {
                    "name": "메리츠화재",
                    "logo": "icn_blogo_mz_s.png",
                    "rows": [
                      {
                        "k": "배서방법 (담보변경)",
                        "v": "지점가능 (신분증)"
                      },
                      {
                        "k": "배서방법 (계약자.수익자변경)",
                        "v": "모바일전자서명 가능 /  지점 서면배서 가능"
                      },
                      {
                        "k": "배서시 필요서류",
                        "v": "인감증명서. 인감날인. 신분증"
                      },
                      {
                        "k": "카드납/자동이체변경",
                        "v": "자동이체 지점가능 (신분증)\n카드납 콜센터"
                      },
                      {
                        "k": "계.피 상이시 전자청약 방법",
                        "v": "계.피 성인 각 전자서명\n만14세미만 법정대리인서명\n만14세~19세 피보 본인서명"
                      }
                    ]
                  },
                  {
                    "name": "롯데손보",
                    "logo": "icn_blogo_lt_s.png",
                    "rows": [
                      {
                        "k": "배서방법 (담보변경)",
                        "v": "지점가능 (신분증)"
                      },
                      {
                        "k": "배서방법 (계약자.수익자변경)",
                        "v": "지점 서면 배서 가능"
                      },
                      {
                        "k": "배서시 필요서류",
                        "v": "인감증명서.인감날인. 신분증"
                      },
                      {
                        "k": "카드납/자동이체변경",
                        "v": "자동이체, 카드납 지점가능 (신분증)\n가족카드 (가족관계증명서. 신분증)"
                      },
                      {
                        "k": "계.피 상이시 전자청약 방법",
                        "v": "계.피 성인 각 전자서명\n만 15세미만 법정대리인서명\n만15세이상 서면청약"
                      }
                    ]
                  },
                  {
                    "name": "한화손보",
                    "logo": "icn_blogo_hh_s.svg",
                    "rows": [
                      {
                        "k": "배서방법 (담보변경)",
                        "v": "지점가능 (신분증)"
                      },
                      {
                        "k": "배서방법 (계약자.수익자변경)",
                        "v": "지점가능하나 당일퀵으로 원본발송원칙"
                      },
                      {
                        "k": "배서시 필요서류",
                        "v": "인감증명서.인감날인. 신분증"
                      },
                      {
                        "k": "카드납/자동이체변경",
                        "v": "자동이체 지점가능 (신분증)\n카드납 고객센터"
                      },
                      {
                        "k": "계.피 상이시 전자청약 방법",
                        "v": "계.피 성인 각 전자서명\n피보 미성년자 법정대리인 서명가능\n(단! 사망담보 미가입한경우만 가능)"
                      }
                    ]
                  },
                  {
                    "name": "흥국화재",
                    "logo": "icn_blogo_hk_s.svg",
                    "rows": [
                      {
                        "k": "배서방법 (담보변경)",
                        "v": "지점가능 (신분증)"
                      },
                      {
                        "k": "배서방법 (계약자.수익자변경)",
                        "v": "모바일전자서명 가능 /  지점 서면배서 가능"
                      },
                      {
                        "k": "배서시 필요서류",
                        "v": "인감증명서. 인감날인. 신분증"
                      },
                      {
                        "k": "카드납/자동이체변경",
                        "v": "자동이체 지점가능 (신분증, 가족관계증명서)\n카드납 고객센터 (단!13회차이내 지점결재가능)"
                      },
                      {
                        "k": "계.피 상이시 전자청약 방법",
                        "v": "계.피 성인 각 전자서명\n피보 미성년자 법정대리인 서명가능\n(단! 사망담보 미가입한경우만 가능)"
                      }
                    ]
                  },
                  {
                    "name": "하나손보",
                    "logo": "icn_blogo_hnsh_s.png",
                    "rows": [
                      {
                        "k": "배서방법 (담보변경)",
                        "v": "지점가능 (신분증)"
                      },
                      {
                        "k": "배서방법 (계약자.수익자변경)",
                        "v": "앱이나 홈페이지가능 (성인) / 지점서면가능"
                      },
                      {
                        "k": "배서시 필요서류",
                        "v": "인감증명서.인감도장날인. 신분증"
                      },
                      {
                        "k": "카드납/자동이체변경",
                        "v": "자동이체, 카드납 지점가능 (신분증)\n가족카드 (가족관계증명서. 신분증)"
                      },
                      {
                        "k": "계.피 상이시 전자청약 방법",
                        "v": "계.피 성인 각 전자서명\n14세미만 법정대리인서명\n만 14세이상 미성년본인명의 휴대폰서명\n단! 미성년계약 수익자지정시 전자서명불가"
                      }
                    ]
                  },
                  {
                    "name": "예별손보",
                    "logo": "icn_blogo_yb_s.png",
                    "rows": [
                      {
                        "k": "배서방법 (담보변경)",
                        "v": "지점가능 (신분증)"
                      },
                      {
                        "k": "배서방법 (계약자.수익자변경)",
                        "v": "지점 서면 배서 가능"
                      },
                      {
                        "k": "배서시 필요서류",
                        "v": "인감증명서.인감날인. 신분증"
                      },
                      {
                        "k": "카드납/자동이체변경",
                        "v": "자동이체, 카드납 지점가능 (신분증)\n가족카드 (가족관계증명서. 신분증)"
                      },
                      {
                        "k": "계.피 상이시 전자청약 방법",
                        "v": "계.피 성인 각 전자서명\n14세미만 법정대리인서명\n만 14세이상 전자서명 불가"
                      }
                    ]
                  },
                  {
                    "name": "AIG손보",
                    "logo": "icn_blogo_aig_s.png",
                    "rows": [
                      {
                        "k": "배서방법 (담보변경)",
                        "v": "지점가능 (신분증)"
                      },
                      {
                        "k": "배서방법 (계약자.수익자변경)",
                        "v": "지점 서면 배서 가능"
                      },
                      {
                        "k": "배서시 필요서류",
                        "v": "인감증명서.인감날인. 신분증"
                      },
                      {
                        "k": "카드납/자동이체변경",
                        "v": "자동이체, 카드납 지점가능 (신분증)\n가족카드 (가족관계증명서. 신분증)"
                      },
                      {
                        "k": "계.피 상이시 전자청약 방법",
                        "v": "계.피 성인 각 전자서명\n미성년자 전자서명불가"
                      }
                    ]
                  },
                  {
                    "name": "KB손보",
                    "logo": "icn_blogo_kb_s.png",
                    "rows": [
                      {
                        "k": "배서방법 (담보변경)",
                        "v": "지점가능 (신분증)"
                      },
                      {
                        "k": "배서방법 (계약자.수익자변경)",
                        "v": "모바일전자서명 일부가능 /  지점 서면배서 가능"
                      },
                      {
                        "k": "배서시 필요서류",
                        "v": "인감증명서. 인감날인. 신분증"
                      },
                      {
                        "k": "카드납/자동이체변경",
                        "v": "카드납 지점변경가능(신분증, 비번앞두자리)\n가족카드 (가족관계증명서 추가필요)\n자동이체- 지점변경가능"
                      },
                      {
                        "k": "계.피 상이시 전자청약 방법",
                        "v": "계.피 동일 성인일시   전자서명"
                      }
                    ]
                  },
                  {
                    "name": "현대해상",
                    "logo": "icn_blogo_hd_s.png",
                    "rows": [
                      {
                        "k": "배서방법 (담보변경)",
                        "v": "지점가능 (신분증)"
                      },
                      {
                        "k": "배서방법 (계약자.수익자변경)",
                        "v": "모바일전자서명 가능 /  지점 서면배서 가능"
                      },
                      {
                        "k": "배서시 필요서류",
                        "v": "인감증명서. 인감날인. 신분증"
                      },
                      {
                        "k": "카드납/자동이체변경",
                        "v": "카드납 지점변경가능(신분증)\n가족카드 (가족관계증명서 추가필요)\n자동이체- 지점변경가능"
                      },
                      {
                        "k": "계.피 상이시 전자청약 방법",
                        "v": "계.피 성인 각 전자서명\n만15세미만은 친권자서명\n15세이상은 피보험자 본인핸드폰+지문서명"
                      }
                    ]
                  },
                  {
                    "name": "삼성화재",
                    "logo": "icn_blogo_ss_s.png",
                    "rows": [
                      {
                        "k": "배서방법 (담보변경)",
                        "v": "지점가능 (신분증)"
                      },
                      {
                        "k": "배서방법 (계약자.수익자변경)",
                        "v": "모바일전자서명 가능 /  지점 서면배서 가능"
                      },
                      {
                        "k": "배서시 필요서류",
                        "v": "인감증명서. 인감날인. 신분증"
                      },
                      {
                        "k": "카드납/자동이체변경",
                        "v": "카드납 지점변경가능 필요서류 무(콜센타불가)\n가족카드 불가\n자동이체- 지점변경가능, 해지는 불가"
                      },
                      {
                        "k": "계.피 상이시 전자청약 방법",
                        "v": "계.피 성인 각 전자서명\n만15세미만은 친권자서명\n15세이상은 피보험자 본인핸드폰+지문서명"
                      }
                    ]
                  },
                  {
                    "name": "농협손보",
                    "logo": "icn_blogo_nh_s.png",
                    "rows": [
                      {
                        "k": "배서방법 (담보변경)",
                        "v": "지점가능 (신분증)"
                      },
                      {
                        "k": "배서방법 (계약자.수익자변경)",
                        "v": "모바일전자서명 가능 /  지점 서면배서 가능"
                      },
                      {
                        "k": "배서시 필요서류",
                        "v": "인감증명서. 인감날인. 신분증"
                      },
                      {
                        "k": "카드납/자동이체변경",
                        "v": "자동이체, 카드납 지점가능 (신분증)\n가족카드 불가"
                      },
                      {
                        "k": "계.피 상이시 전자청약 방법",
                        "v": "계피동일만가능\n경우에 따라 전자서명 여부 알수있음"
                      }
                    ]
                  },
                  {
                    "name": "라이나손보",
                    "logo": "icn_blogo_cb_s.png",
                    "rows": [
                      {
                        "k": "배서방법 (담보변경)",
                        "v": "지점변경불가, 콜센타"
                      },
                      {
                        "k": "배서방법 (계약자.수익자변경)",
                        "v": "지점변경불가, 콜센타"
                      },
                      {
                        "k": "배서시 필요서류",
                        "v": "-"
                      },
                      {
                        "k": "카드납/자동이체변경",
                        "v": "지점변경불가, 콜센타"
                      },
                      {
                        "k": "계.피 상이시 전자청약 방법",
                        "v": "지점변경불가, 콜센타"
                      }
                    ]
                  },
                  {
                    "name": "생명보험사 공통",
                    "logo": null,
                    "rows": [
                      {
                        "k": "배서방법 (담보변경)",
                        "v": "지점변경불가, 콜센타"
                      },
                      {
                        "k": "배서방법 (계약자.수익자변경)",
                        "v": "지점변경불가, 콜센타"
                      },
                      {
                        "k": "배서시 필요서류",
                        "v": "-"
                      },
                      {
                        "k": "카드납/자동이체변경",
                        "v": "지점변경불가, 콜센타"
                      },
                      {
                        "k": "계.피 상이시 전자청약 방법",
                        "v": "지점변경불가, 콜센타"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "t": "note",
            "text": "계.피 = 계약자·피보험자 / 회사 내부 기준이 바뀔 수 있으니 처리 전 지점 또는 콜센터에 확인하세요."
          }
        ]
      }
    ],
    "d": [
      {
        "id": "d1",
        "folder": "d",
        "title": "보험사별 보험금청구 안내",
        "view": "guide",
        "date": "2026.12.01",
        "views": 0,
        "isNew": true,
        "summary": "39개사 청구 팩스번호·팩스 접수 한도·우편(등기) 접수 주소",
        "body": [
          {
            "t": "sub",
            "text": "청구 FAX · 팩스 접수 한도 · 우편(등기) 접수 주소 | 2026.11.09 기준"
          },
          {
            "t": "h",
            "text": "손해보험",
            "count": "13개사",
            "tone": "navy"
          },
          {
            "t": "table",
            "head": [
              "보험사",
              "보험금 청구 FAX",
              "팩스 접수 한도",
              "우편(등기) 접수 주소",
              "비고"
            ],
            "rows": [
              [
                "AIG손보",
                "02-2011-4607",
                "100만원 이하 (웹 청구 1,000만원)",
                "(우:07326) 서울 영등포구 국제금융로 10, 국제금융센터 Two IFC 26층 AIG손보 보상본부",
                ""
              ],
              [
                "DB손보",
                "0505-181-4862",
                "100만원 이하",
                "(우:54966) 전북 전주시 완산구 서원로 99, 전주우체국 사서함 15호 DB손보 사고접수팀",
                "사망·후유장해·진단비는 원본 제출\n이메일 접수 DB2017@dbins.co.kr"
              ],
              [
                "KB손보",
                "0505-136-6500",
                "100만원 미만",
                "(우:04027) 서울 마포구 양화로 19,(합정동) KB손보 합정빌딩 19층 인보험 사고접수 센터\n(재물·배상: 같은 주소 화재특종보상부)",
                "일반(단체) 0505-136-6600 / 재물·배상 0505-136-6700\n5천만원 이상·사망·위임 건은 원본 제출"
              ],
              [
                "예별손보",
                "0505-088-1646~1649",
                "300만원 미만",
                "(우:07294) 서울 영등포구 문래북로 56, 하스오토메이션코리아빌딩 6층, 예별손보 장기보험금 접수센터",
                "접수 확인 1599-8598"
              ],
              [
                "농협손보",
                "0505-060-7000",
                "1,000만원 이하",
                "(우:03736) 서울 서대문구 경기대로 58, 경기빌딩 503호 농협손보 사고접수팀",
                "단체(공무원·일반) 0505-060-4099 / 농협 임직원 0505-060-4100 / 시군민안전보험 0505-060-4095"
              ],
              [
                "라이나손보",
                "02-6742-3991(치아)\n02-6742-3992(질병,상해)",
                "1,000만원 이하",
                "(우:03187) 서울 종로구 종로6 광화문우체국 사서함 386(서린동) 보험금 청구 서류접수센터",
                ""
              ],
              [
                "롯데손보",
                "0507-333-9999",
                "300만원 미만",
                "(우:04315) 서울 용산구 원효로 90길 11, 용산더프라임빌딩 업무동 20층 롯데손보 장기사고 접수파트",
                "재물·배상책임 02-2094-5973"
              ],
              [
                "메리츠화재",
                "0505-021-3400(3500)",
                "100만원 이하",
                "(우:14623) 경기 부천시 원미구 송내대로 80, 메리츠화재빌딩 6층 사고접수파트",
                ""
              ],
              [
                "삼성화재",
                "0505-162-0872",
                "200만원 미만",
                "(우:07275) 서울 영등포구 영등포로 5길 19, 동아프라임밸리 504호 삼성화재 장기보험 접수팀",
                "단체 0505-161-5040\n재물·배상·펫 우편: (우:07995) 서울 양천구 목동동로 233-3, 삼성화재서비스빌딩 14층 물보험접수팀"
              ],
              [
                "하나손보",
                "0504-3764-0765",
                "300만원 이상 시 원본 (팩스도 가능)",
                "(우:03137) 서울 종로구 창경궁로 117,(인의동, 하나손보빌딩) 6층 장기일반 보상상담 접수센터",
                "이메일 접수 hanaclaim@hanafn.com"
              ],
              [
                "한화손보",
                "0502-779-1004",
                "300만원 이하",
                "(우:07299) 서울 영등포구 경인로 775, 에이스하이테크시티 1동 610호 한화손보 우편접수센터",
                "캐롯 고객 1566-0300"
              ],
              [
                "현대해상",
                "0507-774-6060",
                "1,000만원 이하",
                "(우:07298) 서울 영등포구 문래로 28길 25, 세미콜론문래 s타워 8층 현대해상 장기보험 사고접수 담당",
                "펫 0507-774-6950"
              ],
              [
                "흥국화재",
                "0504-800-0700",
                "X",
                "(우:07254) 서울 영등포구 버드나루로 2길 7,(영등포동2가) 흥국생명빌딩 9층 흥국화재 보험금 접수 담당자",
                "단체 0504-800-0303 / 기업법인 0504-800-2202 / 장기 배상책임 0504-800-0071"
              ]
            ],
            "logoCol": 0,
            "keyCol": 1,
            "keyTone": "blue",
            "logos": [
              "icn_blogo_aig_s.png",
              "icn_blogo_db_s.png",
              "icn_blogo_kb_s.png",
              "icn_blogo_yb_s.png",
              "icn_blogo_nh_s.png",
              "icn_blogo_cb_s.png",
              "icn_blogo_lt_s.png",
              "icn_blogo_mz_s.png",
              "icn_blogo_ss_s.png",
              "icn_blogo_hnsh_s.png",
              "icn_blogo_hh_s.svg",
              "icn_blogo_hd_s.png",
              "icn_blogo_hk_s.svg"
            ]
          },
          {
            "t": "h",
            "text": "생명보험",
            "count": "21개사",
            "tone": "green"
          },
          {
            "t": "table",
            "head": [
              "보험사",
              "보험금 청구 FAX",
              "팩스 접수 한도",
              "우편(등기) 접수 주소",
              "비고"
            ],
            "rows": [
              [
                "ABL생명",
                "02-3299-5544",
                "100만원 이하",
                "(우:03116) 서울 종로구 종로 400, 8층(숭인동, ABL타워) 사고보험금 담당자",
                "사망·장해·진단 제외\n모바일·카카오챗봇 '보험금청구FAX'는 300만원 이하"
              ],
              [
                "AIA생명",
                "02-2021-4540",
                "-",
                "(우:04511) 서울 중구 통일로2길 16(순화동 216), AIA타워 25층 AIA생명 보험금팀",
                ""
              ],
              [
                "DB생명",
                "0505-129-3134",
                "200만원 이하",
                "(우:04799) 서울 성동구 아차산로 17길 48, SK V1 401호 DB생명 보험금 접수 담당자",
                "16시까지 수신분 당일 접수"
              ],
              [
                "IM라이프",
                "1588-4770 접수 후 가상팩스발급",
                "300만원 이하",
                "(우:07261) 서울 영등포구 양산로 91, 리드원지식산업센터 3층 310호 IM라이프 보험금 접수센터",
                "홈페이지(인터넷 고객창구)에서도 가상팩스 발급\n기존 0505-083-5420은 2026.11.12부터 사용 불가"
              ],
              [
                "KB라이프",
                "02-390-4629",
                "100만원 이하",
                "(우:04535) 서울 중구 소공로 70, 포스트타워 2층 KB라이프생명 보험금접수 담당자",
                "사망·장해·진단 제외"
              ],
              [
                "KDB생명",
                "02-2669-6500",
                "1,000만원 이하",
                "(우:07261) 서울 영등포구 양산로 91, 리드원지식산업센터 210호, 파란손해사정 KDB생명 담당",
                ""
              ],
              [
                "NH생명",
                "02-6971-6040",
                "200만원 이하",
                "(우:04156) 서울 마포구 마포대로 89, 마포우체국 사서함 13호 NH생명 지급심사 정보입력팀(미래)",
                "분할보험금 02-6971-6060"
              ],
              [
                "교보생명",
                "1588-1810 접수 가상팩스 발급",
                "1,000만원 이하",
                "(우:07291) 서울 영등포구 영등포로 96, 교보생명빌딩 6층 사고보험금 우편청구 담당자",
                "18시 이후 수신분은 다음 영업일 접수\n사망보험금은 우편 접수 불가"
              ],
              [
                "동양생명",
                "QR청구가능",
                "100만원 이하",
                "[정액] (우:03159) 서울 종로구 종로 33, 그랑서울빌딩 9층 동양생명 보험심사팀 보험금 접수담당자\n[실손] (우:28510) 충북 청주시 상당구 상당로 126, 수협은행 덕일빌딩 5층 동양생명 실손보험금 접수처",
                "고정 팩스번호 없음 (모바일·QR 팩스만 가능)"
              ],
              [
                "라이나생명",
                "02-6944-1200",
                "500만원 이하",
                "(우:03156) 서울 종로구 삼봉로 48,(청진동 188) 라이나타워 18층 보험금 심사팀",
                ""
              ],
              [
                "메트라이프",
                "1588-9600 접수 가상팩스 발급",
                "100만원 이하",
                "(우:03164) 서울 종로구 종로11길 18, G1 Seoul A동 12층 메트라이프생명 클레임서비스팀",
                "사망·장해·암진단·특정성인병 진단은 금액 무관 팩스 불가"
              ],
              [
                "미래에셋",
                "1588-0220 접수 가상팩스 발급",
                "500만원 이하",
                "(우:07207) 서울 영등포구 양평동5가 39, 우림라이온스밸리 A동 1201호 프라임손해사정 미래에셋생명팀",
                "사망 제외"
              ],
              [
                "삼성생명",
                "1577-4118 접수 후 가상팩스 발급",
                "1,000만원 이하",
                "(우:48931) 부산 중구 부산우체국 사서함 189호 삼성생명 사고보험금 접수 담당자",
                "삼성생명 모집건, 수금건 02-3709-5406\n실손·통원은 금액 제한 없음"
              ],
              [
                "신한라이프",
                "1588-5580 접수 가상팩스 발급",
                "1,000만원 이하",
                "(우:04535) 서울 중구 소공로 70, 서울 중앙우체국 사서함 160호 신한라이프 보험금 접수 담당자",
                "사망·진단·장해 제외 / 가상팩스는 발급 당일만 유효"
              ],
              [
                "처브라이프",
                "02-3480-7801",
                "300만원 이하",
                "(우:06162) 서울 강남구 테헤란로 401, 11층(삼성동, 남경센터) 처브라이프생명 보험금 지급팀",
                ""
              ],
              [
                "카디프생명",
                "02-3788-8939",
                "100만원 이하",
                "(우:07258) 서울 영등포구 국회대로 612, 7층·11층 BNP파리바 카디프생명 보험금 담당자",
                "사망·장해·진단은 금액 무관 팩스 불가\n이메일 접수 dl.cardif@cardif.co.kr"
              ],
              [
                "하나생명",
                "1577-1112 접수 가상팩스 발급",
                "500만원 이하",
                "(우:07261) 서울 영등포구 양산로 91, 리드원지식산업센터 2층 201호 하나생명 보험금 접수 담당",
                "사망 접수 불가"
              ],
              [
                "한화생명",
                "1588-6363 접수 가상팩스 발급",
                "100만원 이하",
                "(우:04513) 서울 중구 세종대로 39, 서울상공회의소 6층 한화생명 사고보험금 심사담당자",
                ""
              ],
              [
                "흥국생명",
                "1588-2288 접수 가상팩스 발급",
                "500만원 이하",
                "(우:07254) 서울 영등포구 버드나루로 2길 7,(영등포동2가) 2층 흥국생명 사고접수센터",
                "사망·납입면제 제외"
              ],
              [
                "푸본현대생명",
                "0505-106-0311",
                "100만원 이하",
                "(우:07327) 서울 영등포구 여의나루로 57, 푸본현대생명 보험금팀",
                "사망 제외"
              ],
              [
                "IBK연금보험",
                "02-2270-1577",
                "-",
                "(우:04511) 서울 중구 칠패로 37, HSBC빌딩 19층, IBK연금 고객서비스팀 지급 담당",
                ""
              ]
            ],
            "logoCol": 0,
            "keyCol": 1,
            "keyTone": "blue",
            "logos": [
              "icn_logo_abl_s.png",
              "icn_blogo_aia_s.png",
              "icn_blogo_db_s.png",
              "icn_blogo_iml_s.png",
              "icn_blogo_kb_s.png",
              "icn_logo_kdb_s.svg",
              "icn_blogo_nh_s.png",
              "icn_blogo_kyo_s.svg",
              "icn_logo_dy_s.svg",
              "icn_blogo_lina_s.png",
              "icn_logo_met_s.svg",
              "icn_blogo_mirae_s.svg",
              "icn_blogo_ss_s.png",
              "icn_blogo_sh_s.svg",
              "icn_blogo_cb2_s.png",
              "icn_blogo_cardif_s.png",
              "icn_blogo_hnsh_s.png",
              "icn_blogo_hh_s.svg",
              "icn_blogo_hk_s.svg",
              "icn_blogo_fubon_s.svg",
              null
            ]
          },
          {
            "t": "h",
            "text": "우체국·공제",
            "count": "5개사",
            "tone": "orange"
          },
          {
            "t": "table",
            "head": [
              "보험사",
              "보험금 청구 FAX",
              "팩스 접수 한도",
              "우편(등기) 접수 주소",
              "비고"
            ],
            "rows": [
              [
                "우체국",
                "1599-0100 접수후 가상팩스 발급",
                "100만원 이하",
                "거주 지역별 지급센터로 등기\n· 서울 → 서울 영등포구 선유동2로 6, 5층 청구심사1팀 (우체국금융개발원 제1지급센터)\n· 경인·충청·전북·강원 → 광주 서구 상무중앙로 110, 4층 청구심사2팀 (우체국금융개발원 제2지급센터)\n· 전남 → 광주 동구 제봉로 211 (광주우체국)\n· 부산 → 부산 동구 수정로 9 (부산수정동우체국)\n· 대구·경북 → 대구 동구 동촌로 1 (동대구우체국)\n· 제주 → 서귀포우체국, 제주우체국 직접 접수",
                "가상팩스는 유효기간 지나면 재발급"
              ],
              [
                "수협",
                "1588-4119 접수후 가상팩스 발급",
                "500만원 이하",
                "각 지점내방",
                "진단비, 후유장해 500만원 이하여도 지점내방"
              ],
              [
                "신협",
                "042-720-1570",
                "100만원 이하",
                "각 지점내방 or (우:35209) 대전광역시 서구 한밭대로 745 신협중앙회 17층 사고접수 담당자 앞",
                ""
              ],
              [
                "새마을금고",
                "02-3016-7674",
                "300만원 이하",
                "각 지점내방",
                ""
              ],
              [
                "The-K 교직원공제",
                "02-3278-9696",
                "300만원 이하",
                "(우:07328) 서울 영등포구 여의나루로 50, The-K한국교직원공제회 보험사업부 심사지원팀",
                ""
              ]
            ],
            "logoCol": 0,
            "keyCol": 1,
            "keyTone": "blue",
            "logos": [
              "icn_blogo_postinsu_s.svg",
              null,
              null,
              "icn_blogo_mg_s.svg",
              "icn_blogo_tk_s.svg"
            ]
          },
          {
            "t": "note",
            "text": "팩스 접수는 회사별 금액 한도가 있으며, 초과 시 원본을 등기우편 또는 방문으로 제출해야 합니다. 사망·후유장해·진단 보험금은 대부분 팩스 접수가 안 됩니다."
          },
          {
            "t": "note",
            "text": "팩스는 보낸 쪽에서 도착 여부를 알 수 없으니 발송 후 접수 문자 또는 고객센터로 접수 여부를 꼭 확인하세요. 가상팩스 번호는 유효기간이 있습니다."
          },
          {
            "t": "note",
            "text": "2026.11.09 기준. 번호·주소는 회사 사정으로 예고 없이 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "d2",
        "folder": "d",
        "title": "상황별 청구서류",
        "view": "guide",
        "date": "2026.12.01",
        "views": 0,
        "isNew": true,
        "summary": "공통·실손·정액·진단·사망/장해·교통사고·치아·배상책임 등 36개 상황별 필요서류",
        "body": [
          {
            "t": "sub",
            "text": "상황·담보별 기본 필요서류와 추가·대체 서류, 발급처, 회사별 차이"
          },
          {
            "t": "h",
            "text": "공통서류",
            "count": "5건",
            "tone": "navy"
          },
          {
            "t": "table",
            "head": [
              "상황 / 담보",
              "기본 필요서류",
              "추가·대체 서류 (조건)",
              "발급처",
              "유의사항"
            ],
            "rows": [
              [
                "모든 청구 기본",
                "① 보험금청구서 (계좌번호 포함, 해당 보험사 양식)\n② 개인(신용)정보처리동의서\n③ 청구인(수익자) 신분증 사본 (주민등록증 앞면·운전면허증·여권·외국인등록증)\n④ 상해·재해사고 청구 시: 병원 초진차트 필수 (아래 '재해(상해)사고 입증' 참고)",
                "통장사본: 본인 계좌 확인 가능 시 생략하는 회사 많음 (가족·사업자 계좌는 필요)",
                "보험사 / 본인",
                "우체국: 청구서·위임장·각서 등은 우체국 양식만 인정"
              ],
              [
                "재해(상해)사고 입증",
                "① 병원 초진차트 (초진기록지) - 모든 상해·재해사고 필수 (넘어짐·부딪힘 등 일반 사고 포함)\n② 사고 유형에 따라 사고사실 확인서류 추가\n- 교통사고: 경찰서·소방서 등 공공기관, 손해보험사, 공제조합(버스·화물·택시) 발행 사고사실확인서 (자동차보험 지급결의서 포함)\n- 산재: 요양급여신청서 또는 보험급여지급확인원\n- 군복무 중: 공무상병인증서\n- 의료사고 등 법원분쟁: 법원 판결문\n- 기타 공공기관 신고 사고: 공공기관 사고사실확인서",
                "공공기관 확인서류가 없는 일반 사고(넘어짐 등): 초진차트 + 청구서에 사고내용을 육하원칙으로 상세 기재",
                "공공기관 / 보험사 / 의료기관",
                "초진차트에 사고 경위(언제·어디서·어떻게 다쳤는지)가 기재되어 있어야 함"
              ],
              [
                "미성년자 (피보험자·수익자)",
                "가족관계증명서(상세) 또는 기본증명서 (친권 확인) + 친권자 신분증",
                "한부모 가정: 친권 확인되는 기본증명서 (처브)\n한화생명: 계약관계자 청구, 100만원 미만, 기등록 계좌 송금 시 '수익자확인서'로 대체 가능\n라이나: 친권자 서명 변제의무확인서 또는 대표수익자지정동의서",
                "관공서",
                "처브(라이나손보): 미성년 피보험자는 위임장 없이 친권자 계좌 수령 가능"
              ],
              [
                "대리인 청구·가족계좌 수령 (위임)",
                "① 위임장 (보험사 양식, 인감 날인)\n② 청구권자 인감증명서 (또는 본인서명사실확인서)\n③ 청구권자 개인(신용)정보처리동의서\n④ 대리인 신분증",
                "가족 계좌 입금: 관계 확인서류 (가족관계증명서 등)",
                "보험사 / 관공서",
                "농협생명: 위임 범위 직계존비속·배우자·형제자매\n한화생명: FP·가족 외 제3자 대리접수 시 위임서류 필수"
              ],
              [
                "관공서 서류 유효기간",
                "기본증명서·가족관계증명서 등: 3개월 이내 발급분 (우체국)",
                "농협생명: 관공서 발급서류 90일 이내 원칙",
                "관공서",
                ""
              ]
            ],
            "keyCol": 1
          },
          {
            "t": "h",
            "text": "실손의료비",
            "count": "2건",
            "tone": "green"
          },
          {
            "t": "table",
            "head": [
              "상황 / 담보",
              "기본 필요서류",
              "추가·대체 서류 (조건)",
              "발급처",
              "유의사항"
            ],
            "rows": [
              [
                "입원",
                "① 진단서 (또는 진단명·질병코드·입퇴원기간 기재 입퇴원확인서)\n② 진료비 계산서·영수증\n③ 진료비 세부내역서",
                "DB손보: 50만원 이하면 진단명 포함 입퇴원확인서 또는 진료확인서로 진단서 대체 가능",
                "의료기관",
                "특정 진료과(산부인과·항문외과·비뇨기과·피부과 등)·잦은 청구는 추가서류 요청 가능"
              ],
              [
                "통원(외래)·약제비",
                "① 진료비 계산서·영수증 (날짜별)\n② 진료비 세부내역서\n③ 진단명(질병코드) 기재 서류: 처방전·통원확인서·진단서·소견서·진료확인서 중 1\n④ 약제비: 약제비 계산서·영수증 + 처방전",
                "우체국: 동일 상병당 30만원 이하면 처방전 생략 가능\nDB손보: 비급여 항목 또는 도수치료(급여 포함) 있으면 세부내역서 필수\n농협생명: 2017.4.1 이후 계약은 세부내역서 금액 무관 필수",
                "의료기관 / 약국",
                "표준영수증(법정서식)만 인정. 카드영수증·소득공제용 납입확인서 불가 (우체국)\n실손24(보험개발원) 연계 병원·약국은 서류 발급 없이 전송 청구 가능"
              ]
            ],
            "keyCol": 1
          },
          {
            "t": "h",
            "text": "정액(질병·상해)",
            "count": "4건",
            "tone": "gold"
          },
          {
            "t": "table",
            "head": [
              "상황 / 담보",
              "기본 필요서류",
              "추가·대체 서류 (조건)",
              "발급처",
              "유의사항"
            ],
            "rows": [
              [
                "입원일당",
                "진단명(질병코드)·입원기간이 기재된 서류: 입퇴원확인서 또는 진단서",
                "처브: 간호기록지 추가 요청 가능",
                "의료기관",
                ""
              ],
              [
                "수술비",
                "진단명(질병코드)·수술명·수술일자 포함 서류: 수술확인서, 수술기록지, 또는 이 내용이 포함된 진단서",
                "",
                "의료기관",
                ""
              ],
              [
                "골절·깁스",
                "① 진단서·진료확인서·소견서 중 1\n② 병원 초진차트 (상해사고 필수)\n③ 사고 유형에 따라 응급실 기록지, 자동차보험 지급결의서 등",
                "처브: 처방전·진료확인서·소견서·진료차트 중 선택",
                "의료기관",
                "깁스: 통깁스만 해당, 부목은 보상 제외. 깁스일자·종류 기재 (우체국·한화생명)"
              ],
              [
                "간병인 사용일당 / 간호간병통합",
                "간병인: 업체 직인 간병확인서(기간·금액·간병인) + 영수증(현금영수증·카드전표, 간이영수증 단독 불가) + 사업자등록증 + 입원 확인서류",
                "간호간병통합서비스: 사용 여부·일자 확인되는 진료비 세부내역서·진단서 등",
                "간병업체 / 의료기관",
                "DB손보: 간병인 소속 확인서류(재직증명서 등)까지 요구"
              ]
            ],
            "keyCol": 1
          },
          {
            "t": "h",
            "text": "진단",
            "count": "4건",
            "tone": "teal"
          },
          {
            "t": "table",
            "head": [
              "상황 / 담보",
              "기본 필요서류",
              "추가·대체 서류 (조건)",
              "발급처",
              "유의사항"
            ],
            "rows": [
              [
                "암",
                "① 진단서 (진단명·질병코드·진단일)\n② 조직검사결과지",
                "혈액암(백혈병 등): 골수검사·혈액검사 결과지\n간·폐·췌장·뇌암: 조직검사 불가 시 영상(방사선) 판독결과지 (간은 혈액검사 추가)",
                "의료기관",
                "가입 후 1개월 내 청구 건은 초진기록지 추가 (처브)"
              ],
              [
                "뇌혈관질환 (뇌출혈·뇌경색·뇌졸중)",
                "① 진단서\n② CT·MRI 등 영상 판독결과지",
                "뇌경색: 병력·신경학적 증상(반신마비·구음장애 등) 확인서류 추가 (우체국)",
                "의료기관",
                ""
              ],
              [
                "심장질환 (급성심근경색·허혈성)",
                "① 진단서\n② 관상동맥조영술 결과지\n③ 심장효소검사(CK-MB·트로포닌)\n④ 심전도·심장초음파 결과지",
                "",
                "의료기관",
                ""
              ],
              [
                "기타 진단 (당뇨·치매·표적항암 등)",
                "진단서 + 진단 근거 검사결과지",
                "당뇨: HbA1c 결과지 / 치매: 신경과·정신건강의학과 진단서 + CDR 결과지\n표적항암: 진단서 + 표적항암약물허가치료 확인서(보험사 양식) + 투약내역(처방전·영수증·세부내역서)",
                "의료기관",
                ""
              ]
            ],
            "keyCol": 1
          },
          {
            "t": "h",
            "text": "사망·장해",
            "count": "2건",
            "tone": "slate"
          },
          {
            "t": "table",
            "head": [
              "상황 / 담보",
              "기본 필요서류",
              "추가·대체 서류 (조건)",
              "발급처",
              "유의사항"
            ],
            "rows": [
              [
                "후유장해",
                "후유장해진단서 (발급 전 보험사 콜센터·심사자와 상의 권장)",
                "일반진단서 대체 가능: 만성신부전(최초투석일), 사지절단(X-ray), 인공관절치환(수술기록지), 비장·신장·안구 적출, 장기 전절제·이식\n관절장해: AMA 방식 운동각도 + 정상범위 기재",
                "의료기관",
                "처브: 3차 의료기관(대학·종합병원) 진단 요청"
              ],
              [
                "사망",
                "① 사망진단서(시체검안서) 원본 또는 사본\n② 사망자 기본증명서 (사망사실 기재)",
                "수익자 미지정(법정상속인): 사망자 기준 가족관계증명서(상세)·혼인관계증명서, 2008년 이전 사망은 제적등본\n상속인 1인 대표수령: 각 상속인 위임장 + 인감증명서(또는 본인서명사실확인서)",
                "의료기관 / 주민센터",
                "우체국: 사망진단서 원본 제출 시 기본증명서 생략 가능\n대부분 팩스 접수 불가"
              ]
            ],
            "keyCol": 1
          },
          {
            "t": "h",
            "text": "교통사고 - 자동차보험",
            "count": "1건",
            "tone": "orange"
          },
          {
            "t": "table",
            "head": [
              "상황 / 담보",
              "기본 필요서류",
              "추가·대체 서류 (조건)",
              "발급처",
              "유의사항"
            ],
            "rows": [
              [
                "사고 접수 (본인 차량 사고)",
                "보험사 콜센터에 즉시 사고접수 (보상담당자 배정 후 안내 서류 제출)\n① 개인(신용)정보처리동의서\n② 자동차등록증·운전면허증 사본\n③ 교통사고사실확인원 (경찰서)",
                "경미 사고: 교통사고신속처리협의서\n중과실 사고: 형사합의서 / 개인 손해배상: 민사합의서\n운전자 한정특약(가족 등): 가족관계확인서",
                "보험사 / 경찰서 / 관공서",
                "자동차보험은 팩스 일괄청구가 아니라 사고접수 후 담당자 안내에 따름"
              ]
            ],
            "keyCol": 1
          },
          {
            "t": "h",
            "text": "교통사고 - 상해보험",
            "count": "1건",
            "tone": "orange"
          },
          {
            "t": "table",
            "head": [
              "상황 / 담보",
              "기본 필요서류",
              "추가·대체 서류 (조건)",
              "발급처",
              "유의사항"
            ],
            "rows": [
              [
                "교통사고 부상 → 장기 상해·실손 (입원·수술·골절·실손)",
                "공통서류 + 해당 담보 서류 (위 실손·입원·수술·골절 항목) + 병원 초진차트 (필수) + 교통사고 입증서류",
                "교통사고 입증: 교통사고사실확인원, 자동차보험 지급결의서, 공제조합 사고확인서 중 1",
                "보험사 / 경찰서 / 의료기관",
                "DB손보: 자동차보험 처리 외 개인 건강·운전자보험 청구는 질병/상해 서류 양식으로 접수"
              ]
            ],
            "keyCol": 1
          },
          {
            "t": "h",
            "text": "교통사고 - 운전자보험",
            "count": "5건",
            "tone": "orange"
          },
          {
            "t": "table",
            "head": [
              "상황 / 담보",
              "기본 필요서류",
              "추가·대체 서류 (조건)",
              "발급처",
              "유의사항"
            ],
            "rows": [
              [
                "교통사고처리지원금 (형사합의금)",
                "① 피해자 진단서 (사망 시 사망진단서)\n② 경찰서·검찰청에 제출된 형사합의서 (합의금액 명시)\n③ 공소장\n④ 형사합의금 입금 내역",
                "미합의 시: 공탁서 + 피해자 공탁금 출급 확인서\n처브: 2017.1.1 이후 계약은 피해자 직접 청구 가능 (공통서류 + ①②③)",
                "경찰서 / 법원 / 금융기관",
                "DB손보: 형사합의지원금 위임장 양식 별도"
              ],
              [
                "벌금",
                "① 약식명령서(범죄사실 별지 포함) 또는 법원 판결문\n② 벌금 납부 영수증",
                "",
                "법원 / 검찰",
                ""
              ],
              [
                "변호사선임비용 (방어비용)",
                "① 판결문 또는 구속영장(재소·출소증명서)\n② 공소장 (약식기소 제외)\n③ 변호사 발행 세금계산서",
                "현물급부형(변호사 직접 제공) 상품: 보험사 확인서 양식 별도 (DB손보)",
                "법원 / 변호사사무실",
                ""
              ],
              [
                "면허정지·취소 위로금",
                "① 운전경력증명서\n② 면허정지 처분결정통지서(교육 이수 후) 또는 정지 확인서 / 면허취소 처분결정통지서 또는 취소 확인원",
                "",
                "경찰서",
                ""
              ],
              [
                "자동차보험 할증지원금 / 부상치료비 / 견인비 / 성형수술비",
                "할증지원금: 자동차보험 보험금지급결의서 (대인)\n부상치료비: 치료비 지급결의서 (상해등급 표시) / 자보 미처리 시 진단서\n견인비·긴급비용: 견인비 영수증 + 수리비 견적서 (+ 사고처리확인서)\n자동차사고 성형수술비: 진단서·소견서 (부위·크기·수술내용)",
                "",
                "보험사 / 견인·수리업체 / 의료기관",
                ""
              ]
            ],
            "keyCol": 1
          },
          {
            "t": "h",
            "text": "치아보험",
            "count": "6건",
            "tone": "cobalt"
          },
          {
            "t": "table",
            "head": [
              "상황 / 담보",
              "기본 필요서류",
              "추가·대체 서류 (조건)",
              "발급처",
              "유의사항"
            ],
            "rows": [
              [
                "공통",
                "공통서류 + 해당 보험사 양식 치과치료확인서 (치과에서 작성)",
                "",
                "보험사 / 치과",
                "회사마다 확인서 양식이 다름. 반드시 가입 보험사 양식 사용 (우체국·DB손보·라이나 등 자체 양식)"
              ],
              [
                "충전(레진·아말감·인레이 등) · 크라운",
                "① 치과치료확인서 - 필수기재: 내원일(초진일), 진단명·질병분류코드, 치료 치아번호, 치료 종류(재료), 치료 종료일(장착일)\n② 치과진료기록 사본 (원본대조필)",
                "AIG: X-ray 또는 파노라마 사진 추가, 상해면 사고일자·내용\n처브: 치료세부내역서(당사양식) + 진료비영수증 + 의무기록 사본",
                "치과",
                ""
              ],
              [
                "보철 (임플란트·브릿지·틀니)",
                "① 치과치료확인서 - 필수기재: 발거 영구치 번호·발거일, 진단명·질병코드, 보철 종류, 치료일(임플란트 식립일 / 브릿지·틀니 장착일)\n② 치과진료기록 사본 (원본대조필)\n③ 영구치 발거 전후 X-ray 또는 파노라마 사진",
                "임플란트 재식립: 제거 부위 치아번호·제거일 (라이나)",
                "치과",
                "우체국: 틀니·임플란트·브릿지 청구 시 진료기록 사본 + 발거 전후 X선 사진 추가 제출"
              ],
              [
                "발치·신경치료·스케일링·치조골이식 / 치주질환·방사선",
                "① 치과치료확인서 (해당 치아번호·치료일 등)\n② 요양급여 항목 확인되는 진료비 세부내역서 또는 요양급여비용명세서",
                "처브: 구강검진·스케일링·구내방사선·파노라마 소액 청구는 진료비세부산정내역서만으로 간소화",
                "치과",
                "라이나: 스케일링은 건강보험 적용분만, 연 1회"
              ],
              [
                "치과 통원",
                "국민건강보험 요양급여 항목 확인되는 통원일자별 진료비 영수증 (카드영수증 불가)",
                "처브: + 진료비세부산정내역서, 필요 시 의무기록 사본",
                "치과",
                ""
              ],
              [
                "손보 장기 특약: 영구치 발거·보존치료비",
                "치과치료 진료확인서 - 필수: 치아 위치·번호, 내원 당시 치아상태, 직접 원인, 진단확정일·진료시작/종료일·일수\n+ 치과진료기록 사본",
                "치료 전후 X-ray 또는 판독자료 (필요 시)",
                "치과",
                "DB손보 '치아보험 전용 치료확인서' 양식 별도"
              ]
            ],
            "keyCol": 1
          },
          {
            "t": "h",
            "text": "배상책임·재물",
            "count": "4건",
            "tone": "purple"
          },
          {
            "t": "table",
            "head": [
              "상황 / 담보",
              "기본 필요서류",
              "추가·대체 서류 (조건)",
              "발급처",
              "유의사항"
            ],
            "rows": [
              [
                "일상생활배상책임 - 대인",
                "공통서류 + 피보험자 주민등록등본(가족관계) + 피해자 신분증·개인정보동의서 + 피보험자·피해자 사고확인서(사고경위서)\n+ 피해자 진단서, 초진(응급) 진료차트, 치료비 영수증 + 합의서",
                "후유장해·사망 시 해당 진단서, 휴업손해 시 근로계약서·임금대장 등",
                "보험사 / 의료기관",
                "서류 준비 전 콜센터 사고접수 먼저 (처브)"
              ],
              [
                "일상생활배상책임 - 대물",
                "공통서류 + 사고경위서 + 피해물 사진 + 구입영수증·수리견적서·수리영수증 + 합의서",
                "피해품이 차량이면 차량등록증, 건물이면 건물등기부등본",
                "보험사 / 수리업체",
                ""
              ],
              [
                "누수 (아랫집 피해)",
                "보험금청구서·동의서 + 사고경위서(피보험자·피해자 각각) + 건물등기부등본\n+ 누수 원인부·피해부 사진 + 누수 기술소견서(탐지업체) + 견적서(원인 공사·피해 복구 각각) + 공사대금 영수증(현금영수증·카드·세금계산서)",
                "가족일상생활배상: 주민등록등본 / 임대인배상: 임대차계약서 / 가재도구 피해: 명세서(구매가·구입연월)",
                "보험사 / 등기소 / 수리업체",
                "DB손보: 수리 전에 사고접수 권장"
              ],
              [
                "화재·재물 (건물·가재도구)",
                "화재증명원(화재 시) / 도난신고접수확인원(도난 시) + 동의서\n건물: 건물등기부등본, 건축물대장, 수리비 견적서·영수증\n가재도구: 가재도구명세서(구입연월일), 신품가격 견적서, 수리비 견적서·영수증",
                "임차인: 임대차계약서 사본",
                "소방서 / 경찰서 / 등기소 / 업체",
                ""
              ]
            ],
            "keyCol": 1
          },
          {
            "t": "h",
            "text": "기타",
            "count": "2건",
            "tone": "gray"
          },
          {
            "t": "table",
            "head": [
              "상황 / 담보",
              "기본 필요서류",
              "추가·대체 서류 (조건)",
              "발급처",
              "유의사항"
            ],
            "rows": [
              [
                "해외여행자보험",
                "보험금청구서·동의서 + 여권 사본(사진면·출입국 도장면) + 여행일정 + 신분증",
                "해외 의료비: 치료비 영수증 원본 + 진단서(medical record)\n휴대품 도난: 현지 경찰 Police Report(또는 가이드·호텔 확인서) + 구입영수증\n파손: 수리견적서 또는 수리불가확인서 + 사진\n항공·수하물 지연: 항공사 지연확인서 + 비용 영수증",
                "경찰 / 항공사 / 병원",
                "분실·망실은 보상 안 됨 (처브). 실손보험은 해외 의료비 미보장 (우체국)"
              ],
              [
                "반려동물(펫)보험",
                "보호자 신분증 + 동물등록증 사본 + 보호자 통장 + 펫 전용 청구서 + 개인정보동의서\n+ 진단서(수술 시 필수) + 동물병원 진료비 영수증(세부내역) + 진료기록부",
                "미등록견: 전면·측면 사진 2장 / X-ray 촬영 시 사진(날짜·시간)\n장례비: 폐사확인서·화장증명서",
                "동물병원",
                ""
              ]
            ],
            "keyCol": 1
          }
        ]
      }
    ],
    "e": [
      {
        "id": "e1",
        "folder": "e",
        "title": "26.12월 무이자카드",
        "date": "2026.12.01",
        "views": 0,
        "isNew": true,
        "summary": "자동차보험 카드결제 무이자·부분무이자 (2026.12.01~12.31)",
        "body": [
          {
            "t": "sub",
            "text": "자동차보험 카드결제 · 행사기간 2026.12.01 ~ 12.31 · 5만원 이상 개인신용카드 (법인·체크·선불·기프트 제외)"
          },
          {
            "t": "table",
            "head": [
              "보험사",
              "카드사",
              "무이자",
              "부분무이자   ·   개월(고객부담 이자 회차)"
            ],
            "rows": [
              [
                "삼성화재",
                "삼성",
                "2~5개월",
                "7개월(1~3)  ·  11개월(1~5)  ·  18개월(1~7)  ·  24개월(1~9)"
              ],
              [
                "삼성화재",
                "KB국민",
                "2~5개월",
                "6개월(1~3)  ·  10개월(1~5)  ·  12개월(1~5)  ·  18개월(1~7)  ·  24개월(1~10)"
              ],
              [
                "삼성화재",
                "신한",
                "2~5개월",
                "7개월(1~3)  ·  9개월(1~4)  ·  11개월(1~5)  ·  18개월(1~8)  ·  24개월(1~11)"
              ],
              [
                "삼성화재",
                "현대",
                "2~3개월",
                "8개월(1~4)  ·  10개월(1~5)  ·  12개월(1~6)  ·  18개월(1~9)  ·  24개월(1~12)"
              ],
              [
                "DB손보",
                "KB국민",
                "2~5개월",
                "6개월(1~3)  ·  10개월(1~5)  ·  12개월(1~5)  ·  18개월(1~7)  ·  24개월(1~10)"
              ],
              [
                "DB손보",
                "신한",
                "2~5개월",
                "7개월(1~3)  ·  9개월(1~4)  ·  11개월(1~5)  ·  18개월(1~8)  ·  24개월(1~11)"
              ],
              [
                "DB손보",
                "NH농협",
                "2~6개월",
                "7~10개월(1~3)  ·  12개월(1~4)  ·  18개월(1~5)  ·  24개월(1~6)"
              ],
              [
                "DB손보",
                "현대",
                "2~3개월",
                "8개월(1~4)  ·  10개월(1~5)  ·  12개월(1~6)  ·  18개월(1~9)  ·  24개월(1~12)"
              ],
              [
                "DB손보",
                "삼성",
                "2~5개월",
                "7개월(1~3)  ·  11개월(1~5)  ·  18개월(1~7)  ·  24개월(1~9)"
              ],
              [
                "현대해상",
                "삼성",
                "2~5개월",
                "7개월(1~3)  ·  11개월(1~5)  ·  18개월(1~7)  ·  24개월(1~9)"
              ],
              [
                "현대해상",
                "BC",
                "2~5개월",
                "6개월(1~3)  ·  10개월(1~4)  ·  12개월(1~5)"
              ],
              [
                "현대해상",
                "KB국민",
                "2~5개월",
                "6개월(1~3)  ·  10개월(1~5)  ·  12개월(1~5)"
              ],
              [
                "현대해상",
                "신한",
                "2~5개월",
                "7개월(1~3)  ·  9개월(1~4)  ·  11개월(1~5)"
              ],
              [
                "현대해상",
                "현대",
                "2~3개월",
                "8개월(1~4)  ·  10개월(1~5)  ·  12개월(1~6)  ·  18개월(1~9)  ·  24개월(1~12)"
              ],
              [
                "현대해상",
                "롯데",
                "2~5개월",
                "10개월(1~5)  ·  12개월(1~6)"
              ],
              [
                "메리츠화재",
                "신한",
                "2~5개월",
                "7개월(1~3)  ·  9개월(1~4)  ·  11개월(1~5)  ·  18개월(1~8)  ·  24개월(1~11)"
              ],
              [
                "메리츠화재",
                "KB국민",
                "2~5개월",
                "6개월(1~3)  ·  10개월(1~5)  ·  12개월(1~5)  ·  18개월(1~7)  ·  24개월(1~10)"
              ],
              [
                "메리츠화재",
                "삼성",
                "2~5개월",
                "7개월(1~3)  ·  11개월(1~5)  ·  18개월(1~7)  ·  24개월(1~9)"
              ],
              [
                "메리츠화재",
                "롯데",
                "2~5개월",
                "10개월(1~5)  ·  12개월(1~6)"
              ],
              [
                "KB손보",
                "KB국민",
                "2~5개월",
                "6개월(1~3)  ·  10개월(1~5)  ·  12개월(1~5)  ·  18개월(1~7)  ·  24개월(1~10)"
              ],
              [
                "KB손보",
                "현대",
                "2~3개월",
                "8개월(1~4)  ·  10개월(1~5)  ·  12개월(1~6)  ·  18개월(1~9)  ·  24개월(1~12)"
              ],
              [
                "KB손보",
                "롯데",
                "2~5개월",
                "10개월(1~5)  ·  12개월(1~6)"
              ],
              [
                "KB손보",
                "BC",
                "2~5개월",
                "6개월(1~3)  ·  10개월(1~4)  ·  12개월(1~5)"
              ],
              [
                "KB손보",
                "삼성",
                "2~5개월",
                "7개월(1~3)  ·  11개월(1~5)  ·  18개월(1~7)  ·  24개월(1~9)"
              ],
              [
                "KB손보",
                "신한",
                "2~5개월",
                "7개월(1~3)  ·  9개월(1~4)  ·  11개월(1~5)  ·  18개월(1~8)  ·  24개월(1~11)"
              ],
              [
                "KB손보",
                "NH농협",
                "2~6개월",
                "7~10개월(1~3)  ·  12개월(1~4)  ·  18개월(1~5)  ·  24개월(1~6)"
              ],
              [
                "KB손보",
                "우리",
                "2~5개월",
                "10개월(1~4)  ·  12개월(1~5)"
              ],
              [
                "KB손보",
                "하나",
                "-",
                "6개월(1~3)  ·  10개월(1~4)  ·  12개월(1~5)  ·  18개월(1~8)  ·  24개월(1~11)"
              ],
              [
                "한화손보",
                "BC",
                "2~5개월",
                "6개월(1~3)  ·  10개월(1~4)  ·  12개월(1~5)"
              ],
              [
                "한화손보",
                "삼성",
                "2~5개월",
                "7개월(1~3)  ·  11개월(1~5)  ·  18개월(1~7)  ·  24개월(1~9)"
              ],
              [
                "한화손보",
                "현대",
                "2~3개월",
                "8개월(1~4)  ·  10개월(1~5)  ·  12개월(1~6)  ·  18개월(1~9)  ·  24개월(1~12)"
              ],
              [
                "한화손보",
                "NH농협",
                "2~6개월",
                "7~10개월(1~3)  ·  12개월(1~4)  ·  18개월(1~5)  ·  24개월(1~6)"
              ],
              [
                "한화손보",
                "KB국민",
                "2~5개월",
                "6개월(1~3)  ·  10개월(1~5)  ·  12개월(1~5)  ·  18개월(1~7)  ·  24개월(1~10)"
              ],
              [
                "한화손보",
                "신한",
                "2~5개월",
                "7개월(1~3)  ·  9개월(1~4)  ·  11개월(1~5)  ·  18개월(1~8)  ·  24개월(1~11)"
              ],
              [
                "한화손보",
                "우리",
                "2~5개월",
                "10개월(1~3)  ·  12개월(1~3)"
              ],
              [
                "한화손보",
                "롯데",
                "2~5개월",
                "10개월(1~5)  ·  12개월(1~6)"
              ],
              [
                "한화손보",
                "하나",
                "-",
                "6개월(1~3)  ·  10개월(1~4)  ·  12개월(1~5)  ·  18개월(1~8)  ·  24개월(1~11)"
              ]
            ],
            "logoCol": 0,
            "mergeCol": 0,
            "keyCol": 2,
            "keyTone": "blue",
            "mView": {
              "kind": "pairs",
              "group": 0,
              "name": 1,
              "nameSuffix": "카드",
              "lead": 2,
              "pairs": 3,
              "groupLabel": "보험사",
              "unitLabel": "카드사",
              "leadLabel": "무이자",
              "pairsLabel": "부분무이자",
              "pairSuffix": "회차 고객부담"
            },
            "logos": [
              "icn_blogo_ss_s.png",
              "icn_blogo_ss_s.png",
              "icn_blogo_ss_s.png",
              "icn_blogo_ss_s.png",
              "icn_blogo_db_s.png",
              "icn_blogo_db_s.png",
              "icn_blogo_db_s.png",
              "icn_blogo_db_s.png",
              "icn_blogo_db_s.png",
              "icn_blogo_hd_s.png",
              "icn_blogo_hd_s.png",
              "icn_blogo_hd_s.png",
              "icn_blogo_hd_s.png",
              "icn_blogo_hd_s.png",
              "icn_blogo_hd_s.png",
              "icn_blogo_mz_s.png",
              "icn_blogo_mz_s.png",
              "icn_blogo_mz_s.png",
              "icn_blogo_mz_s.png",
              "icn_blogo_kb_s.png",
              "icn_blogo_kb_s.png",
              "icn_blogo_kb_s.png",
              "icn_blogo_kb_s.png",
              "icn_blogo_kb_s.png",
              "icn_blogo_kb_s.png",
              "icn_blogo_kb_s.png",
              "icn_blogo_kb_s.png",
              "icn_blogo_kb_s.png",
              "icn_blogo_hh_s.svg",
              "icn_blogo_hh_s.svg",
              "icn_blogo_hh_s.svg",
              "icn_blogo_hh_s.svg",
              "icn_blogo_hh_s.svg",
              "icn_blogo_hh_s.svg",
              "icn_blogo_hh_s.svg",
              "icn_blogo_hh_s.svg",
              "icn_blogo_hh_s.svg"
            ]
          },
          {
            "t": "note",
            "text": "부분무이자 표기: \"10개월(1~5)\" = 10개월 할부 시 1~5회차 이자는 고객 부담, 6회차부터 카드사 부담"
          },
          {
            "t": "note",
            "text": "무이자 혜택은 카드사가 제공하며 카드사 사정으로 중도 변경·종료될 수 있습니다. 결제 전 확인 바랍니다."
          }
        ]
      },
      {
        "id": "e2",
        "folder": "e",
        "title": "26.12월 주행거리 할인율",
        "date": "2026.12.01",
        "views": 0,
        "isNew": true,
        "summary": "자동차보험 주행거리(마일리지) 특약 할인율 — 6개사 연령 구간별",
        "body": [
          {
            "t": "sub",
            "text": "2026년 12월 기준 · 개인용 승용차(전기·수소차 제외) · 계기판 사진 등록 · 만기 후 정산(후할인) 기준"
          },
          {
            "t": "table",
            "headTop": [
              {
                "label": "삼성화재",
                "logo": "icn_blogo_ss_s.png",
                "span": 1
              },
              {
                "label": "DB손보",
                "logo": "icn_blogo_db_s.png",
                "span": 2
              },
              {
                "label": "현대해상",
                "logo": "icn_blogo_hd_s.png",
                "span": 1
              },
              {
                "label": "메리츠화재",
                "logo": "icn_blogo_mz_s.png",
                "span": 1
              },
              {
                "label": "KB손보",
                "logo": "icn_blogo_kb_s.png",
                "span": 2
              },
              {
                "label": "한화손보",
                "logo": "icn_blogo_hh_s.svg",
                "span": 3
              }
            ],
            "headSub": [
              "전연령",
              "만30세 이상",
              "만29세 이하",
              "전연령",
              "전연령",
              "만65세 미만",
              "만65세 이상",
              "39세 이하",
              "40~59세",
              "60세 이상"
            ],
            "headFirst": "연간 주행거리",
            "rows": [
              [
                "1,000km 이하",
                "40.0%",
                "41.8%",
                "43.7%",
                "45.2%",
                "47.0%",
                "35.3%",
                "33.6%",
                "42.1%",
                "38.9%",
                "34.4%"
              ],
              [
                "2,000km 이하",
                "34.0%",
                "34.1%",
                "36.2%",
                "36.3%",
                "47.0%",
                "35.3%",
                "33.6%",
                "39.2%",
                "36.2%",
                "32.0%"
              ],
              [
                "3,000km 이하",
                "28.0%",
                "29.6%",
                "31.9%",
                "36.3%",
                "47.0%",
                "30.3%",
                "28.5%",
                "36.3%",
                "33.5%",
                "29.7%"
              ],
              [
                "4,000km 이하",
                "25.0%",
                "25.9%",
                "28.4%",
                "29.3%",
                "31.0%",
                "30.3%",
                "28.5%",
                "33.4%",
                "30.8%",
                "27.3%"
              ],
              [
                "5,000km 이하",
                "23.0%",
                "23.8%",
                "26.3%",
                "29.3%",
                "31.0%",
                "26.5%",
                "24.7%",
                "30.5%",
                "28.1%",
                "24.9%"
              ],
              [
                "6,000km 이하",
                "22.0%",
                "20.4%",
                "23.1%",
                "22.0%",
                "31.0%",
                "22.6%",
                "20.7%",
                "27.6%",
                "25.5%",
                "22.5%"
              ],
              [
                "7,000km 이하",
                "21.0%",
                "19.5%",
                "22.2%",
                "22.0%",
                "31.0%",
                "22.6%",
                "20.7%",
                "24.7%",
                "22.8%",
                "20.2%"
              ],
              [
                "8,000km 이하",
                "18.0%",
                "18.1%",
                "20.8%",
                "22.0%",
                "31.0%",
                "22.6%",
                "20.7%",
                "21.8%",
                "20.1%",
                "17.8%"
              ],
              [
                "9,000km 이하",
                "16.0%",
                "14.9%",
                "17.7%",
                "17.8%",
                "14.0%",
                "17.3%",
                "15.3%",
                "18.9%",
                "17.4%",
                "15.4%"
              ],
              [
                "10,000km 이하",
                "12.0%",
                "13.2%",
                "16.1%",
                "17.8%",
                "14.0%",
                "17.3%",
                "15.3%",
                "16.0%",
                "14.7%",
                "13.1%"
              ],
              [
                "11,000km 이하",
                "9.0%",
                "8.2%",
                "11.2%",
                "8.5%",
                "14.0%",
                "7.5%",
                "5.1%",
                "13.1%",
                "12.1%",
                "10.7%"
              ],
              [
                "12,000km 이하",
                "5.0%",
                "6.5%",
                "9.6%",
                "8.5%",
                "14.0%",
                "7.5%",
                "5.1%",
                "10.2%",
                "9.4%",
                "8.3%"
              ],
              [
                "13,000km 이하",
                "3.0%",
                "4.3%",
                "7.5%",
                "4.9%",
                "2.0%",
                "5.4%",
                "3.0%",
                "7.3%",
                "6.7%",
                "5.9%"
              ],
              [
                "14,000km 이하",
                "2.0%",
                "3.7%",
                "6.9%",
                "4.9%",
                "2.0%",
                "5.4%",
                "3.0%",
                "4.4%",
                "4.0%",
                "3.6%"
              ],
              [
                "15,000km 이하",
                "1.0%",
                "3.2%",
                "6.4%",
                "4.9%",
                "2.0%",
                "5.4%",
                "3.0%",
                "1.5%",
                "1.3%",
                "1.2%"
              ],
              [
                "16,000km 이하",
                "-",
                "-",
                "-",
                "2.2%",
                "2.0%",
                "-",
                "-",
                "-",
                "-",
                "-"
              ],
              [
                "17,000km 이하",
                "-",
                "-",
                "-",
                "2.2%",
                "2.0%",
                "-",
                "-",
                "-",
                "-",
                "-"
              ],
              [
                "18,000km 이하",
                "-",
                "-",
                "-",
                "2.2%",
                "-",
                "-",
                "-",
                "-",
                "-",
                "-"
              ]
            ],
            "mView": {
              "kind": "matrix",
              "groupLabel": "보험사",
              "bandLabel": "연령",
              "distLabel": "주행거리",
              "bestLabel": "가장 높은 할인율"
            },
            "hi": [
              [
                5
              ],
              [
                5
              ],
              [
                5
              ],
              [
                8
              ],
              [
                5
              ],
              [
                5
              ],
              [
                5
              ],
              [
                5
              ],
              [
                8
              ],
              [
                4
              ],
              [
                5
              ],
              [
                5
              ],
              [
                3
              ],
              [
                3
              ],
              [
                3
              ],
              [
                4
              ],
              [
                4
              ],
              [
                4
              ]
            ],
            "grid": true
          },
          {
            "t": "note",
            "text": "빨간 굵은 글씨(노란 칸) = 해당 주행거리에서 할인율이 가장 높은 보험사"
          },
          {
            "t": "note",
            "text": "표의 주행거리는 연간 환산 주행거리입니다. 보험사마다 할인 구간이 달라, 각 주행거리가 속한 구간의 할인율을 표시했습니다. (DB손보는 500km 단위 구간)"
          },
          {
            "t": "note",
            "text": "연령 기준: DB손보·한화손보는 피보험자 나이, KB손보는 만65세 기준으로 할인율이 다릅니다."
          },
          {
            "t": "note",
            "text": "전기·수소차, 커넥티드카 방식, 다인승 차량 등은 할인율이 다를 수 있습니다."
          },
          {
            "t": "note",
            "text": "긴급출동서비스 등 특약보험료는 할인 대상에서 제외되며, 할인율은 보험사 사정에 따라 변경될 수 있습니다."
          }
        ]
      }
    ],
    "d-form": [
      {
        "id": "f1",
        "folder": "d-form",
        "title": "AIG손보",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "손해보험 · 양식 2건",
        "logo": "icn_blogo_aig_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서(작성방법 포함)",
            "url": "https://www.aig.co.kr/downLoadFiles.do?fileId=17220&fileSeq=1&fileType=CT&fileGb=&viewType=",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.aig.co.kr/downLoadFiles.do?fileId=17120&fileSeq=1&fileType=CT&fileGb=&viewType=",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "손해보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f2",
        "folder": "d-form",
        "title": "DB손보",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "손해보험 · 양식 8건",
        "logo": "icn_blogo_db_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.idbins.com/pcweb/bizxpress/ct/dc/__etc/DB손해보험-[장기보상]보험금청구서(표준)_7P 20260729.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "개인(신용)정보처리동의서(상세)",
            "url": "https://www.idbins.com/pcweb/bizxpress/ct/dc/__etc/DB손해보험-[장기보상]보험금청구서(상세)_4P 20260729.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "작성예시",
            "url": "https://www.idbins.com/pcweb/bizxpress/ct/dc/__etc/DB손해보험-[장기보상]보험금청구서(작성예시)_7P 20260729.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.idbins.com/pcweb/bizxpress/ct/dc/__etc/치아보험전용 치료확인서_250120.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "펫보험 청구서",
            "url": "https://www.idbins.com/pcweb/bizxpress/ct/dc/__etc/DB손해보험-[장기보상]보험금청구서(펫보험)_9P 20260729.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "사고경위서",
            "url": "https://www.idbins.com/pcweb/bizxpress/ct/dc/__etc/ba25.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "가전제품 고장수리비용 체크리스트",
            "url": "https://www.idbins.com/pcweb/bizxpress/ct/dc/__etc/신) 고장수리비용담보 체크리스트.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "재물배상 청구서",
            "url": "https://www.idbins.com/pcweb/bizxpress/ct/dc/__etc/보험금청구서_일반보상_2024.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "손해보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f3",
        "folder": "d-form",
        "title": "KB손보",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "손해보험 · 양식 5건",
        "logo": "icn_blogo_kb_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.kbinsure.co.kr/images/claim_svc/reqdoc_genal.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "작성예시",
            "url": "https://www.kbinsure.co.kr/images/claim_svc/reqdoc_genal_sample.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.kbinsure.co.kr/images/claim_svc/dntl_clnc_cnfsht.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "펫보험 청구서",
            "url": "https://www.kbinsure.co.kr/images/claim_svc/reqdoc_pet.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "재물배상 청구서",
            "url": "https://www.kbinsure.co.kr/images/claim_svc/reqdoc_prprt.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "손해보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f4",
        "folder": "d-form",
        "title": "농협손보",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "손해보험 · 양식 5건",
        "logo": "icn_blogo_nh_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.nhfire.co.kr/file/service/%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C_V20.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "작성예시",
            "url": "https://www.nhfire.co.kr/file/service/%EC%B2%AD%EA%B5%AC%EC%84%9C%EC%9E%91%EC%84%B1%EC%98%88%EC%8B%9C_V05.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "개인(신용)정보처리동의서",
            "url": "https://www.nhfire.co.kr/file/service/%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EB%A5%BC%EC%9C%84%ED%95%9C%EC%83%81%EC%84%B8%EB%8F%99%EC%9D%98%EC%84%9C_V07.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.nhfire.co.kr/file/service/%EC%B9%98%EC%95%84%EB%B3%B4%ED%97%98%EC%B9%98%EB%A3%8C%ED%99%95%EC%9D%B8%EC%84%9C_V08.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "펫보험 청구서",
            "url": "https://www.nhfire.co.kr/file/service/%EB%B0%98%EB%A0%A4%EB%8F%99%EB%AC%BC%EC%B2%AD%EA%B5%AC%EC%84%9C%EB%A5%98_V4.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "손해보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f5",
        "folder": "d-form",
        "title": "라이나손보",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "손해보험 · 양식 5건",
        "logo": "icn_blogo_cb_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.chubb.com/content/dam/chubb-sites/chubb-com/kr-kr/claims/individual-insurance/documents/pdf/claims-form-personal-insurance-202603.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.chubb.com/content/dam/chubb-sites/chubb-com/kr-kr/claims/individual-insurance/documents/pdf/treatment-confirmation-dental-insurance-202603.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "기술소견서(가전제품수리 확인서)",
            "url": "https://www.chubb.com/content/dam/chubb-sites/chubb-com/kr-kr/claims/individual-insurance/documents/pdf/electronics-repair-confirmation-202603.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "펫보험 청구서",
            "url": "https://www.chubb.com/content/dam/chubb-sites/chubb-com/kr-kr/claims/individual-insurance/documents/pdf/claims-form-pet-insurance-202603.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "재물배상 청구서",
            "url": "https://www.chubb.com/content/dam/chubb-sites/chubb-com/kr-kr/claims/individual-insurance/documents/pdf/claims-form-property-insurance-202603.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "손해보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f6",
        "folder": "d-form",
        "title": "롯데손보",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "손해보험 · 양식 4건",
        "logo": "icn_blogo_lt_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.lotteins.co.kr/web/C/D/C/cdc_claim_0502.jsp (양식출력 > 저장 버튼으로 받은 원본 PDF)",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.lotteins.co.kr/web/C/D/C/cdc_claim_0502.jsp (양식출력 > 저장 버튼으로 받은 원본 PDF)",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "재물배상 청구서",
            "url": "https://www.lotteins.co.kr/web/C/D/C/cdc_claim_0502.jsp (양식출력 > 저장 버튼으로 받은 원본 PDF)",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "재물배상 청구서 작성예시",
            "url": "https://www.lotteins.co.kr/download?filePath=down%252Cbosang&fileName=GI_claim_form_20260409_E.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "손해보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f7",
        "folder": "d-form",
        "title": "메리츠화재",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "손해보험 · 양식 6건",
        "logo": "icn_blogo_mz_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://cmdown.meritzfire.com/manager/cm/document/meritzfire_claim_form.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "개인(신용)정보처리동의서",
            "url": "https://cmdown.meritzfire.com/manager/cm/document/personal_info_consent_form.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://cmdown.meritzfire.com/manager/cm/document/cure_confirm.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "기술소견서(가전제품수리)",
            "url": "https://cmdown.meritzfire.com/manager/cm/document/tec_opinion_document.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "사고경위서",
            "url": "https://cmdown.meritzfire.com/manager/cm/document/acd_circumstance.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "펫보험 청구서(배상책임 포함)",
            "url": "https://cmdown.meritzfire.com/manager/cm/document/pet_liability_claim_merge.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "손해보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f8",
        "folder": "d-form",
        "title": "삼성화재",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "손해보험 · 양식 9건",
        "logo": "icn_blogo_ss_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.samsungfire.com/download/claim/claim_new.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "재물배상 청구서",
            "url": "https://www.samsungfire.com/download/claim/claim_new_property.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "재물배상 청구서 샘플",
            "url": "https://www.samsungfire.com/download/claim/claim_new_property_S.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "가전제품 체크리스트",
            "url": "https://www.samsungfire.com/download/claim/claim_new_homeapplist.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "가전제품 체크리스트 샘플",
            "url": "https://www.samsungfire.com/download/claim/claim_new_homeapplist_S.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "사고경위서",
            "url": "https://www.samsungfire.com/download/claim/claim_trouble_paper.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "펫보험 청구서",
            "url": "https://www.samsungfire.com/download/claim/claim_pet.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.samsungfire.com/download/claim/claim_dental.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "작성예시",
            "url": "https://www.samsungfire.com/download/claim/claim_new_S.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "손해보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f9",
        "folder": "d-form",
        "title": "예별손보",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "손해보험 · 양식 4건",
        "logo": "icn_blogo_yb_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.yebyeol.co.kr/webdocs/resources/files/rw031010dm/inbohum_chunggu.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.yebyeol.co.kr/webdocs/resources/files/rw031010dm/dental_confirmation.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "사고경위서(재물배상 사고확인서)",
            "url": "https://www.yebyeol.co.kr/webdocs/resources/files/rw031010dm/excident.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "재물배상 청구서",
            "url": "https://www.yebyeol.co.kr/webdocs/resources/files/rw031010dm/jemul_bohum_bohum_chunggusu.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "손해보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f10",
        "folder": "d-form",
        "title": "하나손보",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "손해보험 · 양식 3건",
        "logo": "icn_blogo_hnsh_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서(장기 청구안내 포함)",
            "url": "https://www.hanainsure.co.kr/download?a=healthRewardGuide1_1",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.hanainsure.co.kr/download/b22209e8f1",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "작성예시",
            "url": "https://www.hanainsure.co.kr/download/bf96400b44",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "손해보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f11",
        "folder": "d-form",
        "title": "한화손보",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "손해보험 · 양식 5건",
        "logo": "icn_blogo_hh_s.svg",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.hwgeneralins.com/upload/download/customer/insurance.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.hwgeneralins.com/upload/download/customer/dent.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "펫보험 청구서",
            "url": "https://www.hwgeneralins.com/upload/download/customer/insurance_pet.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "사고경위서",
            "url": "https://www.hwgeneralins.com/upload/download/customer/trip_accident.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "작성예시",
            "url": "https://www.hwgeneralins.com/upload/download/popup/insurance_sample.jpg",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "손해보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f12",
        "folder": "d-form",
        "title": "현대해상",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "손해보험 · 양식 9건",
        "logo": "icn_blogo_hd_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.hi.co.kr/FileActionServlet/download/1/data/202604/a0f22bfc3a5e90b60de035acb203fb7f.pdf/청구서_예시.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료(청구서 포함)",
            "url": "https://www.hi.co.kr/FileActionServlet/download/1/data/202604/7ab507bae3b03977be0dcd6a506e07d0.pdf/청구서_치과치료.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "재물배상 청구서",
            "url": "https://www.hi.co.kr/FileActionServlet/download/1/data/202604/d76a198057302ee0fd0347ee5f87524e.pdf/%EC%B2%AD%EA%B5%AC%EC%84%9C%EC%9E%AC%EB%AC%BC.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "가전제품 고장수리비용",
            "url": "https://www.hi.co.kr/FileActionServlet/download/1/data/202206/cae22a245b51a52170bb3e293cedddc1.pdf/%EA%B0%80%EC%A0%84%EC%A0%9C%ED%92%88%20%EA%B3%A0%EC%9E%A5%EC%88%98%EB%A6%AC%EB%B9%84%EC%9A%A9%20%ED%8C%8C%EC%9D%BC.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "배상책임 청구서",
            "url": "https://www.hi.co.kr/FileActionServlet/download/1/data/202604/49a2a97fd32e4450cf15bcdddc044673.pdf/%EC%B2%AD%EA%B5%AC%EC%84%9C%EB%B0%B0%EC%83%81_%EA%B3%B5%ED%86%B5.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "펫보험 청구서",
            "url": "https://www.hi.co.kr/FileActionServlet/download/1/data/202604/268e368f77d1790105defee2ca265e5f.pdf/%EC%B2%AD%EA%B5%AC%EC%84%9C%ED%8E%AB%EB%B3%B4%ED%97%98_%EC%9D%98%EB%A3%8C%EB%B9%84.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "펫보험 배상책임 청구서",
            "url": "https://www.hi.co.kr/FileActionServlet/download/1/data/202604/1134c76b2b58d5466c7e91ab74da72dd.pdf/%EC%B2%AD%EA%B5%AC%EC%84%9C%ED%8E%AB%EB%B3%B4%ED%97%98_%EB%B0%B0%EC%83%81.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "배상책임 청구서(가족용)",
            "url": "https://www.hi.co.kr/FileActionServlet/download/1/data/202604/3701ad7f1d9fb24f458f8c62bc5039b9.pdf/%EC%B2%AD%EA%B5%AC%EC%84%9C%EB%B0%B0%EC%83%81_%EA%B0%80%EC%A1%B1%EC%9A%A9.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "개인(신용)정보처리동의서(배상 피해자용)",
            "url": "https://www.hi.co.kr/FileActionServlet/download/1/data/202604/63cc011baaebeaa85b727695411b9bf1.pdf/%EA%B0%9C%EC%9D%B8%EC%A0%95%EB%B3%B4%EB%8F%99%EC%9D%98%EC%84%9C(%EB%B0%B0%EC%83%81)_%ED%94%BC%ED%95%B4%EC%9E%90%EC%9A%A9.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "손해보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f13",
        "folder": "d-form",
        "title": "흥국화재",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "손해보험 · 양식 3건",
        "logo": "icn_blogo_hk_s.svg",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.heungkukfire.co.kr/common/downfile/1775036893317891.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "재물배상 청구서",
            "url": "https://www.heungkukfire.co.kr/common/downfile/1775036909287957.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.heungkukfire.co.kr/common/downfile/1727169493839206.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "손해보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f14",
        "folder": "d-form",
        "title": "ABL생명",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 3건",
        "logo": "icn_logo_abl_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.abllife.co.kr/cms/adm/attach/attach03/attach032/attach0322/attach03223/%EC%82%AC%EA%B3%A0%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C20260410.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "작성예시",
            "url": "https://www.abllife.co.kr/cms/adm/attach/attach03/attach032/attach0322/attach03223/%EC%82%AC%EA%B3%A0%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C%EC%9E%91%EC%84%B1%EC%98%88%EC%8B%9C_202410.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.abllife.co.kr/cms/adm/attach/attach03/attach032/attach0322/attach03223/그외기타서류20250908.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f15",
        "folder": "d-form",
        "title": "AIA생명",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 2건",
        "logo": "icn_blogo_aia_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.aia.co.kr/content/dam/kr-wise/ko/docs/customer/forms/claims/AIA_kr_Form001_202603.pdf.coredownload.inline.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.aia.co.kr/content/dam/kr-wise/ko/docs/customer/forms/claims/AIA_kr_Form05_202507.pdf.coredownload.inline.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f16",
        "folder": "d-form",
        "title": "DB생명",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 3건",
        "logo": "icn_blogo_db_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.idblife.com/assets/Guide_Accident_B.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "작성예시(성년)",
            "url": "https://www.idblife.com/assets/Guide_Accident_adult_sample.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.idblife.com/assets/Tooth_treament_sample_20250918.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f17",
        "folder": "d-form",
        "title": "IM라이프",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 3건",
        "logo": "icn_blogo_iml_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.imlifeins.co.kr/www/downloadChk.do#%2FDownload%2Finfo%2F%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "작성예시",
            "url": "https://www.imlifeins.co.kr/www/downloadChk.do#%2FDownload%2Finfo%2F%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C_%EC%9E%91%EC%84%B1%EC%98%88%EC%8B%9C.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.imlifeins.co.kr/www/downloadChk.do#%2FDownload%2Finfo%2F12.%20%EC%B9%98%EA%B3%BC%EC%B9%98%EB%A3%8C%20%ED%99%95%EC%9D%B8%EC%84%9C_2025.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f18",
        "folder": "d-form",
        "title": "KB라이프",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 3건",
        "logo": "icn_blogo_kb_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.kblife.co.kr/api/archive/archives/download-for-guide/fileDown/sago_report1.do",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "작성예시",
            "url": "https://www.kblife.co.kr/api/archive/archives/download-for-guide/fileView/sago_report_ex1.do",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.kblife.co.kr/api/archive/archives/download-for-guide/fileDown/sago_report7.do",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f19",
        "folder": "d-form",
        "title": "KDB생명",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 3건",
        "logo": "icn_logo_kdb_s.svg",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.kdblife.co.kr/api/downloadFile.do?is8859=1&paramJson=%7B%22reqInfo%22%3A%7B%22category%22%3A%22data_pdf%2Fcustomer%2F2020%22%2C%22fileName%22%3A%22%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C_%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%9A%A9.pdf%22%2C%22sysFileName%22%3A%22ef3180982e94038ffa82005280513038.pdf%22%7D%7D",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "개인(신용)정보처리동의서",
            "url": "https://www.kdblife.co.kr/api/downloadFile.do?is8859=1&paramJson=%7B%22reqInfo%22%3A%7B%22category%22%3A%22data_pdf%2Fcustomer%2F2020%22%2C%22fileName%22%3A%22%5B%ED%95%84%EC%88%98%5D%EB%B3%B4%ED%97%98%EA%B8%88%20%EC%B2%AD%EA%B5%AC%EB%A5%BC%20%EC%9C%84%ED%95%9C%20%EC%83%81%EC%84%B8%20%EB%8F%99%EC%9D%98%EC%84%9C.pdf%22%2C%22sysFileName%22%3A%224073111c707403fffc32611200854007.pdf%22%7D%7D",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.kdblife.co.kr/api/downloadFile.do?is8859=1&paramJson=%7B%22reqInfo%22%3A%7B%22category%22%3A%22data_pdf%2Fcustomer%2F2020%22%2C%22fileName%22%3A%22%EC%82%AC%EA%B3%A0%EB%B3%B4%ED%97%98%EA%B8%88_%EC%B9%98%EA%B3%BC%EC%B9%98%EB%A3%8C%ED%99%95%EC%9D%B8%EC%84%9C%5B%EC%B9%98%EA%B3%BC%20%EB%B3%91_%EC%9D%98%EC%9B%90%20%EC%9E%91%EC%84%B1%EC%9A%A9%5D.pdf%22%2C%22sysFileName%22%3A%22SAGO_03.pdf%22%7D%7D",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f20",
        "folder": "d-form",
        "title": "NH생명",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 3건",
        "logo": "icn_blogo_nh_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.nhlife.co.kr/ho/zz/FileDwld2.nhl#Isamt_Bilgf.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "작성예시",
            "url": "https://www.nhlife.co.kr/ho/zz/FileDwld2.nhl#BilgDcm_Sple.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.nhlife.co.kr/ho/zz/FileDwld2.nhl#Isamt_tooth.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f21",
        "folder": "d-form",
        "title": "교보생명",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 4건",
        "logo": "icn_blogo_kyo_s.svg",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서및상세동의서",
            "url": "https://www.kyobo.com/file/ajax/rn-download?fName=/dta/2026/04/30/YjgzY2YyODEt_%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C%20%EB%B0%8F%20%EC%83%81%EC%84%B8%20%EB%8F%99%EC%9D%98%EC%84%9C(26.4%EC%9B%94).pdf&rName=%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C%20%EB%B0%8F%20%EC%83%81%EC%84%B8%20%EB%8F%99%EC%9D%98%EC%84%9C(26.4%EC%9B%94).pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "작성예시",
            "url": "https://www.kyobo.com/file/ajax/rn-download?fName=/dta/2026/04/30/M2ZlOTFiNWYt_%EC%9E%91%EC%84%B1%EC%98%88%EC%8B%9C(26.4).pdf&rName=%EC%9E%91%EC%84%B1%EC%98%88%EC%8B%9C(26.4).pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "개인(신용)정보처리동의서(요약)",
            "url": "https://www.kyobo.com/file/ajax/rn-download?fName=/dta/2026/04/30/NzBiYjc3MjQt_%EC%9A%94%EC%95%BD%20%EB%8F%99%EC%9D%98%EC%84%9C(26.4%EC%9B%94).pdf&rName=%EC%9A%94%EC%95%BD%20%EB%8F%99%EC%9D%98%EC%84%9C(26.4%EC%9B%94).pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.kyobo.com/file/ajax/rn-download?fName=/dta/2023/09/19/NjI1OGUyMDQt_%EC%B9%98%EC%95%84%EC%B9%98%EB%A3%8C%ED%99%95%EC%9D%B8%EC%84%9C.pdf&rName=%EC%B9%98%EC%95%84%EC%B9%98%EB%A3%8C%ED%99%95%EC%9D%B8%EC%84%9C.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f22",
        "folder": "d-form",
        "title": "동양생명",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 2건",
        "logo": "icn_logo_dy_s.svg",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서및동의서",
            "url": "https://www.myangel.co.kr/api/fileUp/downloadFi#CUS120261105002767508001",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.myangel.co.kr/api/fileUp/downloadFi#CUS120260108001273341001",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f23",
        "folder": "d-form",
        "title": "라이나생명",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 2건",
        "logo": "icn_blogo_lina_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서(양식및예시)",
            "url": "https://www.lina.co.kr/cms/upload/upload/cms/wss/insrmoney_doc/1/A0124.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.lina.co.kr/cms/upload/upload/docs/claim/exam/A0294.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f24",
        "folder": "d-form",
        "title": "메트라이프",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 2건",
        "logo": "icn_logo_met_s.svg",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서및동의서",
            "url": "https://cyber.metlife.co.kr/data/channel/common/attachingFiles/304",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "작성예시",
            "url": "https://cyber.metlife.co.kr/data/channel/common/attachingFiles/303",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f25",
        "folder": "d-form",
        "title": "미래에셋",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 3건",
        "logo": "icn_blogo_mirae_s.svg",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://life.miraeasset.com/Cmmn/cmmnFileDown2.do?filePath=%2Fupload%2Flife%2Fdown%2FneedDocu&fileName=%25EB%25B3%25B4%25ED%2597%2598%25EA%25B8%2588%25EC%25B2%25AD%25EA%25B5%25AC%25EC%2584%259C%25EB%25A5%2598.pdf&downFileName=%25EB%25B3%25B4%25ED%2597%2598%25EA%25B8%2588%25EC%25B2%25AD%25EA%25B5%25AC%25EC%2584%259C%25EB%25A5%2598.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "작성예시",
            "url": "https://life.miraeasset.com/Cmmn/cmmnFileDown2.do?filePath=%2Fupload%2Flife%2Fdown%2FneedDocu&fileName=%25EB%25B3%25B4%25ED%2597%2598%25EA%25B8%2588%25EC%25B2%25AD%25EA%25B5%25AC%25EC%2584%259C%25EB%25A5%2598_%25EC%2598%2588%25EC%258B%259C.pdf&downFileName=%25EB%25B3%25B4%25ED%2597%2598%25EA%25B8%2588%25EC%25B2%25AD%25EA%25B5%25AC%25EC%2584%259C%25EB%25A5%2598_%25EC%2598%2588%25EC%258B%259C.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://life.miraeasset.com/Cmmn/cmmnFileDown2.do?filePath=%2Fupload%2Flife%2Fdown%2FneedDocu&fileName=%25EC%25B9%2598%25EA%25B3%25BC%25EC%25A7%2584%25EB%25A3%258C%25ED%2599%2595%25EC%259D%25B8%25EC%2584%259C_202311(%25EC%25B5%259C%25EC%25A2%2585).pdf&downFileName=%25EC%25B9%2598%25EA%25B3%25BC%25EC%25A7%2584%25EB%25A3%258C%25ED%2599%2595%25EC%259D%25B8%25EC%2584%259C_202311(%25EC%25B5%259C%25EC%25A2%2585).pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f26",
        "folder": "d-form",
        "title": "삼성생명",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 3건",
        "logo": "icn_blogo_ss_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.samsunglife.com/dcms/upload/2026/10/19/1%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C(%EA%B0%9C%EC%9D%B8)_261008.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "작성예시",
            "url": "https://www.samsunglife.com/dcms/upload/2026/10/19/5%EB%B3%B4%ED%97%98%EA%B8%88%20%EC%B2%AD%EA%B5%AC%EC%84%9C(%EC%A0%84%EC%B2%B4)%EC%98%88%EC%8B%9C_261008_%ED%99%88%ED%8E%98%EC%9D%B4%EC%A7%80.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.samsunglife.com/dcms/upload/2025/03/07/%EC%B9%98%EA%B3%BC%EC%B9%98%EB%A3%8C%ED%99%95%EC%9D%B8%EC%84%9C%20%EA%B3%B5%EC%96%91%EC%8B%9D%20%EB%B0%8F%20%EC%98%88%EC%8B%9C_20250307.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f27",
        "folder": "d-form",
        "title": "신한라이프",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 3건",
        "logo": "icn_blogo_sh_s.svg",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서및상세동의서",
            "url": "https://www.shinhanlife.co.kr/bizxpress/cdh/cdhf/ps/pa/dc/__etc/%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C%20%EB%B0%8F(%ED%95%84%EC%88%98)%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EB%A5%BC%EC%9C%84%ED%95%9C%EC%83%81%EC%84%B8%EB%8F%99%EC%9D%98%EC%84%9C_2026.04.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "작성예시",
            "url": "https://www.shinhanlife.co.kr/bizxpress/cdh/cdhf/ps/pa/dc/__etc/%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C%EC%9E%91%EC%84%B1%EC%98%88%EC%8B%9C_202608.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.shinhanlife.co.kr/bizxpress/cdh/cdhf/ps/pa/dc/__etc/%EC%B9%98%EC%95%84%EC%B9%98%EB%A3%8C%ED%99%95%EC%9D%B8%EC%84%9C_2509.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f28",
        "folder": "d-form",
        "title": "처브라이프",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 2건",
        "logo": "icn_blogo_cb2_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.chubblife.co.kr/resources/upload_file/2026/04/01/20260401000000000_1.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과(덴탈케어 청구서)",
            "url": "https://www.chubblife.co.kr/resources/upload_file/2026/04/01/20260401000000000_2.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f29",
        "folder": "d-form",
        "title": "카디프생명",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 1건",
        "logo": "icn_blogo_cardif_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.cardif.co.kr/cmsHtml/customer-center/HCWGI001M/(9-01)%20%EB%B3%B4%ED%97%98%EA%B8%88%20%EC%B2%AD%EA%B5%AC%EC%84%9C%20%EB%B0%8F%20%EC%83%81%EC%84%B8%20%EB%8F%99%EC%9D%98%EC%84%9C_v3.0.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f30",
        "folder": "d-form",
        "title": "푸본현대생명",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 2건",
        "logo": "icn_blogo_fubon_s.svg",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.fubonhyundai.com/common/docDown.do",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.fubonhyundai.com/common/docDown.do",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f31",
        "folder": "d-form",
        "title": "하나생명",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 3건",
        "logo": "icn_blogo_hnsh_s.png",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.hanalife.co.kr/home/download2.do?fileName=HO_CS/Insurance_Claim_Form_Indiv_202610.pdf&downFileName=%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C(%EA%B0%9C%EC%9D%B8).pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "작성예시",
            "url": "https://www.hanalife.co.kr/home/download2.do?fileName=HO_CS/Insurance_Claim_Form_Indiv_Sample_202610.pdf&downFileName=%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C(%EA%B0%9C%EC%9D%B8)_%EC%98%88%EC%8B%9C.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.hanalife.co.kr/home/download2.do?fileName=HO_CS/%EC%B9%98%EA%B3%BC%EC%B9%98%EB%A3%8C%ED%99%95%EC%9D%B8%EC%84%9C_202607.pdf&downFileName=%EC%B9%98%EA%B3%BC%EC%B9%98%EB%A3%8C%ED%99%95%EC%9D%B8%EC%84%9C.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f32",
        "folder": "d-form",
        "title": "한화생명",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 3건",
        "logo": "icn_blogo_hh_s.svg",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://file.hanwhalife.com/attach/accident/%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "작성예시",
            "url": "https://file.hanwhalife.com/attach/accident/formimg1_2.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://file.hanwhalife.com/attach/accident/%EC%B9%98%EA%B3%BC%EC%B9%98%EB%A3%8C%20%ED%99%95%EC%9D%B8%EC%84%9C.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f33",
        "folder": "d-form",
        "title": "흥국생명",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "생명보험 · 양식 2건",
        "logo": "icn_blogo_hk_s.svg",
        "attachments": [
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://www.heungkuklife.co.kr/jsps/cyber/file/180509_dentistCheck.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.heungkuklife.co.kr/jsps/cyber/file/insurance_claim.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "생명보험 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f34",
        "folder": "d-form",
        "title": "The-K 교직원공제",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "우체국·공제 · 양식 1건",
        "logo": "icn_blogo_tk_s.svg",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서",
            "url": "https://www.ktcu.or.kr/media/doc/20231023/2023102314629.pdfx",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "우체국·공제 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      },
      {
        "id": "f35",
        "folder": "d-form",
        "title": "우체국",
        "date": "2026.12.02",
        "views": 0,
        "isNew": true,
        "summary": "우체국·공제 · 양식 2건",
        "logo": "icn_blogo_postinsu_s.svg",
        "attachments": [
          {
            "kind": "link",
            "name": "청구서(개인정보동의 포함)",
            "url": "https://m.epostlife.go.kr/cms/docimg/i-board/form/2023/12/insu_claim_09.pdf",
            "ext": "PDF"
          },
          {
            "kind": "link",
            "name": "치과치료확인서",
            "url": "https://m.epostlife.go.kr/cms/docimg/i-board/form/2023/10/insu_claim_10.pdf",
            "ext": "PDF"
          }
        ],
        "body": [
          {
            "t": "sub",
            "text": "우체국·공제 · 보험사 공식 홈페이지 원본 | 2026.12.02 기준"
          },
          {
            "t": "note",
            "text": "각 양식은 보험사 공식 홈페이지의 PDF 원본으로 연결됩니다. 보험사 사정으로 주소가 바뀔 수 있습니다."
          }
        ]
      }
    ]
  }
};
