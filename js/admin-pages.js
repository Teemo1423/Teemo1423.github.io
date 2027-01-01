// Page source and banner editor. Use an isolated revision per file.
(()=>{
 const el=id=>document.getElementById(id), pick=el('rawFileSelect'), source=el('rawEditor'), frame=el('previewFrame'), img=el('bannerPath');
 const pages={index:'홈',staff:'담임목사',about:'교회 소개',serving:'섬기시는 분',facilities:'시설 안내',worship:'예배안내',newcomers:'처음 오셨나요',transport:'차량 운행',visit:'오시는 길',sermons:'설교','weekly-meditation':'말씀묵상',news:'교회소식',gallery:'사진첩',sarangbang:'사랑방','sarangbang-sharing':'사랑방 나눔',kwonsa:'권사회','men-mission':'남전도회','women-mission':'여전도회',choir:'성가대','sunday-school':'주일학교','sunday-school-news':'주일학교 소식','young-adults':'청년부','mission-support':'선교 후원',menu:'전체 메뉴','app-download':'앱 설치',privacy:'개인정보 처리방침','site-search':'종합검색','christmas-invitation-2026':'성탄절 초대장'};
 pick.replaceChildren(...Object.entries(pages).map(([key,name])=>new Option(name,key+'.html')));
 const rule=/<style id="cms-photo" data-img="([^"]+)">[\s\S]*?<\/style>/;
 let rev='',base='',path='',seq=0,busy=false,timer;
 const changed=()=>rev&&source.value!==base;
 const lock=on=>{el('fileFields').disabled=on};
 function preview(){
   clearTimeout(timer);
   if(!path.endsWith('.html')){frame.hidden=true;frame.removeAttribute('srcdoc');return}
   frame.hidden=false;
   frame.srcdoc=source.value.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<head\b[^>]*>/i,m=>m+'<base href="'+location.origin+'/">').replace(/class="(ministry-hero|page-hero|detail-hero)"/,'class="$1 unified-page-title"');
 }
 function sync(){
   img.value=source.value.match(rule)?.[1]||'';
   el('bannerTools').hidden=!path.endsWith('.html')||!source.value.includes('data-msc=')||!/<\/head>/i.test(source.value);
   el('sourcePanel').open=el('bannerTools').hidden;
 }
 source.oninput=()=>{dirty();clearTimeout(timer);timer=setTimeout(preview,400)};
 window.refreshRawPreview=preview;
 window.loadRawFile=async()=>{
   const next=pick.value;
   if(!token||currentPage!=='universal')return;
   if(busy||next===path&&rev){pick.value=path;return}
   if(changed()&&!confirm('저장하지 않은 수정을 버리고 다른 파일을 열까요?')){pick.value=path;return}
   const n=++seq;
   lock(true);rev='';path=next;source.value='';frame.removeAttribute('srcdoc');clearTimeout(timer);
   try{
     const data=await gh('/contents/'+next+'?ref='+BRANCH+'&_='+Date.now(),{cache:'no-store'});
     if(n!==seq)return;
     if(!data.content||!data.sha)throw Error('파일을 확인할 수 없습니다.');
     base=source.value=b64ToUtf8(data.content);rev=data.sha;
     sync();preview();lock(false);status(next+' 준비 완료');
   }catch(e){if(n===seq)status('불러오기 실패 · '+e.message,false)}
 };
 el('reloadFile').onclick=()=>{if(!busy&&(!changed()||confirm('수정한 내용을 버릴까요?'))){rev='';loadRawFile()}};
 function apply(value){
   if(!rev||busy)return;
   if(value&&!/^\/assets\/[\w./%가-힣 -]+\.(webp|png|jpe?g|avif|gif)$/i.test(value))return status('사이트 이미지 경로를 확인해 주세요.',false);
   const style=value?'<style id="cms-photo" data-img="'+value+'">body[data-msc] main{--title-photo:url("'+value+'")!important;--wide-photo:var(--title-photo)!important}</style>':'';
   source.value=source.value.replace(rule,'').replace(/<\/head>/i,style+'</head>');
   sync();preview();dirty();status('미리보기에 반영했습니다. 페이지를 저장해 주세요.');
 }
 el('applyBanner').onclick=()=>apply(img.value.trim());
 el('resetBanner').onclick=()=>apply('');
 el('bannerUpload').onchange=async e=>{
   const file=e.target.files[0],n=seq;e.target.value='';if(!file)return;
   lock(true);busy=true;
   try{const url=await uploadBlob(await canvasJpeg(file),file.name);busy=false;if(seq===n)apply(url)}
   catch(err){status(err.message,false)}finally{busy=false;lock(false)}
 };
 el('bannerLibrary').onclick=()=>openMediaPicker('pageBanner');
 const choose=window.selectMedia;
 window.selectMedia=function(url){if(pickerTarget!=='pageBanner')return choose(url);closeMediaPicker();apply(url)};
 window.saveRawFile=async()=>{
   if(busy||!rev||pick.value!==path||currentPage!=='universal')return status('파일 로딩을 확인해 주세요.',false);
   const text=source.value;
   if(!el('bannerTools').hidden&&img.value.trim()!==(text.match(rule)?.[1]||''))return status('먼저 배너 적용을 눌러 주세요.',false);
   if(!changed())return status('변경 사항이 없습니다.');
   try{
     if(!text.trim())throw Error('빈 파일은 저장할 수 없습니다.');
     if(path.endsWith('.json'))JSON.parse(text);
     busy=true;lock(true);pick.disabled=true;
     const response=await gh('/contents/'+path,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:'CMS: update '+path,branch:BRANCH,sha:rev,content:utf8ToB64(text)})});
     rev=response.content.sha;base=text;clean();status(path+' 저장 완료.'+(path.endsWith('.json')?' 다른 메뉴에서 작업하기 전에 새로 연결해 주세요.':''));
   }catch(e){status('저장 실패 · 다른 변경이 있는지 확인해 주세요. '+e.message,false)}
   finally{busy=false;lock(false);pick.disabled=false}
 };
 addEventListener('beforeunload',e=>{if(changed()){e.preventDefault();e.returnValue=''}});
 window.copyNewsLink=async i=>{
   const x=news[i];if(!x?.title)return;
   const url='https://mohyeonsomang.org/news.html?category='+(String(x.category||x.type).toLowerCase()==='story'?'story':'notice')+'&post='+encodeURIComponent(x.title);
   try{await navigator.clipboard.writeText(url);status('게시물 링크 복사 완료 · 제목을 변경했다면 저장 후 공유해 주세요.')}catch{prompt('게시물 링크',url)}
 };
 el('searchCheck').onsubmit=e=>{e.preventDefault();window.open('/site-search.html?q='+encodeURIComponent(el('searchWord').value.trim()),'_blank','noopener')};
})();
