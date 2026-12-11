#!/usr/bin/env python3
"""BoBi 디자인 규칙 점검 — docs/design-system.md 의 규칙을 정적으로 검사.

사용: python3 scripts/ds-audit.py [--out docs/ds-audit]
결과: README.md (요약), findings.csv (위치별), by-file.csv, by-rule.csv
범위: *.css, *.html (<style> 블록 + style=""), *.js (CSS 문자열 + style 문자열)
제외: handoff/, docs/, assets/, styles/tokens/, 토큰 정의 줄(--이름: 값)
"""
import argparse
import csv
import os
import re
import subprocess
from collections import Counter, defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

RULES = {
    "C1": "글자 대비 — 캡션 회색 #7C8B97(--ink-3) · 비활성 외 #AEB9C2(--ink-4) 글자",
    "C2": "흰 글자 + 밝은 바탕 (대비 4.5:1 미만)",
    "C8": "색 날값 (hex · rgb · white)",
    "S1": "글자 크기 날값 (px 직접 지정)",
    "S1b": "글자 크기 단계 밖 값",
    "S2": "굵기 800 · 900",
    "S3": "컨트롤 높이 사다리 밖 (22 · 32 · 40 · 44 · 48)",
    "P1": "간격 4의 배수 밖",
    "P1b": "간격 날값 (4의 배수지만 토큰 아님)",
    "P2": "컨트롤 높이 ↔ 좌우 여백 불일치 (표 1)",
    "R1": "둥글기 단계 밖 (4 · 8 · 12 · 16 · 24 · full)",
    "X1": "!important",
    "X2": "style=\"\" 인라인 스타일",
    "B1": "브레이크포인트 960 · 1320 밖",
}

FONT_OK = {12, 13, 14, 15, 17, 19, 20, 24}
FONT_OK_LANDING = FONT_OK | {22, 30}
HEIGHT_OK = {22, 32, 40, 44, 48}
RADIUS_OK = {4, 8, 12, 16, 24}
PAD_BY_HEIGHT = {22: 8, 32: 12, 40: 16, 44: 16, 48: 20}
BP_OK = {959, 960, 961, 1319, 1320, 1321}
CONTROL_SEL = re.compile(r"(btn|button|chip|pill|seg|tab\b|tab-|badge|tag\b|input|select|pg-|page-btn|trigger|fab)", re.I)
DISABLED_SEL = re.compile(r"(disabled|placeholder|\.off\b|empty|inactive|\.dim)", re.I)
BRIGHT_BG = re.compile(
    r"background(-color)?\s*:\s*[^;]*("
    r"#42BAFF|#66E1FF|#2BA4EE|#12D5CF|#FFA87A|#3FB984|#6FE8E4|"
    r"var\(--brand\)|var\(--brand-hover\)|var\(--brand-bright\)|var\(--theme\)|var\(--c-med\)|"
    r"var\(--g-(report|unclaimed|coverage|consult)\))",
    re.I,
)
WHITE_TEXT = re.compile(r"(^|[;\s{])color\s*:\s*(#fff\b|#ffffff\b|white\b|var\(--white\))", re.I)
HEX = re.compile(r"#[0-9a-fA-F]{3,8}\b")
RGB = re.compile(r"\brgba?\([^)]*\)")
PX = re.compile(r"(-?\d+(?:\.\d+)?)px")

BLOCK = re.compile(r"([^{}]*)\{([^{}]*)\}")
STYLE_TAG = re.compile(r"<style[^>]*>(.*?)</style>", re.S | re.I)
STYLE_ATTR = re.compile(r"style=\"([^\"]*)\"|style='([^']*)'")
MEDIA = re.compile(r"@media[^{]*")


def files():
    out = subprocess.run(["git", "ls-files"], cwd=ROOT, capture_output=True, text=True).stdout.split()
    keep = []
    for f in out:
        if f.startswith(("handoff/", "docs/", "assets/", "styles/tokens/", "scripts/")):
            continue
        if f.endswith((".css", ".html", ".js")):
            keep.append(f)
    return keep


