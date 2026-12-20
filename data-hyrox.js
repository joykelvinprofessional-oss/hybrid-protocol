(() => {
'use strict';
const H=window.HA;if(!H)return;
const {E,box,row,panel,title,head,sub,tag,link,button,field,num,select,fold,today,add,week,evidence,stop,form,check,get,set,el,toast,imp,view,S,D}=H.ui;
D.stations=[
['SkiErg','1000 m','Start tall, hinge and drive handles down. Avoid pulling with arms alone. Practise 5 smooth pulls.','Band pulldowns'],
['Sled push','50 m','Brace with a straight line through the trunk. Avoid slipping. Practise 5 short steps.','Loaded march'],
['Sled pull','50 m','Clear the rope. Step back with soft knees. Never wrap the rope around your hand. Practise one short length.','Band rows'],
['Burpee broad jumps','80 m','Step back to plank, return and land softly. Avoid stiff knees. Rehearse step-backs.','Squat to reach'],
['Row','1000 m','Drive legs, hinge then pull. Avoid pulling early. Practise legs only first.','Seated band row'],
['Farmer carry','200 m','Balance loads and walk tall. Avoid lateral sway. Practise 10 m.','Suitcase march'],
['Sandbag lunges','100 m','Secure bag, step wide enough and align knees. Avoid slamming the rear knee. Try 4 unloaded reps.','Supported reverse lunge'],
['Wall balls','100 reps','Face a safe target and drive through legs. Avoid catching with locked elbows. Practise air squats.','Squat and reach']];
D.divisions={'Women Open':[null,102,78,null,null,16,10,4],'Men Open':[null,152,103,null,null,24,20,6],'Women Pro':[null,152,103,null,null,24,20,6],'Men Pro':[null,202,153,null,null,32,30,9]};
D.racing=()=>{
 const pick=select(Object.keys(D.divisions),0),cards=box(),pace=num(360,120,1800),trans=num(45,0,600),times=D.stations.map(()=>num(240,1,3600)),out=box();
 function draw(){
 cards.replaceChildren(...D.stations.map(([n,d,c,alt],i)=>{
 const wt=Object.values(D.divisions)[pick.selectedIndex][i];
 return fold((i+1)+' · '+n+' · '+d,wt?'Example '+H.units.weight(wt)+(i===5?' each':''):'Unweighted',c,'Alternative • '+alt,sub('Verify current rules. Scale for technique.'));}));
 }
 pick.onchange=draw;draw();
 const clock=s=>Math.floor(s/60)+'m '+Math.round(s%60)+'s';
 return box(fold('Run warm-up',H.studio.prep('Easy')),sub('Not affiliated with or endorsed by HYROX. Check the official rules. Editable examples include sled mass.'),field('Division',pick),cards,head('Split planner'),
 form(box(field('Seconds per 1 km',pace),field('Transition seconds per round',trans),...times.map((n,i)=>field(D.stations[i][0]+' · seconds',n))),()=>{
 let sum=0;const rows=times.map((n,i)=>{sum+=+pace.value + +trans.value + +n.value;return sub((i+1)+' · '+D.stations[i][0]+' · '+clock(sum))});
 out.replaceChildren(head('Finish · '+clock(sum)),...rows);
 },'Calculate 8 rounds'),out,fold('Race checklist','Check wave time, rules, shoes and kit. Practise transitions, familiar fuel and water. Start at a repeatable effort.'),
 evidence('Station practice builds technique. Short runs after stations help you judge pace under fatigue.','Use light alternatives and a coach for unfamiliar stations. Simulations are optional.'));
};
})();
