(() => {
'use strict';
const H=window.HA;if(!H)return;
const {E,box,row,panel,title,head,sub,tag,link,button,field,num,select,fold,today,add,week,evidence,stop,form,check,get,set,el,toast,imp,view,S,D}=H.ui;
const lines=[
'Hamstrings|Bent-knee fold/Hinge with knees soft|Half split/Shift hips back over one knee|Seated fold/Lengthen forward from hips|Wide fold/Use supports under hands|Pancake/Tilt pelvis between legs',
'Front splits|Low lunge/Pad the back knee|Half split reach/Keep front heel grounded|Long lunge/Keep hips square|Supported split/Place blocks under hands|Front split/Lower only with control',
'Straddle|Wide stance/Keep knees over toes|Side shift/Shift weight to one side|Frog/Support knees and narrow the angle|Supported straddle/Sit high on a folded towel|Middle split/Support weight and slide out slowly',
'Hips|Chair squat/Sit back to a stable chair|Deep squat/Hold a post and sit between heels|90-90 switch/Rotate from hips without forcing knees|Reclined figure four/Keep ankle active|Pigeon/Support the front hip|King pigeon/Use a strap for the rear foot with a teacher',
'Hip rotation|Seated butterfly/Support both knees|Cradle preparation/Support shin as one unit|Half lotus/Rotate only at hip and never pull the foot',
'Spine|Cat cow/Move gently with breath|Cobra/Use a low chest lift|Upward dog/Press hands down and reach forward|Bridge/Push through grounded feet|Wheel/Use a teacher and avoid loading the head|Deep backbend/Work with a teacher on upper spine extension',
'Thoracic|Open book/Keep knees together and open top arm|Seated twist/Lengthen before turning gently|Thread the needle/Slide arm under without pressure on neck',
'Shoulders|Wrist preparation/Gently shift weight on hands at wall|Wall slides/Keep ribs stacked|Puppy stretch/Rest arms on bench|Bound arms/Use a towel between hands',
'Ankles|Ankle circles/Move through small circles|Calf stretch/Keep rear heel planted|Knee to wall/Move knee over middle toes',
'Balance|Tree/Place foot away from knee|Eagle/Use toe support while crossing legs|Warrior III/Hinge with hands on wall|Half moon/Use a block and open the hip|Dancer/Use a strap and lift gently|Standing split/Keep both hands supported',
'Arm balances|Supported lean/Practise on a stable bench|Crow preparation/Keep toes down|Crow/Shift gradually with a spotter|Side crow/Rotate trunk before transferring weight with a teacher|Advanced arm balance/Practise a coached one-leg variation',
'Inversions|Dolphin/Press forearms down and keep neck free|Headstand preparation/Keep head off floor and walk feet closer|Headstand/Practise only with qualified hands-on instruction|Forearm stand/Use a teacher and stable wall|Wall handstand/Practise a controlled wall walk with a spotter|Freestanding handstand/Learn safe exits with a coach first',
'Compression|Tuck hold/Sit tall and lift one knee|Boat/Balance on sit bones|Seated leg lift/Lift one heel without rocking|Tuck support/Press down on stable blocks|L-sit/Extend one leg at a time|V-sit/Lift legs only with a tall spine'
];
D.skills=lines.flatMap((s,i)=>{
 const [family,...items]=s.split('|');
 return items.map((item,j)=>{
 const [name,cue]=item.split('/'),id=i+'-'+j,advanced=j>=4||i===11&&j>=2||i===10&&j>=2||name==='Half lotus';
 return {id,name,family,level:j,prerequisites:j?[i+'-'+(j-1)]:[],advanced,
 steps:['Prepare with 3–5 gentle motions in the easier variation.',cue+'. Use stable support and start with 2–3 breaths.','Repeat twice with a controlled exit. Practise 2–3 days per week.'],
 pass:'Repeat twice comfortably with steady breathing and no pain afterwards.',
 safety:advanced?'Qualified supervision required. Avoid unsupported inversions with neck, eye or blood pressure concerns.':'Never force range. Stop for tingling, pinching or joint pain.',
 mistakes:'Holding breath or forcing depth',regression:j?items[j-1].split('/')[0]:'Smaller supported range',evidence:'Coaching practice'};
 });
});
D.routines=['Daily reset','Pre-run dynamic','Post-run cool-down','Pre-lift RAMP','Post-lift stretch','Evening wind-down'].map((name,i)=>({name,min:10,moves:[
 'Ankle circles,Wall slides,Chair squat,Open book,Calf stretch',
 'Easy march,Ankle circles,Leg swings,Arm swings,Easy jog',
 'Walk,Calf stretch,Half split,Low lunge,Open book',
 'March,Wall slides,Chair squat,Unloaded hinges,Light rehearsal',
 'Walk,Wall slides,Calf stretch,Open book,Low lunge',
 'Relaxed breathing,Ankle circles,Open book,Reclined figure four,Relaxed breathing'][i].split(',')}))
 .concat(S.levels.flatMap((level,j)=>['Ground','Balance','Restore'].map((name,i)=>({
 name:level+' · '+name,min:[20,30,45,60][j],moves:[
 ['Chair squat','Low lunge','Half split','Calf stretch','Seated butterfly'],
 ['Wall slides','Tree','Chair squat',j?'Warrior III':'Ankle circles','Standing fold'],
 ['Cat cow','Open book','Calf stretch','Reclined figure four','Relaxed breathing']][i]}))));
})();
