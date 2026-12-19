(async()=>{
  const path=location.pathname||'/';
  const isHome=path==='/'||path.endsWith('/index.html');
  if(!isHome)return;
  const force=new URLSearchParams(location.search).has('popup');
  // Show a single anniversary notice in place of the regular channel prompt.
  const until=Date.parse('2026-12-21T00:00:00+09:00');
  if(!force && Date.now()>=Date.parse('2026-12-19T00:00:00+09:00') && Date.now()<until && window.HTMLDialogElement){
    const key='msc-anniversary-25',day=()=>new Date(Date.now()+9*3600000).toISOString().slice(0,10);
    try{if(localStorage.getItem(key)===day()||sessionStorage.getItem(key)===day())return}catch{}
    const modal=document.createElement('dialog');
    modal.id='msc-25';
    modal.setAttribute('aria-label','모현소망교회 창립 25주년 기념주일');
    modal.innerHTML=`<style>
      #msc-25{margin:auto;border:0;padding:0;width:min(490px,92vw,calc(94vh - 104px));width:min(490px,92vw,calc(94dvh - 104px));max-width:94vw;min-width:min(230px,92vw);max-height:94vh;max-height:94dvh;border-radius:19px;background:#fffaf4;color:#173f33;box-shadow:0 22px 70px #07191050;overscroll-behavior:contain}
      #msc-25::backdrop{background:rgba(6,24,20,.62)}
      #msc-25 a,#msc-25 img{display:block;width:100%;height:auto}
      #msc-25 strong{display:flex;align-items:center;gap:10px;background:linear-gradient(105deg,#103e32,#24604c);border-top:2px solid #dbb575;color:#fffaf0;padding:0 clamp(12px,4vw,22px);height:54px;font-size:clamp(14px,4vw,17px);letter-spacing:-.03em}
      #msc-25 svg{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
      #msc-25 strong svg:first-child{color:#f7d794;width:21px;height:21px}
      #msc-25 strong svg:last-child{margin-left:auto;width:30px;height:30px;box-sizing:border-box;padding:5px;border-radius:50%;background:#f6d797;color:#143f32;transition:transform .2s}
      #msc-25 a:hover strong svg:last-child{transform:translateX(2px)}
      #msc-25 div{display:flex;justify-content:space-between;align-items:center;padding:0 8px;background:#fffbf4}
      #msc-25 button{display:flex;align-items:center;gap:6px;height:46px;padding:0 9px;font-size:13px;font-weight:600;color:#515e56;border-radius:12px;white-space:nowrap}
      #msc-25 button:last-child{font-weight:800;color:#163e31}
      #msc-25 button:hover{background:#1749380a}
      #msc-25 :focus-visible{outline:2px solid #b38842;outline-offset:-4px}
      #msc-25:not(.using-keys) button:focus{outline:none}
      @media(max-height:405px){#msc-25 strong{height:46px;gap:6px;font-size:14px;padding:0 12px}#msc-25 button{font-size:12px;padding:0 5px}}
    </style><a href="/news.html?category=notice&amp;post=모현소망교회%20창립%2025주년%20기념주일"><img src="/assets/uploads/20261220-anniversary-25.webp" width="1254" height="1254" alt="모현소망교회 창립 25주년 기념주일, 2026년 12월 20일 주일 오전 11시, 2층 본당"><strong><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4"/></svg>기념주일 안내 보기<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></strong></a><div><button type="button"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>오늘 하루 보지 않기</button><button type="button" autofocus>닫기<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M6 18 18 6"/></svg></button></div>`;
    const [today,close]=modal.querySelectorAll('button');
    const dismiss=()=>{try{sessionStorage.setItem(key,day())}catch{} modal.close()};
    today.onclick=()=>{try{localStorage.setItem(key,day())}catch{} dismiss()};
    close.onclick=dismiss;
    modal.oncancel=e=>{e.preventDefault();dismiss()};
    modal.onclick=e=>{if(e.target===modal)dismiss()};
    modal.querySelector('a').onclick=dismiss;
    modal.querySelector('img').onerror=e=>e.target.replaceWith('창립 25주년 기념주일 · 12월 20일 오전 11시');
    document.body.append(modal);
    modal.onkeydown=()=>modal.classList.add("using-keys");
    modal.showModal();
    const expire=()=>{if(Date.now()>=until)modal.close()};
    const timer=setTimeout(expire,Math.max(0,until-Date.now()));
    window.addEventListener('pageshow',expire);
    document.addEventListener('visibilitychange',expire);
    await new Promise(resolve=>{modal.onclose=()=>{clearTimeout(timer);window.removeEventListener('pageshow',expire);document.removeEventListener('visibilitychange',expire);modal.remove();resolve()}});
    if(Date.now()<until)return;
  }
  if(!force&&sessionStorage.getItem('churchChannelPopupClosed')==='1')return;
  const fallback={enabled:true,title:'모현소망교회',highlight:'소식 알아보기 !',channelTitle:'< 카카오톡 채널 & 유튜브 >',description:'교회 소식과 말씀 영상을 더 편하게 만나보세요.',slogan:'성령과 진리로 예배드리는 교회',verse:'요한복음 4:24',kakaoTitle:'카카오톡 채널',kakaoDescription:'교회 공지와 행사, 새로운 소식을 가장 빠르게 받아보세요.',kakaoUrl:'https://pf.kakao.com/_BYtgG',kakaoQr:'',youtubeTitle:'YouTube 채널',youtubeDescription:'주일예배 말씀과 교회 영상을 편리하게 확인하세요.',youtubeUrl:'https://youtube.com/channel/UCiGQ15zMavL6wrRaKZzydiQ?si=7lehv1JcI6BnWYHI',youtubeQr:'',signature:'함께 걸어가는 믿음의 길, 모현소망교회',closeLabel:'이번 접속에서 닫기'};
  let cfg=fallback;try{cfg={...fallback,...await fetch('/content/popup.json?v='+Date.now()).then(r=>r.json())}}catch(e){}
  if(!force&&cfg.enabled===false)return;
  const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const qr=(src,label)=>src?`<img src="${esc(src)}?v=${Date.now()}" alt="${esc(label)} QR">`:`<span>${esc(label)}<br>QR 이미지 영역</span>`;
  const style=document.createElement('style');
  style.textContent=`.channel-popup-backdrop{position:fixed;inset:0;z-index:5000;background:rgba(10,24,19,.68);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:grid;place-items:center;padding:20px}.channel-popup{width:min(920px,100%);max-height:calc(100vh - 36px);overflow:auto;background:linear-gradient(155deg,#183229,#10251e);border:1px solid rgba(255,255,255,.12);border-radius:26px;box-shadow:0 32px 100px rgba(0,0,0,.42);position:relative;padding:28px 34px 22px;color:#fff}.channel-popup-close{position:absolute;right:18px;top:18px;width:44px;height:44px;border:1px solid rgba(255,255,255,.75);border-radius:50%;background:#fff;color:#263c33;font-size:28px;line-height:1;cursor:pointer}.channel-popup-top{display:flex;justify-content:flex-end;align-items:flex-start;min-height:58px;padding-right:62px}.channel-popup-slogan{text-align:right;color:#e2eae6;font-size:13px;line-height:1.5}.channel-popup-head{text-align:center;margin:8px auto 22px}.channel-popup h2{font-size:38px;line-height:1.2;letter-spacing:-.05em;margin:0;color:#fff!important;font-weight:900}.channel-popup h2 b{color:#58d28e}.channel-popup-sub{margin:10px 0 0;color:#eef5f1;font-size:17px;line-height:1.6}.channel-popup-sub strong{display:block;color:#fff;font-size:20px;margin-bottom:5px}.channel-popup-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}.channel-box{border-radius:22px;padding:20px;display:grid;grid-template-columns:132px 1fr;gap:18px;align-items:center;color:#17231e}.channel-box.kakao{background:linear-gradient(135deg,#fff9dd,#fff4bd);border:1px solid #f2e3a1}.channel-box.youtube{background:linear-gradient(135deg,#fff4f2,#ffe9e6);border:1px solid #f3d3ce}.channel-copy h3{font-size:23px;margin:0 0 7px;color:#151b18}.channel-copy p{font-size:14px;line-height:1.6;color:#5e6963;margin:0 0 14px}.qr-slot{width:132px;aspect-ratio:1;border:2px dashed #c9d1cd;border-radius:16px;background:#fff;display:grid;place-items:center;color:#7d8a83;font-size:12px;font-weight:800;overflow:hidden;text-align:center}.qr-slot img{width:100%;height:100%;object-fit:contain}.kakao .qr-slot{border-color:#e2c537}.youtube .qr-slot{border-color:#e86259}.channel-go{display:flex;align-items:center;justify-content:center;min-height:46px;border-radius:13px;font-weight:900;text-decoration:none}.kakao .channel-go{background:#f8d51e;color:#171812!important}.youtube .channel-go{background:#ff3131;color:#fff!important}.channel-popup-signature{text-align:center;padding:22px 10px 6px;color:#d8eee3;font-size:16px}.channel-popup-signature small{display:block;margin-top:5px;color:#aebdb6;letter-spacing:.18em;font-size:10px}.channel-popup-foot{display:flex;align-items:center;justify-content:flex-end;gap:14px;margin-top:10px;padding-top:14px;border-top:1px solid rgba(255,255,255,.13);font-size:13px;color:#c6d2cc}.channel-popup-foot button{border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.09);color:#fff;font-weight:800;cursor:pointer;padding:9px 13px;border-radius:10px}@media(max-width:720px){.channel-popup-backdrop{padding:10px}.channel-popup{padding:20px 16px 16px;border-radius:20px}.channel-popup-top{padding-right:48px;min-height:44px}.channel-popup-slogan{display:none}.channel-popup-head{margin:4px 0 18px}.channel-popup h2{font-size:28px}.channel-popup-sub{font-size:14px}.channel-popup-sub strong{font-size:16px}.channel-popup-grid{grid-template-columns:1fr}.channel-box{grid-template-columns:96px 1fr;padding:14px;gap:13px}.qr-slot{width:96px}.channel-copy h3{font-size:19px}.channel-copy p{font-size:12px;margin-bottom:10px}.channel-go{min-height:40px;font-size:13px}.channel-popup-signature{font-size:13px;padding-top:15px}.channel-popup-foot{font-size:12px}.channel-popup-close{width:40px;height:40px;font-size:24px}}`;
  document.head.appendChild(style);
  const wrap=document.createElement('div');wrap.className='channel-popup-backdrop';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true');
  wrap.innerHTML=`<section class="channel-popup"><button class="channel-popup-close" type="button" aria-label="팝업 닫기">×</button><div class="channel-popup-top"><div class="channel-popup-slogan">${esc(cfg.slogan)}<br>${esc(cfg.verse)}</div></div><div class="channel-popup-head"><h2>${esc(cfg.title)} <b>${esc(cfg.highlight)}</b></h2><p class="channel-popup-sub"><strong>${esc(cfg.channelTitle)}</strong>${esc(cfg.description)}</p></div><div class="channel-popup-grid"><article class="channel-box kakao"><div class="qr-slot">${qr(cfg.kakaoQr,'카카오톡')}</div><div class="channel-copy"><h3>${esc(cfg.kakaoTitle)}</h3><p>${esc(cfg.kakaoDescription)}</p><a class="channel-go" href="${esc(cfg.kakaoUrl)}" target="_blank" rel="noopener">${esc(cfg.kakaoTitle)} 바로가기 ›</a></div></article><article class="channel-box youtube"><div class="qr-slot">${qr(cfg.youtubeQr,'YouTube')}</div><div class="channel-copy"><h3>${esc(cfg.youtubeTitle)}</h3><p>${esc(cfg.youtubeDescription)}</p><a class="channel-go" href="${esc(cfg.youtubeUrl)}" target="_blank" rel="noopener">${esc(cfg.youtubeTitle)} 바로가기 ›</a></div></article></div><div class="channel-popup-signature">${esc(cfg.signature)}<small>MOHYEON SOMANG CHURCH</small></div><div class="channel-popup-foot"><button type="button" data-close-today>${esc(cfg.closeLabel)}</button></div></section>`;
  document.body.appendChild(wrap);let autoCloseTimer;const close=()=>{if(autoCloseTimer)clearTimeout(autoCloseTimer);wrap.remove()};autoCloseTimer=setTimeout(close,10000);wrap.querySelector('.channel-popup-close').onclick=close;wrap.querySelector('[data-close-today]').onclick=()=>{sessionStorage.setItem('churchChannelPopupClosed','1');close()};wrap.addEventListener('click',e=>{if(e.target===wrap)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.contains(wrap))close()});
})();