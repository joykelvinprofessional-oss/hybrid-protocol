(() => {
'use strict';
const H=window.HA;if(!H)return;
const {E,box,row,panel,title,head,sub,tag,link,button,field,num,select,fold,today,add,week,evidence,stop,form,check,get,set,el,toast,imp,view,S,D}=H.ui;
D.zones=[
['Easy','2–4','60–75','Talk in sentences. Walk as needed.'],
['Long','3–4','65–78','Stay relaxed throughout.'],
['Steady','5','75–82','Controlled short sentences.'],
['Tempo','6–7','82–90','Brief phrases. Ease off before straining.'],
['Intervals','8','90–95','Hard but repeatable. Heart rate lags.'],
['Repetitions','8','—','10–30 seconds quick with full recovery.'],
['Strides','7','—','Relaxed acceleration for 15–20 seconds.'],
['Hills','6–8','—','Short steps uphill. Walk down.']];
function score(m,t){
 const v=m/t;
 return (-4.6+.182258*v+.000104*v*v)/(.8+.1894393*Math.exp(-.012778*t)+.2989558*Math.exp(-.1932605*t));
}
function predict(s,m){
 let a=1,b=600;
 for(let i=0;i<60;i++){let t=(a+b)/2;if(score(m,t)>s)a=t;else b=t}
 return (a+b)/2;
}
D.score=score;D.predict=predict;
D.running=()=>{
 const dist=num(imp()?3.107:5,.5,50),minutes=num(25,2,500),age=num('',18,100,1),out=box();
 const calc=form(box(field(imp()?'Race miles':'Race kilometres',dist),field('Race time · decimal minutes',minutes),field('Age',age)),()=>{
 const m=+dist.value*(imp()?1609.344:1000),t=+minutes.value,s=score(m,t),max=208-.7*age.value;
 if(m/t<40||m/t>420)return toast('Check the distance and time.');
 const valid=s>=15&&s<=90, time=d=>valid?predict(s,d):t*Math.pow(d/m,1.06);
 const clock=n=>Math.floor(Math.round(n*60)/60)+':'+String(Math.round(n*60)%60).padStart(2,'0');
 out.replaceChildren(head(valid?'VDOT '+s.toFixed(1):'Riegel estimate'),
 '5K '+clock(time(5000))+' · 10K '+clock(time(10000)),
 sub('Tanaka estimate '+Math.round(max)+' bpm (roughly ±10 or more). Use effort first.'),
 ...D.zones.map(([z,r,h,c],i)=>{
 const range=[[1.24,1.48],[1.23,1.45],[1.15,1.23],[1.05,1.11],[.96,1.02],[.89,.96],[.9,1],[1.1,1.5]][i];
 return panel(head(z),range.map(k=>H.units.pace(time(5000)*12*k)).join(' – '),
 'RPE '+r+' · '+(h==='—'?'Use effort':h+'% max HR'),c,fold(z+' warm-up',H.studio.prep(z)));
 }),sub('Race equivalents use Daniels–Gilbert, with Riegel outside the working range. Training pace bands are coaching estimates relative to 5K pace. Ignore pace on hills.'));
 },'Estimate training paces');
 return box(H.studio.choose(),head('Pace calculator'),calc,out,...[
 ['Warm-up and form','Walk then jog for 5–10 minutes. Relax your hands and land close to your centre. Avoid forcing a fixed cadence.'],
 ['Shoes, surfaces and hills','Choose comfortable shoes. Change terrain gradually. Shorten steps on climbs and descend gently.'],
 ['Heat and tired legs','Slow down or walk. Switch hard work to easy after heavy lifting. Stop if your gait changes or you feel unwell.'],
 ['Race pacing and taper','Practise breakfast and pacing. Reduce volume for 7–14 days, retain familiar short efforts. Start conservatively.'],
 ['Shin, knee or Achilles symptoms','Stop for sharp pain, focal bone pain, swelling or limping. Seek assessment if pain persists or returns.'],
 ['Training balance','Keep most minutes conversational. Around 80% easy is a guide for experienced runners. Start with walk breaks. Strides can fit two easy runs each week if fresh.']
 ].map(([t,b])=>fold(t,b)),evidence('Easy minutes build endurance. Brief faster work practises pace without racing every session.','Use run/walk if returning. Pace predictions assume similar conditions.','Moderate'));
};
})();
