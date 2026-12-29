// Activity Lab: 3 blueprints filled for the countable lesson. AI replies are simulated with rules in this prototype.
const $=s=>document.querySelector(s);
const st=document.getElementById("stage"),T=document.getElementById("ttext");
let SKIP=null;let AC=null;function ac(){if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=="running")AC.resume().catch(()=>{});return AC}
["touchstart","click"].forEach(ev=>document.addEventListener(ev,()=>{if(AC&&AC.state!=="running")AC.resume().catch(()=>{})},true));
function tone(f,d,g=.05,when=0){const c=ac(),o=c.createOscillator(),v=c.createGain();o.type="sine";o.frequency.value=f;v.gain.setValueAtTime(.0001,c.currentTime+when);v.gain.exponentialRampToValueAtTime(g,c.currentTime+when+.012);v.gain.exponentialRampToValueAtTime(.0001,c.currentTime+when+d);o.connect(v).connect(c.destination);o.start(c.currentTime+when);o.stop(c.currentTime+when+d+.02)}
const sfx={ok(){tone(660,.12,.06);tone(990,.18,.05,.09)},bad(){tone(240,.22,.05)},tap(){tone(1175,.16,.025)},win(){[523,659,784,1047].forEach((f,i)=>tone(f,.2,.05,i*.1))}};
const vo=new Audio();function say(id,btn){vo.pause();vo.src="voice/"+id+".mp3";vo.play().catch(()=>{});}
function task(h){T.innerHTML=h}
function next(on,label="Next ›",fn){const b=$("#next");b.disabled=!on;b.textContent=label;b.onclick=fn||(()=>step(1))}
function scrollEnd(){setTimeout(()=>st.scrollTo({top:st.scrollHeight,behavior:"smooth"}),60)}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

// ---------- chat helpers ----------
function aiMsg(box,who,av,text,vid){const d=document.createElement("div");d.className="msg";d.innerHTML=`<div class="av">${av}</div><div class="bub"><div class="nm">${who}</div>${esc(text)}</div>${vid?`<button class="spk" aria-label="Listen">🔊</button>`:""}`;box.appendChild(d);if(vid){d.querySelector(".spk").onclick=()=>say(vid);say(vid)}scrollEnd()}
function meMsg(box,html,bad){const d=document.createElement("div");d.className="msg me";d.innerHTML=`<div class="bub ${bad?"badb":""}">${html}</div>`;box.appendChild(d);scrollEnd();return d}
function sysMsg(box,html,cls){const d=document.createElement("div");d.className="fbk "+cls;d.innerHTML=html;box.appendChild(d);scrollEnd();return d}
// one turn: learner answers until it passes the target and has no errors
function turn(box,inp,opt){return new Promise(res=>{let tries=0;
 const row=document.createElement("div");row.className="inrow";row.innerHTML=`<input type="text" enterkeyhint="send" autocomplete="off" autocapitalize="sentences" placeholder="Type, or use the 🎤 on your keyboard"><button>Send</button>`;inp.innerHTML="";inp.appendChild(row);
 const hint=document.createElement("div");hint.className="hint";hint.innerHTML=opt.hint||"";inp.appendChild(hint);
 const i=row.querySelector("input");const go=()=>{const v=i.value.trim();if(!v)return;i.value="";i.blur();
  const errs=findErrors(v);const okT=opt.target(v);
  if(!errs.length&&okT){sfx.ok();meMsg(box,esc(v));res({tries,text:v});inp.innerHTML="";return}
  tries++;sfx.bad();
  if(errs.length){meMsg(box,markErrors(v,errs)+`<div class="fix">${esc(errs[0].why)}</div>`,true);aiMsg(box,opt.who,opt.av,opt.wrongLines[(tries-1)%opt.wrongLines.length].t,opt.wrongLines[(tries-1)%opt.wrongLines.length].id)}
  else{meMsg(box,esc(v));aiMsg(box,opt.who,opt.av,opt.offTarget.t,opt.offTarget.id)}
  if(tries>=2&&opt.model)hint.innerHTML=`Try something like: <b>${esc(opt.model)}</b>`};
 SKIP=()=>{i.value=opt.model||"";go()};
 row.querySelector("button").onclick=go;i.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();go()}});})}

