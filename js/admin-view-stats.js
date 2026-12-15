(()=>{
'use strict';
const routeMap={"index.html":"home","about.html":"about","worship.html":"worship","sermons.html":"sermons","weekly-meditation.html":"meditation","news.html":"news","sarangbang.html":"sarangbang","sarangbang-sharing.html":"sharing","sunday-school.html":"school","sunday-school-news.html":"school_news","gallery.html":"gallery","staff.html":"staff","visit.html":"visit","newcomers.html":"newcomers","serving.html":"serving","transport.html":"transport","men-mission.html":"men_mission","women-mission.html":"women_mission","choir.html":"choir","young-adults.html":"young_adults","mission-support.html":"mission_support","app-download.html":"app_download","menu.html":"menu","christmas-invitation-2026.html":"christmas_2026"};
const boardMap={"news":{"file":"news.json","page":"news.html","label":"교회소식"},"school":{"file":"sunday-school.json","page":"sunday-school-news.html","label":"주일학교 소식"},"sharing":{"file":"sarangbang-sharing.json","page":"sarangbang-sharing.html","label":"사랑방 나눔"},"sermons":{"file":"sermons.json","page":"sermons.html","label":"주일설교"}};
const keyPattern=/^(page:[a-z0-9_]{1,40}|post:(news|school|sharing|sermons):[0-9]{0,8}:[0-9a-f]{64})$/;
const encoder=new TextEncoder();
const hex=buffer=>Array.from(new Uint8Array(buffer),x=>x.toString(16).padStart(2,'0')).join('');
async function postKey(section,date,title){
 const normalized=String(date||'').replace(/\D/g,'').slice(0,8);
 const name=String(title||'').normalize('NFC').trim();
 return 'post:'+section+':'+normalized+':'+hex(await crypto.subtle.digest('SHA-256',encoder.encode(normalized+'\n'+name)));
}

const config=window.MSC_VIEW_CONFIG||{}, flag='msc_analytics_exclude_browser';
const root=document.querySelector('[data-page="analyticsViews"].page');if(!root)return;
meta.analyticsViews=['방문·조회 통계','실제 조회 데이터와 동일 IP 중복 제외 집계를 확인합니다.'];
const message=root.querySelector('#msc-stats-status'),summary=root.querySelector('#msc-stats-summary'),list=root.querySelector('#msc-stats-list'),toggle=root.querySelector('#msc-exclude-browser');
const setFlag=v=>{try{if(v)localStorage.setItem(flag,'1');else localStorage.removeItem(flag);toggle.checked=v}catch(e){message.textContent='이 브라우저에서 저장 설정을 사용할 수 없습니다.'}};
let registered=false;
const editor=document.getElementById('editor');
function register(){if(!registered&&editor&&!editor.hidden){registered=true;setFlag(true)}}
if(editor){new MutationObserver(register).observe(editor,{attributes:true,attributeFilter:['hidden']});register()}
toggle.addEventListener('change',()=>setFlag(toggle.checked));
const number=v=>Number(v||0).toLocaleString('ko-KR');
function make(tag,text){const node=document.createElement(tag);node.textContent=text;return node}
async function api(keys){const r=await fetch(config.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'read',keys}),cache:'no-store',credentials:'omit'});if(!r.ok)throw Error('server');const d=await r.json();if(!d.counts||typeof d.counts!=='object')throw Error('data');return d.counts}
let running=false;
async function refresh(){
 if(running)return;summary.replaceChildren();list.replaceChildren();
 if(!config.enabled||!config.endpoint){message.textContent='서버 연결 및 검증 대기 중입니다. 아직 조회수가 수집되지 않습니다.';return}
 running=true;message.textContent='서버 통계 불러오는 중…';
 try{
  const entries=(await Promise.all(Object.entries(boardMap).map(async ([k,b])=>{const r=await fetch('/content/'+b.file+'?v='+Date.now(),{cache:'no-store'});if(!r.ok)throw Error('content');const d=await r.json();const rows=k==='school'?d.weekly:d;if(!Array.isArray(rows))throw Error('content');return Promise.all(rows.map(async x=>({key:await postKey(k,x.date,x.title),title:String(x.title||''),date:String(x.date||''),label:b.label}))) }))).flat();
  const pageKeys=Object.values(routeMap).map(x=>'page:'+x);
  const keys=[...new Set([...pageKeys,...entries.map(x=>x.key)])],counts={};
  for(let i=0;i<keys.length;i+=80)Object.assign(counts,await api(keys.slice(i,i+80)));
  const sum=(keys,field)=>keys.reduce((a,k)=>a+Number(counts[k]?.[field]||0),0);
  const metrics=[['오늘 페이지 조회',sum(pageKeys,'today_total')],['오늘 페이지 순조회',sum(pageKeys,'today_unique')],['최근 7일 페이지 조회',sum(pageKeys,'week_total')],['최근 7일 페이지 순조회',sum(pageKeys,'week_unique')]];
  metrics.forEach(([label,value])=>{const card=document.createElement('div');card.className='msc-stat-tile';card.append(make('small',label),make('strong',number(value)+'회'));summary.append(card)});
  entries.sort((a,b)=>Number(counts[b.key]?.unique||0)-Number(counts[a.key]?.unique||0)||b.date.localeCompare(a.date));
  for(const x of entries){const row=document.createElement('div');row.className='msc-stat-row';const left=document.createElement('div');left.append(make('small',x.label+' · '+x.date),make('strong',x.title));const right=document.createElement('div');right.append(make('strong','순조회 '+number(counts[x.key]?.unique)+'회'),make('small','전체 '+number(counts[x.key]?.total)+'회'));row.append(left,right);list.append(row)}
  message.textContent='조회 완료 · 순조회는 페이지/게시물별 동일 IP·한국 날짜 중복 제외이며, 고유 방문자 수와 다릅니다.';
 }catch(e){summary.replaceChildren();list.replaceChildren();message.textContent='통계를 불러오지 못했습니다. 서버 연결을 확인하고 다시 시도해 주세요.'}
 finally{running=false}
}
root.querySelector('#msc-stats-refresh').addEventListener('click',refresh);
new MutationObserver(()=>{if(root.classList.contains('active'))refresh()}).observe(root,{attributes:true,attributeFilter:['class']});
if(root.classList.contains('active'))refresh();
})();