def line_of(text, pos):
    return text.count("\n", 0, pos) + 1


def decls(body):
    for d in body.split(";"):
        if ":" not in d:
            continue
        p, v = d.split(":", 1)
        p = p.strip().lower()
        if p.startswith("--") or not re.match(r"^[a-z-]+$", p):
            continue
        yield p, v.strip()


def check_block(sel, body, ctx, add):
    sel_c = " ".join(sel.split())[-120:]
    landing = "landing" in ctx["file"]
    height = None
    padx = None
    for p, v in decls(body):
        vl = v.lower()
        if "!important" in vl:
            add("X1", sel_c, f"{p}: {v}")
        # 색
        if p in ("color", "background", "background-color", "border", "border-color", "border-top", "border-bottom",
                 "border-left", "border-right", "fill", "stroke", "box-shadow", "outline", "outline-color", "text-decoration-color"):
            for m in HEX.findall(v) + RGB.findall(v):
                add("C8", sel_c, f"{p}: {m}")
            if re.search(r"(^|\s)white(\s|$|!)", vl):
                add("C8", sel_c, f"{p}: white")
        if p == "color":
            if re.search(r"var\(--ink-3\)|#7c8b97", vl):
                add("C1", sel_c, f"color: {v}")
            if re.search(r"var\(--ink-4\)|#aeb9c2", vl) and not DISABLED_SEL.search(sel):
                add("C1", sel_c, f"color: {v}")
        # 글자
        if p == "font-size":
            m = PX.search(v)
            if m and "var(" not in vl:
                n = float(m.group(1))
                add("S1", sel_c, f"font-size: {v}")
                ok = FONT_OK_LANDING if landing else FONT_OK
                if n not in ok:
                    add("S1b", sel_c, f"font-size: {v}")
        if p == "font-weight" and re.match(r"^(800|900)", vl):
            add("S2", sel_c, f"font-weight: {v}")
        # 높이
        if p in ("height", "min-height") and CONTROL_SEL.search(sel):
            m = PX.fullmatch(v.replace("!important", "").strip())
            if m:
                n = int(float(m.group(1)))
                if n >= 18 and n <= 60:
                    if p == "height":
                        height = n
                    if n not in HEIGHT_OK:
                        add("S3", sel_c, f"{p}: {v}")
        # 간격
        if re.match(r"^(padding|margin|gap|row-gap|column-gap)(-[a-z]+)?$", p):
            if "var(" in vl or "calc(" in vl:
                pass
            else:
                vals = [float(x) for x in PX.findall(v)]
                for n in vals:
                    if n == 0:
                        continue
                    if abs(n) % 4 != 0:
                        add("P1", sel_c, f"{p}: {v}")
                        break
                else:
                    if vals:
                        add("P1b", sel_c, f"{p}: {v}")
            if p == "padding":
                parts = v.replace("!important", "").split()
                if len(parts) in (2, 3, 4):
                    m = PX.fullmatch(parts[1])
                    if m:
                        padx = int(float(m.group(1)))
            if p in ("padding-left", "padding-inline"):
                m = PX.fullmatch(v.split()[0]) if v.split() else None
                if m:
                    padx = int(float(m.group(1)))
        # 둥글기
        if p.startswith("border-radius") or p.endswith("-radius"):
            if "var(" not in vl:
                for x in PX.findall(v):
                    n = float(x)
                    if n == 0 or n >= 99:
                        continue
                    if n not in RADIUS_OK:
                        add("R1", sel_c, f"{p}: {v}")
                        break
    # 흰 글자 + 밝은 바탕
    if WHITE_TEXT.search(" " + body) and BRIGHT_BG.search(body):
        add("C2", sel_c, "color: #fff + 밝은 바탕")
    # 높이 ↔ 여백
    if height in PAD_BY_HEIGHT and padx is not None and CONTROL_SEL.search(sel):
        want = PAD_BY_HEIGHT[height]
        if padx != want:
            add("P2", sel_c, f"높이 {height} · 좌우 {padx} (기준 {want})")


