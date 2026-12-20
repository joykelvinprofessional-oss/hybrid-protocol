(() => {
'use strict';
const H=window.HA;if(!H)return;
const {E,box,row,panel,title,head,sub,tag,link,button,field,num,select,fold,today,add,week,evidence,stop,form,check,get,set,el,toast,imp,view,S,D}=H.ui;
let end=()=>{};
function play(steps,type,go=''){
 end();
 const screen=box(),name=head(''),time=E('strong'),info=tag(''),pause=button('Pause',toggle);
 screen.className='stack clock';screen.setAttribute('role','dialog');screen.setAttribute('aria-label','Session timer');
 let i=0,limit=Date.now()+steps[0][1]*1000,left=null,lock,ac,closed=false;
 const visual=E('div',[],'visual'),next=E('div',[],'next'),progress=el('progress',{max:steps.length,'aria-label':'Session progress'});let shown=-1,stage;
 const full=steps.reduce((a,x)=>a+x[1],0);
 try{if(H.settings.sound)ac=new (window.AudioContext||window.webkitAudioContext)()}catch{}
 async function wake(){try{const w=await navigator.wakeLock.request('screen');if(closed)w.release();else lock=w}catch{}}
 function cue(){
 try{if(H.settings.vibration&&navigator.vibrate)navigator.vibrate(90);
 if(ac){let o=ac.createOscillator(),g=ac.createGain();g.gain.value=.08;o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.12)}}catch{}
 }
 function toggle(){if(left===null){left=Math.max(0,limit-Date.now());pause.textContent='Resume'}else{limit=Date.now()+left;left=null;pause.textContent='Pause'}if(stage)stage.freeze(left!==null)}
 function tick(){
 if(closed)return;
 let prev=i;
 while(left===null&&Date.now()>=limit){
 if(++i===steps.length){cue();end();if(type==='prep'){toast('Warm-up complete. Begin your session when ready.');return}H.router.go('log',[type,go||'new',Math.ceil(full/60)]);return}
 limit+=steps[i][1]*1000;
 }
 if(i!==prev)cue();
 if(shown!==i){
 shown=i;
 const n=steps[i][0],following=steps[i+1]?.[0],studio=H.studio;
 stage=studio.indexOf(n)>=0?studio.demo(n):null;
 visual.replaceChildren(...(stage?[stage,sub(studio.cues[n]||'Move comfortably. Switch sides halfway where needed.')]:[]));
 next.replaceChildren(...(following?[...(studio.indexOf(following)>=0?[studio.thumb(following)]:[]),E('span',[tag('Up next'),E('div',following+' · '+steps[i+1][1]+'s')])]:[tag('Final movement')]));
 }
 progress.value=i+1-Math.max(0,left===null?limit-Date.now():left)/(steps[i][1]*1000);
 const s=Math.max(0,Math.ceil((left===null?limit-Date.now():left)/1000));
 info.textContent=(i+1)+' / '+steps.length;
 name.textContent=steps[i][0];time.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
 }
 const id=setInterval(tick,200);
 end=()=>{closed=true;clearInterval(id);screen.remove();if(lock)lock.release().catch(()=>{});if(ac)ac.close().catch(()=>{});end=()=>{}};
 screen.append(progress,info,name,visual,time,row(pause,button('Skip',()=>{left=null;pause.textContent='Pause';limit=Date.now();tick()})),next,button('End session',()=>end()));
 document.body.append(screen);pause.focus();wake();tick();
}
function run(c,id){
 const steps=[['Warm up · march and rehearse',120]],limit=(c.min-3)*60;
 let n=0,s=0;
 while(s<limit){
 const m=c.moves[n%c.moves.length],a=Math.min(c.work,limit-s);
 steps.push([m.name+' · round '+(1+Math.floor(n/4)),a]);s+=a;
 if(s<limit){const b=Math.min(c.rest,limit-s);steps.push(['Recover',b]);s+=b}n++;
 }
 steps.push(['Walk and cool down',60]);play(steps,'hiit',id);
}
function ui(){
 const mode=select(['Bodyweight','Weights'],0),level=select(S.levels,get('profile').levels[3]),mins=select(['10','20','30','45'],1),focus=select(['Full body','Legs','Upper','Core','Cardio'],0),impact=select(['Quiet','Normal'],0),fmt=select(D.formats,3),out=box();
 function show(c){
 if(c.l===0) c.moves=c.moves.map(m=>({...m,name:m.regression}));
 if(c.moves.some(m=>m.name==='Kettlebell swing'))c.moves=c.moves.map(m=>m.name==='Kettlebell swing'?{...m,name:'DB hip hinge'}:m);
 if(c.l>1&&!get('safety').experienced)return toast('Confirm advanced training in Settings first.');
 out.replaceChildren(head(D.formats[c.fmt]),tag(c.work+' s work · '+c.rest+' s rest · '+c.min+' min'),
 ['Timed rounds','Do 4–8 reps each minute, then rest.','Count smooth reps in each work window.','Alternate work and recovery.','Alternate work and recovery.','Alternate work and recovery.','Start at 2 reps and add one per round.','Accumulate 20 reps per move across work windows.'][c.fmt],
 ...c.moves.map(m=>box(m.name,sub('Scale • '+m.regression+' · '+m.progression))),
 sub('Includes 2 min preparation and 1 min cool-down. Begin with 0–1 hard circuits weekly, experienced athletes up to 2. Timing scales down at lower levels. These formats adapt the original protocols.'),
 button('Start timer',()=>run(c),true));out.scrollIntoView();
 }
 return box(form(box(row(field('Mode',mode),field('Level',level)),row(field('Minutes',mins),field('Focus',focus)),field('Impact',impact),field('Format',fmt)),()=>{
 const c=D.circuit(mode.selectedIndex,level.selectedIndex,+mins.selectedOptions[0].textContent,focus.selectedIndex,!impact.selectedIndex,fmt.selectedIndex,Math.floor(Math.random()*9));show(c)
 },'Generate circuit'),out,fold('24 ready circuits',...D.circuits.map(c=>button(S.levels[c.l]+' · '+(c.mode?'Weights':'Bodyweight')+' · '+c.min+' min',()=>show(c)))),
 fold('Movement index',...D.moves.map(x=>sub(x.name+' / '+x.weighted+' → '+x.regression))),
 evidence('Timed bouts alternate the main movement demands and planned recovery. Tabata-style intervals differ from the original study.','Joints can still overlap. Use familiar exercises and skip painful movements. Avoid ballistic lifts without coaching.'));
}
H.register('timer',{play,run,ui,cleanup:()=>end()});
})();
