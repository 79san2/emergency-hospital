(() => {
  const lessons = [
    ['활동을 거부할 때 무엇을 살펴볼까요?', '참여 거절 싫어 도전행동 행동지원 전환 감각 환경 관찰 PBS',
     '기능평가는 행동이 나타나는 때와 나타나지 않는 때를 비교해 이유에 대한 가설을 세우는 과정입니다.',
     '당사자에게는 거절의 표현일 수 있습니다. 지원자는 소음이나 대기 시간처럼 참여하기 어려운 조건도 살펴볼 수 있습니다.',
     '같은 미술 활동인데 북적이는 입구에서는 발길을 돌리고, 조용한 자리에서는 재료를 살펴봅니다.',
     '소음 때문이라는 추측과 직접 본 사실을 구분하면 어떤 기록이 남을까요?',
     'nice-ng11','case-4'],
    ['말이 적을 때 선택을 어떻게 확인할까요?', '자기결정 의사소통 비언어 상호작용 선호 권리 선택권',
     '의사결정 지원은 당사자가 선택지를 이해하고 자신의 방식으로 의사를 표현할 수 있게 돕는 일입니다.',
     '익숙한 몸짓을 알아보는 것도 중요하지만 지원자의 해석이 틀릴 가능성도 열어 둡니다.',
     '산책과 음악 사진을 보여 주자 두 장을 모두 옆으로 밀었습니다. 잠시 뒤 휴식 그림에 손을 얹었습니다.',
     '두 가지 중 꼭 하나를 골라야 하는 상황은 아니었나요? 나중에 결정할 기회는 있었나요?',
     'crpd-12','meaningful-interaction-2021'],
    ['팀의 지원 방식이 다를 때 무엇을 나눌까요?', '종사자 슈퍼비전 소진 교육 팀회의 코칭 긍정적 행동지원 PBS',
     '슈퍼비전에서는 지원 과정을 돌아보고 다음에 시도할 방법과 필요한 도움을 함께 정합니다.',
     '팀은 공통 기준이 필요하고 당사자는 그날의 상황에 따라 다른 선택을 할 수 있습니다.',
     '활동이 끝나면 한 직원은 곧바로 정리를 안내하고 다른 직원은 기다립니다. 회의에서 두 상황의 종료 신호와 반응을 비교했습니다.',
     '팀이 함께 지킬 원칙과 당사자의 반응에 따라 바꿀 부분은 각각 무엇인가요?',
     'nice-staff-supervision','case-4']
  ];
  lessons.push(...[["휴대폰만 찾을 때 무엇을 볼까요?", "휴대폰 핸드폰 스마트폰 유튜브", "기기 안에서 즐기는 활동의 의미를 탐색합니다.", "휴식과 관심사 공유가 모두 가능합니다.", "버스 영상에서 정류장 소리만 다시 재생했습니다.", "사용 시간 외에 새롭게 관찰할 선택은 무엇인가요?", "mobile-inclusion-2023", "kr-internet-2021"], ["활동을 바꿀 때 왜 멈칫할까요?", "전환 이동 타이머 예고", "끝내기와 이동, 다음 활동 시작을 구분합니다.", "종료를 아는 것과 동의하는 것은 다릅니다.", "정리를 마쳤지만 복도 앞에서 멈췄습니다.", "이동 경로와 다음 장소 중 무엇을 비교할까요?", "transition-meta-2026", "transition-visual-2009"], ["같은 질문을 반복하는 이유는 무엇일까요?", "반복발화 같은말 반복질문", "반복 횟수와 대화 시도를 함께 봅니다.", "정보 확인과 관계 맺기 모두 가능한 해석입니다.", "일정을 본 뒤 만날 사람의 사진을 가리켰습니다.", "질문 수가 같아도 대화에서 달라진 점은 무엇인가요?", "repetitive-speech-2003", "speech-turntaking-2013"], ["공간 변화는 어떻게 비교할까요?", "소음 감각 공간", "소리의 종류와 예측 가능성을 구분합니다.", "좋아하는 소리와 피하는 소리가 다를 수 있습니다.", "음악을 듣다가 의자 끄는 소리에 문으로 향했습니다.", "직접 자리를 고를 기회가 있었나요?", "sensory-review-2024", "jp-facility-change-2024"], ["잠을 설친 날 무엇을 기록할까요?", "수면 잠 건강", "가족이 전한 정보와 직접 관찰한 사실을 구분합니다.", "행동만으로 몸 상태를 단정하기 어렵습니다.", "오전에는 자주 앉았지만 오후에는 산책을 골랐습니다.", "수면 외에 시간대와 활동 선호는 어떻게 달랐나요?", "sleep-challenging-review-2025", "health-setting-events-2010"], ["기관 전이를 준비할 때 무엇을 이어갈까요?", "전이 가족 기관변경", "새 환경에서도 유지하고 싶은 일상을 찾습니다.", "가족의 기대와 당사자의 선호를 따로 듣습니다.", "새 공간에서 익숙한 음악을 골라 듣고 주변을 둘러봤습니다.", "다음 방문 때 당사자가 직접 정할 부분은 무엇인가요?", "family-move-2025", "community-qol-review-2019"]]);
  lessons.push(
    ['도전행동을 어떻게 관찰할까요?','도전행동 자해 타해 공격 파손 찢기 찢어 소리지 침뱉 위기 PBS 긍정행동지원',
    '관찰 기록은 눈에 보인 행동과 그 이유에 대한 추측을 구분하는 데서 시작합니다.',
    '당사자의 표현과 환경의 변화를 함께 봅니다. 안전이 확보된 뒤 상황을 돌아보는 학습입니다.',
    '활동 순서가 바뀐 날 안내판을 밀었습니다. 다른 날에는 새 순서를 함께 정하고 안내판을 다시 살펴봤습니다.',
    '두 장면에서 직접 확인한 차이와 아직 확인하지 못한 이유는 무엇인가요?','nice-ng11','kr-pbs-refusal-2022'],
    ['보조기술로 어떤 참여가 가능해졌나요?','보조기술 AAC 보완대체의사소통 그림카드 의사소통 그림상징',
    '보조기술은 의사소통이나 일상 참여를 돕는 도구와 관련 서비스를 포함합니다.',
    '도구를 능숙하게 다루는 것과 원하는 의사를 전달하는 것은 다를 수 있습니다.',
    '간식 그림은 고르지 않았지만 ‘나중에’ 그림을 직접 가리켰습니다. 직원은 그 선택을 확인하고 기다렸습니다.',
    '도구 안에 거절이나 변경을 표현할 방법도 있나요?','who-at','pm38369310']
  );
  const fields={'전체':null,'참여·선택':[0,1,3],'소통·표현':[5,10],'환경·건강':[6,7],'행동·전환':[9,4],'가족·전이':[8],'팀·슈퍼비전':[2]};
  const aliases=['거부 안해 하기싫 참여안 참여를안 안하려 참여하지 참여를하지 거절','자기결정 선택 선택권 고르','팀회의 소진 슈퍼비전 직원교육','핸드폰 휴대전화 폰만 영상만','활동을바 전환 이동하기 일정변경','같은질문 똑같은말 말을반복 반복해서 같은말','시끄 소리에 감각','잠을 수면 피곤 통증','기관변경 전이 가족 전이지원 보호자','물건을던 옷을찢 소리를질 침을뱉 때리','말을못 말이없'];
  const deep=[
  [
    1,
    "PCP001",
    "선호와 안전을 어떻게 함께 지킬까요?",
    "사람중심 사람중심실천 선호와안전 자기결정권 importantto importantfor 의사결정지원 pcp 안전과선호 선택권",
    "당사자가 소중하게 여기는 경험(Important TO)과 건강·안녕에 필요한 지원(Important FOR)을 각각 적어 봅니다. 직원의 편의와 실제 위험을 구분합니다.",
    "공원 사진을 고른 사람이 있습니다. 직원은 혼잡한 교차로를 걱정합니다. 사진을 고른 사실만으로 지금 외출에 동의했는지는 알 수 없습니다.",
    "산책을 취소하기 전에 어떤 선택지를 함께 비교할까요?",
    "덜 붐비는 시간과 다른 경로를 이해하기 쉬운 방식으로 보여 줍니다. 출발하지 않거나 도중에 돌아오는 선택도 있는지 살핍니다. 즉각적이고 중대한 위험은 먼저 안전을 확보한 뒤 선택을 다시 확인합니다.",
    "Casey 외 · 일상 의사결정 경험에 관한 문헌고찰. 최중증 당사자 연구가 적고 개별 지원 효과를 입증하지 않습니다.",
    "https://pubmed.ncbi.nlm.nih.gov/37436408/"
  ],
  [
    9,
    "PBS001",
    "행동의 기능을 가설로 세우려면 무엇이 필요할까요?",
    "행동의기능 기능평가 기능적평가 기능분석 기능가설 가설 선행사건 abc fba pbs 관찰기록 행동관찰",
    "직접 본 행동과 이유에 대한 추측을 나눕니다. 전후 상황과 같은 행동이 없었던 때를 비교합니다. 확인하려고 불편이나 위험을 일부러 만들지 않습니다.",
    "청소기 소리가 나는 복도에서 귀를 막고 멈췄습니다. 다른 날은 조용한 복도를 지나 직접 고른 방으로 이동했습니다. 소리뿐 아니라 선택 기회도 달랐습니다.",
    "이동 중단이 10번 중 4번에서 5번 중 2번으로 줄었습니다. 지원 효과가 있었을까요?",
    "두 비율은 모두 40%입니다. 관찰 기회와 조건이 달라 효과를 확정하기 어렵습니다. 예고와 선택이 실제로 제공됐는지, 불편 신호와 자발적 참여가 어떻게 달라졌는지도 살펴봅니다.",
    "NICE NG11(2015) 1.5~1.6 · 영국 지침으로 국내 행정 기준과 구분합니다. 최신 개정 여부를 확인하세요.",
    "https://www.nice.org.uk/guidance/ng11/chapter/recommendations"
  ],
  [
    0,
    "ACT001",
    "참여를 활동 시간만으로 판단해도 될까요?",
    "참여거부 거부 활동참여 참여하지 하기싫 안하려",
    "참여의 길이와 스스로 결정한 범위를 따로 봅니다. 관찰할 때는 누가 시작하고 누가 끝냈는지 살펴봅니다.",
    "지난주에는 직원이 정한 재료로 15분 동안 만들었습니다. 오늘은 재료를 직접 고르고 5분 뒤 마치겠다고 표현했습니다.",
    "참여 시간이 줄었다는 이유로 목표를 낮춰야 할까요?",
    "시간은 짧아졌지만 선택과 종료 의사를 표현했습니다. 두 날의 난이도와 도움도 달랐을 수 있습니다. 다음에는 선택 기회와 실제로 반영된 결정을 함께 비교해 보세요.",
    "Bambara 외(1994) 중증장애 성인의 과제 선호와 선택 기회 · PMID 7928796 공식 초록. 구체적 인원·기간과 세부 절차는 초록에서 확인되지 않음. · 일부 참여자에 관한 결과다. 선택지를 두 개 주면 누구나 참여한다고 예측할 수 없다. 두 가지 모두 원하지 않는 경우와 휴식 요청도 구분한다.",
    "https://pubmed.ncbi.nlm.nih.gov/7928796/"
  ],
  [
    2,
    "TEAM001",
    "회의에서 서로 다른 관찰을 어떻게 합칠까요?",
    "팀회의 사례회의 슈퍼비전 소진 인수인계",
    "의견이 갈리면 관찰한 시간과 장면부터 맞춥니다. 지원자의 부담과 당사자의 의사는 각각 확인할 필요가 있습니다.",
    "한 직원은 “혼자 하고 싶어 한다”고 했고 다른 직원은 “도움을 원한다”고 했습니다. 한 사람은 준비 과정을, 다른 사람은 정리 과정을 봤습니다.",
    "두 기록 중 하나를 지워야 할까요?",
    "단계별로 손짓과 도움 요청을 나누어 적습니다. 다음 회의에서는 어느 순간에 도움을 제안했고 당사자가 어떻게 응답했는지 비교합니다.",
    "김대용·윤형준(2025) 통합돌봄서비스의 실행 경험 탐색 · 논문 107쪽 초록 · 종사자 6명 집단면담 · 소수 종사자의 경험으로 전체 기관의 성과를 판단할 수 없습니다.",
    "https://www.jkaba.org/download/download_pdf?pid=jbas-12-3-107"
  ],
  [
    3,
    "DIG001",
    "휴대폰을 매개로 관심사를 확장하려면요?",
    "휴대폰 핸드폰 스마트폰 영상만 유튜브",
    "기기 사용 시간 외에도 스스로 탐색하거나 다른 사람과 경험을 나눈 순간을 기록할 수 있습니다.",
    "풍경 영상을 혼자 보다가 특정 장면에서 화면을 옆 사람에게 돌렸습니다. 함께 사진을 보자는 제안에는 화면을 다시 돌렸습니다.",
    "한 번 보여 줬으니 계속 함께 보자는 뜻일까요?",
    "공유 의사가 있었을 가능성과 혼자 볼 시간을 원하는 가능성을 모두 둡니다. 함께 볼지 묻고 거절을 존중한 뒤, 다시 먼저 보여 주는 순간이 있는지 살펴봅니다.",
    "Danker 외(2023) 지적장애 성인에게 스마트폰과 모바일 앱이 갖는 의미 · 발행처 공개 논문 초록·결과·논의 확인. CC BY-NC-ND. 논문 요지와 실무 제안을 구분. · 이용 경험을 다뤘다. 적정 사용 시간, 의존 여부 또는 강제 종료의 효과를 검증하지 않았다. 소통·보완대체의사소통 도구로도 쓰이는지 확인하고 개인정보를 보호한다.",
    "https://doi.org/10.1111/bld.12500"
  ],
  [
    4,
    "TRN001",
    "예고는 했는데 왜 이동이 어려울까요?",
    "전환 타이머 종료예고 이동하기 일정표",
    "활동 종료와 이동, 다음 활동의 시작은 서로 다른 단계입니다. 어려움이 나타난 지점을 찾으면 질문도 달라집니다.",
    "예고 후 퍼즐을 정리하고 문 앞에서 멈췄습니다. 잠시 뒤 다음 활동의 사진 두 장 중 하나를 골랐습니다.",
    "예고 시간이 부족했다고 볼 수 있을까요?",
    "정리까지는 마쳤습니다. 이동 경로와 다음 장소, 선택 기회도 비교해야 합니다. 예고 시간을 일괄 늘리기 전에 어느 단계에서 멈추는지 관찰합니다.",
    "Kim 외(2026) 장애인의 활동 전환 관련 도전행동 중재 연구종합 및 메타분석 · PubMed 공식 전체 초록 및 SAGE/PMC 검색 본문 발췌 확인; 전체 전문·PDF 미확보 · 행동분석 학술지로 범위가 제한되고 성인 최중증만을 분석한 결과가 아니다. 소거 등 제한적 절차가 포함되므로 연구의 결과를 강압적 지원의 근거로 사용하지 않는다. 당사자 거부와 안전을 존중하고 전환 부담을 조정한다.",
    "https://pubmed.ncbi.nlm.nih.gov/41781862/"
  ],
  [
    5,
    "COM001",
    "반복되는 말 속에서 대화의 변화를 어떻게 찾을까요?",
    "반복발화 반복질문 같은말 같은질문 되풀이",
    "질문 횟수와 대화 차례를 구분합니다. 같은 말을 하면서도 새로운 주제를 제안할 수 있습니다.",
    "같은 행사 날짜를 세 번 물었습니다. 세 번째에는 포스터의 악기를 가리키고 한동안 상대의 반응을 기다렸습니다.",
    "날짜를 세 번 확인했다는 기록에 무엇을 더할까요?",
    "가리킨 대상과 기다린 시간, 상대의 답 뒤 이어진 표현을 적습니다. 악기 이야기를 하고 싶었다는 해석은 당사자의 다음 반응으로 확인합니다.",
    "이용인과 종사자의 의미 있는 상호작용 요인 (2021) · PubMed 공식 검색 초록 및 Wiley·PMC 공식 본문 검색 발췌 대조; 전문 및 PDF 저장 미완료 · 경계선~최중증 지적장애 등 다양한 대상과 환경을 포함하며 특정 관계 형성 방법의 인과효과를 입증하지 않는다. 이용인의 반응과 선택을 존중하고 접촉을 강요하지 않는다.",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC7894474/"
  ],
  [
    6,
    "ENV001",
    "조용한 자리와 선택 가능한 자리의 차이는 무엇일까요?",
    "소음 감각 시끄 환경조정 자리선택",
    "공간을 바꿀 때 사람 수와 거리, 소리의 종류가 함께 달라질 수 있습니다. 바뀐 조건을 따로 적어 봅니다.",
    "창가로 옮긴 뒤 더 오래 앉아 있었습니다. 그때는 옆자리도 비었고 의자를 직접 골랐습니다.",
    "창가가 가장 적합하다고 결론 내릴 수 있나요?",
    "한 번의 관찰로는 어떤 차이가 중요했는지 모릅니다. 다음에도 자리 선택을 열어 두고 무엇을 골랐는지, 바꾸고 싶다는 신호가 있었는지 비교합니다.",
    "Sensory approaches for adults with severe or profound and multiple learning disabilities (2024) · PubMed·SAGE·PMC 공식 검색 결과의 초록 및 본문 발췌 대조; 전체 전문 및 PDF 미확보 · 개별 감각 프로파일과 선호를 평가해야 하며 특정 활동의 효과나 지속성을 일반화할 수 없다. 감각 자극을 강제하지 않는다.",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC12033442/"
  ],
  [
    7,
    "OBS001",
    "가족이 전한 컨디션과 현장 관찰을 어떻게 나눌까요?",
    "수면 피곤 잠을 건강 컨디션",
    "전달받은 정보, 직접 본 사실, 해석을 구분하면 가설이 사실처럼 기록되는 일을 줄일 수 있습니다.",
    "가족은 밤에 자주 깼다고 전했습니다. 오전에는 테이블에 엎드렸고 오후에는 산책을 골랐습니다.",
    "‘잠이 부족해 활동을 거부했다’에서 확실한 부분은 어디까지인가요?",
    "밤에 깬 것은 가족의 보고이고 엎드린 것은 관찰입니다. 거절의 의미와 원인은 확인되지 않았습니다. 평소와 다른 건강 변화는 기관의 건강관리 절차에 따라 공유합니다.",
    "Kennedy(2025) 수면 부족과 도전행동의 기능적 관계에 대한 체계적 문헌고찰 · PubMed PMID 40008594의 서지와 공식 초록 대조. 본문 세부 절차 미확인. · 공개 초록 범위다. 최중증 성인만의 결과로 볼 수 없고 수면 분절과 수면 부족이 항상 같지는 않다. 개인의 행동 기능이나 의도를 단정하거나 잠을 제한해 확인하는 근거로 쓰지 않는다.",
    "https://pubmed.ncbi.nlm.nih.gov/40008594/"
  ],
  [
    8,
    "FAM001",
    "전이 과정에서 누구의 의견을 기록했나요?",
    "전이지원 전이 가족 기관변경 보호자",
    "당사자가 표현한 내용과 가족의 기대, 지원자의 판단을 분리합니다. 새 환경에서 유지할 일상을 함께 찾습니다.",
    "가족은 이동 거리가 짧은 곳을 원했습니다. 당사자는 방문한 공간 중 정원 사진을 여러 번 골랐습니다.",
    "사진 선택을 기관 선택으로 적어도 될까요?",
    "정원에 대한 관심과 기관 이용 결정은 구분합니다. 다시 경험할 기회와 거절 방법을 마련하고 동의한 범위에서만 다음 기관과 정보를 나눕니다.",
    "Walker 외(2025) 익숙한 생활환경을 떠날 때 당사자와 가족이 경험한 변화 · PMID 40183308 공식 초록과 서지 확인. 전이의 효과를 입증한 비교 연구가 아님. · 주거 전이에 관한 면담이다. 주간서비스 기관 변경에는 간접 참고만 가능하다. 당사자와 가족의 의견을 따로 듣고 공유 범위와 동의를 확인한다.",
    "https://pubmed.ncbi.nlm.nih.gov/40183308/"
  ],
  [
    10,
    "AAC001",
    "그림을 건넨 뒤 상대는 무엇을 했나요?",
    "보조기술 그림카드 그림상징 의사소통 AAC",
    "의사표현 도구의 사용 기회와 상대가 그 표현을 반영한 정도를 함께 봅니다.",
    "‘쉬기’ 그림을 건네자 첫날에는 휴식 장소를 고를 수 있었습니다. 다음 날에는 직원이 그림을 받아 보관하고 활동을 이어갔습니다.",
    "두 날 모두 그림을 한 번 사용했다면 결과도 같을까요?",
    "표현 횟수는 같지만 반영 여부가 다릅니다. 그림에 접근할 수 있었는지, 상대가 의미를 확인했는지, 선택을 바꿀 수 있었는지 차례로 돌아봅니다.",
    "Scoping review on communication systems used by adults with severe/profound intellectual disability for functional communication (2023) · PubMed 및 Wiley 공식 검색 결과의 초록·본문 발췌 확인; 전체 전문 및 PDF 미확보 · 범위 문헌고찰로 특정 FCT 절차의 효과를 비교 검증한 연구는 아니다. 이용인의 개별 의사소통 방식과 거부 의사를 존중한다.",
    "https://pubmed.ncbi.nlm.nih.gov/37341439/"
  ]
];
  for(const [i,id,title,terms] of deep)aliases[i]+=' '+terms+' '+id.toLowerCase();
  const labels = ['개념','다른 관점','가상 사례','성찰 질문'];
  const types = {'nice-ng11':'영국 실무지침','nice-staff-supervision':'영국 실무지침','crpd-12':'국제협약','case-4':'연구 초록','meaningful-interaction-2021':'연구 본문'};
  function add(parent,tag,content,cls){
    const el=document.createElement(tag);
    if(content) el.textContent=content;
    if(cls) el.className=cls;
    parent.append(el);
    return el;
  }
  function guide(el,p){add(el,'a','2026 사업안내 · '+p+'쪽').href='../guide-reader/?page='+p+'#viewer'}
  let saved=[],recent=[];
  try{[saved,recent]=JSON.parse(localStorage.getItem('compass-lists')||'[[],[]]').map(a=>a.filter(t=>lessons.some(l=>l[0]===t)))}catch{}
  function save(){try{localStorage.setItem('compass-lists',JSON.stringify([saved,recent]))}catch{}}
  let pending;
  function sources(){
    return pending ||= fetch('./sources.json',{signal:AbortSignal.timeout(6000)})
      .then(r=>{if(!r.ok)throw Error();return r.json()})
      .then(data=>{
        for(const id of Object.keys(types)){
          const x=data[id];
          if(!x?.title || !x.limitations || !x.verificationScope ||
            !/^https:\/\/(www\.nice\.org\.uk|www\.un\.org|(?:pmc|pubmed)\.ncbi\.nlm\.nih\.gov)\//.test(x.url)) throw Error();
        }
        return data;
      }).catch(err=>{pending=null;throw err});
  }
  async function show(root,q='',category='전체'){
    const box=document.createElement('div');
    root.replaceChildren(box);
    root.hidden=false;
    box.textContent='학습자료 확인 중…';
    try{
      const data=await sources();
      box.replaceChildren();
      if(!q && !fields[category]){
        const list=add(box,'details');add(list,'summary','즐겨찾기 · 최근 열람');
        list.ontoggle=()=>{if(!list.open)return;
          while(list.children.length>1)list.lastChild.remove();
          for(const [name,arr] of [['즐겨찾기',saved],['최근 열람',recent]]){
            add(list,'p',name+' '+arr.length+'건');
            for(const t of arr)add(list,'button',t).onclick=()=>{const d=[...box.querySelectorAll('.lesson')].find(d=>d.firstChild.textContent===t);if(d){d.open=true;d.scrollIntoView()}};
          }
          add(list,'button','최근 기록 지우기').onclick=()=>{recent=[];save();list.open=false};
        };
      }
      const keyQ=norm(q).replace(/[?.!？]/g,'');
      const matches=lessons.map((lesson,i)=>{
        const terms=(lesson[1]+' '+aliases[i]).toLowerCase().split(' ');
        const score=(norm(lesson[0])===keyQ?100:0)+(deep.some(x=>x[0]===i&&x[3].split(' ').some(w=>keyQ.includes(w)))?20:0)+terms.reduce((n,w)=>n+(w.length>=2&&keyQ.includes(w)?w.length:0),0)
          +(keyQ.length>=2&&norm(lesson[0]).includes(keyQ)?5:0);
        return {lesson,score,i};
      }).filter(x=>fields[category]?fields[category].includes(x.i):!q||x.score)
        .sort((a,b)=>b.score-a.score).map(x=>x.lesson);
      const linked=new Set(matches.flatMap(l=>l.slice(6)));
      const selectedGroups=new Set([...linked].map(id=>data[id].group));
      if(q&&matches.length)add(box,'b','질문과 관련된 학습 내용입니다.');
      add(box,'strong','학습 주제 '+matches.length+'건');
      
      for(const [title,,...rest] of matches){
        const card=add(box,'details','','lesson');
        add(card,'summary',title);if(q&&root===$('topics')&&title===matches[0][0])card.open=true;
        labels.forEach((label,i)=>{add(card,'b',label);add(card,'p',rest[i])});
        const more=deep.find(x=>lessons[x[0]][0]===title);
        if(more){
          const [,code,heading,terms,concept,example,prompt,answer,source,url]=more;
          const panel=add(card,'details','','deep');
          add(panel,'summary','심화 학습 · '+heading);panel.dataset.code=code;
          add(panel,'b','핵심 개념');add(panel,'p',concept);add(panel,'b','가상 사례');add(panel,'p',example);
          add(panel,'b','직접 생각해 보기');add(panel,'p',prompt);
          const reveal=add(panel,'details');add(reveal,'summary','해설 펼치기');add(reveal,'aside',answer);
          const cite=add(panel,'details');add(cite,'summary','출처와 적용 한계');add(cite,'p',source);
          const link=add(cite,'a','출처 열기 ↗');link.href=url;link.target='_blank';link.rel='noopener noreferrer';
          if(q&&card.open)panel.open=true;
        }
        const refs=add(card,'details');add(refs,'summary','근거와 한계 보기');for(const id of rest.slice(4)){
          const x=data[id], ref=add(refs,'aside');
          add(ref,'b',x.kind);
          const a=add(ref,'a',x.title+' ↗');
          a.href=x.url;a.target='_blank';a.rel='noopener noreferrer';
          add(ref,'p','확인 범위 · '+x.verificationScope);
          add(ref,'p','한계 · '+x.limitations);
        }
        guide(card,data[rest[4]].page);
        const mark=add(card,'button','☆ 즐겨찾기'); mark.dataset.lesson=title;
        function paint(){mark.textContent=saved.includes(title)?'★ 즐겨찾기 해제':'☆ 즐겨찾기'}
        paint();
        mark.onclick=()=>{saved=saved.includes(title)?saved.filter(t=>t!==title):[title,...saved];paint();save();document.querySelectorAll('[data-lesson]').forEach(b=>{if(b.dataset.lesson===title)b.textContent=mark.textContent})};
        card.ontoggle=()=>{if(card.open){recent=[title,...recent.filter(t=>t!==title)].slice(0,5);save()}};
      }
      const groups=new Map();
      for(const [id,x] of Object.entries(data)){
        if(fields[category]&&!selectedGroups.has(x.group))continue;
        const key=norm(q);
        if(key&&!linked.has(id)&&!norm([x.title,x.group,x.kind,...x.keywords,x.tags].join(' ')).includes(key)&&
          ![...x.tags.split(' '),...x.keywords].some(w=>w.length>=2&&key.includes(norm(w))))continue;
        if(!groups.has(x.group))groups.set(x.group,[]);
        groups.get(x.group).push(x);
      }
      const count=[...groups.values()].flat().length;
      const lib=add(box,'details','','lesson');
      add(lib,'summary','주제별 근거 자료 · '+count+'건');
      if(!matches.length&&!count)add(box,'p','일치하는 자료가 없습니다. 짧은 핵심어로 검색해 보세요.');
      if(q&&count&&!matches.length)lib.open=true;
      add(lib,'p','원본의 확인 범위를 표시합니다. 일부 링크는 초록만 제공하거나 접속이 제한될 수 있습니다.');
      for(const [name,items] of groups){
        const g=add(lib,'details');add(g,'summary',name+' · '+items.length);
        guide(g,items[0].page);
        for(const x of items){
          const d=add(g,'details');add(d,'summary',x.title);
          add(d,'b',x.kind+' · '+x.design);
          add(d,'p','확인 범위 · '+x.verificationScope);
          add(d,'p','한계 · '+x.limitations);
          if(/^https:/.test(x.url)){const a=add(d,'a','출처 열기 ↗');a.href=x.url;a.target='_blank';a.rel='noopener noreferrer'}
        }
      }
    } catch {
      box.replaceChildren();
      add(box,'p','학습자료를 불러오지 못했습니다. 기존 검색은 계속 이용할 수 있습니다.');
      add(box,'button','다시 시도').onclick=()=>show(root,q,category);
    }
  }
  function study(q='',category='전체'){
    for(const btn of $('categories').children)btn.setAttribute('aria-pressed',String(!q&&btn.textContent===category));
    show($('topics'),q,category);
  }
  for(const name of Object.keys(fields)){
    const btn=add($('categories'),'button',name);
    btn.onclick=()=>{$('ask').value='';study('',name)};
  }
  $('question').onsubmit=e=>{e.preventDefault();$('ask').blur();study($('ask').value.trim())};
  $('ask').oninput=()=>{if(!$('ask').value)study()};
  function route(){
    const active=location.hash==='#study';
    document.querySelector('main').classList.toggle('studying',active);
    $('study').hidden=!active;
    $('ask').value='';
    if(active){study();$('studyTitle').focus();window.scrollTo(0,0)}
    else if(location.hash==='#home')$('compass').focus();
  }
  window.addEventListener('hashchange',route);route();
  $('unifiedSearch').addEventListener('submit',()=>{
    const q=$('query').value.trim();
    if(q)show($('studyResults'),q);
  });
})();
