(() => {
'use strict';
const H=window.HA;if(!H)return;
const {E,box,row,panel,title,head,sub,tag,link,button,field,num,select,fold,today,add,week,evidence,stop,form,check,get,set,el,toast,imp,view,S,D}=H.ui;
D.guides=[
['Energy and recovery','Eat enough to train and recover. Start with regular meals. Compare 2–3 weeks of energy, performance and optional weight trends.','A small deficit leaves more energy for training. A surplus can support muscle growth.','Avoid restriction during illness, poor recovery or high stress.','Moderate'],
['Protein','Try 1.4–2.2 g/kg per day across 3–5 meals. Options include dal and rice, tofu noodles, eggs, yogurt or halal chicken.','Protein supplies building blocks. Regular meals make the daily target easier.','Seek clinical advice with kidney disease.','Strong'],
['Carbohydrate','Typical g/kg per day: light 3–5, moderate 5–7, high 6–10, very high 8–12 for sustained endurance work. Try oats, bananas, chapati, potatoes or rice.','Muscles use glycogen. Higher loads can need more carbohydrate.','Individualise to digestion and energy needs. These ranges are not compulsory.','Moderate'],
['Fat','Around 20–35% of energy can come from fats. Try nuts, olive oil, avocado or fish.','Fats supply essential fatty acids. They help absorb several vitamins.','Avoid foods that trigger allergies.','Moderate'],
['Hydration','Start hydrated. Drink to thirst during exercise. Pale yellow urine is a rough clue. Include sodium with long sweaty training and replace fluid gradually with meals.','Sweating removes water and salt. Excess water can also be dangerous.','Follow any clinician-prescribed fluid limits.','Moderate'],
['Around training','Try familiar carbs 1–3 hours before. For longer hard sessions beyond about 60–75 min, practise 30–60 g carbohydrate per hour. Eat carbs and protein afterwards.','Carbs support sustained work. A meal helps restore stores.','Practise small portions first if prone to nausea.','Moderate'],
['10K and HYROX-style race day','Practise breakfast before race day. A short 10K often needs no in-race fuel. For longer races plan water and tested carbohydrate at transitions.','Practising helps reveal gut issues. Familiar choices reduce surprises.','Avoid new supplements on race day.'],
['Sleep and alcohol','Allow around 7–9 hours for sleep. Limit alcohol and avoid late caffeine.','Sleep supports recovery. Alcohol may disrupt sleep quality.','Seek help for persistent poor sleep.'],
['Supplements','Strong evidence for specific uses: creatine monohydrate 3–5 g daily for strength, caffeine often studied at 3–6 mg/kg for performance. This is not a dose recommendation. Protein powder is optional. Only consider vitamin D, iron or omega-3 supplements with appropriate testing or clinician advice.','Creatine helps repeat intense efforts. Caffeine may reduce perceived effort.','Avoid high stimulant doses. Check medication interactions, anxiety, blood pressure and sleep with a clinician. Use batch-tested products.'],
['Low energy availability (RED-S)','Persistent fatigue, recurring injury, feeling cold, changes in periods or libido and poor performance can be warning signs.','A prolonged energy shortfall can affect bone and hormone health. Early support matters.','Pause dieting and get sports medicine and dietitian advice.','Strong']
];
D.sources=[
'ACSM (2026) · Resistance Training Prescription for Muscle Function, Hypertrophy, and Physical Performance in Healthy Adults. PMID 41843416',
'Schumann et al. (2022) · Compatibility of Concurrent Aerobic and Strength Training for Skeletal Muscle Size and Function.',
'Morton et al. (2018) · Protein supplementation and resistance training meta-analysis. PMID 28698222',
'Thomas, Erdman & Burke (2016) · Nutrition and Athletic Performance. PMID 26891166',
'Mountjoy et al. (2023) · IOC consensus statement on Relative Energy Deficiency in Sport. PMID 37752011',
'Behm et al. (2016) · Acute effects of muscle stretching. PMID 26642915',
'Mifflin et al. (1990) · A new predictive equation for resting energy expenditure. PMID 2305711',
'Tanaka et al. (2001) · Age-predicted maximal heart rate revisited.',
'WHO (2020) · Guidelines on physical activity and sedentary behaviour.',
'Daniels · Daniels’ Running Formula. Edition and equation attribution to verify.',
'Katch–McArdle formula, detailed skill sequences and station standards · source to verify.'
];
})();
