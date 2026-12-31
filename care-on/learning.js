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
        const score=terms.reduce((n,w)=>n+(w.length>=2&&keyQ.includes(w)?w.length:0),0)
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
