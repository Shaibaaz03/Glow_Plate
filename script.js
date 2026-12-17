const CHAT=[['Paneer tikka roll','1 wheat roti, 80 g paneer, onion, capsicum, mint chutney. About 450 cal'],['Chatpata chana chaat','1 cup boiled chana, onion, tomato, curd, tamarind, a little sev. About 450 cal'],['Masala pav bhaji','1.5 cups veg bhaji, 2 small pav, 1 tsp butter, lemon. About 450 cal']];
const BADGES=[['First bite','Tick 1 meal',s=>s.meals>=1],['Full plate','All 5 meals in a day',s=>s.fullMeals>=1],['Hydro hottie','10 glasses in a day',s=>s.fullWater>=1],['On a roll','3-day streak',s=>s.best>=3],['Week of glow','7-day streak',s=>s.best>=7],['Ocean soul','100 glasses in total',s=>s.glasses>=100],['Meal marathon','50 meals in total',s=>s.meals>=50],['30-day legend','30-day streak',s=>s.best>=30]];
let data={};try{data=JSON.parse(localStorage.getItem('glow'))||{}}catch(e){}
const save=()=>{try{localStorage.setItem('glow',JSON.stringify(data))}catch(e){}};
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const get=d=>data[key(d)]||{m:[],w:0};
const good=r=>r.m.length>=3&&r.w>=8;
const wd=d=>(d.getDay()+6)%7, NAMES=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
let sel=wd(new Date()),page='today';
let me=null;try{me=JSON.parse(localStorage.getItem('glowMe'))}catch(e){}
const PLAN=[['Lower body',['Squats, 3 × 12','Glute bridges, 3 × 15','Reverse lunges, 3 × 10 each leg','Calf raises, 3 × 15']],['Cardio',['Warm-up walk, 5 min','Brisk walk, 25 min','March with high knees, 3 × 30 sec','Cool-down stretch, 5 min']],['Upper body',['Wall or knee push-ups, 3 × 10','Bottle rows, 3 × 12','Shoulder press with bottles, 3 × 10','Chair dips, 2 × 8']],['Core',['Plank, 3 × 20 sec','Dead bug, 3 × 10','Bird dog, 3 × 10','Side plank, 2 × 15 sec each']],['Full body',['Sit to stand, 3 × 12','Incline push-ups, 3 × 10','Step-ups, 3 × 10 each leg','Superman hold, 3 × 10']],['Fun cardio',['Dance, 20 min','Skipping or step jacks, 5 min','Easy walk, 10 min','Stretch, 5 min']],['Recovery',['Gentle walk, 20 min','Neck and shoulder rolls, 5 min','Hamstring and hip stretch, 5 min','Deep breathing, 5 min']]];
function saveMe(){const g=id=>document.getElementById(id).value,v=id=>+g(id),m={sex:g('sex'),act:v('act'),age:v('age'),h:v('h'),cw:v('cw'),gw:v('gw'),cc:v('cc')||'',gc:v('gc')||''};
if(m.age<18||m.age>90){err.textContent='This calorie calculator is for ages 18 to 90.';return}
if(m.h<120||m.h>230||m.cw<30||m.cw>300||m.gw<30||m.gw>300){err.textContent='Check height (cm) and weights (kg).';return}
if(m.gw<18.5*(m.h/100)**2){err.textContent='That goal is below the healthy range for your height. Please choose a higher one.';return}
me=m;try{localStorage.setItem('glowMe',JSON.stringify(me))}catch(e){}page='today';render()}
function workout(i){change(r=>{const x=r.x||[];r.x=x.includes(i)?x.filter(a=>a!=i):[...x,i]})}
const meals=i=>[['07:30','Wake-up drink','Warm water and 4 soaked almonds. About 50 cal'],['09:30',...(i%2?CHAT[((i-1)/2)%3]:['Muesli bowl','Half cup muesli, 1 cup milk or curd, a few seeds. About 300 cal'])],['13:30','Homemade lunch','Whatever is cooked at home, about 450 cal'],['20:00','Homemade dinner','Home food, about 450 cal'],['17:00','Evening fruit',['Apple','Papaya bowl','Guava','Banana','Orange','Watermelon bowl','Pear'][i]+'. About 100 cal']];
const esc=t=>t.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const FOODS=[['muesli',300],['pani ?puri|golgappa',220],['vada ?pav',300],['pav ?bhaji',400],['misal',400],['biryani',450],['paratha',220],['thepla',130],['chill?a',150],['roti|chapati|phulka',110],['bhakri',150],['pulao',300],['khichdi',250],['rice|chawal',200],['dal\\b|daal',150],['sambar',130],['paneer',260],['chicken',250],['fish',220],['mutton',300],['egg|anda',75],['chole|chana|rajma|usal',220],['sprout',120],['sabzi|sabji|bhindi|aloo|gobi|lauki|veg',130],['poha|upma',250],['oats|daliya',220],['idli',60],['dosa',170],['pav\\b',120],['samosa',260],['pakora|bhajiya',300],['bhel|chaat',250],['maggi|noodle',350],['sandwich',250],['pizza',250],['burger',350],['curd|dahi|raita',100],['buttermilk|chaas',50],['milk',150],['chai|tea',90],['coffee',80],['banana',100],['apple|orange|guava|papaya|fruit',80],['almond',7],['biscuit',50],['sweet|ladoo|jalebi|gulab',200],['salad|cucumber',40],['chutney',40]];
function calc(t){let cal=0,miss=[];t.toLowerCase().split(/,|\+|&|\band\b|\bwith\b/).map(p=>p.trim()).filter(p=>p).forEach(p=>{const f=FOODS.find(x=>new RegExp(x[0]).test(p));if(!f){miss.push(p);return}
const g=p.match(/(\d+)\s*(g|gm|grams?|ml)\b/),n=p.match(/\d+(\.\d+)?/);cal+=f[1]*(g?g[1]/100:/half/.test(p)?.5:n?+n[0]:1)});return{cal:Math.round(cal),miss}}
function read(id){const t=document.getElementById(id).value.trim(),c=calc(t),e=document.getElementById(id+'e');
if(!t||c.miss.length||!(c.cal>0&&c.cal<5000)){e.textContent=c.miss.length?'I don\u2019t know \u201c'+c.miss.join(', ')+'\u201d yet. Try a simpler name, like roti, dal or rice.':'Type what you ate, like 2 roti and dal.';return}return[t,c.cal]}
function addFood(){const x=read('fn');if(x)change(r=>r.f=[...(r.f||[]),x])}
function delFood(i){change(r=>r.f.splice(i,1))}
const SET=(i,d=sel)=>i==1?(d%2?450:300):i==4?100:i==0?50:450;let man={},sx=null;
function flip(i){const k=sel+'-'+i,r=get(dateOf(sel));man[k]=!(man[k]??!!(r.c&&r.c[i]));render()}
let shown='today',dragged=0;const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
let drag=null;
function down(e,t,i){const el=e.target;if(el.tagName=='INPUT'||(el.closest('button')&&!el.closest('button.meal')))return;drag={t,i,x:e.clientX,d:0}}
addEventListener('pointermove',e=>{if(!drag)return;drag.d=e.clientX-drag.x;if(Math.abs(drag.d)>10)dragged=Date.now();const s=drag.t.style;s.transition='none';s.transform=`translateX(${drag.d}px)`;s.opacity=1-Math.min(.6,Math.abs(drag.d)/300)});
function end(){if(!drag)return;const{t,i,d}=drag;drag=null;if(Math.abs(d)>40){dragged=Date.now();slide(t,i,Math.sign(d))}else{t.style.transition='.25s';t.style.transform='';t.style.opacity=''}}
addEventListener('pointerup',end);addEventListener('pointercancel',end);
function slide(t,i,dir){const ms=still()?0:220;t.style.transition=`transform ${ms}ms ease-in,opacity ${ms}ms`;t.style.transform=`translateX(${dir*100}%)`;t.style.opacity=0;
setTimeout(()=>{flip(i);const n=document.getElementById('row'+i);if(n)n.animate([{transform:`translateX(${-dir*100}%)`,opacity:0},{transform:'none',opacity:1}],{duration:ms,easing:'ease-out'})},ms)}
function keys(e,i){if(e.target.tagName!='INPUT'&&(e.key=='ArrowLeft'||e.key=='ArrowRight')){e.preventDefault();slide(e.currentTarget,i,e.key=='ArrowLeft'?-1:1)}}
function saveMeal(i){const x=read('m'+i);if(!x)return;change(r=>{r.c={...r.c,[i]:x};if(!r.m.includes(i))r.m=[...r.m,i]})}
function useSet(i){man[sel+'-'+i]=false;change(r=>{if(r.c)delete r.c[i];r.m=r.m.filter(a=>a!=i)})}
function row(r,m,i,future){const c=r.c&&r.c[i],on=r.m.includes(i),mode=man[sel+'-'+i]??!!c;
const body=mode?`<div class="meal ${on?'done':''}"><span style="flex:1"><b>${m[1]}: your own food</b>${future?'<small>Available on the day</small>':`<input id="m${i}" aria-label="What you ate" placeholder="2 roti, dal, salad" value="${c?esc(c[0]):''}"><small id="m${i}e" role="alert">${c?c[1]+' cal':''}</small><button onclick="saveMeal(${i})">Save meal</button> <button onclick="useSet(${i})">Use set meal</button>`}</span></div>`
:`<button class="meal ${on?'done':''}" ${future?'disabled':''} aria-pressed="${on}" onclick="tick(${i})"><span class="tick">${on?'\u2713':''}</span><span><b>${m[1]}, ${m[0]}</b><small>${m[2]}</small></span></button>`;
return `<div style="overflow:hidden"><div id="row${i}" class="row" onpointerdown="down(event,this,${i})" onkeydown="keys(event,${i})">${body}</div></div>`}
function target(){const b=10*me.cw+6.25*me.h-5*me.age+(me.sex=='f'?-161:5),keep=Math.round(b*me.act/10)*10;
return{keep,goal:me.gw<me.cw?Math.min(keep,Math.max(me.sex=='f'?1200:1500,keep-Math.min(500,Math.round(keep*.02)*10))):keep}}
function foodCard(r,future){const f=r.f||[],{keep,goal}=target(),t=r.m.reduce((a,i)=>a+(r.c&&r.c[i]?r.c[i][1]:SET(i)),0)+f.reduce((a,x)=>a+x[1],0);
return `<section><h2>${t} of ${goal} cal</h2><div class="bar"><i style="width:${Math.min(100,t/goal*100)}%"></i></div><small>Your daily target. Maintenance is about ${keep}. All figures are estimates.</small>${f.map((x,i)=>`<p style="display:flex;justify-content:space-between;align-items:center;margin:8px 0"><span>${esc(x[0])}, ${x[1]} cal</span><button aria-label="Remove" onclick="delFood(${i})">\u2715</button></p>`).join('')}
${future?'':`<label>Ate something extra?<input id="fn" placeholder="1 samosa and chai"></label><small id="fne" role="alert"></small><p><button class="on" onclick="addFood()">Add food</button></p>`}</section>`}
const glass=full=>`<svg viewBox="0 0 40 56" aria-hidden="true">${full?'<path d="M7 16q6.5-4 13 0t13 0L30 49q-1 3-4 3H14q-3 0-4-3Z" fill="#38b6e8"/>':''}<path d="M4 4l5 46q1 4 5 4h12q4 0 5-4l5-46" fill="#9bd8f522" stroke="#6bb8da" stroke-width="2"/><ellipse cx="20" cy="4" rx="16" ry="2.5" fill="none" stroke="#6bb8da" stroke-width="1.5"/><path d="M10 10l3 34" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".75"/></svg>`;
const dateOf=i=>add(new Date(),i-wd(new Date()));
function stats(){let s={meals:0,glasses:0,fullMeals:0,fullWater:0,best:0,now:0},run=0,prev;
Object.keys(data).sort().forEach(k=>{const r=data[k],d=new Date(k+'T12:00');s.meals+=r.m.length;s.glasses+=r.w;if(r.m.length>=5)s.fullMeals++;if(r.w>=10)s.fullWater++;
if(good(r)){run=prev&&key(add(prev,1))==k?run+1:1;prev=d;s.best=Math.max(s.best,run)}});
let d=new Date();if(!good(get(d)))d=add(d,-1);while(good(get(d))){s.now++;d=add(d,-1)}return s}
function chart(title,vals,max,color){return `<section><h2>${title}</h2><svg viewBox="0 0 350 140" role="img" aria-label="${title}: ${vals.map(v=>v[0]+' '+v[1]).join(', ')}">`+vals.map((v,i)=>{const h=v[1]/max*95,x=i*50+10;return `<rect x="${x}" y="${115-h}" width="30" height="${h||2}" rx="8" fill="${color}"/><text x="${x+15}" y="${108-h}" text-anchor="middle">${v[1]}</text><text x="${x+15}" y="132" text-anchor="middle">${v[0]}</text>`}).join('')+`</svg></section>`}
function render(){
document.body.className=!me||!me.h?'me':page;
if(document.body.className!=shown){shown=document.body.className;if(!still())view.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'})}
if(!me||!me.h||page=='me'){nav.innerHTML='';const f=(id,t)=>`<label>${t}<input id="${id}" type="number" inputmode="decimal" min="0" value="${me&&me[id]||''}"></label>`,o=(id,t,l)=>`<label>${t}<select id="${id}">${l.map(x=>`<option value="${x[0]}" ${me&&me[id]==x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></label>`;
view.innerHTML=`<section><h2>Tell me about you</h2>${o('sex','Sex (for the calorie formula)',[['f','Female'],['m','Male']])+f('age','Age')+f('h','Height (cm)')+o('act','Activity',[[1.2,'Mostly sitting'],[1.375,'Light: exercise 1 to 3 days'],[1.55,'Moderate: 3 to 5 days'],[1.725,'Very active: 6 to 7 days']])+f('cw','Current weight (kg)')+f('gw','Goal weight (kg)')+f('cc','Current waist in cm (optional)')+f('gc','Goal waist in cm (optional)')}<small id="err" role="alert"></small><p><button class="on" onclick="saveMe()">Save and start</button></p></section>`;return}
nav.innerHTML=[['today','Meals'],['gym','Workout'],['progress','Progress'],['awards','Awards']].map(p=>`<button class="${page==p[0]?'on':''}" onclick="page='${p[0]}';render()">${p[1]}</button>`).join('');
const s=stats();
if(page=='today'){const d=dateOf(sel),r=get(d),today=key(d)==key(new Date()),future=sel>wd(new Date());
const now=new Date().toTimeString().slice(0,5),list=meals(sel);
const up=list.filter((m,i)=>!r.m.includes(i)&&(future||(today&&m[0]>now))).sort();
view.innerHTML=`<div class="days">${NAMES.map((n,i)=>`<button class="${i==sel?'on':''}" onclick="sel=${i};render()">${n}<br>${dateOf(i).getDate()}</button>`).join('')}</div>
<section><h2>${today?'Today’s':NAMES[sel]+'’s'} plate, ${r.m.length} of 5</h2><small>Swipe a meal left or right to type your own.</small><div class="bar"><i style="width:${r.m.length*20}%"></i></div>
${[0,1,2,4,3].map(i=>row(r,list[i],i,future)).join('')}</section>
${foodCard(r,future)}
<section><h2>Coming up</h2>${up.length?up.map(m=>`<p style="margin:8px 0"><b>${m[0]} ${m[1]}</b><small>${m[2]}</small></p>`).join(''):'<small>Nothing left to flirt with for this day.</small>'}</section>
<section><h2>Water, ${r.w} of 10 glasses</h2><small>About 250 ml each</small><div class="water" style="margin-top:8px">${[...Array(10)].map((_,i)=>`<button class="${i<r.w?'full':''}" ${future?'disabled':''} aria-label="Glass ${i+1}" onclick="drink(${i+1})">${glass(i<r.w)}</button>`).join('')}</div></section>`}
else if(page=='gym'){const r=get(dateOf(sel)),x=r.x||[],future=sel>wd(new Date()),[title,list]=PLAN[sel];
view.innerHTML=`<div class="days">${NAMES.map((n,i)=>`<button class="${i==sel?'on':''}" onclick="sel=${i};render()">${n}<br>${dateOf(i).getDate()}</button>`).join('')}</div>
<section><h2>${title}, ${x.length} of ${list.length}</h2><div class="bar"><i style="width:${x.length/list.length*100}%"></i></div>${list.map((e,i)=>`<button class="meal ${x.includes(i)?'done':''}" ${future?'disabled':''} aria-pressed="${x.includes(i)}" onclick="workout(${i})"><span class="tick">${x.includes(i)?'✓':''}</span><b>${e}</b></button>`).join('')}</section><small>Go at your own pace and stop if anything hurts.</small>`}
else if(page=='progress'){const week=NAMES.map((n,i)=>[n,get(dateOf(i))]);
view.innerHTML=`<section><h2>Your goals</h2><p>Daily target: ${target().goal} cal</p><p>Weight: ${me.cw} kg now, goal ${me.gw} kg</p>${me.cc||me.gc?`<p>Waist: ${me.cc||'not set'}${me.cc?' cm':''} now, goal ${me.gc||'not set'}${me.gc?' cm':''}</p>`:''}<button onclick="page='me';render()">Update my info</button></section><div class="stats"><div><span class="big">🔥${s.now}</span><br>day streak</div><div><span class="big">${s.best}</span><br>best streak</div><div><span class="big">${s.meals}</span><br>meals ticked</div></div><small>A streak day needs 3 meals and 8 glasses.</small>
${chart('Calories this week, target '+target().goal,week.map((x,d)=>[x[0],x[1].m.reduce((a,i)=>a+(x[1].c&&x[1].c[i]?x[1].c[i][1]:SET(i,d)),0)+(x[1].f||[]).reduce((a,f)=>a+f[1],0)]),Math.max(target().goal,...week.map((x,d)=>x[1].m.reduce((a,i)=>a+(x[1].c&&x[1].c[i]?x[1].c[i][1]:SET(i,d)),0)+(x[1].f||[]).reduce((a,f)=>a+f[1],0))),'#ff9f1c')}
${chart('Meals this week',week.map(x=>[x[0],x[1].m.length]),5,'#ff5c8a')}${chart('Water this week',week.map(x=>[x[0],x[1].w]),10,'#38b6e8')}`}
else{const next=[3,7,14,30,60,90].find(n=>n>s.best)||90;
view.innerHTML=`<section><h2>Next milestone: ${next}-day streak</h2><div class="bar"><i style="width:${Math.min(100,s.now/next*100)}%"></i></div><small>${s.now} of ${next} days</small></section>
<section><h2>Achievements</h2><div class="badges">${BADGES.map(b=>{const g=b[2](s);return `<div class="${g?'got':''}"><b>${g?'🏆':'🔒'} ${b[0]}</b><small>${b[1]}</small></div>`}).join('')}</div></section>`}}
function change(f){const d=dateOf(sel),r=get(d);f(r);data[key(d)]=r;save();render()}
function tick(i){if(Date.now()-dragged<400)return;change(r=>r.m=r.m.includes(i)?r.m.filter(x=>x!=i):[...r.m,i])}
function drink(n){change(r=>r.w=r.w==n?n-1:n)}
render();
