(() => {
'use strict';
const H=window.HA;if(!H)return;
const {E,box,row,panel,title,head,sub,tag,link,button,field,num,select,fold,today,add,week,evidence,stop,form,check,get,set,el,toast,imp,view,S,D}=H.ui;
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
 panel(head('Set up'),...x.cues,head('Watch for'),...x.mistakes),
 fold('Scale the movement','Easier • '+x.regression,'Next option • '+x.progression,'Alternatives • '+x.substitutes.join(', ')),
 sub('Consider limitations involving '+x.avoid.join(' or ')+'. Substitutions can require different equipment.'),
 el('a',{class:'cta',target:'_blank',rel:'noreferrer noopener',href:x.demo},'Find a demo on YouTube ↗'),
 link('Log strength','#log/strength','cta primary'));
 }
 const q=el('input',{type:'search',placeholder:'Exercise or muscle'}),out=box(),g=select(['All equipment',...Object.values(D.gear)],0);
 function refresh(){
 const items=D.exercises.filter(x=>(!g.selectedIndex||Object.keys(D.gear)[g.selectedIndex-1]===x.equipment)&&(x.name+' '+x.primary+' '+x.pattern).toLowerCase().includes(q.value.toLowerCase()));
 out.replaceChildren(tag(items.length+' exercises'),...items.map(x=>link(x.name+' · '+x.primary,'#library/strength/'+x.id)));
 }
 q.oninput=g.onchange=refresh;refresh();
 return box(fold('Programmes and progression',D.strengthGuide,D.ramp,...Object.entries(D.splits).map(([k,a])=>sub(k+' · '+a.length+' sessions in rotation')),link('Choose template','#plan/new')),
 evidence('Progressive resistance develops strength. Multiple sets provide a repeated stimulus for muscle growth.','Use support or lower loads for new movements.','Strong'),field('Search',q),field('Equipment',g),out);
}
function flex(){
 const state=get('skills')||{},done=id=>state[id]&&state[id].pass;
 const routines=D.routines.map(r=>fold(r.name+' · '+r.min+' min',r.moves.join(' → '),sub('Use comfortable short holds of 10–30 seconds with rest. Repeat the sequence until the timer ends. Keep pre-session movements dynamic.'),
 button('Start routine',()=>{
 const steps=[];for(let i=0;i<r.min*2;i++)steps.push([r.moves[i%r.moves.length],30]);H.modules.timer.play(steps,'flex');
 })));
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
 return fold(x.family+' · '+x.name,tag(locked?'Locked':st.pass?'Mastered':st.steps.some(Boolean)?'In progress':'Ready'),x.safety,sub('Easier • '+x.regression+' · Avoid '+x.mistakes),b,
 evidence('Supported steps let you practise control before increasing range. The pass test is a coaching guide.','Skip painful positions. Avoid end range with hypermobility.'));
 });
 return box(link('Log mobility','#log/flex'),sub('Range can improve as stretch tolerance changes. Avoid long static holds before maximal power work.'),
 evidence('Practising small ranges frequently can improve control. Comfortable short holds can increase range over time.','Avoid prolonged holds before explosive activity. Use extra caution with hypermobility.','Moderate'),head('Timed routines'),...routines,head('Skill tree'),...skills);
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