// ---------- ACTIVITY 1: Sell the useless product ----------
const SAW={who:"Sawyer",av:"🤠",wrongLines:[{t:"Come again? That didn't sound right, Slick.",id:"s_w1"},{t:"Nope. Say it properly and maybe I'll listen.",id:"s_w2"},{t:"Ha! Try that one more time.",id:"s_w3"}]};
// Language pack (Hossein 2026-12-29: give the learner the language first: words, collocations, sayings, functions)
const PACK=[["🧺","Words",["a bag of rice","a hole","a leak","a meal","a bowl","a bargain","a deal"]],
 ["🔗","Word partners",["a real bargain","a fair price","a great deal","plenty of rice","only one small hole","enough for twenty meals"]],
 ["💬","Sales phrases",["Think of it as…","It's perfect for…","You won't find a better deal.","Trust me, …","Let's make a deal."]],
 ["📜","Sayings",["One man's trash is another man's treasure.","Every cloud has a silver lining."]],
 ["🎯","Answer Sawyer",["How much…? → There's a lot of / a little / not much rice.","How many…? → There's only one hole. / There are a few holes.","Ask for something → I want two bottles of water."]]];
function sellPack(){
 task("<b>Read</b> the language pack. You can use these words and phrases with Sawyer. Then <b>press</b> Start selling.");
 st.innerHTML=`<div class="card"><div class="big">📦 Language pack</div><div class="meta">For selling the leaky rice bag</div></div>${PACK.map(g=>`<div class="pack"><div class="ph">${g[0]} ${g[1]}</div><div class="pc">${g[2].map(x=>`<span>${esc(x)}</span>`).join("")}</div></div>`).join("")}`;
 st.scrollTo(0,0);next(true,"Start selling ›",()=>{sfx.tap();actSell(true)});SKIP=null}
