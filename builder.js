(() => {
'use strict';
const H=window.HA;if(!H)return;
const {E,box,row,panel,title,head,sub,tag,link,button,field,num,select,fold,today,add,week,evidence,stop,form,check,get,set,el,toast,imp,view,S,D}=H.ui;
// Self checks: Mon start, no restrictions, 45 minutes, 5 available days.
// Intermediate aesthetics: 3 strength + 2 accessories, no consecutive hard days.
// Beginner running: up to 3 runs, two rest days minimum, no speed intervals.
// Intermediate race prep: station practice and weekend simulation when space allows.
const rules=['No consecutive hard days, including across week boundaries.',
'At most 2 / 3 / 4 / 5 hard days by level. One session per day prevents double-booking.',
'Protect preferred rest days. Keep at least one full rest day, two for beginners.',
'Keep quality runs away from heavy lower work. Hard days always have a buffer day.',
'Reduce every fourth week. Taper before an event. Never move missed work automatically.'];
const types={upper:'Upper strength',lift:'Full body',access:'Accessories',easy:'Easy run',long:'Long run',speed:'Intervals',tempo:'Tempo',race:'Station practice',sim:'Race rehearsal',flex:'Mobility',hiit:'Circuit'};
const hard=k=>['lift','long','speed','tempo','sim','hiit'].includes(k);
const kind=k=>({upper:'strength',lift:'strength',access:'strength',race:'hyrox',sim:'hyrox',flex:'flex',hiit:'hiit'}[k]||'run');
function build(p){
 const sessions=[],why=new Set(rules),L=p.levels,level=L[[1,1,0,3,2,0][p.goal]],cap=Math.min(p.days,level?6:5);
 let base=0,previousRun=0;
 for(let w=0;w<p.weeks;w++){
 const dates=Array.from({length:7},(_,i)=>add(p.start,w*7+i)).filter(d=>!p.rest.includes(new Date(d+'T12:00').getDay())&&(!p.event||d<p.event));
 let count=0,n=0,heavy=0;
 const down=w%4===3,peak=w>=p.weeks-3,phase=w<2?'Base':peak?'Peak':'Build';
 const regular=[
 ['lift','easy','lift','long','access','flex'],
 ['lift','lift','lift','access','access','easy'],
 ['easy','long','easy','lift','access','flex'],
 ['race','sim','lift','easy','race','flex'],
 ['flex','lift','flex','easy','access','flex'],
 ['easy','lift','easy','access','hiit','flex']
 ][p.goal].slice();
 if(p.goal===2){
 const r=['easy','long',L[0]&&w?'speed':'easy','easy','tempo','easy'].slice(0,3+L[0]);
 regular.splice(0,6,...r,'lift','access');
 }
 if(p.goal===3&&L[0]&&w>1)regular[3]=w%2?'tempo':'speed';
 if(p.goal===0&&L[0]&&w>1)regular[1]='speed';
 if(p.goal===1){
 if(p.split===1) regular.splice(0,6,'upper','lift','upper','lift','access','easy');
 if(p.split===2) regular.splice(0,6,'upper','upper','lift','upper','upper','lift');
 if(p.split===3) regular.splice(0,6,'upper','lift','upper','upper','lift','upper');
 if(p.runs&&p.minutes<45)why.add('Choose at least 45 minutes for combined accessory and easy runs.');
 }
 if(p.goal===2&&p.track===0)for(let i=0;i<regular.length;i++)if(['tempo','speed'].includes(regular[i]))regular[i]='easy';
 const wanted=regular.slice(0,cap);
 const indexed=wanted.map((k,i)=>({k,i}));
 const priority=k=>['long','sim'].includes(k)?0:hard(k)?1:2;
 indexed.sort((a,b)=>priority(a.k)-priority(b.k));
 const runCount=wanted.filter(k=>kind(k)==='run').length;
 const start=Math.min(p.minutes,[25,35,45,55][L[0]]);
 const budget=Math.max(1,runCount)*Math.min(p.minutes,Math.floor(start*1.07**base));
 let used=0;
 for(let {k,i:slot} of indexed){
 if(count>=cap||!dates.length)break;
 const weekend=['long','sim'].includes(k);
 let choices=dates.slice();
 if(weekend)choices.sort((a,b)=>Number([0,6].includes(new Date(b+'T12:00').getDay()))-Number([0,6].includes(new Date(a+'T12:00').getDay())));
 const ok=d=>!sessions.some(s=>s.hard&&(s.date===add(d,-1)||s.date===add(d,1)));
 let date=choices.find(d=>!hard(k)||heavy<level+2&&ok(d));
 if(!date){
 why.add('Limited recovery space: a hard session was replaced with easier work.');
 k=k==='lift'?'access':k==='sim'?'race':'easy';date=choices[0];
 }
 const taper=p.event?date>=add(p.event,-10):[2,3].includes(p.goal)&&w===p.weeks-1;
 if(taper&&['long','speed','tempo','sim','hiit'].includes(k))k=k==='sim'?'race':'easy';
 if((p.limits.includes('knee')&&kind(k)==='run')||(p.limits.length&&['hyrox','hiit'].includes(kind(k)))){k='flex';why.add('Mobility replaces higher-risk activity for your selected limitations. Skip uncomfortable movements.')}
 let scale=taper?.5:down?.65:1;
 const type=kind(k);
 const runBase=budget/Math.max(1,runCount);
 const runTime=runCount>1&&wanted.includes('long')?k==='long'?Math.min(p.minutes,runBase*1.25):runBase*(1-.25/(runCount-1)):runBase;
 let min=Math.floor((type==='run'?runTime:k==='access'?Math.min(35,p.minutes):k==='flex'?Math.min(30,p.minutes):p.minutes)*scale);
 if(type==='run'&&k==='long')min=Math.min(min,[40,65,85,105][L[0]]);
 if((k==='speed'||k==='tempo')&&min<24)k='easy';
 if(type==='run')used+=min;
 const combo=p.goal===1&&p.runs&&k==='access'&&p.minutes>=45&&!p.limits.includes('knee');
 const extraRun=combo?Math.floor(Math.min(20+base,p.minutes-25)*scale):0;
 if(combo)min=Math.floor(p.minutes*scale);
 const index=p.goal===1&&[1,2,3].includes(p.split)?slot:n;
 const lifts=type==='strength'?D.lift(p,w,index,min-extraRun,scale,k==='access'):[];
 if(k==='upper'&&lifts.some(v=>[0,1,3,4,5].includes(D.exercises.find(a=>a.id===v.id).group)))throw Error('Upper slot mismatch');
 if(k==='lift')n++;
 if(type==='strength'&&!lifts.length){why.add('A session was removed because no suitable strength movement fit.');continue}
 const s={id:'s'+p.start+'-'+w+'-'+count,date,week:w,type,k,min,hard:hard(k),name:types[k],lifts,status:'planned',
 phase:taper?'Taper':down?'Down week':phase,rounds:Math.max(1,Math.floor((2+Math.floor(w/2))*scale))};
 if(type==='strength'&&k!=='access')s.name=Object.keys(D.splits)[p.split]+' · '+(index+1);
 if(extraRun){s.extraRun=extraRun;s.name='Accessories + easy run'}
 if(s.hard)heavy++;
 sessions.push(s);dates.splice(dates.indexOf(date),1);count++;
 }
 const weekly=sessions.filter(a=>a.week===w&&(a.type==='run'||a.extraRun));
 const amount=a=>a.extraRun||a.min;
 const total=()=>weekly.reduce((n,a)=>n+amount(a),0);
 if(previousRun&&total()>previousRun*1.1){
 const bySize=()=>weekly.slice().sort((a,b)=>amount(b)-amount(a));
 while(total()>Math.floor(previousRun*1.1)){
 const a=bySize()[0];if(amount(a)<=5)break;
 if(a.extraRun)a.extraRun--;else a.min--;
 }
 }
 for(const a of weekly)if(a.min<24&&['speed','tempo'].includes(a.k)){a.k='easy';a.name='Easy run';a.hard=false}
 if(!down){base++;previousRun=total()}
 if(count<cap)why.add('Calendar limits reduced the available sessions.');
 }
 sessions.sort((a,b)=>a.date.localeCompare(b.date));
 return {schema:1,id:'plan-'+Date.now(),p,sessions,why:[...why]};
}
function setup(){
 const profile=get('profile'),g=select(S.goals,profile.goal),days=num(5,2,7,1),len=select(['20','30','45','60','75+'],3),weeks=num(8,4,16,1);
 const first=el('input',{type:'date',value:today(),required:true}),event=el('input',{type:'date',min:add(today(),1)});
 const track=select(['Fitness','5K','10K'],0),split=select(Object.keys(D.splits),4),focus=select(D.emphasis,0);
 const gear=select(['Full gym','Home dumbbells','Bodyweight & bands'],0);
 const checks=(t,names)=>{const a=box(head(t));return [a,names.map(x=>check(a,x))]};
 const [rest,r]=checks('Rest days',['Sun','Mon','Tue','Wed','Thu','Fri','Sat']);
 const [limits,l]=checks('Limitations',['Knee','Lower back','Shoulder','Wrist']);
 const [extras,x]=checks('Available equipment',['Rower','SkiErg','Sled']);
 const lev=S.pillars.map((t,i)=>select(S.levels,profile.levels[i]));
 const extra=box(),runs=check(extra,'Add easy runs on accessory days · Aesthetics + Hybrid 2–3, 45+ min'),adv=check(extra,S.experienced,get('safety').experienced);
 return box(title('Build a plan'),stop(),form(panel(field('Priority',g),field('Run track',track),
 row(field('Start',first),field('Event date · optional',event)),row(field('Weeks',weeks),field('Days per 7 days',days),field('Minutes',len)),
 ...lev.map((n,i)=>field(S.pillars[i],n)),field('Strength template',split),sub('Hybrid fits 2–3 gym visits. Longer splits rotate through training weeks.'),field('Emphasis',focus),field('Equipment',gear),extras,limits,rest,extra),()=>{
 const levels=lev.map(n=>n.selectedIndex);
 if(Math.max(...levels)>1&&!adv.checked)return toast('Confirm experience or select a lower level.');
 const p={goal:g.selectedIndex,levels,start:first.value,event:event.value,track:track.selectedIndex,days:+days.value,weeks:+weeks.value,minutes:[20,30,45,60,75][len.selectedIndex],gear:gear.selectedIndex,split:split.selectedIndex,focus:focus.selectedIndex,rest:r.flatMap((n,i)=>n.checked?[i]:[]),limits:l.flatMap((n,i)=>n.checked?[['knee','back','shoulder','wrist'][i]]:[]),extra:x.map(n=>n.checked),runs:runs.checked};
 if(p.rest.length===7||p.event&&(p.event<=p.start||p.event>add(p.start,p.weeks*7)))return toast('Check rest days or place the event within the plan.');
 if(p.goal===2&&(p.weeks<8||p.weeks>12))return toast('Choose 8–12 weeks for running.');
 if(p.goal===3&&![8,12,16].includes(p.weeks))return toast('Choose 8, 12 or 16 weeks.');
 if(get('plan')&&!confirm('Replace the current plan? Saved logs will stay.'))return;
 const plan=build(p);
 if(!plan.sessions.length)return toast('No sessions fit. Change availability.');
 set('profile',{...profile,levels,goal:p.goal});set('safety',{...get('safety'),experienced:adv.checked});set('plan',plan);H.router.go('plan');
 },'Create my calendar'));
}
function details(s,p){
 if(s.type==='strength')return box(H.studio.sequence(s.lifts,'Lifting session'),D.ramp,fold('Pre-lift movements',H.studio.sequence(D.routines[3].moves.map(name=>({name})),'Warm-up')),s.extraRun?panel(head('Easy run · '+s.extraRun+' min'),'Part of today’s time cap. Run at conversational effort or alternate walking and jogging. Log separately.',H.studio.prep('Easy',Math.min(5,s.extraRun)),link('Log run','#log/run/new/'+s.extraRun)):null,...s.lifts.map(x=>panel(link(x.name,'#library/strength/'+x.id),x.sets+' × '+x.reps+' · '+x.rest+' s rest')),sub(D.strengthGuide));
 if(s.type==='run'){
 const quality=['tempo','speed'].includes(s.k),pace=s.k==='tempo'?'steady tempo · RPE 6–7':p.track===2?'controlled 10K effort · RPE 7':'hard · RPE 8';
 const prep=Math.min(5,Math.floor(s.min/4)),warm=quality?10:Math.min(s.k==='long'?7:5,Math.max(1,Math.floor(s.min/3))),main=s.min-prep-warm,n=Math.min(s.rounds+1,Math.floor(main/4));
 return box(['Fitness','5K','10K'][p.track]+' · '+warm+' min warm-up included.',H.studio.prep(({speed:'Intervals',tempo:'Tempo',long:'Long'})[s.k]||'Easy',warm),head('Main run'),
 quality?n+' × (2 min '+pace+' + 2 min easy). '+(main-n*4)+' min relaxed.':main+' min '+(p.levels[0]?'conversational running, RPE 3–4. '+(s.k==='easy'&&main>15?'If fresh, include 3 × 15 s relaxed strides, walking 60 s between. Limit to two days a week.':''):'alternating 1 min jog and 1–2 min walk.'),
 prep+' min cool-down walk.',link('Training paces','#library/run'));
 }
 if(s.type==='hyrox')return box(H.studio.prep('Easy'),s.k==='sim'?tag(s.week>4?'Full order · up to 8 rounds':'Half order · up to 4 rounds'):tag('Technique · easy effort'),'Use the 5 min warm-up above. Reserve 3 min to cool down. '+(s.k==='sim'?'Alternate easy runs up to 1 km with stations. Practise 30–60 s at a scaled load initially. Stop at the time cap, even mid-round.':'Practise a light station for 60 s then walk or jog 2 min.'),
 ...D.stations.map(([name,d,c,a],i)=>{const alt=[1,2].includes(i)&&!p.extra[2]||i===0&&!p.extra[1]||i===4&&!p.extra[0]||p.gear!==0&&i>=5;return sub(alt?a+' · use an easy range':name+' · '+d+' max · '+c)}).slice(s.k==='race'&&s.week%2?4:0,s.k==='sim'&&s.week>4||s.k==='race'&&s.week%2?8:4),link('Station guide','#library/hyrox'));
 if(s.type==='hiit')return box('Up to '+s.rounds+' rounds. Warm up 2 min, alternate 20 s work and 40 s rest. Walk to cool down.',button('Start circuit',()=>H.modules.timer.run(D.circuit(0,0,Math.min(s.min,3+4*s.rounds),0,true,3),s.id)));
 return box('Easy mobility. Rotate comfortable movements with breathing breaks. Skip painful ranges.',H.studio.flow({...D.routines[0],min:s.min},s.id),link('Choose routine','#library/flex'));
}
function calendar(id){
 const plan=get('plan');
 if(!plan||id==='new')return setup();
 const {p,sessions}=plan;
 const save=()=>{set('plan',plan);H.router.render()};
 const s=sessions.find(x=>x.id===id);
 if(s){
 const d=el('input',{type:'date',value:s.date,min:add(p.start,7*s.week),max:add(p.start,7*s.week+6)});
 return box(link('← Calendar','#plan'),tag(s.date+' · '+s.min+' min · '+s.phase),title(s.name),stop(),details(s,p),
 link('Log session','#log/'+s.type+'/'+s.id+'/'+(s.min-(s.extraRun||0)),'cta primary'),row(...['done','skip','planned'].map(k=>button(k==='planned'?'Reset':k==='done'?'Mark done':'Skip',()=>{s.status=k;save()}))),
 field('Swap or move within this training week',d),button('Move or swap',()=>{
 if(!d.checkValidity()||!d.value||p.rest.includes(new Date(d.value+'T12:00').getDay())||p.event&&d.value>=p.event)return toast('Choose an available day.');
 const t=sessions.find(a=>a.date===d.value);
 if(s.status!=='planned'||t&&t.status!=='planned')return toast('Only scheduled sessions can move.');
 const old=s.date;if(t)t.date=old;s.date=d.value;
 if(sessions.some(a=>a.hard&&sessions.some(b=>b.hard&&b.date===add(a.date,1)))){
 s.date=old;if(t)t.date=d.value;return toast('Keep a recovery day between hard sessions.')}
 sessions.sort((a,b)=>a.date.localeCompare(b.date));save();
 }));
 }
 return box(title('Your plan'),stop(),link('Build a new plan','#plan/new'),fold('Why this plan?',S.goals[p.goal],...plan.why,
 'Training priority • '+S.goals[p.goal]+' · '+p.days+' days requested · '+p.minutes+' min cap. '+(p.rest.length?p.rest.length+' protected rest days. ':'')+'Optional mobility: 10 easy minutes within the session budget. Limited time can reduce maintenance work. Strength and running can coexist, but fatigue may reduce explosive power.'),
 evidence('Rest days separate demanding sessions. Easier weeks reduce accumulated fatigue.','Shorten or skip when sore. Progressions are coaching guides, not guarantees.'),
 ...Array.from({length:p.weeks},(_,w)=>{
 const list=sessions.filter(a=>a.week===w);
 const f=fold('Week '+(w+1)+' · '+add(p.start,7*w),...Array.from({length:7},(_,i)=>{
 const d=add(p.start,w*7+i),a=list.find(x=>x.date===d);
 return a?link([d,a.name,a.min+' min',a.phase,a.status].join(' · '),'#plan/'+a.id):sub(d+(p.event===d?' · Event':' · Rest'));
 }),button('Make this week easier',()=>{
 list.filter(a=>a.status==='planned'&&!a.easier).forEach(a=>{a.easier=true;a.min=Math.ceil(a.min*.7);if(a.extraRun)a.extraRun=Math.floor(a.extraRun*.7);a.hard=a.k==='lift';a.lifts.forEach(x=>x.sets=Math.max(1,Math.floor(x.sets*.7)));
 if(a.type==='run'){a.k='easy';a.name='Easy run'}if(['sim','hiit'].includes(a.k)){a.k=a.type='flex';a.name='Mobility'}});
 save();
 }));
 if(list.some(x=>x.date===today())||w===0&&today()<p.start)f.open=true;
 return f;
 }));
}
H.register('builder',{calendar,build,details});
})();
