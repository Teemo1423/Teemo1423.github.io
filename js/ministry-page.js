(()=>{
  const slug=document.body.dataset.ministrySlug||'';
  const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot',"'":'&#39;'}[m]));
  const nl=s=>esc(s).replace(/\n/g,'<br>');
  async function run(){
    try{
      const r=await fetch('/content/ministry-groups.json?v='+Date.now(),{cache:'no-store'});if(!r.ok)throw new Error('data');
      const items=await r.json();const x=Array.isArray(items)?items.find(v=>v.slug===slug):null;if(!x)return;
      document.title=`${x.name} | 모현소망교회`;
      const q=id=>document.getElementById(id);
      if(q('minLabel'))q('minLabel').textContent=x.label||'MINISTRY';
      if(q('minName'))q('minName').textContent=x.name||'';
      if(q('minSubtitle'))q('minSubtitle').textContent=x.subtitle||'';
      if(q('minIntro'))q('minIntro').textContent=x.intro||'';
      if(q('minTarget'))q('minTarget').textContent=x.target||'-';
      if(q('minSchedule'))q('minSchedule').textContent=x.schedule||'-';
      if(q('minPlace'))q('minPlace').textContent=x.place||'-';
      if(q('minLeader'))q('minLeader').textContent=x.leader||'-';
      const contact=q('minContact');
      if(contact){
        const phone=String(x.contact||'').trim();
        contact.textContent=phone||'교회로 문의';
        q('minContactRow').hidden=!phone;
        if(['kwonsa','men-mission','women-mission','young-adults'].includes(slug)&&/^010-?\d{4}-?\d{4}$/.test(phone)){
          const link=document.createElement('a');
          link.href='tel:'+phone.replace(/-/g,'');
          link.textContent=phone;
          link.style.cssText='color:inherit;text-decoration:underline;text-underline-offset:3px;white-space:nowrap';
          contact.replaceChildren(link);
        }
      }
      if(q('minScripture')){q('minScripture').textContent=x.scripture||'';q('minScriptureWrap').hidden=!x.scripture;}
      if(q('minActivities'))q('minActivities').innerHTML=nl(x.activities||'');
      if(q('minPrayer'))q('minPrayer').textContent=x.prayer||'';
      const hero=q('minImage');if(hero&&x.image){hero.style.backgroundImage=`url('${x.image}')`;hero.style.filter=slug==='choir'?'brightness(.88) contrast(1.08) saturate(.94)':'brightness(1.18) contrast(1.03) saturate(1.04)';}
    }catch(e){console.warn('ministry data fallback',e)}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();