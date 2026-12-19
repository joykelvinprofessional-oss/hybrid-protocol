(() => {
'use strict';
const H=window.HA;if(!H)return;
const {E,box,row,panel,title,head,sub,tag,link,button,field,num,select,fold,today,add,week,evidence,stop,form,check,get,set,el,toast,imp,view,S,D}=H.ui;
const COACH_CONTACT='';
const typesList=['strength','run','hyrox','hiit','flex','wellness'];
async function stream(bytes,Stream,limit){
 const reader=new Blob([bytes]).stream().pipeThrough(new Stream('gzip')).getReader();
 const parts=[];let n=0;
 while(true){const {done,value}=await reader.read();if(done)break;
 if((n+=value.length)>limit){await reader.cancel();throw Error('Size')}
 parts.push(value)}
 return new Uint8Array(await new Blob(parts).arrayBuffer());
}
function sum(str){
 let a=1,b=0;
 for(let i=0;i<str.length;i++){a=(a+str.charCodeAt(i))%65521;b=(b+a)%65521}
 return (b*65536+a).toString(16);
}
async function encode(x){
 let bytes=new TextEncoder().encode(JSON.stringify(x)),prefix='J';
 if(bytes.length>2000000)throw Error();
 if(window.CompressionStream&&window.DecompressionStream){bytes=await stream(bytes,CompressionStream,2000000);prefix='G'}
 let raw='';for(const b of bytes)raw+=String.fromCharCode(b);
 const body=prefix+btoa(raw).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 return 'HAR1:'+body+'.'+sum(body);
}
function validLog(x){
 const scalar=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<100000;
 const txt=v=>typeof v==='string'&&v.length<=2000;
 return x&&x.schema===1&&typesList.includes(x.type)&&/^\d{4}-\d\d-\d\d$/.test(x.date)&&
 ['name','notes','id','session'].every(k=>x[k]===undefined||txt(x[k]))&&
 ['weight','waist','energy','sleep','soreness','steps','rounds','hr','min','km','rpe'].every(k=>x[k]===undefined||scalar(x[k]))&&
 (x.sets===undefined||Array.isArray(x.sets)&&x.sets.length<1000&&x.sets.every(s=>s&&txt(s.name)&&scalar(s.kg)&&scalar(s.reps)&&scalar(s.rir)))&&
 (x.times===undefined||Array.isArray(x.times)&&x.times.length===8&&x.times.every(scalar));
}
async function decode(text){
 const m=/^HAR1:([GJ][A-Za-z0-9_-]+)\.([a-f0-9]+)$/.exec(text.trim());
 if(text.length>3000000||!m||sum(m[1])!==m[2])throw Error();
 let bytes=Uint8Array.from(atob(m[1].slice(1).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 if(m[1][0]==='G')bytes=await stream(bytes,DecompressionStream,2000000);
 const x=JSON.parse(new TextDecoder().decode(bytes));
 if(!x||x.schema!==1||typeof x.alias!=='string'||!x.alias.trim()||x.alias.length>60||
 ![4,8,12].includes(x.period)||!/^\d{4}-\d\d-\d\d$/.test(x.end)||!Number.isFinite(Date.parse(x.end))||
 !Array.isArray(x.logs)||x.logs.length>2000||!x.logs.every(validLog)||
 !Array.isArray(x.sessions)||x.sessions.length>200||!x.sessions.every(v=>v&&/^\d{4}-\d\d-\d\d$/.test(v.date)&&['planned','done','skip'].includes(v.status)))throw Error();
 return x;
}
function download(name,text){
 const a=el('a',{download:name,href:URL.createObjectURL(new Blob([text],{type:'text/plain'}))});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function ui(){
 const a=el('input',{required:true,maxlength:60}),weeks=select(['4','8','12'],0),opts=box(),out=box();
 const tr=check(opts,'Training · sessions, names, times and sets',true),well=check(opts,'Wellness · sleep, soreness and energy'),weight=check(opts,'Measurements · weight and waist'),notes=check(opts,'Include notes from selected logs');
 weight.disabled=!H.settings.weight;
 const make=form(box(field('Client alias',a),field('Weeks',weeks),opts,sub('Anyone with the code can read it. Review names and notes before sharing. Only send to a trusted coach.')),async()=>{
 const period=[4,8,12][weeks.selectedIndex],end=today(),start=add(end,1-period*7),inRange=x=>x.date>=start&&x.date<=end;
 const sessions=tr.checked&&get('plan')?get('plan').sessions.filter(inRange).map(({date,status})=>({date,status})):[];
 const logs=[];
 for(const x of (get('logs')||[]).filter(inRange)){
 const health=x.type==='wellness';
 if(health?!well.checked&&!weight.checked:!tr.checked)continue;
 const keys=health?[...(well.checked?['energy','sleep','soreness']:[]),...(weight.checked?['weight','waist']:[])]:['name','km','hr','min','rpe','sets','times','steps','rounds'];
 if(notes.checked)keys.push('notes');
 const r={schema:1,date:x.date,type:x.type};
 keys.forEach(k=>{if(x[k]!==undefined)r[k]=k==='sets'?x.sets.map(({name,reps,kg,rir})=>({name,reps,kg,rir})):x[k]});
 if(Object.keys(r).length>3)logs.push(r);
 }
 try{
 const code=await encode({schema:1,alias:a.value.trim(),period,end,logs,sessions});await decode(code);
 const txt=el('textarea',{readonly:true,'aria-label':'Report code'},code);
 out.replaceChildren(head('Ready · '+logs.length+' logs'),COACH_CONTACT||'Choose your coach manually.',txt,
 button('Share',async()=>{try{await navigator.share({text:code})}catch{toast('Use copy or download instead.')}}),
 button('Copy',async()=>{try{await navigator.clipboard.writeText(code);toast('Copied')}catch{txt.select();toast('Select Copy on your phone.')}}),
 button('Download .txt',()=>download('protocol-'+end+'.txt',code)));
 }catch{toast('Check alias and log data, or choose a shorter period.')}
 },'Prepare report');
 make.oninput=()=>out.replaceChildren();return box(title('Coach report'),make,out);
}
H.register('report',{ui,encode,decode,validLog});
})();
