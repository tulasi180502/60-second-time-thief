const IMG={"s1": "images/img01.jpg", "s2": "images/img02.jpg", "s3": "images/img03.jpg", "s5": "images/img04.jpg", "band": "images/img05.jpg", "c": ["images/img06.jpg", "images/img07.jpg", "images/img08.jpg", "images/img09.jpg", "images/img10.jpg"]};

const $=id=>document.getElementById(id),A=$('app');
const S={u:1,score:0,gears:0,hero:0,name:'',col:'#2a62d6',acc:'🎩',snd:true,left:0,done:[]};
const shuf=a=>[...a].sort(()=>Math.random()-.5);
const L=[
{t:'Broken Clock Tower',e:'🕰️',bg:'linear-gradient(#9fd6ff,#ffe7a8)',time:150,q:[
["Hour hand on 3, minute hand on 12. What time is it?",["12:00","3:00","6:00","9:00"],1],
["Minute hand on 6, hour hand between 7 and 8. What time?",["7:00","7:30","8:30","6:30"],1],
["How many minutes are in one hour?",["30","45","60","100"],2],
["The clock shows 2:15. What time after 30 minutes?",["2:30","2:45","3:00","3:15"],1],
["The clock lost 12, 3, 6 and 9. Which number is opposite 12?",["3","6","9","1"],1],
['c',"Use the hour and minute buttons to set the clock to 3:30.",3,30],
['o',"Put the missing numbers back, clockwise from the top",["12","3","6","9"]]]},
{t:'Mixed-up School',e:'🏫',bg:'linear-gradient(#bfe6ff,#ffd3a3)',time:150,q:[
["Which is the correct order?",["School → Breakfast → Wake up","Wake up → Breakfast → School","Breakfast → School → Wake up","School → Wake up → Breakfast"],1],
["School starts at 8:00 AM, lunch at 12:00 PM. How many hours later?",["2","3","4","5"],2],
["A class runs 10:30 AM to 11:15 AM. How long is it?",["30 min","45 min","60 min","90 min"],1],
["4 activities of 15 minutes each. Total time?",["30 min","45 min","60 min","90 min"],2],
["Which usually happens first in the morning?",["Going to bed","Waking up","Eating dinner","Watching stars"],1],
['o',"Arrange the routine in order",["Wake up","Breakfast","Go to school","Go to bed"]],
['o',"Match the clock: tap from earliest to latest",["7:00 AM – Wake up","8:00 AM – School","1:00 PM – Lunch","9:00 PM – Bedtime"]]]},
{t:'Missing Train',e:'🚂',bg:'linear-gradient(#a9d8ff,#d9c2a0)',time:150,q:[
["A train leaves at 9:00 AM and arrives at 10:00 AM. How long is the journey?",["15 min","30 min","1 hour","2 hours"],2],
["A train departs at 2:30 PM and travels 45 minutes. When does it arrive?",["3:00 PM","3:15 PM","3:30 PM","4:00 PM"],1],
["Train A arrives 11:45 AM, Train B arrives 12:15 PM. Which arrives first?",["Train A","Train B","Both together","Cannot tell"],0],
["A train travels 2 h 30 min, leaving at 8:15 AM. When does it arrive?",["10:15 AM","10:30 AM","10:45 AM","11:15 AM"],2],
["Station A 9:00, Station B 9:20, Station C 9:50. Time from A to C?",["20 min","30 min","40 min","50 min"],3],
["Three tracks lead to Stations A, B and C. Your destination is Station C. Pick the track!",["🛤️ Track A","🛤️ Track B","🛤️ Track C"],2],
['o',"Arrange the train schedule",["9:00 AM Depart","9:20 AM Station B","9:50 AM Station C"]]]},
{t:'Frozen City',e:'❄️',bg:'linear-gradient(#cfe8ff,#a9b9f0)',time:150,q:[
["Complete the pattern: 2, 4, 6, 8, __",["9","10","12","14"],1],
["Complete the pattern: 5, 10, 15, 20, __",["22","24","25","30"],2],
["A clock gains 5 minutes every hour. How many minutes in 3 hours?",["5","10","15","20"],2],
["What comes next: Monday, Wednesday, Friday, __?",["Saturday","Sunday","Tuesday","Thursday"],1],
["Three crystals light up together at 1:00 PM and every 10 minutes. Next time together?",["1:05 PM","1:10 PM","1:15 PM","1:30 PM"],1],
["Complete the crystal pattern: 🔷 ⭐ 🔷 ⭐ 🔷 __",["🔷","⭐","🔶"],1],
["Odd one out! Clocks show 2:00, 3:00, 4:00 and 3:30. Which breaks the whole-hour pattern?",["2:00","3:00","4:00","3:30"],3]]},
{t:'Time Thief’s Castle',e:'🏰',bg:'linear-gradient(#4b2a8f,#9a5bd6)',time:150,q:[
["The Master Clock shows 4:45 PM. What time after 1 hour 30 minutes?",["5:45 PM","6:00 PM","6:15 PM","6:30 PM"],2],
["The Thief stole 60 seconds. How many seconds are in 5 minutes?",["60","120","240","300"],3],
["A portal opens every 15 minutes, starting at 2:00 PM. When is the 4th opening?",["2:15 PM","2:30 PM","2:45 PM","3:00 PM"],2],
["A train leaves at 10:20 AM and reaches the castle at 12:05 PM. How long?",["1 h 25 min","1 h 35 min","1 h 45 min","2 h"],2],
["The Master Clock needs 6 pieces. You have 4. How many more puzzles?",["1","2","3","4"],1],
['o',"Unlock the magic door: numbers in ascending order",["5","10","15","20"]],
['c',"Repair the Master Clock: show 4:45",4,45]]}
];
const hints=["Tick-Tock says: read it slowly and try again!","The world wobbles… look at the clues once more!","Hmm! A gear slipped. Think step by step!"];
let tm,lv,qi,t;
function go(h,bg){A.style.setProperty('--bg',bg||'');A.innerHTML=h}
function snd(f){if(!S.snd)return;try{const c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.frequency.value=f;g.gain.value=.08;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.12)}catch(e){}}
const tops=()=>`<div class="top"><button class="btn" onclick="S.snd=!S.snd;this.textContent=S.snd?'🔊':'🔇'">${S.snd?'🔊':'🔇'}</button><button class="btn" onclick="map()">🏠</button></div>`;
function s1(){go(`<div class="top"><button class="btn" onclick="S.snd=!S.snd;this.textContent=S.snd?'🔊':'🔇'">🔊</button><button class="btn" onclick="alert('Settings: use the 🔊 button for sound. Have fun!')">⚙️</button></div>
<h1>The 60-Second<br>Time Thief</h1><div class="panel" style="max-width:420px"><b class="t">A race against time…<br>Five worlds. Six missing pieces.</b></div>
<div style="font-size:90px;margin:8px" id="ck">🕰️</div><div class="owl">🦉</div><b>Tick-Tock is waiting!</b>
<button class="btn" style="font-size:26px" onclick="startAdv()">START ADVENTURE ›</button><div class="t" style="color:var(--navy)">Learn · Solve · Restore Time</div>`)}
function startAdv(){snd(200);$('ck').style.filter='grayscale(1)';$('ck').textContent='🛑';A.style.setProperty('--bg','linear-gradient(#2b1650,#7b4fd6)');setTimeout(s2,1300)}
function s2(){let i=0;const m=["Hey! I’m Tick-Tock, your partner in this game.","The Time Thief has stolen 60 seconds from the Master Clock!","Five worlds have stopped… and time is frozen!","We need your help!"];
go(`<div class="top"><span></span><button class="btn" onclick="s3()">⏩ Skip</button></div><div style="font-size:90px">🧙‍♂️⌛</div><div class="owl">🦉</div><div class="panel"><div class="t" style="font-size:22px" id="sm"></div></div><button class="btn" id="nx" onclick="nx()">Next ›</button>`,'linear-gradient(#2b1650,#7b4fd6)');
window.nx=()=>{if(i<m.length){$('sm').textContent=m[i++];snd(400+i*60);if(i==m.length)$('nx').textContent='BECOME A TIME GUARDIAN ›'}else s3()};nx()}
function s3(){const hs=[['🧒','Brave Explorer'],['👧','Smart Dreamer']];
go(`${tops().replace('map()','s2()')}<div style="margin-top:40px" class="owl">🦉</div><b>“Pick your hero and let’s begin!”</b><h2>Choose Your Time Guardian</h2><div>Be the hero who brings time back!</div>
<div class="row" style="margin:10px 0">${hs.map((h,i)=>`<div class="card ${S.hero==i?'sel':''}" onclick="S.hero=${i};s3()"><div class="av">${h[0]}</div>${h[1]}</div>`).join('')}</div>
<div class="panel" style="max-width:360px">Outfit colour<br>${['#2a62d6','#2fa84f','#7b4fd6','#f5834f'].map(c=>`<span class="dot ${S.col==c?'sel':''}" style="background:${c}" onclick="S.col='${c}';s3()"></span>`).join('')}<br>Accessory<br>${['🎩','🕶️','👑','🪶'].map(a=>`<span style="font-size:28px;cursor:pointer;${S.acc==a?'outline:3px solid #48C6B5;border-radius:8px':''}" onclick="S.acc='${a}';s3()">${a}</span>`).join(' ')}</div>
<input id="nm" placeholder="Your Name (Optional)" value="${S.name}" onchange="S.name=this.value"><button class="btn" style="font-size:24px" onclick="S.name=$('nm').value;map()">Start Adventure ›</button>`)}
const me=()=>`<span style="font-size:34px;filter:drop-shadow(0 0 6px ${S.col})">${['🧒','👧'][S.hero]}${S.acc}</span>`;
function map(){clearInterval(tm);const all=S.done.length==5;
go(`${tops()}<div style="margin-top:34px">${me()} <b class="t">${S.name||'Time Guardian'}</b> · ⚙️ ${S.gears}/6 · ⭐ ${S.score}</div><h2>Explore 5 Magical Worlds!</h2>
<div class="row">${L.map((l,i)=>`<div class="lv ${i<S.u?'':'lock'}" style="background:${['#c9822b','#2b9aa8','#c0392b','#4f7ad6','#7b4fd6'][i]}" onclick="${i<S.u?`play(${i})`:''}"><div class="t">Level ${i+1}</div><div class="e">${i<S.u?l.e:'🔒'}</div><div>${l.t}</div><div>${S.done.includes(i)?'✅ Cleared':'Enter World ›'}</div></div>`).join('')}</div>
${all?'<button class="btn" onclick="end()">Restore the Master Clock ›</button>':''}`,'linear-gradient(#7fd0ff,#cdeeff 60%,#9fd98a)')}
function play(i){lv=i;qi=0;t=L[i].time;S.sc0=S.score;S.sparkDone=false;clearInterval(tm);tm=setInterval(()=>{t--;const e=$('tt');if(e)e.textContent='⏱ '+t+'s';if(t<=0){clearInterval(tm);A.insertAdjacentHTML('beforeend',`<div class="ov"><div class="panel"><h2>⌛ Out of time!</h2>Tick-Tock will give you more time. Try again!<br><button class="btn" onclick="S.score=S.sc0;play(${i})">Retry</button></div></div>`)}},1000);q()}
function q(){const Q=L[lv].q[qi],bar=`<div class="bar"><span>Level ${lv+1} · ${qi+1}/7</span><span>⭐ ${S.score}</span><span id="tt">⏱ ${t}s</span></div>`;
go(`${tops()}<div style="margin-top:34px"></div>${bar}<div class="owl" style="font-size:44px">🦉</div><div class="panel" id="pn" style="position:relative"><div class="t" style="font-size:20px;margin-bottom:8px">${typeof Q[0]=='string'&&Q[0].length>1?Q[0]:Q[1]}</div><div id="bd"></div><div class="hint" id="ht"></div></div>`,L[lv].bg);
if(Q[0]=='c')clk(Q);else if(Q[0]=='o')ord(Q);else mcq(Q);
if(!S.sparkDone){const s=document.createElement('span');s.className='spark';s.textContent='✨';s.style.cssText=`left:${Math.random()*85}%;top:${Math.random()*90}%`;s.onclick=()=>{S.sparkDone=true;t+=10;S.score+=50;snd(900);s.remove();$('ht').style.color='#2c9c3c';$('ht').textContent='✨ Hidden clue! +10 bonus seconds!'};$('pn').appendChild(s)}}
function bad(){t=Math.max(1,t-5);snd(150);$('pn').classList.remove('shake');void $('pn').offsetWidth;$('pn').classList.add('shake');$('ht').style.color='';$('ht').textContent=hints[Math.floor(Math.random()*3)]+' (−5s)'}
function good(){S.score+=100;snd(660);qi++;setTimeout(()=>qi<7?q():win(),500)}
function mcq(Q){$('bd').innerHTML=Q[1].map((o,i)=>`<button class="opt" onclick="pick(this,${i},${Q[2]})">${o}</button>`).join('');window.pick=(b,i,c)=>{if(i==c){b.classList.add('ok');good()}else{b.classList.add('no');bad()}}}
function ord(Q){const it=Q[2];let n=0;$('bd').innerHTML=shuf(it).map(o=>`<button class="opt" data-o="${o}">${o}</button>`).join('')+'<div>Tap in the right order!</div>';
document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(b.classList.contains('ok'))return;if(b.dataset.o==it[n]){b.classList.add('ok');b.textContent=(n+1)+'. '+b.dataset.o;n++;snd(500+n*80);if(n==it.length)good()}else bad()})}
function clk(Q){let h=12,m=0;const d=()=>{const ha=(h%12)*30+m/2,ma=m*6;let n='';for(let i=1;i<=12;i++){const a=i*30*Math.PI/180;n+=`<text x="${100+78*Math.sin(a)}" y="${106-78*Math.cos(a)}" text-anchor="middle" font-size="16" font-family="Fredoka" fill="#172B4D">${i}</text>`}
$('ck2').innerHTML=`<svg viewBox="0 0 200 200" width="220"><circle cx="100" cy="100" r="96" fill="#fff" stroke="#F5C451" stroke-width="8"/>${n}<line x1="100" y1="100" x2="100" y2="48" stroke="#172B4D" stroke-width="7" stroke-linecap="round" transform="rotate(${ha} 100 100)"/><line x1="100" y1="100" x2="100" y2="26" stroke="#48C6B5" stroke-width="4" stroke-linecap="round" transform="rotate(${ma} 100 100)"/><circle cx="100" cy="100" r="6" fill="#F5834F"/></svg><div class="t" style="font-size:22px">${h}:${String(m).padStart(2,'0')}</div>`};
$('bd').innerHTML=`<div id="ck2"></div><div class="row"><button class="btn" id="a">Hour +1</button><button class="btn" id="b">Minute +5</button></div><button class="btn" id="c" style="background:var(--teal)">Check ✔</button>`;
$('a').onclick=()=>{h=h%12+1;snd(400);d()};$('b').onclick=()=>{m=(m+5)%60;snd(450);d()};$('c').onclick=()=>{h==Q[2]&&m==Q[3]?good():bad()};d()}
function win(){clearInterval(tm);const first=!S.done.includes(lv);if(first){S.done.push(lv);const g=lv==4?2:1;S.gears+=g;S.score+=t*2;}S.u=Math.max(S.u,Math.min(5,lv+2));
go(`<div style="font-size:80px">⚙️</div><h2>${first?(lv==4?'2 clock pieces':'Clock piece')+' recovered!':'Well done!'}</h2><div class="panel"><b>${L[lv].t}</b> cleared!<br>Time bonus: +${first?t*2:0} · ⚙️ ${S.gears}/6</div>
<button class="btn" onclick="${S.done.length==5&&lv==4?'end()':'map()'}">${lv==4?'Restore Time ›':'Back to Worlds ›'}</button>`,L[lv].bg);snd(880)}
function end(){const r=S.score>=3800?'Grand Time Guardian':S.score>=2800?'Master Time Keeper':'Time Apprentice';
go(`<h1>TIME RESTORED!</h1><div style="font-size:80px">🕰️✨</div><div class="owl">🦉</div><b>“Tick-tock! You did it, ${S.name||'Guardian'}!”</b>
<div class="panel" style="margin-top:8px"><h2>${r} Rank!</h2><div>✅ Time stolen: 60s · ⚙️ Clock pieces: ${S.gears}/6</div><div>⭐ Levels cleared: ${S.done.length}/5</div><div class="t" style="font-size:28px;margin-top:6px">TOTAL SCORE: ${S.score}</div></div>
<button class="btn" onclick="S.u=1;S.score=0;S.gears=0;S.done=[];s1()">↻ Return to Main Menu</button>`,'linear-gradient(#ffe7a8,#9fd6ff)')}

const OWL=`display:inline-block;width:52px;height:52px;border-radius:50%;border:3px solid #F5C451;background:url(${IMG.s1}) 9.7% 70.3%/615% auto`;
const AV=(i,z=36)=>`<i style="display:inline-block;width:${z}px;height:${z}px;border-radius:50%;border:3px solid #F5C451;vertical-align:middle;background:url(${IMG.s3}) ${i?63.9:37.6}% 39.7%/592% auto"></i>`;
L.forEach((l,i)=>l.bg=`linear-gradient(rgba(255,244,217,.3),rgba(23,43,77,.35)),url(${IMG.c[i]}) center/cover`);
go=(x,bg)=>{A.style.padding='';A.style.setProperty('--bg',bg||'');A.innerHTML=x};
const hs=(l,t,w,h,oc)=>`<div class="hs" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%" onclick="${oc}"></div>`;
const rg=(l,t,w,h,r='')=>`<div class="ring ${r}" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%"></div>`;
function stg(img,ar,inner,post='',bg='#172B4D'){A.style.padding='0';A.style.setProperty('--bg',bg);A.innerHTML=`<div class="stg" style="background-image:url(${img});aspect-ratio:${ar};width:min(100vw,${ar*100}vh)">${inner}</div>${post}<div id="rot">↻ Rotate your phone sideways for the best view</div>`}
const tg=()=>{S.snd=!S.snd;snd(500)},st=()=>alert('Settings: tap the speaker to turn sound on or off.');
const top2=(a,b)=>hs(a,2,6.5,11.5,'tg()')+hs(b,2,6.5,11.5,'st()');
function s1(){stg(IMG.s1,16/9,top2(2,91.5)+hs(31,71,38,14,'startAdv()'))}
function startAdv(){snd(200);const s=A.firstChild;s.style.transition='filter 1s';s.style.filter='grayscale(1) brightness(.55)';s.insertAdjacentHTML('beforeend','<div style="position:absolute;inset:0;background:rgba(123,79,214,.45)"></div><div class="t" style="position:absolute;left:0;right:0;top:44%;font-size:5cqw;color:#fff;text-shadow:0 2px 8px #000">⏸ Time has stopped…</div>');setTimeout(s2,1500)}
function s2(){stg(IMG.s2,16/9,hs(89,3,10,7,'s3()')+hs(34,85,40,12,'s3()'))}
function s3(){const C=['#2a62d6','#2fa84f','#7b4fd6','#f5834f'],X=['🎩','🕶️','👑','🪶'],cx=[76.4,81.4,86.4,90.8],ax=[76.9,81.9,86.3,90.6];
let m=top2(83.5,91.5)+hs(30,30,19,43,'S.hero=0;s3()')+hs(52,30,19,43,'S.hero=1;s3()')+rg(S.hero?52:30,30,19,43,'r').replace('#48C6B5',S.col);
C.forEach((c,i)=>m+=hs(cx[i],43.1,4,7.1,`S.col='${c}';s3()`)+(S.col==c?rg(cx[i]-.4,42.6,4.8,8.1):''));
X.forEach((a,i)=>m+=hs(ax[i],57.5,5,8.5,`S.acc='${a}';s3()`)+(S.acc==a?rg(ax[i]-.4,57,5.8,9.5):''));
m+=`<input id="nm" placeholder="Your Name (Optional)" value="${S.name}" maxlength="14" style="position:absolute;left:43.5%;top:75.6%;width:21.5%;height:6.6%;background:#f8edcb;border:0;font:800 2cqw Nunito;color:#172B4D;text-align:center;padding:0;margin:0"onchange="S.name=this.value">`+hs(31,84,38,13,"S.name=$('nm').value;map()");stg(IMG.s3,16/9,m)}
function map(){clearInterval(tm);const xs=[22,330,633,925,1228],ws=[296,290,279,290,292];let m='';
xs.forEach((x,i)=>{const p=`left:${x/15.36}%;top:39.8%;width:${ws[i]/15.36}%;height:58.4%`;if(i<S.u)m+=hs(x/15.36,39.8,ws[i]/15.36,58.4,`play(${i})`)+(S.done.includes(i)?`<div class="t" style="position:absolute;left:${x/15.36+ws[i]/15.36-5}%;top:41%;font-size:3.5cqw">✅</div>`:'');else m+=`<div style="position:absolute;${p};background:rgba(23,43,77,.7);border-radius:3cqw;display:flex;align-items:center;justify-content:center;font-size:7cqw">🔒</div>`});
const all=S.done.length==5;
stg(IMG.band,1536/565,m,`<div class="bar" style="margin-top:12px;width:min(100vw,900px)"><span>${AV(S.hero)} ${S.name||'Time Guardian'}</span><span>⚙️ ${S.gears}/6</span><span>⭐ ${S.score}</span></div>${all?'<button class="btn" onclick="end()">Restore the Master Clock ›</button>':''}`,'linear-gradient(#7fd0ff,#cdeeff)')}
function end(){const r=S.score>=3800?'Grand Time Guardian':S.score>=2800?'Master Time Keeper':'Time Apprentice';
stg(IMG.s5,1365/768,hs(34.5,84.5,39,12.5,'resetGame()')+`<div style="position:absolute;left:30.5%;top:56.5%;width:51.5%;height:27%;background:#f7e8c4;border-radius:2cqw;text-align:center;font:800 2.1cqw Nunito;color:#172B4D;padding-top:.5cqw"><div class="t" style="font-size:3.3cqw;color:#c9822b">${r} Rank!</div>FINAL ADVENTURE SCORE<br>✅ Time Stolen: 60s · ⚙️ Clock Pieces: ${S.gears}/6<br>⭐ Levels Cleared: ${S.done.length}/5<div class="t" style="font-size:3.4cqw">TOTAL SCORE: ${S.score}</div></div>`)}
function resetGame(){S.u=1;S.score=0;S.gears=0;S.done=[];s1()}
/* ===== v2: background music, avatar everywhere, full-screen levels, new map/win/end ===== */
const WC=['#c9822b','#2b9aa8','#c0392b','#4f7ad6','#7b4fd6'];
const SCALE=[523.25,587.33,659.25,783.99,880],MEL=[0,2,4,2,1,3,4,2,0,1,3,2,4,3,1,0];
const CHORDS=[{r:130.81,n:[261.63,329.63,392]},{r:110,n:[220,261.63,329.63]},{r:87.31,n:[174.61,220,261.63]},{r:98,n:[196,246.94,293.66]}];
const MU={ctx:null,mg:null,on:false,step:0,next:0,timer:null,
 start(){
  if(!this.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;this.ctx=new C();this.mg=this.ctx.createGain();this.mg.gain.value=0;this.mg.connect(this.ctx.destination)}
  if(this.ctx.state=='suspended')this.ctx.resume();
  if(this.on)return;this.on=true;this.step=0;this.next=this.ctx.currentTime+0.1;
  this.timer=setInterval(()=>this.sched(),100);
 },
 tone(f,t,d,type,vol){const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(this.mg);o.start(t);o.stop(t+d+0.05)},
 hat(t,vol){const n=Math.floor(this.ctx.sampleRate*0.04),b=this.ctx.createBuffer(1,n,this.ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=this.ctx.createBufferSource(),g=this.ctx.createGain();s.buffer=b;g.gain.value=vol;s.connect(g);g.connect(this.mg);s.start(t)},
 sched(){
  this.mg.gain.value=S.snd?0.5:0;
  const beat=60/112/2;
  while(this.next<this.ctx.currentTime+0.5){
   const s=this.step%8,c=CHORDS[Math.floor(this.step/8)%4],t=this.next;
   if(s%4==0)this.tone(c.r,t,0.5,'triangle',0.22);
   this.tone(c.n[s%3]*2,t,0.2,'sine',0.05);
   if(s%2==0)this.tone(SCALE[MEL[this.step%MEL.length]],t,0.28,'triangle',0.09);
   if(s%2==1)this.hat(t,0.035);
   this.step++;this.next+=beat;
  }
 }
};
const _sa=startAdv;
startAdv=function(){try{MU.start()}catch(e){}_sa()};


function map(){clearInterval(tm);const all=S.done.length==5;
go(`<div class="scr">${hud()}<h2 class="ttl">Choose a Magical World!</h2><div class="worlds">${L.map((l,i)=>{const open=i<S.u,cl=S.done.includes(i);return `<div class="wcard ${open?'':'lock'}" style="background:${WC[i]}" onclick="${open?`play(${i})`:''}"><span class="badge">${!open?'🔒':cl?'✅ Cleared':'Level '+(i+1)}</span><div class="we">${open?l.e:'🔒'}</div><div class="wt">${open?l.t:'Locked'}</div><div class="ws">${!open?'Finish the world before':cl?'Play again ›':'Enter world ›'}</div></div>`}).join('')}</div>${all?'<button class="btn" onclick="end()">Restore the Master Clock ›</button>':''}</div>`,'linear-gradient(#7fd0ff,#cdeeff 60%,#9fd98a)')}

function q(){const Q=L[lv].q[qi],W=L[lv],type=(Q[0]=='c'||Q[0]=='o')?'wide':'mcq';
const dots=W.q.map((_,i)=>`<i class="dt ${i<qi?'d':i==qi?'c':''}"></i>`).join('');
go(`<div class="scr">${hud(`<span id="tt" class="tm">⏱ ${t}s</span>`)}<div class="banner" style="background-image:url(${IMG.c[lv]})"><div class="bt">${W.e} Level ${lv+1} · ${W.t}</div></div><div class="trail">${dots}</div><div class="qcard" id="pn"><div class="tick"><div class="owl" style="font-size:44px">🦉</div><span>Tick-Tock says…</span></div><div class="qtext">${typeof Q[0]=='string'&&Q[0].length>1?Q[0]:Q[1]}</div><div id="bd" class="${type}"></div><div class="hint" id="ht"></div></div></div>`,'linear-gradient(#cdeeff,#fff4d9)');
if(Q[0]=='c')clk(Q);else if(Q[0]=='o')ord(Q);else mcq(Q);
if(!S.sparkDone){const s=document.createElement('span');s.className='spark';s.textContent='✨';s.style.cssText=`left:${Math.random()*85}%;top:${Math.random()*85}%`;s.onclick=()=>{S.sparkDone=true;t+=10;S.score+=50;snd(900);s.remove();$('ht').style.color='#2c9c3c';$('ht').textContent='✨ Hidden clue! +10 bonus seconds!'};$('pn').appendChild(s)}}

function win(){clearInterval(tm);const first=!S.done.includes(lv);if(first){S.done.push(lv);S.gears+=lv==4?2:1;S.score+=t*2}S.u=Math.max(S.u,Math.min(5,lv+2));
go(`<div class="confetti">${confetti()}</div><div class="scr" style="justify-content:center;min-height:90vh"><div style="font-size:90px">⚙️</div><h1 style="font-size:clamp(30px,6vw,50px)">${first?(lv==4?'2 clock pieces recovered!':'Clock piece recovered!'):'Well done, Guardian!'}</h1>${av(120)}<div class="panel" style="max-width:560px"><b>${L[lv].t}</b> cleared!<br>Time bonus: +${first?t*2:0} · ⚙️ ${S.gears}/6 · ⭐ ${S.score}</div><button class="btn" style="font-size:24px" onclick="${S.done.length==5&&lv==4?'end()':'map()'}">${lv==4?'Restore Time ›':'Back to Worlds ›'}</button></div>`,'linear-gradient(#cdeeff,#fff4d9)');snd(880)}

function end(){const r=S.score>=3800?'Grand Time Guardian':S.score>=2800?'Master Time Keeper':'Time Apprentice';
go(`<div class="confetti">${confetti()}</div><div class="scr" style="justify-content:center;min-height:90vh"><h1>TIME RESTORED!</h1><div style="font-size:80px">🕰️✨</div>${av(140)}<div class="owl">🦉</div><b style="font-size:22px">“Tick-tock! You did it, ${S.name||'Guardian'}!”</b><div class="panel" style="max-width:560px"><h2>${r} Rank!</h2><div>✅ Time stolen: 60s · ⚙️ Clock pieces: ${S.gears}/6</div><div>⭐ Levels cleared: ${S.done.length}/5</div><div class="t" style="font-size:30px;margin-top:6px">TOTAL SCORE: ${S.score}</div></div><button class="btn" onclick="resetGame()">↻ Play Again</button></div>`,'linear-gradient(#ffe7a8,#9fd6ff)')}

/* ===== v3: hero creator, gear shop, daily challenge, read-aloud, hints, big text ===== */
const COLS=[{c:'#2a62d6',n:'Ocean Blue',p:0},{c:'#2fa84f',n:'Leaf Green',p:0},{c:'#7b4fd6',n:'Royal Purple',p:0},{c:'#f5834f',n:'Sunset Orange',p:0},{c:'#e84f9b',n:'Bubblegum Pink',p:8},{c:'#e0a526',n:'Sunshine Gold',p:8},{c:'#3a3f4b',n:'Midnight Charcoal',p:8},{c:'#d63b3b',n:'Cherry Red',p:10}];
const ACCS=[{k:'hat',n:'Top Hat',e:'🎩',p:0},{k:'glasses',n:'Cool Shades',e:'🕶️',p:0},{k:'crown',n:'Royal Crown',e:'👑',p:0},{k:'feather',n:'Explorer Feather',e:'🪶',p:0},{k:'cap',n:'Sporty Cap',e:'🧢',p:10},{k:'bow',n:'Hair Bow',e:'🎀',p:12},{k:'star',n:'Star Badge',e:'⭐',p:15},{k:'wizard',n:'Wizard Hat',e:'🧙',p:20}];
const ACC_SVG={
 hat:'<rect x="26" y="22" width="48" height="6" rx="3" fill="#222"/><rect x="36" y="2" width="28" height="22" rx="4" fill="#222"/><rect x="36" y="17" width="28" height="4" fill="#e0a526"/>',
 glasses:'<rect x="34" y="41" width="13" height="10" rx="4" fill="#111" opacity=".9"/><rect x="53" y="41" width="13" height="10" rx="4" fill="#111" opacity=".9"/><line x1="47" y1="45" x2="53" y2="45" stroke="#111" stroke-width="2"/>',
 crown:'<path d="M32 26 L36 10 L43 20 L50 6 L57 20 L64 10 L68 26Z" fill="#F5C451" stroke="#b9791a" stroke-width="1.5"/>',
 feather:'<path d="M74 26 Q94 4 86 -8 Q70 2 66 22Z" fill="#48C6B5" stroke="#2c9c8a"/>',
 cap:'<path d="M28 36 Q28 18 50 18 Q72 18 72 36Z" fill="#d63b3b"/><rect x="58" y="31" width="24" height="6" rx="3" fill="#d63b3b"/>',
 bow:'<path d="M68 18 L84 8 L84 28Z M68 18 L52 8 L52 28Z" fill="#e84f9b"/><circle cx="68" cy="18" r="3" fill="#c93a84"/>',
 star:'<polygon points="50,76 53,83 61,83 55,88 57,96 50,91 43,96 45,88 39,83 47,83" fill="#F5C451" stroke="#b9791a"/>',
 wizard:'<path d="M24 24 L50 -8 L76 24Z" fill="#4f7ad6"/><rect x="20" y="22" width="60" height="6" rx="3" fill="#3a5fb0"/><circle cx="46" cy="8" r="2" fill="#F5C451"/><circle cx="58" cy="0" r="1.6" fill="#F5C451"/>'
};
const TODAY=(()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()})();
const DATE_TXT=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short'});
let MODE='level',hintUsed=false,DQ=[];
S.acc='hat';S.coins=0;S.big=false;
S.own=COLS.filter(x=>!x.p).map(x=>x.c).concat(ACCS.filter(x=>!x.p).map(x=>x.k));

/* Character drawn in code, so outfit colour and accessory always show */
function hero(z=100,h=S.hero,c=S.col,a=S.acc){
 const dark=h==0?'#6b3e1e':'#2e1a0e';
 const back=h==1?`<path d="M26 44 Q24 14 50 14 Q76 14 74 44 L78 96 Q50 104 22 96Z" fill="${dark}"/><circle cx="50" cy="12" r="8" fill="${dark}"/>`:'';
 const front=h==0?`<path d="M28 42 Q26 20 50 20 Q74 20 72 42 Q66 31 56 32 Q48 26 40 32 Q32 33 28 42Z" fill="${dark}"/>`:`<path d="M28 42 Q30 22 50 22 Q70 22 72 42 Q60 31 50 32 Q40 31 28 42Z" fill="${dark}"/>`;
 return `<svg width="${z}" height="${Math.round(z*1.3)}" viewBox="0 -10 100 130" style="overflow:visible;display:block">${back}<rect x="18" y="68" width="12" height="28" rx="6" fill="${c}"/><rect x="70" y="68" width="12" height="28" rx="6" fill="${c}"/><circle cx="24" cy="98" r="5" fill="#f6c9a0"/><circle cx="76" cy="98" r="5" fill="#f6c9a0"/><rect x="30" y="66" width="40" height="40" rx="14" fill="${c}"/><rect x="37" y="104" width="10" height="12" rx="4" fill="#2b3a67"/><rect x="53" y="104" width="10" height="12" rx="4" fill="#2b3a67"/><circle cx="50" cy="44" r="21" fill="#f6c9a0"/>${front}<circle cx="42" cy="47" r="3.2" fill="#172B4D"/><circle cx="58" cy="47" r="3.2" fill="#172B4D"/><path d="M43 56 Q50 62 57 56" stroke="#172B4D" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="36" cy="55" rx="4" ry="2.5" fill="#ff9aa2" opacity=".6"/><ellipse cx="64" cy="55" rx="4" ry="2.5" fill="#ff9aa2" opacity=".6"/>${ACC_SVG[a]||''}</svg>`;
}
function hud(mid=''){return `<div class="hud"><div class="grp">${hero(54)}<b>${S.name||'Time Guardian'}</b></div><div class="grp">${mid}<span>⚙️ ${S.gears}/6</span><span>🪙 ${S.coins}</span><span>⭐ ${S.score}</span></div><div class="grp"><button class="btn hb" onclick="S.snd=!S.snd;this.textContent=S.snd?'🔊':'🔇'">${S.snd?'🔊':'🔇'}</button><button class="btn hb" onclick="S.big=!S.big;A.classList.toggle('big',S.big);this.style.background=S.big?'#7be08a':''">Aa</button><button class="btn hb" onclick="map()">🏠</button></div></div>`}
function confetti(){return Array.from({length:28},()=>`<span style="left:${(Math.random()*100).toFixed(1)}%;animation-delay:${(Math.random()*1.5).toFixed(2)}s;animation-duration:${(2.5+Math.random()*2).toFixed(2)}s">${['⭐','⚙️','🎉','✨','🕰️'][Math.floor(Math.random()*5)]}</span>`).join('')}

/* Speech */
function speak(s){try{if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s);u.rate=0.9;u.pitch=1.1;speechSynthesis.speak(u)}catch(e){}}
function readQ(){const Q=MODE=='daily'?DQ[qi]:L[lv].q[qi];const hasText=typeof Q[0]=='string'&&Q[0].length>1;let s=hasText?Q[0]:Q[1];if(hasText&&Array.isArray(Q[1]))s+='. The answers are: '+Q[1].map((o,i)=>(i+1)+', '+o).join('. ');speak(s)}