def scan_css(text, base_line, ctx, add_at):
    for m in BLOCK.finditer(text):
        sel, body = m.group(1), m.group(2)
        if sel.strip().startswith("@font-face") or ":root" in sel and all(
            d.strip().startswith("--") or not d.strip() for d in body.split(";")
        ):
            continue
        ln = base_line + line_of(text, m.start(2)) - 1
        check_block(sel, body, ctx, lambda r, s, v, ln=ln: add_at(r, s, v, ln))
    for m in MEDIA.finditer(text):
        for x in PX.findall(m.group(0)):
            if int(float(x)) not in BP_OK:
                add_at("B1", "@media", m.group(0).strip(), base_line + line_of(text, m.start()) - 1)
                break


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=os.path.join(ROOT, "docs", "ds-audit"))
    a = ap.parse_args()
    findings = []

    for f in files():
        text = open(os.path.join(ROOT, f), encoding="utf-8", errors="replace").read()
        ctx = {"file": f}

        def add_at(rule, sel, val, ln, f=f):
            findings.append((f, ln, rule, sel, val))

        if f.endswith(".css"):
            scan_css(text, 1, ctx, add_at)
        elif f.endswith(".html"):
            for m in STYLE_TAG.finditer(text):
                scan_css(m.group(1), line_of(text, m.start(1)), ctx, add_at)
            for m in STYLE_ATTR.finditer(text):
                body = m.group(1) or m.group(2) or ""
                if "{{" in body:
                    continue
                ln = line_of(text, m.start())
                add_at("X2", "[style]", body[:80], ln)
                check_block("[style]", body, ctx, lambda r, s, v, ln=ln: add_at(r, s, v, ln))
        elif f.endswith(".js"):
            scan_css(text, 1, ctx, add_at)
            for m in STYLE_ATTR.finditer(text):
                body = m.group(1) or m.group(2) or ""
                if "${" in body or "+" in body:
                    continue
                ln = line_of(text, m.start())
                add_at("X2", "[style]", body[:80], ln)
                check_block("[style]", body, ctx, lambda r, s, v, ln=ln: add_at(r, s, v, ln))

    os.makedirs(a.out, exist_ok=True)
    with open(os.path.join(a.out, "findings.csv"), "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["file", "line", "rule", "selector", "value"])
        for row in sorted(findings, key=lambda r: (r[0], r[1], r[2])):
            w.writerow(row)

    by_rule = Counter(r[2] for r in findings)
    by_file = defaultdict(Counter)
    for r in findings:
        by_file[r[0]][r[2]] += 1
    rule_ids = list(RULES)
    with open(os.path.join(a.out, "by-rule.csv"), "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["rule", "description", "count", "files"])
        for r in rule_ids:
            w.writerow([r, RULES[r], by_rule[r], sum(1 for c in by_file.values() if c[r])])
    with open(os.path.join(a.out, "by-file.csv"), "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["file", "total"] + rule_ids)
        for f, c in sorted(by_file.items(), key=lambda x: -sum(x[1].values())):
            w.writerow([f, sum(c.values())] + [c[r] for r in rule_ids])

    # 값 빈도 (상위)
    val_counts = defaultdict(Counter)
    for f, ln, r, s, v in findings:
        if r in ("S1b", "S3", "R1", "P1", "C8", "S2", "B1"):
            key = v.split(":", 1)[-1].strip() if r != "C8" else v.split(":", 1)[-1].strip().upper()
            val_counts[r][key] += 1

    by_area = defaultdict(Counter)
    for f, ln, r, s, v in findings:
        parts = f.split("/")
        area = "/".join(parts[:2]) if parts[0] == "pages" else (parts[0] if len(parts) > 1 else "(루트)")
        by_area[area][r] += 1

    rev = subprocess.run(["git", "rev-parse", "--short", "HEAD"], cwd=ROOT, capture_output=True, text=True).stdout.strip()
    L = []
    L.append("# 디자인 규칙 점검 결과\n")
    L.append(f"- 기준: `docs/design-system.md` · 커밋 {rev} · `python3 scripts/ds-audit.py`")
    L.append(f"- 대상 파일: {len(files())}개 · 위반 위치 {len(findings):,}건 · 위반 파일 {len(by_file)}개")
    L.append("- 원본: `findings.csv` (위치별) · `by-file.csv` · `by-rule.csv`\n")
    L.append("## 규칙별\n")
    L.append("| 규칙 | 내용 | 건수 | 파일 수 |")
    L.append("| --- | --- | --- | --- |")
    for r in rule_ids:
        L.append(f"| {r} | {RULES[r]} | {by_rule[r]:,} | {sum(1 for c in by_file.values() if c[r])} |")
    L.append("\n## 영역별\n")
    cols = ["C1", "C2", "C8", "S1b", "S2", "S3", "P1", "P2", "R1", "X1", "X2"]
    L.append("| 영역 | 합계 | " + " | ".join(cols) + " |")
    L.append("| --- | --- | " + " | ".join("---" for _ in cols) + " |")
    for area, c in sorted(by_area.items(), key=lambda x: -sum(x[1].values())):
        L.append(f"| `{area}` | {sum(c.values()):,} | " + " | ".join(str(c[x]) for x in cols) + " |")
    L.append("\n## 위반 상위 파일 20\n")
    L.append("| 파일 | 합계 | C2 흰 글자 | C8 색 | S 글자·높이 | P 간격 | R1 둥글기 | X 덮어쓰기 |")
    L.append("| --- | --- | --- | --- | --- | --- | --- | --- |")
    for f, c in sorted(by_file.items(), key=lambda x: -sum(x[1].values()))[:20]:
        s_ = c["S1b"] + c["S2"] + c["S3"]
        p_ = c["P1"] + c["P1b"] + c["P2"]
        x_ = c["X1"] + c["X2"]
        L.append(f"| `{f}` | {sum(c.values()):,} | {c['C2']} | {c['C8']} | {s_} | {p_} | {c['R1']} | {x_} |")
    L.append("\n## 자주 나온 값\n")
    names = {"S1b": "글자 크기 단계 밖", "S3": "컨트롤 높이 사다리 밖", "R1": "둥글기 단계 밖", "P1": "간격 4의 배수 밖", "C8": "색 날값", "S2": "굵기", "B1": "브레이크포인트"}
    for r in ("C8", "S1b", "S2", "S3", "P1", "R1", "B1"):
        top = ", ".join(f"`{k}` {n}" for k, n in val_counts[r].most_common(10))
        L.append(f"- {r} {names[r]}: {top}")
    L.append("\n## C2 흰 글자 + 밝은 바탕 — 전체 위치\n")
    L.append("| 파일 | 줄 | 선택자 |")
    L.append("| --- | --- | --- |")
    for f, ln, r, s, v in sorted(x for x in findings if x[2] == "C2"):
        L.append(f"| `{f}` | {ln} | `{s.strip()[:70]}` |")
    L.append("\n## P2 높이 ↔ 여백 불일치 — 전체 위치\n")
    L.append("| 파일 | 줄 | 선택자 | 값 |")
    L.append("| --- | --- | --- | --- |")
    for f, ln, r, s, v in sorted(x for x in findings if x[2] == "P2"):
        L.append(f"| `{f}` | {ln} | `{s.strip()[:60]}` | {v} |")
    L.append("\n## 한계\n")
    L.append("- 정규식 기반 정적 점검 · JS 계산 값 제외")
    L.append("- C2: 같은 선언 블록 안의 글자색 · 바탕색 조합만 (상속 · 다른 선택자 조합 제외)")
    L.append("- S3 · P2: 클래스 이름 기준 컨트롤 추정 (btn · chip · pill · tab · badge · input · select · page 등)")
    L.append("- 메뉴 테마 화면의 `var(--brand)` 바탕: 테마색 치환 전제로 C2 포함")
    open(os.path.join(a.out, "README.md"), "w", encoding="utf-8").write("\n".join(L) + "\n")
    print(f"{len(findings)} findings → {a.out}")
    for r in rule_ids:
        print(f"  {r:4} {by_rule[r]:6}  {RULES[r]}")


if __name__ == "__main__":
    main()
