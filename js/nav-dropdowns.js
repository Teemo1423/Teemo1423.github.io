(()=>{
  const menu=[
    {label:'교회소개',href:'/about.html',items:[['담임목사 · 소개 인사','/staff.html'],['교회 소개','/about.html'],['섬기시는 분','/serving.html'],['시설 안내','/facilities.html'],['새가족 안내','/newcomers.html']]},
    {label:'예배 · 방문안내',href:'/worship.html',items:[['예배안내','/worship.html'],['차량 운행 안내','/transport.html'],['오시는 길','/visit.html']]},
    {label:'은혜의 말씀',href:'/sermons.html',items:[['주일예배 설교','/sermons.html'],['이번 주 말씀묵상','/weekly-meditation.html']]},
    {label:'사랑방 모임 예배',href:'/sarangbang.html',items:[['사랑방 안내','/sarangbang.html'],['사랑방 나눔','/sarangbang-sharing.html']]},
    {label:'조직/부서',href:'/men-mission.html',items:[['남전도회','/men-mission.html'],['여전도회','/women-mission.html'],['성가대','/choir.html']]},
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
  function injectBottomNav(){document.querySelector('.mobile-bottom-nav')?.remove();const nav=document.createElement('nav');nav.className='mobile-bottom-nav';nav.setAttribute('aria-label','모바일 주요 메뉴');const items=[['⌂','홈','/'],[iconPlay,'설교','/sermons.html'],[iconNews,'소식','/news.html'],[iconPhoto,'사진','/gallery.html'],['☰','더보기','/menu.html']];const morePaths=['/facilities.html','/menu.html','/about.html','/staff.html','/newcomers.html','/weekly-meditation.html','/worship.html','/transport.html','/visit.html','/sarangbang.html','/men-mission.html','/women-mission.html','/choir.html','/sunday-school.html','/young-adults.html','/mission-support.html','/app-download.html'];items.forEach(([icon,label,href])=>{const a=document.createElement('a');a.href=href;a.innerHTML=`<span class="mb-icon" aria-hidden="true">${icon}</span><span>${label}</span>`;const isMore=href==='/menu.html'&&morePaths.some(active);if(active(href)||isMore)a.classList.add('active');nav.appendChild(a)});const links=[...nav.querySelectorAll('a')];const current=links.findIndex(a=>a.classList.contains('active'));nav.style.setProperty('--nav-active-index',String(Math.max(0,current)));document.body.appendChild(nav);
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
const allowed=new Set([...Object.keys(labels),'worship.html','transport.html','sermons.html','weekly-meditation.html','sarangbang.html','sunday-school.html','young-adults.html','men-mission.html','women-mission.html','choir.html','gallery.html']);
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
const style=document.createElement('style');style.textContent='main > section.unified-page-hero.unified-page-hero{margin:0!important;min-height:0!important;background:linear-gradient(145deg,#f6f8f4,#eef3ed)!important;padding:0!important;color:#204d39!important}.unified-page-title{text-align:center!important;padding:32px 12px 28px;max-width:960px;margin:0 auto!important;box-sizing:border-box}.unified-page-title .kicker{display:block!important;color:#34745c!important;font-size:13px!important;font-weight:750!important;letter-spacing:.19em!important;line-height:1.5!important;margin:0 0 7px!important;text-align:center!important}main .unified-page-hero .unified-page-title h1{color:#204d39!important;font-size:clamp(30px,4vw,42px)!important;font-weight:800!important;line-height:1.25!important;letter-spacing:-.035em!important;margin:0 0 9px!important;text-align:center!important;word-break:keep-all}.unified-page-title p{color:#64786b!important;font-size:clamp(14px,1.6vw,17px)!important;line-height:1.65!important;margin:0 auto!important;text-align:center!important;word-break:keep-all;max-width:720px}.unified-page-hero>.container{padding-top:0!important;padding-bottom:0!important}.unified-page-hero .about-tabs{padding-bottom:12px}@media(max-width:820px){.unified-page-title{padding:28px 4px 24px}.unified-page-title .kicker{margin-bottom:10px!important}main .unified-page-hero .unified-page-title h1{margin-bottom:14px!important}.unified-page-title p{line-height:1.5!important;font-size:14px!important}}';document.head.append(style);
}
  function run(){const pwa=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;document.body.classList.toggle('church-pwa-mode',pwa);injectStyles();normalizeBrand();document.querySelector('.home-app-cta-wrap')?.remove();document.querySelectorAll('.mobile-menu-toggle,.nav-backdrop').forEach(x=>x.remove());document.querySelectorAll('.navlinks').forEach(buildDesktop);replaceQuickIcons();injectMobileAppLink();ensureFooter();injectBottomNav();loadCommonImageAdjust();loadCommonSeo();loadGa4();loadChannelPopup();loadContentEnhancements();unifyPageHero();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
function ensureFacilitiesMenu(){if(!location.pathname.endsWith('/menu.html'))return;const link=document.querySelector('.menu-children a[href="/newcomers.html"]');if(link&&!link.parentElement.querySelector('a[href="/facilities.html"]')){const a=document.createElement('a');a.href='/facilities.html';a.textContent='시설 안내';link.after(a)}}ensureFacilitiesMenu();})();