async function actSell(packSeen){if(!packSeen)return sellPack();let pts=0,deal=0;
 task("<b>Sell</b> this bag of rice with a hole in it to Sawyer. Answer his questions. Short answers or full sentences are both fine. Careful: every mistake makes him less interested.");
 st.innerHTML=`<div class="card"><div class="big">🍚 The leaky rice bag</div><div class="meta">A bag of rice with a hole in it. You want something useful for it.</div><div class="meta" style="margin-top:6px">Sawyer's interest</div><div class="meter"><i id="dm" style="width:10%"></i></div></div><div id="chat"></div><div id="inp"></div>`;next(false,"Finish");
 const box=$("#chat"),inp=$("#inp"),bump=t=>{deal+=t===0?20:t===1?12:6;pts+=t===0?1:0;$("#dm").style.width=Math.min(100,10+deal)+"%"};
 const Q=[
  {a:{t:"Well, well. Look who's here. What have you got in that bag, Slick?",id:"s_q1"},target:v=>/\brice\b/i.test(v),hint:"Rice is a no-count word.",model:"It's a bag of rice.",off:{t:"I asked what's in the bag. Use your words.",id:"s_o1"},r:{t:"Rice. Wow. Fancy.",id:"s_r1"}},
  {a:{t:"But there's a hole in the bag. How much rice is left?",id:"s_q2"},target:v=>/\b(a little|a lot|lots|not much|some|plenty|half|enough|kilos?|cups?|bowls?|\d+|one|two|three|four|five|much)\b/i.test(v),hint:"How much? Use a little, a lot of, not much…",model:"There's still a lot of rice.",off:{t:"How much, Slick. Give me an amount.",id:"s_o2"},r:{t:"Uh-huh. Sure.",id:"s_r2"}},
  {a:{t:"And how many holes are there? Don't lie to me.",id:"s_q3"},target:v=>/\b(hole|holes|one|only|just|a few|two|three|several|\d+)\b/i.test(v),hint:"How many? Count them.",model:"There's only one small hole.",off:{t:"How many holes. It's a number, genius.",id:"s_o3"},r:{t:"Huh. Not bad.",id:"s_r3"}},
  {a:{t:"Fine. How many meals can I get out of it?",id:"s_q4"},target:v=>/\b(meals?|bowls?|plates?|dinners?|lunches?|breakfasts?|days?|weeks?|cups?|\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|thirty|forty|fifty|hundred|dozens?|more than|at least|about|around|almost|nearly|over|up to|a lot|lots|many|a few|several|plenty|enough)\b/i.test(v),hint:"Meals, bowls, plates… we can count them.",model:"You can get about twenty bowls of rice.",off:{t:"Meals, Slick. How many?",id:"s_o4"},r:{t:"Okay, now you're talking.",id:"s_r4"}},
  {a:{t:"Last thing. I've got a few bottles of water, some fish, and a lot of advice. What do you want for your little treasure?",id:"s_q5"},target:v=>/\b(water|fish|advice|bottles?)\b/i.test(v),hint:"Ask for something. Bottles of water? Some fish? A piece of advice?",model:"I want two bottles of water and a fish.",off:{t:"Pick something from my list. Water, fish, or advice.",id:"s_o5"},r:{t:"Hmm. Let me think.",id:"s_r5"}}];
 for(const q of Q){aiMsg(box,SAW.who,SAW.av,q.a.t,q.a.id);const r=await turn(box,inp,{...SAW,target:q.target,hint:q.hint,model:q.model,offTarget:q.off});bump(r.tries);aiMsg(box,SAW.who,SAW.av,q.r.t,q.r.id);await new Promise(z=>setTimeout(z,600))}
 const end=pts>=4?{t:"Deal. You're a terrible salesman, Slick, but your English is better than my manners.",id:"s_e1"}:pts>=2?{t:"Half a deal. And here's a piece of advice for free. Practise more.",id:"s_e2"}:{t:"No deal. Come back when you know your rice from your bottles.",id:"s_e3"};
 aiMsg(box,SAW.who,SAW.av,end.t,end.id);sfx.win();sysMsg(box,`🏁 ${pts} of 5 answers right the first time.`,"ok");next(true,"Done ✓",home)}

