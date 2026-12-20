(() => {
'use strict';
const H=window.HA;if(!H)return;
const {E,box,row,panel,title,head,sub,tag,link,button,field,num,select,fold,today,add,week,evidence,stop,form,check,get,set,el,toast,imp,view,S,D}=H.ui;
const media=[["Chair squat",1,0,235240],["Bodyweight squat",1,235240,240276],["Dumbbell goblet squat",1,475516,225163],["Kettlebell front squat",1,700679,224213],["Back squat",1,924892,282951],["Front squat",1,1207843,271647],["Supported split squat",1,1479490,240163],["Reverse lunge",1,1719653,236101],["DB split squat",1,1955754,241393],["Goblet reverse lunge",1,2197147,215848],["DB walking lunge",1,2412995,242533],["Bulgarian split squat",1,2655528,221774],["Low step-up",1,2877302,218083],["Lateral step-up",1,3095385,240795],["DB step-up",1,3336180,217788],["Front rack step-up",1,3553968,206961],["DB lateral step-up",1,3760929,247349],["High step-up",1,4008278,181474],["Wall hip hinge",1,4189752,172632],["Band good morning",1,4362384,217992],["DB Romanian deadlift",1,4580376,236143],["Kettlebell deadlift",1,4816519,205612],["Barbell Romanian deadlift",1,5022131,262170],["Conventional deadlift",1,5284301,284685],["Glute bridge",1,5568986,270447],["Banded bridge",1,5839433,260748],["DB glute bridge",1,6100181,264052],["Marching bridge",1,6364233,318152],["Barbell hip thrust",1,6682385,287825],["Single-leg bridge",1,6970210,313472],["Heel dig hold",1,7283682,265429],["Standing band curl",1,7549111,88267],["Seated leg curl",1,7637378,108461],["Lying leg curl",1,7745839,124381],["Sliding leg curl",1,7870220,284233],["Bridge walkout",1,8154453,310904],["Supported calf raise",1,8465357,136932],["Seated calf raise",1,8602289,221497],["DB standing calf raise",1,8823786,171062],["Seated machine calf raise",1,8994848,222222],["Single-leg calf raise",1,9217070,139344],["Standing machine calf raise",1,9356414,136689],["Wall push-up",1,9493103,179708],["Incline push-up",1,9672811,334067],["DB floor press",1,10006878,194712],["Band chest press",1,10201590,87159],["Bench press",1,10288749,182248],["Push-up",1,10470997,300551],["Low to high band press",1,10771548,95052],["Incline machine press",1,10866600,97597],["Incline DB press",1,10964197,122973],["Neutral incline DB press",1,11087170,120787],["Incline bench press",1,11207957,154575],["Feet elevated push-up",1,11362532,256141],["Standing palm squeeze",1,11618673,43407],["Band fly",1,11662080,72035],["Pec deck",1,11734115,98370],["DB floor fly",1,11832485,185359],["Cable fly",1,12017844,144890],["Low cable fly",1,12162734,133679],["Seated band row",1,12296413,249465],["Standing band row",1,12545878,73161],["Short lever DB row",2,0,167950],["One-arm kettlebell row",2,167950,118468],["Chest-supported row",2,286418,152578],["Seated cable row",2,438996,175347],["Band pulldown",2,614343,93893],["Lat pulldown",2,708236,91046],["Assisted pull-up",2,799282,237143],["Chin-up",2,1036425,211515],["Pull-up",2,1247940,215180],["Weighted pull-up",2,1463120,211242],["Prone lat sweep",2,1674362,93112],["Band straight-arm pulldown",2,1767474,97162],["DB floor pullover",2,1864636,114157],["Straight-arm cable pulldown",2,1978793,99863],["Machine pullover",2,2078656,122045],["Kneeling cable pullover",2,2200701,99850],["Wall slide",2,2300551,78060],["Band shoulder press",2,2378611,105495],["Seated DB press",2,2484106,131270],["Half-kneeling kettlebell press",2,2615376,72143],["Machine shoulder press",2,2687519,100620],["Overhead press",2,2788139,130236],["Wall abduction hold",2,2918375,55343],["Lateral band raise",2,2973718,124018],["DB lateral raise",2,3097736,112491],["Machine lateral raise",2,3210227,139459],["Cable lateral raise",2,3349686,125074],["Seated lateral raise",2,3474760,140839],["Prone T raise",2,3615599,90451],["Band pull-apart",2,3706050,83078],["Chest-supported DB reverse fly",2,3789128,126708],["Reverse pec deck",2,3915836,172473],["Face pull",2,4088309,161821],["Cable rear fly",2,4250130,143331],["Self-resisted curl",2,4393461,69241],["Band curl",2,4462702,110704],["DB curl",2,4573406,99749],["Hammer kettlebell curl",2,4673155,108364],["Cable curl",2,4781519,112617],["Incline DB curl",2,4894136,109559],["Self-resisted hammer curl",2,5003695,68994],["Band hammer curl",2,5072689,112286],["Hammer curl",2,5184975,98816],["Cross-body curl",2,5283791,97619],["Rope hammer curl",2,5381410,111609],["Seated hammer curl",2,5493019,123463],["Wall triceps extension",2,5616482,181651],["Band pushdown",2,5798133,84425],["DB kickback",2,5882558,86059],["Rope pushdown",2,5968617,84593],["Overhead DB extension",2,6053210,61727],["Overhead cable extension",2,6114937,96209],["Close wall push-up",2,6211146,182280],["Close incline push-up",2,6393426,324459],["Neutral DB floor press",2,6717885,177770],["Close grip bench press",2,6895655,178161],["Assisted dip",2,7073816,187150],["Parallel bar dip",2,7260966,171296],["Heel slide",2,7432262,158841],["Dead bug",2,7591103,230044],["Knee plank",2,7821147,113192],["Forearm plank",2,7934339,189500],["Long lever plank",2,8123839,174128],["Ab wheel rollout",2,8297967,286955],["Supine knee fallout",2,8584922,140628],["Band Pallof press",2,8725550,78663],["DB suitcase march",2,8804213,100758],["Suitcase carry",2,8904971,144535],["Cable Pallof press",2,9049506,80005],["Farmer carry",2,9129511,147368],["Partial curl-up",2,9276879,166643],["Reverse crunch",2,9443522,348915],["Band crunch",2,9792437,159982],["Cable crunch",2,9952419,161668],["Hanging knee raise",2,10114087,109187],["Hanging leg raise",2,10223274,109076],["Bent-knee fold",3,0,205298],["Half split",3,205298,166824],["Seated fold",3,372122,225900],["Wide fold",3,598022,196093],["Pancake",3,794115,217943],["Low lunge",3,1012058,275729],["Half split reach",3,1287787,168961],["Long lunge",3,1456748,286390],["Supported split",3,1743138,298759],["Front split",3,2041897,306501],["Wide stance",3,2348398,166546],["Side shift",3,2514944,325020],["Frog",3,2839964,367652],["Supported straddle",3,3207616,203166],["Middle split",3,3410782,263577],["Chair squat",3,3674359,235240],["Deep squat",3,3909599,238552],["90-90 switch",3,4148151,309001],["Reclined figure four",3,4457152,88106],["Pigeon",3,4545258,216909],["King pigeon",3,4762167,261452],["Seated butterfly",3,5023619,279710],["Cradle preparation",3,5303329,309384],["Half lotus",3,5612713,275922],["Cat cow",3,5888635,133964],["Cobra",3,6022599,168659],["Upward dog",3,6191258,297575],["Bridge",3,6488833,272046],["Wheel",3,6760879,249516],["Deep backbend",3,7010395,258944],["Open book",3,7269339,167130],["Seated twist",3,7436469,309201],["Thread the needle",3,7745670,203893],["Wrist preparation",3,7949563,92028],["Wall slides",3,8041591,78512],["Puppy stretch",3,8120103,143046],["Bound arms",3,8263149,60166],["Ankle circles",3,8323315,44742],["Calf stretch",3,8368057,174449],["Knee to wall",3,8542506,163242],["Tree",3,8705748,134473],["Eagle",3,8840221,183772],["Warrior III",3,9023993,173226],["Half moon",3,9197219,195058],["Dancer",3,9392277,164126],["Standing split",3,9556403,261265],["Supported lean",3,9817668,332794],["Crow preparation",3,10150462,300628],["Crow",3,10451090,404397],["Side crow",3,10855487,398770],["Advanced arm balance",3,11254257,322551],["Dolphin",3,11576808,378484],["Headstand preparation",3,11955292,359636],["Headstand",3,12314928,130629],["Forearm stand",3,12445557,125138],["Wall handstand",3,12570695,108574],["Freestanding handstand",3,12679269,109113],["Tuck hold",3,12788382,244954],["Boat",3,13033336,392593],["Seated leg lift",3,13425929,297066],["Tuck support",3,13722995,281614],["L-sit",3,14004609,278863],["V-sit",3,14283472,286116],["Easy march",3,14569588,207646],["Leg swings",3,14777234,107372],["Arm swings",3,14884606,81381],["Easy jog",3,14965987,265477],["Walk",3,15231464,231051],["March",3,15462515,210284],["Unloaded hinges",3,15672799,195786],["Light rehearsal",3,15868585,233333],["Relaxed breathing",3,16101918,55365],["Standing fold",3,16157283,200526],["Knee lifts",3,16357809,213442],["Heel digs",3,16571251,158178],["Ankle rocks",3,16729429,214673],["Quick steps",3,16944102,194851],["Calf raises",3,17138953,151209],["Shoulder rolls",3,17290162,60449],["Shallow knee bends",3,17350611,223311]], packs=new Map(),urls=new Map();
const indexOf=n=>media.findIndex(a=>a[0]===n);
function thumb(n){
 const i=typeof n==='number'?n:indexOf(n);
 return el('span',{class:'pose','aria-hidden':'true',style:'background-position:'+i%16*100/15+'% '+Math.floor(i/16)*100/13+'%'});
}
async function clip(i){
 if(urls.has(i))return urls.get(i);
 const [,k,start,size]=media[i];
 if(!packs.has(k))packs.set(k,fetch('./motion-'+k+'.bin').then(async r=>{
 if(!r.ok)throw Error();
 const blob=await r.blob();
 if(blob.size!==media.reduce((s,a)=>s+(a[1]===k?a[3]:0),0))throw Error();
 return blob;
 }).catch(e=>{packs.delete(k);throw e}));
 const data=await packs.get(k);
 if(!urls.has(i))urls.set(i,URL.createObjectURL(data.slice(start,start+size,'image/gif')));
 return urls.get(i);
}
const reduced=()=>window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function demo(n){
 const i=typeof n==='number'?n:indexOf(n);
 if(i<0)return sub('Follow the written cues.');
 const img=el('img',{alt:media[i][0]+' movement demonstration',hidden:true}),poster=thumb(i),stage=E('div',[poster,img],'stage');
 let playing=!reduced(),visible=false,busy=false;
 const control=button('Play demo',()=>{playing=!playing;sync()});
 stage.append(control);
 async function sync(){
 if(!playing||!visible){img.hidden=true;img.removeAttribute('src');poster.hidden=false;control.textContent='▶ Play demo';return}
 if(busy)return;
 busy=true;control.textContent='Loading…';
 try{
 const url=await clip(i);
 if(visible&&playing){img.src=url;img.hidden=false;poster.hidden=true;control.textContent='Ⅱ Stop demo'}
 }catch{control.textContent='Retry demo';playing=false}
 finally{busy=false}
 }
 img.onerror=()=>{playing=false;sync();control.textContent='Retry demo'};
 if(typeof IntersectionObserver!=='undefined'){
 const obs=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();if(!stage.isConnected)obs.disconnect()});
 obs.observe(stage);
 }else{visible=true;sync()}
 stage.freeze=paused=>{if(paused){stage.resumeDemo=playing;playing=false}else playing=!!stage.resumeDemo;sync()};
 return stage;
}
function sequence(list,label){
 let pos=0;
 const spot=box(),strip=E('div',[],'strip');
 const picks=list.map((m,i)=>el('button',{type:'button','aria-label':m.name,onclick:()=>show(i)},[thumb(m.name),E('span',String(i+1).padStart(2,'0'))]));
 strip.append(...picks);
 function show(i){
 pos=i;const m=list[i],item=D.exercises.find(a=>a.id===m.id),skill=D.skills.find(a=>a.name===m.name);
 const hint=m.cue||(item?item.cues[0]:skill?skill.steps[1]:'Move smoothly within a comfortable range.');
 const nav=row(button('‹ Previous',()=>show(pos-1)),button('Next ›',()=>show(pos+1)));
 nav.children[0].disabled=!pos;nav.children[1].disabled=pos===list.length-1;
 picks.forEach((p,j)=>p.setAttribute('aria-pressed',String(j===i)));
 spot.replaceChildren(tag(label+'  /  '+(pos+1)+' of '+list.length),head(m.name),demo(m.name),m.sets?tag(m.sets+' × '+m.reps+' · '+m.rest+' s rest'):m.sec?tag(m.sec+' seconds'):nullSafe(),sub(hint),nav);
 if(strip.isConnected)strip.scrollLeft=Math.max(0,picks[pos].offsetLeft-strip.clientWidth/2+40);
 }
 show(0);return E('section',[spot,strip],'ha-card studio');
}
function nullSafe(){return E('span',[],'spacer')}
function flow(r,id){
 const steps=Array.from({length:r.min*2},(_,i)=>[r.moves[i%r.moves.length],30]);
 return box(sequence(r.moves.map(name=>({name,sec:30})),'Flow preview'),sub('Switch sides halfway for one-sided moves. Rest as needed. Keep warm-up movements dynamic.'),button('Start '+r.min+' min flow',()=>H.modules.timer.play(steps,'flex',id),true));
}
const cues={'Walk':'Start relaxed. Build to a brisk walk.','Easy march':'Swing your arms naturally. Keep your steps light.','Heel digs':'Alternate heels out front with toes lifted.','Knee lifts':'Stand tall and alternate knees at a comfortable height.','Ankle rocks':'Keep heels grounded. Move knees gently over toes.','Leg swings':'Hold support. Switch legs halfway.','Calf raises':'Rise smoothly and lower with control.','Quick steps':'Light, short steps on the spot. Stay relaxed.','Easy jog':'Run at talking pace. Walk if needed.','Shallow knee bends':'Sit back slightly with knees tracking over toes.'};
function warm(z='Easy',min){
 const fast=['Tempo','Intervals','Repetitions','Strides','Hills'].includes(z);
 min=min|| (fast?10:['Steady','Long'].includes(z)?7:5);
 const drill={Easy:'Heel digs',Long:'Calf raises',Steady:'Leg swings',Tempo:'Leg swings',Intervals:'Quick steps',Repetitions:'Quick steps',Strides:'Leg swings',Hills:'Calf raises'}[z]||'Heel digs';
 const steps=min<3?[['Walk',min*60]]:[['Walk',min>=5?60:30],['Easy march',30],[drill,30]];
 if(min>=5)steps.push([z==='Hills'?'Ankle rocks':'Knee lifts',30]);
 if(fast&&min>=8)steps.push(['Easy jog',180],[drill==='Quick steps'?'Leg swings':'Quick steps',30]);
 const left=min*60-steps.reduce((s,a)=>s+a[1],0);
 if(left>0)steps.push(['Easy jog',left]);
 return steps;
}
function prep(z='Easy',min){
 const steps=warm(z,min),duration=steps.reduce((s,x)=>s+x[1],0)/60;
 return box(sequence(steps.map(([name,sec])=>({name,sec,cue:cues[name]})),z+' · warm-up'),button('Start '+duration+' min warm-up',()=>H.modules.timer.play(steps,'prep'),true),sub('Start gently. Use walking instead of jogging as needed. Stop for pain or dizziness.'));
}
function choose(z='Easy'){
 const names=D.zones.map(x=>x[0]),pick=select(names,Math.max(0,names.indexOf(z))),out=box();
 pick.onchange=()=>out.replaceChildren(prep(names[pick.selectedIndex]));pick.onchange();
 return box(field('Warm-up by run type',pick),out);
}
H.studio={demo,thumb,flow,sequence,warm,prep,choose,cues,indexOf};

