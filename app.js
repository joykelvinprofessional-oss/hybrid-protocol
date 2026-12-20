(() => {
'use strict';
const $ = id => document.getElementById('ha-' + id);
const H = window.HA = {};
window.HA_DATA = window.HA_DATA || {};
const modules = H.modules = Object.create(null);
H.register = (name, mod) => { modules[name] = mod; };
H.has = name => !!modules[name];
const S = H.strings = {
  today:'Today', plan:'Plan', library:'Library', fuel:'Fuel', progress:'Progress',
  settings:'Settings', safety:'Safety', privacy:'Privacy', install:'Install app',
  sources:'Sources', glossary:'Glossary', about:'About', menu:'Menu',
  comingSoon:'Coming in a later update', wait:'This section is still being built.',
  ready:'Your dashboard is ready for the next stage.',
  welcome:'Before you start', adult:'I am 18 or older.',
  screen:'Select everything that applies. If unsure, select the item.',
  risks:['Chest pain','Dizziness or fainting','Heart condition',
    'Blood pressure medication','Bone or joint problems','Pregnancy or recent birth',
    'Recent surgery','Advised to exercise only under supervision'],
  clear:'None of these apply', caution:'Speak to a doctor first',
  ack:'I understand I should seek medical advice before training.',
  stop:'Not medical advice. Stop exercise for chest pain, dizziness, unusual breathlessness, sharp joint pain or numbness. Seek urgent help for severe symptoms.',
  start:'Continue', review:'Repeat readiness check',
  goal:'Primary goal', goals:['Balanced hybrid','Aesthetics first','Run first',
    'HYROX-style prep','Mobility and skills first','General fitness and fat loss'],
  levels:['Beginner','Intermediate','Advanced','Elite'],
  pillars:['Running','Strength','Flexibility','HIIT'],
  guide:'Choose a starting level for each activity. If unsure, choose Beginner.',
  experienced:'I have trained consistently for 2+ years and I am healthy.',
  units:'Units', systems:['Metric','Imperial'], week:'Week begins',
  days:['Monday','Sunday'], accent:'Accent colour',
  colours:['Lime','Orange','Blue','Purple','Emerald'],
  sound:'Timer sound', vibration:'Vibration', weight:'Track body weight',
  save:'Save changes', saved:'Saved', reset:'Delete all my data',
  erase:'Delete all Hybrid Protocol athlete data on this device?',
  volatile:'Storage unavailable or full. Changes may disappear on reload. Export a backup.',
  backup:'Export backup', restore:'Import backup', replace:'Replace your athlete data with this backup and repeat the safety check?',
  invalid:'Cannot restore this file. Check its format and available storage.',
  private:'Your data stays in this browser unless you share or export it. Clearing browser data can erase it. Backups include private details. Delete athlete data in Settings. Coach records are separate.',
  help:'Android Chrome → Menu → Install app or Add to Home screen. iPhone Safari → Share → Add to Home Screen. Open online and allow about 71 MB for movement downloads before testing offline.',
  info:'Hybrid Protocol · v2.1.1 Anatomy · Not affiliated with or endorsed by HYROX.',
  offline:'Offline', unavailable:'Offline setup unavailable. Reopen online over HTTPS.',
  terms:'RPE means effort out of 10. RIR means reps left before failure. VO₂ max measures maximum oxygen use. Threshold is a hard effort you can sustain for a limited time.'
};
document.querySelectorAll('[data-i18n]').forEach(n => {
  const k = n.dataset.i18n;
  if (!(k in S)) S[k] = n.textContent.trim();
  n.textContent = S[k];
});
H.t = (key, p = {}) => String(S[key] || key).replace(/\{(\w+)\}/g,
  (m,k) => p[k] == null ? m : String(p[k]));
function el(tag, attrs = {}, kids = []) {
  const n = document.createElement(tag);
  for (const [k,v] of Object.entries(attrs || {})) {
    if (typeof v === 'function' && k.startsWith('on')) n.addEventListener(k.slice(2),v);
    else if (v !== false && v != null) n.setAttribute(k, v === true ? '' : v);
  }
  for (const child of [].concat(kids)) if (child != null) n.append(child);
  return n;
}
const block = (cls,kids) => el('div',{class:'ha-' + cls},kids);
const card = (title,body) => block('card',[el('h2',{},title),body]);
const missing = name => card(name || S.comingSoon, S.comingSoon + '. ' + S.wait);
let timeout;
function toast(msg) {
  const n = $('toast');
  n.textContent = msg;
  n.hidden = false;
  clearTimeout(timeout);
  timeout = setTimeout(() => { n.hidden = true; },3000);
}
H.ui = {el,card,missing,toast,confirm:msg => window.confirm(msg)};
const keys = 'profile settings safety plan logs wellness skills nutrition records timer drafts'.split(' ');
const prefix = 'ha.v1.';
const mem = new Map();
const warn = msg => {
  $('storage-warning').textContent = msg;
  $('storage-warning').hidden = false;
};
function get(k, alt = null) {
  if (!keys.includes(k)) return alt;
  try {
    const raw = mem.has(k) ? mem.get(k) : localStorage.getItem(prefix+k);
    const item = JSON.parse(raw);
    return item && item.schema === 1 ? item.value : alt;
  } catch { warn(S.volatile); return alt; }
}
function write(k,raw) {
  if (!keys.includes(k)) return false;
  mem.set(k,raw);
  try {
    if (raw === null) localStorage.removeItem(prefix+k);
    else localStorage.setItem(prefix+k,raw);
    mem.delete(k);
    return true;
  } catch { warn(S.volatile); return false; }
}
function set(k,value) {
  try { return write(k,JSON.stringify({schema:1,value})); }
  catch { warn(S.volatile); return false; }
}
H.store = {get,set,remove:k => write(k,null)};
const themes = ['lime','orange','blue','purple','emerald'];
const defaults = {accent:'lime',units:'metric',weekStart:1,sound:true,vibration:true,weight:false};
function config() {
  const a = get('settings') || {};
  const b = {...defaults};
  for (const k of Object.keys(b)) if (typeof a[k] === typeof b[k]) b[k] = a[k];
  if (!themes.includes(b.accent)) b.accent = 'lime';
  H.settings = b;
  document.documentElement.dataset.accent = b.accent;
}
config();
const imp = () => H.settings.units === 'imperial';
H.units = {
  weight:kg => (kg*(imp()?2.20462262:1)).toFixed(1)+(imp()?' lb':' kg'),
  distance:km => (km/(imp()?1.609344:1)).toFixed(2)+(imp()?' mi':' km'),
  pace:s => {
    const t = Math.round(s*(imp()?1.609344:1));
    return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+(imp()?'/mi':'/km');
  }
};
const btn = (label,fn,cls='') => el('button',
  {type:'button',class:'ha-button '+cls,onclick:fn},label);
const view = $('view');
function check(parent,text,on=false) {
  const n = el('input',{type:'checkbox',checked:on});
  parent.append(el('label',{class:'ha-check'},[n,text]));
  return n;
}
function choose(parent,title,labels,index) {
  const n = el('select',{},labels.map(v => el('option',{},v)));
  n.selectedIndex = labels[index] ? index : 0;
  parent.append(el('label',{class:'ha-field'},[title,n]));
  return n;
}
function onboarding() {
  const p = get('profile') || {};
  const f = block('card',[el('h1',{},S.welcome),S.stop]);
  f.prepend(tag('01 / Readiness'));
  const adult = check(f,S.adult);
  f.append(S.screen);
  const risks = S.risks.map(r => check(f,r));
  const clear = check(f,S.clear);
  const warning = block('notice ha-notice-warning',S.caution);
  const ack = check(warning,S.ack);
  f.append(warning,tag('02 / Training profile'));
  const goal = choose(f,S.goal,S.goals,p.goal);
  f.append(S.guide,fold('Choose your level', 'Try only comfortable movements after screening. Use your recent experience if uncertain.',
  'Run • Can you talk during 10 minutes of easy jogging? If not, begin with walk breaks.',
  'Strength • Try five controlled chair stands. Start with support if balance or depth is limited.',
  'Flexibility • Try a comfortable overhead reach without arching. Work within your pain-free range.',
  'HIIT • March easily for one minute. Start low impact if breathing or balance is difficult.',
  'Intermediate means familiar, repeatable sessions. Advanced requires at least two consistent years. Reserve Elite for experienced high-volume athletes.'));
  const levels = S.pillars.map((v,i) => choose(f,v,S.levels,(p.levels || [])[i]));
  const exp = check(f,S.experienced);
  const next = btn(S.start,() => {
    if (next.disabled) return;
    set('profile',{...p,goal:goal.selectedIndex,levels:levels.map(n => n.selectedIndex)});
    set('safety',{adult:true,flagged:!clear.checked,ack:ack.checked,
      experienced:exp.checked,date:new Date().toISOString()});
    render();
  },'ha-button-primary');
  function update(e) {
    if (e && e.target === clear && clear.checked) risks.forEach(n => n.checked=false);
    const flagged = risks.some(n => n.checked);
    if (flagged) clear.checked = false;
    warning.hidden = !flagged;
    if (!flagged) ack.checked = false;
    const high = levels.some(n => n.selectedIndex >= 2);
    exp.parentNode.hidden = !high;
    next.disabled = !adult.checked || !(clear.checked || flagged && ack.checked) ||
      high && !exp.checked;
  }
  f.addEventListener('change',update);
  update();
  f.append(next);
  view.append(f);
}
function backup() {
  const data = {};
  keys.forEach(k => { data[k] = get(k); });
  const a = el('a',{download:'hybrid-protocol.json'});
  a.href = URL.createObjectURL(new Blob([JSON.stringify({schema:1,app:'HP',data})],
    {type:'application/json'}));
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href),30000);
}
function safe(v,d=0) {
  if (d>20) return false;
  if (typeof v === 'number') return Number.isFinite(v);
  return !v || typeof v !== 'object' || Object.keys(v).every(k =>
    !['__proto__','constructor','prototype'].includes(k) && safe(v[k],d+1));
}
async function restore(file) {
  if (!file) return;
  try {
    if (file.size>10000000) throw Error();
    const x = JSON.parse(await file.text());
    const a = x.data;
    if (x.app!=='HP' || x.schema!==1 || !safe(x) || !a || Array.isArray(a) ||
      Object.keys(a).length!==keys.length || keys.some(k =>
        !(k in a) || typeof a[k]!=='object')) throw Error();
    for (const k of ['logs','wellness']) {
      if (a[k]!==null && (!Array.isArray(a[k]) ||
        a[k].some(v => !v || typeof v!=='object' || Array.isArray(v)))) throw Error();
    }
    for (const k of ['settings','profile','plan','safety'])
      if (Array.isArray(a[k])) throw Error();
    if (a.profile && a.profile.levels && !Array.isArray(a.profile.levels)) throw Error();
    if(a.logs&&(!H.has('report')||a.logs.some(v=>!modules.report.validLog(v)||typeof v.id!=='string'||!v.id||typeof v.name!=='string')))throw Error();
    if(a.plan&&(!Array.isArray(a.plan.sessions)||!Array.isArray(a.plan.why)||!a.plan.p||
      !Number.isInteger(a.plan.p.weeks)||a.plan.p.weeks<4||a.plan.p.weeks>16||
      !Array.isArray(a.plan.p.rest)||!Array.isArray(a.plan.p.levels)||!Array.isArray(a.plan.p.extra)||
      a.plan.sessions.length>112||a.plan.sessions.some(s=>!s||!Array.isArray(s.lifts)||s.lifts.some(z=>!z||!Number.isInteger(z.sets)||z.sets<1||z.sets>20||typeof z.reps!=='string')||
      !Number.isFinite(s.min)||s.min<=0||s.min>75||typeof s.date!=='string'||typeof s.id!=='string')))throw Error();
    if(a.skills&&Object.values(a.skills).some(v=>!v||!Array.isArray(v.steps)))throw Error();
    if(a.nutrition&&(!Number.isFinite(a.nutrition.kcal)||a.nutrition.kcal<1500||a.nutrition.kcal<a.nutrition.bmr||!Array.isArray(a.nutrition.g)))throw Error();
    if (!confirm(S.replace)) return;
    if(H.has('tracker'))modules.tracker.clearUndo();
    const old = keys.map(k => get(k));
    a.safety = null;
    if (!keys.every(k => set(k,a[k]))) {
      keys.forEach((k,i) => set(k,old[i]));
      throw Error();
    }
    config();
    render();
  } catch { toast(S.invalid); }
}
function settings() {
  const f = block('card',el('h1',{},S.settings));
  const b = H.settings;
  const u = choose(f,S.units,S.systems,+imp());
  const w = choose(f,S.week,S.days,b.weekStart===0?1:0);
  const c = choose(f,S.accent,S.colours,themes.indexOf(b.accent));
  const options = ['sound','vibration','weight'].map(k => check(f,S[k],b[k]));
  const input = el('input',{type:'file',accept:'.json,application/json'});
  input.onchange = () => { restore(input.files[0]); input.value=''; };
  f.append(btn(S.save,() => {
    const ok = set('settings',{...b,units:u.selectedIndex?'imperial':'metric',
      weekStart:1-w.selectedIndex,accent:themes[c.selectedIndex],
      sound:options[0].checked,vibration:options[1].checked,weight:options[2].checked});
    config();
    toast(ok?S.saved:S.volatile);
  },'ha-button-primary'),btn(S.review,() => {
    H.store.remove('safety'); render();
  }),btn(S.backup,backup),el('label',{class:'ha-field'},[S.restore,input]),
  btn(S.reset,() => {
    if (confirm(S.erase)) {
      if(H.has('tracker'))modules.tracker.clearUndo();
      keys.forEach(k => H.store.remove(k));
      config(); render();
    }
  },'ha-button-danger'));
  view.append(f);
}
const D=window.HA_DATA;
const E=(tag,children=[],cls='')=>el(tag,{class:cls},[children].flat(5).filter(x=>x!=null&&x!==false));
const box=(...x)=>E('div',x,'stack'),row=(...x)=>E('div',x,'row'),panel=(...x)=>E('section',x,'ha-card');
const title=t=>E('h1',t),head=t=>E('h2',t),sub=t=>E('small',t),tag=t=>E('span',t,'tag');
const link=(t,url,cls='cta')=>el('a',{href:url,class:cls},t);
const button=(t,fn,primary=false)=>el('button',{type:'button',onclick:fn,class:primary?'primary':''},t);
const field=(label,input)=>E('label',[label,input]);
const num=(v,min=0,max=9999,step='any')=>el('input',{type:'number',value:v,min,max,step,required:true});
const select=(arr,v)=>el('select',{},arr.map((t,i)=>el('option',{value:i,selected:i===v},t)));
const fold=(t,...x)=>E('details',[E('summary',t),box(...x)]);
const fmt=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const today=()=>fmt(new Date()),add=(s,i)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+i);return fmt(d)};
const week=s=>add(s,-((new Date(s+'T12:00').getDay()-H.settings.weekStart+7)%7));
const evidence=(why,modify,level='Coaching practice')=>fold('Why it works',tag(level),why,sub(modify),link('Sources','#sources'));
const stop=()=>block('notice',S.stop);
const form=(content,fn,label='Save')=>el('form',{onsubmit:e=>{e.preventDefault();fn()}},[content,el('button',{class:'primary'},label)]);
const toolkit={E,box,row,panel,title,head,sub,tag,link,button,field,num,select,fold,today,add,week,evidence,stop,form,check,get,set,el,toast,imp,view,S,D};
Object.assign(H.ui,toolkit);

