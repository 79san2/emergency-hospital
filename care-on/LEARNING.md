# 돌봄나침반 통합 테스트 2026-12-31
care-on/index.html에 진입점과 독립 검색 결과 추가. learning.js에서 키워드 검색과 주제 탐색 제공. service-worker.js는 v2로 갱신.
sources.json은 79san2/care-compass-pro knowledge/evidence.json의 records 84건 중 verified A/B 자료 5건에서 title, url, limitations, verificationScope, keywords만 추출한 테스트용 파일. 갱신 시 기존 ID별 원본과 검증 상태를 재검토해 다시 추출하며 직접 편집하지 않음. 자동 동기화 없음.
로컬 Chromium 모바일 360px에서 세 주제 펼침과 출처 링크 6곳, 가로 넘침 없음 확인. 활동 거부 질문, 선택, 팀회의 각 1건. 강서 검색 병원 4건, 제공기관 2건, 사업안내 포함 결과 화면 7개 HTTP 200. sources.json 요청 차단 시에도 기존 결과 유지. v1 캐시 생성 후 v2 교체 확인.
외부 원문 접속과 실기기 설치 검증은 남아 있음. 운영 배포 및 수집 자동화 변경 없음.
