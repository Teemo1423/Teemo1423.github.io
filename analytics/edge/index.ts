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

const SITE='https://mohyeonsomang.org';
const allowedOrigins=new Set([SITE,'https://www.mohyeonsomang.org']);
const pageKeys=new Set(Object.values(routeMap).map(x=>'page:'+x));
let catalog=new Set(), catalogAt=0, catalogLoading;
async function validPost(key){
 if(Date.now()-catalogAt>300000 || !catalog.size){
  if(!catalogLoading)catalogLoading=(async()=>{
   const fresh=new Set();
   const all=await Promise.all(Object.entries(boardMap).map(async ([section,board])=>{
    const r=await fetch(SITE+'/content/'+board.file,{signal:AbortSignal.timeout(8000),cache:'no-store'});
    if(!r.ok)throw Error('catalog unavailable');
    const value=await r.json();
    const rows=section==='school'?value.weekly:value;
    if(!Array.isArray(rows))throw Error('catalog invalid');
    return Promise.all(rows.map(x=>postKey(section,x.date,x.title)));
   }));
   all.flat().forEach(key=>fresh.add(key));catalog=fresh;catalogAt=Date.now();
  })().finally(()=>{catalogLoading=undefined});
  await catalogLoading;
 }
 return catalog.has(key);
}
function koreanDate(){
 const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
 const get=k=>p.find(x=>x.type===k).value;return get('year')+'-'+get('month')+'-'+get('day');
}
async function rpc(name,body){
 const url=Deno.env.get('SUPABASE_URL'), secret=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
 if(!url||!secret)throw Error('server configuration missing');
 const r=await fetch(url+'/rest/v1/rpc/'+name,{method:'POST',headers:{apikey:secret,Authorization:'Bearer '+secret,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(8000)});
 if(!r.ok)throw Error('database request failed');
 return r.json();
}
Deno.serve(async req=>{
 const origin=req.headers.get('origin')||'';
 const headers={'Content-Type':'application/json','Cache-Control':'no-store','Vary':'Origin','Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'content-type'};
 if(allowedOrigins.has(origin))headers['Access-Control-Allow-Origin']=origin;
 const respond=(body,status=200)=>new Response(JSON.stringify(body),{status,headers});
 if(!allowedOrigins.has(origin))return respond({error:'origin'},403);
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(req.method!=='POST')return respond({error:'method'},405);
 try{
  const body=await req.text();if(body.length>16000)return respond({error:'size'},413);
  const data=JSON.parse(body);
  if(data.action==='read'){
   const keys=Array.isArray(data.keys)?[...new Set(data.keys)]:[];
   if(!keys.length||keys.length>100||keys.some(k=>typeof k!=='string'||!keyPattern.test(k)))return respond({error:'keys'},400);
   return respond({counts:await rpc('msc_web_read_counts',{p_keys:keys})});
  }
  if(data.action!=='record'||typeof data.key!=='string'||!keyPattern.test(data.key))return respond({error:'key'},400);
  if(!pageKeys.has(data.key)&&!(data.key.startsWith('post:')&&await validPost(data.key)))return respond({error:'unknown content'},400);
  // Require the edge-supplied Cloudflare IP header. Do not accept an IP from JSON
  // or fall back to a user-supplied forwarding list. Verify the header contract
  // with deployment tests before enabling production. This is analytics, not authorization.
  const ip=(req.headers.get('cf-connecting-ip')||'').trim().toLowerCase();
  if(!ip||ip.length>45||!/^[0-9a-f:.]+$/.test(ip))return respond({error:'ip unavailable'},503);
  const excluded=(Deno.env.get('MSC_ANALYTICS_EXCLUDED_IPS')||'').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean);
  if(excluded.includes(ip))return respond({excluded:true});
  const secret=Deno.env.get('MSC_ANALYTICS_HMAC_SECRET');
  if(!secret||secret.length<32)return respond({error:'not configured'},503);
  const day=koreanDate();
  const hmac=await crypto.subtle.importKey('raw',encoder.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  const digest=hex(await crypto.subtle.sign('HMAC',hmac,encoder.encode(day+'\n'+ip)));
  return respond({count:await rpc('msc_web_record_view',{p_key:data.key,p_hash:digest,p_day:day})});
 }catch(e){return respond({error:'statistics unavailable'},503)}
});
