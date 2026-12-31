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
  const labels = ['개념','다른 관점','가상 사례','성찰 질문'];
  const types = {'nice-ng11':'영국 실무지침','nice-staff-supervision':'영국 실무지침','crpd-12':'국제협약','case-4':'연구 초록','meaningful-interaction-2021':'연구 본문'};
  function add(parent,tag,content,cls){
    const el=document.createElement(tag);
    if(content) el.textContent=content;
    if(cls) el.className=cls;
    parent.append(el);
    return el;
  }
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
  async function show(root,q=''){
    const box=document.createElement('div');
    root.replaceChildren(box);
    root.hidden=false;
    box.textContent='학습자료 확인 중…';
    try{
      const data=await sources();
      box.replaceChildren();
      const matches=lessons.filter(([title,tags,...rest])=>{
        const words=[title,tags,...rest.slice(4).flatMap(id=>[data[id].title,...data[id].keywords])].join(' ');
        return !q || norm(words).includes(norm(q)) ||
          tags.split(' ').some(w=>w.length>=2 && norm(q).includes(norm(w))) ||
          q.split(/\s+/).some(w=>w.length>=2 && !['어떻게','무엇을','할까요','때문에'].includes(w) && norm(words).includes(norm(w)));
      });
      add(box,'strong','학습 주제 '+matches.length+'건');
      if(!matches.length)add(box,'p','관련 주제가 없습니다. ‘거부’, ‘선택’, ‘팀회의’로 검색해 보세요.');
      for(const [title,,...rest] of matches){
        const card=add(box,'details','','lesson');
        add(card,'summary',title);
        labels.forEach((label,i)=>{add(card,'b',label);add(card,'p',rest[i])});
        for(const id of rest.slice(4)){
          const x=data[id], ref=add(card,'aside');
          add(ref,'b',types[id]);
          const a=add(ref,'a',x.title+' ↗');
          a.href=x.url;a.target='_blank';a.rel='noopener noreferrer';
          add(ref,'p','확인 범위 · '+x.verificationScope);
          add(ref,'p','한계 · '+x.limitations);
        }
        add(card,'a','국내 행정지침 · 사업안내 보기').href='../guide-reader/';
      }
    } catch {
      box.replaceChildren();
      add(box,'p','학습자료를 불러오지 못했습니다. 기존 검색은 계속 이용할 수 있습니다.');
      add(box,'button','다시 시도').onclick=()=>show(root,q);
    }
  }
  $('compass').ontoggle=()=>{if($('compass').open)show($('topics'))};
  $('unifiedSearch').addEventListener('submit',()=>{
    const q=$('query').value.trim();
    if(q)show($('studyResults'),q);
  });
})();