/* Daily challenge: same five puzzles for everyone on the same date */
function dailyQs(){let sd=TODAY;const R=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
 const pick=a=>a[Math.floor(R()*a.length)];
 const fmt=r=>{const x=((r%720)+720)%720;return `${Math.floor(x/60)%12||12}:${String(x%60).padStart(2,'0')}`};
 const mk=(text,correct,wrongs)=>{const o=[correct,...wrongs];for(let i=o.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return [text,o.map(String),o.indexOf(correct)]};
 const out=[];
 let h=1+Math.floor(R()*12),m=pick([0,15,30,45]),add=pick([20,35,50,65]),r0=h*60+m;
 out.push(mk(`The clock shows ${fmt(r0)}. What time is it ${add} minutes later?`,fmt(r0+add),[fmt(r0+add+15),fmt(r0+add-15),fmt(r0+add+30)]));
 const d=1+Math.floor(R()*4),mm=pick([0,15,30,45]),tot=d*60+mm;
 out.push(mk(`A class lasts ${d} hour${d>1?'s':''} and ${mm} minutes. How many minutes is that?`,String(tot),[String(tot+5),String(tot-10),String(tot+15)]));
 const n=2+Math.floor(R()*5);
 out.push(mk(`How many minutes are in ${n} hours?`,String(n*60),[String(n*50),String(n*6),String(n*60+30)]));
 const k=pick([5,10,15]),c=3+Math.floor(R()*3);
 out.push(mk(`A clock ticks every ${k} minutes. How many minutes after ${c} ticks?`,String(c*k),[String((c+1)*k),String((c-1)*k),String(c*k+5)]));
 const a=pick([3,4,6,7]);
 out.push(mk(`What comes next in the pattern: ${a}, ${2*a}, ${3*a}, __ ?`,String(4*a),[String(5*a),String(4*a+2),String(4*a-1)]));
 return out;
}
function startDaily(){if(S.dailyKey===TODAY)return;MODE='daily';qi=0;DQ=dailyQs();clearInterval(tm);q()}
function dailyEnd(){S.dailyKey=TODAY;S.coins+=15;S.score+=100;snd(880);
 go(`<div class="confetti">${confetti()}</div><div class="scr" style="justify-content:center;min-height:90vh"><div style="font-size:80px">📅🏆</div><h1>Daily Challenge Complete!</h1>${hero(130)}<div class="panel" style="max-width:560px">You earned <b>+15 🪙 coins</b> and <b>+100 ⭐</b>!<br>Come back tomorrow for a new puzzle.</div><button class="btn" style="font-size:24px" onclick="map()">Back to Worlds ›</button></div>`,'linear-gradient(#ffe7a8,#cdeeff)')}

/* Hints: one per level, costs 10 seconds */
function msg(s){const h=$('ht');if(h){h.style.color='#2c6fb0';h.textContent=s}}
function hint(){if(MODE!='level'||hintUsed)return;hintUsed=true;t=Math.max(1,t-10);const e=$('tt');if(e)e.textContent='⏱ '+t+'s';const b=$('hbtn');if(b)b.disabled=true;
 const Q=L[lv].q[qi];
 if(Q[0]=='c'){window.clkHint&&clkHint();msg('💡 The short hand is in the right place now! (−10s)')}
 else if(Q[0]=='o'){window.ordHint&&ordHint();msg('💡 I placed the next one for you! (−10s)')}
 else{const bs=[...document.querySelectorAll('#bd .opt')];const wr=bs.map((x,i)=>i).filter(i=>i!=Q[2]&&!bs[i].disabled);if(wr.length){const i=wr[Math.floor(Math.random()*wr.length)];bs[i].disabled=true;bs[i].classList.add('dis')}msg('💡 One wrong answer is crossed out! (−10s)')}
}

/* Question screen: full width, crisp level picture, tools for read-aloud and hints */
function play(i){MODE='level';lv=i;qi=0;t=L[i].time;S.sc0=S.score;S.c0=S.coins;S.sparkDone=false;hintUsed=false;clearInterval(tm);
 tm=setInterval(()=>{t--;const e=$('tt');if(e)e.textContent='⏱ '+t+'s';if(t<=0){clearInterval(tm);A.insertAdjacentHTML('beforeend',`<div class="ov"><div class="panel"><h2>⌛ Out of time!</h2>Tick-Tock will give you more time. Try again!<br><button class="btn" onclick="S.score=S.sc0;S.coins=S.c0;play(${i})">Retry</button></div></div>`)}},1000);q()}
function q(){
 if(MODE=='daily'){return qScreen(DQ[qi],DQ.length,`<div class="banner dbn">📅 Daily Challenge · ${DATE_TXT}</div>`,'📅 Daily',false)}
 const W=L[lv];
 qScreen(W.q[qi],7,`<div class="banner lbn"><img class="pic" src="${IMG.c[lv]}" alt=""><div class="scene">${W.e}</div><div class="bt">Level ${lv+1} · ${W.t}</div></div>`,`<span id="tt" class="tm">⏱ ${t}s</span>`,true)}
function qScreen(Q,n,bn,mid,lvl){
 const type=(Q[0]=='c'||Q[0]=='o')?'wide':'mcq';
 const dots=Array.from({length:n},(_,i)=>`<i class="dt ${i<qi?'d':i==qi?'c':''}"></i>`).join('');
 const tools=`<button class="btn hb" onclick="readQ()">🔈 Read to me</button>${lvl?`<button class="btn hb" id="hbtn" onclick="hint()" ${hintUsed?'disabled':''}>💡 Hint</button>`:''}`;
 go(`<div class="scr">${hud(mid)}${bn}<div class="trail">${dots}</div><div class="qcard" id="pn"><div class="tick">${hero(70)}<div class="owl" style="font-size:40px">🦉</div><span>Tick-Tock says…</span></div><div class="tools">${tools}</div><div class="qtext">${typeof Q[0]=='string'&&Q[0].length>1?Q[0]:Q[1]}</div><div id="bd" class="${type}"></div><div class="hint" id="ht"></div></div></div>`,'linear-gradient(#cdeeff,#fff4d9)');
 if(Q[0]=='c')clk(Q);else if(Q[0]=='o')ord(Q);else mcq(Q);
 if(lvl&&!S.sparkDone){const s=document.createElement('span');s.className='spark';s.textContent='✨';s.style.cssText=`left:${Math.random()*85}%;top:${Math.random()*85}%`;s.onclick=()=>{S.sparkDone=true;t+=10;S.score+=50;snd(900);s.remove();msg('✨ Hidden clue! +10 bonus seconds!')};const p=$('pn');if(p)p.appendChild(s)}
}
function good(){S.score+=100;S.coins+=2;snd(660);qi++;const daily=MODE=='daily',n=daily?DQ.length:7;setTimeout(()=>qi<n?q():(daily?dailyEnd():win()),500)}
function bad(){if(MODE=='level')t=Math.max(1,t-5);snd(150);const p=$('pn');if(p){p.classList.remove('shake');void p.offsetWidth;p.classList.add('shake')}const h=$('ht');if(h){h.style.color='';h.textContent=hints[Math.floor(Math.random()*3)]+(MODE=='level'?' (−5s)':'')}}
function ord(Q){const it=Q[2];let n=0;$('bd').innerHTML=shuf(it).map(o=>`<button class="opt" data-o="${o}">${o}</button>`).join('')+'<div>Tap in the right order!</div>';
 const tap=b=>{if(b.classList.contains('ok'))return;if(b.dataset.o==it[n]){b.classList.add('ok');b.textContent=(n+1)+'. '+b.dataset.o;n++;snd(500+n*80);if(n==it.length)good()}else bad()};
 document.querySelectorAll('#bd .opt').forEach(b=>b.onclick=()=>tap(b));
 window.ordHint=()=>{const b=[...document.querySelectorAll('#bd .opt')].find(x=>!x.classList.contains('ok')&&x.dataset.o==it[n]);if(b)tap(b)}}
function clk(Q){let h=12,m=0;const d=()=>{const ha=(h%12)*30+m/2,ma=m*6;let n='';for(let i=1;i<=12;i++){const a=i*30*Math.PI/180;n+=`<text x="${100+78*Math.sin(a)}" y="${106-78*Math.cos(a)}" text-anchor="middle" font-size="16" font-family="Fredoka" fill="#172B4D">${i}</text>`}
 $('ck2').innerHTML=`<svg viewBox="0 0 200 200" width="220"><circle cx="100" cy="100" r="96" fill="#fff" stroke="#F5C451" stroke-width="8"/>${n}<line x1="100" y1="100" x2="100" y2="48" stroke="#172B4D" stroke-width="7" stroke-linecap="round" transform="rotate(${ha} 100 100)"/><line x1="100" y1="100" x2="100" y2="26" stroke="#48C6B5" stroke-width="4" stroke-linecap="round" transform="rotate(${ma} 100 100)"/><circle cx="100" cy="100" r="6" fill="#F5834F"/></svg><div class="t" style="font-size:22px">${h}:${String(m).padStart(2,'0')}</div>`};
 $('bd').innerHTML=`<div id="ck2"></div><div class="row"><button class="btn" id="a">Hour +1</button><button class="btn" id="b">Minute +5</button></div><button class="btn" id="c" style="background:var(--teal)">Check ✔</button>`;
 $('a').onclick=()=>{h=h%12+1;snd(400);d()};$('b').onclick=()=>{m=(m+5)%60;snd(450);d()};$('c').onclick=()=>{h==Q[2]&&m==Q[3]?good():bad()};
 window.clkHint=()=>{h=Q[2];d()};d()}

/* Map: worlds, daily challenge, shop and hero buttons */
function map(){clearInterval(tm);MODE='level';const all=S.done.length==5;
 const front=(()=>{for(let i=0;i<S.u;i++)if(!S.done.includes(i))return i;return -1})();
 const dDone=S.dailyKey===TODAY;
 const cards=L.map((l,i)=>{const open=i<S.u,cl=S.done.includes(i);return `<div class="wcard ${open?'':'lock'}" style="background:${WC[i]}" onclick="${open?`play(${i})`:''}">${i==front?`<div class="here">${hero(46)}</div>`:''}<span class="badge">${!open?'🔒':cl?'✅ Cleared':'Level '+(i+1)}</span><div class="we">${open?l.e:'🔒'}</div><div class="wt">${open?l.t:'Locked'}</div><div class="ws">${!open?'Finish the world before':cl?'Play again ›':'Enter world ›'}</div></div>`}).join('');
 const daily=`<div class="wcard daily ${dDone?'lock':''}" ${dDone?'':'onclick="startDaily()"'}><span class="badge">${dDone?'✅ Done':'NEW'}</span><div class="we">📅</div><div class="wt">Daily Challenge</div><div class="ws">${dDone?'Come back tomorrow!':'5 quick puzzles · +15 🪙'}</div></div>`;
 go(`<div class="scr">${hud()}<h2 class="ttl">Choose a Magical World!</h2><div class="worlds">${cards}${daily}</div><div class="row2"><button class="btn" onclick="shop()">🛒 Gear Shop</button><button class="btn" onclick="s3()">🧍 Change Hero</button></div>${all?'<button class="btn" onclick="end()">Restore the Master Clock ›</button>':''}</div>`,'linear-gradient(#7fd0ff,#cdeeff 60%,#9fd98a)')}

/* Gear shop */
function shop(){
 const items=(list,kind)=>list.map(x=>{const key=kind=='c'?x.c:x.k,own=S.own.includes(key),eq=kind=='c'?S.col==x.c:S.acc==x.k;
  const btn=own?`<button class="btn sb" onclick="wear('${kind}','${key}')">${eq?'✔ Wearing':'Wear'}</button>`:`<button class="btn sb" ${S.coins<x.p?'disabled':''} onclick="buy('${key}',${x.p})">Buy 🪙${x.p}</button>`;
  return `<div class="shopi"><div class="sprev" style="${kind=='c'?'background:'+x.c:''}">${kind=='c'?'':x.e}</div><b>${x.n}</b>${btn}</div>`}).join('');
 go(`<div class="scr">${hud()}<h2 class="ttl">🛒 Gear Shop</h2><div class="panel" style="max-width:920px"><b>Outfit colours</b><div class="shopg">${items(COLS,'c')}</div><br><b>Accessories</b><div class="shopg">${items(ACCS,'a')}</div></div><button class="btn" onclick="map()">‹ Back to Worlds</button></div>`,'linear-gradient(#cdeeff,#fff4d9)')}
function buy(key,p){if(S.coins<p||S.own.includes(key))return;S.coins-=p;S.own.push(key);shop()}
function wear(kind,key){if(kind=='c')S.col=key;else S.acc=key;shop()}

/* Hero creator with live preview (replaces the old picture screen) */
function pickC(c){if(S.own.includes(c)){S.col=c;s3()}else alert('Unlock this colour in the 🛒 Gear Shop!')}
function pickA(k){if(S.own.includes(k)){S.acc=k;s3()}else alert('Unlock this accessory in the 🛒 Gear Shop!')}
function s3(){
 const hs=[['Brave Explorer'],['Smart Dreamer']];
 go(`<div class="scr"><h2 class="ttl">Create Your Time Guardian</h2><div class="creator"><div class="cprev"><div class="pbox" style="background:linear-gradient(#cdeeff,#fff4d9)">${hero(190)}</div><input id="nm" class="nm" placeholder="Your Name (Optional)" maxlength="14" value="${S.name}" oninput="S.name=this.value"></div><div class="copts"><div class="cgroup"><b>1. Pick your hero</b><div class="row">${hs.map((h,i)=>`<div class="hcard ${S.hero==i?'sel':''}" onclick="S.hero=${i};s3()"><div style="display:flex;justify-content:center">${hero(64,i)}</div>${h[0]}</div>`).join('')}</div></div><div class="cgroup"><b>2. Outfit colour</b><div>${COLS.map(x=>{const ok=S.own.includes(x.c);return `<span class="sw ${S.col==x.c?'sel':''} ${ok?'':'lk'}" style="background:${x.c}" title="${x.n}" onclick="pickC('${x.c}')">${ok?'':'🔒'}</span>`}).join('')}</div></div><div class="cgroup"><b>3. Accessory</b><div>${ACCS.map(x=>{const ok=S.own.includes(x.k);return `<span class="ab ${S.acc==x.k?'sel':''} ${ok?'':'lk'}" onclick="pickA('${x.k}')">${x.e}<small>${x.n}</small></span>`}).join('')}</div></div><button class="btn" style="font-size:24px" onclick="map()">Let’s Go! ›</button></div></div></div>`,'linear-gradient(#cdeeff,#fff4d9)')}

/* Level won */
function win(){clearInterval(tm);const first=!S.done.includes(lv);if(first){S.done.push(lv);S.gears+=lv==4?2:1;S.score+=t*2;S.coins+=10}S.u=Math.max(S.u,Math.min(5,lv+2));
 go(`<div class="confetti">${confetti()}</div><div class="scr" style="justify-content:center;min-height:90vh"><div style="font-size:80px">⚙️</div><h1 style="font-size:clamp(30px,6vw,50px)">${first?(lv==4?'2 clock pieces recovered!':'Clock piece recovered!'):'Well done, Guardian!'}</h1>${hero(130)}<div class="panel" style="max-width:560px"><b>${L[lv].t}</b> cleared!<br>Time bonus: +${first?t*2:0} · ⚙️ ${S.gears}/6 · 🪙 ${S.coins}</div><button class="btn" style="font-size:24px" onclick="${S.done.length==5&&lv==4?'end()':'map()'}">${lv==4?'Restore Time ›':'Back to Worlds ›'}</button></div>`,'linear-gradient(#cdeeff,#fff4d9)');snd(880)}

/* Final screen */
function end(){const r=S.score>=3800?'Grand Time Guardian':S.score>=2800?'Master Time Keeper':'Time Apprentice';
 go(`<div class="confetti">${confetti()}</div><div class="scr" style="justify-content:center;min-height:90vh"><h1>TIME RESTORED!</h1><div style="font-size:80px">🕰️✨</div>${hero(150)}<div class="owl">🦉</div><b style="font-size:22px">“Tick-tock! You did it, ${S.name||'Guardian'}!”</b><div class="panel" style="max-width:560px"><h2>${r} Rank!</h2><div>✅ Time stolen: 60s · ⚙️ Clock pieces: ${S.gears}/6</div><div>⭐ Levels cleared: ${S.done.length}/5</div><div class="t" style="font-size:30px;margin-top:6px">TOTAL SCORE: ${S.score}</div></div><button class="btn" onclick="resetGame()">↻ Play Again</button></div>`,'linear-gradient(#ffe7a8,#9fd6ff)')}
function resetGame(){S.u=1;S.score=0;S.gears=0;S.done=[];S.sc0=0;clearInterval(tm);s1()}

/* ===== v4: saved progress, practice, stars, wrong-answer help, calm mode, unlock-friendly hero creator ===== */
const SAVE_KEY='timeThiefSave_v1';
let mistakes=0;
S.stars={};S.calm=false;S.dailyCount=0;
const arp=fs=>fs.forEach((f,i)=>setTimeout(()=>snd(f),i*140));
function saveGame(){try{localStorage.setItem(SAVE_KEY,JSON.stringify({name:S.name,hero:S.hero,col:S.col,acc:S.acc,own:S.own,coins:S.coins,gears:S.gears,score:S.score,done:S.done,u:S.u,stars:S.stars,dailyKey:S.dailyKey||null,dailyCount:S.dailyCount,calm:S.calm}))}catch(e){}}
function loadGame(){try{const d=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');if(d)Object.assign(S,d)}catch(e){}}
loadGame();
if(S.calm)A.classList.add('calm');

/* Top bar: sound, larger text, calm mode, home */
hud=function(mid=''){return `<div class="hud"><div class="grp">${hero(54)}<b>${S.name||'Time Guardian'}</b></div><div class="grp">${mid}<span>⚙️ ${S.gears}/6</span><span>🪙 ${S.coins}</span><span>⭐ ${S.score}</span></div><div class="grp"><button class="btn hb" onclick="S.snd=!S.snd;this.textContent=S.snd?'🔊':'🔇'">${S.snd?'🔊':'🔇'}</button><button class="btn hb" onclick="S.big=!S.big;A.classList.toggle('big',S.big);this.style.background=S.big?'#7be08a':''">Aa</button><button class="btn hb" onclick="S.calm=!S.calm;A.classList.toggle('calm',S.calm);saveGame();this.textContent=S.calm?'🌿 On':'🌿'">${S.calm?'🌿 On':'🌿'}</button><button class="btn hb" onclick="map()">🏠</button></div></div>`};

/* World map */
map=function(){saveGame();mapScreen()};
function mapScreen(){clearInterval(tm);MODE='level';const all=S.done.length==5;
 const front=(()=>{for(let i=0;i<S.u;i++)if(!S.done.includes(i))return i;return -1})();
 const dDone=S.dailyKey===TODAY;
 const cards=L.map((l,i)=>{const open=i<S.u,cl=S.done.includes(i),st=S.stars[i]?'⭐'.repeat(S.stars[i]):'';
  return `<div class="wcard ${open?'':'lock'}" style="background:${WC[i]}" onclick="${open?`play(${i})`:''}">${i==front?`<div class="here">${hero(46)}</div>`:''}<span class="badge">${!open?'🔒':cl?'✅ Cleared':'Level '+(i+1)}</span><div class="we">${open?l.e:'🔒'}</div><div class="wt">${open?l.t:'Locked'}</div><div class="ws">${!open?'Finish the world before':cl?st+' Play again ›':'Enter world ›'}</div>${open?`<span class="pr" onclick="event.stopPropagation();practice(${i})">🎯 Practice</span>`:''}</div>`}).join('');
 const daily=`<div class="wcard daily ${dDone?'lock':''}" ${dDone?'':'onclick="startDaily()"'}><span class="badge">${dDone?'✅ Done':'NEW'}</span><div class="we">📅</div><div class="wt">Daily Challenge</div><div class="ws">${dDone?'Come back tomorrow!':'5 quick puzzles · +15 🪙'}</div></div>`;
 go(`<div class="scr">${hud()}<h2 class="ttl">Choose a Magical World!</h2><div class="worlds">${cards}${daily}</div><div class="row2"><button class="btn" onclick="shop()">🛒 Gear Shop</button><button class="btn" onclick="s3()">🧍 Change Hero</button></div>${all?'<button class="btn" onclick="end()">Restore the Master Clock ›</button>':''}</div>`,'linear-gradient(#7fd0ff,#cdeeff 60%,#9fd98a)')}

/* Practice: no timer, no score change */
function practice(i){MODE='practice';lv=i;qi=0;clearInterval(tm);hintUsed=false;q()}
function practiceEnd(){go(`<div class="scr" style="justify-content:center;min-height:90vh"><div style="font-size:80px">🎯</div><h1>Practice complete!</h1>${hero(120)}<div class="panel" style="max-width:560px">Great practice in <b>${L[lv].t}</b>!<br>No time pressure and no score change. Practise again whenever you like.</div><button class="btn" style="font-size:24px" onclick="map()">Back to Worlds ›</button></div>`,'linear-gradient(#cdeeff,#fff4d9)')}
const _q3=q;
q=function(){if(MODE=='practice'){const W=L[lv];return qScreen(W.q[qi],7,`<div class="banner lbn"><img class="pic" src="${IMG.c[lv]}" alt=""><div class="scene">${W.e}</div><div class="bt">Practice · ${W.t}</div></div>`,'🎯 Practice',false)}return _q3()};
const _qs3=qScreen;
qScreen=function(...a){mistakes=0;return _qs3(...a)};

/* Right answers: first mistake gets a nudge, second mistake shows the answer */
function revealText(Q){return Q[0]=='c'?`${Q[2]}:${String(Q[3]).padStart(2,'0')}`:Q[0]=='o'?Q[2].join(' → '):'“'+Q[1][Q[2]]+'”'}
bad=function(){const isL=MODE=='level',Q=MODE=='daily'?DQ[qi]:(MODE=='level'||MODE=='practice')?L[lv].q[qi]:null;mistakes++;
 if(isL)t=Math.max(1,t-5);
 snd(150);const p=$('pn');if(p){p.classList.remove('shake');void p.offsetWidth;p.classList.add('shake')}
 const h=$('ht');if(h){h.style.color='';h.textContent=(mistakes>=2&&Q)?'The right answer is '+revealText(Q)+'. Let’s keep going!':hints[Math.floor(Math.random()*3)]+(isL?' (−5s)':'')}};
good=function(){const pr=MODE=='practice',daily=MODE=='daily';if(!pr){S.score+=100;S.coins+=2}snd(660);qi++;const n=daily?DQ.length:7;setTimeout(()=>qi<n?q():(daily?dailyEnd():pr?practiceEnd():win()),500)};

/* Stars and fanfare on win */
win=function(){clearInterval(tm);const first=!S.done.includes(lv);const ratio=t/L[lv].time,st=ratio>=0.5?3:ratio>=0.2?2:1;S.stars[lv]=Math.max(S.stars[lv]||0,st);
 if(first){S.done.push(lv);S.gears+=lv==4?2:1;S.score+=t*2;S.coins+=10}S.u=Math.max(S.u,Math.min(5,lv+2));
 go(`<div class="confetti">${confetti()}</div><div class="scr" style="justify-content:center;min-height:90vh"><div style="font-size:80px">⚙️</div><h1 style="font-size:clamp(30px,6vw,50px)">${first?(lv==4?'2 clock pieces recovered!':'Clock piece recovered!'):'Well done, Guardian!'}</h1><div style="font-size:44px">${'⭐'.repeat(st)}${'☆'.repeat(3-st)}</div>${hero(130)}<div class="panel" style="max-width:560px"><b>${L[lv].t}</b> cleared!<br>Time bonus: +${first?t*2:0} · ⚙️ ${S.gears}/6 · 🪙 ${S.coins}</div><button class="btn" style="font-size:24px" onclick="${S.done.length==5&&lv==4?'end()':'map()'}">${lv==4?'Restore Time ›':'Back to Worlds ›'}</button></div>`,'linear-gradient(#cdeeff,#fff4d9)');arp([523,659,784,1047]);saveGame()};

/* Calm mode: switches off movement and confetti */
const _conf3=confetti;
confetti=function(){return S.calm?'':_conf3()};

/* Saves after daily, shop and reset */
const _de3=dailyEnd;
dailyEnd=function(){S.dailyCount=(S.dailyCount||0)+1;_de3();saveGame();arp([523,659,784,1047])};
const _buy3=buy;buy=function(k,p){_buy3(k,p);saveGame()};
const _wear3=wear;wear=function(k,key){_wear3(k,key);saveGame()};
const _rg3=resetGame;resetGame=function(){_rg3();saveGame()};

/* Hero creator: locked items show their coin price and how to unlock them */
function lockMsg(x){alert(`🔒 Locked: ${x.n}\nUnlock it in the 🛒 Gear Shop for 🪙${x.p} coins.\nYou have 🪙${S.coins} now. Earn coins by finishing levels and answering correctly!`)}
pickC=function(c){if(S.own.includes(c)){S.col=c;s3()}else lockMsg(COLS.find(x=>x.c==c))};
pickA=function(k){if(S.own.includes(k)){S.acc=k;s3()}else lockMsg(ACCS.find(x=>x.k==k))};
s3=function(){
 const sw=COLS.map(x=>{const ok=S.own.includes(x.c);return `<span class="cw"><span class="sw ${S.col==x.c?'sel':''} ${ok?'':'lk'}" style="background:${x.c}" onclick="pickC('${x.c}')">${ok?'':'🔒'}</span><small>${ok?x.n:'🪙'+x.p}</small></span>`}).join('');
 const ac=ACCS.map(x=>{const ok=S.own.includes(x.k);return `<span class="ab ${S.acc==x.k?'sel':''} ${ok?'':'lk'}" onclick="pickA('${x.k}')">${x.e}<small>${ok?x.n:x.n+' 🪙'+x.p}</small></span>`}).join('');
 go(`<div class="scr"><h2 class="ttl">Create Your Time Guardian</h2><div class="creator"><div class="cprev"><div class="pbox" style="background:linear-gradient(#cdeeff,#fff4d9)">${hero(190)}</div><input id="nm" class="nm" placeholder="Your Name (Optional)" maxlength="14" value="${S.name}" oninput="S.name=this.value"></div><div class="copts"><div class="cgroup"><b>1. Pick your hero</b><div class="row">${['Brave Explorer','Smart Dreamer'].map((h,i)=>`<div class="hcard ${S.hero==i?'sel':''}" onclick="S.hero=${i};s3()"><div style="display:flex;justify-content:center">${hero(64,i)}</div>${h}</div>`).join('')}</div></div><div class="cgroup"><b>2. Outfit colour</b><div>${sw}</div></div><div class="cgroup"><b>3. Accessory</b><div>${ac}</div></div><p class="cnote">🪙 You have ${S.coins} coins. Locked items unlock in the 🛒 Gear Shop.</p><button class="btn" style="font-size:24px" onclick="map()">Let’s Go! ›</button></div></div></div>`,'linear-gradient(#cdeeff,#fff4d9)')};

/* ===== v6: bigger question pool, Tick-Tock world messages, friends, remembered sound settings ===== */
const EXTRA=[
 [["The hour hand is on 2 and the minute hand is on 3. What time is it?",["2:03","2:15","3:02","2:30"],1],
  ["The minute hand is on 6. How many minutes have passed?",["6","15","30","45"],2],
  ["How many hours are in half a day?",["6","12","24","3"],1],
  ["The clock shows 5:00. What time is it 1 hour later?",["4:00","6:00","5:30","7:00"],1]],
 [["Which comes last in the day?",["Breakfast","Going to bed","Lunch","Waking up"],1],
  ["A movie starts at 6:00 PM and lasts 2 hours. When does it end?",["7:00 PM","8:00 PM","9:00 PM","4:00 PM"],1],
  ["Which is longer: 1 hour or 45 minutes?",["1 hour","45 minutes","They are the same","Cannot tell"],0],
  ["Play time starts at 4:15 PM and ends at 4:45 PM. How long is it?",["15 min","30 min","45 min","1 hour"],1]],
 [["A train leaves at 7:30 AM and takes 1 hour 15 minutes. When does it arrive?",["8:15 AM","8:30 AM","8:45 AM","9:15 AM"],2],
  ["How many minutes are there from 10:10 to 10:55?",["35","40","45","55"],2],
  ["Which is earlier: 11:20 AM or 11:05 AM?",["11:20 AM","11:05 AM","They are the same","Cannot tell"],1],
  ["Two trains leave at 9:00 and 9:30. How many minutes apart are they?",["15","30","60","90"],1]],
 [["Complete the pattern: 3, 6, 9, __",["10","11","12","13"],2],
  ["Complete the pattern: 1, 4, 9, 16, __",["20","24","25","36"],2],
  ["Complete the pattern: 100, 90, 80, __",["60","70","75","85"],1],
  ["Which number is odd?",["12","18","21","24"],2]],
 [["How many minutes are in 3 hours and 45 minutes?",["195","225","180","210"],1],
  ["A clock gains 2 minutes every hour. How many minutes does it gain in 4 hours?",["6","8","10","12"],1],
  ["How many seconds are in 2 minutes?",["60","90","120","180"],2],
  ["A portal opens every 20 minutes starting at 1:00 PM. What time is the third opening?",["1:20 PM","1:40 PM","2:00 PM","1:30 PM"],1]]
];
const FRIENDS=[{e:'🐿️',n:'Ticker the Squirrel'},{e:'🐧',n:'Penny the Penguin'},{e:'🐘',n:'Chuga the Elephant'},{e:'🦊',n:'Frost the Fox'},{e:'🦄',n:'Glow the Unicorn'}];
const TT=['Tick-tock! The tower bells ring again!','Hooray! The school day is back on track!','Choo-choo! The trains run on time again!','Brrr… the ice is melting and the city glows!','The Master Clock is waking up! Tick-tock!'];
S.friends=S.friends||[];
L.forEach((l,i)=>{l.base=l.q.slice();l.pool=l.base.filter(Q=>Q[0]!='c'&&Q[0]!='o').concat(EXTRA[i])});
/* Each play draws a fresh mix of questions from the pool; clock and ordering questions keep their places */
function buildQs(i){const l=L[i];const special=l.base.map(Q=>Q[0]=='c'||Q[0]=='o');const n=special.filter(x=>!x).length;const pick=shuf(l.pool).slice(0,n);let k=0;return l.base.map((Q,j)=>special[j]?Q:pick[k++])}
const _play3=play;play=function(i){L[i].q=buildQs(i);_play3(i)};
const _prac3=practice;practice=function(i){L[i].q=buildQs(i);_prac3(i)};

/* Remember sound, larger text, calm mode and friends */
saveGame=function(){try{localStorage.setItem(SAVE_KEY,JSON.stringify({name:S.name,hero:S.hero,col:S.col,acc:S.acc,own:S.own,coins:S.coins,gears:S.gears,score:S.score,done:S.done,u:S.u,stars:S.stars,friends:S.friends,dailyKey:S.dailyKey||null,dailyCount:S.dailyCount,calm:S.calm,snd:S.snd,big:S.big}))}catch(e){}};
if(S.big)A.classList.add('big');
hud=function(mid=''){return `<div class="hud"><div class="grp">${hero(54)}<b>${S.name||'Time Guardian'}</b></div><div class="grp">${mid}<span>⚙️ ${S.gears}/6</span><span>🪙 ${S.coins}</span><span>⭐ ${S.score}</span></div><div class="grp"><button class="btn hb" onclick="S.snd=!S.snd;saveGame();this.textContent=S.snd?'🔊':'🔇'">${S.snd?'🔊':'🔇'}</button><button class="btn hb" onclick="S.big=!S.big;A.classList.toggle('big',S.big);saveGame();this.style.background=S.big?'#7be08a':''">Aa</button><button class="btn hb" onclick="S.calm=!S.calm;A.classList.toggle('calm',S.calm);saveGame();this.textContent=S.calm?'🌿 On':'🌿'">${S.calm?'🌿 On':'🌿'}</button><button class="btn hb" onclick="map()">🏠</button></div></div>`};

/* World map with friends */
function mapScreen(){clearInterval(tm);MODE='level';const all=S.done.length==5;
 const front=(()=>{for(let i=0;i<S.u;i++)if(!S.done.includes(i))return i;return -1})();
 const dDone=S.dailyKey===TODAY;
 const cards=L.map((l,i)=>{const open=i<S.u,cl=S.done.includes(i),st=S.stars[i]?'⭐'.repeat(S.stars[i]):'';
  return `<div class="wcard ${open?'':'lock'}" style="background:${WC[i]}" onclick="${open?`play(${i})`:''}">${i==front?`<div class="here">${hero(46)}</div>`:''}<span class="badge">${!open?'🔒':cl?'✅ Cleared':'Level '+(i+1)}</span><div class="we">${open?l.e:'🔒'}</div><div class="wt">${open?l.t:'Locked'}</div><div class="ws">${!open?'Finish the world before':cl?st+' Play again ›':'Enter world ›'}</div>${open?`<span class="pr" onclick="event.stopPropagation();practice(${i})">🎯 Practice</span>`:''}</div>`}).join('');
 const daily=`<div class="wcard daily ${dDone?'lock':''}" ${dDone?'':'onclick="startDaily()"'}><span class="badge">${dDone?'✅ Done':'NEW'}</span><div class="we">📅</div><div class="wt">Daily Challenge</div><div class="ws">${dDone?'Come back tomorrow!':'5 quick puzzles · +15 🪙'}</div></div>`;
 const friends=`<div class="panel" style="max-width:800px">👫 My friends: ${S.friends.length?S.friends.map(i=>FRIENDS[i].e+' '+FRIENDS[i].n).join(' · '):'Finish a world to meet a friend!'}</div>`;
 go(`<div class="scr">${hud()}<h2 class="ttl">Choose a Magical World!</h2>${friends}<div class="worlds">${cards}${daily}</div><div class="row2"><button class="btn" onclick="shop()">🛒 Gear Shop</button><button class="btn" onclick="s3()">🧍 Change Hero</button></div>${all?'<button class="btn" onclick="end()">Restore the Master Clock ›</button>':''}</div>`,'linear-gradient(#7fd0ff,#cdeeff 60%,#9fd98a)')}

/* Win screen: Tick-Tock message and a new friend */
win=function(){clearInterval(tm);const first=!S.done.includes(lv);const ratio=t/L[lv].time,st=ratio>=0.5?3:ratio>=0.2?2:1;S.stars[lv]=Math.max(S.stars[lv]||0,st);
 if(first){S.done.push(lv);S.gears+=lv==4?2:1;S.score+=t*2;S.coins+=10}
 const newFriend=!S.friends.includes(lv);if(newFriend)S.friends.push(lv);
 S.u=Math.max(S.u,Math.min(5,lv+2));
 go(`<div class="confetti">${confetti()}</div><div class="scr" style="justify-content:center;min-height:90vh"><div style="font-size:80px">⚙️</div><h1 style="font-size:clamp(30px,6vw,50px)">${first?(lv==4?'2 clock pieces recovered!':'Clock piece recovered!'):'Well done, Guardian!'}</h1><div style="font-size:44px">${'⭐'.repeat(st)}${'☆'.repeat(3-st)}</div>${hero(120)}<div class="owl">🦉</div><b style="font-size:20px">“${TT[lv]}”</b>${newFriend?`<div class="panel" style="max-width:560px">🎉 New friend joined your team: <b>${FRIENDS[lv].e} ${FRIENDS[lv].n}</b></div>`:''}<div class="panel" style="max-width:560px"><b>${L[lv].t}</b> cleared!<br>Time bonus: +${first?t*2:0} · ⚙️ ${S.gears}/6 · 🪙 ${S.coins}</div><button class="btn" style="font-size:24px" onclick="${S.done.length==5&&lv==4?'end()':'map()'}">${lv==4?'Restore Time ›':'Back to Worlds ›'}</button></div>`,'linear-gradient(#cdeeff,#fff4d9)');arp([523,659,784,1047]);saveGame()};

/* ===== v7: explanations, hint choice (coins or time), friend powers, friends screen ===== */
let friendUsedLv=false,hintUsedQ=false;
const POW=['Adds 15 seconds to the clock','Crosses out one wrong answer','Protects your time from your next mistake','Gives you 5 coins','Doubles your next correct answer'];
const EXPL={
"Hour hand on 3, minute hand on 12. What time is it?":"When the minute hand is on 12, it is exactly o'clock. The hour hand on 3 means 3:00.",
"Minute hand on 6, hour hand between 7 and 8. What time?":"The minute hand on 6 means half past, so the time is 7:30.",
"How many minutes are in one hour?":"There are 60 minutes in every hour.",
"The clock shows 2:15. What time after 30 minutes?":"2:15 plus 30 minutes is 2:45.",
"The clock lost 12, 3, 6 and 9. Which number is opposite 12?":"On a clock, the number opposite 12 is 6.",
"The hour hand is on 2 and the minute hand is on 3. What time is it?":"The minute hand on 3 means 15 minutes past, so it is 2:15.",
"The minute hand is on 6. How many minutes have passed?":"When the minute hand is on 6, 30 minutes have passed.",
"How many hours are in half a day?":"A full day has 24 hours, so half a day has 12.",
"The clock shows 5:00. What time is it 1 hour later?":"One hour after 5:00 is 6:00.",
"Which is the correct order?":"We wake up first, then have breakfast, then go to school.",
"School starts at 8:00 AM, lunch at 12:00 PM. How many hours later?":"From 8 AM to 12 PM is 4 hours.",
"A class runs 10:30 AM to 11:15 AM. How long is it?":"From 10:30 to 11:15 is 45 minutes.",
"4 activities of 15 minutes each. Total time?":"4 activities × 15 minutes = 60 minutes.",
"Which usually happens first in the morning?":"We wake up before we eat breakfast or go to school.",
"Which comes last in the day?":"Going to bed is the last thing we do in the day.",
"A movie starts at 6:00 PM and lasts 2 hours. When does it end?":"6:00 PM plus 2 hours is 8:00 PM.",
"Which is longer: 1 hour or 45 minutes?":"1 hour is 60 minutes, which is more than 45 minutes.",
"Play time starts at 4:15 PM and ends at 4:45 PM. How long is it?":"From 4:15 to 4:45 is 30 minutes.",
"A train leaves at 9:00 AM and arrives at 10:00 AM. How long is the journey?":"From 9:00 to 10:00 is 1 hour.",
"A train departs at 2:30 PM and travels 45 minutes. When does it arrive?":"2:30 PM plus 45 minutes is 3:15 PM.",
"Train A arrives 11:45 AM, Train B arrives 12:15 PM. Which arrives first?":"11:45 AM comes before 12:15 PM, so Train A arrives first.",
"A train travels 2 h 30 min, leaving at 8:15 AM. When does it arrive?":"8:15 AM plus 2 hours 30 minutes is 10:45 AM.",
"Station A 9:00, Station B 9:20, Station C 9:50. Time from A to C?":"From 9:00 to 9:50 is 50 minutes.",
"Three tracks lead to Stations A, B and C. Your destination is Station C. Pick the track!":"The track marked C goes to Station C.",
"A train leaves at 7:30 AM and takes 1 hour 15 minutes. When does it arrive?":"7:30 AM plus 1 hour is 8:30 AM, plus 15 minutes is 8:45 AM.",
"How many minutes are there from 10:10 to 10:55?":"From 10:10 to 10:55 is 45 minutes.",
"Which is earlier: 11:20 AM or 11:05 AM?":"11:05 AM comes before 11:20 AM.",
"Two trains leave at 9:00 and 9:30. How many minutes apart are they?":"From 9:00 to 9:30 is 30 minutes.",
"Complete the pattern: 2, 4, 6, 8, __":"The pattern goes up by 2 each time, so the next number is 10.",
"Complete the pattern: 5, 10, 15, 20, __":"The pattern goes up by 5 each time, so the next number is 25.",
"A clock gains 5 minutes every hour. How many minutes in 3 hours?":"5 minutes × 3 hours = 15 minutes.",
"What comes next: Monday, Wednesday, Friday, __?":"The days go every other day: Monday, Wednesday, Friday, Sunday.",
"Three crystals light up together at 1:00 PM and every 10 minutes. Next time together?":"They light up every 10 minutes, so the next time is 1:10 PM.",
"Complete the crystal pattern: 🔷 ⭐ 🔷 ⭐ 🔷 __":"The pattern repeats diamond, star, so after a diamond comes a star.",
"Odd one out! Clocks show 2:00, 3:00, 4:00 and 3:30. Which breaks the whole-hour pattern?":"The other clocks show whole hours. 3:30 is half past, so it is the odd one.",
"The Master Clock shows 4:45 PM. What time after 1 hour 30 minutes?":"4:45 PM plus 1 hour is 5:45 PM, plus 30 minutes is 6:15 PM.",
"The Thief stole 60 seconds. How many seconds are in 5 minutes?":"1 minute is 60 seconds, so 5 minutes is 300 seconds.",
"A portal opens every 15 minutes, starting at 2:00 PM. When is the 4th opening?":"The openings are 2:00, 2:15, 2:30 and 2:45, so the 4th is 2:45 PM.",
"A train leaves at 10:20 AM and reaches the castle at 12:05 PM. How long?":"From 10:20 to 12:05 is 1 hour 45 minutes.",
"The Master Clock needs 6 pieces. You have 4. How many more puzzles?":"6 minus 4 is 2, so you need 2 more pieces.",
"How many minutes are in 3 hours and 45 minutes?":"3 hours is 180 minutes, plus 45 minutes is 225 minutes.",
"A clock gains 2 minutes every hour. How many minutes does it gain in 4 hours?":"2 minutes × 4 hours = 8 minutes.",
"How many seconds are in 2 minutes?":"1 minute is 60 seconds, so 2 minutes is 120 seconds.",
"A portal opens every 20 minutes starting at 1:00 PM. What time is the third opening?":"The openings are 1:00, 1:20 and 1:40, so the third is 1:40 PM.",
"Complete the pattern: 3, 6, 9, __":"The pattern goes up by 3 each time, so the next number is 12.",
"Complete the pattern: 1, 4, 9, 16, __":"These are square numbers: 1×1, 2×2, 3×3, 4×4. The next is 5×5 = 25.",
"Complete the pattern: 100, 90, 80, __":"The pattern goes down by 10 each time, so the next number is 70.",
"Which number is odd?":"21 cannot be divided evenly by 2, so it is the odd number."
};
function currentQ(){return MODE=='daily'?DQ[qi]:L[lv].q[qi]}
function explainQ(Q){if(!Q)return'';if(Q[0]=='c')return `The short hand shows the hour (${Q[2]}) and the long hand shows the minutes (${Q[3]} minutes).`;if(Q[0]=='o')return `Put them in order from first to last: ${Q[2].join(' → ')}.`;if(Q[3])return Q[3];return EXPL[Q[0]]||'Look at the question again and think step by step.'}

/* Daily puzzles now include explanations */
dailyQs=function(){let sd=TODAY;const R=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
 const pick=a=>a[Math.floor(R()*a.length)];
 const fmt=r=>{const x=((r%720)+720)%720;return `${Math.floor(x/60)%12||12}:${String(x%60).padStart(2,'0')}`};
 const mk=(text,correct,wrongs,expl)=>{const o=[correct,...wrongs];for(let i=o.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return [text,o.map(String),o.indexOf(correct),expl]};
 const out=[];
 let h=1+Math.floor(R()*12),m=pick([0,15,30,45]),add=pick([20,35,50,65]),r0=h*60+m;
 out.push(mk(`The clock shows ${fmt(r0)}. What time is it ${add} minutes later?`,fmt(r0+add),[fmt(r0+add+15),fmt(r0+add-15),fmt(r0+add+30)],`${fmt(r0)} plus ${add} minutes is ${fmt(r0+add)}.`));
 const d=1+Math.floor(R()*4),mm=pick([0,15,30,45]),tot=d*60+mm;
 out.push(mk(`A class lasts ${d} hour${d>1?'s':''} and ${mm} minutes. How many minutes is that?`,String(tot),[String(tot+5),String(tot-10),String(tot+15)],`${d} hour${d>1?'s':''} is ${d*60} minutes, plus ${mm} is ${tot} minutes.`));
 const n=2+Math.floor(R()*5);
 out.push(mk(`How many minutes are in ${n} hours?`,String(n*60),[String(n*50),String(n*6),String(n*60+30)],`1 hour is 60 minutes, so ${n} hours is ${n*60} minutes.`));
 const k=pick([5,10,15]),c=3+Math.floor(R()*3);
 out.push(mk(`A clock ticks every ${k} minutes. How many minutes after ${c} ticks?`,String(c*k),[String((c+1)*k),String((c-1)*k),String(c*k+5)],`${c} ticks × ${k} minutes = ${c*k} minutes.`));
 const a=pick([3,4,6,7]);
 out.push(mk(`What comes next in the pattern: ${a}, ${2*a}, ${3*a}, __ ?`,String(4*a),[String(5*a),String(4*a+2),String(4*a-1)],`The pattern goes up by ${a} each time, so the next number is ${4*a}.`));
 return out;
};

/* Wrong answers: explanation every time, the answer after two mistakes */
bad=function(){const isL=MODE=='level',Q=currentQ();mistakes++;
 const shield=isL&&S.chuga;if(shield)S.chuga=false;
 if(isL&&!shield)t=Math.max(1,t-5);
 snd(150);const p=$('pn');if(p){p.classList.remove('shake');void p.offsetWidth;p.classList.add('shake')}
 const h=$('ht');if(h){h.style.color='#c0392b';h.textContent=(mistakes>=2&&Q?'The right answer is '+revealText(Q)+'. ':'Not quite! ')+explainQ(Q)+(shield?' Chuga kept your time safe!':isL?' (−5s)':'')}
 if(mistakes>=2&&Q&&Q[0]!='c'&&Q[0]!='o'){const b=document.querySelectorAll('#bd .opt')[Q[2]];if(b)b.classList.add('ok')}
};
good=function(){const pr=MODE=='practice',daily=MODE=='daily',mult=(S.glow&&!pr)?2:1;if(S.glow&&!pr)S.glow=false;if(!pr){S.score+=100*mult;S.coins+=2*mult}snd(660);qi++;const n=daily?DQ.length:7;setTimeout(()=>qi<n?q():(daily?dailyEnd():pr?practiceEnd():win()),500)};

/* Hints: pay 5 coins or lose 10 seconds, once per question */
function crossOut(){const Q=currentQ();const bs=[...document.querySelectorAll('#bd .opt')];const wr=bs.map((x,i)=>i).filter(i=>i!=Q[2]&&!bs[i].disabled);if(wr.length){const i=wr[Math.floor(Math.random()*wr.length)];bs[i].disabled=true;bs[i].classList.add('dis')}}
function useHint(){const Q=currentQ();if(!Q)return;if(Q[0]=='c'){window.clkHint&&clkHint()}else if(Q[0]=='o'){window.ordHint&&ordHint()}else crossOut();
 ['hbc','hbt'].forEach(id=>{const b=$(id);if(b)b.disabled=true})}
function hintCoins(){if(hintUsedQ||MODE!='level'||S.coins<5)return;hintUsedQ=true;S.coins-=5;useHint();msg('💡 Hint used! (−5 🪙)')}
function hintTime(){if(hintUsedQ||MODE!='level')return;hintUsedQ=true;t=Math.max(1,t-10);useHint();msg('💡 Hint used! (−10 seconds)')}

/* Friends: call once per level */
function callFriend(i){if(MODE!='level'||friendUsedLv)return;friendUsedLv=true;let m='';
 if(i==0){t+=15;m='Ticker zooms in: +15 seconds!'}
 else if(i==1){crossOut();m='Penny crosses out a wrong answer!'}
 else if(i==2){S.chuga=true;m='Chuga will keep your time safe from your next mistake!'}
 else if(i==3){S.coins+=5;m='Frost finds 5 coins for you!'}
 else if(i==4){S.glow=true;m='Glow will double your next correct answer!'}
 document.querySelectorAll('.friendbtn').forEach(b=>b.disabled=true);msg(`${FRIENDS[i].e} ${m}`)}

/* Question screen with hint choice and friend buttons */
qScreen=function(Q,n,bn,mid,lvl){mistakes=0;hintUsedQ=false;
 const type=(Q[0]=='c'||Q[0]=='o')?'wide':'mcq';
 const dots=Array.from({length:n},(_,i)=>`<i class="dt ${i<qi?'d':i==qi?'c':''}"></i>`).join('');
 const friendBtns=(MODE=='level'&&S.friends.length)?S.friends.map(i=>`<button class="btn hb friendbtn" onclick="callFriend(${i})" ${friendUsedLv?'disabled':''}>${FRIENDS[i].e} ${FRIENDS[i].n.split(' ')[0]}</button>`).join(''):'';
 const hintBtns=lvl?`<button class="btn hb" id="hbc" onclick="hintCoins()" ${S.coins<5?'disabled':''}>💡 Hint 🪙5</button><button class="btn hb" id="hbt" onclick="hintTime()">💡 Hint −10s</button>`:'';
 const tools=`<button class="btn hb" onclick="readQ()">🔈 Read</button>${hintBtns}${friendBtns}`;
 go(`<div class="scr">${hud(mid)}${bn}<div class="trail">${dots}</div><div class="qcard" id="pn"><div class="tick">${hero(70)}<div class="owl" style="font-size:40px">🦉</div><span>Tick-Tock says…</span></div><div class="tools">${tools}</div><div class="qtext">${typeof Q[0]=='string'&&Q[0].length>1?Q[0]:Q[1]}</div><div id="bd" class="${type}"></div><div class="hint" id="ht"></div></div></div>`,'linear-gradient(#cdeeff,#fff4d9)');
 if(Q[0]=='c')clk(Q);else if(Q[0]=='o')ord(Q);else mcq(Q);
 if(lvl&&!S.sparkDone){const s=document.createElement('span');s.className='spark';s.textContent='✨';s.style.cssText=`left:${Math.random()*85}%;top:${Math.random()*85}%`;s.onclick=()=>{S.sparkDone=true;t+=10;S.score+=50;snd(900);s.remove();msg('✨ Hidden clue! +10 bonus seconds!')};const p=$('pn');if(p)p.appendChild(s)}
};

/* Each new level resets the friend call and the single-use powers */
const _play7=play;play=function(i){friendUsedLv=false;S.chuga=false;S.glow=false;_play7(i)};

/* Friends screen */
function friendsScreen(){
 const cards=FRIENDS.map((f,i)=>{const got=S.friends.includes(i);return `<div class="wcard ${got?'':'lock'}" style="background:${WC[i]};min-height:200px"><div class="we">${got?f.e:'🔒'}</div><div class="wt">${got?f.n:'Locked'}</div><div class="ws">${got?POW[i]:'Clear '+L[i].t+' to meet'}</div></div>`}).join('');
 go(`<div class="scr">${hud()}<h2 class="ttl">👫 My Friends</h2><p class="cnote">In each level, tap a friend once to get their help!</p><div class="worlds">${cards}</div><button class="btn" onclick="map()">‹ Back to Worlds</button></div>`,'linear-gradient(#cdeeff,#fff4d9)')}

/* World map with a friends button */
function mapScreen(){clearInterval(tm);MODE='level';const all=S.done.length==5;
 const front=(()=>{for(let i=0;i<S.u;i++)if(!S.done.includes(i))return i;return -1})();
 const dDone=S.dailyKey===TODAY;
 const cards=L.map((l,i)=>{const open=i<S.u,cl=S.done.includes(i),st=S.stars[i]?'⭐'.repeat(S.stars[i]):'';
  return `<div class="wcard ${open?'':'lock'}" style="background:${WC[i]}" onclick="${open?`play(${i})`:''}">${i==front?`<div class="here">${hero(46)}</div>`:''}<span class="badge">${!open?'🔒':cl?'✅ Cleared':'Level '+(i+1)}</span><div class="we">${open?l.e:'🔒'}</div><div class="wt">${open?l.t:'Locked'}</div><div class="ws">${!open?'Finish the world before':cl?st+' Play again ›':'Enter world ›'}</div>${open?`<span class="pr" onclick="event.stopPropagation();practice(${i})">🎯 Practice</span>`:''}</div>`}).join('');
 const daily=`<div class="wcard daily ${dDone?'lock':''}" ${dDone?'':'onclick="startDaily()"'}><span class="badge">${dDone?'✅ Done':'NEW'}</span><div class="we">📅</div><div class="wt">Daily Challenge</div><div class="ws">${dDone?'Come back tomorrow!':'5 quick puzzles · +15 🪙'}</div></div>`;
 go(`<div class="scr">${hud()}<h2 class="ttl">Choose a Magical World!</h2><div class="worlds">${cards}${daily}</div><div class="row2"><button class="btn" onclick="shop()">🛒 Gear Shop</button><button class="btn" onclick="friendsScreen()">👫 Friends (${S.friends.length}/5)</button><button class="btn" onclick="s3()">🧍 Change Hero</button></div>${all?'<button class="btn" onclick="end()">Restore the Master Clock ›</button>':''}</div>`,'linear-gradient(#7fd0ff,#cdeeff 60%,#9fd98a)')}

/* ===== v8: seven more questions per world (each with its own explanation) ===== */
const EXTRA2=[
 [["The hour hand is on 10 and the minute hand is on 12. What time is it?",["10:00","12:10","2:00","10:12"],0,"The minute hand on 12 means o'clock, and the hour hand on 10 means 10:00."],
  ["What time is 3 hours after 9:00?",["12:00","11:00","1:00","6:00"],0,"9:00 plus 3 hours is 12:00."],
  ["The minute hand is on 9. How many minutes have passed?",["9","27","45","90"],2,"Each number on the clock is 5 minutes, so 9 × 5 = 45 minutes."],
  ["Which hand on a clock is longer?",["The hour hand","The minute hand","They are the same length","The second hand only"],1,"The minute hand is the longer hand, and it counts the minutes."],
  ["How many minutes are in 2 hours?",["60","100","120","200"],2,"1 hour is 60 minutes, so 2 hours is 120 minutes."],
  ["The clock shows 8:30. What time is it 30 minutes later?",["8:45","9:00","9:30","8:60"],1,"30 minutes after 8:30 is 9:00."],
  ["The hour hand is just past 4 and the minute hand is on 6. What time is it?",["4:06","4:30","6:04","4:60"],1,"The minute hand on 6 means half past, so it is 4:30."]],
 [["Which activity usually takes the longest?",["Brushing teeth","Sleeping","Eating a snack","Tying shoes"],1,"Sleeping takes many hours, much longer than the other activities."],
  ["Which unit is best for measuring a school day?",["Hours","Seconds","Centimetres","Litres"],0,"A school day lasts several hours, so hours is the best unit."],
  ["School ends at 2:00 PM and the walk home takes 15 minutes. What time do you reach home?",["2:15 PM","2:50 PM","3:00 PM","1:45 PM"],0,"2:00 PM plus 15 minutes is 2:15 PM."],
  ["How many days are in one week?",["5","6","7","10"],2,"A week has 7 days."],
  ["Which clock time is later?",["7:00 AM","7:00 PM","They are the same","Cannot tell"],1,"7:00 PM is in the evening, which comes after 7:00 AM in the morning."],
  ["Lunch break is 45 minutes and starts at 12:30 PM. When does it end?",["1:15 PM","12:45 PM","1:30 PM","1:00 PM"],0,"12:30 PM plus 45 minutes is 1:15 PM."],
  ["How many months are in a year?",["10","11","12","52"],2,"A year has 12 months."]],
 [["A train leaves at 6:20 AM and arrives at 6:50 AM. How long is the trip?",["20 minutes","30 minutes","40 minutes","1 hour"],1,"From 6:20 to 6:50 is 30 minutes."],
  ["What time is 90 minutes after 10:00 AM?",["11:30 AM","11:00 AM","12:30 PM","10:90 AM"],0,"90 minutes is 1 hour 30 minutes, so 10:00 plus 1:30 is 11:30 AM."],
  ["A train has 8 carriages with 60 seats in each. How many seats in total?",["420","480","500","560"],1,"8 × 60 = 480 seats."],
  ["Which trip is the shortest?",["Leave 8:00, arrive 9:00","Leave 8:15, arrive 8:30","Leave 7:00, arrive 9:30","Leave 6:45, arrive 8:00"],1,"From 8:15 to 8:30 is 15 minutes, which is the shortest trip."],
  ["A train is due at 4:15 PM and is 25 minutes late. What time does it arrive?",["4:40 PM","4:25 PM","3:50 PM","5:15 PM"],0,"4:15 PM plus 25 minutes is 4:40 PM."],
  ["How many hours are in 180 minutes?",["2","3","4","18"],1,"180 ÷ 60 = 3 hours."],
  ["Which train leaves first?",["Train X at 12:10","Train Y at 12:05","Train Z at 12:20","They all leave together"],1,"12:05 comes before 12:10 and 12:20."]],
 [["Complete the pattern: 2, 5, 8, 11, __",["12","13","14","15"],2,"The pattern goes up by 3, so 11 plus 3 is 14."],
  ["Complete the pattern: 1, 2, 4, 8, __",["10","12","16","32"],2,"Each number doubles, so 8 × 2 = 16."],
  ["Complete the pattern: 50, 45, 40, __",["30","35","36","45"],1,"The pattern goes down by 5, so 40 minus 5 is 35."],
  ["Which one is not an even number?",["2","4","9","8"],2,"9 is odd. The others are even numbers."],
  ["Complete the pattern: 10, 20, 40, 80, __",["100","120","160","180"],2,"Each number doubles, so 80 × 2 = 160."],
  ["What comes next: January, March, May, __?",["June","July","August","September"],1,"The months go every other month: January, March, May, July."],
  ["Complete the pattern: 7, 14, 21, __",["24","25","28","30"],2,"The pattern adds 7 each time, so 21 plus 7 is 28."]],
 [["How many seconds are in 1 hour?",["360","600","3,600","6,000"],2,"1 hour is 60 minutes, and 60 × 60 = 3,600 seconds."],
  ["A spell lasts 2 hours 15 minutes. How many minutes is that?",["125","135","150","215"],1,"2 hours is 120 minutes, plus 15 minutes is 135 minutes."],
  ["The castle gate opens at 9:45 AM and closes 5 hours later. What time does it close?",["2:45 PM","3:45 PM","2:15 PM","4:45 PM"],0,"9:45 AM plus 5 hours is 2:45 PM."],
  ["A magic bell rings every 12 minutes. How many times does it ring in 1 hour?",["4","5","6","12"],1,"60 ÷ 12 = 5 rings."],
  ["How many minutes are in 4 quarters of an hour?",["15","30","45","60"],3,"A quarter of an hour is 15 minutes, so 4 quarters is 60 minutes."],
  ["The Master Clock is 3 minutes fast and shows 7:10. What is the real time?",["7:07","7:13","6:10","7:10"],0,"Fast means the clock is ahead, so the real time is 3 minutes earlier: 7:07."],
  ["Which is the longest time?",["90 minutes","1 hour 20 minutes","80 minutes","1 hour 5 minutes"],0,"90 minutes is 1 hour 30 minutes, which is longer than the others."]]
];
EXTRA.forEach((arr,i)=>arr.push(...EXTRA2[i]));
L.forEach((l,i)=>{l.pool=l.base.filter(Q=>Q[0]!='c'&&Q[0]!='o').concat(EXTRA[i])});

/* ===== v9: Penny's help adapted to each question type; clearer clock wording ===== */
POW[1]='Points out what needs fixing';
/* Penny: wrong answers are crossed out in multiple choice; clock and ordering questions get a highlight instead */
crossOut=function(){const Q=currentQ();if(!Q)return;
 if(Q[0]=='c'){const ck=$('ck2'),tt=ck&&ck.querySelector?ck.querySelector('.t'):null;const [hh,mm]=tt?tt.textContent.split(':').map(Number):[NaN,NaN];
  if($('a')&&hh!==Q[2])$('a').classList.add('glow');
  if($('b')&&mm!==Q[3])$('b').classList.add('glow');return}
 if(Q[0]=='o'){const n=document.querySelectorAll('#bd .opt.ok').length;const b=[...document.querySelectorAll('#bd .opt')].find(x=>!x.classList.contains('ok')&&x.dataset.o==Q[2][n]);if(b)b.classList.add('glow');return}
 const bs=[...document.querySelectorAll('#bd .opt')];const wr=bs.map((x,i)=>i).filter(i=>i!=Q[2]&&!bs[i].disabled);
 if(wr.length){const i=wr[Math.floor(Math.random()*wr.length)];bs[i].disabled=true;bs[i].classList.add('dis')}};
/* Friend call: Penny's message matches what she does */
callFriend=function(i){if(MODE!='level'||friendUsedLv)return;friendUsedLv=true;let m='';
 if(i==0){t+=15;m='Ticker zooms in: +15 seconds!'}
 else if(i==1){crossOut();m=currentQ()&&currentQ()[0]=='c'?'Penny lights up the buttons to change!':currentQ()&&currentQ()[0]=='o'?'Penny shows the next step!':'Penny crosses out a wrong answer!'}
 else if(i==2){S.chuga=true;m='Chuga will keep your time safe from your next mistake!'}
 else if(i==3){S.coins+=5;m='Frost finds 5 coins for you!'}
 else if(i==4){S.glow=true;m='Glow will double your next correct answer!'}
 document.querySelectorAll('.friendbtn').forEach(b=>b.disabled=true);msg(`${FRIENDS[i].e} ${m}`)};

const LOGO='images/img11.png';

/* ===== v10: new 50-question set with puzzle activities, rewards everywhere, hover labels, friend intros, credits, no-scroll ===== */
const b64=s=>'data:image/svg+xml;base64,'+btoa(s);
const sayIf=s=>{if(S.snd)speak(s.replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}️‍]/gu,''))};
const sh2=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- small picture parts (drawn in code) ---------- */
const PZ={
 gear:(c='#F5C451',n=8)=>{let p='';for(let i=0;i<n*2;i++){const r=i%2?13:18,a=i*Math.PI/n;p+=`${(20+r*Math.cos(a)).toFixed(1)},${(20+r*Math.sin(a)).toFixed(1)} `}return `<svg viewBox="0 0 40 40"><polygon points="${p}" fill="${c}" stroke="#7a5a12" stroke-width="1.5" stroke-linejoin="round"/><circle cx="20" cy="20" r="5" fill="#fff" stroke="#7a5a12"/></svg>`},
 wheel:()=>`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#333"/><circle cx="20" cy="20" r="12" fill="#c0392b"/><g stroke="#333" stroke-width="2.5"><line x1="20" y1="8" x2="20" y2="32"/><line x1="8" y1="20" x2="32" y2="20"/><line x1="11.5" y1="11.5" x2="28.5" y2="28.5"/><line x1="28.5" y1="11.5" x2="11.5" y2="28.5"/></g><circle cx="20" cy="20" r="4" fill="#F5C451"/></svg>`,
 light:()=>`<svg viewBox="0 0 40 40"><g stroke="#f5a623" stroke-width="3" stroke-linecap="round"><line x1="20" y1="2" x2="20" y2="7"/><line x1="33" y1="20" x2="38" y2="20"/><line x1="31" y1="9" x2="35" y2="5"/><line x1="31" y1="31" x2="35" y2="35"/></g><circle cx="18" cy="20" r="11" fill="#ffe066" stroke="#555" stroke-width="3"/></svg>`,
 chimney:()=>`<svg viewBox="0 0 40 40"><circle cx="14" cy="7" r="5" fill="#bbb"/><circle cx="23" cy="5" r="4" fill="#ddd"/><path d="M10 14 H30 L26 40 H14Z" fill="#222"/><rect x="8" y="12" width="24" height="5" rx="2" fill="#444"/></svg>`,
 rod:()=>`<svg viewBox="0 0 80 20"><rect x="6" y="7" width="68" height="6" rx="3" fill="#8a8f98" stroke="#555"/><circle cx="8" cy="10" r="6" fill="#F5C451" stroke="#555"/><circle cx="72" cy="10" r="6" fill="#F5C451" stroke="#555"/></svg>`,
 eyes:()=>`<svg viewBox="0 0 40 20"><circle cx="10" cy="10" r="8" fill="#fff" stroke="#172B4D" stroke-width="2"/><circle cx="30" cy="10" r="8" fill="#fff" stroke="#172B4D" stroke-width="2"/><circle cx="11" cy="11" r="4" fill="#48C6B5"/><circle cx="31" cy="11" r="4" fill="#48C6B5"/></svg>`,
 arm:()=>`<svg viewBox="0 0 20 40"><rect x="6" y="2" width="8" height="28" rx="4" fill="#9aa4b5" stroke="#555"/><circle cx="10" cy="4" r="4" fill="#F5C451"/><path d="M3 30 h14 v6 l-4 -3 l-3 4 l-3 -4 l-4 3z" fill="#555"/></svg>`,
 leg:()=>`<svg viewBox="0 0 20 40"><rect x="5" y="0" width="10" height="30" rx="4" fill="#9aa4b5" stroke="#555"/><rect x="1" y="30" width="18" height="8" rx="3" fill="#555"/></svg>`,
 button:()=>`<svg viewBox="0 0 40 24"><rect x="2" y="12" width="36" height="10" rx="4" fill="#555"/><ellipse cx="20" cy="12" rx="13" ry="8" fill="#e74c3c" stroke="#9b2c20" stroke-width="2"/><ellipse cx="16" cy="9" rx="4" ry="2" fill="#fff" opacity=".6"/></svg>`,
 hands:()=>`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#F5C451" stroke-width="2"/><line x1="20" y1="20" x2="20" y2="7" stroke="#172B4D" stroke-width="3" stroke-linecap="round"/><line x1="20" y1="20" x2="29" y2="24" stroke="#48C6B5" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="20" r="2.5" fill="#F5834F"/></svg>`,
 antenna:()=>`<svg viewBox="0 0 20 40"><line x1="10" y1="10" x2="10" y2="40" stroke="#555" stroke-width="3"/><circle cx="10" cy="8" r="6" fill="#48C6B5" stroke="#2c9c8a" stroke-width="2"/></svg>`,
 wire:(c='#e0a526')=>`<svg viewBox="0 0 60 30"><path d="M2 15 Q10 2 18 15 T34 15 T50 15 T58 15" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`,
 sw:()=>`<svg viewBox="0 0 40 40"><rect x="4" y="22" width="32" height="12" rx="4" fill="#172B4D"/><line x1="14" y1="24" x2="28" y2="8" stroke="#e74c3c" stroke-width="5" stroke-linecap="round"/><circle cx="12" cy="28" r="3" fill="#F5C451"/><circle cx="28" cy="28" r="3" fill="#F5C451"/></svg>`,
 solar:()=>`<svg viewBox="0 0 40 40"><rect x="3" y="6" width="34" height="22" fill="#1f4e9c" stroke="#9aa4b5" stroke-width="2"/><g stroke="#8fb8ff" stroke-width="1"><line x1="14" y1="6" x2="14" y2="28"/><line x1="26" y1="6" x2="26" y2="28"/><line x1="3" y1="17" x2="37" y2="17"/></g><rect x="18" y="28" width="4" height="9" fill="#9aa4b5"/></svg>`,
 sock:(k,plug)=>{const pins={r:'<circle cx="14" cy="20" r="4"/><circle cx="26" cy="20" r="4"/>',f:'<rect x="11" y="13" width="5" height="14" rx="1"/><rect x="24" y="13" width="5" height="14" rx="1"/>',t:'<circle cx="20" cy="12" r="4"/><circle cx="12" cy="26" r="4"/><circle cx="28" cy="26" r="4"/>'}[k];
  return plug?`<svg viewBox="0 0 40 40"><rect x="5" y="5" width="30" height="30" rx="8" fill="#e6e9ef" stroke="#555" stroke-width="2"/><g fill="#b9791a" stroke="#7a5a12">${pins}</g></svg>`:`<svg viewBox="0 0 40 40"><rect x="3" y="3" width="34" height="34" rx="6" fill="#fff" stroke="#172B4D" stroke-width="2"/><g fill="#172B4D">${pins}</g></svg>`},
 plugwire:(c)=>`<svg viewBox="0 0 60 30"><path d="M2 15 C20 0 40 30 58 15" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`
};
const pc=(k,html,tip,extra={})=>Object.assign({k,html,tip},extra);
const lab=(ico,t)=>`${ico}<small>${t}</small>`;

/* ---------- builders ---------- */
function chainB(items,o={}){const n=items.length,w=o.w||Math.min(15,80/n),gap=(100-n*w)/(n+1),y=o.y==null?28:o.y,h=o.h||44;
 const nodes=items.map((it,i)=>Object.assign({x:gap+i*(w+gap),y,w,h},it));
 return {ar:o.ar||3,maxw:o.maxw||900,nodes,lines:o.nolines?[]:nodes.slice(1).map((_,i)=>[i,i+1]),cls:o.cls||'b-sky',pieces:o.pieces||[],bg:o.bg||''}}
function tile(sd,style){const C={N:'50 0',E:'100 50',S:'50 100',W:'0 50'},d=sd.split('').map(s=>`M50 50 L${C[s]}`).join(' ');
 const solid=(c,w)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/><circle cx="50" cy="50" r="${w/2}" fill="${c}"/>`,dash=(c,w,da)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-dasharray="${da}"/>`;
 const bg={road:'#8fd16a',track:'#c9b38a',pipe:'#dfe9f5',wire:'#eef3f8'}[style];
 const body={road:solid('#5b5f66',42)+dash('#fff',3,'8 7'),track:dash('#6b4423',40,'5 7')+solid('#7d7d7d',6),pipe:solid('#2b6cb0',30)+solid('#8fd0ff',10),wire:solid('#c9871a',12)+solid('#ffe08a',4)}[style];
 return `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><rect width="100" height="100" fill="${bg}"/>${body}</svg>`}
function pathB(o){const W=100/o.cols,H=100/o.rows,nodes=[];
 o.fixed.forEach(f=>nodes.push({x:f[0]*W,y:f[1]*H,w:W,h:H,cls:'cell',html:`<div class="big">${f[2]}</div>${f[3]}`,tip:f[4]||f[3]}));
 o.slots.forEach(s=>nodes.push({x:s[0]*W,y:s[1]*H,w:W,h:H,cls:'tile',ans:s[2],tip:'Drop the right '+{road:'road',track:'track',pipe:'pipe',wire:'wire'}[o.style]+' piece here'}));
 const pcs=o.slots.map(s=>pc(s[2],tile(s[2],o.style),'Drag this piece onto the empty square',{c:'tp'})).concat((o.decoys||[]).map(d=>pc('x'+d,tile(d,o.style),'Drag this piece onto the empty square',{c:'tp'})));
 return {ar:o.cols/o.rows,maxw:o.cols*120,nodes,lines:[],cls:'b-'+o.style+' b-grid',pieces:pcs}}
function jigB(o){const url=b64(o.svg),C=o.cols,R=o.rows,W=100/C,H=100/R;
 const jt=(u,i)=>{const c=i%C,r=Math.floor(i/C);return `<i class="jt" style="background-image:url(${u});background-size:${C*100}% ${R*100}%;background-position:${C>1?c/(C-1)*100:0}% ${R>1?r/(R-1)*100:0}%"></i>`};
 const nodes=[];for(let i=0;i<C*R;i++){const c=i%C,r=Math.floor(i/C),miss=o.missing.includes(i);nodes.push(miss?{x:c*W,y:r*H,w:W,h:H,cls:'tile',ans:'t'+i,tip:'A piece is missing here'}:{x:c*W,y:r*H,w:W,h:H,cls:'cell',html:jt(url,i),tip:'This piece is already in place'})}
 const pcs=o.missing.map(i=>pc('t'+i,jt(url,i),'Drag this piece into a gap')).concat(o.decoys.map(d=>pc('x',jt(b64(d.svg),d.i),'Drag this piece into a gap')));
 return {ar:o.ar,maxw:o.maxw||380,nodes,lines:[],cls:'',bg:o.ghost?`<div class="ghostimg" style="background-image:url(${url})"></div>`:'',pieces:pcs}}

/* ---------- pictures for jigsaws ---------- */
function clockSVG(off=0){let n='',tk='';for(let i=1;i<=12;i++){const a=i*30*Math.PI/180,v=((i+off-1+12)%12)+1;n+=`<text x="${(150+108*Math.sin(a)).toFixed(1)}" y="${(162-108*Math.cos(a)).toFixed(1)}" text-anchor="middle" font-size="36" font-weight="700" font-family="Arial" fill="#172B4D">${v}</text>`}
 for(let i=0;i<60;i++){const a=i*6*Math.PI/180,r1=i%5?136:126;tk+=`<line x1="${(150+r1*Math.sin(a)).toFixed(1)}" y1="${(150-r1*Math.cos(a)).toFixed(1)}" x2="${(150+142*Math.sin(a)).toFixed(1)}" y2="${(150-142*Math.cos(a)).toFixed(1)}" stroke="#172B4D" stroke-width="${i%5?2:4}"/>`}
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#9fd6ff"/><circle cx="150" cy="150" r="146" fill="#fff" stroke="#F5C451" stroke-width="8"/>${tk}${n}<line x1="150" y1="150" x2="104" y2="124" stroke="#172B4D" stroke-width="9" stroke-linecap="round"/><line x1="150" y1="150" x2="150" y2="60" stroke="#48C6B5" stroke-width="6" stroke-linecap="round"/><circle cx="150" cy="150" r="9" fill="#F5834F"/></svg>`}
function bridgeSVG(gap){const rail=[];for(let x=82;x<=218;x+=14)if(!gap||x<100||x>200)rail.push(`<line x1="${x}" y1="66" x2="${x}" y2="80" stroke="#6b3a17" stroke-width="3"/>`);
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="#9fd6ff"/><circle cx="40" cy="34" r="18" fill="#ffd24a"/><ellipse cx="240" cy="30" rx="30" ry="11" fill="#fff"/><ellipse cx="150" cy="22" rx="22" ry="8" fill="#fff"/><rect y="132" width="300" height="68" fill="#3a8fd6"/><path d="M0 150 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#bfe6ff" stroke-width="3" fill="none"/><path d="M0 178 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#bfe6ff" stroke-width="3" fill="none"/><polygon points="0,88 100,88 88,200 0,200" fill="#6b8e3a"/><polygon points="200,88 300,88 300,200 212,200" fill="#6b8e3a"/><rect x="0" y="84" width="100" height="8" fill="#8fd16a"/><rect x="200" y="84" width="100" height="8" fill="#8fd16a"/>${gap?'<rect x="80" y="78" width="22" height="14" fill="#b5652b"/><rect x="198" y="78" width="22" height="14" fill="#b5652b"/><path d="M104 96 l6 10 l-8 6" stroke="#6b3a17" stroke-width="4" fill="none"/><path d="M196 96 l-6 12 l8 5" stroke="#6b3a17" stroke-width="4" fill="none"/>':'<rect x="80" y="78" width="140" height="14" fill="#b5652b"/><path d="M96 92 Q150 150 204 92" stroke="#8a4a1f" stroke-width="10" fill="none"/><rect x="118" y="112" width="10" height="40" fill="#8a4a1f"/><rect x="172" y="112" width="10" height="40" fill="#8a4a1f"/><line x1="80" y1="66" x2="220" y2="66" stroke="#6b3a17" stroke-width="4"/>'}${rail.join('')}</svg>`}
function flakeSVG(odd){let g='';[0,60,120,180,240,300].forEach(dg=>{const a=dg*Math.PI/180,ex=150+120*Math.cos(a),ey=150-120*Math.sin(a);g+=`<line x1="150" y1="150" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#2b6cb0" stroke-width="9" stroke-linecap="round"/>`;
 const right=dg==0||dg==60;
 [[.55,32],[.82,22]].forEach(([f,L])=>{const px=150+120*f*Math.cos(a),py=150-120*f*Math.sin(a);
  if(odd&&right){g+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${L/2.2}" fill="none" stroke="#2b6cb0" stroke-width="6"/>`}
  else [40,-40].forEach(b=>{const bb=(dg+b)*Math.PI/180;g+=`<line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${(px+L*Math.cos(bb)).toFixed(1)}" y2="${(py-L*Math.sin(bb)).toFixed(1)}" stroke="#2b6cb0" stroke-width="7" stroke-linecap="round"/>`})});
 g+=`<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="${odd&&right?4:9}" fill="#8fd0ff" stroke="#2b6cb0" stroke-width="3"/>`});
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#e6f3ff"/>${g}<circle cx="150" cy="150" r="20" fill="#8fd0ff" stroke="#2b6cb0" stroke-width="6"/></svg>`}
function masterSVG(alt){const ring=alt?'#48C6B5':'#F5C451',bg=alt?'#173b2f':'#2b1650',gc=alt?['#888','#aaa','#777','#999']:['#48C6B5','#F5834F','#2fbf5b','#e84f9b'];
 const gear=(x,y,c)=>{let p='';for(let i=0;i<20;i++){const r=i%2?22:30,a=i*Math.PI/10;p+=`${(x+r*Math.cos(a)).toFixed(1)},${(y+r*Math.sin(a)).toFixed(1)} `}return `<polygon points="${p}" fill="${c}" stroke="#fff" stroke-width="2"/><circle cx="${x}" cy="${y}" r="8" fill="#fff"/>`};
 let tk='';for(let i=0;i<12;i++){const a=i*30*Math.PI/180;tk+=`<circle cx="${(150+100*Math.sin(a)).toFixed(1)}" cy="${(150-100*Math.cos(a)).toFixed(1)}" r="${i%3?5:9}" fill="${ring}"/>`}
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="${bg}"/>${gear(38,38,gc[0])}${gear(262,38,gc[1])}${gear(38,262,gc[2])}${gear(262,262,gc[3])}<circle cx="150" cy="150" r="128" fill="${ring}"/><circle cx="150" cy="150" r="114" fill="#fff8e7"/>${tk}<text x="150" y="78" text-anchor="middle" font-size="30" font-weight="700" font-family="Arial" fill="#172B4D">12</text><text x="236" y="161" text-anchor="middle" font-size="30" font-weight="700" font-family="Arial" fill="#172B4D">3</text><text x="150" y="244" text-anchor="middle" font-size="30" font-weight="700" font-family="Arial" fill="#172B4D">6</text><text x="64" y="161" text-anchor="middle" font-size="30" font-weight="700" font-family="Arial" fill="#172B4D">9</text><line x1="150" y1="150" x2="150" y2="96" stroke="#172B4D" stroke-width="10" stroke-linecap="round"/><line x1="150" y1="150" x2="150" y2="70" stroke="#7b4fd6" stroke-width="6" stroke-linecap="round"/><circle cx="150" cy="150" r="12" fill="#7b4fd6" stroke="${ring}" stroke-width="4"/></svg>`}

/* ---------- board backgrounds for repair puzzles ---------- */
const ENGINE_BG=`<svg class="bgsvg" viewBox="0 0 200 100" preserveAspectRatio="none"><rect y="96" width="200" height="4" fill="#6b4423"/><rect x="38" y="40" width="84" height="30" rx="6" fill="#c0392b"/><rect x="118" y="22" width="52" height="48" rx="4" fill="#2b5fb0"/><rect x="128" y="30" width="18" height="16" rx="3" fill="#bfe6ff"/><rect x="113" y="16" width="62" height="8" rx="3" fill="#172B4D"/><circle cx="96" cy="38" r="7" fill="#F5C451"/><rect x="32" y="68" width="144" height="8" fill="#172B4D"/><polygon points="20,90 36,70 36,90" fill="#555"/><g><circle cx="150" cy="82" r="14" fill="#333"/><circle cx="150" cy="82" r="9" fill="#c0392b"/><circle cx="150" cy="82" r="3" fill="#F5C451"/></g></svg>`;
const ROBOT_BG=`<svg class="bgsvg" viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="50" y1="6" x2="50" y2="1" stroke="#555" stroke-width="1.5"/><circle cx="50" cy="1.5" r="1.5" fill="#e74c3c"/><rect x="35" y="6" width="30" height="27" rx="5" fill="#b8c2d1" stroke="#555"/><rect x="42" y="27" width="16" height="3" rx="1" fill="#555"/><rect x="46" y="33" width="8" height="4" fill="#9aa4b5"/><rect x="29" y="36" width="42" height="36" rx="6" fill="#b8c2d1" stroke="#555"/><circle cx="36" cy="66" r="2" fill="#2fbf5b"/><circle cx="64" cy="66" r="2" fill="#e74c3c"/></svg>`;
const TM_BG=`<svg class="bgsvg" viewBox="0 0 200 100" preserveAspectRatio="none"><rect x="24" y="22" width="152" height="68" rx="14" fill="#7b4fd6" stroke="#F5C451" stroke-width="3"/><rect x="80" y="18" width="40" height="8" rx="3" fill="#5b36a8"/><circle cx="100" cy="55" r="24" fill="#fff8e7" stroke="#F5C451" stroke-width="3"/><g fill="#172B4D"><circle cx="100" cy="35" r="2"/><circle cx="120" cy="55" r="2"/><circle cx="100" cy="75" r="2"/><circle cx="80" cy="55" r="2"/></g><rect x="30" y="88" width="20" height="8" fill="#555"/><rect x="150" y="88" width="20" height="8" fill="#555"/></svg>`;
const CLOCK_BG=`<svg class="bgsvg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#F5C451" stroke-width="4"/>${Array.from({length:12},(_,i)=>{const a=i*30*Math.PI/180;return `<circle cx="${(50+33*Math.sin(a)).toFixed(1)}" cy="${(50-33*Math.cos(a)).toFixed(1)}" r="1.6" fill="#172B4D"/>`}).join('')}<line x1="50" y1="50" x2="40" y2="44" stroke="#172B4D" stroke-width="3" stroke-linecap="round"/><line x1="50" y1="50" x2="58" y2="36" stroke="#48C6B5" stroke-width="2" stroke-linecap="round"/><circle cx="50" cy="50" r="2.5" fill="#F5834F"/></svg>`;

/* ---------- puzzle specs ---------- */
const P={
 clockNums:()=>({ar:1,maxw:330,cls:'b-sky',bg:CLOCK_BG,lines:[],nodes:[{x:39,y:4,w:22,h:20,ans:'12',hint:'?',cls:'round'},{x:76,y:40,w:20,h:20,ans:'3',hint:'?',cls:'round'},{x:40,y:76,w:20,h:20,ans:'6',hint:'?',cls:'round'},{x:4,y:40,w:20,h:20,ans:'9',hint:'?',cls:'round'}],
  pieces:['12','3','6','9'].map(n=>pc(n,`<b class="num">${n}</b>`,'Drag this number to its place on the clock'))}),
 gears:()=>chainB([{html:'<div class="big">✋</div>Turn handle',cls:'node'},{ans:'gear',cls:'spin ico',hint:'Gear 1'},{ans:'gear',cls:'spinr ico',hint:'Gear 2'},{ans:'gear',cls:'spin ico',hint:'Gear 3'},{html:'<div class="big">🕰️</div>Clock hands',cls:'node'}],{w:15,pieces:[pc('gear',lab(PZ.gear('#F5C451'),'Gear'),'A gear: its teeth turn the next gear'),pc('gear',lab(PZ.gear('#48C6B5'),'Gear'),'A gear: its teeth turn the next gear'),pc('gear',lab(PZ.gear('#F5834F'),'Gear'),'A gear: its teeth turn the next gear'),pc('bolt','<div style="font-size:34px">🔩</div><small>Bolt</small>','A bolt'),pc('spoon','<div style="font-size:34px">🥄</div><small>Spoon</small>','A spoon')]}),
 jigClock:()=>jigB({svg:clockSVG(0),cols:3,rows:3,missing:[5],ar:1,decoys:[{svg:clockSVG(2),i:5},{svg:clockSVG(6),i:5}]}),
 bell:()=>chainB([{ans:'bat',hint:'⚡ Gives power',cls:'ico'},{ans:'wire',hint:'〰️ Carries power',cls:'ico'},{ans:'sw',hint:'🔛 Turns it on',cls:'ico'},{ans:'bell',hint:'🎵 Rings!',cls:'ico ringme'}],{w:17,pieces:[pc('bat','<div style="font-size:36px">🔋</div><small>Battery</small>','Battery: gives the power'),pc('wire',lab(PZ.wire(),'Wires'),'Wires: carry the power'),pc('sw',lab(PZ.sw(),'Switch'),'Switch: turns the power on and off'),pc('bell','<div style="font-size:36px">🔔</div><small>Bell</small>','Bell: rings when power reaches it'),pc('ban','<div style="font-size:36px">🍌</div><small>Banana</small>','A banana'),pc('ted','<div style="font-size:36px">🧸</div><small>Teddy</small>','A teddy bear')]}),
 routine:()=>chainB(['1st 🌅','2nd','3rd','4th','5th 🌙'].map(h=>({ans:'',hint:h})).map((n,i)=>Object.assign(n,{ans:['wake','bfast','school','dinner','bed'][i]})),{w:17,nolines:true,ar:3.4,pieces:[pc('wake','<div style="font-size:30px">⏰</div><small>Wake up</small>'),pc('bfast','<div style="font-size:30px">🥣</div><small>Breakfast</small>'),pc('school','<div style="font-size:30px">🏫</div><small>School</small>'),pc('dinner','<div style="font-size:30px">🍲</div><small>Dinner</small>'),pc('bed','<div style="font-size:30px">🛏️</div><small>Bedtime</small>')].map(p=>(p.tip='Drag this activity to its place in the day',p))}),
 road:()=>pathB({cols:5,rows:3,style:'road',fixed:[[0,0,'🏠','Home','Start: the student’s home'],[4,2,'🏫','School','Finish: the school']],slots:[[1,0,'WE'],[2,0,'WS'],[2,1,'NS'],[2,2,'NE'],[3,2,'WE']],decoys:['ES','NW']}),
 plugs:()=>({ar:2.2,maxw:760,cls:'b-sky',lines:[[3,4],[4,5]],bg:'',nodes:[
   {x:8,y:6,w:15,h:34,ans:'r',hint:PZ.sock('r'),cls:'keep ico',tip:'Socket with two round holes'},{x:42.5,y:6,w:15,h:34,ans:'f',hint:PZ.sock('f'),cls:'keep ico',tip:'Socket with two flat holes'},{x:77,y:6,w:15,h:34,ans:'t',hint:PZ.sock('t'),cls:'keep ico',tip:'Socket with three round holes'},
   {x:6,y:56,w:18,h:38,html:'<div class="big">🔌</div>Plug board',cls:'node'},{x:41,y:56,w:18,h:38,ans:'cable',hint:'Cable',cls:'ico'},{x:76,y:56,w:18,h:38,html:'<div class="big">🔔</div>School bell',cls:'node ringme'}],
  pieces:[pc('r',lab(PZ.sock('r',1),'Round plug'),'A plug with two round pins'),pc('f',lab(PZ.sock('f',1),'Flat plug'),'A plug with two flat pins'),pc('t',lab(PZ.sock('t',1),'3-pin plug'),'A plug with three pins'),pc('cable',lab(PZ.wire('#172B4D'),'Cable'),'A cable carries electricity'),pc('wool','<div style="font-size:34px">🧶</div><small>Wool</small>','A ball of wool')]}),
 days:()=>{const D=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],nodes=D.map((d,i)=>({x:i<4?4+i*24:16+(i-4)*24,y:i<4?6:54,w:20,h:40,ans:d,hint:'Day '+(i+1)}));return {ar:2.4,maxw:760,cls:'b-sky',lines:[],nodes,pieces:D.map(d=>pc(d,`<div style="font-size:20px">📅</div><small style="font-size:14px">${d}</small>`,'Drag this day to its place in the week'))}},
 track:()=>pathB({cols:6,rows:2,style:'track',fixed:[[0,1,'🚉','Central Station','Start: Central Station'],[5,1,'🏡','Green Town','Finish: Green Town']],slots:[[1,1,'WE'],[2,1,'WN'],[2,0,'SE'],[3,0,'WE'],[4,0,'WS'],[4,1,'NE']],decoys:['NS']}),
 engine:()=>({ar:2,maxw:720,cls:'b-sky',bg:ENGINE_BG,lines:[],nodes:[{x:27.5,y:3,w:10,h:35,ans:'chim',hint:'?',cls:'ico',tip:'Something goes on top of the engine here'},{x:10,y:43,w:9,h:18,ans:'light',hint:'?',cls:'ico',tip:'Something goes at the front here'},{x:18,y:68,w:14,h:28,ans:'wheel',hint:'?',cls:'ico round',tip:'Something round goes here'},{x:35.5,y:68,w:14,h:28,ans:'wheel',hint:'?',cls:'ico round',tip:'Something round goes here'},{x:51,y:75,w:17,h:14,ans:'rod',hint:'?',cls:'ico',tip:'This joins the wheels together'}],
  pieces:[pc('wheel',lab(PZ.wheel(),'Wheel'),'A wheel'),pc('wheel',lab(PZ.wheel(),'Wheel'),'A wheel'),pc('light',lab(PZ.light(),'Headlight'),'A headlight shines at the front'),pc('chim',lab(PZ.chimney(),'Chimney'),'A chimney lets the smoke out'),pc('rod',lab(PZ.rod(),'Connecting rod'),'A connecting rod joins the wheels'),pc('donut','<div style="font-size:34px">🍩</div><small>Donut</small>','A donut. Yum, but not a wheel!')]}),
 board:()=>({ar:3,maxw:640,cls:'b-dark',lines:[],nodes:[{x:6,y:12,w:52,h:76,html:'<span class="led">10:2</span>',tip:'The departure board'},{x:60,y:14,w:17,h:72,ans:'0',hint:'<span class="led" style="opacity:.3">?</span>'},{x:80,y:20,w:16,h:60,html:'<div class="big">🚂</div><span style="color:#fff">Platform 1</span>'}],
  pieces:['0','5','8','2'].map(d=>pc(d,`<span class="led">${d}</span>`,'Drag this digit to the board'))}),
 signals:()=>({ar:2,maxw:640,cls:'b-sky',lines:[[3,0],[3,1],[3,2]],nodes:[{x:8,y:6,w:20,h:40,ans:'r',hint:'<div class="big">🔴</div>Red light',cls:'keep ico'},{x:40,y:6,w:20,h:40,ans:'y',hint:'<div class="big">🟡</div>Yellow light',cls:'keep ico'},{x:72,y:6,w:20,h:40,ans:'g',hint:'<div class="big">🟢</div>Green light',cls:'keep ico'},{x:38,y:66,w:24,h:30,html:'<div class="big">🚦</div>Signal box',cls:'node'}],
  pieces:[pc('r',lab(PZ.wire('#e74c3c'),'Red wire'),'A red wire'),pc('y',lab(PZ.wire('#f1c40f'),'Yellow wire'),'A yellow wire'),pc('g',lab(PZ.wire('#2fbf5b'),'Green wire'),'A green wire')]}),
 bridge:()=>jigB({svg:bridgeSVG(0),cols:3,rows:2,missing:[1,4],ar:1.5,maxw:520,decoys:[{svg:bridgeSVG(1),i:1},{svg:bridgeSVG(1),i:4}]}),
 power:()=>pathB({cols:5,rows:3,style:'wire',fixed:[[0,1,'⚡','Generator','The generator makes electricity'],[1,0,'🏠','House','Building 1 needs power'],[2,2,'🏥','Hospital','Building 2 needs power'],[4,1,'🏫','School','Building 3 needs power']],slots:[[1,1,'WEN'],[2,1,'WES'],[3,1,'WE']],decoys:['NS','NE']}),
 robot:()=>({ar:1,maxw:380,cls:'b-sky',bg:ROBOT_BG,lines:[],nodes:[{x:38,y:12,w:24,h:12,ans:'eyes',hint:'?',cls:'ico'},{x:41,y:44,w:18,h:18,ans:'gear',hint:'?',cls:'ico round spin'},{x:12,y:36,w:15,h:30,ans:'arm',hint:'?',cls:'ico'},{x:73,y:36,w:15,h:30,ans:'arm',hint:'?',cls:'ico'},{x:31,y:74,w:15,h:25,ans:'leg',hint:'?',cls:'ico'},{x:54,y:74,w:15,h:25,ans:'leg',hint:'?',cls:'ico'}],
  pieces:[pc('arm',lab(PZ.arm(),'Arm'),'A robot arm'),pc('arm',lab(PZ.arm(),'Arm'),'A robot arm'),pc('leg',lab(PZ.leg(),'Leg'),'A robot leg'),pc('leg',lab(PZ.leg(),'Leg'),'A robot leg'),pc('eyes',lab(PZ.eyes(),'Eyes'),'Robot eyes'),pc('gear',lab(PZ.gear('#48C6B5'),'Gear'),'A gear for the robot’s heart'),pc('sock','<div style="font-size:32px">🧦</div><small>Sock</small>','A sock')]}),
 pipes:()=>pathB({cols:5,rows:3,style:'pipe',fixed:[[0,1,'🛢️','Water tank','The water tank'],[2,0,'🌷','Garden','The garden also needs water'],[4,2,'⛲','Fountain','The fountain']],slots:[[1,1,'WE'],[2,1,'WEN'],[3,1,'WS'],[3,2,'NE']],decoys:['NS','ES']}),
 flake:()=>jigB({svg:flakeSVG(0),cols:3,rows:3,missing:[2,5],ar:1,decoys:[{svg:flakeSVG(1),i:2},{svg:flakeSVG(1),i:5}]}),
 map:()=>{const nodes=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++){const x=12+c*26,y=12+r*26;if(r==1&&c==1)nodes.push({x,y,w:24,h:24,html:'<div class="big">⛲</div>Fountain',cls:'node'});else nodes.push({x,y,w:24,h:24,ans:(r==1&&c==2)?'lib':(r==0&&c==1)?'tower':'none',hint:'',tip:'Drop a building here'})}
  return {ar:1,maxw:380,cls:'b-map',lines:[],nodes,bg:'<div class="fx" style="left:40%;top:0;width:20%;height:11%;font-size:18px">⬆️ N</div><div class="fx" style="left:40%;top:89%;width:20%;height:11%;font-size:18px">S ⬇️</div><div class="fx" style="left:89%;top:40%;width:11%;height:20%;font-size:18px">E<br>➡️</div><div class="fx" style="left:0;top:40%;width:11%;height:20%;font-size:18px">W<br>⬅️</div>',
   pieces:[pc('lib','<div style="font-size:34px">📚</div><small>Library</small>','The library is EAST of the fountain'),pc('tower','<div style="font-size:34px">🕰️</div><small>Clock tower</small>','The clock tower is NORTH of the fountain')]}},
 solar:()=>chainB([{html:'<div class="big">☀️</div>Sun',cls:'node'},{ans:'panel',hint:'🌞 Catches sunlight',cls:'ico'},{ans:'wire',hint:'〰️ Carries power',cls:'ico'},{ans:'bat',hint:'📦 Stores power',cls:'ico'},{ans:'mach',hint:'🛠️ Uses power',cls:'ico spin'}],{w:15,pieces:[pc('panel',lab(PZ.solar(),'Solar panel'),'Solar panel: turns sunlight into electricity'),pc('wire',lab(PZ.wire(),'Wire'),'Wire: carries the electricity'),pc('bat','<div style="font-size:34px">🔋</div><small>Battery</small>','Battery: stores electricity for later'),pc('mach',lab(PZ.gear('#9aa4b5',10),'Machine'),'Machine: uses the electricity to work'),pc('kite','<div style="font-size:34px">🪁</div><small>Kite</small>','A kite')]}),
 master:(ghost)=>jigB({svg:masterSVG(0),cols:3,rows:3,missing:[0,1,2,3,5,7],ar:1,ghost:ghost!==false,maxw:360,decoys:[{svg:masterSVG(1),i:0},{svg:masterSVG(1),i:5}]}),
 circuit:()=>chainB([{ans:'bat',hint:'⚡ Power',cls:'ico'},{ans:'wire',hint:'〰️ Wire',cls:'ico'},{ans:'sw',hint:'🔛 Switch 1',cls:'ico'},{ans:'wire',hint:'〰️ Wire',cls:'ico'},{ans:'sw',hint:'🔛 Switch 2',cls:'ico'},{ans:'clock',hint:'🕰️ Clock',cls:'ico ringme'}],{w:13,ar:3.4,pieces:[pc('bat','<div style="font-size:32px">🔋</div><small>Battery</small>','Battery: gives the power'),pc('wire',lab(PZ.wire(),'Wire'),'Wire: carries the power'),pc('wire',lab(PZ.wire(),'Wire'),'Wire: carries the power'),pc('sw',lab(PZ.sw(),'Switch'),'Switch: lets the power through when on'),pc('sw',lab(PZ.sw(),'Switch'),'Switch: lets the power through when on'),pc('clock','<div style="font-size:32px">🕰️</div><small>Clock</small>','The clock uses the power'),pc('apple','<div style="font-size:32px">🍎</div><small>Apple</small>','An apple')]}),
 tmachine:()=>({ar:2,maxw:720,cls:'b-dark',bg:TM_BG,lines:[],nodes:[{x:46,y:1,w:8,h:21,ans:'ant',hint:'?',cls:'ico'},{x:20.5,y:30,w:14,h:28,ans:'gear',hint:'?',cls:'ico round spin'},{x:65.5,y:30,w:14,h:28,ans:'gear',hint:'?',cls:'ico round spinr'},{x:44,y:43,w:12,h:24,ans:'hands',hint:'?',cls:'ico round'},{x:22,y:66,w:11,h:16,ans:'btn',hint:'?',cls:'ico'},{x:67,y:66,w:11,h:16,ans:'btn',hint:'?',cls:'ico'}],
  pieces:[pc('gear',lab(PZ.gear('#F5C451'),'Gear'),'A gear'),pc('gear',lab(PZ.gear('#48C6B5'),'Gear'),'A gear'),pc('btn',lab(PZ.button(),'Button'),'A button'),pc('btn',lab(PZ.button(),'Button'),'A button'),pc('hands',lab(PZ.hands(),'Clock hands'),'Clock hands show the time'),pc('ant',lab(PZ.antenna(),'Antenna'),'An antenna sends signals'),pc('carrot','<div style="font-size:32px">🥕</div><small>Carrot</small>','A carrot')]}),
 code:()=>({ar:2,maxw:620,cls:'b-sky',lines:[],nodes:[{x:15,y:4,w:70,h:20,html:'<div style="font-size:clamp(16px,3.6cqw,30px)">🔑 ☀️ = 1 &nbsp; ⭐ = 3 &nbsp; 🌙 = 2</div>',cls:'node'},{x:20,y:30,w:16,h:26,html:'<div class="big">☀️</div>'},{x:42,y:30,w:16,h:26,html:'<div class="big">⭐</div>'},{x:64,y:30,w:16,h:26,html:'<div class="big">🌙</div>'},{x:20,y:60,w:16,h:34,ans:'1',hint:'?'},{x:42,y:60,w:16,h:34,ans:'3',hint:'?'},{x:64,y:60,w:16,h:34,ans:'2',hint:'?'}],
  pieces:['1','2','3','0','4'].map(d=>pc(d,`<b class="num" style="font-size:32px">${d}</b>`,'Drag this number under the right picture'))}),
 circuit2:()=>chainB([{html:'<div class="big">🔋</div>Battery',cls:'node'},{ans:'wire',hint:'〰️',cls:'ico'},{ans:'sw',hint:'🔛',cls:'ico'},{ans:'wire',hint:'〰️',cls:'ico'},{html:'<div class="big">🕰️</div>Master Clock',cls:'node ringme'}],{w:15,pieces:[pc('wire',lab(PZ.wire(),'Wire'),'Wire: carries the power'),pc('wire',lab(PZ.wire(),'Wire'),'Wire: carries the power'),pc('sw',lab(PZ.sw(),'Switch'),'Switch: turns the power on'),pc('pizza','<div style="font-size:32px">🍕</div><small>Pizza</small>','A slice of pizza')]})
};

/* ---------- the 50 questions (5 levels × 10) ---------- */
const TL=(q,tl)=>(q.tl=tl,q);
const NEWQ=[
[TL(["It is 3:00. What time will it be after 2 hours?",["4:00","5:00","6:00","2:00"],1,"Count on 2 hours from 3:00: 4:00, then 5:00."],'MCQ'),
 TL(['d',"Place 12, 3, 6 and 9 in the correct positions on the clock.",P.clockNums,"12 is at the top, 3 on the right, 6 at the bottom and 9 on the left.","12 at the top, 3 on the right, 6 at the bottom, 9 on the left"],'Drag and Drop'),
 TL(['c',"Set the clock to 4:30.",4,30],'Clock Activity'),
 TL(['d',"Connect three gears so that the first gear transfers movement to the last gear.",P.gears,"Each gear’s teeth push the next gear, so three gears in a row carry the movement all the way.","three gears in a row"],'Connect the Pieces'),
 TL(["What does quarter past six mean?",["6:15","6:45","5:45","6:30"],0,"A quarter of an hour is 15 minutes, so quarter past six is 15 minutes after 6:00: 6:15."],'MCQ'),
 TL(['d',"Complete the broken clock by placing its missing piece.",P.jigClock,"The missing piece is on the right side of the clock, so it must show the number 3.","the piece with the number 3"],'Jigsaw Puzzle'),
 TL(["A bell rings every 15 minutes, starting at 2:00. What time is its third ring after 2:00?",["2:15","2:30","2:45","3:00"],2,"After 2:00 it rings at 2:15 (1st), 2:30 (2nd) and 2:45 (3rd)."],'MCQ'),
 TL(['d',"Connect the battery, wires, switch and bell to make the bell ring.",P.bell,"The battery gives power, the wires carry it, the switch turns it on and then the bell rings.","Battery → Wires → Switch → Bell"],'Connect the Pieces'),
 TL(['o',"Arrange these times from earliest to latest: 8:30, 7:45, 9:00, 8:00.",["7:45","8:00","8:30","9:00"]],'Sequencing'),
 TL(["How many minutes are there in 2 hours?",["60 minutes","100 minutes","120 minutes","200 minutes"],2,"1 hour is 60 minutes, so 2 hours is 60 + 60 = 120 minutes."],'MCQ')],
[TL(["School starts at 8:30 AM and ends at 2:00 PM. How long is the school day?",["5 hours 30 minutes","6 hours 30 minutes","5 hours","4 hours 30 minutes"],0,"8:30 AM to 1:30 PM is 5 hours, and 1:30 PM to 2:00 PM is 30 more minutes."],'MCQ'),
 TL(['d',"Arrange the daily routine in the correct order: Dinner, School, Wake up, Bedtime, Breakfast.",P.routine,"First we wake up, then eat breakfast, go to school, eat dinner and finally go to bed.","Wake up → Breakfast → School → Dinner → Bedtime"],'Drag and Drop'),
 TL(['d',"Connect the road pieces to create a continuous path from the student's home to school.",P.road,"Each road piece must join the one before it, with no gaps, from the home to the school.","a road with no gaps from home to school"],'Road Puzzle'),
 TL(['d',"Match the plug and socket, then connect the cable to activate the school bell.",P.plugs,"Each plug fits the socket with the same shape of holes. The cable then carries power to the bell.","round plug → round socket, flat → flat, 3-pin → 3-pin, then the cable"],'Matching'),
 TL(["Assembly starts at 8:00 AM. Riya arrives at 8:25 AM. How late is she?",["5 minutes","15 minutes","25 minutes","35 minutes"],2,"From 8:00 to 8:25 is 25 minutes."],'MCQ'),
 TL(['o',"Arrange the timetable: Maths at 9:00, English at 10:00 and Art at 11:00.",["Maths – 9:00","English – 10:00","Art – 11:00"]],'Sequencing'),
 TL(['c',"Set the clock to 9:15 AM.",9,15],'Clock Activity'),
 TL(['d',"Drag the days of the week into the correct order.",P.days,"The week goes Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.","Monday → Tuesday → Wednesday → Thursday → Friday → Saturday → Sunday"],'Drag and Drop'),
 TL(['o',"Arrange these student arrival times: 8:30, 8:00, 8:15.",["8:00","8:15","8:30"]],'Sequencing'),
 TL(["A race begins at 10:15 AM and lasts 45 minutes. When does it finish?",["10:45 AM","11:00 AM","11:15 AM","11:30 AM"],1,"15 + 45 = 60 minutes, which is a full hour, so the race ends at 11:00 AM."],'MCQ')],
[TL(['d',"Connect the railway track pieces from Central Station to Green Town without leaving any gaps.",P.track,"Each track piece must join the next one, turning up and down to reach Green Town.","a track with no gaps from Central Station to Green Town"],'Track Puzzle'),
 TL(["A train leaves at 9:00 AM and travels for 35 minutes. When does it arrive?",["9:25 AM","9:35 AM","9:45 AM","10:35 AM"],1,"9:00 AM plus 35 minutes is 9:35 AM."],'MCQ'),
 TL(["Two trains leave at 9:00 AM. Train A takes 35 minutes and Train B takes 50 minutes. Which arrives first?",["Train A","Train B","Both together","Cannot tell"],0,"Train A’s trip is shorter (35 minutes is less than 50), so it arrives first, at 9:35 AM."],'MCQ'),
 TL(['d',"Repair the engine by placing the missing wheels, headlights, chimney and connecting rod.",P.engine,"Wheels go underneath, the headlight at the front, the chimney on top and the rod joins the wheels.","wheels at the bottom, headlight at the front, chimney on top, rod between the wheels"],'Drag and Drop'),
 TL(['d',"The departure board shows 10:2_. Drag the missing digit to complete the time 10:20.",P.board,"10:20 ends with a 0, so the missing digit is 0.","0"],'Drag and Drop'),
 TL(['d',"Connect the red, yellow and green wires to their matching railway signal lights.",P.signals,"Each wire goes to the light of the same colour.","red → red, yellow → yellow, green → green"],'Matching'),
 TL(["A train is scheduled for 1:20 PM but is delayed by 25 minutes. When will it leave?",["1:35 PM","1:45 PM","1:55 PM","2:20 PM"],1,"1:20 PM plus 25 minutes is 1:45 PM."],'MCQ'),
 TL(['o',"Arrange the stations in the correct journey order: A, B, C and D.",["Station A","Station B","Station C","Station D"]],'Sequencing'),
 TL(['d',"Build a bridge by placing the missing bridge pieces between the two sides.",P.bridge,"The right pieces show the bridge deck and its arch, so the train can cross without a gap.","the two pieces that show the bridge"],'Jigsaw Puzzle'),
 TL(["A train leaves at 8:00 AM, travels for 30 minutes, stops for 10 minutes and travels another 20 minutes. When does it arrive?",["8:50 AM","9:00 AM","9:10 AM","8:30 AM"],1,"30 + 10 + 20 = 60 minutes. One hour after 8:00 AM is 9:00 AM."],'MCQ')],
[TL(['d',"Connect the generator to three buildings using the available wire pieces.",P.power,"The T-shaped wires split the power so it can reach the house, the hospital and the school.","T-wire, T-wire and a straight wire from the generator"],'Connect the Pieces'),
 TL(['d',"Repair the robot by placing its missing arms, legs, eyes and gears.",P.robot,"Eyes go on the head, the gear in the chest, arms on the sides and legs at the bottom.","eyes on the head, gear in the chest, arms at the sides, legs below"],'Drag and Drop'),
 TL(['c',"Set the clock to 6:45.",6,45],'Clock Activity'),
 TL(['d',"Complete the broken pipeline using straight, curved and T-shaped pipes to connect the tank to the fountain.",P.pipes,"A straight pipe leaves the tank, a T-pipe also feeds the garden, then two curved pipes turn down to the fountain.","straight, T-shaped, then two curved pipes"],'Pipe Puzzle'),
 TL(["A fountain runs for 20 minutes, rests for 10 minutes and runs again for 15 minutes. How long does it run altogether?",["30 minutes","35 minutes","45 minutes","25 minutes"],1,"Only add the running times: 20 + 15 = 35 minutes. The rest time does not count."],'MCQ'),
 TL(['d',"Complete the snowflake by placing the missing pieces so that both sides are symmetrical.",P.flake,"Symmetrical means the right side looks like a mirror of the left side, so pick the pieces with V-shaped branches.","the pieces with V-shaped branches, like the left side"],'Jigsaw Puzzle'),
 TL(['o',"Arrange these parts of the day in order: Night, Sunset, Afternoon, Sunrise.",["🌅 Sunrise","☀️ Afternoon","🌇 Sunset","🌙 Night"]],'Sequencing'),
 TL(['d',"The library is east of the fountain and the clock tower is north of the fountain. Place them correctly on the map.",P.map,"East is to the right of the fountain and north is above it.","library to the right of the fountain, clock tower above it"],'Map Puzzle'),
 TL(["Find the missing number: 2, 4, 6, 8, __.",["9","10","12","14"],1,"The numbers go up by 2 each time, so 8 + 2 = 10."],'MCQ'),
 TL(['d',"Connect the solar panel, wire, battery and machine to restore power.",P.solar,"The solar panel catches sunlight, the wire carries power to the battery, and the battery powers the machine.","Solar panel → Wire → Battery → Machine"],'Connect the Pieces')],
[TL(['d',"Assemble the Master Clock by placing its six missing pieces.",P.master,"Match each piece to the faint picture: the gold ring, the coloured gears and the numbers.","the six gold-ring pieces"],'Jigsaw Puzzle'),
 TL(['d',"Connect the battery, wires, switches and clock to complete the electrical circuit.",P.circuit,"Power flows from the battery through the wires and both switches to the clock.","Battery → Wire → Switch → Wire → Switch → Clock"],'Connect the Pieces'),
 TL(['m',"Follow the time clues to choose the correct path through the time maze.",[{from:'7:00',clue:'You start at 7:00. Open the door that is 30 minutes later.',opts:['6:30','7:30','8:00'],a:1},{clue:'Now open the door that is 1 hour later.',opts:['8:30','8:00','9:30'],a:0},{clue:'Last door! Open the one that is 15 minutes later.',opts:['8:15','9:00','8:45'],a:2}],"Each clue adds time: 7:00 + 30 minutes = 7:30, + 1 hour = 8:30, + 15 minutes = 8:45.","7:30 → 8:30 → 8:45"],'Time Maze'),
 TL(['d',"Repair the Time Machine by placing the missing gears, buttons, clock hands and other parts.",P.tmachine,"Gears go in the round holes, buttons at the bottom, clock hands in the clock and the antenna on top.","gears in the round holes, buttons below, hands in the clock, antenna on top"],'Drag and Drop'),
 TL(['d',"Decode the message: Sun = 1, Star = 3, Moon = 2. What is Sun-Star-Moon?",P.code,"Sun is 1, Star is 3 and Moon is 2, so Sun-Star-Moon is 132.","1 3 2"],'Code Puzzle'),
 TL(["A journey starts at 3:20 PM. It takes 45 minutes, stops for 15 minutes and travels another 30 minutes. When does it finish?",["4:20 PM","4:35 PM","4:50 PM","5:05 PM"],2,"45 + 15 + 30 = 90 minutes, which is 1 hour 30 minutes. 3:20 PM + 1 hour 30 minutes = 4:50 PM."],'MCQ'),
 TL(["How many minutes are there in three-quarters of an hour?",["15 minutes","30 minutes","45 minutes","75 minutes"],2,"A quarter of an hour is 15 minutes, so three quarters is 15 × 3 = 45 minutes."],'MCQ'),
 TL(['o',"Arrange these time units from shortest to longest: Day, Minute, Week, Hour.",["Minute","Hour","Day","Week"]],'Sequencing'),
 TL(["What is 2 minutes 30 seconds minus 45 seconds?",["1 minute 45 seconds","2 minutes 15 seconds","1 minute 15 seconds","1 minute 30 seconds"],0,"2 minutes 30 seconds is 150 seconds. 150 − 45 = 105 seconds, which is 1 minute 45 seconds."],'MCQ'),
 TL(['x',"Final mission: set the Master Clock to 12:00, place its six missing pieces, connect the power circuit and pull the lever!",[['c',"Stage 1: Set the Master Clock to 12:00.",12,0],['d',"Stage 2: Place the six missing pieces of the Master Clock.",P.master],['d',"Stage 3: Connect the power circuit to the Master Clock.",P.circuit2],['l',"Stage 4: Pull the lever to restart time!"]],"Set 12:00, fix the clock, power it up and pull the lever to beat the Time Thief!","finish all four stages"],'Multi-stage Puzzle')]
];
const TIMES=[240,240,270,300,330];
L.forEach((l,i)=>{l.q=NEWQ[i];l.base=NEWQ[i];l.pool=[];l.time=TIMES[i]});
buildQs=function(i){return L[i].base.slice()};
const TYPEICON={'MCQ':'🔤 Pick the answer','Drag and Drop':'✋ Drag and Drop','Clock Activity':'🕰️ Clock Activity','Connect the Pieces':'🔌 Connect the Pieces','Jigsaw Puzzle':'🧩 Jigsaw Puzzle','Sequencing':'🔢 Put in Order','Road Puzzle':'🛣️ Road Puzzle','Matching':'🔗 Matching','Track Puzzle':'🛤️ Track Puzzle','Pipe Puzzle':'🚰 Pipe Puzzle','Map Puzzle':'🗺️ Map Puzzle','Time Maze':'🌀 Time Maze','Code Puzzle':'🔐 Code Puzzle','Multi-stage Puzzle':'🏆 Final Mission'};
const isNew=Q=>Q&&['d','m','x','l','r','M','k','p'].includes(Q[0]);

/* ---------- renderers (each takes the question, a place to draw and what to do when solved) ---------- */
function render(Q,el,done){window.curHint=window.curCross=null;
 if(Q[0]=='c')return clkR(Q,el,done);if(Q[0]=='o')return ordR(Q,el,done);if(Q[0]=='d')return boardR(Q,el,done);
 if(Q[0]=='m')return mazeR(Q,el,done);if(Q[0]=='x')return multiR(Q,el,done);if(Q[0]=='l')return leverR(Q,el,done);return mcqR(Q,el,done)}
function mcqR(Q,el,done){el.innerHTML=Q[1].map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join('');let ok=false;
 el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(ok||b.disabled)return;if(+b.dataset.i==Q[2]){ok=true;b.classList.add('ok');done()}else{b.classList.add('no');bad()}})}
function ordR(Q,el,done){const it=Q[2];let n=0;el.innerHTML=`<div class="ordrow">${shuf(it).map(o=>`<button class="opt" data-o="${o}">${o}</button>`).join('')}</div><div class="cnote">Tap them in the right order, first to last!</div>`;
 const tap=b=>{if(b.classList.contains('ok'))return;if(b.dataset.o==it[n]){b.classList.add('ok');b.classList.remove('glow');b.textContent=(n+1)+'. '+b.dataset.o;n++;snd(500+n*80);if(n==it.length)done()}else bad()};
 el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>tap(b));
 window.ordHint=window.curHint=()=>{const b=[...el.querySelectorAll('.opt')].find(x=>!x.classList.contains('ok')&&x.dataset.o==it[n]);if(b)tap(b)};
 window.curCross=()=>{const b=[...el.querySelectorAll('.opt')].find(x=>!x.classList.contains('ok')&&x.dataset.o==it[n]);if(b)b.classList.add('glow')}}
function clkR(Q,el,done){let h=Q[2]==12?3:12,m=0;
 const d=()=>{const ha=(h%12)*30+m/2,ma=m*6;let n='';for(let i=1;i<=12;i++){const a=i*30*Math.PI/180;n+=`<text x="${100+78*Math.sin(a)}" y="${106-78*Math.cos(a)}" text-anchor="middle" font-size="16" font-family="Fredoka" fill="#172B4D">${i}</text>`}
  $('ck2').innerHTML=`<svg viewBox="0 0 200 200" width="200"><circle cx="100" cy="100" r="96" fill="#fff" stroke="#F5C451" stroke-width="8"/>${n}<line x1="100" y1="100" x2="100" y2="52" stroke="#172B4D" stroke-width="8" stroke-linecap="round" transform="rotate(${ha} 100 100)"/><line x1="100" y1="100" x2="100" y2="26" stroke="#48C6B5" stroke-width="5" stroke-linecap="round" transform="rotate(${ma} 100 100)"/><circle cx="100" cy="100" r="6" fill="#F5834F"/></svg><div class="t" style="font-size:24px">${h}:${String(m).padStart(2,'0')}</div>`};
 el.innerHTML=`<div class="clkw"><div id="ck2" data-tip="The short dark hand shows the HOUR. The long teal hand shows the MINUTES."></div><div><div class="clkb"><button class="btn" id="a2" data-tip="Move the hour hand back one hour">◀ Hour</button><button class="btn" id="a" data-tip="Move the hour hand forward one hour">Hour ▶</button><button class="btn" id="b2" data-tip="Move the minute hand back 5 minutes">◀ 5 min</button><button class="btn" id="b" data-tip="Move the minute hand forward 5 minutes">5 min ▶</button></div><button class="btn" id="c" style="background:var(--teal);font-size:22px" data-tip="Check if your clock shows the right time">Check ✔</button></div></div>`;
 $('a').onclick=()=>{h=h%12+1;snd(400);d()};$('a2').onclick=()=>{h=(h+10)%12+1;snd(380);d()};$('b').onclick=()=>{m=(m+5)%60;snd(450);d()};$('b2').onclick=()=>{m=(m+55)%60;snd(430);d()};
 let ok=false;$('c').onclick=()=>{if(ok)return;if(h==Q[2]&&m==Q[3]){ok=true;snd(880);done()}else bad()};
 window.clkHint=window.curHint=()=>{h=Q[2];d()};
 window.curCross=()=>{if(h!==Q[2]){$('a').classList.add('glow');$('a2').classList.add('glow')}if(m!==Q[3]){$('b').classList.add('glow');$('b2').classList.add('glow')}};d()}
function leverR(Q,el,done){el.innerHTML=`<button class="lever" id="lev" data-tip="Pull the lever to start the Master Clock!"><svg viewBox="0 0 170 170" width="170" height="170"><rect x="35" y="125" width="100" height="34" rx="10" fill="#7b4fd6" stroke="#F5C451" stroke-width="4"/><g class="arm"><rect x="80" y="30" width="10" height="100" rx="5" fill="#9aa4b5" stroke="#555" stroke-width="2"/><circle cx="85" cy="28" r="18" fill="#e74c3c" stroke="#9b2c20" stroke-width="3"/></g></svg></button><div class="cnote">Click the red handle!</div>`;
 let ok=false;$('lev').onclick=()=>{if(ok)return;ok=true;$('lev').classList.add('pulled');arp([392,523,659,784,1047]);setTimeout(done,900)};
 window.curHint=window.curCross=()=>$('lev').classList.add('glow')}
function mazeR(Q,el,done){const st=Q[2];let i=0;const got=[st[0].from];
 const run=()=>{const s=st[i];const chips=[`<span class="mchip ok">🚩 ${got[0]}</span>`].concat(st.map((_,k)=>k<i?`<span class="mchip ok">${got[k+1]}</span>`:`<span class="mchip q">❓</span>`)).join(' → ')+' → <span class="mchip">🏁 Exit</span>';
  el.innerHTML=`<div class="maze"><div class="mpath" data-tip="Your path through the maze">${chips}</div><div class="stxt">🧭 ${s.clue}</div><div class="doors">${s.opts.map((o,k)=>`<button class="door" data-k="${k}" data-tip="Go through the ${o} door">🚪<b>${o}</b></button>`).join('')}</div></div>`;
  el.querySelectorAll('.door').forEach(b=>b.onclick=()=>{if(b.classList.contains('no'))return;if(+b.dataset.k==s.a){got.push(s.opts[s.a]);i++;snd(700+i*60);if(i==st.length){const c=el.querySelector('.mpath');if(c)c.innerHTML=got.map(g=>`<span class="mchip ok">${g}</span>`).join(' → ')+' → <span class="mchip ok">🏁 Exit!</span>';setTimeout(done,500)}else run()}else{b.classList.add('no');bad()}});
  window.curHint=()=>{const b=el.querySelector(`.door[data-k="${s.a}"]`);if(b)b.classList.add('glow')};
  window.curCross=()=>{const w=[...el.querySelectorAll('.door')].filter(b=>+b.dataset.k!=s.a&&!b.classList.contains('no'));if(w.length)w[0].classList.add('no')}};run()}
function multiR(Q,el,done){const st=Q[2];let i=0;
 const run=()=>{const s=st[i];el.innerHTML=`<div class="stages" data-tip="The four stages of the final mission">${st.map((_,k)=>`<span class="stp ${k<i?'d':k==i?'c':''}">${k<i?'✔ ':''}Stage ${k+1}</span>`).join('')}</div><div class="stxt">${s[1]}</div><div id="sbd"></div>`;
  render(s,$('sbd'),()=>{i++;msg(i<st.length?`✅ Stage ${i} complete!`:'🏆 Mission complete!');if(i<st.length)setTimeout(run,700);else done()})};run()}
function boardR(Q,el,done){const P0=typeof Q[2]=='function'?Q[2]():Q[2];const nodes=P0.nodes,ar=P0.ar||2;
 const on=i=>nodes[i].ans===undefined||el.querySelector('#sl'+i)?.classList.contains('filled');
 const cen=n=>[n.x+n.w/2,n.y+n.h/2];
 const lines=(P0.lines||[]).map(([a,b],k)=>{const[x1,y1]=cen(nodes[a]),[x2,y2]=cen(nodes[b]);return `<line id="ln${k}" class="ln" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" vector-effect="non-scaling-stroke"/>`}).join('');
 const nh=nodes.map((n,i)=>{const st=`left:${n.x}%;top:${n.y}%;width:${n.w}%;height:${n.h}%`;
  if(n.ans===undefined)return `<div class="fx ${n.cls||''}" style="${st}" ${n.tip?`data-tip="${n.tip}"`:''}>${n.html||''}</div>`;
  return `<div class="slot ${n.cls||''}" id="sl${i}" data-a="${n.ans}" style="${st}" data-tip="${n.tip||'Drop the right piece here'}"><span class="sh">${n.hint||''}</span></div>`}).join('');
 const pcs=sh2(P0.pieces).map(p=>`<div class="pc ${p.c||''}" data-k="${p.k}" data-tip="${p.tip||'Drag me to the right place (or tap me, then tap the place)'}">${p.html}</div>`).join('');
 el.innerHTML=`<div class="bwrap"><div class="board ${P0.cls||''}" style="aspect-ratio:${ar};width:min(100%,${P0.maxw||800}px,calc(40vh * ${ar}))">${P0.bg||''}<svg class="lines" viewBox="0 0 100 100" preserveAspectRatio="none">${lines}</svg>${nh}</div><div class="tray">${pcs}</div><div class="cnote">✋ Drag a piece onto its place — or tap a piece, then tap the place.</div></div>`;
 const bd=el.querySelector('.board');let sel=null,fin=false;
 const upd=()=>(P0.lines||[]).forEach(([a,b],k)=>{const l=el.querySelector('#ln'+k);if(l)l.classList.toggle('on',on(a)&&on(b))});upd();
 const check=()=>{const left=[...el.querySelectorAll('.slot')].filter(s=>s.dataset.a!='none'&&!s.classList.contains('filled'));if(!left.length&&!fin){fin=true;bd.classList.add('done');arp([523,659,784]);setTimeout(done,1100)}};
 const place=(p,s)=>{if(fin||!s||s.classList.contains('filled'))return;el.querySelectorAll('.glow').forEach(g=>g.classList.remove('glow'));
  if(s.dataset.a==p.dataset.k){s.classList.add('filled');s.insertAdjacentHTML('beforeend',`<span class="pf">${p.innerHTML}</span>`);p.classList.add('used');p.classList.remove('sel');sel=null;snd(600+Math.random()*200);upd();check()}
  else{p.classList.remove('sel');sel=null;s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake');bad()}};
 el.querySelectorAll('.slot').forEach(s=>s.onclick=()=>{if(sel)place(sel,s)});
 el.querySelectorAll('.pc').forEach(p=>p.onpointerdown=e=>{if(fin||p.classList.contains('used')||p.classList.contains('gone'))return;e.preventDefault();const sx=e.clientX,sy=e.clientY;let g=null;
  const mv=ev=>{if(!g&&Math.hypot(ev.clientX-sx,ev.clientY-sy)>6){g=p.cloneNode(true);g.classList.add('ghost');g.classList.remove('sel');document.body.appendChild(g);p.classList.add('lift');hideTip()}if(g){g.style.left=ev.clientX+'px';g.style.top=ev.clientY+'px'}};
  const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);p.classList.remove('lift');
   if(g){g.remove();const t=document.elementFromPoint(ev.clientX,ev.clientY),s=t&&t.closest&&t.closest('.slot');if(s&&el.contains(s))place(p,s)}
   else{if(sel===p){p.classList.remove('sel');sel=null}else{if(sel)sel.classList.remove('sel');sel=p;p.classList.add('sel');snd(520)}}};
  addEventListener('pointermove',mv);addEventListener('pointerup',up)});
 window.curHint=()=>{const s=[...el.querySelectorAll('.slot')].find(x=>x.dataset.a!='none'&&!x.classList.contains('filled'));if(!s)return;const p=[...el.querySelectorAll('.pc')].find(x=>!x.classList.contains('used')&&x.dataset.k==s.dataset.a);s.classList.add('glow');if(p)p.classList.add('glow')};
 window.curCross=()=>{const need=[...el.querySelectorAll('.slot')].filter(x=>!x.classList.contains('filled')).map(x=>x.dataset.a);const d=[...el.querySelectorAll('.pc')].find(x=>!x.classList.contains('used')&&!x.classList.contains('gone')&&!need.includes(x.dataset.k));if(d)d.classList.add('gone');else window.curHint()}}

/* ---------- hooks into the existing game ---------- */
const _rv10=revealText;revealText=function(Q){return isNew(Q)?(Q[4]||'shown on the board'):_rv10(Q)};
const _co10=crossOut;crossOut=function(){const Q=currentQ();if(Q&&(isNew(Q)||Q[0]=='c'||Q[0]=='o')){window.curCross&&curCross();return}_co10()};
useHint=function(){const Q=currentQ();if(!Q)return;if(Q[0]=='c'||Q[0]=='o'||isNew(Q)){window.curHint&&curHint()}else crossOut();['hbc','hbt'].forEach(id=>{const b=$(id);if(b)b.disabled=true})};
const _bad10=bad;bad=function(){_bad10();const Q=currentQ();if(mistakes>=2&&isNew(Q)&&window.curHint)curHint()};
good=function(){const pr=MODE=='practice',daily=MODE=='daily',mult=(S.glow&&!pr)?2:1;if(S.glow&&!pr)S.glow=false;if(!pr){S.score+=100*mult;S.coins+=2*mult}snd(660);
 msg(pr?'✅ Correct! Well done!':`✅ Correct! +${100*mult} ⭐ +${2*mult} 🪙`);const h=$('ht');if(h)h.style.color='#2c9c3c';
 qi++;const n=daily?DQ.length:L[lv].q.length;setTimeout(()=>qi<n?q():(daily?dailyEnd():pr?practiceEnd():win()),900)};
q=function(){if(MODE=='daily')return qScreen(DQ[qi],DQ.length,`<div class="banner dbn">📅 Daily Challenge · ${DATE_TXT}</div>`,'📅 Daily',false);
 const W=L[lv],pr=MODE=='practice';
 return qScreen(W.q[qi],W.q.length,`<div class="banner lbn"><img class="pic" src="${IMG.c[lv]}" alt=""><div class="scene">${W.e}</div><div class="bt">${pr?'Practice':'Level '+(lv+1)} · ${W.t}</div></div>`,pr?'<span data-tip="Practice: no timer, no score change">🎯 Practice</span>':`<span id="tt" class="tm" data-tip="⏱ Time left in this level. A wrong answer takes away 5 seconds.">⏱ ${t}s</span>`,!pr)};

/* Friends: who they are and what they do */
const INTRO=[
 "Hi, I'm Ticker the Squirrel! I'm super speedy. Tap my button once in a level and I'll zoom in 15 extra seconds for you!",
 "Hello, I'm Penny the Penguin! I'm great at spotting mistakes. Call me and I'll take away a wrong answer or wrong piece for you!",
 "I'm Chuga the Elephant! I'm big and strong. Call me and I'll shield your time from your next mistake.",
 "I'm Frost the Fox! I'm a treasure hunter. Call me and I'll find 5 shiny coins for you!",
 "I'm Glow the Unicorn! My magic sparkles. Call me and your next right answer earns double points and double coins!"];
FRIENDS.forEach((f,i)=>{f.intro=INTRO[i];f.power=POW[i]});
POW[1]='Takes away a wrong answer or a wrong piece';FRIENDS[1].power=POW[1];
const TICK_INTRO="Hi! I'm Tick-Tock the owl, your guide. I read the questions, give tips, and cheer you on. Click me any time to hear the question!";
const THIEF_INTRO="I'm the Time Thief! I stole 60 seconds from the Master Clock and froze five worlds. Solve the puzzles to win the clock pieces back!";
callFriend=function(i){if(MODE!='level'||friendUsedLv)return;friendUsedLv=true;let m='';const Q=currentQ();
 if(i==0){t+=15;m='Ticker zooms in: +15 seconds!'}
 else if(i==1){crossOut();m=Q&&Q[0]=='c'?'Penny lights up the buttons to change!':Q&&Q[0]=='o'?'Penny shows the next step!':Q&&Q[0]=='d'?'Penny takes away a wrong piece!':Q&&Q[0]=='m'?'Penny closes a wrong door!':Q&&Q[0]=='x'?'Penny helps with this stage!':'Penny crosses out a wrong answer!'}
 else if(i==2){S.chuga=true;m='Chuga will keep your time safe from your next mistake!'}
 else if(i==3){S.coins+=5;m='Frost finds 5 coins for you!'}
 else if(i==4){S.glow=true;m='Glow will double your next correct answer!'}
 document.querySelectorAll('.friendbtn').forEach(b=>b.disabled=true);msg(`${FRIENDS[i].e} ${m}`)};
function meet(i){const f=FRIENDS[i];const o=document.createElement('div');o.className='ov';o.id='meet';
 o.innerHTML=`<div class="panel meetp"><div class="mfe">${f.e}</div><h2 style="margin:0">New friend: ${f.n}!</h2><div class="bubble">“${f.intro}”</div><div class="cnote">🦸 Power: ${f.power} · Use it once in every level.</div><div class="setrow"><button class="btn" data-tip="Hear ${f.n.split(' ')[0]} say hello again" onclick="speak(FRIENDS[${i}].intro)">🔈 Hear me</button><button class="btn" data-tip="Close and continue" onclick="speechSynthesis.cancel();this.closest('.ov').remove()">Nice to meet you! ›</button></div></div>`;
 A.appendChild(o);sayIf(f.intro)}

/* Question screen: one compact card, no scrolling */
qScreen=function(Q,n,bn,mid,lvl){mistakes=0;hintUsedQ=false;
 const type=(!isNew(Q)&&Q[0]!='c'&&Q[0]!='o')?'mcq':'wide';
 const dots=Array.from({length:n},(_,i)=>`<i class="dt ${i<qi?'d':i==qi?'c':''}"></i>`).join('');
 const friendBtns=(MODE=='level'&&S.friends.length)?S.friends.map(i=>`<button class="btn hb friendbtn" data-tip="${FRIENDS[i].e} ${FRIENDS[i].n}: ${FRIENDS[i].power}. You can call one friend per level." onclick="callFriend(${i})" ${friendUsedLv?'disabled':''}>${FRIENDS[i].e} ${FRIENDS[i].n.split(' ')[0]}</button>`).join(''):'';
 const hintBtns=lvl?`<button class="btn hb" id="hbc" data-tip="💡 Get a hint for 5 coins" onclick="hintCoins()" ${S.coins<5?'disabled':''}>💡 Hint 🪙5</button><button class="btn hb" id="hbt" data-tip="💡 Get a hint, but lose 10 seconds" onclick="hintTime()">💡 Hint −10s</button>`:'';
 const tools=`<button class="btn hb" data-tip="🔈 Tick-Tock reads the question out loud" onclick="readQ()">🔈 Read</button>${hintBtns}${friendBtns}`;
 const tl=Q.tl&&TYPEICON[Q.tl]?`<span class="qtype" data-tip="The kind of puzzle">${TYPEICON[Q.tl]}</span>`:'';
 const text=typeof Q[0]=='string'&&Q[0].length>1?Q[0]:Q[1];
 go(`<div class="scr">${hud(mid)}${bn}<div class="trail" data-tip="Puzzle ${qi+1} of ${n}. Green dots are done.">${dots}</div><div class="qcard" id="pn"><div class="qhead"><div class="owl" data-tip="🦉 Tick-Tock the owl, your guide. Click him to hear the question!" onclick="readQ()">🦉</div><div>${tl}<div class="qtext">${text}</div></div></div><div class="tools">${tools}</div><div id="bd" class="${type}"></div><div class="hint" id="ht"></div></div></div>`,'linear-gradient(#cdeeff,#fff4d9)');
 render(Q,$('bd'),good);
 if(lvl&&!S.sparkDone){const s=document.createElement('span');s.className='spark';s.textContent='✨';s.dataset.tip='✨ A hidden clue! Click it for 10 bonus seconds.';s.style.cssText=`left:${(2+Math.random()*8).toFixed(1)}%;top:${(10+Math.random()*70).toFixed(1)}%`;s.onclick=()=>{S.sparkDone=true;t+=10;S.score+=50;snd(900);s.remove();hideTip();msg('✨ Hidden clue! +10 bonus seconds!')};const p=$('pn');if(p)p.appendChild(s)}};

/* Top bar with live rewards and labelled buttons */
S.hv=S.hv===undefined?true:S.hv;
hud=function(mid=''){return `<div class="hud"><div class="grp" data-tip="This is you, the Time Guardian! Change your look with 🧍 Change Hero.">${hero(46)}<b>${S.name||'Time Guardian'}</b></div><div class="grp">${mid}<span data-tip="⚙️ Clock pieces. Clear worlds to find all 6 and fix the Master Clock!">⚙️ <b class="rwg">${S.gears}</b>/6</span><span data-tip="🪙 Coins: +2 for each right answer, +10 for each new world. Spend them in the Gear Shop or on hints.">🪙 <b class="rwc">${S.coins}</b></span><span data-tip="⭐ Score: +100 for each right answer, plus a time bonus.">⭐ <b class="rws">${S.score}</b></span></div><div class="grp"><button class="btn hb" data-tip="Turn sound and music on or off" onclick="S.snd=!S.snd;saveGame();this.textContent=S.snd?'🔊':'🔇'">${S.snd?'🔊':'🔇'}</button><button class="btn hb" data-tip="Hover voice: hear what a button does when you point at it" onclick="S.hv=!S.hv;saveGame();this.textContent=S.hv?'🗣️':'🤐'">${S.hv?'🗣️':'🤐'}</button><button class="btn hb" data-tip="Make the text bigger or smaller" onclick="S.big=!S.big;A.classList.toggle('big',S.big);saveGame();this.style.background=S.big?'#7be08a':'';fit()" ${S.big?'style="background:#7be08a"':''}>Aa</button><button class="btn hb" data-tip="Calm mode: stops moving animations and confetti" onclick="S.calm=!S.calm;A.classList.toggle('calm',S.calm);saveGame();this.textContent=S.calm?'🌿 On':'🌿'">${S.calm?'🌿 On':'🌿'}</button><button class="btn hb" data-tip="🏠 Go back to the World Map" onclick="map()">🏠</button></div></div>`};

/* Saved progress includes the new settings */
saveGame=function(){try{localStorage.setItem(SAVE_KEY,JSON.stringify({name:S.name,hero:S.hero,col:S.col,acc:S.acc,own:S.own,coins:S.coins,gears:S.gears,score:S.score,done:S.done,u:S.u,stars:S.stars,friends:S.friends,dailyKey:S.dailyKey||null,dailyCount:S.dailyCount,calm:S.calm,snd:S.snd,big:S.big,hv:S.hv,seenGuide:!!S.seenGuide}))}catch(e){}};

/* Win screen: rewards for this level + new friend introduction */
win=function(){clearInterval(tm);const first=!S.done.includes(lv);const ratio=t/L[lv].time,st=ratio>=0.5?3:ratio>=0.2?2:1;S.stars[lv]=Math.max(S.stars[lv]||0,st);
 const bonus=first?t*2:0;if(first){S.done.push(lv);S.gears+=lv==4?2:1;S.score+=bonus;S.coins+=10}
 const newFriend=!S.friends.includes(lv);if(newFriend)S.friends.push(lv);
 S.u=Math.max(S.u,Math.min(5,lv+2));const earned=Math.max(0,S.coins-(S.c0||0));const fin=S.done.length==5&&lv==4;
 go(`<div class="confetti">${confetti()}</div><div class="scr" style="justify-content:center"><h1 style="font-size:clamp(28px,5vw,46px);margin:0">${first?(lv==4?'⚙️ 2 clock pieces recovered!':'⚙️ Clock piece recovered!'):'🎉 Well done, Guardian!'}</h1><div style="font-size:44px" data-tip="Stars: finish faster to earn up to 3">${'⭐'.repeat(st)}${'☆'.repeat(3-st)}</div>
 <div class="trophy">${hero(110)}<div><div class="owl">🦉</div><b style="font-size:20px">“${TT[lv]}”</b></div></div>
 <div class="rwrow"><div class="rchip" data-tip="Coins you collected in this level">🪙 +${earned}<small>coins earned</small></div><div class="rchip" data-tip="Your total score">⭐ ${S.score}<small>score (+${bonus} time bonus)</small></div><div class="rchip" data-tip="Clock pieces found so far">⚙️ ${S.gears}/6<small>clock pieces</small></div><div class="rchip" data-tip="Seconds left on the clock">⏱ ${t}s<small>time left</small></div></div>
 <div class="panel" style="max-width:600px;padding:10px"><b>${L[lv].t}</b> cleared! ${newFriend?`🎉 New friend: <b>${FRIENDS[lv].e} ${FRIENDS[lv].n}</b>`:''}</div>
 <button class="btn" style="font-size:24px" data-tip="${fin?'See your final rewards!':'Go back to the World Map'}" onclick="${fin?'end()':'map()'}">${fin?'Restore Time ›':'Back to Worlds ›'}</button></div>`,'linear-gradient(#cdeeff,#fff4d9)');
 arp([523,659,784,1047]);saveGame();if(newFriend){const L0=lv;setTimeout(()=>{if(A.querySelector('.rchip')&&!A.querySelector('.endcard'))meet(L0)},1200)}};

/* Final appreciation screen: treasure, stars, friends, badges */
const BADGES=[{e:'🕰️',n:'Clock Fixer'},{e:'🏫',n:'Routine Ruler'},{e:'🚂',n:'Train Expert'},{e:'❄️',n:'Ice Engineer'},{e:'🏰',n:'Thief Catcher'}];
end=function(){clearInterval(tm);const stars=Object.values(S.stars).reduce((a,b)=>a+b,0);const r=stars>=13?'Grand Time Guardian':stars>=9?'Master Time Keeper':'Brave Time Apprentice';const nm=S.name||'Guardian';
 const praise=`Amazing work, ${nm}! You fixed the Master Clock, beat the Time Thief and brought time back to all five worlds!`;
 const extra=[{e:'⭐',n:'Star Collector',ok:stars>=10},{e:'🪙',n:'Coin Champion',ok:S.coins>=60},{e:'👫',n:'Best Friends',ok:S.friends.length>=5}];
 const bd=BADGES.map((b,i)=>`<div class="bdg ${S.done.includes(i)?'':'no'}" data-tip="${S.done.includes(i)?'Badge earned for clearing '+L[i].t:'Clear '+L[i].t+' to earn this badge'}"><span class="e">${b.e}</span>${b.n}<small>${'⭐'.repeat(S.stars[i]||0)}</small></div>`).join('')+extra.map(b=>`<div class="bdg ${b.ok?'':'no'}" data-tip="${b.ok?'Bonus badge earned!':'Bonus badge: keep playing to earn it'}"><span class="e">${b.e}</span>${b.n}</div>`).join('');
 go(`<div class="confetti">${confetti()}</div><div class="scr" style="justify-content:center"><div class="endcard"><h1 style="margin:0">🎉 TIME RESTORED! 🎉</h1>
 <div class="trophy">${hero(120)}<div class="panel" style="max-width:520px;padding:10px"><div class="owl" style="font-size:44px">🦉</div><b style="font-size:19px">“${praise}”</b><h2 style="margin:4px 0;color:#7b4fd6">🏅 ${r}</h2></div></div>
 <div class="rwrow"><div class="rchip" data-tip="Your coin treasure"><span class="coinbig"><span>🪙</span> <b id="cnt">0</b></span><small>coins in your treasure</small></div><div class="rchip" data-tip="Your total score">⭐ ${S.score}<small>total score</small></div><div class="rchip" data-tip="Stars earned across the 5 worlds">🌟 ${stars}/15<small>stars</small></div><div class="rchip" data-tip="Clock pieces recovered">⚙️ ${S.gears}/6<small>clock pieces</small></div><div class="rchip" data-tip="Friends who joined your team">${S.friends.map(i=>FRIENDS[i].e).join('')||'—'}<small>friends ${S.friends.length}/5</small></div></div>
 <div class="badges">${bd}</div>
 <div class="credline">🎮 Game created by <b>G. Tulasi</b> · <img class="alogo" src="${LOGO}" alt="AccionLAND logo"><b class="al">AccionLAND</b></div>
 <div class="setrow"><button class="btn" data-tip="Spend your coins on new outfits" onclick="shop()">🛒 Spend coins</button><button class="btn" data-tip="Go back to the World Map" onclick="map()">🗺️ Back to Worlds</button><button class="btn" data-tip="Start a brand-new adventure from Level 1" onclick="resetGame()">↻ Play Again</button></div></div></div>`,'linear-gradient(#ffe7a8,#9fd6ff)');
 arp([523,659,784,1047,1319]);sayIf(praise);let c=0;const tgt=S.coins,stp=Math.max(1,Math.ceil(tgt/40));const iv=setInterval(()=>{c=Math.min(tgt,c+stp);const e=$('cnt');if(!e){clearInterval(iv);return}e.textContent=c;if(c>=tgt)clearInterval(iv)},40)};

/* Characters screen: everyone introduces themselves */
friendsScreen=function(){
 const card=(e,n,role,intro,ok=true,lock='')=>`<div class="chr ${ok?'':'lock'}" data-tip="${ok?intro:lock}"><div class="e">${ok?e:'🔒'}</div><b>${ok?n:'Locked friend'}</b><p>${ok?role:lock}</p>${ok?`<button class="btn" data-tip="Hear ${n.split(' ')[0]} introduce themselves" onclick="speak(this.closest('.chr').dataset.tip)">🔈 Hello!</button>`:''}</div>`;
 const all=[card('🦉','Tick-Tock the Owl','Your guide. Reads questions and gives tips.',TICK_INTRO),card('🦹','The Time Thief','The villain who stole 60 seconds!',THIEF_INTRO),
  `<div class="chr" data-tip="This is you! You are the Time Guardian who brings time back."><div>${hero(56)}</div><b>${S.name||'You'}</b><p>The Time Guardian: solve puzzles to win clock pieces.</p></div>`]
  .concat(FRIENDS.map((f,i)=>card(f.e,f.n,'Power: '+f.power,f.intro,S.friends.includes(i),'Clear '+L[i].t+' to meet this friend')));
 go(`<div class="scr">${hud()}<h2 class="ttl" style="margin:0">👫 Meet the Characters</h2><p class="cnote" style="margin:0">Point at a character or press 🔈 to hear them. In each level you can call one friend for help!</p><div class="chars">${all.join('')}</div><button class="btn" data-tip="Go back to the World Map" onclick="map()">‹ Back to Worlds</button></div>`,'linear-gradient(#cdeeff,#fff4d9)')};

/* Map: How-to-play guide on first visit */
const _ms10=mapScreen;mapScreen=function(){_ms10();const r=A.querySelector('.row2');if(r)r.insertAdjacentHTML('beforeend','<button class="btn" data-tip="Learn what every icon and button does" onclick="guide()">❓ How to Play</button>');
 const f=[...A.querySelectorAll('.row2 .btn')].find(b=>/Friends/.test(b.textContent));if(f)f.textContent=`👫 Characters (${S.friends.length}/5 friends)`;
 if(!S.seenGuide){S.seenGuide=true;saveGame();setTimeout(guide,400)}};
function guide(){const o=document.createElement('div');o.className='ov';
 o.innerHTML=`<div class="panel" style="max-width:760px"><h2 style="margin:0">🦉 How to Play</h2><div class="ggrid"><div>⚙️ <b>Clock pieces</b>: clear a world to win one. Find all 6!</div><div>🪙 <b>Coins</b>: +2 per right answer, +10 per new world.</div><div>⭐ <b>Score</b>: +100 per right answer, plus a time bonus.</div><div>⏱ <b>Timer</b>: a wrong answer takes 5 seconds.</div><div>✋ <b>Puzzles</b>: drag a piece to its place, or tap the piece then tap the place.</div><div>💡 <b>Hints</b>: pay 5 coins or 10 seconds.</div><div>👫 <b>Friends</b>: each world you clear gives you a friend with a power.</div><div>✨ <b>Sparkle</b>: find it on the card for +10 seconds.</div><div>🔈 <b>Read</b>: Tick-Tock reads the question to you.</div><div>🗣️ <b>Hover voice</b>: point at any button to hear what it does.</div></div><button class="btn" onclick="speechSynthesis.cancel();this.closest('.ov').remove()">Got it! ›</button></div>`;A.appendChild(o)}

/* Settings (from the title screen gear) */
function settings(){const o=document.createElement('div');o.className='ov';
 const draw=()=>{o.innerHTML=`<div class="panel" style="max-width:520px"><h2 style="margin:0">⚙️ Settings</h2><div class="setrow"><button class="btn" data-tip="Sound and music" onclick="S.snd=!S.snd;saveGame();this.closest('.ov')._d()">${S.snd?'🔊 Sound on':'🔇 Sound off'}</button><button class="btn" data-tip="Hear button names when you point at them" onclick="S.hv=!S.hv;saveGame();this.closest('.ov')._d()">${S.hv?'🗣️ Hover voice on':'🤐 Hover voice off'}</button><button class="btn" data-tip="Bigger text" onclick="S.big=!S.big;A.classList.toggle('big',S.big);saveGame();this.closest('.ov')._d()">${S.big?'Aa Big text on':'Aa Big text off'}</button><button class="btn" data-tip="Stop moving animations" onclick="S.calm=!S.calm;A.classList.toggle('calm',S.calm);saveGame();this.closest('.ov')._d()">${S.calm?'🌿 Calm on':'🌿 Calm off'}</button></div><div class="credline" style="margin:8px 0">🎮 Game created by <b>G. Tulasi</b> · <img class="alogo" src="${LOGO}" alt="AccionLAND logo"><b class="al">AccionLAND</b></div><button class="btn" onclick="this.closest('.ov').remove()">Close ✕</button></div>`};
 o._d=draw;draw();A.appendChild(o)}

/* Title and story screens: labelled click points */
const hst=(l,t,w,h,oc,tip)=>`<div class="hs" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%" onclick="${oc}" data-tip="${tip}"></div>`;
s1=function(){stg(IMG.s1,16/9,hst(2,2,6.5,11.5,'tg()','🔊 Turn sound on or off')+hst(91.5,2,6.5,11.5,'settings()','⚙️ Settings: sound, hover voice, big text, calm mode')+hst(31,71,38,14,'startAdv()','▶ Start the adventure!')+hst(4,50,26,42,'speak(TICK_INTRO)','🦉 Tick-Tock the owl, your guide. Click to hear him!')+hst(58,8,30,60,'','🕰️ The Clock Tower with the Master Clock'))};
s2=function(){stg(IMG.s2,16/9,hst(89,3,10,7,'speechSynthesis.cancel();s3()','⏩ Skip the story')+hst(34,85,40,12,'speechSynthesis.cancel();s3()','Become a Time Guardian and create your hero ›')+hst(4,30,32,55,'speak(TICK_INTRO)','🦉 Tick-Tock the owl. Click to hear him introduce himself!')+hst(64,2,28,48,'speak(THIEF_INTRO)','🦹 The Time Thief! Click to hear his plan.'));
 sayIf("Hi! I'm Tick-Tock the owl, your guide! Oh no! The Time Thief has stolen 60 seconds from the Master Clock! Five worlds have stopped, and time is frozen. We need your help!")};

/* ---------- always-on layer: rewards pill, credits, hover labels, fit to screen ---------- */
document.body.insertAdjacentHTML('beforeend',`<div id="rwpill"><span data-tip="⚙️ Clock pieces found">⚙️ <b class="rwg">0</b>/6</span><span data-tip="🪙 Your coins">🪙 <b class="rwc">0</b></span><span data-tip="⭐ Your score">⭐ <b class="rws">0</b></span></div><div id="credit" data-tip="Credits: this game was created by G. Tulasi at AccionLAND">🎮 Created by <b>G. Tulasi</b> · <img class="alogo" src="${LOGO}" alt="AccionLAND logo"><b class="al">AccionLAND</b></div><div id="tip"></div>`);
const TIP=$('tip');let tipOn=null,voiceT=null;
function hideTip(){TIP.classList.remove('on');tipOn=null;clearTimeout(voiceT)}
function tipFor(el){if(el.dataset&&el.dataset.tip)return el.dataset.tip;const oc=el.getAttribute('onclick')||'',tx=(el.textContent||'').trim().replace(/\s+/g,' ');let m;
 if(el.classList.contains('wcard')){if(el.classList.contains('daily'))return el.classList.contains('lock')?'✅ Daily Challenge done. Come back tomorrow!':'📅 Daily Challenge: 5 quick puzzles. Win 15 coins!';if(el.classList.contains('lock'))return '🔒 Locked. Clear the world before this one to open it.';if(m=oc.match(/play\((\d)\)/)){const i=+m[1];return `▶ Play Level ${i+1}: ${L[i].t}. ${L[i].q.length} puzzles against the clock.`}}
 if(/practice\(/.test(oc))return '🎯 Practice this world: no timer and no score change.';
 if(/shop\(\)/.test(oc))return '🛒 Gear Shop: spend coins on new colours and accessories';
 if(/friendsScreen/.test(oc))return '👫 Meet the characters and see your friends’ powers';
 if(/s3\(\)/.test(oc))return '🧍 Change how your hero looks';
 if(/end\(\)/.test(oc))return '🕰️ Restore the Master Clock and see your rewards!';
 if(/resetGame/.test(oc))return '↻ Start a brand-new adventure from Level 1';
 if(/buy\(/.test(oc))return '🪙 Buy this item with your coins';
 if(/wear\(/.test(oc))return '👕 Put this item on your hero';
 if(/map\(\)/.test(oc))return /Let/.test(tx)?'Go to the World Map and start playing!':'🏠 Go back to the World Map';
 if(/S\.hero=/.test(oc))return 'Choose this hero';
 if(el.classList.contains('sw'))return el.classList.contains('lk')?'🔒 Locked colour: unlock it in the Gear Shop':'Pick this outfit colour';
 if(el.classList.contains('ab'))return el.classList.contains('lk')?'🔒 Locked accessory: unlock it in the Gear Shop':'Pick this accessory';
 if(el.classList.contains('opt'))return el.dataset.o?'Tap this if it comes next':'Choose this answer';
 if(el.id=='nm')return 'Type your name here (you can skip this)';
 if(el.tagName=='BUTTON'&&tx)return tx;return ''}
document.addEventListener('mouseover',e=>{const el=e.target.closest&&e.target.closest('[data-tip],button,.wcard,.opt,.sw,.ab,.hcard,.pr,input');if(el===tipOn)return;clearTimeout(voiceT);tipOn=el;
 const s=el?tipFor(el):'';if(!s){TIP.classList.remove('on');return}TIP.textContent=s;TIP.classList.add('on');
 if(S.hv&&S.snd&&'speechSynthesis' in window)voiceT=setTimeout(()=>{if(tipOn===el&&!speechSynthesis.speaking)sayIf(s)},700)});
document.addEventListener('mousemove',e=>{if(!TIP.classList.contains('on'))return;const r=TIP.getBoundingClientRect();let x=e.clientX+16,y=e.clientY+18;if(x+r.width>innerWidth-6)x=e.clientX-r.width-12;if(y+r.height>innerHeight-6)y=e.clientY-r.height-12;TIP.style.left=x+'px';TIP.style.top=y+'px'});
document.addEventListener('pointerdown',()=>{TIP.classList.remove('on')});
document.addEventListener('mouseleave',hideTip);
setInterval(()=>{document.querySelectorAll('.rwc').forEach(e=>{if(e.textContent!=S.coins)e.textContent=S.coins});document.querySelectorAll('.rws').forEach(e=>{if(e.textContent!=S.score)e.textContent=S.score});document.querySelectorAll('.rwg').forEach(e=>{if(e.textContent!=S.gears)e.textContent=S.gears});const h=$('hbc');if(h&&!hintUsedQ)h.disabled=S.coins<5},250);
function fit(){const s=A.querySelector('.scr'),pill=$('rwpill');
 if(pill){const hasHud=!!A.querySelector('.hud');pill.style.display=hasHud?'none':'flex';pill.classList.toggle('onimg',!!A.querySelector('.stg'))}
 if(!s)return;s.style.zoom=1;const base=1,top=A.querySelector('.hud')?0:44;const avail=A.clientHeight-36-top,h=s.scrollHeight;
 s.style.zoom=Math.max(.45,Math.min(base,avail/h)).toFixed(3);if(top)s.style.marginTop=top+'px'}
let fitQ=0;new MutationObserver(()=>{if(fitQ)return;fitQ=requestAnimationFrame(()=>{fitQ=0;fit()})}).observe(A,{childList:true,subtree:true});
addEventListener('resize',fit);


/* ===== v11: new 50 questions (rising difficulty, every activity different), side panels + themed scenery, logo, coin icon ===== */
/* --- small drawings --- */
const sv=(vb,b)=>`<svg viewBox="${vb}">${b}</svg>`;
const ICN={
 btn:c=>sv('0 0 40 40',`<circle cx="20" cy="22" r="15" fill="#333"/><circle cx="20" cy="19" r="15" fill="${c}" stroke="#172B4D" stroke-width="2"/><ellipse cx="15" cy="13" rx="5" ry="3" fill="#fff" opacity=".6"/>`),
 ring:c=>`<i style="display:block;width:70%;height:70%;border-radius:50%;border:4px dashed ${c};margin:auto"></i>`,
 nest:sv('0 0 60 40','<ellipse cx="30" cy="26" rx="26" ry="12" fill="#8b5a2b"/><path d="M6 24 Q30 40 54 24" stroke="#5a3a17" stroke-width="3" fill="none"/><path d="M8 20 L52 30 M10 30 L50 20" stroke="#a0703c" stroke-width="2"/><ellipse cx="22" cy="18" rx="6" ry="7" fill="#e8f4ff"/><ellipse cx="32" cy="17" rx="6" ry="7" fill="#e8f4ff"/><ellipse cx="40" cy="19" rx="5" ry="6" fill="#e8f4ff"/>'),
 hive:sv('0 0 40 44','<line x1="20" y1="0" x2="20" y2="6" stroke="#5a3a17" stroke-width="3"/><g fill="#f5b041" stroke="#b9770e" stroke-width="2"><rect x="11" y="5" width="18" height="8" rx="4"/><rect x="7" y="12" width="26" height="9" rx="4"/><rect x="4" y="20" width="32" height="10" rx="5"/><rect x="7" y="29" width="26" height="9" rx="4"/></g><ellipse cx="20" cy="33" rx="4" ry="3" fill="#3b2508"/>'),
 burrow:sv('0 0 60 40','<path d="M2 38 Q30 -4 58 38Z" fill="#7cb342"/><path d="M4 38 Q30 4 56 38" fill="#8d6e63"/><ellipse cx="30" cy="32" rx="11" ry="8" fill="#3e2723"/>'),
 den:sv('0 0 60 40','<path d="M2 40 L10 12 L22 4 L40 6 L54 16 L58 40Z" fill="#8a8f98" stroke="#555" stroke-width="2"/><path d="M18 40 Q30 10 42 40Z" fill="#2b2b2b"/>'),
 spatula:sv('0 0 40 40','<rect x="18" y="16" width="4" height="22" rx="2" fill="#8b5a2b"/><rect x="10" y="2" width="20" height="16" rx="3" fill="#9aa4b5" stroke="#555"/><g stroke="#555"><line x1="15" y1="5" x2="15" y2="15"/><line x1="20" y1="5" x2="20" y2="15"/><line x1="25" y1="5" x2="25" y2="15"/></g>'),
 desk:sv('0 0 60 40','<rect x="2" y="8" width="56" height="8" rx="2" fill="#a0703c" stroke="#6b4423" stroke-width="2"/><rect x="6" y="16" width="5" height="22" fill="#6b4423"/><rect x="49" y="16" width="5" height="22" fill="#6b4423"/><rect x="30" y="16" width="20" height="12" fill="#c08a52" stroke="#6b4423"/>'),
 chair:sv('0 0 40 40','<rect x="8" y="2" width="6" height="36" fill="#2b6cb0"/><rect x="8" y="2" width="24" height="10" rx="2" fill="#4f8fd6"/><rect x="8" y="20" width="26" height="6" rx="2" fill="#4f8fd6"/><rect x="28" y="24" width="5" height="14" fill="#2b6cb0"/>'),
 board:sv('0 0 60 40','<rect x="1" y="1" width="58" height="34" rx="2" fill="#2e7d32" stroke="#8b5a2b" stroke-width="3"/><text x="10" y="17" font-size="9" fill="#fff" font-family="Arial">A B C</text><text x="10" y="29" font-size="9" fill="#fff" font-family="Arial">1+2=3</text><rect x="20" y="35" width="20" height="3" fill="#8b5a2b"/>'),
 bin:sv('0 0 40 40','<rect x="8" y="10" width="24" height="28" rx="3" fill="#607d8b"/><rect x="5" y="6" width="30" height="5" rx="2" fill="#455a64"/><rect x="16" y="2" width="8" height="5" rx="2" fill="#455a64"/><g stroke="#cfd8dc" stroke-width="2"><line x1="15" y1="15" x2="15" y2="33"/><line x1="20" y1="15" x2="20" y2="33"/><line x1="25" y1="15" x2="25" y2="33"/></g>'),
 window:sv('0 0 40 40','<rect x="3" y="3" width="34" height="34" fill="#bfe6ff" stroke="#8b5a2b" stroke-width="4"/><line x1="20" y1="3" x2="20" y2="37" stroke="#8b5a2b" stroke-width="3"/><line x1="3" y1="20" x2="37" y2="20" stroke="#8b5a2b" stroke-width="3"/>'),
 shape:k=>sv('0 0 60 40',{circle:'<circle cx="30" cy="20" r="17" fill="none" stroke="#7b4fd6" stroke-width="4"/>',rect:'<rect x="6" y="9" width="48" height="22" fill="none" stroke="#7b4fd6" stroke-width="4"/>',tri:'<polygon points="30,3 55,37 5,37" fill="none" stroke="#7b4fd6" stroke-width="4"/>',sq:'<rect x="13" y="3" width="34" height="34" fill="none" stroke="#7b4fd6" stroke-width="4"/>'}[k]),
 foot:k=>sv('0 0 50 50',{ele:'<circle cx="25" cy="29" r="17" fill="#5d4037"/><g fill="#5d4037"><ellipse cx="11" cy="9" rx="5" ry="4"/><ellipse cx="20" cy="5" rx="5" ry="4"/><ellipse cx="30" cy="5" rx="5" ry="4"/><ellipse cx="39" cy="9" rx="5" ry="4"/></g>',tig:'<path d="M12 34 Q25 18 38 34 Q38 44 25 44 Q12 44 12 34Z" fill="#5d4037"/><g fill="#5d4037"><ellipse cx="9" cy="22" rx="5" ry="6"/><ellipse cx="19" cy="12" rx="5" ry="6"/><ellipse cx="31" cy="12" rx="5" ry="6"/><ellipse cx="41" cy="22" rx="5" ry="6"/></g>',bird:'<g stroke="#5d4037" stroke-width="4" stroke-linecap="round" fill="none"><line x1="25" y1="44" x2="25" y2="22"/><line x1="25" y1="22" x2="10" y2="6"/><line x1="25" y1="22" x2="25" y2="3"/><line x1="25" y1="22" x2="40" y2="6"/></g>',deer:'<g fill="#5d4037"><path d="M14 44 Q8 26 17 8 Q24 26 22 44Z"/><path d="M36 44 Q42 26 33 8 Q26 26 28 44Z"/></g>'}[k]),
 door:sv('0 0 40 40','<rect x="4" y="2" width="32" height="36" rx="4" fill="#558b2f" stroke="#33691e" stroke-width="2"/><rect x="8" y="6" width="24" height="13" rx="2" fill="#bfe6ff"/><rect x="24" y="24" width="8" height="3" rx="1" fill="#222"/>'),
 steer:sv('0 0 40 40','<circle cx="20" cy="20" r="16" fill="none" stroke="#222" stroke-width="5"/><circle cx="20" cy="20" r="4" fill="#222"/><g stroke="#222" stroke-width="4"><line x1="20" y1="20" x2="5" y2="20"/><line x1="20" y1="20" x2="35" y2="20"/><line x1="20" y1="20" x2="20" y2="36"/></g>'),
 chrys:sv('0 0 40 40','<line x1="20" y1="0" x2="20" y2="6" stroke="#5d4037" stroke-width="2"/><path d="M20 5 Q32 16 26 32 Q20 40 14 32 Q8 16 20 5Z" fill="#9ccc65" stroke="#558b2f" stroke-width="2"/><path d="M15 18 Q20 22 25 18 M14 25 Q20 29 26 25" stroke="#558b2f" fill="none"/>'),
 wbin:(c,t)=>sv('0 0 60 60',`<rect x="10" y="14" width="40" height="44" rx="5" fill="${c}" stroke="#172B4D" stroke-width="2"/><rect x="6" y="8" width="48" height="8" rx="3" fill="${c}" stroke="#172B4D" stroke-width="2"/><text x="30" y="42" text-anchor="middle" font-size="10" font-weight="700" font-family="Arial" fill="#fff">${t}</text>`),
 rock:sv('0 0 40 40','<path d="M4 32 L8 16 L18 8 L30 10 L37 22 L34 34Z" fill="#8a8f98" stroke="#555" stroke-width="2"/><path d="M14 18 L22 14 M24 26 L30 22" stroke="#555"/>'),
 fin:sv('0 0 30 40','<polygon points="28,2 28,38 2,38" fill="#e53935" stroke="#8e2420" stroke-width="2"/>'),
 nose:sv('0 0 40 40','<path d="M20 2 Q34 20 36 38 H4 Q6 20 20 2Z" fill="#e53935" stroke="#8e2420" stroke-width="2"/>'),
 rwin:sv('0 0 40 40','<circle cx="20" cy="20" r="16" fill="#90caf9" stroke="#607d8b" stroke-width="5"/><ellipse cx="15" cy="15" rx="5" ry="3" fill="#fff" opacity=".7"/>'),
 engine:sv('0 0 40 40','<path d="M10 2 H30 L36 22 H4Z" fill="#78909c" stroke="#455a64" stroke-width="2"/><path d="M10 22 Q20 44 30 22Z" fill="#ff9800"/><path d="M15 22 Q20 34 25 22Z" fill="#ffeb3b"/>'),
 planet:k=>sv('0 0 60 60',{mars:'<circle cx="30" cy="30" r="20" fill="#d84315"/><circle cx="22" cy="24" r="4" fill="#bf360c"/><circle cx="36" cy="36" r="5" fill="#bf360c"/>',jup:'<circle cx="30" cy="30" r="27" fill="#e0a36b"/><g stroke="#a0522d" stroke-width="4"><line x1="5" y1="22" x2="55" y2="22"/><line x1="4" y1="34" x2="56" y2="34"/></g><ellipse cx="38" cy="40" rx="6" ry="3" fill="#c0392b"/>',sat:'<circle cx="30" cy="30" r="15" fill="#f4d03f"/><ellipse cx="30" cy="30" rx="28" ry="7" fill="none" stroke="#b9770e" stroke-width="4"/>'}[k]),
 bottle:k=>sv('0 0 40 50',`<rect x="15" y="1" width="10" height="8" rx="2" fill="#555"/><path d="M14 9 H26 V15 Q34 18 34 26 V46 Q34 49 31 49 H9 Q6 49 6 46 V26 Q6 18 14 15Z" fill="#eef6ff" stroke="#455a64" stroke-width="2"/>${{salt:'<path d="M7 28 H33 V46 Q33 48 31 48 H9 Q7 48 7 46Z" fill="#1e88e5"/><g fill="#fff"><circle cx="13" cy="36" r="1.6"/><circle cx="20" cy="40" r="1.6"/><circle cx="27" cy="34" r="1.6"/><circle cx="16" cy="44" r="1.6"/><circle cx="25" cy="43" r="1.6"/></g>',fresh:'<path d="M7 28 H33 V46 Q33 48 31 48 H9 Q7 48 7 46Z" fill="#b3e5fc"/>',oil:'<path d="M7 26 H33 V34 H7Z" fill="#fbc02d"/><path d="M7 34 H33 V46 Q33 48 31 48 H9 Q7 48 7 46Z" fill="#b3e5fc"/>'}[k]}`),
 panel:sv('0 0 50 40','<rect x="2" y="2" width="46" height="36" rx="5" fill="#37474f" stroke="#F5C451" stroke-width="2"/><rect x="7" y="7" width="22" height="14" rx="2" fill="#48C6B5"/><circle cx="38" cy="12" r="4" fill="#e53935"/><circle cx="38" cy="26" r="4" fill="#2fbf5b"/><rect x="7" y="26" width="22" height="6" rx="2" fill="#F5C451"/>'),
 core:sv('0 0 40 40','<rect x="10" y="4" width="20" height="32" rx="6" fill="#263238" stroke="#9aa4b5" stroke-width="2"/><rect x="14" y="8" width="12" height="24" rx="4" fill="#00e5ff"/><path d="M20 10 L16 21 H21 L18 30 L25 17 H20Z" fill="#fff"/>'),
 lever:sv('0 0 40 40','<rect x="6" y="30" width="28" height="8" rx="3" fill="#455a64"/><line x1="20" y1="32" x2="30" y2="6" stroke="#9aa4b5" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="6" r="5" fill="#e53935"/>'),
 handle:sv('0 0 40 30','<path d="M6 26 V12 Q20 -4 34 12 V26" stroke="#b9791a" stroke-width="5" fill="none"/><rect x="2" y="22" width="9" height="6" rx="2" fill="#7a5a12"/><rect x="29" y="22" width="9" height="6" rx="2" fill="#7a5a12"/>'),
 leaf:c=>sv('0 0 40 40',`<path d="M20 2 Q38 14 30 30 Q22 40 20 38 Q18 40 10 30 Q2 14 20 2Z" fill="${c}" stroke="#2e3b18" stroke-width="2"/><line x1="20" y1="6" x2="20" y2="38" stroke="#2e3b18" stroke-width="2"/>`),
 bulb:c=>sv('0 0 40 40',`<path d="M20 3 Q33 3 33 16 Q33 23 26 28 V32 H14 V28 Q7 23 7 16 Q7 3 20 3Z" fill="${c}" stroke="#555" stroke-width="2"/><rect x="14" y="32" width="12" height="6" rx="2" fill="#777"/>`),
 cable:c=>sv('0 0 60 30',`<path d="M8 15 C24 0 36 30 52 15" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="1" y="10" width="10" height="10" rx="2" fill="#555"/><rect x="49" y="10" width="10" height="10" rx="2" fill="#555"/>`),
 dial:sv('0 0 40 40','<circle cx="20" cy="20" r="16" fill="#eceff1" stroke="#37474f" stroke-width="3"/><line x1="20" y1="20" x2="29" y2="10" stroke="#e53935" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="20" r="3" fill="#37474f"/>'),
 screen:sv('0 0 50 36','<rect x="2" y="2" width="46" height="32" rx="4" fill="#263238" stroke="#9aa4b5" stroke-width="2"/><path d="M8 24 L16 14 L24 20 L32 10 L42 18" stroke="#00e5ff" stroke-width="3" fill="none"/>')
};
const em=(e,t,s=34)=>`<div style="font-size:${s}px;line-height:1">${e}</div>${t?`<small>${t}</small>`:''}`;
const ih=(h,t)=>`<div class="ihw">${h}</div>${t?`<small>${t}</small>`:''}`;
const sil=e=>`<div class="big" style="filter:brightness(0);opacity:.7">${e}</div>`;

/* backgrounds */
const ROBOT2_BG=`<svg class="bgsvg" viewBox="0 0 100 100" preserveAspectRatio="none"><rect x="35" y="16" width="30" height="24" rx="5" fill="#b8c2d1" stroke="#555"/><circle cx="44" cy="27" r="4" fill="#fff" stroke="#172B4D"/><circle cx="56" cy="27" r="4" fill="#fff" stroke="#172B4D"/><circle cx="44" cy="27" r="2" fill="#48C6B5"/><circle cx="56" cy="27" r="2" fill="#48C6B5"/><rect x="44" y="34" width="12" height="2" rx="1" fill="#555"/><rect x="46" y="40" width="8" height="4" fill="#9aa4b5"/><rect x="29" y="44" width="42" height="32" rx="6" fill="#b8c2d1" stroke="#555"/><circle cx="50" cy="58" r="7" fill="#F5C451" stroke="#7a5a12"/><rect x="35" y="76" width="10" height="20" rx="3" fill="#9aa4b5" stroke="#555"/><rect x="55" y="76" width="10" height="20" rx="3" fill="#9aa4b5" stroke="#555"/></svg>`;
const MACH_BG=`<svg class="bgsvg" viewBox="0 0 200 100" preserveAspectRatio="none"><rect x="30" y="6" width="140" height="90" rx="14" fill="#7b4fd6" stroke="#F5C451" stroke-width="3"/><rect x="40" y="12" width="120" height="10" rx="4" fill="#5b36a8"/><circle cx="16" cy="50" r="12" fill="#F5C451"/><circle cx="184" cy="50" r="12" fill="#F5C451"/></svg>`;
const CHEST_BG=`<svg class="bgsvg" viewBox="0 0 200 100" preserveAspectRatio="none"><path d="M40 40 Q100 0 160 40Z" fill="#a0522d" stroke="#5a2d0c" stroke-width="3"/><rect x="40" y="40" width="120" height="54" rx="4" fill="#b5652b" stroke="#5a2d0c" stroke-width="3"/><rect x="40" y="40" width="120" height="8" fill="#F5C451"/><rect x="62" y="40" width="8" height="54" fill="#F5C451"/><rect x="130" y="40" width="8" height="54" fill="#F5C451"/><circle cx="20" cy="20" r="3" fill="#ffd24a"/><circle cx="182" cy="84" r="3" fill="#ffd24a"/></svg>`;
const CLASS_BG=`<svg class="bgsvg" viewBox="0 0 200 100" preserveAspectRatio="none"><rect width="200" height="62" fill="#fff3e0"/><rect y="62" width="200" height="38" fill="#d7a86e"/><g stroke="#c08a52"><line x1="0" y1="74" x2="200" y2="74"/><line x1="0" y1="87" x2="200" y2="87"/></g><rect x="160" y="10" width="28" height="26" fill="#bfe6ff" stroke="#8b5a2b" stroke-width="2"/><circle cx="20" cy="18" r="9" fill="#fff" stroke="#172B4D"/><line x1="20" y1="18" x2="20" y2="12" stroke="#172B4D"/><line x1="20" y1="18" x2="24" y2="18" stroke="#172B4D"/></svg>`;
const JEEP_BG=`<svg class="bgsvg" viewBox="0 0 200 100" preserveAspectRatio="none"><rect y="94" width="200" height="6" fill="#8d6e63"/><path d="M30 50 H70 L86 26 H140 L150 50 H178 Q184 50 184 58 V78 H22 V58 Q22 50 30 50Z" fill="#7cb342" stroke="#33691e" stroke-width="3"/><rect x="92" y="30" width="44" height="18" rx="3" fill="#bfe6ff" stroke="#33691e" stroke-width="2"/><rect x="18" y="66" width="10" height="8" fill="#555"/><circle cx="160" cy="82" r="13" fill="#333"/><circle cx="160" cy="82" r="6" fill="#9aa4b5"/></svg>`;
const ROCKET_BG=`<svg class="bgsvg" viewBox="0 0 100 110" preserveAspectRatio="none"><g fill="#fff"><circle cx="12" cy="14" r="1.2"/><circle cx="85" cy="20" r="1.4"/><circle cx="20" cy="80" r="1"/><circle cx="88" cy="70" r="1.2"/></g><rect x="38" y="28" width="24" height="58" rx="6" fill="#eceff1" stroke="#90a4ae" stroke-width="1.5"/><rect x="38" y="66" width="24" height="5" fill="#e53935"/></svg>`;
const MAP_BG=`<svg class="bgsvg" viewBox="0 0 200 120" preserveAspectRatio="none"><rect width="200" height="120" fill="#e8f4d8"/><path d="M95 0 Q80 30 100 55 Q120 80 96 120" stroke="#3a8fd6" stroke-width="12" fill="none"/><polygon points="140,40 160,8 180,40" fill="#9aa4b5" stroke="#555"/><polygon points="160,40 175,16 192,40" fill="#b0bac8" stroke="#555"/><polygon points="160,8 155,16 165,16" fill="#fff"/><g fill="#2e7d32"><circle cx="20" cy="88" r="9"/><circle cx="34" cy="84" r="10"/><circle cx="28" cy="100" r="9"/><circle cx="44" cy="98" r="8"/><circle cx="14" cy="104" r="8"/></g><g><rect x="140" y="88" width="12" height="10" fill="#ffcc80" stroke="#8d6e63"/><polygon points="138,88 146,80 154,88" fill="#c0392b"/><rect x="160" y="92" width="12" height="10" fill="#ffcc80" stroke="#8d6e63"/><polygon points="158,92 166,84 174,92" fill="#c0392b"/><rect x="176" y="86" width="12" height="10" fill="#ffcc80" stroke="#8d6e63"/><polygon points="174,86 182,78 190,86" fill="#c0392b"/></g></svg>`;
const WATER_BG=`<svg class="bgsvg" viewBox="0 0 200 100" preserveAspectRatio="none"><rect width="200" height="100" fill="#bfe6ff"/><circle cx="22" cy="18" r="12" fill="#ffd24a"/><path d="M0 76 Q50 70 100 78 T200 74 V100 H0Z" fill="#1e88e5"/><polygon points="120,78 150,40 185,78" fill="#7cb342"/><g fill="#fff"><ellipse cx="118" cy="20" rx="26" ry="11"/><ellipse cx="140" cy="16" rx="18" ry="10"/></g><g stroke="#1565c0" stroke-width="2"><line x1="130" y1="34" x2="126" y2="46"/><line x1="140" y1="34" x2="136" y2="46"/><line x1="150" y1="34" x2="146" y2="46"/></g><g stroke="#ff7043" stroke-width="2" stroke-dasharray="3 3" fill="none"><path d="M40 70 Q46 50 40 32"/><path d="M60 70 Q66 50 60 32"/></g><path d="M175 62 Q190 40 168 30" stroke="#555" stroke-width="1.5" fill="none" stroke-dasharray="3 3"/></svg>`;
const SYM_L=sv('0 0 50 100',[['#e53935','#1e88e5'],['#fbc02d','#e53935'],['#1e88e5','#1e88e5'],['#2fbf5b','#fbc02d']].map((r,i)=>r.map((c,j)=>`<rect x="${j*25}" y="${i*25}" width="25" height="25" fill="${c}" stroke="#fff" stroke-width="2"/>`).join('')).join(''));
const symHalf=rows=>sv('0 0 50 100',rows.map((r,i)=>r.map((c,j)=>`<rect x="${j*25}" y="${i*25}" width="25" height="25" fill="${c}" stroke="#fff" stroke-width="2"/>`).join('')).join(''));
const butterflySVG=alt=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="#e8f5e9"/><g transform="translate(150,100)"><path d="M0 -10 C-40 -90 -140 -70 -110 -10 C-130 30 -60 70 0 20Z" fill="${alt?'#90caf9':'#ff9800'}" stroke="#4e342e" stroke-width="5"/><path d="M0 -10 C40 -90 140 -70 110 -10 C130 30 60 70 0 20Z" fill="#ff9800" stroke="#4e342e" stroke-width="5"/><circle cx="-60" cy="-30" r="14" fill="${alt?'#fff':'#4e342e'}"/><circle cx="60" cy="-30" r="14" fill="#4e342e"/><circle cx="-55" cy="20" r="8" fill="#fff"/><circle cx="55" cy="20" r="8" fill="#fff"/><ellipse cx="0" cy="5" rx="8" ry="50" fill="#4e342e"/><path d="M-4 -44 Q-20 -80 -30 -84 M4 -44 Q20 -80 30 -84" stroke="#4e342e" stroke-width="4" fill="none"/></g></svg>`;
const TROUTE=`<svg class="bgsvg" viewBox="0 0 300 180" preserveAspectRatio="none"><rect width="300" height="180" fill="#f3e5ab"/><ellipse cx="92" cy="92" rx="42" ry="24" fill="#6d7f3a" opacity=".85"/><text x="92" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="Arial">SWAMP</text><rect x="160" y="0" width="22" height="180" fill="#3a8fd6"/><rect x="152" y="110" width="38" height="20" fill="#8b5a2b"/><text x="171" y="105" text-anchor="middle" font-size="8" font-weight="700" fill="#5a3a17" font-family="Arial">BRIDGE</text><polygon points="235,60 262,14 290,60" fill="#9aa4b5" stroke="#555"/><polygon points="262,14 256,24 268,24" fill="#fff"/><g fill="#2e7d32"><circle cx="250" cy="150" r="9"/><circle cx="266" cy="146" r="10"/><circle cx="280" cy="158" r="9"/></g><text x="264" y="176" text-anchor="middle" font-size="8" fill="#1b5e20" font-family="Arial">FOREST</text>
<g fill="none" stroke-width="4" stroke-dasharray="7 5" stroke-linecap="round"><polyline points="20,160 60,110 95,90 170,58 245,48" stroke="#e53935"/><polyline points="22,165 80,150 140,142 172,142 250,62" stroke="#1e88e5"/><polyline points="20,162 100,140 150,124 190,124 250,148" stroke="#2fbf5b"/><polyline points="24,166 90,168 135,122 190,116 222,86 255,58" stroke="#7b4fd6"/></g>
<g font-size="14" font-weight="700" font-family="Arial"><circle cx="128" cy="74" r="9" fill="#e53935"/><text x="128" y="79" text-anchor="middle" fill="#fff">A</text><circle cx="110" cy="146" r="9" fill="#1e88e5"/><text x="110" y="151" text-anchor="middle" fill="#fff">B</text><circle cx="218" cy="134" r="9" fill="#2fbf5b"/><text x="218" y="139" text-anchor="middle" fill="#fff">C</text><circle cx="214" cy="96" r="9" fill="#7b4fd6"/><text x="214" y="101" text-anchor="middle" fill="#fff">D</text></g><text x="14" y="176" font-size="16">🚩</text></svg>`;

/* --- puzzle boards --- */
const P2={
 buttons:()=>{const nodes=[],cols={red:'#e53935',blue:'#1e88e5',green:'#2fbf5b'},rows=[['red',3],['blue',2],['green',1]];rows.forEach(([c,n],r)=>{for(let i=0;i<n;i++)nodes.push({x:30+i*15+(3-n)*7.5,y:14+r*27,w:12,h:24,ans:c,hint:ICN.ring(cols[c]),cls:'round ico',tip:`Put a ${c} button here`})});
  nodes.push({x:2,y:36,w:12,h:28,html:'<div class="big">⚙️</div>Machine'},{x:86,y:36,w:12,h:28,html:'<div class="big">💡</div>Light'});
  return {ar:2,maxw:640,cls:'b-dark',bg:MACH_BG,lines:[],nodes,pieces:[...Array(4)].map(()=>pc('red',ih(ICN.btn('#e53935'),'Red'),'A red button')).concat([...Array(3)].map(()=>pc('blue',ih(ICN.btn('#1e88e5'),'Blue'),'A blue button')),[...Array(2)].map(()=>pc('green',ih(ICN.btn('#2fbf5b'),'Green'),'A green button')))}},
 homes:()=>({ar:2.6,maxw:820,cls:'b-sky',lines:[],nodes:[['nest',ICN.nest,'Nest'],['hive',ICN.hive,'Hive'],['burrow',ICN.burrow,'Burrow'],['den',ICN.den,'Den']].map((h,i)=>({x:4+i*24.5,y:8,w:21,h:84,ans:h[0],hint:ih(h[1],h[2]),cls:'keep ico',tip:'This is a '+h[2]+'. Which animal lives here?'})),
  pieces:[pc('nest',em('🐦','Bird'),'A bird'),pc('hive',em('🐝','Bee'),'A bee'),pc('burrow',em('🐇','Rabbit'),'A rabbit'),pc('den',em('🦁','Lion'),'A lion')]}),
 robot1:()=>({ar:1,maxw:360,cls:'b-sky',bg:ROBOT2_BG,lines:[],nodes:[{x:43,y:0,w:14,h:15,ans:'ant',hint:'?',cls:'ico'},{x:12,y:44,w:15,h:30,ans:'arm',hint:'?',cls:'ico'},{x:73,y:44,w:15,h:30,ans:'arm',hint:'?',cls:'ico'}],
  pieces:[pc('arm',lab(PZ.arm(),'Arm'),'A robot arm'),pc('arm',lab(PZ.arm(),'Arm'),'A robot arm'),pc('ant',lab(PZ.antenna(),'Antenna'),'An antenna goes on top of the head'),pc('sock',em('🧦','Sock',30),'A sock'),pc('ban',em('🍌','Banana',30),'A banana')]}),
 bulbs:()=>({ar:2,maxw:640,cls:'b-dark',lines:[[3,0],[3,1],[3,2]],nodes:[{x:8,y:6,w:20,h:40,ans:'r',hint:ih(ICN.bulb('#ef9a9a'),'Red bulb'),cls:'keep ico'},{x:40,y:6,w:20,h:40,ans:'b',hint:ih(ICN.bulb('#90caf9'),'Blue bulb'),cls:'keep ico'},{x:72,y:6,w:20,h:40,ans:'g',hint:ih(ICN.bulb('#a5d6a7'),'Green bulb'),cls:'keep ico'},{x:38,y:66,w:24,h:30,html:'<div class="big">🔋</div><span style="color:#fff">Battery</span>',cls:'node'}],
  pieces:[pc('r',lab(PZ.wire('#e74c3c'),'Red wire')),pc('b',lab(PZ.wire('#1e88e5'),'Blue wire')),pc('g',lab(PZ.wire('#2fbf5b'),'Green wire')),pc('y',lab(PZ.wire('#f1c40f'),'Yellow wire'))].map(p=>(p.tip='Drag the wire to the bulb of the same colour',p))}),
 shadows:()=>{const S0=sh2([['ball','⚽'],['book','📕'],['car','🚗']]);return {ar:2.6,maxw:760,cls:'b-sky',lines:[],nodes:S0.map((s,i)=>({x:6+i*32,y:10,w:24,h:80,ans:s[0],hint:sil(s[1])+'Shadow',tip:'Which object makes this shadow?'})),pieces:[pc('ball',em('⚽','Ball'),'A ball'),pc('book',em('📕','Book'),'A book'),pc('car',em('🚗','Toy car'),'A toy car')]}},
 chest:()=>({ar:2,maxw:620,cls:'b-sky',bg:CHEST_BG,lines:[],nodes:[{x:46,y:52,w:12,h:26,ans:'lock',hint:'?',cls:'ico'},{x:60,y:56,w:10,h:20,ans:'key',hint:'?',cls:'ico'},{x:82,y:56,w:12,h:22,ans:'handle',hint:'?',cls:'ico'}],
  pieces:[pc('lock',em('🔒','Lock'),'A lock keeps the chest shut'),pc('key',em('🔑','Key'),'A key opens the lock'),pc('handle',ih(ICN.handle,'Handle'),'A handle to carry the chest'),pc('spoon',em('🥄','Spoon',30),'A spoon')]}),
 letters:()=>({ar:4,maxw:840,cls:'b-sky',lines:[],nodes:[{x:1,y:14,w:12,h:72,html:'<div class="big">🏫</div>'}].concat('SCHOOL'.split('').map((c,i)=>({x:15+i*14,y:14,w:12,h:72,ans:c,hint:''+(i+1),cls:'lettr'}))),
  pieces:'SCHOOLKA'.split('').map(c=>pc(c,`<b class="lt">${c}</b>`,'Drag this letter into the word'))}),
 jobs:()=>({ar:2.6,maxw:820,cls:'b-sky',lines:[],nodes:[['doc','👩‍⚕️','Doctor'],['pai','🧑‍🎨','Painter'],['chef','🧑‍🍳','Chef'],['car','👷','Carpenter']].map((h,i)=>({x:4+i*24.5,y:8,w:21,h:84,ans:h[0],hint:`<div class="big">${h[1]}</div>${h[2]}`,cls:'keep',tip:'Which tool does the '+h[2]+' use?'})),
  pieces:[pc('doc',em('🩺','Stethoscope')),pc('pai',em('🖌️','Brush')),pc('chef',ih(ICN.spatula,'Spatula')),pc('car',em('🔨','Hammer'))].map(p=>(p.tip='Drag this tool to the person who uses it',p))}),
 classroom:()=>({ar:2,maxw:680,cls:'b-sky',bg:CLASS_BG,lines:[],nodes:[{x:30,y:6,w:34,h:34,ans:'board',hint:'?',cls:'ico',tip:'Something big goes on this wall'},{x:34,y:60,w:22,h:30,ans:'desk',hint:'?',cls:'ico'},{x:58,y:58,w:12,h:34,ans:'chair',hint:'?',cls:'ico'},{x:86,y:62,w:10,h:30,ans:'bin',hint:'?',cls:'ico',tip:'A corner spot'}],
  pieces:[pc('board',ih(ICN.board,'Blackboard')),pc('desk',ih(ICN.desk,'Desk')),pc('chair',ih(ICN.chair,'Chair')),pc('bin',ih(ICN.bin,'Dustbin')),pc('bed',em('🛏️','Bed',30))].map(p=>(p.tip='Drag this into the classroom',p))}),
 shapes:()=>({ar:2.6,maxw:820,cls:'b-sky',lines:[],nodes:[['circle','Circle'],['rect','Rectangle'],['tri','Triangle'],['sq','Square']].map((h,i)=>({x:4+i*24.5,y:8,w:21,h:84,ans:h[0],hint:ih(ICN.shape(h[0]),h[1]),cls:'keep ico',tip:'Which object has the shape of a '+h[1]+'?'})),
  pieces:[pc('circle',em('🕐','Clock')),pc('rect',em('🚪','Door')),pc('tri',em('🍕','Pizza slice')),pc('sq',ih(ICN.window,'Window'))].map(p=>(p.tip='Drag this object to its shape',p))}),
 fly:()=>jigB({svg:butterflySVG(0),cols:3,rows:2,missing:[0],ar:1.5,maxw:480,decoys:[{svg:butterflySVG(1),i:0},{svg:butterflySVG(0),i:2}]}),
 cat:()=>({ar:2,maxw:620,cls:'b-sky',lines:[],nodes:[{x:10,y:3,w:80,h:20,html:'<div style="font-size:clamp(14px,3cqw,26px)">🔑 A=1 · B=2 · C=3 · … · T=20</div>',cls:'node'},{x:20,y:28,w:16,h:26,html:'<b class="num">3</b>'},{x:42,y:28,w:16,h:26,html:'<b class="num">1</b>'},{x:64,y:28,w:16,h:26,html:'<b class="num">20</b>'},{x:20,y:60,w:16,h:34,ans:'C',hint:'?',cls:'lettr'},{x:42,y:60,w:16,h:34,ans:'A',hint:'?',cls:'lettr'},{x:64,y:60,w:16,h:34,ans:'T',hint:'?',cls:'lettr'}],
  pieces:'CATBDO'.split('').map(c=>pc(c,`<b class="lt">${c}</b>`,'Drag this letter under its number'))}),
 feet:()=>({ar:2.6,maxw:820,cls:'b-map',lines:[],nodes:sh2([['ele','Big round prints'],['tig','Soft paw with 4 toes'],['bird','Three thin toes'],['deer','Two pointed hooves']]).map((h,i)=>({x:4+i*24.5,y:8,w:21,h:84,ans:h[0],hint:ih(ICN.foot(h[0]),h[1]),cls:'keep ico',tip:'Whose footprint is this?'})),
  pieces:[pc('ele',em('🐘','Elephant')),pc('tig',em('🐅','Tiger')),pc('bird',em('🐦','Bird')),pc('deer',em('🦌','Deer'))].map(p=>(p.tip='Drag the animal to its footprint',p))}),
 food:()=>chainB([{ans:'grass',hint:'1st 🌞'},{ans:'hop',hint:'2nd'},{ans:'frog',hint:'3rd'},{ans:'snake',hint:'4th'}],{w:17,pieces:[pc('grass',em('🌿','Grass')),pc('hop',em('🦗','Grasshopper')),pc('frog',em('🐸','Frog')),pc('snake',em('🐍','Snake'))].map(p=>(p.tip='Who eats whom? Start with the plant.',p))}),
 jeep:()=>({ar:2,maxw:700,cls:'b-map',bg:JEEP_BG,lines:[],nodes:[{x:26,y:68,w:13,h:28,ans:'wheel',hint:'?',cls:'ico round'},{x:56,y:68,w:13,h:28,ans:'wheel',hint:'?',cls:'ico round'},{x:89,y:50,w:9,h:14,ans:'light',hint:'?',cls:'ico',tip:'The front of the jeep'},{x:47,y:50,w:14,h:28,ans:'door',hint:'?',cls:'ico'},{x:52,y:28,w:12,h:20,ans:'steer',hint:'?',cls:'ico round',tip:'Inside, near the window'}],
  pieces:[pc('wheel',lab(PZ.wheel(),'Wheel')),pc('wheel',lab(PZ.wheel(),'Wheel')),pc('light',lab(PZ.light(),'Headlight')),pc('door',ih(ICN.door,'Door')),pc('steer',ih(ICN.steer,'Steering wheel')),pc('ban',em('🍌','Banana',30))].map(p=>(p.tip=p.tip||'Drag this part onto the jeep',p))}),
 cycle:()=>({ar:1.5,maxw:520,cls:'b-map',lines:[[0,1],[1,2],[2,3],[3,0]],nodes:[{x:39,y:3,w:22,h:30,ans:'egg',hint:'1 Start'},{x:73,y:35,w:22,h:30,ans:'cat',hint:'2'},{x:39,y:67,w:22,h:30,ans:'pupa',hint:'3'},{x:5,y:35,w:22,h:30,ans:'fly',hint:'4'},{x:38,y:40,w:24,h:20,html:'🔄 Life cycle'}],
  pieces:[pc('egg',em('🥚','Egg')),pc('cat',em('🐛','Caterpillar')),pc('pupa',ih(ICN.chrys,'Pupa')),pc('fly',em('🦋','Butterfly'))].map(p=>(p.tip='Drag this stage into the circle',p))}),
 waste:()=>({ar:2.6,maxw:820,cls:'b-sky',lines:[],nodes:[['wet','#43a047','WET'],['pla','#fbc02d','PLASTIC'],['pap','#1e88e5','PAPER'],['gla','#8e24aa','GLASS']].map((h,i)=>({x:4+i*24.5,y:8,w:21,h:84,ans:h[0],hint:ih(ICN.wbin(h[1],h[2]),h[2].charAt(0)+h[2].slice(1).toLowerCase()+' bin'),cls:'keep ico'})),
  pieces:[pc('wet',em('🍌','Banana peel')),pc('pla',em('🧴','Plastic bottle')),pc('pap',em('📄','Paper')),pc('gla',em('🍾','Glass bottle'))].map(p=>(p.tip='Drag this to the right bin',p))}),
 jmap:()=>({ar:200/120,maxw:600,cls:'',bg:MAP_BG,lines:[],nodes:[{x:22,y:16,w:19,h:14,ans:'river',hint:'?'},{x:72,y:36,w:19,h:14,ans:'mount',hint:'?'},{x:6,y:58,w:19,h:14,ans:'forest',hint:'?'},{x:72,y:56,w:19,h:14,ans:'village',hint:'?'}],
  pieces:[['river','🏷️ River'],['mount','🏷️ Mountain'],['forest','🏷️ Forest'],['village','🏷️ Village']].map(([k,t])=>pc(k,`<b style="font-size:17px">${t}</b>`,'Drag this label next to the right place on the map'))}),
 circuit3:()=>({ar:1.6,maxw:540,cls:'b-wire',lines:[[0,1],[1,2],[2,3],[3,4],[4,0]],nodes:[{x:4,y:36,w:18,h:28,ans:'bat',hint:'Power',cls:'ico'},{x:41,y:3,w:18,h:26,ans:'wire',hint:'〰️',cls:'ico'},{x:78,y:36,w:18,h:28,ans:'bulb',hint:'Light',cls:'ico ringme'},{x:52,y:71,w:18,h:26,ans:'wire',hint:'〰️',cls:'ico'},{x:26,y:71,w:18,h:26,ans:'wire',hint:'〰️',cls:'ico'}],
  pieces:[pc('bat',em('🔋','Battery'),'Battery: pushes the electricity'),pc('bulb',ih(ICN.bulb('#ffe066'),'Bulb'),'Bulb: lights up when the circle is closed'),pc('wire',lab(PZ.wire(),'Wire')),pc('wire',lab(PZ.wire(),'Wire')),pc('wire',lab(PZ.wire(),'Wire')),pc('sponge',em('🧽','Sponge',30),'A sponge')]}),
 states:()=>{const nodes=[];[['solid','🧱 SOLID','#8d6e63'],['liquid','💧 LIQUID','#1e88e5'],['gas','💨 GAS','#90a4ae']].forEach(([k,t,c],i)=>{nodes.push({x:4+i*32.5,y:3,w:27,h:16,html:`<b style="color:${c};font-size:clamp(13px,2.2cqw,20px)">${t}</b>`,cls:'node'});nodes.push({x:4+i*32.5,y:23,w:27,h:35,ans:k,hint:'',cls:'ico'},{x:4+i*32.5,y:61,w:27,h:35,ans:k,hint:'',cls:'ico'})});
  return {ar:2.2,maxw:720,cls:'b-sky',lines:[],nodes,pieces:[pc('solid',em('🧊','Ice')),pc('solid',ih(ICN.rock,'Stone')),pc('liquid',em('🥛','Milk')),pc('liquid',em('💧','Water')),pc('gas',em('💨','Air')),pc('gas',em('♨️','Steam'))].map(p=>(p.tip='Is it a solid, a liquid or a gas?',p))}},
 rocket:()=>({ar:100/110,maxw:360,cls:'b-dark',bg:ROCKET_BG,lines:[],nodes:[{x:38,y:4,w:24,h:22,ans:'nose',hint:'?',cls:'ico'},{x:42,y:30,w:16,h:14,ans:'win',hint:'?',cls:'ico round'},{x:42,y:47,w:16,h:14,ans:'win',hint:'?',cls:'ico round'},{x:20,y:62,w:18,h:24,ans:'fin',hint:'?',cls:'ico'},{x:62,y:62,w:18,h:24,ans:'finr',hint:'?',cls:'ico'},{x:40,y:80,w:20,h:19,ans:'eng',hint:'?',cls:'ico'}],
  pieces:[pc('nose',ih(ICN.nose,'Nose cone')),pc('win',ih(ICN.rwin,'Window')),pc('win',ih(ICN.rwin,'Window')),pc('fin',ih(ICN.fin,'Left fin')),pc('finr',ih(ICN.fin.replace('<polygon','<polygon transform="translate(30,0) scale(-1,1)"'),'Right fin')),pc('eng',ih(ICN.engine,'Engine'))].map(p=>(p.tip='Drag this rocket part into place',p))}),
 wcycle:()=>({ar:2,maxw:680,cls:'',bg:WATER_BG,lines:[],nodes:[{x:4,y:44,w:24,h:22,ans:'eva',hint:'1'},{x:54,y:38,w:22,h:18,ans:'con',hint:'2',tip:'Up in the sky, at the clouds'},{x:76,y:42,w:22,h:18,ans:'pre',hint:'3'},{x:30,y:78,w:24,h:20,ans:'col',hint:'4'}],
  pieces:[pc('eva',em('♨️','Evaporation',26),'Water heats up and rises as vapour'),pc('con',em('☁️','Condensation',26),'Vapour cools and forms clouds'),pc('pre',em('🌧️','Precipitation',26),'Water falls as rain'),pc('col',em('🌊','Collection',26),'Water gathers in seas and lakes')]}),
 planets:()=>({ar:2.4,maxw:760,cls:'b-dark',lines:[],nodes:[['mars','🔴 The Red Planet'],['jup','🟠 The Largest Planet'],['sat','💍 The Planet with Rings']].map((h,i)=>({x:4+i*32.5,y:8,w:27,h:84,ans:h[0],hint:`<b style="color:#fff">${h[1]}</b>`,cls:'keep ico'})),
  pieces:[pc('mars',ih(ICN.planet('mars'),'Mars')),pc('jup',ih(ICN.planet('jup'),'Jupiter')),pc('sat',ih(ICN.planet('sat'),'Saturn')),pc('earth',em('🌍','Earth'))].map(p=>(p.tip='Drag the planet to its clue',p))}),
 pipes3:()=>pathB({cols:5,rows:3,style:'pipe',fixed:[[0,1,'🛢️','Tank','The water tank'],[1,0,'🏠','House 1','House 1'],[2,2,'🏡','House 2','House 2'],[4,1,'🏘️','House 3','House 3']],slots:[[1,1,'WEN'],[2,1,'WES'],[3,1,'WE']],decoys:['NS','WN']}),
 liquids:()=>({ar:2.6,maxw:780,cls:'b-sky',lines:[],nodes:[['salt','🌊 Salt water','From the sea. Tastes salty!'],['fresh','🚰 Fresh water','Clear water we can drink.'],['oil','🍳 Oil','Yellow, and floats on top of water.']].map((h,i)=>({x:4+i*32.5,y:8,w:27,h:84,ans:h[0],hint:`<b>${h[1]}</b><br><span style="font-weight:700">${h[2]}</span>`,cls:'keep ico'})),
  pieces:[pc('salt',ih(ICN.bottle('salt'),'Bottle 1'),'Blue water with little white grains'),pc('fresh',ih(ICN.bottle('fresh'),'Bottle 2'),'Clear, light water'),pc('oil',ih(ICN.bottle('oil'),'Bottle 3'),'A yellow layer floating on water')]}),
 mirror:()=>({ar:1,maxw:330,cls:'b-sky',lines:[],nodes:[{x:4,y:4,w:46,h:92,html:`<div style="width:100%;height:100%">${SYM_L.replace('<svg','<svg preserveAspectRatio="none" style="width:100%;height:100%"')}</div>`,tip:'The left half of the pattern'},{x:50,y:4,w:46,h:92,ans:'m',hint:'🪞 Mirror half here',cls:'tile'},{x:49,y:0,w:2,h:100,html:'<div style="width:3px;height:100%;background:repeating-linear-gradient(#172B4D 0 6px,transparent 6px 12px)"></div>',tip:'The mirror line'}],
  pieces:[pc('m',symHalf([['#1e88e5','#e53935'],['#e53935','#fbc02d'],['#1e88e5','#1e88e5'],['#fbc02d','#2fbf5b']]),'Is this the mirror image?',{c:'tp sym'}),pc('x1',symHalf([['#e53935','#1e88e5'],['#fbc02d','#e53935'],['#1e88e5','#1e88e5'],['#2fbf5b','#fbc02d']]),'Is this the mirror image?',{c:'tp sym'}),pc('x2',symHalf([['#1e88e5','#e53935'],['#fbc02d','#e53935'],['#2fbf5b','#1e88e5'],['#fbc02d','#2fbf5b']]),'Is this the mirror image?',{c:'tp sym'})]}),
 door:()=>({ar:2.4,maxw:760,cls:'b-dark',lines:[],nodes:[{x:3,y:3,w:94,h:24,html:'<div style="color:#fff;font-size:clamp(12px,2.2cqw,18px)">📜 Sun comes first · Moon comes after Star · Cloud comes last</div>',cls:'node',tip:'The clues'}].concat([1,2,3,4].map(n=>({x:8+(n-1)*22,y:34,w:18,h:60,ans:['sun','star','moon','cloud'][n-1],hint:`<span style="color:#fff">${n}</span>`}))),
  pieces:[pc('sun',em('☀️','Sun')),pc('star',em('⭐','Star')),pc('moon',em('🌙','Moon')),pc('cloud',em('☁️','Cloud'))].map(p=>(p.tip='Drag the symbol to its place on the door',p))}),
 security:()=>({ar:2.2,maxw:740,cls:'b-dark',lines:[[0,4],[4,1],[1,5],[5,2],[1,6],[6,3]],nodes:[{x:2,y:36,w:15,h:28,html:'<div class="big">🔌</div><span style="color:#fff">Power supply</span>',cls:'node'},{x:42,y:36,w:16,h:28,html:'<div class="big">🎛️</div><span style="color:#fff">Control panel</span>',cls:'node'},{x:83,y:4,w:15,h:28,html:'<div class="big">📷</div><span style="color:#fff">Camera</span>',cls:'node'},{x:83,y:68,w:15,h:28,html:'<div class="big">🖥️</div><span style="color:#fff">Monitor</span>',cls:'node'},
   {x:22,y:38,w:15,h:24,ans:'red',hint:'<span style="color:#fff">🔴 port</span>',cls:'ico'},{x:64,y:12,w:15,h:24,ans:'blue',hint:'<span style="color:#fff">🔵 port</span>',cls:'ico'},{x:64,y:64,w:15,h:24,ans:'green',hint:'<span style="color:#fff">🟢 port</span>',cls:'ico'}],
  pieces:[pc('red',ih(ICN.cable('#e53935'),'Red cable')),pc('blue',ih(ICN.cable('#1e88e5'),'Blue cable')),pc('green',ih(ICN.cable('#2fbf5b'),'Green cable')),pc('yel',ih(ICN.cable('#fbc02d'),'Yellow cable'))].map(p=>(p.tip='Match the cable colour to the port colour',p))}),
 tm2:()=>({ar:2,maxw:720,cls:'b-dark',bg:TM_BG,lines:[],nodes:[{x:20.5,y:28,w:14,h:28,ans:'gear',hint:'?',cls:'ico round spin'},{x:65.5,y:28,w:14,h:28,ans:'gear',hint:'?',cls:'ico round spinr'},{x:39,y:40,w:22,h:30,ans:'panel',hint:'?',cls:'ico'},{x:44,y:2,w:12,h:20,ans:'core',hint:'?',cls:'ico',tip:'The power core sits on top'},{x:88,y:30,w:11,h:34,ans:'lever',hint:'?',cls:'ico',tip:'A safe place for a lever, on the side'}],
  pieces:[pc('gear',lab(PZ.gear('#F5C451'),'Gear')),pc('gear',lab(PZ.gear('#48C6B5'),'Gear')),pc('panel',ih(ICN.panel,'Control panel')),pc('core',ih(ICN.core,'Power core')),pc('lever',ih(ICN.lever,'Safety lever')),pc('carrot',em('🥕','Carrot',30))].map(p=>(p.tip='Drag this part onto the Time Machine',p))}),
 pets:()=>({ar:2.4,maxw:760,cls:'b-sky',lines:[],nodes:[{x:3,y:3,w:94,h:22,html:'<div style="font-size:clamp(12px,2.2cqw,18px)">🔎 Riya does NOT have the dog · Aman has the rabbit</div>',cls:'node'},{x:8,y:30,w:22,h:28,html:'<div class="big">👧</div>Riya'},{x:39,y:30,w:22,h:28,html:'<div class="big">👦</div>Aman'},{x:70,y:30,w:22,h:28,html:'<div class="big">🧒</div>Kabir'},{x:8,y:62,w:22,h:35,ans:'cat',hint:'?'},{x:39,y:62,w:22,h:35,ans:'rab',hint:'?'},{x:70,y:62,w:22,h:35,ans:'dog',hint:'?'}],
  pieces:[pc('cat',em('🐱','Cat')),pc('dog',em('🐶','Dog')),pc('rab',em('🐰','Rabbit'))].map(p=>(p.tip='Use the clues to give each friend a pet',p))}),
 cables2:()=>chainB([{html:'<div class="big">⚡</div>Power',cls:'node'},{ans:'red',hint:'🔴',cls:'ico'},{html:'<div class="big">🎛️</div>Switch box',cls:'node'},{ans:'blue',hint:'🔵',cls:'ico'},{html:'<div class="big">🏭</div>Master Machine',cls:'node ringme'}],{w:15,pieces:[pc('red',ih(ICN.cable('#e53935'),'Red cable')),pc('blue',ih(ICN.cable('#1e88e5'),'Blue cable')),pc('grn',ih(ICN.cable('#2fbf5b'),'Green cable'))].map(p=>(p.tip='Match the cable colour to the port',p))}),
 cpanel:()=>({ar:2,maxw:620,cls:'b-dark',bg:`<svg class="bgsvg" viewBox="0 0 200 100" preserveAspectRatio="none"><rect x="20" y="8" width="160" height="84" rx="12" fill="#37474f" stroke="#F5C451" stroke-width="3"/></svg>`,lines:[],nodes:[{x:16,y:16,w:36,h:40,ans:'screen',hint:'<span style="color:#fff">Screen</span>',cls:'ico'},{x:60,y:18,w:14,h:28,ans:'btn',hint:'<span style="color:#fff">?</span>',cls:'ico'},{x:76,y:18,w:14,h:28,ans:'btn',hint:'<span style="color:#fff">?</span>',cls:'ico'},{x:60,y:56,w:30,h:32,ans:'dial',hint:'<span style="color:#fff">Dial</span>',cls:'ico round'}],
  pieces:[pc('screen',ih(ICN.screen,'Screen')),pc('btn',lab(PZ.button(),'Button')),pc('btn',lab(PZ.button(),'Button')),pc('dial',ih(ICN.dial,'Dial')),pc('pizza',em('🍕','Pizza',30))].map(p=>(p.tip='Drag this onto the control panel',p))})
};

/* --- the 50 questions: Level 1 easiest → Level 5 hardest --- */
const pk=(arr,o)=>Object.assign(arr,o);
const NEW2=[
[TL(['d',"A machine needs 3 red buttons, 2 blue buttons and 1 green button. Drag the correct number of buttons into the machine.",P2.buttons,"Count the coloured rings: 3 red, 2 blue and 1 green. Extra buttons stay out!","3 red, 2 blue, 1 green"],'Drag and Drop'),
 pk(TL(["Which object is used to see very tiny things: telescope, microscope or compass?",[["🔭","Telescope"],["🔬","Microscope"],["🧭","Compass"]],1,"A microscope makes tiny things look big. A telescope looks at far-away things, and a compass shows direction."],'MCQ'),{pic:1}),
 TL(['d',"Connect each animal to its home: Bird, Bee, Rabbit and Lion.",P2.homes,"A bird lives in a nest, a bee in a hive, a rabbit in a burrow and a lion in a den.","Bird-Nest, Bee-Hive, Rabbit-Burrow, Lion-Den"],'Matching'),
 TL(['d',"A robot has lost its two arms and one antenna. Place the missing pieces in the correct positions.",P2.robot1,"Arms go on the sides of the body and the antenna goes on top of the head.","arms on the sides, antenna on top"],'Repair Puzzle'),
 pk(TL(["Find the missing pattern: Circle, Square, Circle, Square, __.",[["⚪","Circle"],["⬛","Square"],["🔺","Triangle"]],0,"The pattern repeats circle, square. After a square comes a circle."],'MCQ'),{pic:1,vis:'<div class="pat">⚪ ⬛ ⚪ ⬛ <span class="qm">❓</span></div>'}),
 TL(['o',"Arrange the steps to grow a plant: Water the seed, Plant the seed, Seed sprouts, Plant grows.",["🌰 Plant the seed","💧 Water the seed","🌱 Seed sprouts","🌻 Plant grows"]],'Sequencing'),
 TL(['d',"Connect the correct coloured wires to light up the matching bulbs.",P2.bulbs,"Each wire goes to the bulb of the same colour. The yellow wire is not needed.","red → red, blue → blue, green → green"],'Connect the Pieces'),
 TL(['d',"Three boxes contain a ball, a book and a toy car. Match each object to its shadow.",P2.shadows,"Look at the outline: a round shadow is the ball, a flat rectangle is the book and the car shape is the toy car.","each object on the shadow with the same outline"],'Shadow Matching'),
 pk(TL(["A penguin is standing on ice. Which environment is best suited to it: desert, polar region or rainforest?",[["🏜️","Desert"],["❄️","Polar region"],["🌴","Rainforest"]],1,"Penguins have thick feathers and fat to keep warm, so they live in cold polar regions."],'MCQ'),{pic:1,vis:'<div class="pat">🐧🧊</div>'}),
 TL(['d',"Complete the treasure chest by dragging the missing key, lock and handle into place.",P2.chest,"The lock goes on the front, the key next to the lock and the handle on the side.","lock on the front, key beside it, handle on the side"],'Drag and Drop')],
[TL(['d',"Arrange the letters to make the word SCHOOL.",P2.letters,"S-C-H-O-O-L. Watch out: K and A are extra letters!","S-C-H-O-O-L"],'Letter Puzzle'),
 TL(['d',"Match each profession to its tool: Doctor, Painter, Chef and Carpenter.",P2.jobs,"Doctor-stethoscope, Painter-brush, Chef-spatula, Carpenter-hammer.","Doctor-Stethoscope, Painter-Brush, Chef-Spatula, Carpenter-Hammer"],'Matching'),
 pk(TL(["A student has 12 pencils and shares them equally among 3 friends. How many pencils does each friend get?",["3 pencils","4 pencils","5 pencils","6 pencils"],1,"12 shared equally among 3 is 12 ÷ 3 = 4 pencils each."],'MCQ'),{vis:'<div class="pat" style="font-size:30px">✏️✏️✏️✏️ ✏️✏️✏️✏️ ✏️✏️✏️✏️ → 🧒🧒🧒</div>'}),
 TL(['d',"Complete the classroom by dragging the missing desk, chair, blackboard and dustbin into their correct places.",P2.classroom,"The blackboard goes on the wall, the desk and chair on the floor together, and the dustbin in the corner.","blackboard on the wall, desk and chair together, dustbin in the corner"],'Drag and Drop'),
 pk(TL(["Which one does not belong: Apple, Mango, Carrot, Banana?",[["🍎","Apple"],["🥭","Mango"],["🥕","Carrot"],["🍌","Banana"]],2,"Apple, mango and banana are fruits. A carrot is a vegetable, so it does not belong."],'Odd One Out'),{pic:1,odd:1}),
 TL(['d',"Connect each shape to an everyday object: Circle, Rectangle, Triangle and Square.",P2.shapes,"A clock is a circle, a door is a rectangle, a pizza slice is a triangle and a window is a square.","Circle-Clock, Rectangle-Door, Triangle-Pizza slice, Square-Window"],'Matching'),
 pk(TL(["A school bus has 5 children. Two get down and 4 get in. How many children are on the bus now?",["5 children","6 children","7 children","11 children"],2,"5 − 2 = 3, then 3 + 4 = 7 children."],'MCQ'),{vis:'<div class="pat" style="font-size:30px">🚌 5 🧒 → ⬇️ 2 → ⬆️ 4</div>'}),
 TL(['o',"Arrange the actions for crossing a road safely: Look right, Stop, Look left, Cross when safe.",["🛑 Stop","👉 Look right","👈 Look left","🚶 Cross when safe"]],'Sequencing'),
 TL(['d',"Find the missing piece that completes the picture of a butterfly.",P2.fly,"Butterfly wings match on both sides, so the missing wing must look like the right wing: orange with a dark spot.","the orange wing piece with a dark spot"],'Jigsaw Puzzle'),
 TL(['d',"The classroom has a hidden message. Decode A=1, B=2, C=3. What does 3-1-20 spell?",P2.cat,"3 is C, 1 is A and 20 is T, so the word is CAT.","C-A-T (CAT)"],'Code Puzzle')],
[TL(['d',"Match the animal footprints to the correct animal: Elephant, Tiger, Bird and Deer.",P2.feet,"Elephants leave big round prints, tigers soft paws, birds three thin toes and deer two pointed hooves.","Elephant-round, Tiger-paw, Bird-three toes, Deer-hooves"],'Footprint Matching'),
 TL(['r',"A river is blocked by fallen logs. Drag the logs away to create a clear path for the water.",5,"Every log in the river blocks the water. Move them all onto the bank.","drag every log out of the river"],'Drag and Drop'),
 pk(TL(["Which animal can change its colour to blend with its surroundings?",[["🦎","Chameleon"],["🐘","Elephant"],["🦒","Giraffe"],["🐒","Monkey"]],0,"A chameleon changes its skin colour to hide and to show how it feels."],'MCQ'),{pic:1}),
 TL(['d',"Connect the food chain in the correct order: Grass, Grasshopper, Frog and Snake.",P2.food,"Grass makes food from sunlight, the grasshopper eats grass, the frog eats the grasshopper and the snake eats the frog.","Grass → Grasshopper → Frog → Snake"],'Connect the Pieces'),
 TL(['d',"Repair the jungle jeep by placing its missing wheels, headlights, doors and steering wheel.",P2.jeep,"Wheels go underneath, the headlight at the front, the door on the side and the steering wheel inside.","wheels below, headlight in front, door on the side, steering wheel inside"],'Repair Puzzle'),
 pk(TL(["Find the odd one out: River, Lake, Ocean, Mountain.",[["🏞️","River"],["💧","Lake"],["🌊","Ocean"],["⛰️","Mountain"]],3,"River, lake and ocean are all water. A mountain is land, so it is the odd one out."],'Odd One Out'),{pic:1,odd:1}),
 TL(['d',"Arrange the stages of a butterfly's life cycle.",P2.cycle,"A butterfly starts as an egg, hatches into a caterpillar, becomes a pupa and then comes out as a butterfly.","Egg → Caterpillar → Pupa → Butterfly"],'Sequencing'),
 TL(['d',"Match each waste item to the correct bin: Banana peel, Plastic bottle, Paper and Glass bottle.",P2.waste,"Banana peel is wet waste. The bottles and paper go into their own bins so they can be recycled.","Banana peel-Wet, Plastic bottle-Plastic, Paper-Paper, Glass bottle-Glass"],'Sorting'),
 TL(['d',"A map shows a river, mountain, forest and village. Place the correct labels on the map.",P2.jmap,"The blue line is the river, the grey peaks are the mountain, the green trees are the forest and the houses are the village.","each label beside its picture"],'Map Puzzle'),
 pk(TL(["Three leaves are red, green and yellow. The tiger is behind the green leaf. The elephant is not behind the red leaf. Find the elephant's hiding place.",[[ICN.leaf('#e53935'),"Red leaf"],[ICN.leaf('#43a047'),"Green leaf"],[ICN.leaf('#fbc02d'),"Yellow leaf"]],2,"The tiger takes the green leaf and the elephant is not behind the red one, so the elephant must be behind the yellow leaf."],'Logic Puzzle'),{pic:1,vis:'<div class="clues">🐅 Tiger → behind the <b style="color:#43a047">green</b> leaf<br>🐘 Elephant → <u>not</u> behind the <b style="color:#e53935">red</b> leaf</div>'})],
[TL(['d',"Connect the bulb, battery and wires to complete a working electric circuit.",P2.circuit3,"Electricity needs a closed loop: battery → wire → bulb → wire → wire → back to the battery.","a closed loop with the battery, bulb and three wires"],'Connect the Pieces'),
 pk(TL(["Which material is attracted to a magnet: Wood, Iron or Plastic?",[["🌲","Wood"],["🔩","Iron"],["🥤","Plastic"]],1,"Magnets attract iron. Wood and plastic are not magnetic."],'MCQ'),{pic:1,vis:'<div class="pat">🧲 ➜ ❓</div>'}),
 TL(['d',"Sort the objects into solid, liquid and gas: Ice, Milk, Air, Stone, Water and Steam.",P2.states,"Ice and stone keep their shape (solids), milk and water flow (liquids), air and steam spread out (gases).","Solid-Ice, Stone; Liquid-Milk, Water; Gas-Air, Steam"],'Sorting'),
 TL(['d',"Repair the space rocket by placing its fins, nose cone, windows and engines.",P2.rocket,"The nose cone is on top, the windows on the body, a fin on each side and the engine at the bottom.","nose on top, windows on the body, fins on the sides, engine at the bottom"],'Drag and Drop'),
 pk(TL(["A plant is kept in a dark cupboard without sunlight. What will it struggle to do?",["Make food (photosynthesis)","Drink water","Hold its leaves","Grow roots in soil"],0,"Plants need sunlight to make food by photosynthesis. In the dark, they cannot make food."],'MCQ'),{vis:'<div class="pat">🌱 + 🚪🌑 = ❓</div>'}),
 TL(['d',"Arrange the water cycle: Collection, Evaporation, Condensation and Precipitation.",P2.wcycle,"The sun heats water (evaporation), vapour forms clouds (condensation), rain falls (precipitation) and water gathers again (collection).","Evaporation → Condensation → Precipitation → Collection"],'Sequencing'),
 TL(['d',"Match each planet to its clue: Red Planet, Largest Planet and Planet with Rings.",P2.planets,"Mars is the Red Planet, Jupiter is the largest and Saturn has big rings. Earth is not needed.","Red-Mars, Largest-Jupiter, Rings-Saturn"],'Matching'),
 TL(['d',"A pipe system carries water to three houses. Place the missing pipe sections to connect all houses.",P2.pipes3,"T-shaped pipes split the water so it reaches House 1, House 2 and House 3.","T-pipe, T-pipe and a straight pipe"],'Pipe Puzzle'),
 TL(['d',"A scientist has three labelled containers: salt water, fresh water and oil. Match each liquid to its correct container using the pictures and clues.",P2.liquids,"Salt water has salt grains, fresh water is clear, and oil is the yellow layer that floats on top.","Bottle 1-Salt water, Bottle 2-Fresh water, Bottle 3-Oil"],'Sorting and Matching'),
 TL(['d',"Complete the mirror image by placing the missing half of the geometric pattern.",P2.mirror,"In a mirror, the colour next to the line stays next to the line. Each row is flipped.","the half where every row is flipped"],'Symmetry Puzzle')],
[TL(['d',"A secret door has four symbols: Star, Moon, Sun and Cloud. Sun comes first, Moon comes after Star and Cloud comes last. Arrange the symbols.",P2.door,"Sun is 1st and Cloud is 4th. Moon comes after Star, so Star is 2nd and Moon is 3rd.","Sun, Star, Moon, Cloud"],'Logic Puzzle'),
 TL(['d',"Connect the correct cables to activate the security system: Camera, Monitor, Power Supply and Control Panel.",P2.security,"Each cable must match the colour of its port: red for power, blue for the camera and green for the monitor.","red-Power, blue-Camera, green-Monitor"],'Connect the Pieces'),
 pk(TL(["A treasure map has four paths. Follow the clues: avoid the swamp, cross the bridge and turn towards the mountain. Choose the correct route.",[["🟥","Path A"],["🟦","Path B"],["🟩","Path C"],["🟪","Path D"]],3,"Path A goes through the swamp, Path B misses the bridge and Path C turns to the forest. Only Path D follows all three clues."],'Map Puzzle'),{pic:1,vis:`<div class="routemap">${TROUTE}</div>`,small:1}),
 TL(['d',"Repair the time machine by placing its missing gears, control panel, power core and safety lever.",P2.tm2,"Gears go in the round holes, the control panel in the middle, the power core on top and the safety lever on the side.","gears, panel in the middle, core on top, lever on the side"],'Repair Puzzle'),
 TL(['M',"Memorise these four objects for 5 seconds: Key, Star, Apple, Moon. Which object was second?",[["🔑","Key"],["⭐","Star"],["🍎","Apple"],["🌙","Moon"]],1,"The order was Key, Star, Apple, Moon, so the second object was the Star.","Star"],'Memory Challenge'),
 TL(['k',"A secret code uses symbols: Star=5, Circle=2, Triangle=7. What is Star-Triangle-Circle?",{key:'⭐ = 5 · ● = 2 · ▲ = 7',show:'⭐ ▲ ●',code:'572'},"Star is 5, Triangle is 7 and Circle is 2, so the code is 572.","572"],'Code Puzzle'),
 TL(['d',"Three friends have different pets: a cat, dog and rabbit. Riya does not have the dog. Aman has the rabbit. What pet does Riya have? Give each friend a pet.",P2.pets,"Aman has the rabbit. Riya does not have the dog, so Riya has the cat, and Kabir has the dog.","Riya-Cat, Aman-Rabbit, Kabir-Dog"],'Logic Puzzle'),
 TL(['o',"Arrange the emergency actions in the correct order: Call for help, Move away from danger, Stay calm, Follow instructions.",["😌 Stay calm","🏃 Move away from danger","📞 Call for help","👂 Follow instructions"]],'Sequencing'),
 TL(['p',"A robot can move only in the direction shown by the arrows. Select the correct sequence to reach the treasure without hitting obstacles.",{opts:[['→','→','→','→','↓','↓','↓'],['↓','↓','↓','→','→','→','→'],['→','↓','↓','→','→','→','↓'],['→','→','↓','↓','→','→','↓']],a:0,rocks:[[1,1],[2,1],[1,3],[3,2]]},"Going right along the top row avoids every rock, then three steps down reach the treasure.","→ → → → ↓ ↓ ↓"],'Path Puzzle'),
 TL(['x',"Restore the Master Machine: complete the missing pattern, connect the power cables, repair the control panel and enter the secret code to unlock the final door.",[pk(["Stage 1: Complete the missing pattern: 🔺 🔵 🔺 🔵 🔺 __",[["🔵","Blue circle"],["🔺","Red triangle"],["⬛","Black square"]],0],{pic:1}),['d',"Stage 2: Connect the power cables to the Master Machine.",P2.cables2],['d',"Stage 3: Repair the control panel.",P2.cpanel],['k',"Stage 4: Enter the secret code to unlock the final door!",{key:'☀️ = 4 · 🌙 = 1 · ⭐ = 9',show:'☀️ 🌙 ⭐',code:'419'}]],"Pattern, power, panel and code: all four stages restore the Master Machine!","finish all four stages"],'Multi-stage Puzzle')]
];
const WORLDS=[{t:'The Magical Workshop',e:'🛠️'},{t:'The Great School Escape',e:'🏫'},{t:'The Jungle Adventure',e:'🌴'},{t:'The Secret Science City',e:'🔬'},{t:'The Ultimate Time Thief Mission',e:'🏰'}];
L.forEach((l,i)=>{l.t=WORLDS[i].t;l.e=WORLDS[i].e;l.q=NEW2[i];l.base=NEW2[i];l.time=[240,270,300,330,360][i]});
TT.splice(0,5,'The magic machines are humming again!','School is saved! The bell rings on time!','The jungle is alive and the river flows again!','Science City lights up! Brilliant thinking!','The Master Machine is restored! The Time Thief is beaten!');
BADGES.splice(0,5,{e:'🛠️',n:'Workshop Wizard'},{e:'🏫',n:'School Hero'},{e:'🌴',n:'Jungle Explorer'},{e:'🔬',n:'Super Scientist'},{e:'🏰',n:'Thief Catcher'});
Object.assign(TYPEICON,{'Repair Puzzle':'🔧 Repair Puzzle','Shadow Matching':'🌑 Shadow Matching','Letter Puzzle':'🔤 Letter Puzzle','Odd One Out':'🕵️ Odd One Out','Footprint Matching':'🐾 Footprint Matching','Sorting':'🗂️ Sorting','Logic Puzzle':'🧠 Logic Puzzle','Sorting and Matching':'🧪 Sorting and Matching','Symmetry Puzzle':'🪞 Symmetry Puzzle','Memory Challenge':'🧠 Memory Challenge','Path Puzzle':'🤖 Path Puzzle','Multi-stage Puzzle':'🏆 Final Mission'});

/* --- renderers for the new activity kinds --- */
const optLabel=o=>Array.isArray(o)?o[1]:o;
mcqR=function(Q,el,done){const fancy=Q.pic||Q.vis;let ok=false;
 const opts=Q[1].map((o,i)=>Array.isArray(o)?`<button class="opt pcard ${Q.odd?'odd':''}" data-i="${i}" data-tip="Choose: ${o[1]}"><span class="pe">${o[0]}</span><span>${o[1]}</span></button>`:`<button class="opt" data-i="${i}">${o}</button>`).join('');
 if(fancy){el.className='wide';el.innerHTML=`${Q.vis?`<div class="mvis ${Q.small?'sm':''}">${Q.vis}</div>`:''}<div class="pgrid ${Q.pic?'':'txt'}">${opts}</div>`}else el.innerHTML=opts;
 const bs=[...el.querySelectorAll('.opt')];
 bs.forEach(b=>b.onclick=()=>{if(ok||b.disabled)return;if(+b.dataset.i==Q[2]){ok=true;b.classList.add('ok');done()}else{b.classList.add('no');bad()}});
 window.curCross=()=>{const w=bs.filter(b=>+b.dataset.i!=Q[2]&&!b.disabled);if(w.length){w[0].disabled=true;w[0].classList.add('dis')}};window.curHint=window.curCross};
function riverR(Q,el,done){const n=Q[2];let left=n;
 const logs=Array.from({length:n},(_,i)=>{const x=14+i*15+(i%2?4:0),y=36+((i*37)%30);return `<div class="log" style="left:${x}%;top:${y}%;transform:rotate(${(i%2?-1:1)*(10+i*7)}deg)" data-tip="A fallen log! Drag it onto the bank (or click it)">${sv('0 0 80 24','<rect x="2" y="4" width="76" height="16" rx="8" fill="#8b5a2b" stroke="#5a3a17" stroke-width="2"/><ellipse cx="74" cy="12" rx="5" ry="7" fill="#c08a52" stroke="#5a3a17"/><path d="M14 8 H40 M24 16 H58" stroke="#5a3a17"/>')}</div>`}).join('');
 el.innerHTML=`<div class="bwrap"><div class="board river" style="aspect-ratio:2.4;width:min(100%,760px,calc(40vh * 2.4))"><div class="bank top" data-tip="The river bank: drop logs here">🌿🌳 Bank 🌳🌿</div><div class="water" id="water"></div><div class="bank bot" data-tip="The river bank: drop logs here">🌳🌿 Bank 🌿🌳</div><div class="fish">🐟</div>${logs}</div><div class="cnote">✋ Drag each log onto a green bank (or click a log to roll it away). <b id="lgc">${n}</b> logs left.</div></div>`;
 const bd=el.querySelector('.board');
 const clear=g=>{g.classList.add('gone');left--;snd(500+(n-left)*70);const c=$('lgc');if(c)c.textContent=left;if(!left){bd.classList.add('done','flow');arp([523,659,784]);setTimeout(done,1200)}};
 el.querySelectorAll('.log').forEach(g=>{g.onpointerdown=e=>{if(g.classList.contains('gone'))return;e.preventDefault();const r=bd.getBoundingClientRect();let moved=false,sx=e.clientX,sy=e.clientY;g.classList.add('drag');
  const mv=ev=>{if(Math.hypot(ev.clientX-sx,ev.clientY-sy)>5)moved=true;g.style.left=((ev.clientX-r.left)/r.width*100-6)+'%';g.style.top=((ev.clientY-r.top)/r.height*100-5)+'%'};
  const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);g.classList.remove('drag');const yy=(ev.clientY-r.top)/r.height;if(!moved||yy<0.24||yy>0.8)clear(g)};
  addEventListener('pointermove',mv);addEventListener('pointerup',up)}});
 window.curHint=window.curCross=()=>{const g=el.querySelector('.log:not(.gone)');if(g)g.classList.add('glow')}}
function memR(Q,el,done){const it=Q[2];let sec=5;
 const show=()=>{el.innerHTML=`<div class="maze"><div class="stxt">👀 Remember the order! <b id="mct">${sec}</b></div><div class="memrow">${it.map(o=>`<div class="memc"><span>${o[0]}</span><small>${o[1]}</small></div>`).join('')}</div></div>`;
  const iv=setInterval(()=>{sec--;const c=$('mct');if(!c){clearInterval(iv);return}c.textContent=sec;if(sec<=0){clearInterval(iv);ask()}},1000)};
 const ask=()=>{el.innerHTML=`<div class="maze"><div class="memrow">${it.map(()=>`<div class="memc back"><span>❓</span></div>`).join('')}</div><div class="stxt">🧠 Which object was <b>second</b>?</div><div class="pgrid" id="mopts">${sh2(it.map((o,i)=>[o,i])).map(([o,i])=>`<button class="opt pcard" data-i="${i}"><span class="pe">${o[0]}</span><span>${o[1]}</span></button>`).join('')}</div></div>`;
  let ok=false;const ans=Q.ans??1,bs=[...el.querySelectorAll('#mopts .opt')];bs.forEach(b=>b.onclick=()=>{if(ok||b.disabled)return;if(+b.dataset.i==ans){ok=true;b.classList.add('ok');done();return}b.classList.add('no');bad()});
  window.curCross=()=>{const w=bs.filter(b=>+b.dataset.i!=ans&&!b.disabled);if(w.length){w[0].disabled=true;w[0].classList.add('dis')}};
  window.curHint=()=>{sec=3;show()}};
 show();window.curHint=window.curCross=()=>{}}
function keyR(Q,el,done){const k=Q[2];let v='';
 el.innerHTML=`<div class="maze"><div class="stxt">🔑 ${k.key}</div><div class="keyw"><div><div class="codeq">${k.show} = <span id="kv" class="kv">_ _ _</span></div></div><div class="kpad">${[1,2,3,4,5,6,7,8,9,'⌫',0,'✔'].map(d=>`<button class="btn kb" data-d="${d}" data-tip="${d=='⌫'?'Rub out the last number':d=='✔'?'Try to open the lock':'Press '+d}">${d}</button>`).join('')}</div></div></div>`;
 const draw=()=>{$('kv').textContent=(v+'___').slice(0,3).split('').join(' ')};let ok=false;
 el.querySelectorAll('.kb').forEach(b=>b.onclick=()=>{if(ok)return;const d=b.dataset.d;if(d=='⌫')v=v.slice(0,-1);else if(d=='✔'){if(v==k.code){ok=true;$('kv').classList.add('open');arp([523,659,784]);setTimeout(done,500)}else{bad();v=''}}else if(v.length<3){v+=d;snd(400+ +d*30)}draw()});
 window.curHint=()=>{v=k.code.slice(0,Math.min(3,v.length+1));draw()};window.curCross=()=>{const d=k.code[v.length];const b=el.querySelector(`.kb[data-d="${d}"]`);if(b)b.classList.add('glow')}}
function robR(Q,el,done){const R=Q[2],C=5,Rw=4;let busy=false,ok=false;const rk=new Set(R.rocks.map(p=>p.join(',')));
 let cells='';for(let y=0;y<Rw;y++)for(let x=0;x<C;x++){const k=x+','+y;cells+=`<div class="rc" style="left:${x*20}%;top:${y*25}%">${rk.has(k)?'⛰️':x==4&&y==3?'💎':''}</div>`}
 el.innerHTML=`<div class="robw"><div class="board rgrid b-map b-grid" style="aspect-ratio:1.25;width:min(100%,360px,calc(38vh * 1.25))">${cells}<div class="rbt" id="rbt" style="left:0;top:0">🤖</div></div><div class="pgrid txt" style="grid-template-columns:1fr 1fr">${R.opts.map((o,i)=>`<button class="opt seq" data-i="${i}" data-tip="Watch the robot try this path">${String.fromCharCode(65+i)}: ${o.join(' ')}</button>`).join('')}</div></div>`;
 const bot=$('rbt'),put=(x,y)=>{bot.style.left=x*20+'%';bot.style.top=y*25+'%'};
 el.querySelectorAll('.seq').forEach(b=>b.onclick=()=>{if(busy||ok||b.disabled)return;busy=true;const seq=R.opts[+b.dataset.i];let x=0,y=0,i=0;put(0,0);bot.textContent='🤖';
  const st=setInterval(()=>{const m=seq[i++];if(m=='→')x++;else if(m=='↓')y++;put(x,y);snd(420+i*30);
   if(rk.has(x+','+y)||x>4||y>3){clearInterval(st);bot.textContent='💥';b.classList.add('no');setTimeout(()=>{busy=false;put(0,0);bot.textContent='🤖';bad()},600)}
   else if(i>=seq.length){clearInterval(st);if(x==4&&y==3){ok=true;b.classList.add('ok');bot.textContent='🥳';done()}else{busy=false;b.classList.add('no');bad()}}},380)});
 window.curCross=()=>{const w=[...el.querySelectorAll('.seq')].find(b=>+b.dataset.i!=R.a&&!b.disabled);if(w){w.disabled=true;w.classList.add('dis')}};window.curHint=window.curCross}
const _render10=render;render=function(Q,el,done){window.curHint=window.curCross=null;if(Q[0]=='r')return riverR(Q,el,done);if(Q[0]=='M')return memR(Q,el,done);if(Q[0]=='k')return keyR(Q,el,done);if(Q[0]=='p')return robR(Q,el,done);return _render10(Q,el,done)};
multiR=function(Q,el,done){const st=Q[2];let i=0;
 const run=()=>{const s=st[i],tx=typeof s[0]=='string'&&s[0].length>1?s[0]:s[1];el.innerHTML=`<div class="stages" data-tip="The four stages of the final mission">${st.map((_,k)=>`<span class="stp ${k<i?'d':k==i?'c':''}">${k<i?'✔ ':''}Stage ${k+1}</span>`).join('')}</div><div class="stxt">${tx}</div><div id="sbd"></div>`;
  render(s,$('sbd'),()=>{i++;msg(i<st.length?`✅ Stage ${i} complete!`:'🏆 Mission complete!');if(i<st.length)setTimeout(run,700);else done()})};run()};
const _rv11=revealText;revealText=function(Q){if(Q&&Q[0]&&Q[0].length>1&&Array.isArray(Q[1])&&typeof Q[2]=='number')return '“'+optLabel(Q[1][Q[2]])+'”';return _rv11(Q)};
readQ=function(){const Q=currentQ();if(!Q)return;const hasText=typeof Q[0]=='string'&&Q[0].length>1;let s=hasText?Q[0]:Q[1];if(hasText&&Array.isArray(Q[1]))s+='. The answers are: '+Q[1].map((o,i)=>(i+1)+', '+optLabel(o)).join('. ');speak(s)};

/* --- side panels and themed scenery --- */
const THEME=[
 {g:'linear-gradient(#ffe7c2,#fff4d9 55%,#ffd9a8)',h:['#e0a526','#c9822b'],it:['⚙️','🔧','🔩','💡','🛠️','🧲','⚙️','🔨','✨','🎈']},
 {g:'linear-gradient(#cdeeff,#fff4d9 60%,#ffe0b2)',h:['#81c784','#4caf50'],it:['✏️','📚','📐','🎒','🖍️','🔔','🍎','📏','⭐','✂️']},
 {g:'linear-gradient(#c8f7c5,#f1ffe0 55%,#a5d6a7)',h:['#2e7d32','#1b5e20'],it:['🌴','🦜','🐒','🌿','🦋','🍃','🌺','🐸','🍌','🌳']},
 {g:'linear-gradient(#d1c4e9,#e3f2fd 55%,#b3e5fc)',h:['#5c6bc0','#3949ab'],it:['🔬','🧪','🚀','⚛️','🧲','💡','🌍','🌙','⭐','🛰️']},
 {g:'linear-gradient(#b39ddb,#ede7f6 55%,#ffe0b2)',h:['#5e35b1','#311b63'],it:['🏰','🔐','⭐','🌙','🗝️','💎','⌛','✨','🦉','⚙️']},
 {g:'linear-gradient(#7fd0ff,#cdeeff 55%,#b9e6a1)',h:['#9fd98a','#6cbf5c'],it:['⏰','⚙️','⭐','☁️','🕰️','⌛','🎈','✨','🦉','🌈']}];
let SCN=-1;
function sceneHTML(k){const T=THEME[k<0?5:k];let it='';
 for(let i=0;i<14;i++){const left=i<7,x=left?(1+((i*13)%11)):(88+((i*7)%10)),y=6+((i*53)%78),s=30+((i*17)%30),d=(4+(i%5)).toFixed(1),dl=(-(i*0.7)).toFixed(1);
  it+=`<span class="sitem ${T.it[i%10]=='⚙️'?'spinit':''}" style="left:${x}%;top:${y}%;font-size:${s}px;animation-duration:${d}s;animation-delay:${dl}s">${T.it[i%10]}</span>`}
 for(let i=0;i<3;i++)it+=`<span class="cloud" style="top:${4+i*9}%;animation-duration:${40+i*15}s;animation-delay:${-i*14}s">☁️</span>`;
 return `<div class="scenebg"><svg class="hills" viewBox="0 0 1600 220" preserveAspectRatio="none"><path d="M0 130 Q200 60 400 120 T800 110 T1200 95 T1600 120 V220 H0Z" fill="${T.h[0]}" opacity=".55"/><path d="M0 170 Q300 120 600 165 T1200 150 T1600 165 V220H0Z" fill="${T.h[1]}" opacity=".6"/></svg>${it}</div>`}
const _go11=go;go=function(x,bg){const k=SCN;_go11(x,k>=0?THEME[k].g:bg);if(!A.querySelector('.stg'))A.insertAdjacentHTML('afterbegin',sceneHTML(k))};
const _map11=map;map=function(){SCN=-1;_map11()};
const FACTS=[["A microscope can make things look 1,000 times bigger!","Robots in factories can build a car in a few hours.","Bees visit thousands of flowers to make honey.","Penguins cannot fly, but they swim very fast!","The first machines used water and wind for power."],
 ["The word ‘school’ comes from a Greek word meaning ‘free time’!","A carrot is a root that we eat.","Most pencils can draw a line about 50 km long!","In India, we look right first when crossing the road.","Butterflies taste with their feet!"],
 ["A chameleon’s tongue can be longer than its body!","Elephants can hear sounds through their feet.","Recycling one glass bottle saves enough energy to light a bulb for 4 hours.","Frogs drink water through their skin.","A tiger’s stripes are like fingerprints: no two are the same."],
 ["Light from the Sun takes about 8 minutes to reach Earth.","Saturn would float in a giant bathtub!","Steam is water that has turned into a gas.","Plants make the oxygen we breathe.","Jupiter is so big that all the other planets could fit inside it."],
 ["Secret codes have been used for thousands of years.","Your brain can remember about 7 things at once.","Robots on Mars follow step-by-step instructions, just like you!","Staying calm helps you think clearly in an emergency.","The Master Machine needs all your skills: logic, memory and teamwork!"]];
const HOWTO={'MCQ':'Read carefully, then click the best answer.','Drag and Drop':'Drag each piece onto its place. You can also tap a piece, then tap the place.','Matching':'Drag each item onto its partner.','Repair Puzzle':'Look at where parts are missing and drag the right part there.','Sequencing':'Tap the steps from first to last.','Connect the Pieces':'Fill every gap so the line is complete.','Shadow Matching':'Match each object to the shadow with the same outline.','Letter Puzzle':'Drag the letters into the boxes to spell the word.','Odd One Out':'Find the one that is different from the others.','Jigsaw Puzzle':'Find the piece that fits the picture.','Code Puzzle':'Use the key to work out the secret code.','Footprint Matching':'Look at each footprint’s shape and size.','Sorting':'Put every item into the right group.','Map Puzzle':'Look closely at the map before you choose.','Logic Puzzle':'Use one clue at a time to rule things out.','Pipe Puzzle':'Every house needs water. T-pipes split the flow.','Sorting and Matching':'Point at each bottle to read its clue.','Symmetry Puzzle':'A mirror flips each row from left to right.','Memory Challenge':'Watch carefully! The pictures will hide in 5 seconds.','Path Puzzle':'Follow each arrow path in your head. Avoid the rocks!','Multi-stage Puzzle':'Four stages! Finish one to unlock the next.'};
const tIcon=Q=>(TYPEICON[Q.tl]||'🔤 Puzzle').split(' ')[0];
function sideL(){const daily=MODE=='daily',list=daily?DQ:L[lv].q,W=daily?{e:'📅',t:'Daily Challenge'}:L[lv];
 return `<aside class="side sl"><div class="sideh">${W.e} ${W.t}</div><div class="trailv">${list.map((Q,i)=>`<div class="stone ${i<qi?'d':i==qi?'c':''}" data-tip="Puzzle ${i+1}: ${(TYPEICON[Q.tl]||'Question')}${i<qi?' (done)':i==qi?' (now)':''}"><span class="sn">${i<qi?'✔':i+1}</span><span class="st">${tIcon(Q)} ${(TYPEICON[Q.tl]||'🔤 Question').replace(/^\S+\s/,'')}</span>${i==qi?`<span class="me">${hero(26)}</span>`:''}</div>`).join('')}</div><div class="goal" data-tip="Your prize for finishing this world">🏁 ${daily?'+15 coins':lv==4?'2 clock pieces + Master Machine':'1 clock piece + a new friend'}</div></aside>`}
function sideR(Q,n){const lvx=MODE=='daily'?0:lv,f=FACTS[lvx][qi%5],how=HOWTO[Q.tl]||HOWTO.MCQ;
 const team=S.friends.length?S.friends.map(i=>`<div class="tm1" data-tip="${FRIENDS[i].intro}">${FRIENDS[i].e} <b>${FRIENDS[i].n.split(' ')[0]}</b><small>${FRIENDS[i].power}</small></div>`).join(''):'<small>Clear a world to meet your first friend!</small>';
 return `<aside class="side sr"><div class="tcard tip1"><div class="owl" style="font-size:40px" onclick="speak(this.parentNode.innerText)" data-tip="Click Tick-Tock to hear the tip">🦉</div><b>Tick-Tock’s tip</b><p>${how}</p></div><div class="tcard fact"><b>💡 Did you know?</b><p>${f}</p></div><div class="tcard"><b>👫 Your team</b>${team}</div>${MODE=='daily'?'':`<div class="tcard bdgc" data-tip="Clear this world to win this badge"><b>🏅 Badge to win</b><div class="be">${BADGES[lv].e}</div><span>${BADGES[lv].n}</span><small>${'⭐'.repeat(S.stars[lv]||0)||'Finish fast for 3 stars!'}</small></div>`}<div class="tcard"><b>🎯 Progress</b><div class="meter"><i style="width:${Math.round(qi/n*100)}%"></i></div><small>${qi} of ${n} puzzles done</small></div></aside>`}
qScreen=function(Q,n,bn,mid,lvl){mistakes=0;hintUsedQ=false;
 const plain=!isNew(Q)&&Q[0]!='c'&&Q[0]!='o'&&!Q.pic&&!Q.vis,type=plain?'mcq':'wide';
 const dots=Array.from({length:n},(_,i)=>`<i class="dt ${i<qi?'d':i==qi?'c':''}"></i>`).join('');
 const friendBtns=(MODE=='level'&&S.friends.length)?S.friends.map(i=>`<button class="btn hb friendbtn" data-tip="${FRIENDS[i].e} ${FRIENDS[i].n}: ${FRIENDS[i].power}. You can call one friend per level." onclick="callFriend(${i})" ${friendUsedLv?'disabled':''}>${FRIENDS[i].e} ${FRIENDS[i].n.split(' ')[0]}</button>`).join(''):'';
 const hintBtns=lvl?`<button class="btn hb" id="hbc" data-tip="💡 Get a hint for 5 coins" onclick="hintCoins()" ${S.coins<5?'disabled':''}>💡 Hint 🪙5</button><button class="btn hb" id="hbt" data-tip="💡 Get a hint, but lose 10 seconds" onclick="hintTime()">💡 Hint −10s</button>`:'';
 const tools=`<button class="btn hb" data-tip="🔈 Tick-Tock reads the question out loud" onclick="readQ()">🔈 Read</button>${hintBtns}${friendBtns}`;
 const tl=Q.tl&&TYPEICON[Q.tl]?`<span class="qtype" data-tip="The kind of puzzle">${TYPEICON[Q.tl]}</span>`:'';
 const text=typeof Q[0]=='string'&&Q[0].length>1?Q[0]:Q[1];
 go(`<div class="scr qs">${sideL()}<div class="qmain">${hud(mid)}${bn}<div class="trail" data-tip="Puzzle ${qi+1} of ${n}. Green dots are done.">${dots}</div><div class="qcard" id="pn"><div class="qhead"><div class="owl" data-tip="🦉 Tick-Tock the owl, your guide. Click him to hear the question!" onclick="readQ()">🦉</div><div>${tl}<div class="qtext">${text}</div></div></div><div class="tools">${tools}</div><div id="bd" class="${type}"></div><div class="hint" id="ht"></div></div></div>${sideR(Q,n)}</div>`,'linear-gradient(#cdeeff,#fff4d9)');
 render(Q,$('bd'),good);
 if(lvl&&!S.sparkDone){const s=document.createElement('span');s.className='spark';s.textContent='✨';s.dataset.tip='✨ A hidden clue! Click it for 10 bonus seconds.';s.style.cssText=`left:${(2+Math.random()*6).toFixed(1)}%;top:${(10+Math.random()*70).toFixed(1)}%`;s.onclick=()=>{S.sparkDone=true;t+=10;S.score+=50;snd(900);s.remove();hideTip();msg('✨ Hidden clue! +10 bonus seconds!')};const p=$('pn');if(p)p.appendChild(s)}};
q=function(){if(MODE=='daily'){SCN=-1;return qScreen(DQ[qi],DQ.length,`<div class="banner dbn">📅 Daily Challenge · ${DATE_TXT}</div>`,'📅 Daily',false)}
 const W=L[lv],pr=MODE=='practice';SCN=lv;const T=THEME[lv];
 return qScreen(W.q[qi],W.q.length,`<div class="banner wbn" style="background:${T.g}"><div class="bdeco">${T.it.slice(0,8).map((e,i)=>`<span style="animation-delay:${-i*.6}s">${e}</span>`).join('')}</div><div class="scene">${W.e}</div><div class="bt">${pr?'Practice':'Level '+(lv+1)} · ${W.t}</div></div>`,pr?'<span data-tip="Practice: no timer, no score change">🎯 Practice</span>':`<span id="tt" class="tm" data-tip="⏱ Time left in this level. A wrong answer takes away 5 seconds.">⏱ ${t}s</span>`,!pr)};
const _win11=win;win=function(){SCN=lv;_win11()};
const _end11=end;end=function(){SCN=-1;_end11()};
['shop','friendsScreen','s3','startDaily'].forEach(n=>{const f=window[n];window[n]=function(...a){SCN=-1;return f.apply(this,a)}});

/* --- coin icon that shows on every computer (some systems have no coin emoji) --- */
const COIN='<i class="coin" aria-label="coins"></i>';
function coinify(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeValue.includes('🪙')&&!(n.parentNode&&/SCRIPT|STYLE|TEXTAREA/.test(n.parentNode.nodeName))?1:3});const ns=[];while(w.nextNode())ns.push(w.currentNode);
 ns.forEach(n=>{const sp=document.createElement('span');sp.innerHTML=n.nodeValue.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(/🪙/g,COIN);n.replaceWith(...sp.childNodes)})}
new MutationObserver(()=>coinify(A)).observe(A,{childList:true,subtree:true});
const _tipObs=new MutationObserver(()=>{if(TIP.textContent.includes('🪙'))coinify(TIP)});_tipObs.observe(TIP,{childList:true,characterData:true,subtree:true});
coinify(document.body);
const _al=window.alert;window.alert=s=>_al(String(s).replace(/🪙/g,'coins '));

/* Map: wider row of worlds with difficulty stars */
const _ms11=mapScreen;mapScreen=function(){_ms11();const s=A.querySelector('.scr');if(s)s.classList.add('mapscr');
 A.querySelectorAll('.wcard').forEach((c,i)=>{if(c.classList.contains('daily'))return;c.insertAdjacentHTML('beforeend',`<div class="diff" data-tip="Difficulty: level ${i+1} of 5">${['Easy','Getting harder','Medium','Hard','Expert'][i]} ${'⭐'.repeat(i+1)}</div>`)})};


/* ===== v12: story tie-in + one time question per level, student score card, working big-text ===== */
/* --- one "time check" question in the middle of every level, getting harder --- */
const TIMEQ=[
 TL(['c',"⏰ Time check! The workshop clock has stopped. Set it to 3:00.",3,0],'Clock Activity'),
 pk(TL(["⏰ Time check! School starts at 9:00 and lunch is 3 hours later. When is lunch?",["11:00","12:00","1:00","10:00"],1,"Count on 3 hours from 9:00: 10:00, 11:00, 12:00."],'MCQ'),{vis:'<div class="pat" style="font-size:32px">🏫 9:00 ➜ +3 hours ➜ 🍱 ❓</div>'}),
 TL(['c',"⏰ Time check! The jungle jeep leaves at quarter to eight. Set the clock to 7:45.",7,45],'Clock Activity'),
 pk(TL(["⏰ Time check! The rocket countdown starts at 10:50. Launch is 25 minutes later. When is launch?",["11:05","11:15","11:25","12:15"],1,"10:50 + 10 minutes = 11:00, then 15 more minutes = 11:15."],'MCQ'),{vis:'<div class="pat" style="font-size:32px">🚀 10:50 ➜ +25 min ➜ ❓</div>'}),
 TL(['m',"⏰ Time maze! Follow the time clues to escape the Time Thief's clock room.",[{from:'2:15',clue:'Start at 2:15. Open the door that is 45 minutes later.',opts:['2:45','3:00','3:15'],a:1},{clue:'Now open the door that is 1 hour 30 minutes later.',opts:['4:30','4:00','3:30'],a:0},{clue:'Last door: the one that is 15 minutes EARLIER.',opts:['4:45','4:15','4:00'],a:1}],"2:15 + 45 minutes = 3:00. + 1 hour 30 minutes = 4:30. − 15 minutes = 4:15.","3:00 → 4:30 → 4:15"],'Time Maze')];
L.forEach((l,i)=>{l.q=NEW2[i].slice();l.q.splice(5,0,TIMEQ[i]);l.base=l.q});
Object.assign(HOWTO,{'Clock Activity':'The short hand shows the hour, the long hand shows the minutes. Use the buttons to move them.','Time Maze':'Work out each new time, then open that door.'});

/* --- skills for the score card (one per question, same order as the levels) --- */
const SK=[['Maths','Science & Nature','Science & Nature','Puzzles & Maps','Logic & Memory','Time','Science & Nature','Science & Nature','Puzzles & Maps','Science & Nature','Puzzles & Maps'],
 ['Language','Life Skills','Maths','Puzzles & Maps','Logic & Memory','Time','Maths','Maths','Life Skills','Puzzles & Maps','Language'],
 ['Science & Nature','Puzzles & Maps','Science & Nature','Science & Nature','Puzzles & Maps','Time','Logic & Memory','Science & Nature','Life Skills','Puzzles & Maps','Logic & Memory'],
 ['Science & Nature','Science & Nature','Science & Nature','Puzzles & Maps','Science & Nature','Time','Science & Nature','Science & Nature','Puzzles & Maps','Science & Nature','Logic & Memory'],
 ['Logic & Memory','Puzzles & Maps','Puzzles & Maps','Puzzles & Maps','Logic & Memory','Time','Maths','Logic & Memory','Life Skills','Logic & Memory','Puzzles & Maps']];
L.forEach((l,i)=>l.q.forEach((Q,j)=>Q.sk=SK[i][j]));

/* --- story: every world is frozen by the Time Thief; each one gives back 12 of the 60 stolen seconds --- */
const STORY=["The Time Thief has frozen the Magical Workshop! The machines have stopped ticking. Solve the puzzles to win back 12 of the 60 stolen seconds.",
 "The school bell is frozen and nobody can go home! Solve the Great School Escape to unfreeze the clock and win back 12 more seconds.",
 "The Thief hid the jungle's time behind fallen logs and secret footprints. Track it down and win back 12 more seconds!",
 "Every lab clock in Science City has stopped. Use your science power to restart time and win back 12 more seconds.",
 "This is the Time Thief's own lair! Beat his hardest puzzles, restore the Master Machine and win back the last 12 seconds!"];
TT.splice(0,5,'Tick-tock! The workshop machines are ticking again!','Ding-dong! The school bell rings on time again!','The jungle clock is ticking and the river flows again!','The clocks in Science City are running again!','The Master Machine is restored! Time is back!');
const secs=()=>S.done.length*12;
const secBar=()=>`<div class="secbar" data-tip="Each world you clear wins back 12 of the 60 seconds the Time Thief stole"><span>⏳ Stolen seconds won back: <b>${secs()}/60</b></span><div class="meter"><i style="width:${secs()/60*100}%"></i></div></div>`;
S.introSeen=S.introSeen||[];S.rep=S.rep||{};
function storyIntro(i,go2){const o=document.createElement('div');o.className='ov';
 o.innerHTML=`<div class="panel meetp" style="max-width:640px"><div class="mfe">${L[i].e}</div><h2 style="margin:0">Level ${i+1}: ${L[i].t}</h2><div class="bubble">🦉 “${STORY[i]}”</div><div class="cnote">🧩 ${L[i].q.length} puzzles · ⏱ ${L[i].time} seconds · difficulty ${'⭐'.repeat(i+1)}</div><button class="btn" style="font-size:24px" data-tip="Start the level (the timer starts now)">Let’s go! ›</button></div>`;
 o.querySelector('.btn').onclick=()=>{speechSynthesis.cancel();o.remove();go2()};A.appendChild(o);sayIf(STORY[i])}
const _play12=play;play=function(i){if(!S.introSeen.includes(i)){storyIntro(i,()=>{S.introSeen.push(i);saveGame();_play12(i)});return}_play12(i)};

/* --- score card data: what happened on every puzzle --- */
let qT0=Date.now();
const _qs12=qScreen;qScreen=function(...a){qT0=Date.now();return _qs12(...a)};
const _play12b=play;play=function(i){_play12b(i);if(MODE=='level')S.cur={lv:i,qs:[]}};
const _good12=good;good=function(){if(MODE=='level'&&S.cur&&S.cur.lv==lv)S.cur.qs[qi]={m:mistakes,h:!!hintUsedQ,sec:Math.round((Date.now()-qT0)/1000)};_good12()};
const _win12=win;win=function(){const i=lv,sc0=S.sc0||0,prev=S.rep[i];_win12();
 S.rep[i]={when:Date.now(),score:S.score-sc0,stars:S.stars[i]||0,left:t,used:L[i].time-t,qs:(S.cur&&S.cur.lv==i?S.cur.qs:[]),tries:(prev?prev.tries:0)+1};saveGame();
 const h=A.querySelector('.scr h1');if(h)h.insertAdjacentHTML('afterend',secBar());
 const b=A.querySelector('.scr > .btn');if(b)b.insertAdjacentHTML('afterend','<button class="btn" data-tip="See how you did on every puzzle" onclick="scorecard()">📋 Score Card</button>')};
saveGame=function(){try{localStorage.setItem(SAVE_KEY,JSON.stringify({name:S.name,hero:S.hero,col:S.col,acc:S.acc,own:S.own,coins:S.coins,gears:S.gears,score:S.score,done:S.done,u:S.u,stars:S.stars,friends:S.friends,dailyKey:S.dailyKey||null,dailyCount:S.dailyCount,calm:S.calm,snd:S.snd,big:S.big,hv:S.hv,seenGuide:!!S.seenGuide,introSeen:S.introSeen,rep:S.rep}))}catch(e){}};
const _rg12=resetGame;resetGame=function(){S.introSeen=[];_rg12()};

/* --- the score card screen --- */
function scorecard(){SCN=-1;clearInterval(tm);
 const lvRows=L.map((l,i)=>{const r=S.rep[i],n=l.q.length;if(!r)return `<tr class="nr"><td>${l.e} ${i+1}. ${l.t}</td><td colspan="6">${i<S.u?'Not finished yet':'🔒 Locked'}</td></tr>`;
  const qs=r.qs.filter(Boolean),first=qs.filter(x=>x.m==0&&!x.h).length,hints=qs.filter(x=>x.h).length,pct=Math.round(first/n*100);
  return `<tr><td>${l.e} ${i+1}. ${l.t}</td><td>${'⭐'.repeat(r.stars)}${'☆'.repeat(3-r.stars)}</td><td>${r.score}</td><td><b class="${pct>=80?'g':pct>=50?'o':'r'}">${first}/${n}</b> <small>(${pct}%)</small></td><td>${hints}</td><td>${Math.floor(r.used/60)}m ${r.used%60}s</td><td>${r.tries}</td></tr>`}).join('');
 const skill={};let all=0,good1=0,secT=0,cnt=0;const weak=[];
 L.forEach((l,i)=>{const r=S.rep[i];if(!r)return;l.q.forEach((Q,j)=>{const x=r.qs[j];if(!x)return;const k=Q.sk||'Other';skill[k]=skill[k]||[0,0];skill[k][1]++;all++;cnt++;secT+=x.sec;if(x.m==0&&!x.h){skill[k][0]++;good1++}else weak.push({i,j,Q,m:x.m,h:x.h})})});
 const SKI={'Time':'⏰','Maths':'➗','Science & Nature':'🔬','Logic & Memory':'🧠','Language':'🔤','Puzzles & Maps':'🧩','Life Skills':'🤝'};
 const sk=Object.keys(SKI).filter(k=>skill[k]).map(k=>{const p=Math.round(skill[k][0]/skill[k][1]*100);return `<div class="skr" data-tip="${k}: ${skill[k][0]} of ${skill[k][1]} right on the first try"><span>${SKI[k]} ${k}</span><div class="meter"><i style="width:${p}%;background:${p>=80?'#2fbf5b':p>=50?'#F5C451':'#F5834F'}"></i></div><b>${p}%</b></div>`}).join('')||'<p class="cnote">Finish a world to see skills here.</p>';
 weak.sort((a,b)=>b.m-a.m);
 const txt=Q=>{const s=typeof Q[0]=='string'&&Q[0].length>1?Q[0]:Q[1];return s.length>70?s.slice(0,68)+'…':s};
 const pr=weak.slice(0,4).map(w=>`<li><b>L${w.i+1} Q${w.j+1}</b> ${txt(w.Q)} <small>(${w.m} mistake${w.m==1?'':'s'}${w.h?', used a hint':''})</small></li>`).join('')||'<li>🎉 No tricky puzzles so far. Great job!</li>';
 const acc=all?Math.round(good1/all*100):0,stars=Object.values(S.stars).reduce((a,b)=>a+b,0);
 const msgTxt=acc>=80?'Outstanding! A true Time Guardian.':acc>=60?'Very good! Keep practising the tricky ones.':all?'Good effort! Practice mode will help you improve.':'Play a world to fill in your score card.';
 go(`<div class="scr sc"><div class="schead"><div class="grp">${hero(70)}<div><h2 style="margin:0">📋 Score Card</h2><b>${S.name||'Time Guardian'}</b> · <span>${new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}</span></div></div><div class="scmsg">🦉 ${msgTxt}</div></div>
 <div class="rwrow"><div class="rchip" data-tip="Total score">⭐ ${S.score}<small>total score</small></div><div class="rchip" data-tip="Stars across all worlds">🌟 ${stars}/15<small>stars</small></div><div class="rchip" data-tip="Worlds cleared">🗺️ ${S.done.length}/5<small>worlds cleared</small></div><div class="rchip" data-tip="Puzzles solved on the first try without a hint">🎯 ${acc}%<small>first-try correct</small></div><div class="rchip" data-tip="Average time per puzzle">⏱ ${cnt?Math.round(secT/cnt):0}s<small>per puzzle</small></div><div class="rchip" data-tip="Seconds won back from the Time Thief">⏳ ${secs()}/60<small>seconds won back</small></div></div>
 <div class="scgrid"><div class="panel scp"><b>🗺️ Worlds</b><table class="tbl sct"><tr><th>World</th><th>Stars</th><th>Score</th><th>Right first try</th><th>Hints</th><th>Time used</th><th>Tries</th></tr>${lvRows}</table></div>
 <div class="panel scp"><b>💪 Skills</b>${sk}<b style="margin-top:6px">🔁 Practise these</b><ul class="pl">${pr}</ul></div></div>
 <div class="credline">🎮 Game created by <b>G. Tulasi</b> · <img class="alogo" src="${LOGO}" alt="AccionLAND logo"><b class="al">AccionLAND</b></div>
 <div class="setrow noprint"><button class="btn" data-tip="Print the score card or save it as a PDF" onclick="window.print()">🖨️ Print / Save PDF</button><button class="btn" data-tip="Go back to the World Map" onclick="map()">‹ Back to Worlds</button></div></div>`,'linear-gradient(#cdeeff,#fff4d9)')}
const _ms12=mapScreen;mapScreen=function(){_ms12();const t1=A.querySelector('.ttl');if(t1)t1.insertAdjacentHTML('afterend',`<div class="storyl">🦹 The Time Thief stole <b>60 seconds</b> and froze 5 worlds. Each world you clear wins back 12!</div>${secBar()}`);
 const r=A.querySelector('.row2');if(r)r.insertAdjacentHTML('beforeend','<button class="btn" data-tip="See your score card: stars, scores and skills" onclick="scorecard()">📋 Score Card</button>')};
const _end12=end;end=function(){_end12();const r=A.querySelector('.endcard .setrow');if(r)r.insertAdjacentHTML('afterbegin','<button class="btn" data-tip="See your full score card" onclick="scorecard()">📋 Score Card</button>')};

s1();
