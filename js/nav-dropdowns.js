(()=>{
  const menu=[
    {label:'교회소개',href:'/about.html',items:[['담임목사 · 소개 인사','/staff.html'],['교회 소개','/about.html'],['섬기시는 분','/serving.html'],['시설 안내','/facilities.html'],['새가족 안내','/newcomers.html']]},
    {label:'예배 · 방문안내',href:'/worship.html',items:[['예배안내','/worship.html'],['차량 운행 안내','/transport.html'],['오시는 길','/visit.html']]},
    {label:'은혜의 말씀',href:'/sermons.html',items:[['주일예배 설교','/sermons.html'],['이번 주 말씀묵상','/weekly-meditation.html']]},
    {label:'사랑방 모임 예배',href:'/sarangbang.html',items:[['사랑방 안내','/sarangbang.html'],['사랑방 나눔','/sarangbang-sharing.html']]},
    {label:'조직/부서',href:'/men-mission.html',items:[['권사회','/kwonsa.html'],['남전도회','/men-mission.html'],['여전도회','/women-mission.html'],['성가대','/choir.html']]},
    {label:'교회학교',href:'/sunday-school.html',items:[['주일학교','/sunday-school.html'],['　└ 주일학교 소식','/sunday-school-news.html'],['청년부','/young-adults.html']]},
    {label:'선교·후원',href:'/mission-support.html',items:[]},
    {label:'교회소식',href:'/news.html',items:[['전체 교회소식','/news.html'],['모현소망 이야기','/news.html?category=story'],['사진첩','/gallery.html']]},
    {label:'앱 설치',href:'/app-download.html',items:[]}
  ];
  const path=location.pathname||'/';
  const isHome=path==='/'||path.endsWith('/index.html');
  const isStandalone=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
  const active=href=>href==='/'?isHome:(path===href||path.endsWith('/'+href.replace(/^\//,'')));
  const iconPlay=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5 18 12 8 18.5Z" fill="currentColor" stroke="none"/></svg>`;
  const iconNews=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4.5" width="12.8" height="15" rx="2"/><path d="M8 8h6.5M8 11h6.5M8 14h4.5"/><path d="M17.8 8H20v9.2a2.3 2.3 0 0 1-2.3 2.3h-.8"/></svg>`;
  const iconAlbum=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="5" width="15" height="14" rx="2.2"/><circle cx="9" cy="9.3" r="1.3"/><path d="m6.5 16 3.5-3.7 2.5 2.5 2.2-2.2 2.8 3.4"/></svg>`;
  const iconPhoto=iconAlbum;
  const iconChurch=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8v4M10.3 4.6h3.4"/><path d="M6.6 20V11.6L12 7.7l5.4 3.9V20"/><path d="M4.4 20h15.2"/><path d="M9.4 20v-4.8c0-1.5 1.1-2.6 2.6-2.6s2.6 1.1 2.6 2.6V20"/><path d="M6.6 13.4H5V20M17.4 13.4H19V20"/></svg>`;
  const iconMap=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3.8 7.2 5-2.2 6.4 2.2 5-2.2v12l-5 2.2-6.4-2.2-5 2.2v-12Z"/><path d="M8.8 5v12M15.2 7.2v12"/><path d="M12 14.2s3-2.7 3-5.2a3 3 0 1 0-6 0c0 2.5 3 5.2 3 5.2Z"/><circle cx="12" cy="9" r="1"/></svg>`;
  function makeGroup(group){if(!group.items.length){const a=document.createElement('a');a.href=group.href;a.textContent=group.label;if(active(group.href))a.classList.add('active');return a;}const item=document.createElement('div');item.className='navitem';const a=document.createElement('a');a.href=group.href;a.textContent=group.label;if([group.href,...group.items.map(x=>x[1])].some(active))a.classList.add('active');const dd=document.createElement('div');dd.className='dropdown';group.items.forEach(([label,href])=>{const x=document.createElement('a');x.href=href;x.textContent=label;if(active(href))x.classList.add('active');dd.appendChild(x)});let closeTimer;const open=()=>{clearTimeout(closeTimer);document.querySelectorAll('.navitem.hover-open').forEach(x=>{if(x!==item)x.classList.remove('hover-open')});item.classList.add('hover-open')};const close=()=>{clearTimeout(closeTimer);closeTimer=setTimeout(()=>{if(!item.matches(':hover')&&!dd.matches(':hover'))item.classList.remove('hover-open')},220)};item.addEventListener('mouseenter',open);item.addEventListener('mouseleave',close);dd.addEventListener('mouseenter',open);dd.addEventListener('mouseleave',close);item.append(a,dd);return item;}
  function buildDesktop(nav){if(!nav)return;nav.innerHTML='';nav.classList.add('staggered-nav');const find=href=>menu.find(g=>g.href===href);const top=document.createElement('div');top.className='nav-row nav-row-top';const bottom=document.createElement('div');bottom.className='nav-row nav-row-bottom';const home=document.createElement('a');home.href='/';home.textContent='홈';if(isHome)home.classList.add('active');top.appendChild(home);['/worship.html','/sarangbang.html','/sunday-school.html','/news.html'].forEach(h=>{const g=find(h);if(g)top.appendChild(makeGroup(g));});['/about.html','/sermons.html','/men-mission.html','/mission-support.html','/app-download.html'].forEach(h=>{if(isStandalone&&h==='/app-download.html')return;const g=find(h);if(g)bottom.appendChild(makeGroup(g));});nav.append(top,bottom);}
  function normalizeBrand(){document.querySelectorAll('.site-header .brand').forEach(brand=>{const copy=brand.querySelector('.brand-copy');if(!copy)return;const small=copy.querySelector('small');const strong=copy.querySelector('strong');if(small)small.textContent='MOHYEON SOMANG CHURCH';if(strong)strong.textContent='모현소망교회';});}
  function injectStyles(){document.getElementById('churchNavHierarchy')?.remove();const s=document.createElement('style');s.id='churchNavHierarchy';s.textContent=`
    .navitem>a{font-weight:800}.mobile-app-link{display:none}
    @media(min-width:901px){
      .site-header{overflow:visible!important}
      .site-header .nav{width:100%!important;max-width:none!important;min-height:78px!important;height:auto!important;margin:0!important;padding:9px 30px!important;gap:34px!important;align-items:center!important;box-sizing:border-box!important;overflow:visible!important}
      .site-header .brand{display:flex!important;align-items:center!important;gap:12px!important;flex:0 0 315px!important;width:315px!important;min-width:315px!important;max-width:315px!important;margin:0!important;overflow:visible!important}
      .site-header .brand-logo{display:block!important;width:54px!important;height:54px!important;min-width:54px!important;max-width:54px!important;object-fit:contain!important;flex:0 0 54px!important}
      .site-header .brand-copy{display:block!important;flex:0 0 245px!important;width:245px!important;min-width:245px!important;max-width:245px!important;line-height:1!important;overflow:visible!important}
      .site-header .brand-copy small{display:block!important;width:245px!important;margin:0 0 5px!important;font-size:11px!important;letter-spacing:.14em!important;white-space:nowrap!important;word-break:keep-all!important;line-height:1!important}
      .site-header .brand-copy strong{display:block!important;width:245px!important;margin:0!important;font-size:22px!important;letter-spacing:-.045em!important;white-space:nowrap!important;word-break:keep-all!important;line-height:1.05!important}
      .site-header .navlinks.staggered-nav{display:flex!important;flex:1 1 auto!important;min-width:0!important;width:auto!important;max-width:none!important;margin:0!important;flex-direction:column!important;align-items:stretch!important;justify-content:center!important;gap:4px!important;font-size:16px!important;overflow:visible!important;padding:0 8px 0 0!important}
      .staggered-nav .nav-row{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;grid-template-rows:28px!important;align-items:center!important;justify-items:stretch!important;gap:0!important;width:100%!important;height:28px!important;min-height:28px!important;padding:0!important;white-space:nowrap!important;line-height:1!important;overflow:visible!important}
      .staggered-nav .nav-row>*{grid-row:1!important;align-self:center!important;position:relative!important;margin:0!important;width:100%!important;transform:none!important}
      .staggered-nav .nav-row-top{border-bottom:1px solid rgba(20,54,41,.12)!important}
      .staggered-nav .nav-row-bottom>*+*:before{content:'';position:absolute;left:0;top:8px;width:1px;height:12px;background:rgba(20,54,41,.18)}
      .staggered-nav .nav-row>a,.staggered-nav .nav-row>.navitem>a{display:flex!important;align-items:center!important;justify-content:center!important;min-height:28px!important;height:28px!important;padding:0 8px!important;font-weight:800!important;letter-spacing:-.02em!important;white-space:nowrap!important;word-break:keep-all!important;box-sizing:border-box!important}
      .staggered-nav .nav-row-top>a.active:after,.staggered-nav .nav-row-top>.navitem>a.active:after{content:'';position:absolute;left:20%;right:20%;bottom:-1px;height:2px;background:var(--green,#2f6b4f);border-radius:2px}
      .staggered-nav .navitem{position:relative!important;height:28px!important;display:flex!important;align-items:center!important;justify-content:center!important}
      .staggered-nav .navitem:after{content:'';display:none;position:absolute!important;left:0!important;right:0!important;top:28px!important;height:24px!important;z-index:4999!important}
      .staggered-nav .navitem.hover-open:after,.staggered-nav .navitem:focus-within:after{display:block!important}
      .staggered-nav .dropdown{position:absolute!important;top:40px!important;left:50%!important;transform:translateX(-50%)!important;min-width:190px!important;width:max-content!important;max-width:260px!important;padding:7px!important;border:1px solid var(--ui-line,var(--line,#e4e4df))!important;border-radius:14px!important;background:#fff!important;box-shadow:0 12px 28px rgba(20,54,41,.12)!important;opacity:0!important;visibility:hidden!important;pointer-events:none!important;z-index:5000!important;transition:opacity .12s ease,visibility .12s ease!important}
      .staggered-nav .navitem.hover-open>.dropdown,.staggered-nav .navitem:focus-within>.dropdown,.staggered-nav .dropdown:hover{opacity:1!important;visibility:visible!important;pointer-events:auto!important}
      .staggered-nav .dropdown a{display:block!important;min-height:0!important;height:auto!important;padding:9px 12px!important;border-radius:9px!important;font-size:13px!important;line-height:1.35!important;font-weight:700!important;color:var(--ink,#14231d)!important;white-space:nowrap!important}
      .staggered-nav .dropdown a:hover,.staggered-nav .dropdown a.active{background:var(--green2,#e9f2ed)!important;color:var(--green,#2f6b4f)!important}
    }
    @media(min-width:901px) and (max-width:1250px){.site-header .nav{min-height:72px!important;padding:7px 16px!important;gap:16px!important}.site-header .brand{flex-basis:230px!important;width:230px!important;min-width:230px!important;max-width:230px!important;gap:9px!important}.site-header .brand-logo{width:42px!important;height:42px!important;min-width:42px!important;max-width:42px!important;flex-basis:42px!important}.site-header .brand-copy{flex-basis:179px!important;width:179px!important;min-width:179px!important;max-width:179px!important}.site-header .brand-copy small{width:179px!important;font-size:8px!important;letter-spacing:.1em!important;margin-bottom:4px!important}.site-header .brand-copy strong{width:179px!important;font-size:18px!important}.site-header .navlinks.staggered-nav{font-size:14px!important;padding-right:0!important}.staggered-nav .nav-row{height:27px!important;min-height:27px!important;grid-template-rows:27px!important}.staggered-nav .nav-row>a,.staggered-nav .nav-row>.navitem,.staggered-nav .nav-row>.navitem>a{height:27px!important;min-height:27px!important}.staggered-nav .navitem:after{top:27px!important;height:24px!important}.staggered-nav .dropdown{top:39px!important}}
    .quick-icon{color:#27815d!important;background:#eef7f1!important;border:1px solid #d6eadf!important}.quick-icon svg{width:27px;height:27px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;display:block}.mobile-menu-toggle,.nav-backdrop{display:none!important}.mobile-bottom-nav{display:none}
    @media(max-width:900px){body{padding-bottom:0!important}main{padding-bottom:18px!important}.site-header{position:sticky!important;top:0!important;z-index:1000!important;background:rgba(255,255,255,.98)!important}.site-header .nav{height:70px!important;min-height:70px!important;padding:8px 16px!important;display:flex!important;align-items:center!important;justify-content:center!important;position:relative!important}.site-header .brand{max-width:calc(100% - 94px)!important;margin:auto!important}.site-header .brand-logo{width:38px!important;height:38px!important}.site-header .brand-copy strong{font-size:18px!important;white-space:nowrap!important}.site-header .brand-copy small{font-size:8px!important;white-space:nowrap!important}.site-header .navlinks{display:none!important}.mobile-app-link{display:inline-flex!important;position:absolute;right:14px;top:50%;transform:translateY(-50%);align-items:center;justify-content:center;min-height:34px;padding:0 4px;color:#2f6b4f!important;background:transparent!important;font-size:12px;font-weight:900;text-decoration:none;white-space:nowrap}.mobile-bottom-nav{display:grid!important;grid-template-columns:repeat(5,1fr);position:fixed;left:0;right:0;bottom:0;z-index:2000;background:rgba(255,255,255,.98);border-top:1px solid var(--line,#e4e4df);box-shadow:0 -8px 26px rgba(20,54,41,.10);padding:7px 6px calc(7px + env(safe-area-inset-bottom));min-height:72px}.mobile-bottom-nav a{display:flex;min-width:0;min-height:58px;align-items:center;justify-content:center;flex-direction:column;gap:3px;border-radius:12px;color:#66736d;font-size:11px;font-weight:800;line-height:1}.mobile-bottom-nav a .mb-icon{width:28px;height:28px;display:grid;place-items:center;font-size:22px}.mobile-bottom-nav a .mb-icon svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.75}.mobile-bottom-nav a.active{color:var(--green,#2f6b4f);background:#eef5f1}}
    /* Floating glass bottom navigation: mobile only */
    .mobile-bottom-nav.nav-dragging:before{transition:none!important}
    .mobile-bottom-nav.nav-pressed:before{filter:none!important;box-shadow:inset 0 1px 3px rgba(255,255,255,.65)!important}
    .mobile-bottom-nav a{touch-action:pan-y!important;user-select:none!important;-webkit-user-select:none!important}
    
    @media(max-width:900px){
      body{padding-bottom:calc(78px + env(safe-area-inset-bottom))!important}
      main{padding-bottom:24px!important}
      .mobile-bottom-nav{
        display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;
        position:fixed!important;left:14px!important;right:14px!important;
        bottom:0!important;
        width:auto!important;max-width:580px!important;margin:0 auto!important;
        padding:4px!important;min-height:58px!important;box-sizing:border-box!important;
        border:1px solid rgba(255,255,255,.84)!important;border-radius:999px!important;
        background:rgba(255,255,255,.78)!important;
        -webkit-backdrop-filter:blur(14px) saturate(105%)!important;
        backdrop-filter:blur(14px) saturate(105%)!important;
        box-shadow:0 5px 20px rgba(35,60,50,.09),inset 0 1px 1px rgba(255,255,255,.98)!important;
        isolation:isolate!important;overflow:hidden!important;
      }
      .mobile-bottom-nav:before{
        content:'';position:absolute;z-index:0;pointer-events:none;
        top:4px;bottom:4px;left:4px;width:calc((100% - 8px)/5);
        box-sizing:border-box;border-radius:999px;
        background:rgba(223,240,232,.78);
        border:1px solid rgba(255,255,255,.76);
        box-shadow:inset 0 1px 2px rgba(255,255,255,.88),0 2px 8px rgba(29,78,56,.08);
        transform:translateX(calc(var(--nav-active-index,0)*100%));
        transition:transform .38s cubic-bezier(.2,.85,.2,1),background .2s ease!important;
      }
      .mobile-bottom-nav a{
        position:relative!important;z-index:1!important;
        min-height:50px!important;padding:4px 0!important;gap:1px!important;
        border-radius:999px!important;background:transparent!important;
        color:#52665c!important;font-size:10px!important;font-weight:750!important;
        transition:color .2s ease,transform .2s ease!important;
        -webkit-tap-highlight-color:transparent!important;
      }
      .mobile-bottom-nav a.active{background:transparent!important;color:#276b4d!important}
      .mobile-bottom-nav a:active{transform:scale(.92)}
      .mobile-bottom-nav a .mb-icon{transition:transform .28s cubic-bezier(.2,1.4,.3,1)!important}
      .mobile-bottom-nav a:active .mb-icon{transform:scale(.82)}
      .mobile-bottom-nav a.active .mb-icon{transform:scale(1.08)}
      .mobile-bottom-nav a:focus-visible{outline:2px solid #287452;outline-offset:-4px}
      .mobile-bottom-nav a .mb-icon{width:23px!important;height:23px!important;font-size:20px!important}
      .mobile-bottom-nav a .mb-icon svg{width:21px!important;height:21px!important}
    }
    /* Restore original pre-glass mobile web tab bar; glass dock only for installed PWA. */
    @media(max-width:900px){
      body:not(.church-pwa-mode){padding-bottom:calc(72px + env(safe-area-inset-bottom))!important}
      body:not(.church-pwa-mode) main{padding-bottom:18px!important}
      body:not(.church-pwa-mode) .mobile-bottom-nav{
        display:grid!important;grid-template-columns:repeat(5,1fr)!important;
        position:fixed!important;left:0!important;right:0!important;bottom:0!important;
        width:auto!important;max-width:none!important;margin:0!important;
        padding:7px 6px calc(7px + env(safe-area-inset-bottom))!important;
        min-height:72px!important;border:0!important;border-top:1px solid var(--line,#e4e4df)!important;
        border-radius:0!important;background:rgba(255,255,255,.98)!important;
        -webkit-backdrop-filter:none!important;backdrop-filter:none!important;
        box-shadow:0 -8px 26px rgba(20,54,41,.10)!important;overflow:visible!important;
      }
      body:not(.church-pwa-mode) .mobile-bottom-nav:before{display:none!important}
      body:not(.church-pwa-mode) .mobile-bottom-nav a{
        display:flex!important;min-width:0!important;min-height:58px!important;
        align-items:center!important;justify-content:center!important;flex-direction:column!important;
        gap:3px!important;padding:0!important;border-radius:12px!important;
        color:#66736d!important;font-size:11px!important;font-weight:800!important;line-height:1!important;
        transition:none!important;
      }
      body:not(.church-pwa-mode) .mobile-bottom-nav a .mb-icon{
        width:28px!important;height:28px!important;font-size:22px!important;transform:none!important;
      }
      body:not(.church-pwa-mode) .mobile-bottom-nav a .mb-icon svg{width:22px!important;height:22px!important}
      body:not(.church-pwa-mode) .mobile-bottom-nav a.active{
        color:var(--green,#2f6b4f)!important;background:#eef5f1!important;
      }
      body.church-pwa-mode{padding-bottom:calc(90px + env(safe-area-inset-bottom))!important}
    }
    @media(max-width:900px) and (display-mode:standalone){.mobile-bottom-nav{bottom:calc(24px + env(safe-area-inset-bottom))!important}}
    
    @media(max-width:360px){.mobile-bottom-nav{left:8px!important;right:8px!important}.mobile-bottom-nav a{font-size:10px!important}}
    @media(prefers-reduced-motion:reduce){.mobile-bottom-nav:before,.mobile-bottom-nav a{transition:none!important}}
  `;document.head.appendChild(s);}
  function ensureFooter(){
    if(path.endsWith('/admin.html'))return;
    let footer=document.querySelector('.site-footer');
    if(!footer){footer=document.createElement('footer');document.body.appendChild(footer)}
    footer.classList.add('site-footer','unified-footer');
    if(footer.querySelector('.footer-main')&&!footer.hasAttribute('data-footer-fallback'))return;
    const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
    const defaults={"churchName":"모현소망교회","churchNameEn":"MOHYEON SOMANG CHURCH","slogan":"성령과 진리로 예배드리는 교회","sloganVerse":"요한복음 4:24","denomination":"대한예수교장로회","pastor":"이동호 목사","address":"경기 용인시 처인구 모현읍 백옥대로2332번길 21-5","phone":"031-332-3855","email":"","kakao":"https://pf.kakao.com/_BYtgG","youtube":"https://youtube.com/channel/UCiGQ15zMavL6wrRaKZzydiQ?si=7lehv1JcI6BnWYHI"};
    function render(site){
      if(footer.querySelector('.footer-main')&&!footer.hasAttribute('data-footer-fallback'))return;
      footer.innerHTML=`<div class="container"><div class="footer-main"><div class="footer-brand"><div class="brand"><span class="brand-copy"><small>${esc(site.churchNameEn||'MOHYEON SOMANG CHURCH')}</small><strong>${esc(site.churchName||'모현소망교회')}</strong></span></div><p>${esc(site.slogan||'성령과 진리로 예배드리는 교회')}<br>${esc(site.sloganVerse||'요한복음 4:24')}</p></div><div class="footer-info"><div><b>교단</b>${esc(site.denomination||'대한예수교장로회')}</div><div><b>담임목사</b>${esc(site.pastor||'')}</div><div><b>주소</b>${esc(site.address||'')}</div><div class="footer-contact-row"><span><b>전화</b><a href="tel:${esc((site.phone||'').replace(/[^0-9+]/g,''))}">${esc(site.phone||'')}</a></span>${site.email?`<span><b>이메일</b><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></span>`:''}</div></div><div class="footer-links"><a href="/about.html">교회소개</a><a href="/worship.html">예배안내</a><a href="/sermons.html">말씀과 설교</a><a href="/news.html">교회소식</a><a href="/gallery.html">사진첩</a><a href="/visit.html">오시는 길</a>${site.kakao?`<a href="${esc(site.kakao)}" target="_blank" rel="noopener">카카오톡 채널 ↗</a>`:''}${site.youtube?`<a href="${esc(site.youtube)}" target="_blank" rel="noopener">YouTube ↗</a>`:''}</div></div><div class="footer-bottom"><div class="copyright">© 2026 ${esc(site.churchName||'모현소망교회')}. All rights reserved.</div><div class="footer-policy"><a href="/about.html">교회안내</a><a href="/visit.html">오시는 길</a><span>사이트 내 콘텐츠의 무단 사용을 금합니다.</span></div></div></div>`;
      footer.setAttribute('data-footer-fallback','1');
    }
    render({...defaults,...(window.__site||{})});
    if(!window.__site)fetch('/content/site.json?v='+Date.now(),{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('site data');return r.json()}).then(site=>{if(footer.hasAttribute('data-footer-fallback')&&footer.querySelector('.footer-main')&&!footer.querySelector('.footer-brand .brand-logo'))render({...defaults,...site})}).catch(()=>{});
  }
  function replaceQuickIcons(){const worship=document.querySelector('.quick-menu a[href="/worship.html"] .quick-icon');const sermon=document.querySelector('.quick-menu a[href="/sermons.html"] .quick-icon');const news=document.querySelector('.quick-menu a[href="/news.html"] .quick-icon');const gallery=document.querySelector('.quick-menu a[href="/gallery.html"] .quick-icon');const visit=document.querySelector('.quick-menu a[href="/visit.html"] .quick-icon');if(worship)worship.innerHTML=iconChurch;if(sermon)sermon.innerHTML=iconPlay;if(news)news.innerHTML=iconNews;if(gallery)gallery.innerHTML=iconAlbum;if(visit)visit.innerHTML=iconMap;}
  function injectMobileAppLink(){document.querySelector('.mobile-app-link')?.remove();if(isStandalone)return;const nav=document.querySelector('.site-header .nav');if(!nav)return;const a=document.createElement('a');a.className='mobile-app-link';a.href='/app-download.html';a.textContent='앱 설치';nav.appendChild(a);}
  function injectBottomNav(){document.querySelector('.mobile-bottom-nav')?.remove();const nav=document.createElement('nav');nav.className='mobile-bottom-nav';nav.setAttribute('aria-label','모바일 주요 메뉴');const items=[['⌂','홈','/'],[iconPlay,'설교','/sermons.html'],[iconNews,'소식','/news.html'],[iconPhoto,'사진','/gallery.html'],['<svg viewBox="0 0 24 24"><path d="M12 21S3 15.5 3 9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-9 12-9 12Z"/></svg>','처음','/newcomers.html']];const morePaths=['/facilities.html','/menu.html','/about.html','/staff.html','/newcomers.html','/weekly-meditation.html','/worship.html','/transport.html','/visit.html','/sarangbang.html','/kwonsa.html','/men-mission.html','/women-mission.html','/choir.html','/sunday-school.html','/young-adults.html','/mission-support.html','/app-download.html'];items.forEach(([icon,label,href])=>{const a=document.createElement('a');a.href=href;a.innerHTML=`<span class="mb-icon" aria-hidden="true">${icon}</span><span>${label}</span>`;if(href==='/newcomers.html'){a.classList.add('mb-welcome');a.setAttribute('aria-label','처음 오셨나요? 새가족 안내')}if(active(href)){a.classList.add('active');a.setAttribute('aria-current','page')}nav.appendChild(a)});const links=[...nav.querySelectorAll('a')];const current=links.findIndex(a=>a.classList.contains('active'));nav.style.setProperty('--nav-active-index',String(Math.max(0,current)));document.body.appendChild(nav);
    // Standalone iOS: compensate for visual viewport changes without altering the web tab bar.
    if(document.body.classList.contains('church-pwa-mode') && /iPad|iPhone|iPod/.test(navigator.userAgent)){
      const vv=window.visualViewport;
      let frame=0;
      const sync=()=>{frame=0;if(!nav.isConnected)return;
        if(!window.matchMedia('(max-width:900px)').matches || (vv && Math.abs(vv.scale-1)>.02)){nav.style.removeProperty('translate');return;}
        const bottom=vv?vv.offsetTop+vv.height:window.innerHeight;
        const layoutHeight=document.documentElement.clientHeight;
        const offset=Math.min(0,bottom-layoutHeight);
        nav.style.setProperty('translate','0 '+offset+'px','important');
        nav.style.setProperty('position','fixed','important');
      };
      const schedule=()=>{if(!frame)frame=requestAnimationFrame(sync)};
      window.addEventListener('scroll',schedule,{passive:true});
      window.addEventListener('resize',schedule,{passive:true});
      window.addEventListener('pageshow',schedule);
      vv?.addEventListener('scroll',schedule,{passive:true});
      vv?.addEventListener('resize',schedule,{passive:true});
      document.addEventListener('visibilitychange',schedule);
      schedule();
    }
    let previous=null;try{previous=sessionStorage.getItem('church-nav-last-index');sessionStorage.removeItem('church-nav-last-index')}catch(e){}if(previous!==null&&/^[0-4]$/.test(previous)&&Number(previous)!==current){nav.style.setProperty('--nav-active-index',previous);requestAnimationFrame(()=>requestAnimationFrame(()=>nav.style.setProperty('--nav-active-index',String(current))))}links.forEach((a,i)=>a.addEventListener('click',e=>{if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;const target=a.getAttribute('href');if(!target)return;const targetUrl=new URL(target,location.href);if(targetUrl.origin!==location.origin)return;e.preventDefault();nav.style.setProperty('--nav-active-index',String(i));links.forEach((link,j)=>link.classList.toggle('active',j===i));try{sessionStorage.setItem('church-nav-last-index',String(i))}catch(err){}if(targetUrl.pathname===location.pathname&&targetUrl.search===location.search)return;setTimeout(()=>{location.href=targetUrl.href},350)}));
    if(!isStandalone)return;
    let drag=null,suppressClick=false;
    const slot=()=>Math.max(1,(nav.clientWidth-8)/5);
    const setPill=(i,live)=>{nav.style.setProperty('--nav-active-index',String(i));nav.classList.toggle('nav-dragging',live)};
    nav.addEventListener('pointerdown',e=>{
      if(e.pointerType==='mouse'&&e.button!==0)return;
      const a=e.target.closest('a');if(!a||!nav.contains(a))return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,vertical:false};
      nav.classList.add('nav-pressed');
    });
    nav.addEventListener('pointermove',e=>{
      if(!drag||drag.id!==e.pointerId||drag.vertical)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(!drag.moved&&Math.abs(dy)>14&&Math.abs(dy)>Math.abs(dx)){drag.vertical=true;nav.classList.remove('nav-pressed');return}
      if(!drag.moved&&Math.abs(dx)<7)return;
      if(!drag.moved){drag.moved=true;try{nav.setPointerCapture(e.pointerId)}catch(err){}}
      const rect=nav.getBoundingClientRect();
      setPill(Math.max(0,Math.min(4,(e.clientX-rect.left-4)/slot()-.5)),true);
    });
    const finish=(e,cancel)=>{
      if(!drag||drag.id!==e.pointerId)return;
      const state=drag;drag=null;nav.classList.remove('nav-pressed','nav-dragging');try{if(nav.hasPointerCapture(e.pointerId))nav.releasePointerCapture(e.pointerId)}catch(err){}
      if(!state.moved){if(cancel||state.vertical)setPill(current,false);return}
      suppressClick=true;setTimeout(()=>{suppressClick=false},450);
      if(cancel){setPill(current,false);return}
      const rect=nav.getBoundingClientRect();
      const index=Math.max(0,Math.min(4,Math.floor((e.clientX-rect.left-4)/slot())));
      setPill(index,false);
      links.forEach((a,i)=>a.classList.toggle('active',i===index));
      try{sessionStorage.setItem('church-nav-last-index',String(index))}catch(err){}
      const url=new URL(links[index].href,location.href);
      if(url.pathname!==location.pathname||url.search!==location.search)setTimeout(()=>{location.href=url.href},340);
    };
    nav.addEventListener('pointerup',e=>finish(e,false));
    nav.addEventListener('pointercancel',e=>finish(e,true));
    window.addEventListener('blur',()=>{drag=null;nav.classList.remove('nav-pressed','nav-dragging');nav.style.setProperty('--nav-active-index',String(Math.max(0,links.findIndex(a=>a.classList.contains('active')))))});
    nav.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopImmediatePropagation()}},true);
  }
  function loadScriptOnce(attr,src){if(document.querySelector(`script[${attr}]`))return;const s=document.createElement('script');s.src=src;s.setAttribute(attr,'1');document.body.appendChild(s);}
  function loadCommonImageAdjust(){loadScriptOnce('data-site-image-adjust','/js/site-image-adjust.js?v=imageadjust3')}
  function loadCommonSeo(){loadScriptOnce('data-site-seo','/js/seo-meta.js?v=navseo2')}
  function loadGa4(){loadScriptOnce('data-site-ga4','/js/analytics-ga4.js?v=consent-20261216')}
  function loadChannelPopup(){if(!isHome)return;if(document.querySelector('script[data-channel-popup]'))return;loadScriptOnce('data-channel-popup','/js/channel-popup.js?v=popupdata1')}
  function loadContentEnhancements(){if(isHome)loadScriptOnce('data-home-enhancements','/js/home-enhancements.js?v=meditationpill1');if(active('/staff.html'))loadScriptOnce('data-staff-enhancements','/js/staff-enhancements.js?v=pastorbio1');if(active('/about.html'))loadScriptOnce('data-about-enhancements','/js/about-enhancements.js?v=contentupgrade1')}
function unifyPageHero(){
const slug=location.pathname.split('/').pop();
const labels={'about.html':'ABOUT OUR CHURCH','staff.html':'SENIOR PASTOR','serving.html':'SERVING TOGETHER','visit.html':'LOCATION','news.html':'CHURCH NEWS','newcomers.html':'FIRST VISIT','sunday-school-news.html':'SUNDAY SCHOOL NEWS','sarangbang-sharing.html':'CELL GROUP SHARING'};
const allowed=new Set([...Object.keys(labels),'worship.html','transport.html','sermons.html','weekly-meditation.html','sarangbang.html','sunday-school.html','young-adults.html','kwonsa.html','men-mission.html','women-mission.html','choir.html','gallery.html','mission-support.html']);
if(!allowed.has(slug))return;
const main=document.querySelector('main');if(!main)return;
let hero=main.querySelector('.page-hero,.ministry-hero,.content-hero,.transport-hero,.nc-hero,.ss-hero');
if(slug==='weekly-meditation.html'){hero=document.createElement('section');hero.className='page-hero';hero.innerHTML='<div class="container"><div class="kicker">WEEKLY MEDITATION</div><h1>이번 주 말씀묵상</h1><p>한 주의 말씀을 마음에 새기고 삶으로 이어갑니다.</p></div>';main.prepend(hero);}
if(!hero)return;
const h=hero.querySelector('h1'),k=hero.querySelector('.kicker'),p=slug==='sunday-school.html'?hero.querySelector('#ssSubtitle'):hero.querySelector('p');if(!h)return;
if(k&&labels[slug])k.textContent=labels[slug];
const title=document.createElement('div');title.className='unified-page-title';
if(k)title.append(k);title.append(h);if(p)title.append(p);
if(slug==='newcomers.html'||slug==='sunday-school.html'){const top=document.createElement('section');top.className='unified-page-hero';top.append(title);hero.before(top);}else{hero.classList.add('unified-page-hero');const host=hero.querySelector('.container')||hero;host.prepend(title);}
// Older cached pages may still include the retired two-tab navigation.
main.querySelectorAll(':scope > .ministry-crossnav').forEach(nav=>nav.remove());
const style=document.createElement('style');style.textContent='main > section.unified-page-hero.unified-page-hero{margin:0!important;min-height:0!important;background:linear-gradient(145deg,#f6f8f4,#eef3ed)!important;padding:0!important;color:#204d39!important}.unified-page-title{text-align:center!important;padding:32px 12px 28px;max-width:960px;margin:0 auto!important;box-sizing:border-box}.unified-page-title .kicker{display:block!important;color:#34745c!important;font-size:13px!important;font-weight:750!important;letter-spacing:.19em!important;line-height:1.5!important;margin:0 0 7px!important;text-align:center!important}main .unified-page-hero .unified-page-title h1{color:#204d39!important;font-size:clamp(30px,4vw,42px)!important;font-weight:800!important;line-height:1.25!important;letter-spacing:-.035em!important;margin:0 0 9px!important;text-align:left!important;word-break:keep-all}.unified-page-title p{color:#64786b!important;font-size:clamp(14px,1.6vw,17px)!important;line-height:1.65!important;margin:0 auto!important;text-align:center!important;word-break:keep-all;max-width:720px}.unified-page-hero>.container{padding-top:0!important;padding-bottom:0!important}.unified-page-hero .about-tabs{padding-bottom:12px}@media(max-width:820px){.unified-page-title{padding:28px 4px 24px}.unified-page-title .kicker{margin-bottom:10px!important}main .unified-page-hero .unified-page-title h1{margin-bottom:14px!important}.unified-page-title p{line-height:1.5!important;font-size:14px!important}}';document.head.append(style);
}
function mountV2(){
 const host=document.querySelector('header.site-header'),footer=document.querySelector('footer');
 if(!host||!footer)return;
 const box=document.createElement('div'),base=document.createElement('div');
 const root=box.attachShadow({mode:'open'}),foot=base.attachShadow({mode:'open'});
 const style="<style>\n\n*{box-sizing:border-box}:host{margin:0;color:#192f29;background:#fcfbf7;font:16px/1.55 SUIT,\"Apple SD Gothic Neo\",sans-serif;word-break:keep-all;letter-spacing:-.035em}a,button{color:inherit;text-decoration:none}button{cursor:pointer;background:none;border:0;font:inherit;padding:0}h1,h2,h3,p{margin:0}h1,h2,h3{line-height:1.23;letter-spacing:-.05em}.wrap{width:min(1180px,90%);margin:auto}.row,header .wrap,.logo,nav,.ctrl,.quick a,.actions{display:flex;align-items:center;gap:18px}.row,header .wrap{justify-content:space-between}header{background:#fffefaef;backdrop-filter:blur(16px);position:sticky;top:0;z-index:10;box-shadow:0 1px 0 #1232}header .wrap{height:80px;transition:height .3s}header.slim .wrap{height:65px}.logo{gap:10px;font-size:21px;font-weight:850;line-height:1.25}.logo img{width:43px;clip-path:polygon(19% 5.6%,54% 11.7%,54% 15.5%,81.6% 9.5%,81.6% 94.3%,46.7% 86%,46.7% 75.5%,19% 80.5%)}.logo small{display:block;font-size:9px;letter-spacing:.105em;color:#477462}nav{gap:clamp(19px,3vw,46px);font-weight:700}nav a:hover,.menu a:hover{color:#198566}.burger{display:flex;align-items:center;gap:10px;font-weight:700}.burger i{width:23px;height:12px;border-block:2px solid}.menu{position:absolute;background:#fffefa;inset:100% 0 auto;box-shadow:0 20px 30px #142a241c;max-height:76vh;overflow:auto}.menu .wrap{height:auto!important;display:grid;grid-template-columns:repeat(5,1fr);align-items:start;padding:30px 0}.menu b{display:block;margin-bottom:12px}.menu a{display:block;font-size:15px;line-height:2.15;color:#52645c}\n.pill{display:inline-flex;align-items:center;gap:20px;justify-content:center;border-radius:40px;padding:13px 22px;font-weight:700;font-size:15px;background:#195644;color:white}.hero .pill{color:#183f34;background:#fffefa}.hero .outline{border:1px solid #ffffff80;color:white}.hero .eyebrow:before{content:\"\";display:inline-block;width:36px;height:1px;background:currentColor;vertical-align:middle;margin-right:14px}.info{background:#164637;color:white}.info .wrap{padding:23px 0}.info strong{font-size:19px}.info span{color:#d9e4dc;margin-left:16px}.info a{font-weight:700}.info a+a{border-left:1px solid #ffffff50;padding-left:25px}\nmain{padding:66px 0}h2{font-size:clamp(28px,3vw,39px);margin:8px 0 26px}.duo,.quick,.photos{display:grid;gap:18px;grid-template-columns:repeat(2,minmax(0,1fr))}.card{display:flex;flex-direction:column;align-items:start;padding:34px 36px;border-radius:20px;background:#ebece2;min-height:238px;transition:transform .25s,box-shadow .25s}.card:first-child{background:linear-gradient(110deg,#164333,#2c6551);color:white}.card:hover,.quick a:hover,.pill:hover{transform:translateY(-3px);box-shadow:0 12px 30px #162d2415}.card .row{width:100%;font-size:14px;font-weight:700}.card time{font-weight:500;opacity:.8}.card h3{font-size:30px;margin:20px 0 7px}.card p{opacity:.85;padding-bottom:20px}.card b{margin-top:auto;font-size:15px}.quick{grid-template-columns:repeat(4,1fr);margin:16px 0 54px;gap:12px}.quick a{background:white;border:1px solid #dfe6dd;border-radius:16px;padding:22px;font-weight:750;transition:.25s;gap:14px}.quick svg{width:25px;stroke:#38775c;fill:none;stroke-width:1.6;stroke-linejoin:round;stroke-linecap:round}.quick a:after{content:\"↗\";margin-left:auto;color:#789285}.welcome{display:grid;grid-template-columns:1.2fr 1fr;align-items:center;background:#eef2eb;padding:35px 5%;border-radius:24px;gap:20px}.welcome p{margin:-12px 0 22px;color:#53685e}.welcome .actions a+a{padding:10px;font-weight:700}.tour{display:grid;grid-template-columns:1.3fr 1fr;align-items:center;gap:20px}.tour svg{width:100%;max-height:255px;overflow:visible}.floor{display:flex;gap:5px}.floor button{background:white;border-radius:9px;flex:1;height:40px;font-weight:700}.floor button[aria-pressed=true]{background:#17513e;color:white}#rooms{min-height:116px;margin-top:14px;line-height:1.75}.photos{grid-template-columns:repeat(3,1fr)}.photos img{width:100%;aspect-ratio:1.5;object-fit:cover;border-radius:16px;display:block;margin-bottom:12px}.photos a{font-size:19px;font-weight:750}.more{margin:62px 0 24px}.more h2{margin-bottom:0}footer{background:#122f27;color:#f4f3eb;padding:42px 0;font-size:15px}footer p{margin:12px 0;color:#c1d2c8}footer a{display:inline-block;margin:6px 18px 6px 0}footer strong{font-size:20px}\n.fac-iso.somang-model{background:radial-gradient(ellipse at 62% 36%,#fffdf5 0%,#fffdf500 69%),linear-gradient(153deg,#d9e8e3,#f6f5ed 70%,#e2eade);border-radius:20px;box-shadow:inset 0 0 0 1px #23483d0c,inset 0 1px 1px #ffffffb0;isolation:isolate}\n.fac-iso.somang-model .iso-floor{transform-box:fill-box;transform-origin:center;transition:transform .48s cubic-bezier(.2,.8,.22,1),filter .4s;outline:none}\n.fac-iso.somang-model .iso-floor[aria-pressed=true]{filter:drop-shadow(0 5px 4px #0d423635);transform:translateY(-7px)}\n.fac-iso.somang-model .iso-floor[aria-pressed=true]~.iso-floor{transform:translateY(-7px)}\n.fac-iso.somang-model .iso-floor .floor-selection-glass{fill:url(#welcome-accent);fill-opacity:1;stroke:#18896f;stroke-width:1.4;filter:none;transition:opacity .35s ease}\n.fac-iso.somang-model .iso-floor:focus-visible .floor-selection-glass{stroke:#104a40;stroke-width:3;opacity:1}\n.fac-iso.somang-model .level-tag rect{fill:#fffdf6;stroke:#d3ddd6;stroke-width:1}\n.fac-iso.somang-model .level-tag text{fill:#36594e;font:700 17px system-ui,sans-serif}\n.fac-iso.somang-model .iso-floor[aria-pressed=true] .level-tag rect{fill:#126650;stroke:#126650}\n.fac-iso.somang-model .iso-floor[aria-pressed=true] .level-tag text{fill:white}\n.fac-iso.somang-model .iso-floor[data-floor=\"3\"][aria-pressed=true] .night-lamps{opacity:1!important}\n.fac-iso.somang-model .iso-floor[data-floor=\"3\"][aria-pressed=true] .night-pitch{fill:#154b45!important;stroke:#78fbd7!important;filter:drop-shadow(0 0 3px #58ffdc99)!important}\n@media(hover:hover){.fac-iso.somang-model .iso-floor:hover .floor-selection-glass{opacity:.55}.fac-iso.somang-model .iso-floor[aria-pressed=true]:hover .floor-selection-glass{opacity:1}}\n@media(prefers-reduced-motion:reduce){.fac-iso.somang-model .iso-floor,.fac-iso.somang-model .iso-floor *{transition:none!important}}\n.tour .floor-selection-glass,.tour .night-lamps{opacity:0}.tour .iso-floor[aria-pressed=true] .floor-selection-glass{opacity:1}.tour .iso-floor{cursor:pointer}\n@media(max-width:900px){nav{display:none}.menu .wrap{grid-template-columns:1fr 1fr}.welcome{grid-template-columns:1fr}.tour{grid-template-columns:1fr 1fr}.quick{grid-template-columns:repeat(2,1fr)}.info .wrap{flex-wrap:wrap;gap:10px}.tour svg{max-height:225px}.card{padding:25px}}\n@media(max-width:660px){header .wrap{height:67px}.logo{font-size:18px}.logo img{width:36px}.logo small{font-size:8px}.burger{font-size:0;gap:0}.info strong{font-size:16px}.info span{margin:0 0 0 8px;font-size:14px}.info .wrap{padding:18px 0}.info .actions{font-size:14px}.info a+a{padding-left:14px}main{padding:38px 0}.duo{grid-template-columns:1fr;gap:12px}.card{min-height:184px;padding:22px}.card h3{font-size:24px;margin:12px 0 5px}.card p{font-size:15px;padding-bottom:12px}.quick{gap:8px;margin:10px 0 32px}.quick a{font-size:14px;gap:8px;padding:16px 10px}.quick svg{width:20px}.welcome{padding:25px 16px}.tour{gap:9px;grid-template-columns:1.25fr 1fr}.floor button{font-size:13px}.photos{gap:10px;grid-template-columns:1fr 1fr}.photos a:first-child{grid-column:span 2}.photos a{font-size:15px}.more{margin-top:38px}.more a{font-size:14px}footer .row{display:block}#rooms{font-size:14px;min-height:100px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n\n:root{--green:#123d31;--gold:#c5a66d;--cream:#faf8f3;--serif:\"AppleMyungjo\",\"Nanum Myeongjo\",\"Noto Serif CJK KR\",serif}\nhtml{scroll-behavior:smooth;scroll-padding-top:90px}body{background:var(--cream);color:#202c27}button,a{-webkit-tap-highlight-color:transparent;touch-action:manipulation}a:focus-visible,button:focus-visible{outline:3px solid #bf9146;outline-offset:3px}button:active,.quick a:active,.pill:active,.card:active{transform:scale(.97)}\nheader{background:#fcfaf4df;-webkit-backdrop-filter:blur(22px) saturate(140%);backdrop-filter:blur(22px) saturate(140%);box-shadow:0 1px #193a2b10}\nheader.slim{box-shadow:0 5px 24px #142f2412;background:#fffdf6ee}\nheader .logo{color:var(--green)}nav a,.menu a{position:relative;width:fit-content}nav a:after,.menu a:after{content:\"\";position:absolute;bottom:-5px;left:0;right:0;height:2px;background:var(--gold);transform:scaleX(0);transition:transform .32s;transform-origin:left}.menu a:after{bottom:0}nav a:is(:hover,:focus-visible):after,.menu a:is(:hover,:focus-visible):after{transform:scaleX(1)}\n.burger{min-width:44px;height:44px;justify-content:end}.burger i{border:0;position:relative;height:10px}.burger i:before,.burger i:after{content:\"\";position:absolute;left:0;right:0;top:0;height:2px;background:var(--green);transition:transform .3s}.burger i:after{top:8px}.burger[aria-expanded=true] i:before{transform:translateY(4px) rotate(45deg)}.burger[aria-expanded=true] i:after{transform:translateY(-4px) rotate(-45deg)}\n.shade{position:fixed;inset:0;background:#051e18a1;z-index:9;visibility:hidden;opacity:0;transition:opacity .3s,visibility .3s}:host(.opened) .shade{visibility:visible;opacity:1}.menu{visibility:hidden;opacity:0;transform:translateY(-12px);transition:.32s;overscroll-behavior:contain;background:#fffdf8}:host(.opened) .menu{visibility:visible;transform:none;opacity:1}.menu b{color:#195544}.menu .wrap{gap:28px}\n.hero{background:#102f27;color:white;position:relative;isolation:isolate;overflow:hidden}\n.stage{position:relative;aspect-ratio:16/9;max-width:1180px;margin:auto;touch-action:pan-y pinch-zoom;isolation:isolate}\n.slide{position:absolute;inset:0;opacity:0;pointer-events:none;transition:opacity .7s ease;overflow:hidden;user-select:none}.slide.active{opacity:1;pointer-events:auto;z-index:1}.slide img{width:100%;height:100%;object-fit:contain;display:block;-webkit-user-drag:none}.slide:first-child img{object-fit:cover;object-position:55% 45%;position:absolute;inset:0}.slide:first-child.active img{animation:zoom 14s ease-out both}.slide:first-child:after{content:\"\";position:absolute;inset:0;background:linear-gradient(90deg,#071f19ee,#112c236e 51%,transparent 85%),linear-gradient(0deg,#091d1780,transparent 58%);pointer-events:none}\n@keyframes zoom{from{transform:scale(1)}to{transform:scale(1.075)}}@keyframes enter{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}\n.intro{position:relative;z-index:1;display:flex;justify-content:center;align-items:start;flex-direction:column;height:100%;padding:0 7%}.active .intro>*{animation:enter .85s both}.active .intro h1{animation-delay:.11s}.active .intro .actions{animation-delay:.24s}\n.hero .eyebrow{font-size:clamp(10px,1vw,13px);color:#f2d59a;letter-spacing:.18em}h1{font:600 clamp(40px,5.2vw,74px)/1.32 var(--serif);margin:24px 0 36px;letter-spacing:-.055em}.pill{transition:.25s}.hero .pill{padding:14px 25px}.hero .outline{background:#0f251d52;backdrop-filter:blur(6px)}\n.controls{display:flex;align-items:center;gap:8px;height:54px;max-width:1180px;margin:auto;padding:0 3%;font-size:13px;letter-spacing:.1em;font-variant-numeric:tabular-nums}.controls button,.viewer button{width:44px;height:44px;color:white;display:grid;place-items:center;border-radius:50%}.controls button:hover,.viewer button:hover{background:#ffffff22}.controls svg,.viewer svg,.social svg,.top svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}.controls #page{min-width:66px}.track{flex:1;height:2px;background:#ffffff30;margin:0 12px}.track i{display:block;height:100%;background:#e3bf7b;transform-origin:left;transform:scaleX(0)}.dragging .slide{transition:none}.held .active img{animation-play-state:paused!important}\n.info{background:#e8efe9;color:#153e33;border-bottom:1px solid #d9e4d9}.info span{color:#47675c}.info a+a{border-color:#b9cbbf}.info .wrap{padding:22px 0}.info a{font-size:15px}.eyebrow{color:#7a6036;font-size:11px;letter-spacing:.19em}h2{color:var(--green);font-weight:800}main{padding:74px 0 84px}\n.card{position:relative;isolation:isolate;overflow:hidden;min-height:264px;border-radius:18px;padding:32px;background:#efe8da;box-shadow:0 10px 28px #38270608}.card .row{align-items:baseline}.card time{font:500 14px/1.5 SUIT,sans-serif;letter-spacing:.05em}.card h3{margin:26px 0 10px;line-height:1.3}.card p{line-height:1.65}.card b{font-size:14px}.card img{position:absolute;z-index:-2;transition:transform .75s}.card:hover img{transform:scale(1.05)}#sermon img{inset:0;width:100%;height:100%;object-fit:cover}#sermon:before{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(95deg,#0b3129fa,#103a31bc 56%,#18382b58),linear-gradient(#0004,transparent,#0003)}#sermon .row{color:#ffe4b2}#news{color:#253e34;background:linear-gradient(115deg,#f3efe5,#eae2cf)}#news img{width:34%;right:-3%;top:32%;border:5px solid white;box-shadow:0 10px 24px #3d372337;rotate:8deg}#news h3,#news p{max-width:69%}#news p{font-size:15px}.quick{margin:16px 0 68px}.quick a{background:#fffefa;border-color:#e8e5dc;font-size:16px}.quick svg{transition:transform .32s;flex:none}.quick a:nth-child(1):hover svg{transform:scale(1.18)}.quick a:nth-child(2):hover svg{transform:perspective(80px) rotateY(-36deg)}.quick a:nth-child(3):hover svg{transform:rotate(-12deg) translateY(-3px)}.quick a:nth-child(4):hover svg{transform:translateY(-4px) scale(1.1)}\n\n.welcome{background:#e8efe9;grid-template-columns:.95fr 1.18fr;padding:38px 4%;gap:28px}.tour{grid-template-columns:1.45fr 1fr;gap:14px;perspective:850px}.tour .model{position:relative;transform-style:preserve-3d;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .35s ease-out;min-width:0}.model svg.fac-iso{display:block;max-height:310px;transition:background .5s;box-shadow:none}.model .iso-floor{transition:transform .65s cubic-bezier(.2,.7,.25,1),filter .5s!important}.model svg.somang-model .iso-floor[aria-pressed=true]{transform:translateY(-12px);filter:drop-shadow(0 9px 5px #143c323b)}.model svg.somang-model .iso-floor[aria-pressed=true]~.iso-floor{transform:translateY(-25px)}.model .pane{animation:glint 7s infinite alternate ease-in-out}@keyframes glint{0%,30%{filter:brightness(1)}65%{filter:brightness(1.24) saturate(.8)}100%{filter:brightness(1)}}\n.model.dark svg.somang-model{background:radial-gradient(ellipse at 75% 10%,#42635f,#112d35 75%)}.dark .pane{fill:url(#lit);animation:none;filter:drop-shadow(0 0 3px #f8be594f)}.dark .real-front,.dark .real-side{filter:brightness(.78)}.dark .night-lamps{opacity:1}.dark .night-lamps rect{filter:drop-shadow(0 0 5px #83ffdd)}.dark .cross{stroke:#ffe4ae;filter:drop-shadow(0 0 5px #ffcf78)}.stars{opacity:0}.dark .stars{opacity:.8}.mode{display:block;margin:6px auto 0;color:#335c4e;font-size:13px;text-decoration:underline;text-underline-offset:4px;padding:7px}.floor button{transition:.25s}.floor button:hover{box-shadow:0 0 0 1px #497a69}.tour #rooms{font-size:15px;min-height:120px;margin:12px 0 6px}.roomPhoto{display:block;position:relative;overflow:hidden;border-radius:10px;width:100%;height:88px;background:#193c32;color:white;text-align:left}.roomPhoto img{display:block;width:100%;height:100%;object-fit:cover}.roomPhoto span{position:absolute;inset:auto 0 0;padding:20px 8px 7px;background:linear-gradient(transparent,#091e19e8);font-size:13px}.roomPhoto:hover img{transform:scale(1.07)}.roomPhoto img{transition:.4s}\n.more{margin:76px 0 26px}.photos{display:grid;grid-template-columns:1.4fr 1fr 1fr;grid-template-rows:200px 200px;gap:14px}.photos button{position:relative;isolation:isolate;overflow:hidden;border-radius:15px;text-align:left;background:#29473c;color:white}.photos button:first-child{grid-row:span 2}.photos button:nth-child(2){grid-column:span 2}.photos img{height:100%;width:100%;position:absolute;inset:0;object-fit:cover;transition:transform .8s;margin:0;z-index:-1;border-radius:0}.photos button:hover img{transform:scale(1.07)}.photos span{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#061e18bc);font-size:18px;font-weight:700;padding:56px 20px 18px}.photos span:after{content:\"↗\";float:right;font-weight:400}.reveal{opacity:0;transform:translateY(20px);transition:opacity .65s var(--delay,0s),transform .65s var(--delay,0s)}.reveal.seen{opacity:1;transform:none}\n.viewer{margin:auto;color:white;background:transparent;border:none;max-width:100vw;max-height:100dvh;width:100%;height:100%;padding:0}.viewer::backdrop{background:#041b16f5}.viewer[open]{display:grid;place-content:center;justify-items:center;gap:12px}.viewer img{width:auto;max-width:94vw;max-height:75dvh;object-fit:contain;touch-action:pan-y pinch-zoom}.viewer .close{position:absolute;top:10px;right:14px;font-size:30px}.viewer .row{gap:20px}body:has(dialog[open]){overflow:hidden}\nfooter{background:#103b30;overflow:hidden;position:relative;isolation:isolate;padding:60px 0 34px}footer .verse{font:500 clamp(26px,3.2vw,44px)/1.42 var(--serif);color:#f9f4e7;letter-spacing:-.05em;margin:0}footer .verse small{font:600 13px SUIT,sans-serif;letter-spacing:.08em;display:block;color:#e2c796;margin:15px 0 34px}.skyline{position:absolute;right:4%;bottom:0;width:min(460px,60%);height:auto;opacity:.09;z-index:-1}.footline{border-top:1px solid #ffffff32;padding-top:26px}.social{display:flex;align-items:center;flex-wrap:wrap;gap:18px}.social a{display:inline-flex;gap:7px;align-items:center;margin:0}.top{border:1px solid #ffffff7a;border-radius:50%;width:44px;height:44px;display:grid;place-items:center}.versions{font-size:13px;opacity:.8;margin-top:18px}\n@media(max-width:900px){.menu{position:absolute;top:100%;left:auto;right:0;width:min(88vw,420px);height:calc(100dvh - 65px);max-height:none;transform:translateX(0);clip-path:inset(0 0 0 100%);padding-bottom:35px}:host(.opened) .menu{clip-path:inset(0)}.menu .wrap{transform:translateX(45px);transition:transform .4s;grid-template-columns:1fr 1fr;gap:23px 14px;width:87%}:host(.opened) .menu .wrap{transform:none}.menu a{padding:4px 0}.welcome{grid-template-columns:1fr}.tour{grid-template-columns:1.4fr 1fr}.photos{grid-template-rows:170px 170px}.card{padding:24px}.card h3{font-size:25px}.photos span{font-size:16px}.footline{flex-wrap:wrap}.hero .pill{padding:12px 18px}}\n@media(max-width:660px){.stage{aspect-ratio:1}.slide:first-child img{object-position:58% center}.intro{padding:0 5%}.hero .eyebrow{font-size:10px;letter-spacing:.13em}.hero .eyebrow:before{width:24px;margin-right:10px}h1{font-size:9.3vw;margin:17px 0 24px}.hero .pill{padding:11px 15px;font-size:14px;gap:8px}.controls{height:44px;padding:0 4%;gap:0}.controls #page{font-size:12px;min-width:55px}.track{margin:0 8px}.info .wrap{padding:16px 0;gap:8px}.info a{font-size:14px}.info a+a{padding-left:12px}main{padding:42px 0 48px}.card{min-height:200px;padding:22px}.card h3{font-size:23px;margin:18px 0 6px}.card p,#news p{font-size:14px}.card time{font-size:13px}.quick{margin:10px 0 36px}.quick a{padding:15px 10px;font-size:14px;gap:8px}.quick svg{width:19px}.welcome{padding:25px 16px;gap:18px}.welcome p{font-size:15px}.tour{gap:9px;grid-template-columns:1.3fr 1fr}.tour #rooms{font-size:14px;min-height:100px}.roomPhoto{height:69px}.roomPhoto span{font-size:12px}.more{margin:44px 0 18px}.photos{grid-template-columns:1fr 1fr;grid-template-rows:205px 142px 166px;gap:9px}.photos button:first-child{grid-area:1/1/2/3}.photos button:nth-child(2){grid-column:auto}.photos button:last-child{grid-column:span 2}.photos span{padding:36px 12px 12px;font-size:15px}footer{padding:40px 0 22px}footer .verse{font-size:6.35vw}.social{margin-top:18px;font-size:14px;gap:12px}.top{margin-left:auto}.skyline{width:80%}}\n@media(max-width:360px){.hero .pill,.welcome .pill{font-size:13px;padding:10px 12px}.quick a:after{display:none}.tour{grid-template-columns:1.08fr 1fr}.floor{gap:2px}.actions{gap:6px}}\n@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*:before,*:after{animation:none!important;transition:none!important}.reveal{opacity:1;transform:none}}\n\n#roomPics{display:grid;gap:6px;grid-template-columns:repeat(auto-fit,minmax(65px,1fr))}.tour .roomPhoto span{white-space:nowrap}.model .pane{transform-box:fill-box}.tour .model .mode{transform:translateZ(14px)}.model .fac-iso{transform:translateZ(8px)}.tour .iso-floor{transform-style:preserve-3d}.model .level-tag{filter:drop-shadow(0 3px 2px #13332522)}.photos button:focus-visible{opacity:1}\n@media(max-width:660px){#roomPics{grid-template-columns:1fr}.roomPhoto{height:59px}.tour .model{align-self:center}.tour #rooms{min-height:0}.info .wrap{justify-content:space-between}.intro .actions{gap:7px}}\n@media(prefers-reduced-motion:reduce){.model svg.somang-model .iso-floor{transition:none!important}}\nhtml,body{overflow-x:clip}.tour>div:last-child{min-height:270px}.model svg.somang-model .iso-floor[aria-pressed=true]{transform:translate3d(0,-13px,10px)}.model svg.somang-model .iso-floor[aria-pressed=true]~.iso-floor{transform:translate3d(0,-26px,2px)}.tour .model{perspective:700px}.model svg.somang-model{transform-style:preserve-3d}\n@media(max-width:660px){.tour>div:last-child{min-height:254px}.tour #rooms{min-height:74px}.tour #roomPics:has(:only-child) .roomPhoto{height:86px}}\n@media(min-width:901px){.hero{background:linear-gradient(90deg,#0e3027,#163e31 50%,#0e3027)}.stage{max-width:min(100%,max(1060px,calc(142svh - 180px)))}.controls{max-width:min(100%,max(1060px,calc(142svh - 180px)))}}\n\nheader nav{font-size:15px;gap:clamp(13px,1.65vw,26px);white-space:nowrap}\n#menu .wrap{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px 30px;padding:24px 0 32px}\n#menu .group{min-width:0;width:100%;border-top:1px solid #dbe2d9}\n#menu summary,#menu .direct{display:flex;align-items:center;gap:13px;min-height:54px;color:#153f33;font-size:17px;line-height:1.35;font-weight:800;list-style:none;cursor:pointer}\n#menu summary::-webkit-details-marker{display:none}\n#menu svg{box-sizing:content-box;width:20px;height:20px;padding:8px;flex:none;fill:none;stroke:#28664f;stroke-width:1.65;stroke-linejoin:round;stroke-linecap:round;background:#e9efe7;border-radius:12px}\n#menu .direct span{margin-left:auto;color:#937641}\n#menu .sub{padding-left:49px}\n#menu .sub a{line-height:1.55;color:#43554d;font-size:15px;padding:6px 0}\n#menu .sub a:hover{color:#124733}\n#menu .direct:last-child{grid-column:1/-1;min-height:50px;font-size:15px}\n#menu .direct:last-child svg{background:none}\n#menu .direct:after{display:none}\n#menu summary:focus-visible{outline:2px solid #ba975a;outline-offset:2px}\n@media(min-width:901px){#menu summary{cursor:default}#menu .direct{align-self:start}#menu .direct:last-child span{margin-left:0}}\n@media(min-width:901px) and (max-width:1150px){header nav a:nth-child(5),header nav a:nth-child(7){display:none}header nav{font-size:14px;gap:14px}}\n@media(max-width:900px){\n#menu .wrap{display:block;width:86%;padding:12px 0 calc(40px + env(safe-area-inset-bottom))}\n#menu .group:first-child{border-top:none}\n#menu summary,#menu .direct{min-height:62px;letter-spacing:-.04em}\n#menu summary:after{content:\"\";width:7px;height:7px;border:solid #698677;border-width:0 1.6px 1.6px 0;transform:rotate(45deg);margin:0 5px 4px auto;transition:transform .25s}\n#menu details[open] summary:after{transform:rotate(225deg);margin-bottom:-3px}\n#menu details[open] svg{background:#174d3b;stroke:#ffe4b2}\n#menu .sub{padding-bottom:12px}\n#menu .sub a{display:flex;align-items:center;width:100%;min-height:44px;font-size:15px;padding:7px 0}\n#menu .direct:last-child{margin-top:12px;padding:0 12px 0 5px;border:0;background:#edf1e9;border-radius:14px}\n}\n:host{display:block}header{position:relative}footer:not(.site-footer):not(.v2foot){\n background:radial-gradient(ellipse at 92% 100%,#36624d 0,transparent 50%),linear-gradient(115deg,#0f3029,#174537);border-top:1px solid #bfaa78}\nfooter .skyline{opacity:.18;pointer-events:none;stroke:#efdaa7}\nfooter .verse:before{content:\"\";display:block;width:62px;height:2px;margin-bottom:21px;background:linear-gradient(90deg,#e8c786 55%,transparent 55% 65%,#e8c786 65%)}\nfooter .footline{border-top:1px solid #f8e2b53d;padding-top:23px}\nfooter a:hover{color:#ffe1a8;text-decoration:underline;text-underline-offset:4px}\n@media (prefers-reduced-motion:no-preference){footer a:active,header button:active,.group:active{opacity:.75}}\n</style>";
 root.innerHTML=style+"<style>header,header.slim{background:#fffdf7!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;filter:none!important}header>.wrap{column-gap:6px}header .logo,header .logo *{text-shadow:none!important;filter:none!important}header .site-find{display:inline-flex;align-items:center;justify-content:center;margin-left:auto;gap:7px;min-width:44px;height:44px;font-weight:700;color:#174735}header .site-find:hover{background:#e7efe9;border-radius:12px}@media(max-width:660px){header .site-find span{display:none}header>.wrap{column-gap:0}}@media(max-width:360px){header .logo small{font-size:7px;letter-spacing:.04em}header .logo{gap:4px}}@media(max-width:315px){header .logo small{display:none}}</style>"+"<header><div class=\"wrap\"><a href=\"/\" class=\"logo\"><img src=\"/assets/site/logo.png\" alt=\"\"><span><small>MOHYEON SOMANG CHURCH</small>모현소망교회</span></a><a class=\"site-find\" href=\"/site-search.html\" aria-label=\"종합 검색\"><svg width=\"23\" height=\"23\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"7.5\"/><path d=\"m16 16 5 5\"/></svg><span>검색</span></a><button class=\"burger\" aria-label=\"전체 메뉴\" aria-controls=\"menu\" aria-expanded=\"false\">전체메뉴<i></i></button></div><div id=\"menu\" class=\"menu\" inert><div class=\"wrap\"><details class=\"group\"><summary><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M12 2v6M9 5h6M5 21V12l7-4 7 4v9M2 21h20M10 21v-5h4v5M5 14l-3 2v5m17-7 3 2v5\"/></svg>교회소개</summary><div class=\"sub\"><a href=\"/staff.html\">담임목사 · 소개 인사</a><a href=\"/about.html\">교회 소개</a><a href=\"/serving.html\">섬기시는 분</a><a href=\"/facilities.html\">시설 안내</a><a href=\"/newcomers.html\">새가족 안내</a></div></details><details class=\"group\"><summary><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0\"/></svg>예배 · 방문안내</summary><div class=\"sub\"><a href=\"/worship.html\">예배안내</a><a href=\"/transport.html\">차량 운행 안내</a><a href=\"/visit.html\">오시는 길</a></div></details><details class=\"group\"><summary><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14\"/></svg>은혜의 말씀</summary><div class=\"sub\"><a href=\"/sermons.html\">주일예배 설교</a><a href=\"/weekly-meditation.html\">이번 주 말씀묵상</a></div></details><details class=\"group\"><summary><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M21 10a9 7.5 0 0 1-12 7l-6 3 1.5-6A9 7.5 0 1 1 21 10ZM8 9h8m-8 3h5\"/></svg>사랑방 모임 예배</summary><div class=\"sub\"><a href=\"/sarangbang.html\">사랑방 안내</a><a href=\"/sarangbang-sharing.html\">사랑방 나눔</a></div></details><details class=\"group\"><summary><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M9 3h6v5H9zM12 8v4M5 16v-4h14v4M2 16h6v5H2zM16 16h6v5h-6z\"/></svg>조직/부서</summary><div class=\"sub\"><a href=\"/kwonsa.html\">권사회</a><a href=\"/men-mission.html\">남전도회</a><a href=\"/women-mission.html\">여전도회</a><a href=\"/choir.html\">성가대</a></div></details><details class=\"group\"><summary><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7\"/></svg>교회학교</summary><div class=\"sub\"><a href=\"/sunday-school.html\">주일학교</a><a href=\"/sunday-school-news.html\">주일학교 소식</a><a href=\"/young-adults.html\">청년부</a></div></details><a class=\"group direct\" href=\"/mission-support.html\"><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20\"/></svg>선교·후원<span aria-hidden=\"true\">↗</span></a><details class=\"group\"><summary><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M3 4h15v15a2 2 0 0 0 4 0V8h-4M3 4v15q0 2 2 2h15M6 8h5v5H6zM14 8h1m-1 4h1M6 17h9\"/></svg>교회소식</summary><div class=\"sub\"><a href=\"/news.html\">전체 교회소식</a><a href=\"/news.html?category=story\">모현소망 이야기</a><a href=\"/gallery.html\">사진첩</a></div></details><a class=\"group direct\" href=\"/app-download.html\"><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M6 3h12v18H6zM12 6v8m-3-3 3 3 3-3M11 18h2\"/></svg>앱 설치<span aria-hidden=\"true\">↗</span></a></div></div></header><div class=\"shade\"></div>\n\n";
 root.querySelectorAll('a[href]').forEach(link=>{
   if(/^\/(sunday-school(-news)?|sarangbang(-sharing)?)\.html$/.test(link.pathname))link.search='?v=single29';
 });
 foot.innerHTML=style+"<footer><svg class=\"skyline\" viewBox=\"0 0 400 300\" fill=\"none\" stroke=\"#f2db9d\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M15 300V136h325v164M15 136l55-32h306l-36 32m36-32v196M245 108V62h89v42m-71-42V26h52v36m-26-36V1m-11 9h22M15 217h325l36-25M50 104V77h176v27M50 89h176M193 300v-60h100v60m-50-60v60M60 300v-60h75v60\"/><rect x=\"50\" y=\"156\" width=\"45\" height=\"42\"/><rect x=\"115\" y=\"156\" width=\"45\" height=\"42\"/><rect x=\"180\" y=\"156\" width=\"45\" height=\"42\"/><rect x=\"245\" y=\"156\" width=\"45\" height=\"42\"/></svg>\n<div class=\"wrap\"><p class=\"verse\">성령과 진리로 예배드리는 교회<small>요한복음 4:24</small></p><div class=\"row footline\"><div><strong>모현소망교회</strong><p>주일예배 오전 11시 · 수요예배 오후 8시<br>경기도 용인시 처인구 모현읍 백옥대로 2332번길 21-5<br><a href=\"tel:0313323855\">031-332-3855</a><a href=\"/visit.html\">오시는 길 ↗</a></p></div><div class=\"social\"><a href=\"https://pf.kakao.com/_BYtgG\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M21 11a9 8 0 0 1-12 7.5L3 21l1.5-6A9 8 0 1 1 21 11\"/></svg>카카오톡</a><a href=\"https://youtube.com/channel/UCiGQ15zMavL6wrRaKZzydiQ?si=7lehv1JcI6BnWYHI\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 5h12q4 0 4 4v6q0 4-4 4H6q-4 0-4-4V9q0-4 4-4z M10 9l5 3-5 3z\"/></svg>YouTube</a><button class=\"top\" aria-label=\"맨 위로\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 20V4M5 11l7-7 7 7\"/></svg></button></div></div><div class=\"versions\"><a href=\"/staff.html#cts-faith-essay\">CTS 신앙에세이</a><a href=\"/privacy.html\">개인정보처리방침</a><a href=\"/app-download.html\">앱 설치</a><br>© 2026 모현소망교회</div></div></footer>";
 host.replaceChildren(box);footer.className='v2foot';footer.replaceChildren(base,...footer.querySelectorAll('.analytics-preferences'));
 const $=q=>root.querySelector(q)||foot.querySelector(q),all=q=>Array.from(root.querySelectorAll(q)),menu=$('#menu'),burger=$('.burger');let opened=false;
 const drawer=matchMedia('(max-width:900px)'), groups=all('#menu details');
function arrange(){groups.forEach(g=>{g.open=!drawer.matches;g.querySelector('summary').tabIndex=drawer.matches?0:-1})}
arrange();drawer.addEventListener('change',arrange);
groups.forEach(g=>g.querySelector('summary').onclick=e=>{
 e.preventDefault();if(!drawer.matches)return;
 const expand=!g.open;groups.forEach(other=>other.open=other===g&&expand);
 if(expand)requestAnimationFrame(()=>{const box=menu.getBoundingClientRect(),r=g.getBoundingClientRect();if(r.top<box.top||r.bottom>box.bottom)menu.scrollTop+=r.top-box.top-12});
});
function toggle(open){
 if(open){arrange();menu.scrollTop=0}
 opened=open;document.body.classList.toggle('opened',open);menu.inert=!open;burger.setAttribute('aria-expanded',open);
 for(const e of [...document.querySelectorAll('main,footer,.mobile-bottom-nav'),...all('header .logo')])e.inert=open;
 box.classList.toggle('opened',open)
}
burger.onclick=()=>toggle(!opened);$('.shade').onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&opened){toggle(false);burger.focus()}
 if(opened&&e.key==='Tab'){const last=all('#menu a').at(-1);if(e.shiftKey&&root.activeElement===burger){last.focus();e.preventDefault()}else if(!e.shiftKey&&root.activeElement===last){burger.focus();e.preventDefault()}}
});
addEventListener('scroll',()=>{if(scrollY>80)$('header').classList.add('slim');if(scrollY<25)$('header').classList.remove('slim')},{passive:true});
$('.top').onclick=()=>{scrollTo({top:0});$('.logo').focus({preventScroll:true})};

}
  function blendLogoBackground(){
 const selector='img[src*="/assets/site/logo.png"]:not(header .logo img)';
 const source=new Image();
 source.onload=()=>{try{
 const canvas=document.createElement('canvas');canvas.width=source.naturalWidth;canvas.height=source.naturalHeight;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(source,0,0);
 const w=canvas.width,h=canvas.height,im=ctx.getImageData(0,0,w,h),d=im.data,seen=new Uint8Array(w*h),queue=[];
 const add=(x,y)=>{if(x<0||y<0||x>=w||y>=h)return;const p=y*w+x,i=p*4;if(seen[p])return;seen[p]=1;const lo=Math.min(d[i],d[i+1],d[i+2]),hi=Math.max(d[i],d[i+1],d[i+2]);if(lo>=220&&hi-lo<=28){queue.push(p);d[i+3]=0}};
 for(let x=0;x<w;x++){add(x,0);add(x,h-1)}for(let y=0;y<h;y++){add(0,y);add(w-1,y)}
 for(let k=0;k<queue.length;k++){const p=queue[k],x=p%w,y=Math.floor(p/w);add(x-1,y);add(x+1,y);add(x,y-1);add(x,y+1)}
 ctx.putImageData(im,0,0);const url=canvas.toDataURL('image/png');
 const apply=()=>document.querySelectorAll(selector).forEach(img=>{img.src=url;img.style.setProperty('background','transparent','important')});
 apply();new MutationObserver(apply).observe(document.body,{childList:true,subtree:true});
 }catch(e){console.warn('Logo background cleanup skipped',e)}};
 source.src='/assets/site/logo.png';
 }
 function revealSections(){
 if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   observer.unobserve(entry.target);
   entry.target.classList.add('msc-arrive');
   entry.target.addEventListener('animationend',()=>entry.target.classList.remove('msc-arrive'),{once:true});
  }
 },{rootMargin:'0px 0px 30px'});
 const sections='.staff-card,.people-grid,.ministry-copy article,.mission-card,.mission-partnership,.channel-card,.worship-visit,.guide .card,.archive-head,.nc-card,.nc-invite,.pastor-more,.transport-card,.fac-panel,.about-intro,.welcome .tour,.more.row,.ss-fact,.menu-group,.sermon-board,.news-board,.photo-grid';
 document.querySelectorAll(sections).forEach(el=>{if(el.getBoundingClientRect().top>innerHeight)observer.observe(el)});
 }
 function run(){
 requestAnimationFrame(revealSections);
 blendLogoBackground();
 const home=document.body.classList.contains('somang-home');
 if(home||document.querySelector('link[href*="somang-v2.css"]')){
 const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 document.body.classList.toggle('church-pwa-mode',standalone);
 injectBottomNav();
 const bottomStyle=document.createElement('style');bottomStyle.textContent=`.mobile-bottom-nav{display:none!important}@media(max-width:900px){body.somang-home:not(.church-pwa-mode) .mobile-bottom-nav,body .mobile-bottom-nav{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));position:fixed;inset:auto 0 0;z-index:2000;gap:0;background:#fffefa;box-shadow:0 -4px 20px #173e3015;border-top:1px solid #dce6dd;padding:6px 8px calc(6px + env(safe-area-inset-bottom));box-sizing:border-box}body{padding-bottom:calc(68px + env(safe-area-inset-bottom))!important}.mobile-bottom-nav a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;width:100%;min-height:52px;color:#65776e;font-size:11px;font-weight:750;text-decoration:none;border-radius:12px}.mobile-bottom-nav a.active{background:#e8efe9;color:#195644}.mobile-bottom-nav .mb-icon{display:grid;place-items:center;width:24px;height:24px;font-size:22px}.mobile-bottom-nav svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.75}.mobile-bottom-nav a:after{display:none!important}.mobile-bottom-nav a.mb-welcome{background:#123d31!important;color:#fffefa!important;margin-left:3px;width:calc(100% - 3px);border:1px solid #c5a66d;box-shadow:0 2px 7px #123d3120}.mobile-bottom-nav a.mb-welcome .mb-icon{color:#e4c58b}.mobile-bottom-nav a.mb-welcome.active{background:#205b48!important}body.opened .mobile-bottom-nav,body.somang-home.opened .mobile-bottom-nav{display:none!important}}`;document.head.append(bottomStyle);
 if(!home){mountV2();loadCommonImageAdjust();loadContentEnhancements();unifyPageHero()}
 else loadChannelPopup();
 loadCommonSeo();loadGa4();return;
 }
 const pwa=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;document.body.classList.toggle('church-pwa-mode',pwa);injectStyles();normalizeBrand();document.querySelector('.home-app-cta-wrap')?.remove();document.querySelectorAll('.mobile-menu-toggle,.nav-backdrop').forEach(x=>x.remove());document.querySelectorAll('.navlinks').forEach(buildDesktop);replaceQuickIcons();injectMobileAppLink();ensureFooter();injectBottomNav();loadCommonImageAdjust();loadCommonSeo();loadGa4();loadChannelPopup();loadContentEnhancements();unifyPageHero();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
function ensureFacilitiesMenu(){if(!location.pathname.endsWith('/menu.html'))return;const link=document.querySelector('.menu-children a[href="/newcomers.html"]');if(link&&!link.parentElement.querySelector('a[href="/facilities.html"]')){const a=document.createElement('a');a.href='/facilities.html';a.textContent='시설 안내';link.after(a)}}ensureFacilitiesMenu();})();
// Christmas 2026. The invitation and the public site share the same KST cutoff.
(() => {
  const start = Date.parse('2026-12-18T00:00:00+09:00');
  const end = Date.parse('2026-12-26T00:00:00+09:00');
  let timer, host, style;
  function mount() {
    const header = document.querySelector('body > header');
    if (!header || document.getElementById('msc-advent')) return;
    host = document.createElement('div');
    host.id = 'msc-advent';
    const root = host.attachShadow({mode:'open'});
    const tree = `<svg aria-hidden="true" viewBox="0 0 46 52" width="42" height="48">
      <path fill="#f8d788" d="m23 0 2 5 5 .4-4 3.6 1.2 5-4.2-2.7-4.2 2.7L20 9l-4-3.6 5-.4Z"/>
      <path fill="#ffd58e" d="M21 41h4v9h-4z"/>
      <path fill="#6fa988" stroke="#b4d1a7" stroke-linejoin="round" d="M23 10 12 25l5-1L7 35l7-1L3 46q20-4 40 0L32 34l7 1-10-11 5 1Z"/>
      <path stroke="#ffe2a4" fill="none" stroke-width="1.5" d="M15 22q5 4 15 0M11 31q11 6 22-1M8 41q14 5 29-2"/>
      <g fill="#ca4245" stroke="#ffcf9f" stroke-width=".8"><circle cx="22" cy="24" r="2.6"/><circle cx="29" cy="33" r="2.5"/><circle cx="16" cy="40" r="2.7"/></g></svg>`;
    const lights = `<svg class="lights" aria-hidden="true" viewBox="0 0 300 52" preserveAspectRatio="none">
      <path d="M0 4 Q75 44 150 4 Q225 44 300 4" fill="none" stroke="#c5a769"/>
      ${[15,43,75,107,135,165,193,225,257,285].map((x,i)=>{
        const t=x%150/150,y=4+80*t*(1-t);
        return '<g transform="translate('+x+' '+y+')"><path d="M0 0v6" stroke="#efd090"/><ellipse cy="8" rx="2.7" ry="4.2" fill="'+['#ffdb88','#ef8173','#fff2bd'][i%3]+'"/></g>';
      }).join('')}</svg>`;
    root.innerHTML = `<style>
      :host{display:block;position:relative;margin:0;padding:0}
      a{display:flex;align-items:center;justify-content:center;position:relative;isolation:isolate;overflow:hidden;min-height:56px;gap:16px;color:#fff9e9;text-decoration:none;background:linear-gradient(105deg,#103c32,#205343 50%,#103c32);box-shadow:inset 0 1px #c6aa72,inset 0 -1px #c6aa72;font:600 16px/1.4 SUIT,"Apple SD Gothic Neo",sans-serif;letter-spacing:-.025em}
      a:focus-visible{outline:3px solid #ffe299;outline-offset:-4px}
      a:hover b{text-decoration:underline;text-underline-offset:4px}
      strong{font:700 19px/1.35 "Nanum Myeongjo","Batang",serif;letter-spacing:.02em}
      b{font-size:14px;font-weight:650;color:#ffdf9f;border-left:1px solid #ffe0aa70;padding-left:16px}
      .lights{position:absolute;left:0;top:0;width:min(31%,calc(50% - 245px));height:49px;z-index:-1;filter:drop-shadow(0 1px 4px #ffd77a80)}
      .lights:last-child{left:auto;right:0;transform:scaleX(-1)}
      .snow{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:990}
      i{position:absolute;top:-24px;color:#fff;font:normal 17px/1 sans-serif;text-shadow:0 0 3px #467f8b99;animation:fall 14s linear infinite;opacity:.76}
      @keyframes fall{0%{transform:translate(0,0) rotate(0)}50%{transform:translate(7px,52vh) rotate(100deg)}100%{transform:translate(-4px,calc(100vh + 50px)) rotate(220deg)}}
      @media(max-width:700px){a{min-height:51px;gap:10px}strong{font-size:16px}b{font-size:13px;padding-left:10px}.lights{display:none}svg{width:32px;height:40px}i:nth-child(n+9){display:none}}
      @media(max-width:440px){a{display:grid;grid-template-columns:38px auto 38px;grid-template-rows:auto auto;column-gap:21px;row-gap:0;text-align:center;padding:5px 0;min-height:44px}.lights{display:block;width:calc(50% - 122px);height:37px;overflow:visible}.lights ellipse{rx:8px}.lights g:nth-child(even){display:none}a svg:not(.lights){grid-row:1/3}a svg:nth-last-child(2){grid-column:3}strong,b{grid-column:2}b{border:0;padding:0;font-size:12px}strong{align-self:end}b{align-self:start}}
      @media(prefers-reduced-motion:reduce),print{.snow{display:none}i{animation:none}}
      @media print{:host{display:none}}
    </style>
    <a href="/christmas-invitation-2026.html">${lights}${tree}<strong>기쁘다 구주 오셨네</strong><b>12.25 성탄절 초대장 ›</b>${tree}${lights}</a>
    <div class="snow" aria-hidden="true"></div>`;
    const snow=root.querySelector('.snow');
    for(let n=0;n<16;n++){
      const flake=document.createElement('i');
      flake.textContent='❄︎';
      flake.style[n%2?'right':'left']='calc(3px + '+((n*7)%13)*0.17+'vw)';
      flake.style.fontSize=(11+n%4*2)+'px';
      flake.style.animationDuration=(11+n%6)+'s';
      flake.style.animationDelay=(-(n*5.31)%13)+'s';
      snow.append(flake);
    }
    style=document.createElement('style');
    style.textContent='.somang-home .season-link{display:none!important}body footer.v2foot,.somang-home footer{border-top:3px solid #c7a165}';
    document.head.append(style);
    header.after(host);
  }
  function sync(){
    clearTimeout(timer);
    const now=Date.now();
    if(now>=start && now<end){
      if(!host) mount();
    }else{
      host?.remove();style?.remove();host=style=null;
      if(now>=end){
        const old=document.querySelector('.somang-home .season-link');
        if(old) old.hidden=true;
      }
    }
    if(now<end)timer=setTimeout(sync,Math.min(3600000,(now<start?start:end)-now));
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',sync,{once:true});else sync();
  window.addEventListener('pageshow',sync);
  document.addEventListener('visibilitychange',sync);
})();

// Micro-interactions: enhance existing controls without changing navigation or board state.
(() => {
  if (window.__mscMicroMotion) return;
  window.__mscMicroMotion = true;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const style = document.createElement('style');
  style.id = 'msc-micro-motion';
  style.textContent = `
    @media (prefers-reduced-motion: no-preference) {
      .mobile-bottom-nav a .mb-icon { transform-origin: center; }
      .mobile-bottom-nav a:active .mb-icon { scale: .88; }
      .mobile-bottom-nav a .mb-icon { transition: scale .17s ease-out; }
      main :is(button.news-head,button.sermon-head,button.news-tab,.pagination button,.btn,.sg-btn,.story-link,.quick-menu a,.channel-actions a,.med-actions a):not(:disabled),
      header button.burger {
        transition: scale .18s cubic-bezier(.2,.8,.3,1), opacity .18s ease-out;
      }
      main :is(button.news-head,button.sermon-head):not(:disabled):active { scale: .99; opacity: .94; }
      main :is(button.news-tab,.pagination button,.btn,.sg-btn,.story-link,.quick-menu a,.channel-actions a,.med-actions a):not(:disabled):active,
      header button.burger:active { scale: .96; opacity: .88; }
    }
    .msc-motion-panel { overflow: hidden !important; box-sizing: border-box !important; }
    .msc-motion-panel .news-detail-inner, .msc-motion-panel .sermon-detail-inner { animation: none !important; }
    .news-detail.msc-motion-closing { display: block !important; }
    .sermon-detail.msc-motion-closing { display: grid !important; }
    @media (prefers-reduced-motion: reduce) {
      .mobile-bottom-nav a, .mobile-bottom-nav a .mb-icon { transition: none !important; }
    }
  `;
  document.head.appendChild(style);
  if (typeof Element.prototype.animate !== 'function') return;
  const panels = new Map();
  const before = new WeakMap();
  const icons = new Map();
  const ease = 'cubic-bezier(.22,.78,.25,1)';
  const headSelector = '.news-head,.sermon-head';
  const panelSelector = '.news-detail,.sermon-detail';

  function snapshot(panel) {
    const css = getComputedStyle(panel);
    return { height: panel.getBoundingClientRect().height, top: parseFloat(css.paddingTop)||0,
      bottom: parseFloat(css.paddingBottom)||0, visible: css.display !== 'none' };
  }
  function cleanup(panel) {
    const state = panels.get(panel);
    if (!state) return;
    panels.delete(panel);
    state.animation.cancel();
    panel.classList.remove('msc-motion-panel','msc-motion-closing');
    panel.inert = state.wasInert;
  }
  function spring(icon) {
    icons.get(icon)?.cancel();
    const animation = icon.animate([
      {scale: '.86', offset: 0}, {scale: '1.18', offset: .45},
      {scale: '.96', offset: .73}, {scale: '1', offset: 1}
    ], {duration: 320, easing: 'cubic-bezier(.2,.75,.3,1)'});
    icons.set(icon, animation);
    animation.onfinish = () => { if (icons.get(icon) === animation) icons.delete(icon); };
  }
  document.addEventListener('click', event => {
    if (reduce.matches || event.defaultPrevented) return;
    const head = event.target.closest?.(headSelector);
    const row = head?.closest('.news-row,.sermon-row');
    const panel = row?.querySelector(panelSelector);
    if (panel) before.set(event, {panel,row,open:row.classList.contains('open'),...snapshot(panel)});
  }, true);
  document.addEventListener('click', event => {
    if (reduce.matches) return;
    const icon = event.target.closest?.('.mobile-bottom-nav a')?.querySelector('.mb-icon');
    if (icon && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) spring(icon);
    const start = before.get(event);
    if (!start || !start.panel.isConnected) return;
    const {panel,row} = start;
    const open = row.classList.contains('open');
    if (open === start.open) return;
    cleanup(panel);
    const wasInert = panel.inert;
    panel.classList.add('msc-motion-panel');
    if (!open) {
      panel.classList.add('msc-motion-closing');
      panel.inert = true;
    }
    const end = open ? snapshot(panel) : {height:0,top:0,bottom:0};
    const from = start.visible ? start : {height:0,top:0,bottom:0};
    const frame = box => ({height:box.height+'px', paddingTop:box.top+'px', paddingBottom:box.bottom+'px'});
    const animation = panel.animate([frame(from),frame(end)], {duration:open?300:250,easing:ease,fill:'both'});
    panels.set(panel, {animation,wasInert});
    animation.onfinish = () => { if (panels.get(panel)?.animation === animation) cleanup(panel); };
  });
  reduce.addEventListener?.('change', () => {
    if (!reduce.matches) return;
    for (const panel of panels.keys()) cleanup(panel);
    for (const animation of icons.values()) animation.cancel();
    icons.clear();
  });
})();
