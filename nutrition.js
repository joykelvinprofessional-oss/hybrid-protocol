(() => {
'use strict';
const H=window.HA;if(!H)return;
const {E,box,row,panel,title,head,sub,tag,link,button,field,num,select,fold,today,add,week,evidence,stop,form,check,get,set,el,toast,imp,view,S,D}=H.ui;
H.register('nutrition',{ui(){
 const a=num('',18,100,1),h=num('',imp()?48:120,imp()?94:240),kg=num('',imp()?77:35,imp()?660:300),fat=num('',5,65);fat.required=false;
 const sex=select(['Female coefficient','Male coefficient'],0),goal=select(['Maintain','Reduce 10%','Reduce 15%','Reduce 20%','Gain 5%','Gain 10%'],0);
 const gates=box(head('Before calculating')),checks=['Under 18','Pregnant or breastfeeding','Diabetes','Kidney disease','History of an eating disorder','None apply'].map(t=>check(gates,t));
 const saved=get('nutrition'),result=box(),fields=box(field('Age',a),field('Equation',sex),row(field(imp()?'Height · inches':'Height · cm',h),field(imp()?'Weight · lb':'Weight · kg',kg)),field('Body fat % · optional',fat),field('Goal',goal),sub('Weight here is for calculation only. Saving stores targets, not your inputs.'));
 function draw(x){
 result.replaceChildren(panel(tag('Daily estimate'),title(x.kcal+' kcal'),'BMR '+x.bmr+' · maintenance '+x.tdee+' kcal',
 ...['Protein','Fat','Carbs'].map((k,i)=>k+' · '+x.g[i]+' g · '+x.g[i]*(i===1?9:4)+' kcal'),sub(x.msg),button('Save targets',()=>{if(set('nutrition',x))toast(S.saved)})));
 }
 const calc=form(fields,()=>{
 if(!allowed())return;
 const mass=kg.value/(imp()?2.20462262:1),cm=h.value*(imp()?2.54:1);
 const b=fat.value?370+21.6*mass*(1-fat.value/100):10*mass+6.25*cm-5*a.value+(sex.selectedIndex?5:-161);
 const plan=get('plan'),sessions=plan?plan.sessions.filter(s=>s.date>=today()&&s.date<add(today(),7)&&s.status!=='skip'):[];
 const minutes=sessions.reduce((a,s)=>a+s.min,0);
 const energy=sessions.reduce((a,s)=>a+s.min*(s.hard?6:s.type==='flex'?1.5:3.5)*mass/60,0)/7;
 const tdee=Math.round(1.35*b+energy),factor=[1,.9,.85,.8,1.05,1.10][goal.selectedIndex];
 const kcal=Math.round(tdee*factor);
 if(b<700||kcal<Math.max(1500,b)||kcal>8000||mass/cm/cm*10000<18.5){
 result.replaceChildren('Check inputs and speak to a dietitian for an individual target.');return}
 const p=Math.round(mass*1.8),f=Math.round(kcal*.28/9),c=Math.round((kcal-4*p-9*f)/4);
 if(c<mass&&factor<1)return result.replaceChildren('Low carbohydrate availability. Try maintenance and seek individual advice.');
 draw({schema:1,kcal,bmr:Math.round(b),tdee,g:[p,f,c],msg:minutes+' planned minutes in the next 7 days. '+(!minutes?'No exercise allowance included. ':'')+(factor<=.85||factor<1&&minutes>240?'This deficit may compromise recovery. Consider maintenance. ':'')+'Protein range '+Math.round(1.4*mass)+'–'+Math.round(2.2*mass)+' g. Shift some carbs to training days if helpful.'});
 },'Calculate daily targets');
 const note=box(),allowed=()=>checks[5].checked&&!checks.slice(0,5).some(n=>n.checked);
 function gate(e){
 if(e&&e.target===checks[5]&&checks[5].checked)checks.slice(0,5).forEach(n=>n.checked=false);
 const blocked=checks.slice(0,5).some(n=>n.checked);
 if(blocked)checks[5].checked=false;
 calc.hidden=!allowed();result.replaceChildren();
 note.textContent=blocked?'Speak to a doctor or dietitian before using the calculator.':'';
 if(allowed()&&saved&&Array.isArray(saved.g))draw(saved);
 }
 gates.onchange=gate;gate();
 return box(title('Fuel'),panel(gates,note,calc,result),fold('How the estimate works','Mifflin–St Jeor: 10 × kg + 6.25 × cm − 5 × age + 5 or −161. With body fat: 370 + 21.6 × lean kg. Maintenance ≈ BMR × 1.35 plus planned hours × kg × estimated effort (1.5–6 net METs) averaged over 7 days. These assumptions can be wrong. Protein 1.8 g/kg, fat 28%, remaining energy as carbs.'),
 head('Guides'),...D.guides.map(([t,b,w,m,l])=>fold(t,b,evidence(w,m,l))));
}});
})();
