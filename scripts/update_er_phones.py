#!/usr/bin/env python3
"""Conservative monthly check for explicitly labeled emergency-room direct numbers."""
import html
import json
import datetime
import pathlib
import re
import urllib.request
from urllib.parse import urlparse

ROOT = pathlib.Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"
PHONE = re.compile(r"(?<!\d)(?:0\d{1,2}[-.\s]?)?\d{3,4}[-.\s]?\d{4}(?!\d)")
LABEL = re.compile(r"응급실\s*(?:직통|직접|전화번호|연락처|전화)\s*[:：]?\s*", re.I)
ROW = re.compile(r"\{d:'[^']+',n:'(?P<name>[^']+)',a:'[^']+',rep:'(?P<rep>[^']+)',er:'(?P<er>[^']*)',source:'(?P<source>[^']+)'\}")
# Explicit hospital-owned pages only; third-party sources are excluded.
ALLOWED = {
    "서울특별시 서남병원": {"www.seoulnamhospital.or.kr"},
    "한강수병원": {"www.hangangsoo.co.kr", "hangangsoo.co.kr"},
    "명지성모병원": {"www.myongji-sm.co.kr"},
    "대림성모병원": {"www.drh.co.kr"},
}

# Existing registered hospital web domains, for read-only comparison.
# A third-party page or a PDF is not treated as proof of an ER direct number.
AUDIT_HOSTS = {
    "이대서울병원 응급의료센터": {"seoul.eumc.ac.kr"},
    "서울부민병원": {"bumin.co.kr", "www.bumin.co.kr"},
    "미즈메디병원": {"www.mizmedi.com", "mizmedi.com"},
    "우리들병원": {"seoul.wooridul.co.kr"},
    "이대목동병원 응급의료센터": {"mokdong.eumc.ac.kr"},
    "한림대학교 한강성심병원": {"hangang.hallym.or.kr"},
    "한강수병원": {"www.hangangsoo.co.kr", "hangangsoo.co.kr"},
    "성애병원": {"www.sungae.co.kr", "sungae.co.kr"},
    "가톨릭대학교 여의도성모병원": {"www.cmcsungmo.or.kr", "cmcsungmo.or.kr"},
    "한림대학교 강남성심병원": {"kangnam.hallym.or.kr"},
    "명지성모병원": {"www.myongji-sm.co.kr", "myongji-sm.co.kr"},
    "대림성모병원": {"drh.co.kr", "www.drh.co.kr"},
    "씨엠병원": {"www.cm-hospital.co.kr", "cm-hospital.co.kr"},
    "영등포병원": {"www.ydphospital.com", "ydphospital.com"},
}
# Candidates for previously missing numbers remain restricted to ALLOWED.
def normalize(number):
    digits = re.sub(r"\D", "", number)
    if digits.startswith("02") and len(digits) in (9, 10):
        return "02-" + digits[2:-4] + "-" + digits[-4:]
    if digits.startswith("0") and len(digits) in (10, 11):
        return digits[:3] + "-" + digits[3:-4] + "-" + digits[-4:]
    return None

def lookup(url, name, representative):
    host = (urlparse(url).hostname or "").lower()
    if host not in AUDIT_HOSTS.get(name, set()) or urlparse(url).scheme != "https":
        return None
    request = urllib.request.Request(url, headers={"User-Agent": "EmergencyHospitalContactAudit/1.0"})
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            if (urlparse(response.geturl()).hostname or "").lower() not in AUDIT_HOSTS.get(name, set()):
                return None
            if response.headers.get_content_type() not in ("text/html", "application/xhtml+xml"):
                return None
            raw = response.read(1500000)
            charset = response.headers.get_content_charset() or "utf-8"
            page = raw.decode(charset, errors="replace")
    except Exception as exc:
        print(f"{name}: unable to check official page ({type(exc).__name__})")
        return None
    # Preserve tag boundaries as spaces to avoid joining unrelated table cells.
    plain = html.unescape(re.sub(r"<[^>]*>", " ", re.sub(r"(?is)<(script|style)\b.*?</\1>", " ", page)))
    plain = re.sub(r"\s+", " ", plain)
    return extract_number(plain, representative)

def extract_number(plain, representative):
    matches = set()
    for label in LABEL.finditer(plain):
        # Only numbers immediately after an explicit direct-contact label.
        snippet = plain[label.end():label.end()+28]
        hit = PHONE.match(snippet.lstrip())
        if hit:
            candidate = normalize(hit.group())
            if candidate and re.sub(r"\D", "", candidate) != re.sub(r"\D", "", representative):
                matches.add(candidate)
    for hit in re.finditer(r"문의\s*전화\s*[:：]?\s*(?P<number>02[-.\s]?\d{3,4}[-.\s]?\d{4})\s*\(\s*응급실\s*간호\s*\)", plain):
        candidate = normalize(hit.group("number"))
        if candidate and re.sub(r"\D", "", candidate) != re.sub(r"\D", "", representative):
            matches.add(candidate)
    return next(iter(matches)) if len(matches) == 1 else None

def main():
    original = INDEX.read_text(encoding="utf-8")
    updated = original
    attempted = 0
    added = 0
    unresolved = 0
    details = []
    for row in ROW.finditer(original):
        name, number = row.group("name"), row.group("er")
        source = row.group("source")
        entry = {"name": name, "registered": number, "source": source}
        if (urlparse(source).hostname or "").lower() not in AUDIT_HOSTS.get(name, set()) or urlparse(source).scheme != "https":
            entry["status"] = "manual_review"
            details.append(entry)
            continue
        attempted += 1
        found = lookup(source, name, row.group("rep"))
        if not found:
            unresolved += 1
            entry["status"] = "unconfirmed"
        elif number and normalize(number) == found:
            entry["status"] = "matched"
        elif number:
            entry.update(status="difference_review", candidate=found)
        elif (urlparse(source).hostname or "").lower() in ALLOWED.get(name, set()):
            added += 1
            old = row.group(0)
            updated = updated.replace(old, old.replace("er:''", "er:'" + found + "'", 1), 1)
            entry.update(status="added", candidate=found)
        else:
            entry.update(status="candidate_review", candidate=found)
        details.append(entry)
        print(f"{name}: {entry['status']}")
    counts = {status: sum(x["status"] == status for x in details) for status in ("matched", "difference_review", "candidate_review", "manual_review")}
    (ROOT / "er-check-status.json").write_text(json.dumps({"lastRun": datetime.datetime.now(datetime.timezone.utc).isoformat(), "attempted": attempted, "added": added, "unconfirmed": unresolved, "total": len(details), **counts, "details": details}, ensure_ascii=False, indent=2), encoding="utf-8")
    if updated != original:
        INDEX.write_text(updated, encoding="utf-8")
    else:
        print("No verified changes")

if __name__ == "__main__":
    main()
