#!/usr/bin/env python3
"""Build Seoul Onnuri restaurant JSON from official CSV exports (no API key).
Usage: python build_restaurants.py merchants.csv seoul_shops.csv --out restaurants.json
Existing data is preserved unless --replace is specified. Unmatched merchants are
reported separately; no guessed coordinates are generated.
"""
import argparse, csv, io, json, re, unicodedata, zipfile
from pathlib import Path
from collections import defaultdict

MERCHANT_SOURCE = "https://www.data.go.kr/data/3060079/fileData.do"
SHOP_SOURCE = "https://www.data.go.kr/data/15083033/fileData.do"

def read_csv(path):
    p = Path(path)
    if zipfile.is_zipfile(p):
        with zipfile.ZipFile(p) as z:
            candidates = [n for n in z.namelist() if n.lower().endswith(".csv")]
            seoul = [n for n in candidates if "서울" in n or "seoul" in n.lower()]
            if len(seoul) == 1: candidates = seoul
            if len(candidates) != 1:
                raise ValueError("ZIP에서 서울 CSV 파일 하나를 추출해 입력하세요.")
            raw = z.read(candidates[0])
    else:
        raw = p.read_bytes()
    for enc in ("utf-8-sig", "cp949", "euc-kr"):
        try:
            content = raw.decode(enc)
            break
        except UnicodeDecodeError:
            continue
    else:
        raise ValueError("지원하지 않는 CSV 인코딩")
    return list(csv.DictReader(io.StringIO(content)))

def norm(s):
    return re.sub(r"[\W_]+", "", unicodedata.normalize("NFKC", str(s or "")).lower())
def value(row, *names):
    data = {norm(k): str(v or "").strip() for k,v in row.items()}
    return next((data[norm(n)] for n in names if data.get(norm(n))), "")
def addrkey(s):
    # Retain district, road/lot identifier and complete building number.
    s = unicodedata.normalize("NFKC", s or "").strip()
    s = re.sub(r"\([^)]*\)", " ", s)
    s = re.sub(r"^서울특별시\s*", "서울 ", s)
    m = re.search(r"(서울\s+[가-힣]+구)\s+(.+?(?:로|길|동|가))\s*(\d+(?:-\d+)?)(?!\d)", s)
    return norm(" ".join(m.groups())) if m else ""
def flag(s):
    n = norm(s)
    if n in {"y","yes","true","1","가능","가맹","사용가능","취급","o","○","등록","가맹점"} or s.strip()=="○":
        return True
    if n in {"n","no","false","0","불가","미가맹","미취급","x","미등록"} or s.strip()=="×":
        return False
    return None

def restaurant(row):
    large = value(row, "상권업종대분류명")
    cat = value(row, "상권업종소분류명","업종")
    return large in {"음식","음식점","음식점업"} and not re.search(r"카페|커피|제과|베이커리|떡집|주점|술집|호프|유흥", cat)

def build(merchants, shops):
    index = defaultdict(list)
    for s in shops:
        if value(s,"시도명","시도") not in {"서울","서울특별시"} or not restaurant(s): continue
        name = value(s,"상호명","상가명")
        branch = value(s,"지점명")
        address = value(s,"도로명주소","지번주소")
        try:
            lat,lon = float(value(s,"위도")),float(value(s,"경도"))
        except ValueError: continue
        if not (37.4 <= lat <= 37.75 and 126.75 <= lon <= 127.2): continue
        entry = (name,address,lat,lon,value(s,"상권업종소분류명"))
        for key in {addrkey(value(s,"도로명주소")),addrkey(value(s,"지번주소"))}-{""}:
            for n in {norm(name), norm(name+branch)}-{""}:
                index[(n,key)].append(entry)
    result, unmatched = [],[]
    for m in merchants:
        name = value(m,"가맹점명","상호명")
        city = value(m,"시도","시도명")
        gu = value(m,"시군구","시군구명")
        address = value(m,"주소","소재지","가맹점주소")
        if city not in {"서울","서울특별시"} and not address.startswith("서울"): continue
        cat = value(m,"업종","취급품목")
        if not address.startswith("서울") and gu: address = "서울특별시 "+gu+" "+address
        digital = flag(value(m,"디지털형 가맹 여부","디지털형 가맹여부","디지털","디지털상품권"))
        paper = flag(value(m,"지류형 가맹 여부","지류형 가맹여부","지류","지류상품권"))
        if digital is not True and paper is not True:
            unmatched.append({"name":name,"address":address,"reason":"결제 유형 미확인"}); continue
        matches = set(index.get((norm(name),addrkey(address)),[]))
        if len(matches)!=1:
            unmatched.append({"name":name,"address":address,"reason":"상호·주소 불일치 또는 중복"}); continue
        _,actual,lat,lon,category = next(iter(matches))
        result.append(dict(name=name,address=actual,category=category or cat,lat=lat,lon=lon,digital=digital,paper=paper,source=MERCHANT_SOURCE,coordinateSource=SHOP_SOURCE,coordinateType="shop"))
    return result,unmatched

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("merchants");p.add_argument("shops")
    p.add_argument("--out",default=str(Path(__file__).with_name("restaurants.json")))
    p.add_argument("--replace",action="store_true")
    args=p.parse_args()
    records,unmatched=build(read_csv(args.merchants),read_csv(args.shops))
    out=Path(args.out)
    if not records:
        raise SystemExit("일치 항목 0개: 기존 파일을 변경하지 않았습니다. CSV 헤더와 결제 구분을 확인하세요.")
    old=json.loads(out.read_text(encoding="utf-8")) if out.exists() and not args.replace else []
    combined={(norm(r["name"]),addrkey(r["address"]) or norm(r["address"])):r for r in old+records}
    out.write_text(json.dumps(list(combined.values()),ensure_ascii=False,indent=2),encoding="utf-8")
    out.with_suffix(".unmatched.json").write_text(json.dumps(unmatched,ensure_ascii=False,indent=2),encoding="utf-8")
    print(f"일치 {len(records)}행 / 최종 {len(combined)}곳 / 보류 {len(unmatched)}행")
if __name__=="__main__": main()
