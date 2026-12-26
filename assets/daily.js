/* Visitors can follow submissions and day-by-day work without seeing private filenames. */
(() => {
  const lab=window.LAB, slot=document.querySelector('.head > :first-child');
  if(!lab || !slot) return;
  const tr=list=>list[({ko:0,en:1,ja:2,zh:3})[lab.lang()] ?? 0];
  const el=(tag,name,text)=>{
    const node=document.createElement(tag);
    if(name)node.className=name;
    if(text!=null)node.textContent=text;
    return node;
  };
  const label=['일일 진행사항','Daily updates','日々の進捗','每日进展'];
  const pane=el('dialog','daylog');
  pane.id='daily'; pane.setAttribute('aria-labelledby','daylog-title');
  const header=el('header'), title=el('h2'), exit=el('button','daylog-close','×');
  title.id='daylog-title'; header.append(title,exit);
  const body=el('div','daylog-body');
  pane.append(header,body);
  document.body.append(pane);
  const link=el('a','daylog-link');
  link.href='#daily'; link.setAttribute('aria-haspopup','dialog');
  const renderLink=()=>{
    link.textContent=tr(label)+' ↗';
    slot.append(link);
    title.textContent=tr(label);
    exit.setAttribute('aria-label',tr(['닫기','Close','閉じる','关闭']));
  };
  renderLink(); lab.onLang.push(renderLink);
  const kinds={
    code:['코드','Code','コード','代码'],data:['데이터','Data','データ','数据'],
    figure:['그림','Figures','図','图表'],document:['문서','Documents','文書','文档']
  };
  function draw(board){
    const days=new Map(), topics=new Map(board.work.topics.map(t=>[t.id,t.name]));
    const day=k=>{
      if(!days.has(k))days.set(k,{events:[],topics:new Map()});
      return days.get(k);
    };
    const stamp=board.generated_at.slice(0,10);
    for(const row of board.events){
      if(row.date<=stamp)day(row.date).events.push(row);
    }
    for(const e of board.work.entries){
      const d=day(e.at.slice(0,10));
      if(!topics.has(e.topic))continue;
      if(!d.topics.has(e.topic))d.topics.set(e.topic,new Set());
      for(const k of e.kinds)if(kinds[k])d.topics.get(e.topic).add(k);
    }
    const out=document.createDocumentFragment();
    out.append(el('p','daylog-caption',tr(['매일 밤 10시 갱신 · 한국 시각','Daily at 22:00 KST','毎日22時更新 · 韓国時間','每天22时更新 · 韩国时间'])+'  /  '+board.generated_at.slice(0,16).replace('T',' ')));
    for(const date of [...days.keys()].sort().reverse()){
      const d=days.get(date), section=el('section');
      section.append(el('h3','',date.replaceAll('-','.')));
      const items=el('div','daylog-items');
      for(const row of d.events){
        const a=el('a','daylog-entry');
        const target=new URL(row.href,location.href);
        if(target.origin!==location.origin)continue;
        target.searchParams.set('lang',lab.lang());a.href=target.href;
        a.append(el('b','',tr(row.name)),el('span','',tr(row.text)+' ↗'));
        a.addEventListener('click',()=>pane.close());
        items.append(a);
      }
      if(d.topics.size){
        const more=el('details');
        const summary=el('summary','',tr(['작업 분야','Work areas','作業分野','工作领域'])+' · '+d.topics.size);
        more.append(summary);
        for(const [id,ks] of d.topics){
          const row=el('div','daylog-detail');
          row.append(el('span','',tr(topics.get(id))),el('span','',[...ks].map(k=>tr(kinds[k])).join(' · ')));
          more.append(row);
        }
        more.open=!d.events.length;
        items.append(more);
      }
      section.append(items);out.append(section);
    }
    body.replaceChildren(out);
    body.scrollTop=0;
  }
  async function open(){
    if(pane.open)return;
    pane.showModal();exit.focus();
    body.textContent=tr(['불러오는 중…','Loading…','読み込み中…','正在加载…']);
    try{
      const res=await fetch('activity.json',{cache:'no-cache'});
      if(!res.ok)throw Error('unavailable');
      draw(await res.json());
    }catch(_){
      body.textContent=tr(['진행 기록을 불러오지 못했습니다.','Updates unavailable.','記録を読み込めません。','无法加载进展。']);
    }
  }
  exit.onclick=()=>pane.close();
  pane.addEventListener('keydown',e=>{if(e.key==='Escape') e.stopPropagation();});
  pane.addEventListener('click',e=>{if(e.target===pane)pane.close();});
  pane.addEventListener('close',()=>{
    if(location.hash==='#daily')history.replaceState(null,'',location.pathname+location.search);
  });
  link.onclick=e=>{e.preventDefault();history.replaceState(null,'','#daily');open();};
  window.addEventListener('hashchange',()=>{if(location.hash==='#daily')open();else if(pane.open)pane.close();});
  if(location.hash==='#daily')open();
})();