const routes=['strength','run','hyrox','flex','hiit'],labels=['Strength','Running','HYROX-style','Mobility & yoga','HIIT'];
function home(){
 const d=today(),p=get('plan'),logs=(get('logs')||[]).filter(x=>x.date>=week(d)&&x.date<=d&&x.type!=='wellness');
 const s=p&&p.sessions.find(x=>x.date===d);
 const next=p&&p.sessions.find(x=>x.date>d&&x.status==='planned');
 const stat=(v,t)=>E('div',[E('strong',v),sub(t)],'stat');
 return box(E('section',[tag(new Date().toLocaleDateString('en-IE',{weekday:'long',month:'short',day:'numeric'})),title(s?s.name:p?'Recovery day':'Your first week'),
 E('p',s?s.min+' min · '+s.phase+' · '+s.status:p?'Take a walk or try the mobility reset.':'Set your training days, choose your equipment and see your first session.'),
 link(s?'View session →':p?'See calendar →':'Build my plan →',s?'#plan/'+s.id:'#plan','cta primary')],'ha-card hero'),
 next?sub('Up next · '+next.date+' · '+next.name):null,head('This week'),
 row(stat(logs.length,'Sessions'),stat(Math.round(logs.reduce((n,x)=>n+(x.km||0),0)/(imp()?1.609344:1)*10)/10,imp()?'Miles':'Run km'),stat(Math.round(logs.reduce((n,x)=>n+x.min,0)),'Minutes')),
 row(link('+ Log activity','#log'),link('Check in','#log/wellness')),head('Quick start'),row(link('10 min reset','#library/flex'),link('Intervals','#library/hiit')),link('Browse all training','#library'));
}
function strength(id){
 const exercise=D.exercises.find(a=>a.id===id);
 if(exercise){const x=exercise;
 return box(title(x.name),tag(x.primary+' · '+x.secondary),D.gear[x.equipment]+' · '+S.levels[x.level]+' · '+x.pattern,
 demo(x.name),sub('Illustrated movement cue. Equipment and range may vary. Check your setup with a coach.'),panel(head('Set up'),...x.cues,head('Watch for'),...x.mistakes),
 fold('Scale the movement','Easier • '+x.regression,'Next option • '+x.progression,'Alternatives • '+x.substitutes.join(', ')),
 sub('Consider limitations involving '+x.avoid.join(' or ')+'. Substitutions can require different equipment.'),
 el('a',{class:'cta',target:'_blank',rel:'noreferrer noopener',href:x.demo},'Find a demo on YouTube ↗'),
 link('Log strength','#log/strength','cta primary'));
 }
 const q=el('input',{type:'search',placeholder:'Exercise or muscle'}),out=box(),g=select(['All equipment',...Object.values(D.gear)],0);
 function refresh(){
 const items=D.exercises.filter(x=>(!g.selectedIndex||Object.keys(D.gear)[g.selectedIndex-1]===x.equipment)&&(x.name+' '+x.primary+' '+x.pattern).toLowerCase().includes(q.value.toLowerCase()));
 out.replaceChildren(tag(items.length+' exercises'),...items.map(x=>link([thumb(x.name),E('span',[x.name,sub(x.primary)])],'#library/strength/'+x.id,'move')));
 }
 q.oninput=g.onchange=refresh;refresh();
 return box(fold('Programmes and progression',D.strengthGuide,D.ramp,...Object.entries(D.splits).map(([k,a])=>sub(k+' · '+a.length+' sessions in rotation')),link('Choose template','#plan/new')),
 evidence('Progressive resistance develops strength. Multiple sets provide a repeated stimulus for muscle growth.','Use support or lower loads for new movements.','Strong'),field('Search',q),field('Equipment',g),out);
}
function flex(){
 const state=get('skills')||{},done=id=>state[id]&&state[id].pass;
 const routines=D.routines.map(r=>fold(r.name+' · '+r.min+' min',flow(r)));
 const skills=D.skills.map(x=>{
 const locked=!x.prerequisites.every(done),st=state[x.id]||(state[x.id]={steps:[]}),b=box();
 if(!locked){
 const steps=x.steps.map((t,i)=>check(b,t,st.steps[i])),pass=check(b,'Pass • '+x.pass,st.pass);
 const coach=x.advanced?check(b,'My qualified teacher is supervising this step.',false):null;
 b.append(button('Save progress',()=>{
 if(pass.checked&&(!steps.every(n=>n.checked)||coach&&!coach.checked))return toast('Complete each step and supervision check first.');
 st.steps=steps.map(n=>n.checked);st.pass=pass.checked;
 if(!st.pass)for(const y of D.skills)if(y.family===x.family&&y.level>x.level)delete state[y.id];
 set('skills',state);H.router.render();
 }));
 }
 return fold([thumb(138+D.skills.indexOf(x)),E('span',x.family+' · '+x.name)],tag(locked?'Locked':st.pass?'Mastered':st.steps.some(Boolean)?'In progress':'Ready'),x.safety,demo(138+D.skills.indexOf(x)),sub('Easier • '+x.regression+' · Avoid '+x.mistakes),b,
 evidence('Supported steps let you practise control before increasing range. The pass test is a coaching guide.','Skip painful positions. Avoid end range with hypermobility.'));
 });
 return box(link('Log mobility','#log/flex'),sub('Range can improve as stretch tolerance changes. Avoid long static holds before maximal power work.'),
 evidence('Practising small ranges frequently can improve control. Comfortable short holds can increase range over time.','Avoid prolonged holds before explosive activity. Use extra caution with hypermobility.','Moderate'),sub('These illustrations simplify positions. Use qualified supervision for advanced skills and inversions.'),head('Timed routines'),...routines,head('Skill tree'),...skills);
}
function library([k,id]){
 const i=routes.indexOf(k);
 if(i<0)return box(title('Library'),E('div',labels.map((t,j)=>el('a',{class:'tile',href:'#library/'+routes[j]},[tag('0'+(j+1)+' ↗'),head(t),sub(['Compound lifts and accessories','Fitness · 5K · 10K','Stations and pacing','Skill tree and guided routines','Circuit generator and timer'][j])])),'grid'),sub('Not affiliated with or endorsed by HYROX.'));
 const body=[()=>strength(id),()=>D.running(),()=>D.racing(),flex,()=>H.modules.timer.ui()][i]();
 return box(link('← Library','#library'),title(labels[i]),stop(),body,link('Build a programme','#plan/new'));
}
function render(route,args,target){
 const m=H.modules;
 const pages={today:home,library:()=>library(args),plan:()=>m.builder.calendar(args[0]),log:()=>m.tracker.editor(args),progress:()=>m.tracker.progress(),fuel:()=>m.nutrition.ui(),report:()=>m.report.ui(),sources:()=>box(title('Sources'),tag('Reviewed · 2026-12-19'),...D.sources.map(x=>panel(x)))};
 target.append(Object.prototype.hasOwnProperty.call(pages,route)?pages[route]():H.ui.missing());
}
H.register('views',{render});
})();