// ---------- ACTIVITY 2: The world's worst restaurant ----------
const UNIT=/\b(a|an|one|two|three|four|five|\d+)\s+(bowls?|cups?|glass(es)?|plates?|slices?|pieces?|bottles?|bags?|cans?|loaf|loaves|bars?|jars?|spoonfuls?|handfuls?|boxes|box|buckets?|tubes?|kilos?|liters?|litres?)\s+of\s+\w+/i;
async function actRest(){const R={dishes:[]};
 task("<b>Design</b> the worst restaurant in the world. Give it a name and a slogan, and write 3 dishes. Each dish needs a unit, like <b>a bowl of</b> or <b>a slice of</b>.");
 st.innerHTML=`<div class="card"><div class="big">🍽 The World's Worst Restaurant</div><div class="meta">Hurley, the island's food critic, is coming tonight.</div></div>
 <div class="slot"><label>Restaurant name</label><div class="inrow"><input id="rn" type="text" placeholder="e.g. The Dirty Spoon"></div></div>
 <div class="slot"><label>Slogan with too much or too many</label><div class="inrow"><input id="rs" type="text" placeholder="e.g. Too much salt, too many flies!"></div><div id="rsf"></div></div>
 ${[1,2,3].map(n=>`<div class="slot"><label>Dish ${n} (a unit + of + food + something terrible)</label><div class="inrow"><input id="d${n}" type="text" placeholder="${["a bowl of cold soup with a few hairs","a slice of burnt bread with too much salt","a glass of warm milk with two dead flies"][n-1]}"></div><div id="d${n}f"></div></div>`).join("")}
 <button class="fbtn pri" id="chk" style="width:100%;margin-bottom:12px">Check my menu</button><div id="out"></div>`;
 next(false,"Finish");
 SKIP=()=>{$("#rn").value="The Dirty Spoon";$("#rs").value="Too much salt, too many flies!";[1,2,3].forEach(n=>$("#d"+n).value=$("#d"+n).placeholder);$("#chk").click()};
 $("#chk").onclick=()=>{let ok=true;
  const chk=(id,fid,need,needMsg)=>{const v=$("#"+id).value.trim(),f=$("#"+fid);const errs=findErrors(v);
   if(!v){f.innerHTML=`<div class="fbk bad">Write something here.</div>`;ok=false;return}
   if(errs.length){f.innerHTML=`<div class="fbk bad">${markErrors(v,errs)} · ${esc(errs[0].why)}</div>`;ok=false;return}
   if(need&&!need(v)){f.innerHTML=`<div class="fbk bad">${needMsg}</div>`;ok=false;return}
   f.innerHTML=`<div class="fbk ok">✓ Good.</div>`};
  if(!$("#rn").value.trim()){ok=false;$("#rn").focus()}
  chk("rs","rsf",v=>/\btoo (much|many)\b/i.test(v),"Use too much or too many.");
  [1,2,3].forEach(n=>chk("d"+n,"d"+n+"f",v=>UNIT.test(v),"Add a unit, like a bowl of, a slice of, a glass of."));
  if(!ok){sfx.bad();return}
  sfx.ok();R.name=$("#rn").value.trim();R.slogan=$("#rs").value.trim();R.dishes=[1,2,3].map(n=>$("#d"+n).value.trim());
  const prices=shuffle(["$999","$0.50","$47","$13","one shoe","$3"]);
  $("#chk").remove();document.querySelectorAll(".slot").forEach(s=>s.remove());
  $("#out").innerHTML=`<div class="menu"><h2>${esc(R.name.toUpperCase())}</h2><div class="sl">“${esc(R.slogan)}”</div>${R.dishes.map((d,i)=>`<div class="d"><span>${esc(d)}</span><span>${prices[i]}</span></div>`).join("")}</div><div id="chat"></div><div id="inp"></div>`;
  hurley()};
 async function hurley(){const box=$("#chat"),inp=$("#inp");const H={who:"Hurley",av:"🍔",wrongLines:[{t:"Dude, that sounded weird. Say it again?",id:"h_w1"},{t:"Hmm, not quite, man. Try again.",id:"h_w2"}]};
  task("Hurley is eating at your restaurant. <b>Answer</b> his complaint. Promise <b>less</b> of one thing and <b>fewer</b> of another.");
  aiMsg(box,H.who,H.av,"Dude, this menu is a crime. I'm ordering everything.","h_1");await new Promise(z=>setTimeout(z,1500));
  aiMsg(box,H.who,H.av,"Okay, so, there's way too much salt in my soup, and there are too many flies on my plate. What are you going to do about it?","h_2");
  const r=await turn(box,inp,{...H,target:v=>/\bless\s+\w+/i.test(v)&&/\bfewer\s+\w+/i.test(v),hint:"Use less ___ and fewer ___.",model:"Sorry! Next time we'll use less salt, and there will be fewer flies.",offTarget:{t:"Promise me less of something and fewer of something, dude.",id:"h_o1"}});
  aiMsg(box,H.who,H.av,"Okay. Fair. I respect that.","h_3");await new Promise(z=>setTimeout(z,1200));
  task("Read Hurley's review. Then <b>press</b> Done.");
  aiMsg(box,H.who,H.av,"Final review: worst food on the island. Best restaurant ever. Five stars.","h_4");
  sysMsg(box,`<div class="stars">⭐⭐⭐⭐⭐</div>“I had ${esc(R.dishes[0])}. One star for taste, five stars for courage.” · Hurley`,"ok");sfx.win();next(true,"Done ✓",home)}}

