"""Download publicly available data.go.kr CSV/ZIP files using the portal's download form."""
import html, json, re, sys, urllib.parse, urllib.request, http.cookiejar
from pathlib import Path

BASE="https://www.data.go.kr"
opener=urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
def get(path, params=None, method="GET", referer=None, timeout=90):
    url=BASE+path
    data=None
    if params:
        encoded=urllib.parse.urlencode(params)
        if method=="POST": data=encoded.encode()
        else: url+="?"+encoded
    req=urllib.request.Request(url,data=data,headers={"User-Agent":"OnnuriFood/1.0 public-data downloader","Referer":referer or BASE+"/","Accept":"*/*","X-Requested-With":"XMLHttpRequest"},method=method)
    return opener.open(req,timeout=timeout)

def download(dataset, output):
    path=f"/data/{dataset}/fileData.do"
    with get(path) as r: page=html.unescape(r.read().decode("utf-8",errors="replace"))
    # Read the current download form identifiers instead of hard-coding stale UUIDs.
    matches=re.findall(r"(?:fn_)?fileDataDown\s*\(\s*['\"](\d+)['\"]\s*,\s*['\"](uddi:[0-9a-fA-F-]+)['\"]",page,re.I)
    matched=[pair for pair in matches if pair[0]==str(dataset)]
    if not matched: raise RuntimeError(f"Public download form not found: {dataset}")
    pk,detail=matched[0]
    params={"publicDataPk":pk,"publicDataDetailPk":detail,"atchFileId":"","fileDetailSn":"1","publicDataTyCode":"PR0051","url":"/tcs/dss/selectFileDataDownload.do"}
    endpoint="/tcs/dss/selectFileDataDownload.do"
    last=None
    for method in ("GET","POST"):
        try:
            with get(endpoint,params,method,BASE+path) as r: meta=json.load(r)
            if not meta.get("atchFileId"): raise ValueError("No public file identifier")
            break
        except Exception as exc: last=exc
    else: raise RuntimeError(f"Download metadata unavailable for {dataset}: {last}")
    args={"atchFileId":meta["atchFileId"],"fileDetailSn":meta.get("fileDetailSn",1),"dataNm":(meta.get("dataSetFileDetailInfo") or {}).get("dataNm","")}
    with get("/cmm/cmm/fileDownload.do",args,referer=BASE+path,timeout=180) as r, open(output,"wb") as f:
        first=r.read(8192)
        if len(first)<100 or re.search(br"<(?:!doctype|html)",first[:500],re.I) or first.lstrip().startswith(b"{"):
            raise RuntimeError(f"Response is not a data file for {dataset}")
        f.write(first)
        while chunk:=r.read(1024*1024): f.write(chunk)
    print(f"{dataset}: {Path(output).stat().st_size:,} bytes")

if __name__=="__main__":
    if len(sys.argv)!=3: raise SystemExit("download_public.py DATASET OUTPUT")
    download(sys.argv[1],sys.argv[2])
