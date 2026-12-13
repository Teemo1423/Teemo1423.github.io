(()=>{
  const end=Date.parse('2026-12-26T00:00:00+09:00');
  if(Date.now()>=end || document.getElementById('msc-gift-event'))return;
  const style=document.createElement('style');style.id='msc-gift-event-style';
  style.textContent=`
#msc-gift-event{position:fixed;right:0;top:46%;transform:translateY(-50%);z-index:900;max-width:calc(100vw - 16px);font-family:inherit;line-height:1.5;color:#173b2d}
#msc-gift-event [hidden]{display:none!important}
#msc-gift-event button{font-family:inherit;cursor:pointer}
#msc-gift-event .mge-tag{display:flex;align-items:center;flex-direction:column;gap:7px;justify-content:center;width:92px;min-height:125px;padding:14px 7px 14px 17px;background:#902d36;color:#fff8e7;border:0;border-radius:0;clip-path:polygon(18% 0,100% 0,100% 100%,18% 100%,0 50%);position:relative;filter:drop-shadow(0 3px 8px #142d2340)}
#msc-gift-event .mge-tag:before{content:"";position:absolute;inset:5px;clip-path:polygon(17% 0,100% 0,100% 100%,17% 100%,0 50%);border:1px solid #d5b878;pointer-events:none}
#msc-gift-event .mge-gift{font-size:25px;line-height:1.15}#msc-gift-event .mge-tag strong{font-size:13px;font-weight:800;line-height:1.5;letter-spacing:-.04em}#msc-gift-event .mge-tag small{font-size:10px;color:#f2d69b;letter-spacing:.04em}
#msc-gift-event .mge-panel{position:relative;margin-right:12px;width:min(340px,calc(100vw - 24px));max-height:min(660px,calc(100vh - 32px));max-height:min(660px,calc(100dvh - 32px));overflow:auto;overscroll-behavior:contain;border-radius:18px;border:1px solid #c9a76a;background:#fffaf0;box-shadow:0 14px 45px #142d2350}
#msc-gift-event .mge-head{position:relative;text-align:center;padding:27px 16px 22px;background:linear-gradient(145deg,#123b2e,#285d43);border-bottom:3px solid #c9a76a;color:#fff8e8}
#msc-gift-event .mge-head small{color:#efd69a;font-size:10px;letter-spacing:.16em}#msc-gift-event .mge-head h2{font-size:26px;line-height:1.3;margin:8px 0;color:#fff8e8;letter-spacing:-.04em}#msc-gift-event .mge-head p{color:#f2e5c8;font-size:13px;margin:0}
#msc-gift-event .mge-close{position:absolute;top:8px;right:8px;border:1px solid #fff7;background:#ffffff16;color:white;border-radius:50%;width:32px;height:32px;line-height:1;font-size:23px}
#msc-gift-event .mge-body{padding:19px;text-align:left;font-size:13px}#msc-gift-event .mge-date{color:#873137;font-weight:850;font-size:17px;margin:0 0 7px}#msc-gift-event .mge-program{margin:0 0 12px;font-weight:650;word-break:keep-all}#msc-gift-event .mge-note{background:#f3ebda;border:1px solid #dfcba4;padding:11px;border-radius:10px;color:#41362a;margin-bottom:14px}
#msc-gift-event .mge-link{display:flex;align-items:center;justify-content:center;min-height:44px;border-radius:10px;background:#902d36;color:#fff8e7;text-decoration:none;font-weight:800;font-size:14px;padding:8px}
#msc-gift-event .mge-tag:focus-visible,#msc-gift-event .mge-close:focus-visible,#msc-gift-event .mge-link:focus-visible{outline:3px solid #d5b878;outline-offset:2px}
@media(max-width:700px){#msc-gift-event{top:48%}#msc-gift-event .mge-tag{width:64px;min-height:115px;padding:9px 4px 9px 12px;gap:5px}#msc-gift-event .mge-tag strong{font-size:11px}#msc-gift-event .mge-tag small{font-size:9px}#msc-gift-event .mge-gift{font-size:22px}#msc-gift-event .mge-panel{margin-right:8px;width:min(320px,calc(100vw - 16px))}}
`;
  const el=document.createElement('aside');el.id='msc-gift-event';el.setAttribute('aria-label','성탄절 특별소식');
  el.innerHTML=`<button type="button" class="mge-tag" aria-controls="msc-gift-panel" aria-expanded="false"><span class="mge-gift" aria-hidden="true">🎁</span><strong>성탄절<br>선물 교환식</strong><small>12.25 ‹</small></button><div class="mge-panel" id="msc-gift-panel" hidden><div class="mge-head"><button type="button" class="mge-close" aria-label="초대장 접기">×</button><small>CHRISTMAS INVITATION</small><div class="mge-gift" aria-hidden="true">🎁</div><h2>성탄절 선물 교환식</h2><p>예수님의 탄생을 기뻐하며</p></div><div class="mge-body"><p class="mge-date">12월 25일(금) 오전 11시</p><p class="mge-program">성탄절 예배 · 사랑방 발표회 · 선물 교환식</p><div class="mge-note">선물 나눔에 참여하고 싶으신 분은 1만원 이하의 작은 선물을 준비하셔도 좋습니다. 선물 준비 여부와 관계없이 모두 환영합니다.</div><a class="mge-link" href="/christmas-invitation-2026.html">특별 초대장 보기 ›</a></div></div>`;
  document.head.appendChild(style);document.body.appendChild(el);
  const tag=el.querySelector('.mge-tag'),panel=el.querySelector('.mge-panel'),close=el.querySelector('.mge-close');
  function setOpen(open){panel.hidden=!open;tag.hidden=open;tag.setAttribute('aria-expanded',String(open));(open?close:tag).focus({preventScroll:true})}
  tag.addEventListener('click',()=>setOpen(true));close.addEventListener('click',()=>setOpen(false));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)setOpen(false)});
  let timer;function sync(){clearTimeout(timer);const remaining=end-Date.now();if(remaining<=0){el.remove();style.remove();window.removeEventListener('pageshow',sync);document.removeEventListener('visibilitychange',sync);return}timer=setTimeout(sync,Math.min(remaining,30000))}
  window.addEventListener('pageshow',sync);document.addEventListener('visibilitychange',sync);sync();
})();