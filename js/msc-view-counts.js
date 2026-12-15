(()=>{
'use strict';
if(window.__mscWebViews)return;window.__mscWebViews=true;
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

const config=window.MSC_VIEW_CONFIG||{};
const adminFlag='msc_analytics_exclude_browser';
const file=location.pathname.split('/').pop()||'index.html';
const route=routeMap[file];
if(!config.enabled||!config.endpoint||!route||!/(^|\.)mohyeonsomang\.org$/i.test(location.hostname))return;
const section=Object.keys(boardMap).find(k=>boardMap[k].page===file);
const isExcluded=()=>{try{return localStorage.getItem(adminFlag)==='1'}catch(e){return false}};
const css=document.createElement('style');css.textContent='.msc-post-view-count{display:block!important;color:#71877a!important;font-size:12px!important;font-weight:500!important;line-height:1.5;margin-top:5px!important;letter-spacing:0!important;white-space:nowrap}';document.head.appendChild(css);
async function api(body){const r=await fetch(config.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store',credentials:'omit',keepalive:true});if(!r.ok)throw Error('statistics unavailable');return r.json()}
const counts=new Map(),pending=new Set(),retry=new Map(),recent=new Map(),states=new WeakMap();
function paint(key){
 if(!counts.has(key))return;
 const text='조회수 '+Number(counts.get(key).unique||0).toLocaleString('ko-KR');
 document.querySelectorAll('[data-msc-view-key]').forEach(node=>{if(node.dataset.mscViewKey===key&&node.textContent!==text)node.textContent=text});
}
async function read(keys){
 keys=[...new Set(keys)].filter(k=>!counts.has(k)&&!pending.has(k)&&Date.now()-(retry.get(k)||0)>10000);
 if(!keys.length)return;keys.forEach(k=>pending.add(k));
 try{const r=await api({action:'read',keys});if(!r.counts||typeof r.counts!=='object')throw Error('invalid response');keys.forEach(k=>{if(!counts.has(k))counts.set(k,r.counts[k]||{total:0,unique:0});paint(k)})}
 catch(e){keys.forEach(k=>retry.set(k,Date.now()))}
 finally{keys.forEach(k=>pending.delete(k))}
}
async function record(key){
 if(isExcluded()||document.visibilityState!=='visible')return;
 if(Date.now()-(recent.get(key)||0)<10000)return;
 recent.set(key,Date.now());
 try{const r=await api({action:'record',key});if(r.count){counts.set(key,r.count);paint(key)}}catch(e){recent.delete(key)}
}
function eligible(st){return st.row.isConnected&&st.row.classList.contains('open')&&st.visible&&document.visibilityState==='visible'&&!st.counted}
function schedule(st){clearTimeout(st.timer);if(!st.row.classList.contains('open'))st.counted=false;if(!eligible(st))return;st.timer=setTimeout(()=>{if(eligible(st)){st.counted=true;record(st.key)}},1000)}
const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{const st=states.get(e.target);if(st){st.visible=e.isIntersecting;schedule(st)}})},{threshold:0});
let scanPending=false;
async function scan(){
 scanPending=false;const keys=[];
 const rows=[...document.querySelectorAll('article[data-view-title][data-view-date]')];
 await Promise.all(rows.map(async row=>{
  const detail=row.querySelector('.news-detail,.sermon-detail'),target=row.querySelector('.news-title,.sermon-title-wrap');if(!detail||!target)return;
  let st=states.get(detail);
  if(!st){
   const key=await postKey(section,row.dataset.viewDate,row.dataset.viewTitle);
   if(!row.isConnected)return;
   st=states.get(detail);
   if(!st){st={row,key,visible:false,counted:false,timer:0};states.set(detail,st);observer.observe(detail)}
  }
  let label=target.querySelector('.msc-post-view-count');
  if(!label){label=document.createElement('span');label.className='msc-post-view-count';label.dataset.mscViewKey=st.key;target.append(label)}
  keys.push(st.key);paint(st.key);schedule(st);
 }));
 await read(keys);
}
function queue(){if(!scanPending){scanPending=true;requestAnimationFrame(scan)}}
function start(){
 if(file==='christmas-invitation-2026.html'&&Date.now()>=Date.parse('2026-12-26T00:00:00+09:00'))return;
 let countedPage=false;const pageView=()=>{if(!countedPage&&document.visibilityState==='visible'){countedPage=true;record('page:'+route)}};
 pageView();document.addEventListener('visibilitychange',pageView);
 if(!section)return;
 const board=document.querySelector('#newsList,#schoolBoard,#sharingBoard,#sermonList')||document.querySelector('main');
 if(!board)return;
 new MutationObserver(records=>{
  if(records.some(r=>r.type==='attributes'&&r.target.matches('article[data-view-title]')||r.type==='childList'&&[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1&&!n.classList.contains('msc-post-view-count'))))queue();
 }).observe(board,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 document.addEventListener('visibilitychange',queue);queue();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
