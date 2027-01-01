/* Weekly board editor — uses the existing GitHub connection and save workflow. */
(function(){
const configs={
 sharingEditor:{path:'content/sarangbang-sharing.json',title:'사랑방 나눔',fields:[['date','날짜'],['title','제목'],['image','대표 이미지 경로','image'],['originalText','카카오톡 원문 (붙여넣기)','textarea'],['images','추가 이미지 경로 (한 줄당 하나)','images'],['scripture','성경 본문'],['summary','설교 요약','textarea'],['application','말씀 적용','textarea'],['meaning','사랑방 의미','textarea'],['questions','함께 나눌 질문 (줄마다 하나)','questions'],['invitation','나눔 초대','textarea'],['note','담당자 메모','textarea']]},
 schoolEditor:{path:'content/sunday-school.json',title:'주일학교 소식',fields:[['date','날짜'],['title','제목'],['scripture','오늘의 말씀'],['summary','말씀 이야기','textarea'],['activity','적용 활동','textarea'],['familyGuide','가정에서 함께','textarea'],['prayer','기도','textarea'],['nextWeek','다음 주 안내','textarea'],['image','대표 이미지 경로','image'],['originalText','카카오톡 원문 (붙여넣기)','textarea'],['images','추가 이미지 경로 (한 줄당 하나)','images']]}
};
const records={};const baselines={};let loaded={};const savingTypes=new Set();const uploadingTypes=new Set();const previewUrl=p=>p+(p.includes('?')?'&':'?')+'weeklyImage='+Date.now();
const weeklyLoadStyle=document.createElement('style');weeklyLoadStyle.id='weekly-board-loading-style';weeklyLoadStyle.textContent='.weekly-loading-state{display:flex;align-items:center;justify-content:center;gap:15px;min-height:132px;margin:12px 0;padding:22px;border:1px solid #dce9e0;border-radius:16px;background:#f6faf7;color:#285640}.weekly-loading-state>div{display:flex;flex-direction:column;gap:5px}.weekly-loading-state strong{font-size:15px}.weekly-loading-state small{font-size:12px;color:#698375}.weekly-loading-spinner{width:27px;height:27px;flex-shrink:0;border:3px solid #d3e8da;border-top-color:#327456;border-radius:50%;animation:weekly-board-spin .8s linear infinite}.weekly-load-error{justify-content:space-between;background:#fff9f6;border-color:#f0ddd2}.weekly-load-error button{padding:9px 13px;border-radius:10px;border:1px solid #d6e4db;background:#fff;color:#285640;font-weight:700;cursor:pointer}@keyframes weekly-board-spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.weekly-loading-spinner{animation:none;border-top-color:#327456}}';document.head.appendChild(weeklyLoadStyle);

const escapeText=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
function list(type){return document.getElementById(type+'List')}
function mark(){dirty()}
const loadingTypes=new Set();
function showBoardState(type,state,message){
  const root=list(type);if(!root)return;
  root.setAttribute('aria-busy',state==='loading'?'true':'false');
  if(state==='loading')root.innerHTML='<div class="weekly-loading-state" role="status" aria-live="polite"><span class="weekly-loading-spinner" aria-hidden="true"></span><div><strong>'+escapeText(configs[type].title)+' 게시물 불러오는 중</strong><small>저장된 게시물을 확인하고 있어요…</small></div></div>';
  else if(state==='error')root.innerHTML='<div class="weekly-loading-state weekly-load-error" role="alert"><div><strong>게시물을 불러오지 못했어요</strong><small>'+escapeText(message||'연결 상태를 확인해 주세요.')+'</small></div><button type="button" data-weekly-retry="'+type+'">다시 시도</button></div>';
}
async function load(type){
  if(loadingTypes.has(type))return;
  if(!token){showBoardState(type,'error','먼저 GitHub 관리자 연결을 해주세요.');status('먼저 GitHub 관리자 연결을 해주세요.',false);return}
  loadingTypes.add(type);showBoardState(type,'loading');
  try{
    const d=await getJson(configs[type].path);
    records[type]=type==='schoolEditor'?(Array.isArray(d.weekly)?d.weekly:[]):Array.isArray(d)?d:[];
    baselines[type]=JSON.stringify(records[type]);loaded[type]=true;render(type);
    const root=list(type);if(root){root.setAttribute('aria-busy','false');const label=root.closest('section')?.querySelector('[data-weekly-count]');if(label)label.textContent=records[type].length+'개 게시물 로딩 완료'}
  }catch(e){showBoardState(type,'error',e.message);status(configs[type].title+' 로딩 실패: '+e.message,false)}
  finally{loadingTypes.delete(type)}
}
document.addEventListener('click',event=>{const button=event.target.closest('[data-weekly-retry]');if(button){load(button.dataset.weeklyRetry)}});

function render(type){const root=list(type);if(!root)return;const cfg=configs[type];const rows=records[type]||[];root.innerHTML=rows.length?rows.map((r,i)=>'<article class="cms-item"><div class="cms-item-head"><b>'+escapeText(r.title||'새 게시물')+'</b><div class="cms-item-actions"><button type="button" data-copy="'+i+'">카카오 링크 복사</button><button type="button" class="danger" data-delete="'+i+'">삭제</button></div></div><div class="item-grid">'+cfg.fields.map(([field,label,kind])=>'<div class="full"><label>'+label+'</label>'+(kind==='textarea'||kind==='questions'||kind==='images'?'<textarea data-index="'+i+'" data-field="'+field+'" rows="'+(kind==='questions'?4:3)+'">'+escapeText(kind==='questions'?(r.questions||[]).join('\n'):kind==='images'?(r.images||[]).join('\n'):r[field])+'</textarea>':'<input data-index="'+i+'" data-field="'+field+'" value="'+escapeText(r[field])+'">'+(kind==='image'?'<div class="cms-item-actions" style="margin-top:8px;gap:8px;display:flex;flex-wrap:wrap"><button type="button" data-upload-image="'+i+'">+ 새 이미지 넣기</button><button type="button" class="ghost" data-existing-image="'+i+'">기존 이미지 선택</button><button type="button" class="ghost" data-clear-image="'+i+'">이미지 비우기</button></div>'+(r[field]?'<img src="'+escapeText(previewUrl(r[field]))+'" alt="대표 이미지 미리보기" style="display:block;max-width:260px;width:100%;height:auto;border-radius:12px;margin-top:10px">':''):''))+'</div>').join('')+'</div></article>').join(''):'<p class="muted">등록된 게시물이 없습니다. 게시물 추가를 눌러주세요.</p>';root.querySelectorAll('[data-field]').forEach(el=>el.addEventListener('input',()=>{const r=rows[Number(el.dataset.index)];r[el.dataset.field]=(el.dataset.field==='questions'||el.dataset.field==='images')?el.value.split('\n').map(x=>x.trim()).filter(Boolean):el.value;mark()}));{root.querySelectorAll('[data-upload-image]').forEach(btn=>btn.addEventListener('click',()=>{const index=Number(btn.dataset.uploadImage);const input=document.createElement('input');input.type='file';input.accept='image/*';input.onchange=async()=>{const file=input.files&&input.files[0];if(!file)return;if(uploadingTypes.has(type)||savingTypes.has(type)){status('이미지 업로드 또는 저장 중입니다.',false);return}uploadingTypes.add(type);try{status(cfg.title+' 대표 이미지 업로드 중...');const path=await uploadBlob(await canvasJpeg(file),file.name);await gh('/contents/'+path.replace(/^\//,'')+'?ref='+encodeURIComponent(BRANCH)+'&_='+Date.now(),{cache:'no-store'});rows[index].image=path;render(type);mark();uploadingTypes.delete(type);if(await save(type))status('대표 이미지 업로드 및 게시물 저장 검증 완료. 홈페이지 반영까지 잠시 기다려주세요.')}catch(e){status('이미지 업로드 실패: '+e.message,false)}finally{uploadingTypes.delete(type)}};input.click()}));root.querySelectorAll('[data-existing-image]').forEach(btn=>btn.addEventListener('click',async()=>{const index=Number(btn.dataset.existingImage);try{if(typeof loadImages==='function')await loadImages();openMediaPicker('weekly:'+type+':'+index)}catch(e){status('기존 이미지 불러오기 실패: '+e.message,false)}}));root.querySelectorAll('[data-clear-image]').forEach(btn=>btn.addEventListener('click',()=>{rows[Number(btn.dataset.clearImage)].image='';render(type);mark()}))} root.querySelectorAll('[data-copy]').forEach(btn=>btn.addEventListener('click',async()=>{const item=rows[Number(btn.dataset.copy)];const page=type==='sharingEditor'?'sarangbang-sharing.html':'sunday-school-news.html';const campaign=type==='sharingEditor'?'sarangbang_sharing':'sunday_school_news';const url='https://mohyeonsomang.org/'+page+'?date='+encodeURIComponent(item.date||'')+'&post='+encodeURIComponent(item.title||'')+'&utm_source=kakao&utm_medium=social&utm_campaign='+campaign;try{await navigator.clipboard.writeText(url);status('해당 게시물 링크를 복사했습니다. 카카오톡에 붙여넣으세요.')}catch(e){prompt('게시물 링크를 복사하세요.',url)}}));root.querySelectorAll('[data-delete]').forEach(btn=>btn.addEventListener('click',async()=>{if(!confirm('게시물을 삭제할까요? 다른 수정이 없으면 즉시 반영됩니다.'))return;const index=Number(btn.dataset.delete);const pending=JSON.stringify(rows)!==baselines[type];const removed=rows.splice(index,1)[0];render(type);mark();if(pending){status('다른 수정이 있어 삭제를 편집기에만 반영했습니다. 직접 저장해 주세요.');return}const saved=await save(type);if(!saved){rows.splice(index,0,removed);render(type);mark();status('삭제 저장에 실패해 게시물을 복구했습니다. 다시 시도해 주세요.',false)}}))}
async function save(type){
 if(!loaded[type])return false;
 if(savingTypes.has(type)||uploadingTypes.has(type)){status('이미지 업로드 또는 저장 중입니다. 완료 후 다시 저장해주세요.',false);return false}
 savingTypes.add(type);
 try{
  status(configs[type].title+' 저장 중...');
  const path=configs[type].path;
  const local=JSON.stringify(records[type]);
  const current=await getJson(path);
  const currentRows=type==='schoolEditor'?(Array.isArray(current.weekly)?current.weekly:[]):current;
  if(!Array.isArray(currentRows))throw Error('서버 게시물 형식이 올바르지 않습니다.');
  const remote=JSON.stringify(currentRows);
  if(local===baselines[type]){
    if(remote!==local){records[type]=currentRows;baselines[type]=remote;render(type)}
    status(configs[type].title+' 변경사항 없음. 서버 데이터 유지.');
    return true;
  }
  if(remote!==baselines[type]&&remote!==local)throw Error('다른 곳에서 게시물이 변경되었습니다. 작성 내용을 복사해 둔 뒤 관리자 화면을 다시 불러와 주세요.');
  const expectedSha=cache[path];
  const rows=JSON.parse(local);
  const payload=type==='schoolEditor'?{...current,weekly:rows}:rows;
  const changedImages=new Set();
  const before=JSON.parse(baselines[type]||'[]');
  for(const item of rows){
    const previous=before.find(x=>x.date===item.date&&x.title===item.title);
    if(item.image&&item.image!==previous?.image&&item.image.startsWith('/assets/'))changedImages.add(item.image);
  }
  for(const image of changedImages)await gh('/contents/'+image.replace(/^\//,'')+'?ref='+encodeURIComponent(BRANCH)+'&_='+Date.now(),{cache:'no-store'});
  if(remote!==local){
    const saved=await gh('/contents/'+path,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:'CMS: update '+configs[type].title+' posts',content:utf8ToB64(JSON.stringify(payload,null,2)),branch:BRANCH,sha:expectedSha})});
    cache[path]=saved.content.sha;
  }
  const verified=await getJson(path);
  const actual=type==='schoolEditor'?verified.weekly:verified;
  if(JSON.stringify(actual)!==local)throw Error('게시물 서버 저장값 불일치');
  if(type==='schoolEditor'&&window.sunday)window.sunday.weekly=JSON.parse(local);
  baselines[type]=local;
  if(Object.keys(configs).some(key=>loaded[key]&&JSON.stringify(records[key])!==baselines[key]))dirty();else clean();
  status(configs[type].title+' 게시물 저장 및 대표 이미지 경로 확인 완료.');
  return true;
 }catch(e){dirty();status('저장 실패: '+e.message,false);return false}
 finally{savingTypes.delete(type)}
}
document.querySelectorAll('[data-weekly-add]').forEach(btn=>btn.addEventListener('click',async()=>{const type=btn.dataset.weeklyAdd;if(!loaded[type])await load(type);if(!loaded[type])return;const today=new Date();const date=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('.');records[type].unshift({date,title:'새 게시물',questions:type==='sharingEditor'?['','','']:undefined});render(type);mark()}));

/* Archive migration: use actual Kakao text and uploaded source images.
   Never synthesize historic text or silently replace existing posts. */
(function installKakaoImporter(){
  const style=document.createElement('style');style.id='kakao-archive-import-style';
  style.textContent='.kakao-paste-import{margin:16px 0 22px;padding:14px 16px;border:1px solid #dce8df;border-radius:16px;background:#f4f8f5}.kakao-paste-import summary{cursor:pointer;color:#285a43;font-weight:800;font-size:15px}.kakao-import-grid{display:grid;grid-template-columns:minmax(0,180px) minmax(0,1fr);gap:12px;margin-top:16px}.kakao-import-grid label{display:flex;flex-direction:column;gap:6px;font-size:12px;font-weight:700;color:#3d5c4b}.kakao-import-grid .full{grid-column:1/-1}.kakao-import-grid input,.kakao-import-grid textarea{display:block;width:100%;min-width:0;box-sizing:border-box;border:1px solid #d9e5dd;background:white;border-radius:10px;padding:10px;font-size:14px;color:#18372a}.kakao-import-grid textarea{min-height:180px;resize:vertical;white-space:pre-wrap}.kakao-import-grid button{justify-self:start}.kakao-import-hint{font-size:12px;color:#65796d;line-height:1.65}@media(max-width:640px){.kakao-import-grid{grid-template-columns:1fr}.kakao-import-grid .full{grid-column:1}.kakao-import-grid input,.kakao-import-grid textarea{font-size:16px}}';
  document.head.appendChild(style);
  Object.keys(configs).forEach(type=>{
    const target=list(type);if(!target)return;
    const panel=document.createElement('details');panel.className='kakao-paste-import';
    panel.innerHTML='<summary>📥 카카오톡 이전 게시물 가져오기</summary><div class="kakao-import-grid"><label>게시 날짜<input data-kakao-date type="date" required></label><label>게시물 제목<input data-kakao-title type="text" placeholder="카카오톡에 게시한 제목 그대로" required></label><label class="full">카카오톡 게시물 원문<textarea data-kakao-text placeholder="카카오톡 채널 게시물의 글 전체를 그대로 붙여넣으세요. 문단과 이모티콘도 유지됩니다." required></textarea></label><label class="full">게시물 이미지 (여러 장 선택 가능)<input data-kakao-images type="file" accept="image/*" multiple></label><p class="kakao-import-hint full">기존 게시물은 그대로 유지합니다. 등록 시 사진은 홈페이지에 별도로 업로드되며, 원문은 수정하지 않고 보관합니다.</p><button data-kakao-submit type="button">원문과 사진을 홈페이지에 추가</button></div>';
    target.parentNode.insertBefore(panel,target);
    panel.querySelector('[data-kakao-submit]').addEventListener('click',async()=>{
      const dateInput=panel.querySelector('[data-kakao-date]'),titleInput=panel.querySelector('[data-kakao-title]'),textInput=panel.querySelector('[data-kakao-text]'),filesInput=panel.querySelector('[data-kakao-images]'),button=panel.querySelector('[data-kakao-submit]');
      const dateValue=dateInput.value,title=titleInput.value.trim(),originalText=textInput.value.replace(/\r\n/g,'\n');
      if(!dateValue||!title||!originalText.trim()){status('날짜, 제목, 카카오톡 원문을 모두 입력해 주세요.',false);return}
      if(!loaded[type])await load(type);
      if(!loaded[type])return;
      const date=type==='sharingEditor'?dateValue.replace(/-/g,'.'):dateValue;
      const identical=(records[type]||[]).some(x=>String(x.date||'').replace(/\D/g,'')===date.replace(/\D/g,'')&&String(x.title||'').trim()===title);
      if(identical){status('같은 날짜와 제목의 게시물이 이미 있습니다. 중복 추가하지 않았습니다.',false);return}
      if(JSON.stringify(records[type])!==baselines[type])return status('작성 중인 게시물을 먼저 저장한 후 가져와 주세요.',false);
      button.disabled=true;
      try{
        const photos=[];const files=Array.from(filesInput.files||[]);
        for(let i=0;i<files.length;i++){
          const file=files[i];if(!file.type.startsWith('image/'))throw Error('이미지 파일만 업로드할 수 있습니다.');
          status(configs[type].title+' 사진 업로드 ('+(i+1)+'/'+files.length+')...');
          photos.push(await uploadBlob(await canvasJpeg(file),file.name));
        }
        const record={date,title,originalText,image:photos[0]||'',images:photos.slice(1)};
        records[type].unshift(record);render(type);mark();
        const saved=await save(type);
        if(saved){dateInput.value='';titleInput.value='';textInput.value='';filesInput.value='';panel.open=false;status('카카오톡 게시물과 이미지 '+files.length+'장을 홈페이지에 저장했습니다.')}
      }catch(e){status('카카오톡 자료 가져오기 실패: '+e.message,false)}
      finally{button.disabled=false}
    });
  });
})();
const originalSelectMedia=selectMedia;selectMedia=async function(path){if(typeof pickerTarget==='string'&&pickerTarget.startsWith('weekly:')){const parts=pickerTarget.split(':');const type=parts[1],index=Number(parts[2]);if(records[type]&&records[type][index]){records[type][index].image=path;render(type);mark();if(await save(type))status('기존 이미지 선택 및 게시물 저장 완료. 홈페이지 반영까지 잠시 기다려주세요.')}closeMediaPicker();return}return originalSelectMedia(path)};
const originalGo=goPage;goPage=function(name){originalGo(name);if(configs[name]&&!loaded[name])load(name)};
const originalSave=saveCurrent;saveCurrent=function(){if(configs[currentPage])return save(currentPage);return originalSave()};
const originalAll=saveAll;let weeklyAllSaving=false;saveAll=async function(){
 if(weeklyAllSaving||savingTypes.size||uploadingTypes.size){status('이미지 업로드 또는 저장 중입니다. 완료 후 다시 저장해주세요.',false);return false}
 weeklyAllSaving=true;
 try{
  for(const type of Object.keys(configs)){if(loaded[type]&&!(await save(type)))return false}
  const result=await originalAll();
  if(result===false){dirty();return false}
  if(Object.keys(configs).some(type=>loaded[type]&&JSON.stringify(records[type])!==baselines[type])){dirty();status('저장 중 추가 수정된 게시물이 있습니다. 다시 저장해주세요.',false);return false}
  return true;
 }finally{weeklyAllSaving=false}
};

// Device-local post history. Never serialize the admin form or credentials.
for(const [type,id] of Object.entries({news:'newsList',sermons:'sermonList',sharingEditor:'sharingEditorList',schoolEditor:'schoolEditorList'})){
 const root=document.getElementById(id);
 if(!root)continue;
 const key='somang:posts:v1:'+type;
 const rows=()=>type==='news'?news:type==='sermons'?sermons:records[type];
 const redraw=()=>type==='news'?renderNews():type==='sermons'?renderSermons():render(type);
 const bar=document.createElement('div');
 bar.className='post-vault';
 bar.innerHTML='<strong>임시저장 · 수정 이력</strong> <span role="status"></span><details><summary>이력 보기 및 복구</summary><p>이 브라우저에 게시판별 최근 30건을 보관합니다. 브라우저 데이터 삭제 시 사라집니다. 복구 후 저장해야 홈페이지에 반영됩니다.</p><select aria-label="수정 이력"></select><pre></pre><select aria-label="복구 위치"></select><button type="button">선택한 버전 복구</button> <button type="button" class="ghost">이 기기 이력 비우기</button></details>';
 root.before(bar);
 const [versions,target]=bar.querySelectorAll('select'),[restore,clear]=bar.querySelectorAll('button'),info=bar.querySelector('span'),panel=bar.querySelector('details');
 let history=[],prior=new Map(),lastEdit=null,lastTime=0;
 const stamp=d=>new Date(d).toLocaleString('ko-KR',{hour12:false});
 function fail(){info.textContent='기기 저장 실패 · 내용을 따로 보관하세요'}
 try{
   history=JSON.parse(localStorage.getItem(key)||'[]');
   if(!Array.isArray(history)||history.some(h=>!h?.post||typeof h.post!=='object'))throw Error();
   info.textContent=history.length?'최근 기록 '+stamp(history[0].at):'이 기기에서 자동 저장';
 }catch{history=[];fail()}
 function persist(){
   try{localStorage.setItem(key,JSON.stringify(history));info.textContent=history.length?'기기 저장 '+stamp(history[0].at):'이력 없음'}
   catch{fail()}
 }
 const label=x=>[x.date,x.title||'제목 없음'].join(' · ');
 function preview(){
   const h=history[versions.selectedIndex];
   bar.querySelector('pre').textContent=h?Object.values(h.post).filter(v=>typeof v==='string'||Array.isArray(v)).join('\n'):'아직 저장된 이력이 없습니다.';
   restore.disabled=!h;
 }
 function refresh(){
   versions.replaceChildren(...history.map((h,i)=>new Option(stamp(h.at)+' · '+h.kind+' · '+label(h.post),i)));
   target.replaceChildren(new Option('새 게시물로 복구',''),...(rows()||[]).map((x,i)=>new Option('교체 · '+label(x),i)));
   preview();
 }
 versions.onchange=preview;
 panel.ontoggle=()=>{if(panel.open){lastEdit=null;refresh()}};
 clear.onclick=()=>{if(confirm('이 게시판의 기기 이력만 모두 지울까요?')){history=[];lastEdit=null;persist();refresh()}};
 function remember(obj,raw,kind){
   const now=Date.now();
   if(kind==='수정'&&obj===lastEdit&&now-lastTime<15000&&history[0]?.kind==='수정')history.shift();
   else lastTime=now;
   lastEdit=kind==='수정'?obj:null;
   history.unshift({post:JSON.parse(raw),at:now,kind});
   history.length=Math.min(history.length,30);
 }
 function track(){
   const data=rows();if(!Array.isArray(data))return;
   const next=new Map(data.map(x=>[x,JSON.stringify(x)]));
   let modified=false;
   if(prior.size&&next.size&&![...next.keys()].some(x=>prior.has(x))){prior=next;return}
   for(const [obj,raw] of prior){
     if(!next.has(obj)){remember(obj,raw,'삭제 전');modified=true}
     else if(next.get(obj)!==raw){
       if(lastEdit!==obj||Date.now()-lastTime>=15000)remember(obj,raw,'수정 전');
       remember(obj,next.get(obj),'수정');modified=true;
     }
   }
   for(const [obj,raw] of next)if(!prior.has(obj)&&next.size===prior.size+1){remember(obj,raw,'추가');modified=true}
   prior=next;
   if(modified){persist();if(panel.open)refresh()}
 }
 function index(article){
   const field=article.querySelector('input[data-index],input[oninput]');
   return Number(field?.dataset.index??field?.getAttribute('oninput')?.match(/(?:news|sermons)\[(\d+)\]/)?.[1]);
 }
 function apply(copy,replace){
   if(!Array.isArray(rows())||root.getAttribute('aria-busy')==='true'||savingTypes.has(type)||uploadingTypes.has(type)|| (configs[type]&&!loaded[type]))return status('게시물을 불러오거나 저장하는 중입니다.',false);
   const x=JSON.parse(JSON.stringify(copy));
   if(type==='news'&&newsFilter!=='all'){
     const category=String(x.category||x.type).toLowerCase()==='story'?'story':'notice';
     if(category!==newsFilter)openNewsCategory(category);
   }
   if(replace===''){
     delete x.id;delete x.slug;
     if(rows().some(item=>item.date===x.date&&item.title===x.title))x.title+=' (복구본)';
     rows().unshift(x);
   }else{
     const old=rows()[Number(replace)];
     if(!old)return;
     const identity={id:old.id,slug:old.slug};
     for(const k of Object.keys(old))delete old[k];
     Object.assign(old,x);
     for(const k of ['id','slug'])if(identity[k]!=null)old[k]=identity[k];else delete old[k];
   }
   track();redraw();dirty();panel.open=false;
   const item=[...root.querySelectorAll('article')].find(a=>index(a)===Number(replace||0));
   item?.scrollIntoView({block:'center'});item?.querySelectorAll('input')[1]?.focus({preventScroll:true});
   if(type==='schoolEditor'||type==='sharingEditor')updateCount();
   status('편집기에 반영했습니다. 날짜와 제목을 확인한 후 저장해 주세요.');
 }
 function updateCount(){const count=root.closest('section')?.querySelector('[data-weekly-count]');if(count)count.textContent=rows().length+'건'}
 restore.onclick=()=>{
   const h=history[versions.selectedIndex];
   if(h&&confirm(target.value===''?'선택한 버전을 새 글로 추가할까요?':target.selectedOptions[0].text+'\n이 게시물의 편집 내용을 교체할까요?')){lastEdit=null;apply(h.post,target.value)}
 };
 function install(){
   if(!Array.isArray(rows())||root.getAttribute('aria-busy')==='true')return;
   prior=new Map(rows().map(x=>[x,JSON.stringify(x)]));
   for(const a of root.querySelectorAll('article.cms-item')){
     const actions=a.querySelector('.cms-item-actions');if(!actions||actions.querySelector('.clone-post'))continue;
     const btn=document.createElement('button');btn.type='button';btn.className='ghost clone-post';btn.textContent='게시물 복제';
     btn.onclick=()=>{
       const orig=rows()[index(a)];if(!orig)return;
       const date=new Date(Date.now()+32400000).toISOString().slice(0,10);
       const x={...orig,date:type==='sharingEditor'?date.replace(/-/g,'.'):date,title:'[복사] '+(orig.title||'새 게시물')};
       apply(x,'');
     };actions.prepend(btn);
   }
   if(panel.open)refresh();
 }
 new MutationObserver(install).observe(root,{childList:true});
 install();
 addEventListener('storage',event=>{
   if(event.key!==key&&event.key!==null)return;
   try{const fresh=JSON.parse(event.newValue||'[]');if(!Array.isArray(fresh))throw Error();
     history=fresh;lastEdit=null;info.textContent=history.length?'다른 탭에서 이력 변경':'이력 없음';
     if(panel.open)refresh()
   }catch{fail()}
 });
 const oldDirty=window.dirty;
 window.dirty=function(){oldDirty();if(currentPage===type)track()};
 root.addEventListener('input',track);
 root.addEventListener('change',track);
 window.addEventListener('pagehide',()=>{if(currentPage===type)track()});
}

})();
