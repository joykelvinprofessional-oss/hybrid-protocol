(() => {
'use strict';
const H=window.HA;if(!H)return;
const {E,box,row,panel,title,head,sub,tag,link,button,field,num,select,fold,today,add,week,evidence,stop,form,check,get,set,el,toast,imp,view,S,D}=H.ui;
D.splits={
 'Full body':[[0,7,10,3,14,20],[1,8,11,4,16,18],[0,7,10,5,6,21]],
 'Upper / lower':[[7,11,8,10,14,16],[0,3,1,6,20],[8,10,13,11,15,18],[1,4,5,6,21]],
 'Push / pull / legs':[[7,8,13,14,18],[10,11,15,16,17],[0,3,1,6,20],[8,7,14,19],[11,10,12,16],[1,4,5,6,21]],
 'Arms & delts':[[7,10,14,16],[0,3,6,20],[13,15,17,18],[8,11,14,16],[1,5,4,21],[14,15,16,19]],
 'Hybrid 2–3':[[0,7,10,3,20],[1,8,11,4,18],[0,10,7,5,14]]
};
D.emphasis=['Balanced','Upper body','Lower body and glutes','Arms and shoulders','Back and chest'];
D.ramp='Raise your temperature with easy movement. Activate and mobilise with supported squats, easy reaches and hinges. Practise light sets before loading.';
D.lift=(p,w,i,m,scale,accessory=false)=>{
 const split=Object.values(D.splits)[p.split], order=accessory?[14,15,16,18,20]:split[i%split.length];
 let left=m-4, result=[];
 for(const g of order){
 const pool=D.exercises.filter(x=>x.group===g && x.level<=p.levels[1] &&
  ['GRBDK','DB','BR'][p.gear].includes(x.equipment) && !x.avoid.some(a=>p.limits.includes(a)));
 const preferred={0:'Back squat',3:'Barbell Romanian deadlift',7:'Bench press',8:'Incline DB press',10:'Chest-supported row',11:'Lat pulldown',13:'Overhead press',14:'DB lateral raise',16:'DB curl',18:'Rope pushdown'};
 const x=pool.find(v=>v.name===preferred[g])||pool[pool.length-1]; if(!x)continue;
 const focus=[[],[7,8,10,11,13],[0,1,3,4,5],[14,15,16,18],[7,8,10,11]][p.focus].includes(g);
 const big=[0,1,3,7,8,10,11,13].includes(g), cost=big?4:2.5;
 const sets=Math.min(Math.floor(left/cost),Math.max(1,Math.round((2+Number(p.levels[1]>0)+Number(focus)+Number(w>=4&&g===order[0]&&i===0&&!accessory))*scale)));
 if(sets<1)continue;
 left-=sets*cost;
 result.push({id:x.id,name:x.name,sets,reps:/hold|plank|carry|march/i.test(x.name)?'20–30 s':big?'6–10':'10–15',rest:big?150:90});
 }
 return result;
};
D.strengthGuide='Use a comfortable full range and lower for about two seconds. Keep 1–3 reps in reserve. When all sets reach the top twice, add the smallest load. Aim for two exposures per muscle. Beginners can start near 6–10 weekly sets, others around 10–20 as tolerated. These are guides. Reduce volume every fourth week. Optional 5 min finisher if time remains: alternate easy marching and calf raises.';
})();
