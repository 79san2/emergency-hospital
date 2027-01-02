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
    ['도전행동을 어떻게 관찰할까요?','도전행동 위기 PBS 긍정행동지원',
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
  const specific=[
 [
  "옷 찢기",
  "(?:옷|의류|의복|소매|셔츠|바지|상의|티셔츠|속옷|옷깃|옷자락|점퍼|양말).{0,10}(?:찢|찟|뜯|파손|훼손|파괴)",
  [
   "kr-pbs-clothing-2018",
   "jp-clothing-gunma",
   "clothing-clinical-2021"
  ],
  "옷을 찢는 이유는 어떻게 구분할까요?",
  "옷을 갈아입고 싶은지, 특정 부위가 불편한지, 그때 하던 활동을 멈추고 싶은지 구분합니다. 옷을 잡아당긴 때와 실제로 천이 찢어진 때도 나눠 봅니다.",
  "국내 성인 1인 연구에서는 기능평가 뒤 환경 조정과 대체 표현 학습 등을 함께 적용해 옷 찢기가 줄었습니다. 일본 실천 기록에서는 갈아입을 옷을 미리 준비하고 일과도 바꿨습니다. 여러 변화가 겹쳐 한 방법의 효과로 볼 수 없습니다.",
  "먼저 노출을 줄이고 사적인 공간과 여벌 옷을 제안합니다. 같은 부위를 자주 만지면 소재나 봉제선이 다른 옷을 고를 수 있게 합니다. 활동 직전에 반복되면 ‘갈아입기’와 ‘잠깐 쉬기’를 구분해 제시하고 선택을 실제로 반영합니다.",
  "비슷한 시간대에 어떤 옷과 활동을 골랐는지, 옷을 찢지 않고도 불편을 알릴 수 있었는지 함께 봅니다.",
  "외출 준비 중 소매를 당겨 천이 찢어졌습니다. 다른 날에는 겉옷을 바꾼 뒤에도 문 앞에서 멈췄습니다.",
  "소재가 유일한 원인이라면 두 번째 장면을 설명할 수 있을까요?",
  "옷의 불편과 외출 의사는 별개일 수 있습니다. ‘소매를 당김 → 겉옷 교체 → 문 앞에서 멈춤’처럼 적고 외출을 미루는 선택도 확인합니다. 확인을 위해 불편한 옷을 다시 입히지 않습니다."
 ],
 [
  "침 뱉기",
  "침.{0,5}(?:뱉|뱃|밷|뱉어|뿜)",
  [
   "jp-spitting-2020",
   "spitting-failed-2007"
  ],
  "침을 뱉는 상황마다 이유가 같을까요?",
  "대기, 이동, 식사 전후를 나눠 보고 몸 상태와 주변의 반응을 함께 살핍니다.",
  "상호작용을 늘린 뒤 개선된 사례와 관심을 원한다는 초기 가설로는 개선되지 않은 사례가 모두 있습니다.",
  "위생과 사생활을 보호하고, 기다림이 길어질 때는 순서를 보여 주거나 쉬고 싶다는 표현을 받을 기회를 마련합니다.",
  "같은 대기 기회에서 발생 비율과 스스로 휴식을 요청한 횟수를 함께 봅니다.",
  "식사 전 줄을 설 때만 침을 뱉었고 바로 입장한 날은 없었습니다.",
  "관심을 끌려는 행동이라고 적을 수 있을까요?",
  "대기 시간과 주변 인원도 다릅니다. 관찰한 차이를 먼저 적고 관심이 원인이라는 단정은 보류합니다."
 ],
 [
  "큰 소리",
  "소리.{0,3}(?:지르|질러|질렀|지름|쳐|치기)|고함|괴성|비명",
  [
   "jp-loud-2012"
  ],
  "큰 소리가 날 때 무엇을 함께 볼까요?",
  "목소리 크기만으로 분노나 거절을 판단하기 어렵습니다.",
  "일본의 단일 사례는 여러 지원을 병행했습니다. 모든 큰 소리를 같은 감정으로 해석할 수 없습니다.",
  "다가가는지 물러나는지 살피고 ‘같이 보기’와 ‘조용한 곳으로 가기’처럼 다른 선택을 보여 줍니다.",
  "소리의 크기보다 의사가 전달됐는지와 선택 뒤의 반응을 봅니다.",
  "음악이 시작될 때는 가까이 갔고 방송이 나올 때는 귀를 가렸습니다.",
  "두 장면을 한 항목으로 합치면 무엇이 빠질까요?",
  "같은 소리에도 방향과 몸짓은 달랐습니다. 기쁨과 불편 모두 가설로 남겨 둡니다."
 ],
 [
  "물건 파손",
  "파손|유리.{0,4}깨|물건.{0,4}(?:던|부수|깨)|기물",
  [
   "jp-glass-community"
  ],
  "물건이 깨진 뒤 어떤 맥락을 돌아볼까요?",
  "안전을 확보한 뒤 직전의 공간 변화와 주변 사람의 거리, 요청을 살핍니다.",
  "지역생활 현장 기록에서는 지원자의 거리와 관계 방식 변화가 함께 보고됐습니다. 통제된 비교는 아닙니다.",
  "위험이 해소된 뒤 편한 공간과 원하는 거리를 확인합니다. 가까워지는 것이 늘 도움이 된다고 가정하지 않습니다.",
  "파손 여부와 함께 거리 조절 요청이 받아들여졌는지 봅니다.",
  "직원이 여럿 모일 때 물건을 밀었고 조용해진 뒤 문을 가리켰습니다.",
  "혼자 있고 싶었다고 확정할 수 있나요?",
  "밖으로 가고 싶었을 수도 있습니다. 문을 가리킨 사실과 의미에 대한 해석을 나눕니다."
 ],
 [
  "자해",
  "자해|머리.{0,4}(?:박|때|치기)",
  [
   "kr-pbs-selfinjury-2024"
  ],
  "자해 상황을 돌아볼 때 놓치기 쉬운 것은 무엇인가요?",
  "안전 확보 뒤 몸의 불편과 거절·도움 요청이 전달됐는지 함께 살핍니다.",
  "국내 단일 사례에서 환경에 따른 차이와 의사표현의 변화가 보고됐습니다. 다른 사람의 원인을 설명하지는 않습니다.",
  "평온한 때 익숙한 방식으로 ‘그만’과 ‘도움’을 표현할 기회를 제공하고, 거절이 전달되면 멈출 수 있는지 팀에서 확인합니다.",
  "위험과 손상 정도, 불편 표현이 반영된 기회를 함께 검토합니다.",
  "과제 전 손을 내저었는데 진행이 이어졌습니다. 이후 자신을 때렸습니다.",
  "무엇을 먼저 돌아볼까요?",
  "손을 내저은 시점과 직원의 반응을 봅니다. 거절이었는지 확인하되 신체 불편 등 다른 가능성도 배제하지 않습니다."
 ],
 [
  "타해",
  "타해|공격|때리|때려|꼬집|사람을밀",
  [
   "kr-pbs-aggression-2021",
   "aggression-realist-review-2023"
  ],
  "다른 사람을 때린 장면에서 무엇을 배울까요?",
  "주변의 안전을 확보한 뒤 접촉 직전의 거리와 요구, 당사자의 신호를 나누어 살핍니다.",
  "국내 소규모 연구는 환경 조정과 대체행동 지원을 함께 다뤘습니다. 개별 전략의 효과는 분리하기 어렵습니다.",
  "평온할 때 ‘거리 두기’나 ‘잠시 멈춤’을 알릴 쉬운 신호를 함께 정하고 직원이 어떻게 응답할지 맞춥니다.",
  "접촉의 빈도와 강도, 신호에 응답한 기회를 함께 봅니다.",
  "복도에서 다른 사람이 다가오자 손을 뻗어 상대를 쳤습니다.",
  "상대를 싫어한다고 결론 내릴 수 있을까요?",
  "복도 폭과 접근 속도, 물러날 공간의 차이도 있습니다. 의도를 단정하지 않습니다."
 ],
 [
  "비식품 섭취",
  "이식행동|이식증|삼킴|삼켜|삼키|삼켰|삼킨|교구.{0,4}(?:먹|입|섭취)|비식품",
  [
   "pica-series-2025",
   "pica-participation-2022"
  ],
  "물건을 입에 대는 행동과 삼킴을 어떻게 구분할까요?",
  "입에 댐, 입 안에 넣음, 삼킴 의심을 나눠 기록합니다. 삼킴이 의심되면 학습보다 즉각적인 안전·의료 대응이 우선입니다.",
  "여러 사례의 연구에서도 발생 감소가 위험 소멸을 뜻하지는 않습니다.",
  "위기 이후에는 재료의 손상 가능성과 활동 공간을 점검하고 안전하게 참여할 다른 재료를 함께 고릅니다.",
  "위험물 접근 기회와 안전한 대체 활동 참여를 함께 확인합니다.",
  "작은 부품을 입에 가까이 가져가는 모습이 보였습니다.",
  "삼켰다고 기록해도 될까요?",
  "직접 본 범위와 확인하지 못한 부분을 나눕니다. 확인이 어렵다고 위험이 없다고 판단하지 않습니다."
 ],
 [
  "자리 이탈",
  "이탈|배회|뛰쳐|도망|자리.{0,3}벗어",
  [
   "elopement-review-2017"
  ],
  "자리를 벗어나는 방향에서 무엇을 알 수 있을까요?",
  "피하려는 상황과 가고 싶은 장소를 모두 살핍니다.",
  "문헌고찰에서는 선호하는 대상에 접근하거나 상호작용하려는 경우도 보고했습니다.",
  "안전한 상황에서 목적지와 쉴 곳을 고를 수 있게 하고, 이동하고 싶다는 신호에 응답합니다.",
  "이동 의사를 안전하게 전달하고 원하는 곳에 갈 수 있었는지 봅니다.",
  "매장 입구에서 벤치 쪽으로 걸어갔습니다.",
  "매장을 거부한 것일까요?",
  "벤치에서 쉬고 싶었을 수도 있습니다. 이동 방향과 그 뒤 선택을 확인합니다."
 ]
];
  const start=lessons.length;
  specific.forEach(([name,pattern,ids,title,core,evidence,action,measure,example,question,answer],n)=>{
    fields['행동·전환'].push(start+n);
    aliases.push(name);
    lessons.push([title,name,core,evidence,example,question,...ids]);
  });
  const practice=[["kr-pbs-refusal-2022", "국내 성인 2명 연구는 기능평가와 팀 협력을 병행했습니다. 한 가지 지원의 효과로 볼 수 없습니다.", "활동을 거절하면 일단 멈추고, 쉬기와 다른 활동, 나중에 다시 고르기를 제안합니다.", "참여 시간과 함께 거절이 존중된 횟수, 다시 스스로 시작한 기회를 봅니다."], ["crpd-12", "장애인권리협약 제12조는 의사와 선호를 존중하는 지원의 근거입니다. 특정 그림 도구의 효과를 입증하지는 않습니다.", "선택지를 이해하기 쉬운 형태로 보여 주고 ‘둘 다 싫어요’도 표현할 수 있게 기다립니다.", "고른 내용이 실제로 반영됐는지, 마음을 바꿀 수 있었는지 봅니다."], ["kr-pbs-consult-2022", "사회복지사 면담 연구는 팀 구성과 계획 실행 경험을 다뤘습니다. 면담만으로 효과를 확정하기 어렵습니다.", "회의에서 관찰한 장면 하나와 각자의 해석을 나눕니다. 합의한 지원 한 가지와 다시 확인할 시점을 정합니다.", "실제로 제공한 지원과 제공하기 어려웠던 이유를 함께 점검합니다."], ["mobile-inclusion-2023", "성인 면담에서 기기는 여가와 교류 등 다양한 의미를 가졌습니다. 적정 이용 시간을 제시하는 연구는 아닙니다.", "좋아하는 장면을 함께 볼지 먼저 묻고, 관련된 다른 활동을 제안합니다. 거절하면 혼자 볼 시간을 존중합니다.", "기기 사용 시간과 별도로 관심사를 공유하거나 새 선택을 한 기회를 봅니다."], ["transition-meta-2026", "전환 연구 종합에서 예측 가능성과 선호 변화가 검토됐지만 모든 사람에게 같은 방법의 효과가 확인되지는 않았습니다.", "종료·이동·시작을 나눠 보고 어려운 단계에서 다음 장소나 순서를 고를 기회를 줍니다.", "어느 단계에서 멈췄고 다시 시작할 때 어떤 도움을 골랐는지 봅니다."], ["repetitive-speech-2003", "반복발화가 상호작용과 관련된 단일 사례가 있습니다. 다른 사람도 같은 이유라고 단정하기 어렵습니다.", "일정을 다시 확인하고 싶은지, 소재를 이어서 이야기하고 싶은지 구분합니다. 답을 함께 보거나 대화를 이어갈 기회를 줍니다.", "반복 횟수 외에 새롭게 표현한 내용과 대화 차례를 봅니다."], ["sensory-review-2024", "감각지원 문헌고찰에서 참여와 스트레스 변화가 보고됐지만 평가 방법이 서로 달랐습니다.", "자리나 소리 크기를 선택하도록 제안하고, 당사자가 원하면 바꿀 수 있게 합니다.", "스스로 고른 자리, 불편 신호와 참여 변화를 함께 봅니다."], ["sleep-challenging-review-2025", "수면 부족과 행동 변화의 연관성을 보고한 연구들이 있지만 개인의 원인을 진단할 수 없습니다.", "가족이 전한 정보와 직접 관찰한 사실을 구분하고 활동 강도나 휴식 여부를 선택하게 합니다.", "컨디션과 활동 종류가 비슷한 날의 참여와 불편 신호를 비교합니다."], ["family-move-2025", "주거 전이 면담에서는 당사자와 가족이 다르게 경험하는 부분이 있었습니다. 주간기관 변경에는 간접 근거입니다.", "당사자와 가족의 의견을 따로 듣고 새 장소에서 이어갈 일상을 고릅니다. 동의한 정보만 전달합니다.", "방문 전후의 선택 변화와 기존에 원했던 활동의 지속 여부를 봅니다."], ["nice-ng11", "영국 NICE NG11은 행동의 전후 맥락과 기능 가설에 따른 지원계획을 연결합니다. 국내 행정 기준과 구분합니다.", "편안했던 장면도 기록해 비교하고 거절이나 도움 요청을 더 쉽게 전달할 방법을 함께 찾습니다.", "관찰 기회 대비 발생, 의사표현과 삶의 질 변화를 함께 봅니다."], ["pimd-staff-communication-2024", "의사소통 관련 문헌고찰은 직원의 반응성도 검토했습니다. 대상과 평가 방식이 다양합니다.", "그림·몸짓 등 익숙한 방법을 사용하고 상대방이 이해한 뜻을 다시 확인합니다.", "표현 기회와 상대방이 실제 반영한 기회를 구분합니다."]];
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

  // Keep question text in the current page only. Each context links to a reviewed record.
  const contexts=[
    ['옷 갈아입기',/갈아입|갈아줄|옷입|옷을입|옷갈|탈의|옷을갈|탈착|갈아신/,'jp-clothing-gunma','입고 있던 옷을 벗기 전과 새 옷을 입을 때 중 언제 달라졌나요?','갈아입을 시점과 원하는 옷을 따로 고르게 해 보세요. 다른 사람이 보지 않는 장소와 기다릴 시간을 먼저 확보합니다.','옷을 바꾸고 싶다는 표현이 전달됐는지, 교체 후 불편이 이어졌는지'],
    ['외출 준비',/외출|나들이|나가기|나가려|밖에나|밖으로|산책|현관|등원|출발/,'transition-meta-2026','준비를 시작할 때와 실제로 문을 나설 때 중 어떤 순간에 변화가 보이나요?','갈 곳을 먼저 보여 주고 지금 출발하기, 쉬었다 가기, 가지 않기를 구분해 제안하세요. 준비를 마친 것과 외출 의사는 별도로 확인합니다.','출발을 미룰 수 있었는지, 선택한 뒤 어떤 반응이 이어졌는지'],
    ['소재·감각',/까끌|거칠|라벨|상표|봉제|재질|소재|촉감|따갑|조이|목둘레|옷감/,'sensory-review-2024','같은 부위를 반복해 만졌나요? 편안하게 입었던 옷과 무엇이 달랐나요?','이미 편하게 입었던 옷도 선택지에 넣습니다. 불편을 확인하려고 같은 옷을 다시 입히지 않습니다.','직접 고른 소재와 불편 신호의 변화'],
    ['대기',/기다|대기|줄서|줄을서|차례를/,'nice-ng11','기다리는 길이와 끝을 알 수 있었는지를 나눠 생각해 보세요.','다음 순서를 이해하기 쉬운 방식으로 보여 주고 기다릴 장소와 잠깐 벗어날 방법을 함께 정합니다.','진행 순서를 예측하고 휴식을 요청할 기회가 있었는지'],
    ['장소·소리',/시끄|소음|복도|사람이많|사람많|붐비|북적|방송|울리면/,'sensory-review-2024','소리의 종류와 주변 사람 수, 자리를 옮길 수 있었는지가 어떻게 달랐나요?','조용한 위치와 원래 위치를 선택할 기회를 줍니다. 이동 뒤 활동에 다시 참여할지 따로 묻습니다.','자리를 스스로 선택하고 다시 바꿀 수 있었는지'],
    ['일과 전환',/끝나|끝낼|끝내|종료|전환|정리할|마칠|마무리|이동할|다음활동|일정이바/,'transition-meta-2026','하던 일을 끝내는 시점과 다음 활동을 안내한 시점 중 어디에서 변화가 시작됐나요?','끝내는 방식과 다음 활동을 별도로 고르게 합니다. 예고를 했다는 사실만으로 준비가 됐다고 판단하지 않습니다.','어느 단계에서 쉬거나 다음 활동을 고를 수 있었는지'],
    ['수면·피로',/잠을|못잔|수면|피곤|밤새|잠이|잠못|잠을설/,'sleep-challenging-review-2025','전해 들은 수면 정보와 직접 본 피로 신호를 나누면 무엇이 남나요?','오늘 할 일의 분량과 휴식을 선택하도록 제안합니다. 평소와 다른 건강 변화는 기관 건강관리 절차로 공유합니다.','휴식 전후의 표현과 자발적 참여 변화'],
    ['가정과 기관',/집에서|가정에서|집에선|복지관|센터에서|기관에서|집과|부모님|보호자와/,'kr-pbs-family-2021','장소별로 활동 기회와 기다리는 시간, 익숙한 표현을 이해하는 사람이 어떻게 다른가요?','당사자의 동의와 필요한 범위 안에서 한 장면씩 비교합니다. 같은 신호에 어떻게 응답하는지부터 맞춰 봅니다.','각 환경에서 요청이 전달되고 반영된 기회'],
    ['원하는 활동 중단',/폰을|폰만|유튜브|게임|영상|휴대폰|핸드폰|스마트폰/,'mobile-inclusion-2023','혼자 즐길 시간이 필요했는지, 공유할 소재가 있었는지 살펴봅니다.','먼저 계속할 의사를 확인합니다. 함께 보기나 다른 소재를 제안하더라도 거절을 받아들입니다.','기기 사용 시간 외에 스스로 고른 활동과 공유한 순간'],
    ['의사표현',/말을못|말이없|비언어|표현을못|말로|요청|의사소통|그림카드/,'pimd-staff-communication-2024','말 이외에 먼저 보인 몸짓이나 시선이 있었나요?','익숙한 신호로 ‘그만’과 ‘도와주세요’를 구별할 기회를 주고 상대가 어떻게 이해했는지 확인합니다.','신호를 보낸 뒤 상대가 실제로 응답한 기회']
  ];
  const goals=[
    ['이유와 가설',/왜|이유|원인|기능|가설/],
    ['지원 방법',/지원|대처|대응|도와|어떻게|방법|예방|줄이/],
    ['기록과 평가',/기록|일지|측정|평가|효과|지표|관찰표/],
    ['팀 논의',/사례회의|팀회의|슈퍼비전|팀원|직원마다/]
  ];
  function teach(box,lesson,data,key,chosen,goal,refresh){
    const i=lessons.indexOf(lesson), item=specific[i-start];
    const name=item?.[0]||['활동 거부','선택과 의사결정','팀 협력','휴대폰 사용','활동 전환','반복 발화','감각 환경','컨디션','기관 전이','행동 관찰','보완대체의사소통'][i];
    const [id,why,action,measure]=item?[item[2][0],...item.slice(5,8)]:practice[i];
    const selected=chosen===undefined?contexts.filter(x=>x[1].test(key)&&(i===start||!['소재·감각','옷 갈아입기'].includes(x[0]))).slice(0,2):contexts.filter(x=>x[0]===chosen);
    const mode=goal||[goals[2],goals[3],goals[0],goals[1]].find(x=>x[1].test(key))?.[0]||'지원 방법';
    const area=add(box,'section','','coach');
    add(area,'b','질문에서 찾은 주제');
    add(area,'h2',[name,...selected.map(x=>x[0])].join(' · '));
    const line=(t,v)=>{add(area,'b',t);add(area,'p',v)};
    const contrast=selected.length ? lesson[2]+' '+selected.map(x=>x[3]).join(' ') : lesson[2];
    const support=selected.length ? action+' '+selected.map(x=>x[4]).join(' ') : action;
    const outcome=selected.map(x=>x[5]).join(' / ')||measure;
    const answers={
      '이유와 가설':contrast+' 불편을 유발해 시험하지 말고, 비슷한 상황에서 다른 반응이 나왔던 때도 비교합니다.',
      '지원 방법':support,
      '기록과 평가':'기록할 항목은 다음과 같습니다. '+outcome+'\n기존 일지에 직전 상황 → 관찰한 표현 → 제공한 선택 → 이후 변화 순으로 적습니다. 비교할 때는 전체 기회 수도 함께 봅니다.',
      '팀 논의':'팀원마다 직접 본 사실 한 가지와 다르게 해석한 부분 한 가지를 구분해 나눕니다. '+contrast+' 다음 회의에서 확인할 항목을 정합니다. '+outcome
    };
    line(mode,answers[mode]);
    if(selected.length&&mode!=='이유와 가설'&&mode!=='팀 논의')line('확인할 질문',contrast);
    if(mode!=='지원 방법')line('지원 예시',support);
    if(selected.length&&mode!=='기록과 평가'&&mode!=='팀 논의')line('다음에 관찰할 점',outcome);
    if(item&&i===start&&mode==='기록과 평가')line('가상 기록 예시','겉옷을 제시하자 소매를 당겼다. 다른 옷과 쉬기 그림을 보여 주자 쉬기를 골랐다. 이후 자리에 앉았다. 천이 찢어지지는 않았다.');
    line('주제에 관한 근거',why);
    const refs=add(area,'details');add(refs,'summary','근거와 적용 한계 확인');
    const ids=new Set([id,...selected.map(x=>x[2])]);
    for(const k of ids){
      const x=data[k];if(!x)continue;
      add(refs,'b',k===id?'주제 근거':'상황을 이해하기 위한 참고자료');
      const a=add(refs,'a',x.title+' ↗');a.href=x.url;a.target='_blank';a.rel='noopener noreferrer';
      add(refs,'p',x.verificationScope+' · '+x.limitations);
    }
    add(area,'small','지원 예시는 교육용입니다. 이 상황의 원인이나 효과가 입증됐다는 의미는 아닙니다.');
    add(area,'b','같은 질문으로 더 배우기');
    for(const [t] of goals){
      const b=add(area,'button',t);b.setAttribute('aria-pressed',String(t===mode));b.onclick=()=>refresh(chosen,t);
    }
    const more=add(area,'details');add(more,'summary','상황을 선택해 다시 보기');
    for(const [t] of contexts){
      if(i!==start&&['소재·감각','옷 갈아입기'].includes(t))continue;
      add(more,'button',t).onclick=()=>refresh(t,mode);
    }
    add(more,'button','질문 기준으로 돌아가기').onclick=()=>refresh(undefined,undefined);
  }
  async function show(root,q='',category='전체',chosen,goal){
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
      const direct=specific.map((x,n)=>new RegExp(x[1]).test(keyQ)||keyQ===norm(x[3])?start+n:-1).filter(i=>i>=0);
      const unsupported=/치료법|약물|수면제|항정신|처방|복약|약을|약을먹|약처방|복용량|응급처치|약추천|종이.{0,4}찢|책.{0,3}찢|머리카락|손톱|약물|약복용|투약|진단|용량|치료제/.test(keyQ);
      const matches=lessons.map((lesson,i)=>{
        const terms=(lesson[1]+' '+aliases[i]).toLowerCase().split(' ');
        const score=(i===3&&/폰만|유튜브만|핸드폰|스마트폰/.test(keyQ)?28:0)+(i===5&&/같은말|같은질문|반복발화/.test(keyQ)?35:0)+(norm(lesson[0])===keyQ?100:0)+(deep.some(x=>x[0]===i&&x[3].split(' ').some(w=>keyQ.includes(w)))?20:0)+terms.reduce((n,w)=>n+(w.length>=2&&keyQ.includes(w)?w.length:0),0)
          +(keyQ.length>=2&&norm(lesson[0]).includes(keyQ)?5:0);
        return {lesson,score,i};
      }).filter(x=>fields[category]?fields[category].includes(x.i):!q|| (unsupported?false:direct.length?direct.includes(x.i):x.i<start&&x.score))
        .sort((a,b)=>b.score-a.score).map(x=>x.lesson);
      const linked=new Set(matches.flatMap(l=>l.slice(6)));
      const selectedGroups=new Set([...linked].map(id=>data[id].group));
      if(q&&unsupported&&/약|처방|진단|응급|치료/.test(keyQ))add(box,'p','이 도구는 약물·진단·응급처치에 대한 개별 판단을 제공하지 않습니다.');
      if(q&&!matches.length){
        add(box,'p','이 질문에 직접 답할 학습 내용이 아직 없습니다. 아래 자료가 있다면 제목과 확인 범위를 먼저 살펴보세요.');
        if(root===$('topics')&&!unsupported){
          add(box,'b','관련된 주제를 직접 고르세요');
          for(const l of lessons)add(box,'button',l[0]).onclick=()=>{$('ask').value=l[0];study(l[0])};
        }
      }
      
      if(direct.some(i=>i>=start+3))add(box,'p','현재 다치거나 급박한 위험이 있다면 학습을 멈추고 기관의 응급 절차와 119 도움을 우선하세요.');
      if(q&&root===$('topics')&&matches.length){
        teach(box,matches[0],data,keyQ,chosen,goal,(c,g)=>{
          show(root,q,category,c,g);root.scrollIntoView({block:'start'});
        });
      }
      add(box,'strong','학습 주제 '+matches.length+'건');
      
      for(const [title,,...rest] of matches){
        const card=add(box,'details','','lesson');
        add(card,'summary',title);if(q&&root===$('topics')&&title===matches[0][0]&&!direct.length)card.open=true;
        const idx=lessons.findIndex(l=>l[0]===title), item=specific[idx-start];
        const [ref,why,how,check]=item?[item[2][0],...item.slice(5,8)]:practice[idx];
        const ids=[...new Set([ref,...rest.slice(4)])];
        const section=(label,body)=>{add(card,'b',label);add(card,'p',body)};
        section('핵심 답변',rest[0]);
        section('근거와 해석',why);
        const evidence=add(card,'details');
        add(evidence,'summary','근거 확인 · '+data[ref].kind);
        for(const id of (item?ids:[ref])){
          const x=data[id];const a=add(evidence,'a',x.title+' ↗');a.href=x.url;a.target='_blank';a.rel='noopener noreferrer';
          add(evidence,'p',x.verificationScope+' · '+x.limitations);
        }
        const applied=add(card,'aside');
        add(applied,'b','현장에서 검토할 지원 예시');add(applied,'p',how);
        add(applied,'b','지원 후 확인할 변화');add(applied,'p',check);
        if(item){
          section('가상 사례',rest[2]);section('생각해 보기',rest[3]);
          const reply=add(card,'details');add(reply,'summary','사례 해설 보기');add(reply,'p',item[10]);
          guide(card,ref.includes('pica')?189:186); 
        }else{
          const base=add(card,'details');add(base,'summary','다른 관점과 가상 사례');
          labels.slice(1).forEach((label,i)=>{add(base,'b',label);add(base,'p',rest[i+1])});
        }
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
        if(!item){const refs=add(card,'details');add(refs,'summary','근거와 한계 보기');for(const id of rest.slice(4)){
          const x=data[id], ref=add(refs,'aside');
          add(ref,'b',x.kind);
          const a=add(ref,'a',x.title+' ↗');
          a.href=x.url;a.target='_blank';a.rel='noopener noreferrer';
          add(ref,'p','확인 범위 · '+x.verificationScope);
          add(ref,'p','한계 · '+x.limitations);
        }
        guide(card,data[rest[4]].page);}
        const mark=add(card,'button','☆ 즐겨찾기'); mark.dataset.lesson=title;
        function paint(){mark.textContent=saved.includes(title)?'★ 즐겨찾기 해제':'☆ 즐겨찾기'}
        paint();
        mark.onclick=()=>{saved=saved.includes(title)?saved.filter(t=>t!==title):[title,...saved];paint();save();document.querySelectorAll('[data-lesson]').forEach(b=>{if(b.dataset.lesson===title)b.textContent=mark.textContent})};
        card.ontoggle=()=>{if(card.open){recent=[title,...recent.filter(t=>t!==title)].slice(0,5);save()}};
      }
      const groups=new Map();
      for(const [id,x] of Object.entries(data)){
        if(direct.length&&!linked.has(id))continue;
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
      if(!matches.length&&!count||unsupported)lib.hidden=true;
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
  $('ask').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('question').requestSubmit()}};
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
