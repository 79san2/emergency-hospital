"""Generate only reviewed fields from the public evidence snapshot."""
import json,sys,hashlib,pathlib
raw=pathlib.Path(sys.argv[1]).read_bytes()
assert hashlib.sha256(raw).hexdigest()=='347c309dbfd6606ee53ed4398220925ac34bc37cbee6f5e1045646a135a18408', 'Review IDs and fields before accepting a changed snapshot'
records=json.loads(raw)['records']
groups=[
('활동 거부와 참여','거부 거절 안해 싫어 프로그램 참여하지',185,[24,37,55,73,74,75]),
('선택과 자기결정','선택 자기결정 선호 고르',183,[15,38,54]),
('팀 회의와 슈퍼비전','팀회의 슈퍼비전 수퍼비전 사례회의 코칭',194,[7,9,23,27,30,62]),
('휴대폰과 관심사','핸드폰 스마트폰 휴대폰 유튜브 영상 인터넷',185,[77,78]),
('활동 전환과 이동','전환 이동 타이머 예고 일정표',187,[1,49,60,79,80]),
('의사소통과 반복 발화','반복발화 같은말 의사소통 AAC 표현 반복질문',181,[12,33,36,41,46,61,66]),
('환경과 감각','감각 환경 소음 공간 파손',472,[35,48,63,81]),
('수면과 건강 변화','잠 수면 건강 통증 불안',181,[28,29,56,57,58,59]),
('가족 협력과 전이','전이 지역사회 가족 보호자 기관변경',195,[6,16,26,47,76,82,83]),
('종사자의 감정과 소진','소진 스트레스 감정',232,[10,13,14,50,72]),
('행동 관찰과 긍정적 지원','도전행동 PBS 긍정 행동지원 옷찢 침뱉 큰소리',186,[3,4,5,8,21,31,32,42,51,52,53,64,65,70,71]),
('안전과 위기관리','이탈 자해 타해 공격 위기 이식 삼킴 안전 제한',189,[17,22,25,34,39,40,67,68,69]),
('통합돌봄 서비스 체계','법령 지원대상 통합돌봄 전문팀',174,[19,20,43,44,45])]
out={}
for name,tags,p,ids in groups:
 for i in ids:
  x=records[i]
  assert x['verification']=='verified' and x['verificationGrade'] in ['A','B'] and x['url'].startswith('https://')
  kind='국내 법령' if i in (19,20) else '국제협약' if i in (15,16) else '영국 지침' if i in (5,6,7,17) else '연구·사례'
  out[x['id']]=dict({k:x[k] for k in ('title','url','keywords','design','verificationScope','limitations')},group=name,tags=tags,page=p,kind=kind)
assert len(out)==80
extra=json.loads(pathlib.Path("reviewed.json").read_text())
assert not out.keys() & extra.keys()
assert all(x["url"].startswith("https://") for x in extra.values())
out.update(extra)
assert len({x["url"] for x in out.values()})==len(out)
pathlib.Path('sources.json').write_text(json.dumps(out,ensure_ascii=False,indent=1))
