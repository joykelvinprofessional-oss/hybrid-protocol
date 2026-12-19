(() => {
'use strict';
const H=window.HA;if(!H)return;
const {E,box,row,panel,title,head,sub,tag,link,button,field,num,select,fold,today,add,week,evidence,stop,form,check,get,set,el,toast,imp,view,S,D}=H.ui;
// Each family has six equipment or stance variations. B = body weight, R = band.
const groups=[
'Quads|Glutes|Squat|knee|Set feet comfortably wide;Brace before lowering;Track knees over toes|Heels rising;Knees collapsing|BChair squat,BBodyweight squat,DDumbbell goblet squat,KKettlebell front squat,GBack squat,GFront squat',
'Quads|Glutes|Lunge|knee|Take a long stance;Lower the rear knee;Drive through front foot|Narrow tightrope stance;Pushing off rear toes|BSupported split squat,BReverse lunge,DDB split squat,KGoblet reverse lunge,DDB walking lunge,GBulgarian split squat',
'Quads|Calves|Step|knee|Use a stable low step;Plant the whole foot;Lower slowly|Jumping off back foot;Hip dropping|BLow step-up,BLateral step-up,DDB step-up,KFront rack step-up,DDB lateral step-up,GHigh step-up',
'Hamstrings|Glutes|Hinge|back|Keep a soft knee;Push hips back;Keep load near thighs|Rounding under load;Reaching for floor|BWall hip hinge,RBand good morning,DDB Romanian deadlift,KKettlebell deadlift,GBarbell Romanian deadlift,GConventional deadlift',
'Glutes|Hamstrings|Bridge|back|Plant heels;Brace ribs down;Finish with hips level|Overarching;Feet sliding|BGlute bridge,RBanded bridge,DDB glute bridge,BMarching bridge,GBarbell hip thrust,BSingle-leg bridge',
'Hamstrings|Glutes|Knee flexion|knee|Keep hips steady;Pull heel towards seat;Release slowly|Swinging;Rushed return|BHeel dig hold,RStanding band curl,GSeated leg curl,GLying leg curl,BSliding leg curl,BBridge walkout',
'Calves|Ankles|Calf raise|knee|Stand on stable ground;Lift through big toe;Pause at top|Bouncing;Ankle rolling|BSupported calf raise,BSeated calf raise,DDB standing calf raise,GSeated machine calf raise,BSingle-leg calf raise,GStanding machine calf raise',
'Chest|Triceps|Horizontal push|shoulder wrist|Keep forearms aligned;Control depth;Press evenly|Elbows flaring;Wrists folding|BWall push-up,BIncline push-up,DDB floor press,RBand chest press,GBench press,BPush-up',
'Chest|Shoulders|Incline press|shoulder wrist|Use low incline;Set shoulders down;Press above chest|Shrugging;Bouncing|RLow to high band press,GIncline machine press,DIncline DB press,DNeutral incline DB press,GIncline bench press,BFeet elevated push-up',
'Chest|Shoulders|Fly|shoulder|Start with soft elbows;Hug a wide arc;Stop before shoulder strain|Locking elbows;Excessive stretch|BStanding palm squeeze,RBand fly,GPec deck,DDB floor fly,GCable fly,GLow cable fly',
'Back|Biceps|Row|shoulder back|Brace trunk;Draw elbow toward hip;Return under control|Shrugging;Twisting|RSeated band row,RStanding band row,DShort lever DB row,KOne-arm kettlebell row,GChest-supported row,GSeated cable row',
'Back|Biceps|Vertical pull|shoulder|Use secure overhead support;Pull elbows down;Lower slowly|Pulling behind head;Kipping|RBand pulldown,GLat pulldown,GAssisted pull-up,GChin-up,GPull-up,GWeighted pull-up',
'Back|Triceps|Pullover|shoulder|Keep ribs down;Hold soft elbows;Stop at comfortable reach|Lower back arch;Forcing depth|BProne lat sweep,RBand straight-arm pulldown,DDB floor pullover,GStraight-arm cable pulldown,GMachine pullover,GKneeling cable pullover',
'Shoulders|Triceps|Vertical push|shoulder wrist|Brace the trunk;Stack elbows under hands;Press in comfortable arc|Leaning back;Overextending wrists|BWall slide,RBand shoulder press,DSeated DB press,KHalf-kneeling kettlebell press,GMachine shoulder press,GOverhead press',
'Side delts|Shoulders|Lateral raise|shoulder|Start with soft elbows;Lift slightly forward;Stop near shoulder height|Swinging;Shrugging|BWall abduction hold,RLateral band raise,DDB lateral raise,GMachine lateral raise,GCable lateral raise,DSeated lateral raise',
'Rear delts|Back|Rear fly|shoulder|Keep neck relaxed;Open arms wide;Pause briefly|Yanking;Arching back|BProne T raise,RBand pull-apart,DChest-supported DB reverse fly,GReverse pec deck,GFace pull,GCable rear fly',
'Biceps|Forearms|Curl|wrist|Keep upper arms still;Curl smoothly;Lower fully with control|Hip drive;Bent wrists|BSelf-resisted curl,RBand curl,DDB curl,KHammer kettlebell curl,GCable curl,DIncline DB curl',
'Biceps|Forearms|Neutral curl|wrist|Use thumbs-up grip;Keep elbows tucked;Pause at top|Wrist flexion;Shoulder swing|BSelf-resisted hammer curl,RBand hammer curl,DHammer curl,DCross-body curl,GRope hammer curl,DSeated hammer curl',
'Triceps|Chest|Extension|shoulder wrist|Keep elbows steady;Straighten under control;Use pain-free range|Elbows drifting;Snapping lockout|BWall triceps extension,RBand pushdown,DDB kickback,GRope pushdown,DOverhead DB extension,GOverhead cable extension',
'Triceps|Chest|Close press|shoulder wrist|Keep hands near shoulder width;Guide elbows back;Use controlled depth|Shoulders tipping forward;Elbows splaying|BClose wall push-up,BClose incline push-up,DNeutral DB floor press,GClose grip bench press,GAssisted dip,GParallel bar dip',
'Core|Glutes|Anti-extension|back|Exhale gently;Brace the middle;Keep pelvis still|Sagging;Holding breath|BHeel slide,BDead bug,BKnee plank,BForearm plank,BLong lever plank,GAb wheel rollout',
'Core|Obliques|Anti-rotation|back|Stand or kneel tall;Keep hips square;Resist rotation|Twisting;Breath holding|BSupine knee fallout,RBand Pallof press,DDB suitcase march,KSuitcase carry,GCable Pallof press,GFarmer carry',
'Core|Hip flexors|Trunk curl|back|Start with ribs down;Use a small curl;Lower slowly|Pulling neck;Momentum|BPartial curl-up,BReverse crunch,RBand crunch,GCable crunch,GHanging knee raise,GHanging leg raise'
];
D.gear={B:'Bodyweight',R:'Band',G:'Gym',D:'Dumbbell',K:'Kettlebell'};
D.exercises=groups.flatMap((line,g)=>{
 const [primary,secondary,pattern,avoid,cues,errors,items]=line.split('|'), a=items.split(',');
 return a.map((v,i)=>{
 const name=v.slice(1).replace(/^B Goblet/,'Dumbbell goblet'),others=a.map(x=>x.slice(1)).filter(x=>x!==v.slice(1));
 return {id:'ex'+(6*g+i),name,primary,secondary,pattern,equipment:v[0],level:i>4?2:i>2?1:0,
 jointFriendly:i<2,avoid:avoid.split(' '),cues:cues.split(';'),mistakes:errors.split(';'),
 regression:i?a[i-1].slice(1):'Use support and a shorter range',progression:i<5?a[i+1].slice(1):'Add a controlled rep or a small load',
 substitutes:others,demo:'https://www.youtube.com/results?search_query='+encodeURIComponent(name+' exercise technique'),media:'',group:g};
 });
});
})();
