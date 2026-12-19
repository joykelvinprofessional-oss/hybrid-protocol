(() => {
'use strict';
const H=window.HA;if(!H)return;
const {E,box,row,panel,title,head,sub,tag,link,button,field,num,select,fold,today,add,week,evidence,stop,form,check,get,set,el,toast,imp,view,S,D}=H.ui;
function chart(label,labels,values,kind='line'){
 const svg=(t,attrs={},text='')=>{
 const n=document.createElementNS('http://www.w3.org/2000/svg',t);
 Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));n.textContent=text;return n};
 const root=svg('svg',{viewBox:'0 0 320 125',role:'img',class:'chart'});
 root.append(svg('title',{},label),svg('desc',{},'Chronological values. See the accompanying table.'));
 const arrays=values.map(v=>[].concat(v)),mx=Math.max(1,...arrays.map(a=>a.reduce((n,x)=>n+x,0))),width=300/values.length;
 const pts=[];
 arrays.forEach((a,i)=>{
 let y=104,x=10+(i+.5)*width;
 a.forEach((v,j)=>{
 const h=93*v/mx;y-=h;
 if(kind==='line'){if(v){pts.push(x+','+y);root.append(svg('circle',{cx:x,cy:y,r:3,fill:'var(--accent)'}))}}
 else if(kind==='heat')root.append(svg('rect',{x:10+Math.floor(i/7)*25,y:i%7*17,width:21,height:14,rx:2,fill:v?'var(--accent)':'var(--border)',opacity:v?Math.max(.5,v/mx):1}));
 else root.append(svg('rect',{x:x-width*.34,y,width:width*.68,height:h,fill:j?'var(--hot)':'var(--accent)'}));
 });
 if(kind!=='heat')root.append(svg('text',{x,y:121,fill:'currentColor','font-size':9,'text-anchor':'middle'},labels[i].slice(5)));
 });
 if(pts.length)root.append(svg('polyline',{points:pts.join(' '),fill:'none',stroke:'var(--accent)','stroke-width':2}));
 return panel(head(label),root,fold('Data table',E('table',E('tbody',arrays.map((a,i)=>E('tr',[E('th',labels[i]),E('td',a.map(v=>Number(v.toFixed(2))).join(' / '))]))))));
}
function charts(logs,end,period=4,sessions=[]){
 const dates=Array.from({length:period*7},(_,i)=>add(end,1-period*7+i)),labels=dates.filter((_,i)=>!(i%7));
 const g=labels.map(d=>logs.filter(x=>x.date>=d&&x.date<add(d,7)));
 const total=(a,fn)=>a.reduce((n,x)=>n+fn(x),0);
 const sets=a=>a.flatMap(x=>x.sets||[]);
 const out=box(chart('Activity days',dates,dates.map(d=>logs.filter(x=>x.date===d&&x.type!=='wellness').length),'heat'));
 const metric=(t,fn,k)=>{const a=g.map(fn);if(a.flat().some(Boolean))out.append(chart(t,labels,a,k))};
 metric('Done / remaining · due sessions',(_,i)=>{
 const a=sessions.filter(x=>x.date>=labels[i]&&x.date<add(labels[i],7)),n=a.filter(x=>x.status==='done').length;return [n,a.length-n]},'stack');
 metric(imp()?'Run miles':'Run km',a=>total(a,x=>x.km||0)/(imp()?1.609344:1),'bar');
 metric(imp()?'Minutes / mi':'Minutes / km',a=>total(a,x=>x.km?x.min:0)/(total(a,x=>x.km||0)||Infinity)*(imp()?1.609344:1));
 metric('Volume · '+(imp()?'lb':'kg'),a=>total(sets(a),x=>x.kg*x.reps)*(imp()?2.20462262:1),'bar');
 metric('Top estimated 1RM · '+(imp()?'lb':'kg'),a=>Math.max(0,...sets(a).filter(x=>x.reps<=10).map(x=>x.kg*(x.reps===1?1:1+x.reps/30)))*(imp()?2.20462262:1));
 for(const [k,t] of [['hiit','Circuit'],['flex','Mobility'],['hyrox','HYROX-style']])metric(t+' minutes',a=>total(a,x=>x.type===k?x.min:0),'bar');
 for(const k of ['sleep','energy','soreness','weight','waist']){
 if(['waist','weight'].includes(k)&&!H.settings.weight)continue;
 metric(k+' · weekly mean'+(k==='weight'?' (kg)':k==='waist'?' (cm)':''),a=>total(a,x=>x[k]||0)/(a.filter(x=>x[k]).length||1));
 }
 return out;
}
H.register('charts',{chart,charts});
})();