// ---------- ACTIVITY 3: Survival challenge ----------
const ITEMS=[["💧","3 bottles of water",3,5,"water"],["🍚","a bag of rice",2,3,"rice"],["🩹","a first-aid kit",1,4,"kit"],["🔋","a few batteries",1,1,"batteries"],["🪢","some rope",1,3,"rope"],["🔪","a knife",1,4,"knife"],["🍫","a lot of chocolate",2,2,"chocolate"],["⛺","a tent",4,3,"tent"],["🎸","a guitar",3,0,"guitar"],["📱","a phone (no signal)",1,0,"phone"],["🧴","a bottle of shampoo",1,0,"shampoo"],["🔥","a box of matches",1,5,"matches"],["🎣","a fishing net",2,4,"net"],["🪞","a mirror",1,3,"mirror"]];
async function actSurv(){const sel=new Set();const CAP=10;
 task("Your small plane landed on the wrong island. You can carry <b>10 kilos</b>. <b>Tap</b> the things you take.");
 const draw=()=>{const kg=[...sel].reduce((a,i)=>a+ITEMS[i][2],0);
  st.innerHTML=`<div class="card"><div class="big">🎒 Survival challenge</div><div class="meta">Rescue comes in three days. Choose well.</div></div><div class="cap"><span>Your bag</span><b>${kg} / ${CAP} kg</b></div><div class="items">${ITEMS.map((it,i)=>`<button class="it ${sel.has(i)?"on":""} ${!sel.has(i)&&kg+it[2]>CAP?"no":""}" data-i="${i}"><span class="e">${it[0]}</span>${esc(it[1])}<div class="c">${it[2]} kg</div></button>`).join("")}</div>`;
  st.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(sel.has(i))sel.delete(i);else if(kg+ITEMS[i][2]<=CAP)sel.add(i);else{sfx.bad();return}sfx.tap();draw()});
  next(sel.size>0,"Next ›",explain);SKIP=()=>{[0,2,5,11,13].forEach(i=>sel.add(i));draw()}};draw();
 function explain(){const box=document.createElement("div");
  task("<b>Write 3 sentences</b> about your bag. Use at least 3 of these: <b>much · many · a few · a little · a ___ of</b>.");
  st.innerHTML=`<div class="card"><div class="meta">In your bag</div><div style="font-size:24px;margin-top:4px">${[...sel].map(i=>ITEMS[i][0]).join(" ")}</div></div><textarea id="ex" rows="4" style="width:100%;font-size:16px;border:2px solid var(--line);border-radius:12px;padding:10px;font-family:inherit" placeholder="I took a few batteries because…"></textarea><div id="exf"></div><button class="fbtn pri" id="exc" style="width:100%;margin-top:8px">Check</button><div id="chat"></div><div id="inp"></div>`;
  next(false,"Finish");
  SKIP=()=>{$("#ex").value="I took three bottles of water because we need a lot of water. I didn't take many things. I have a few matches and a little rice.";$("#exc").click()};
  $("#exc").onclick=()=>{const v=$("#ex").value.trim();const errs=findErrors(v);const forms=["\\bmuch\\b","\\bmany\\b","\\ba few\\b","\\ba little\\b","\\ba(n)? \\w+ of\\b|\\b\\d+ \\w+s of\\b|\\b(two|three|four|five) \\w+ of\\b"].filter(f=>new RegExp(f,"i").test(v)).length;
   const sents=v.split(/[.!?]+/).filter(s=>s.trim().split(/\s+/).length>=3).length;
   if(errs.length){sfx.bad();$("#exf").innerHTML=`<div class="fbk bad">${markErrors(v,errs)}<br>${esc(errs[0].why)}</div>`;return}
   if(sents<3){sfx.bad();$("#exf").innerHTML=`<div class="fbk bad">Write 3 sentences. You have ${sents}.</div>`;return}
   if(forms<3){sfx.bad();$("#exf").innerHTML=`<div class="fbk bad">Use ${3-forms} more of: much, many, a few, a little, a ___ of.</div>`;return}
   sfx.ok();$("#exf").innerHTML=`<div class="fbk ok">✓ Great. Now the rescue pilot is calling.</div>`;$("#exc").remove();$("#ex").readOnly=true;pilot()}}
 async function pilot(){const box=$("#chat"),inp=$("#inp");const P={who:"Pilot (radio)",av:"📻",wrongLines:[{t:"Sorry, the radio's bad. Can you say that again?",id:"p_w1"},{t:"I didn't get that. Say it again, please.",id:"p_w2"}]};
  task("The rescue pilot is on the radio. <b>Answer</b> the question.");
  const has=k=>[...sel].some(i=>ITEMS[i][4]===k);
  aiMsg(box,P.who,P.av,"This is rescue one. We can see your smoke. Can you hear me?","p_1");await new Promise(z=>setTimeout(z,1400));
  let q;if(!has("water"))q={t:"You've got no water at all? How much water do you need for three days?",id:"p_q1",target:v=>/\b(water|bottles?|liters?|litres?)\b/i.test(v),model:"I need a lot of water. Maybe six bottles."};
  else if(has("guitar"))q={t:"A guitar? Really? How many songs can you play while you wait?",id:"p_q2",target:v=>/\b(songs?|a few|many|one|two|three|\d+|lots|a lot)\b/i.test(v),model:"I can play a few songs. Maybe ten."};
  else if(has("mirror"))q={t:"Smart, the mirror. How many times a day will you use it to signal?",id:"p_q3",target:v=>/\b(times?|a few|many|once|twice|\d+|one|two|three|every)\b/i.test(v),model:"I'll use it a few times every hour."};
  else q={t:"How much food have you got for three days?",id:"p_q4",target:v=>/\b(food|rice|chocolate|fish|a little|a lot|not much|enough|much)\b/i.test(v),model:"I've got a little rice and a lot of chocolate."};
  aiMsg(box,P.who,P.av,q.t,q.id);
  const r=await turn(box,inp,{...P,target:q.target,hint:"Answer with a quantity.",model:q.model,offTarget:{t:"Please answer the question. We need to know.",id:"p_o1"}});
  aiMsg(box,P.who,P.av,"Copy that. Hold on. We're coming to get you.","p_e");
  const surv=[...sel].reduce((a,i)=>a+ITEMS[i][3],0),max=22;
  sysMsg(box,`<div class="score"><div>Survival<b>${Math.min(100,Math.round(surv/max*100))}%</b></div><div>English<b>${r.tries===0?"✓✓":"✓"}</b></div></div>${has("guitar")?"🎸 Bonus: best concert on the island.":""}`,"ok");sfx.win();next(true,"Done ✓",home)}}

