(() => {
'use strict';
const H=window.HA;if(!H)return;
const {E,box,row,panel,title,head,sub,tag,link,button,field,num,select,fold,today,add,week,evidence,stop,form,check,get,set,el,toast,imp,view,S,D}=H.ui;
D.moves=[
 ['legs','knee','Chair squat|Box squat|Reverse lunge|Step-up|Split squat|Side lunge|Half squat|Squat pause|Wall sit|Lateral step-up|Squat pulse|Forward lunge'],
 ['upper','arm','Wall push-up|Incline push-up|Push-up|Shoulder tap|Prone T|Prone Y|Wall slide|Arm circles|Shadow boxing|Kneeling push-up|Scapular push-up|Bear tap'],
 ['core','trunk','Dead bug|Heel tap|Reverse crunch|Hollow tuck|Seated knee lift|Supine march|Bent knee fallout|Curl-up|Tabletop hold|Boat hold|Seated leg lift|Toe tap'],
 ['cardio','ankle','March|Step jack|Side shuffle|Fast feet|Heel dig|Grapevine|Step touch|Low skip|High knees|Skater step|Jog|Jumping jack'],
 ['legs','hip','Glute bridge|Hip hinge|Hip thrust|Single-leg bridge|Good morning|Bridge march|Clamshell|Side leg lift|Hip extension|Kickstand hinge|Donkey kick|Fire hydrant']
].flatMap(([focus,joint,list],g)=>list.split('|').map((name,i)=>({
 name,focus,joint,weighted:[
 'Goblet squat|DB box squat|DB reverse lunge|DB step-up|DB split squat|DB side lunge|DB half squat|Goblet pause squat|Light weighted wall sit|DB lateral step-up|DB thruster|DB forward lunge',
 'DB floor press|Incline DB press|DB press|DB row|Rear delt fly|DB scaption|DB press|DB curl|DB lateral raise|DB floor press|Supported DB row|Hammer curl',
 'DB dead bug|DB heel taps|Plate crunch|DB tuck hold|Seated DB hold|DB supine march|DB static hold|DB curl-up|DB tabletop hold|DB boat hold|Seated DB hold|DB toe taps',
 'Farmer carry|Suitcase carry|Front rack march|DB walk|DB heel dig|Lateral carry|DB step touch|DB march|DB knee lift|Lateral carry|Farmer march|DB walk',
 'DB bridge|DB hinge|DB hip thrust|DB bridge|DB Romanian deadlift|DB bridge hold|Banded clamshell|Banded side lift|Banded extension|Kickstand deadlift|Kettlebell swing|Banded hip rotation'][g].split('|')[i],
 low:!(g===3&&[3,7,8,10,11].includes(i)),regression:['Chair stand','Wall press','Heel slide','Slow march','Small hinge'][g],
 progression:'Add a controlled rep before adding load.'})));
D.moves.push({name:'Step-back burpee',weighted:'DB step-back to stand',joint:'whole',focus:'cardio',low:true,regression:'Hands on stable bench',progression:'Add a gentle hop if ready.'});
D.formats=['20:10 Tabata-style','EMOM','AMRAP','30:30','40:20','45:15','Ladder','Chipper'];
D.circuit=(mode,l,min,focus,quiet,fmt,seed=0)=>{
 const seq=[['knee','arm','hip','trunk'],['knee','hip','knee','hip'],['arm','trunk','arm','ankle'],['trunk','hip','trunk','arm'],['ankle','arm','ankle','hip']][focus];
 const moves=seq.map((j,i)=>{
 const pool=D.moves.filter(x=>x.joint===j&&(!quiet||x.low));const x=pool[(seed+i+l)%pool.length];
 return {...x,name:mode?x.weighted:x.name};
 });
 const [work,rest]=[[20,10],[40,20],[45,15],[30,30],[40,20],[45,15],[30,30],[40,20]][fmt];
 return {mode,l,min,focus,quiet,fmt,moves,work:l===0?20:l===1?Math.min(work,30):work,rest:l===0?40:l===1?Math.max(rest,30):rest};
};
D.circuits=S.levels.flatMap((name,l)=>[0,1].flatMap(mode=>[0,1,2].map(i=>D.circuit(mode,l,[10,20,30][i],i?i+1:0,true,[3,1,4][i],i))));
})();