const menu = $('menu'), trigger = $('menu-button');
function toggle(open) {
  menu.hidden = $('overlay').hidden = !open;
  for(const n of document.querySelectorAll('header,main,body>nav'))n.inert=open;
  trigger.setAttribute('aria-expanded',String(open));
  document.body.classList.toggle('is-locked',open);
  (open?$('menu-close'):trigger).focus();
}
trigger.onclick = () => toggle(true);
$('menu-close').onclick = $('overlay').onclick = () => toggle(false);
menu.onclick = e => { if (e.target.closest('a')) toggle(false); };
menu.onkeydown = e => {
  if (e.key==='Escape') toggle(false);
  if (e.key!=='Tab') return;
  const items = menu.querySelectorAll('button,a');
  const first = items[0], last = items[items.length-1];
  if (e.shiftKey && e.target===first || !e.shiftKey && e.target===last) {
    e.preventDefault();
    (e.shiftKey?last:first).focus();
  }
};
const pages = {install:S.help,privacy:S.private,safety:S.stop,about:S.info,glossary:S.terms};
function render() {
  if (!menu.hidden) toggle(false);
  const [route,...args] = (location.hash.slice(1) || 'today').split('/');
  if (route==='main-content') return;
  view.replaceChildren();
  document.querySelectorAll('[data-route]').forEach(n => {
    const active = n.dataset.route===route;
    n.classList.toggle('is-active',active);
    if (active) n.setAttribute('aria-current','page');
    else n.removeAttribute('aria-current');
  });
  if(H.modules.timer) H.modules.timer.cleanup();
  const status = get('safety');
  if (Object.prototype.hasOwnProperty.call(pages,route)) view.append(card(S[route],pages[route]));
  else if (!status || status.adult!==true || status.flagged && !status.ack) onboarding();
  else if (route==='settings') settings();
  else {
    if (status.flagged) view.append(block('notice ha-notice-warning',S.caution));
    
    try {
      if (H.has('views')) modules.views.render(route,args,view);
      else view.append(missing(['today','plan','library','progress','fuel','sources']
        .includes(route)?S[route]:S.comingSoon));
    } catch (err) { console.error(err); view.append(missing()); }
  }
  document.getElementById('main-content').focus({preventScroll:true});
  window.scrollTo(0,0);
}
H.router = {render, go(route,params=[]) {
  const hash = '#'+[route].concat(params).map(encodeURIComponent).join('/');
  if (location.hash===hash) render(); else location.hash=hash;
}};
window.addEventListener('hashchange',render);
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(a&&location.hash===a.hash){e.preventDefault();render()}
});
document.addEventListener('DOMContentLoaded',render);
function online() { $('offline').hidden = navigator.onLine; }
window.addEventListener('online',online);
window.addEventListener('offline',online);
online();
if ('serviceWorker' in navigator) {
  const sw = navigator.serviceWorker;
  let reload = false;
  sw.addEventListener('controllerchange',() => {
    if (reload) location.reload();
  });
  sw.register('./sw.js').then(reg => {
    function show(worker) {
      if (!worker || !sw.controller) return;
      $('update').hidden = false;
      $('update-button').onclick = () => {
        reload = true;
        worker.postMessage('ACTIVATE');
      };
    }
    show(reg.waiting);
    reg.onupdatefound = () => {
      const w = reg.installing;
      if (w) w.onstatechange = () => { if (w.state==='installed') show(w); };
    };
  }).catch(() => warn(S.unavailable));
} else warn(S.unavailable);
})();
