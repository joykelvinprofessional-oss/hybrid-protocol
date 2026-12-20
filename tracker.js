(() => {
'use strict';
const H=window.HA;if(!H)return;
const {E,box,row,panel,title,head,sub,tag,link,button,field,num,select,fold,today,add,week,evidence,stop,form,check,get,set,el,toast,imp,view,S,D}=H.ui;
const types={strength:'Strength',run:'Run',hiit:'HIIT',flex:'Mobility',hyrox:'HYROX-style',wellness:'Wellness'};
const logs=()=>get('logs')||[];
let undo=null;
const ids=()=>Date.now()+'-'+Math.random().toString(36).slice(2,7);
function editor([type,id,duration]){
 if(!Object.keys(types).includes(type))return box(title('Log activity'),...Object.entries(types).map(([k,t])=>link(t,'#log/'+k)));
 const list=logs(),plan=get('plan'),old=list.find(x=>x.id===id)||{},session=plan&&plan.sessions.find(x=>x.id===(old.session||id));
 const date=el('input',{type:'date',required:true,value:old.date||today(),max:today()});
 const ui=box(field('Date',date)),fields={},addN=(k,t,v,min,max,step='any')=>{
 const n=num(old[k]==null?v:old[k],min,max,step);fields[k]=n;ui.append(field(t,n));return n};
 if(type!=='wellness'){
 addN('min','Minutes (decimal)',duration||30,.1,1440);
 addN('rpe','Effort · 1–10',5,1,10,1);
 }
 const rows=[],stations=[],notes=el('textarea',{maxlength:1800},old.notes||''),name=el('input',{maxlength:100,value:old.name||(session?session.name:types[type])});
 ui.append(field('Session name',name));
 if(type==='run'){
 if(!old.id)ui.append(fold('Guided warm-up',H.studio.choose(({long:'Long',tempo:'Tempo',speed:'Intervals'})[session?.k])));
 const km=addN('km',imp()?'Miles':'Kilometres',5,.01,500);
 if(imp())km.value=(km.value/1.609344).toFixed(4);
 addN('hr','Average heart rate · optional','',30,250,1).required=false;
 }
 if(type==='hiit')addN('rounds','Rounds',1,0,500,1);
 if(type==='flex')ui.append(sub('Any checked skill steps will be saved as a snapshot in this log.'));
 if(type==='hyrox')D.stations.forEach(([n],i)=>{const v=num((old.times||[])[i]||0,0,3600);stations.push(v);ui.append(field(n+' · seconds',v))});
 if(type==='wellness'){
 for(const [k,t] of [['sleep','Sleep quality'],['energy','Energy'],['soreness','Soreness']])addN(k,t+' · 1–5',3,1,5,1);
 if(H.settings.weight){const wt=addN('weight',imp()?'Weight · lb':'Weight · kg','',1,1000);wt.required=false;if(imp()&&old.weight)wt.value=(old.weight*2.20462262).toFixed(2);
 addN('waist','Waist · cm','',20,300).required=false}
 }
 if(type==='strength'){
 const setBox=box(),dl=el('datalist',{id:'exercises'},D.exercises.map(x=>el('option',{value:x.name})));
 function plus(x={}){
 const ex=el('input',{list:'exercises',required:true,maxlength:100,value:x.name||''}),kg=num(+((x.kg||0)*(imp()?2.20462262:1)).toFixed(2),0,2000),reps=num(x.reps||8,1,999,1),rir=num(x.rir==null?2:x.rir,0,10,1);
 const preview=box();
 const refreshDemo=()=>{const m=D.exercises.find(a=>a.name.toLowerCase()===ex.value.trim().toLowerCase());preview.replaceChildren(...(m?[fold('View movement',H.studio.demo(m.name),sub(m.cues[0]))]:[]))};
 ex.addEventListener('input',refreshDemo);refreshDemo();
 const wrap=panel(field('Exercise',ex),preview,row(field(imp()?'lb':'kg',kg),field('Reps',reps),field('RIR',rir)),
 row(button('Repeat set',()=>plus({name:ex.value,kg:kg.value/(imp()?2.20462262:1),reps:reps.value,rir:rir.value})),button('Remove',()=>wrap.remove())));
 rows.push(()=>wrap.parentNode?{name:ex.value.trim(),kg:+kg.value/(imp()?2.20462262:1),reps:+reps.value,rir:+rir.value}:null);
 setBox.append(wrap);
 }
 const rest=E('strong','Rest between sets'),watch=box();let timer;
 const start=seconds=>{clearInterval(timer);const end=Date.now()+seconds*1000;
 function refresh(){const left=Math.max(0,Math.ceil((end-Date.now())/1000));rest.textContent=left?'Rest · '+left+'s':'Ready for the next set';if(!left||!watch.isConnected)clearInterval(timer)}
 timer=setInterval(refresh,250);refresh()};
 watch.append(rest,row(...[60,90,150,180].map(n=>button(n+'s',()=>start(n)))));
 watch.className='rest stack';ui.append(watch);
 ui.append(sub('One row per set. Use total external load. For holds log 1 rep and note seconds below.'),dl,setBox,button('+ Add set',()=>plus()));
 if(old.sets)old.sets.forEach(plus);else if(session)session.lifts.forEach(x=>{for(let i=0;i<x.sets;i++)plus({name:x.name,reps:x.reps.endsWith('s')&&x.reps.includes(' s')?1:parseInt(x.reps)})});else plus();
 }
 ui.append(field('Notes',notes));
 return box(title(types[type]),form(ui,()=>{
 const x={schema:1,id:old.id||ids(),date:date.value,name:name.value.trim()||types[type],type,notes:notes.value};
 for(const [k,n] of Object.entries(fields))if(n.value!=='')x[k]=+n.value;
 if(x.km&&imp())x.km*=1.609344;
 if(x.weight&&imp())x.weight/=2.20462262;
 if(rows.length){x.sets=rows.map(f=>f()).filter(Boolean);if(!x.sets.length||x.sets.some(v=>!v.name))return toast('Add a complete set.')}
 if(type==='flex')x.steps=Object.values(get('skills')||{}).reduce((a,v)=>a+v.steps.filter(Boolean).length,0);
 if(stations.length)x.times=stations.map(n=>+n.value);
 undo={logs:list,plan:get('plan')};
 if(session){x.session=session.id;session.status='done';set('plan',plan)}
 set('logs',[x,...list.filter(a=>a.id!==x.id)]);H.router.go('progress');
 },'Save log'));
}
function records(list){
 const best=Object.create(null),counts={},latest=Object.create(null),runs=list.filter(x=>x.km);
 const current=week(today());
 for(const x of list)for(const s of x.sets||[]){
 const key=s.name.toLowerCase(),m=D.exercises.find(a=>a.name.toLowerCase()===key);
 if(x.date>=current&&m)counts[m.primary]=(counts[m.primary]||0)+1;
 const b=best[key]||(best[key]={load:0,reps:0,e:0,b:0,name:s.name});
 b.load=Math.max(b.load,s.kg);b.reps=Math.max(b.reps,s.reps);
 if(s.reps<=10&&!/hold|plank|carry|march/i.test(s.name)){b.e=Math.max(b.e,s.kg*(s.reps===1?1:1+s.reps/30));b.b=Math.max(b.b,s.kg*36/(37-s.reps))}
 const a=latest[key]||(latest[key]=new Map());
 a.set(x.id,Math.max(a.get(x.id)||0,(s.kg||1)*(1+s.reps/30)));
 }
 const result=box();
 if(runs.length)for(const d of [5,10])result.append(d+'K estimate · '+Math.min(...runs.map(x=>x.min*(d/x.km)**1.06)).toFixed(2)+' min (Riegel, assumes race effort)');
 for(const [key,b] of Object.entries(best)){
 const a=[...latest[key].values()];
 result.append(fold(b.name+' · '+H.units.weight(b.load)+' max',b.reps+' rep best · estimated 1RM for sets of 1–10: Epley '+H.units.weight(b.e)+' / Brzycki '+H.units.weight(b.b),
 a.length>=3&&a[0]<=a[1]&&a[1]<=a[2]?'Three sessions without improvement. Consider an easier week or swap.':'Try one more clean rep within range. Add the smallest load once all sets reach the top.'));
 }
 return panel(head('Records & next steps'),sub('Estimates use external weight only. Bodyweight movements and holds are excluded from useful 1RM comparisons.'),result,head('Weekly primary sets'),sub(get('profile').levels[1]?'Guide · 10–20 per muscle':'Guide · 6–10 per muscle'),...Object.keys(counts).map(k=>k+' · '+counts[k]));
}
function progress(){
 const list=logs().sort((a,b)=>b.date.localeCompare(a.date)),plan=get('plan'),due=plan?plan.sessions.filter(x=>x.date<=today()):[];
 const weeks=new Set(list.filter(x=>x.type!=='wellness').map(x=>week(x.date)));let n=0;
 for(let d=week(today());weeks.has(d);d=add(d,-7))n++;
 return box(title('Progress'),row(link('+ Log','#log','cta primary'),link('Send report','#report')),
 undo?button('Undo last log change',()=>{set('logs',undo.logs);set('plan',undo.plan);undo=null;H.router.render()}):null,
 panel(tag('Active weeks in a row · '+n),due.length?Math.round(due.filter(x=>x.status==='done').length*100/due.length)+'% of due sessions completed':'No sessions due yet'),
 list.length?records(list):sub('Log your first activity to start your history.'),
 H.has('charts')?H.modules.charts.charts(list,today(),4,due):H.ui.missing(),
 head('History'),...list.map(x=>fold(x.date+' · '+x.name,
 x.min?x.min+' min · RPE '+x.rpe:'Wellness',x.km?H.units.distance(x.km)+' · '+H.units.pace(x.min*60/x.km):'',x.notes,
 ...['hr','rounds','sleep','soreness','energy','steps'].filter(k=>x[k]!=null).map(k=>sub(k+' · '+x[k])),
 x.times?sub('Station seconds · '+x.times.join(' / ')):null,
 H.settings.weight&&x.weight?H.units.weight(x.weight):null,H.settings.weight&&x.waist?x.waist+' cm':null,
 ...(x.sets||[]).map(s=>sub(s.name+' · '+H.units.weight(s.kg)+' × '+s.reps+' · RIR '+s.rir)),
 row(link('Edit','#log/'+x.type+'/'+x.id),button('Delete',()=>{
 if(!confirm('Delete this log?'))return;
 undo={logs:list,plan:get('plan')};
 const remaining=list.filter(v=>v!==x);
 if(plan&&x.session&&!remaining.some(v=>v.session===x.session)){const a=plan.sessions.find(v=>v.id===x.session);if(a)a.status='planned';set('plan',plan)}
 set('logs',remaining);H.router.render();
 })))));
}
H.register('tracker',{editor,progress,logs,clearUndo:()=>{undo=null}});
})();