// ---------- menu / shell ----------
const ACTS=[["🤠","Sell the Useless Product","Learn the sales language. Then sell a leaky bag of rice to Sawyer.","Role-play · voice","sell",actSell],["🍽","The World's Worst Restaurant","Design the menu. Then face the critic.","Maker · role-play","rest",actRest],["🎒","Survival Challenge","10 kilos. Three days. Choose and explain.","Decision board · radio","surv",actSurv]];
function home(){vo.pause();task("<b>Choose</b> an activity. Each one uses today's lesson: countable and uncountable.");
 st.innerHTML=ACTS.map((a,i)=>`<button class="act" data-a="${i}"><div class="em">${a[0]}</div><div><div style="font-weight:700">${a[1]}</div><div class="meta">${a[2]}</div><div class="tag">${a[3]}</div></div></button>`).join("")+`<div class="meta" style="margin-top:8px">Prototype: the characters' replies follow fixed rules here. In the app, the AI answers live.</div>`;
 st.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{sfx.tap();ACTS[+b.dataset.a][5]()});next(false,"Next ›");$("#back").onclick=home}
$("#back").onclick=home;
$("#skip").onclick=()=>{const n=$("#next");if(!n.disabled)n.click();else if(SKIP)SKIP()};
if(window.visualViewport){const vv=visualViewport;const fit=()=>{const kb=window.innerHeight-vv.height>120;document.body.classList.toggle("kb",kb);$("#app").style.height=kb?vv.height+"px":"";if(kb){window.scrollTo(0,0);const a=document.activeElement;if(a&&/INPUT|TEXTAREA/.test(a.tagName))setTimeout(()=>a.scrollIntoView({block:"center"}),50)}};vv.addEventListener("resize",fit)}
home();
