// Station v3.1 engine (split: extra activities moved to Practice unit 1)
// Station v3 engine (v2 skeleton + library activities from acts.js). Fixed zones; English only; every point = presentation (voice) -> practice (varied, Why? on demand).
const $=s=>document.querySelector(s);
const Q=new URLSearchParams(location.search);
if(Q.has("reset"))localStorage.removeItem("stB31");
const STOPS=[["warmup","Warm-up"],["p1","Count it or not?"],["p2","much · many"],["p3","few or a few?"],["p4","Trap words"],["p5","Units"],["p6","Both kinds"],["p7","fewer or less?"],["story","Picture story"],["culprit","Who took the rice?"],["complain","Supply office"],["yourturn","Your turn"],["project","Mini project"],["check","Check"],["after","After class"]];
// stage groups (for the lesson map)
const GROUP={warmup:"Warm-up (spontaneous)",p1:"Presentation + controlled",p2:"Presentation + controlled",p3:"Presentation + controlled",p4:"Presentation + controlled",p5:"Presentation + controlled",p6:"Presentation + controlled",p7:"Presentation + controlled",story:"Freer",culprit:"Freer",complain:"Production",yourturn:"Production",project:"Project",check:"Check",after:"After class"};
const stopIdx=id=>STOPS.findIndex(s=>s[0]===id);
let st=JSON.parse(localStorage.getItem("stB31")||"null")||{idx:0,seed:Math.floor(Math.random()*1e6),words:[],picks:[],sorted:{},unlocked:[],ss:{},energy:"ok",errs:{},mist:[]};
const save=()=>localStorage.setItem("stB31",JSON.stringify(st));
const esc=x=>String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const hl=t=>esc(t).replace(/\[([^\]]+)\]/g,'<span class="o">$1</span>');
const emo=s=>esc(s).replace(/🍾/g,'<img class="ei" src="img/u_bottle.jpg" alt="bottle">');
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function shuf(a,seed){const r=rng(seed);a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const hash=t=>{let h=5381;for(const c of t)h=((h*33)^c.codePointAt(0))>>>0;return h.toString(16)};
function tagOf(w){w=w.toLowerCase().trim();if(TAG[w])return TAG[w];
 if(/ of /.test(w))return tagOf(w.split(" of ")[0]);
 for(const x of [w.replace(/ies$/,"y"),w.replace(/es$/,""),w.replace(/s$/,"")])if(TAG[x])return TAG[x];
 const last=w.split(/[\s-]+/).pop();if(last!==w)return tagOf(last);return "?"}
function base(w){w=w.toLowerCase().trim();if(TAG[w])return w;for(const x of [w.replace(/ies$/,"y"),w.replace(/es$/,""),w.replace(/s$/,"")])if(TAG[x])return x;return w}
function plural(w){if(/(s|x|ch|sh)$/.test(w))return w+"es";if(/[^aeiou]y$/.test(w))return w.slice(0,-1)+"ies";return w+"s"}
function parseList(t){return [...new Set(t.split(/[,\n;]+|\band\b/).map(x=>x.toLowerCase().replace(/[.!?]/g,"").trim()
 .replace(/^(a|an|some|my|the|one|two|three|four|five|six|seven|eight|nine|ten|a few|a lot of|lots of|[0-9]+)\s+/,"").trim()).filter(x=>x&&x.length<28))]}

// ---------- sound effects (WebAudio, no files) ----------
let AC=null;function ac(){if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=="running")AC.resume().catch(()=>{});return AC}
['touchstart','click'].forEach(ev=>document.addEventListener(ev,()=>{if(AC&&AC.state!=="running")AC.resume().catch(()=>{})},true));
function tone(f,d,type="sine",g=.12,when=0,att=0){const c=ac(),o=c.createOscillator(),v=c.createGain();o.type=type;o.frequency.value=f;if(att){v.gain.setValueAtTime(.0001,c.currentTime+when);v.gain.exponentialRampToValueAtTime(g,c.currentTime+when+att)}else v.gain.setValueAtTime(g,c.currentTime+when);v.gain.exponentialRampToValueAtTime(.0001,c.currentTime+when+d);o.connect(v);v.connect(c.destination);o.start(c.currentTime+when);o.stop(c.currentTime+when+d)}
function siren(){[0,.18,.36].forEach((w,i)=>tone(i%2?620:880,.16,'triangle',.05,w))}
const sfx={ok(){tone(660,.12);tone(990,.18,"sine",.12,.1)},bad(){tone(180,.25,"square",.06)},tap(){tone(1175,.16,"sine",.025,0,.012)},win(){[523,659,784,1047].forEach((f,i)=>tone(f,.2,"sine",.12,i*.1))},flip(){tone(880,.12,"sine",.025,0,.01)}};

// ---------- voice (natural TTS mp3s) ----------
const vo=$("#vo");let voBtn=null;
// playVo: plays one voice file; resolves when it ends, fails, is stopped/replaced (⏭, another line), or after a length-based timeout.
let voTok=0;
function playVo(src,len){const tok=++voTok;vo.pause();vo.src=src;vo.currentTime=0;
 return new Promise(res=>{let fin=false,failed=false;const t0=Date.now(),max=Math.min(15000,2500+(len||40)*85);
  const end=()=>{if(fin)return;fin=true;clearInterval(iv);vo.removeEventListener("error",onErr);res()};
  const onErr=()=>{failed=true;end()};vo.addEventListener("error",onErr);
  const iv=setInterval(()=>{if(tok!==voTok||vo.ended||(vo.paused&&vo.currentTime>0)||Date.now()-t0>max)end()},150);
  vo.play().catch(()=>setTimeout(end,400))})}
// resolves once no voice line is playing (used before showing the next question)
function vIdle(max=15000){return new Promise(res=>{const t0=Date.now();const iv=setInterval(()=>{if(vo.paused||vo.ended||Date.now()-t0>max){clearInterval(iv);res()}},150)})}
function speak(text,btn,who="T"){const key=(who&&who!=="T"?who+":":"")+text;if(voBtn)voBtn.closest(".slide,.pc,.bsec,.card")?.classList.remove("speaking");
 const p=playVo("voice/"+hash(key)+".mp3",text.length);voBtn=btn||null;if(btn)btn.closest(".slide,.pc,.bsec,.card")?.classList.add("speaking");return p}
vo.onended=vo.onpause=()=>{if(voBtn)voBtn.closest(".slide,.pc,.bsec,.card")?.classList.remove("speaking")};
document.addEventListener("touchstart",function un(){vo.play().then(()=>vo.pause()).catch(()=>{});ac();document.removeEventListener("touchstart",un)},{once:true});

// ---------- fixed-zone helpers ----------
const sc=$("#sc");
function task(h){const t=$("#ttext");t.innerHTML=h;t.style.fontSize="16px";let f=16;while(t.scrollHeight>t.clientHeight&&f>13){f--;t.style.fontSize=f+"px"}}
function fb(msg,kind){const e=$("#fbt");e.className=msg?kind:"";e.textContent=msg||""}
let nextFn=null;function next(on,label="Next ›",fn=null){const b=$("#next");b.disabled=!on;b.textContent=label;nextFn=fn}
$("#next").onclick=()=>{sfx.tap();if(nextFn){const f=nextFn;f();return}go(1)};
$("#back").onclick=()=>go(-1);
$("#skip").onclick=()=>{if(st.idx<SCR.length-1){if(!st.words.length){st.words=["water","phone","bread","t-shirts","money","medicine","bottles of water","a book"];st.picks=st.words.slice(0,3)}go(1)}};
// iOS keyboard: shrink the app to the visible area and hide the fixed bars while typing
if(window.visualViewport){const vv=visualViewport;const fit=()=>{const kb=window.innerHeight-vv.height>120;document.body.classList.toggle("kb",kb);$("#app").style.height=kb?vv.height+"px":"";if(kb){window.scrollTo(0,0);const a=document.activeElement;if(a&&/INPUT|TEXTAREA/.test(a.tagName))setTimeout(()=>a.scrollIntoView({block:"center"}),50)}};vv.addEventListener("resize",fit);vv.addEventListener("scroll",()=>{if(document.body.classList.contains("kb"))window.scrollTo(0,0)})}
function rail(){const cur=stopIdx(SCR[st.idx].stop);$("#segs").style.gridTemplateColumns=`repeat(${STOPS.length},1fr)`;
 $("#segs").innerHTML=STOPS.map((s,i)=>`<i class="${i<cur?"done":i===cur?"cur":""}"></i>`).join("");
 $("#raillbl").innerHTML=`Stop ${cur+1} of ${STOPS.length} · <b>${STOPS[cur][1]}</b>`}
// film clips
const au=$("#au");let playingBtn=null;
function clipCard(id,hide){const c=CLIPS[id];return `<div class="clip"><button class="pl" data-clip="${id}">▶</button><div><div class="ep">${c.ep}</div><div class="ln">${hide?"🎧 Listen, then answer.":hl(c.t)}</div></div></div>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-clip]");if(!b)return;vo.pause();
 if(playingBtn===b&&!au.paused){au.pause();return}
 if(playingBtn){playingBtn.classList.remove("playing");playingBtn.textContent="▶"}
 au.src="clips/"+b.dataset.clip+".mp3";au.currentTime=0;au.play();playingBtn=b;b.classList.add("playing");b.textContent="❚❚"});
au.onended=au.onpause=()=>{if(playingBtn){playingBtn.classList.remove("playing");playingBtn.textContent="▶"}};
document.addEventListener("click",e=>{const im=e.target.closest(".vis img,.picimg,.unitimg,.zoomable");if(!im||e.target.closest(".mem"))return;
 const z=document.createElement("div");z.className="zoom";z.innerHTML=`<img src="${im.getAttribute("src")}" alt=""><div class="zx">Tap to close</div>`;z.onclick=()=>z.remove();document.body.appendChild(z)});
// blur inputs on Enter (iOS keyboard closes, page settles)
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.tagName==="INPUT")e.target.blur()});

// ---------- Board ----------
function unlock(id){if(!st.unlocked.includes(id)){st.unlocked.push(id);st.newSec=id;st.bnew=(st.bnew||0)+1;save();boardAnnounce()}}
function boardBadge(){const b=$("#boardbtn");let g=b.querySelector(".bbadge");const n=st.bnew||0;
 if(!n||!$("#board").classList.contains("hidden")){if(g)g.remove();return}
 if(!g){g=document.createElement("span");g.className="bbadge";b.appendChild(g)}g.textContent="+"+n}
function toast(msg){let t=$("#toast");if(!t){t=document.createElement("div");t.id="toast";$("#stage").appendChild(t)}t.textContent=msg;t.classList.remove("on");void t.offsetWidth;t.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("on"),2200)}
function boardAnnounce(){const b=$("#boardbtn");boardBadge();b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump");
 try{tone(784,.35,"sine",.05,0,.02);tone(1175,.45,"sine",.04,.12,.02)}catch(e){}toast("Added to your board")}
function bsec(s,withQ=true){const on=st.unlocked.includes(s.id);
 if(!on)return `<div class="bsec locked"><h3>${s.h}</h3><div class="bhint">Later in this lesson.</div></div>`;
 return `<div class="bsec ${st.newSec===s.id?"new":""}" data-b="${s.id}"><h3>${s.h}</h3>${withQ?`<button class="qbtn" data-help="${s.id}">?</button>`:""}${s.tbl?btable(s.tbl):`<div class="bex">${esc(s.ex)}</div>`}<div class="brule">${esc(s.rule)}</div>
 <div class="bhelp" id="h_${s.id}"><div>${esc(s.help)}</div><button class="spk2" data-say="${esc(s.help)}">🔊</button></div></div>`}
function btable(T){const [hd,...rows]=T;return `<table class="btab"><thead><tr>${hd.map(c=>`<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>i===0&&hd[0]===""?`<th>${esc(c)}</th>`:`<td>${/^✗ /.test(c)?c.slice(2).split(" · ").map(x=>`<s>${esc(x)}</s>`).join(" · "):esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`}
$("#boardbtn").onclick=()=>{const b=$("#board");const open=b.classList.contains("hidden");
 if(open){$("#bd").innerHTML=BOARD.map(s=>bsec(s)).join("");b.classList.remove("hidden");$("#boardbtn").textContent="Close";st.bnew=0;save();boardBadge();const t=$("#toast");if(t)t.classList.remove("on")}
 else{b.classList.add("hidden");$("#boardbtn").textContent="Board";st.newSec=null;save();vo.pause();boardBadge()}};
document.addEventListener("click",e=>{const h=e.target.closest("[data-help]");if(h){const box=h.closest(".bsec").querySelector(".bhelp");const on=!box.classList.contains("on");box.classList.toggle("on",on);if(on)speak(BOARD.find(x=>x.id===h.dataset.help).help,box.querySelector(".spk2"));else vo.pause();return}
 const s=e.target.closest("[data-say]");if(s){speak(s.dataset.say,s,s.dataset.who||"T")}});
function closeBoard(){$("#board").classList.add("hidden");$("#boardbtn").textContent="Board";boardBadge()}

// ---------- Energy ----------
$("#energy").onclick=()=>{const m=$("#emenu");if(!m.classList.contains("hidden")){m.classList.add("hidden");return}
 m.innerHTML=`<div class="card"><div class="who">Check-in</div><div class="say">How do you feel right now?</div></div>
 <div class="opts3"><button class="opt" data-e="ok">😊 I'm fine. Keep going.</button><button class="opt" data-e="tired">😐 A bit tired.</button><button class="opt" data-e="stop">😴 Very tired.</button></div><div id="emsg" class="card" style="margin-top:12px;min-height:72px"></div>`;
 m.classList.remove("hidden");
 m.onclick=e=>{const b=e.target.closest("[data-e]");if(!b)return;st.energy=b.dataset.e;save();$("#energy").textContent={ok:"😊",tired:"😐",stop:"😴"}[st.energy];
  const msg={ok:"Great. Let's keep going.",tired:"Okay. Let's play a quick game first. After that, the first 5 practices are enough, and you can skip some activities.",stop:"No problem. Everything is saved. Come back later and you'll start right here."}[st.energy];
  $("#emsg").innerHTML=`<div class="say">${msg}</div>`;
  if(st.energy==="tired")setTimeout(gameNow,4000);else setTimeout(()=>m.classList.add("hidden"),st.energy==="stop"?5000:4000)}};

// ---------- screens ----------
const SCR=[];function S(stop,id,o){SCR.push(Object.assign({stop,id},o))}
function ss(id){return st.ss[id]||(st.ss[id]={})}

// WARM-UP (elicit)
S("warmup","wyr",AF.wyr());
S("warmup","w1",{r(){const s=ss("w1");
 task("<b>Write</b> at least 6 things you'll take with you. Put a comma between them.");
 sc.innerHTML=`<div class="card"><div class="who">Your teacher</div><div class="say">Imagine this: tomorrow you leave home for three days. You'll be far from any shops, and you can carry only one bag. What goes in the bag?</div></div>
 <textarea id="ta" placeholder="e.g. my phone, ...">${esc(s.t||"")}</textarea><div class="meta" id="cnt" style="height:20px;margin-top:6px"></div>`;
 const ta=$("#ta"),upd=()=>{s.t=ta.value;const L=parseList(ta.value);$("#cnt").textContent=`${L.length} thing${L.length===1?"":"s"}`;next(L.length>=6);if(L.length>=6){st.words=L;save()}};ta.oninput=upd;upd()}});
S("warmup","w2",{r(){const s=ss("w2");s.p=s.p||[];
 task("<b>Tap</b> the 3 things you need most.");
 sc.innerHTML=`<div class="card"><div class="who">Your teacher</div><div class="say">The bag is heavy. Only three things can stay. Which ones?</div></div><div class="chips">${st.words.map(w=>`<button class="chip ${s.p.includes(w)?"sel":""}" data-w="${esc(w)}">${esc(w)}</button>`).join("")}</div>`;
 sc.querySelector(".chips").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;sfx.tap();const w=b.dataset.w;
  if(s.p.includes(w))s.p=s.p.filter(x=>x!==w);else if(s.p.length<3)s.p.push(w);
  sc.querySelectorAll(".chip").forEach(c=>c.classList.toggle("sel",s.p.includes(c.dataset.w)));st.picks=s.p;save();next(s.p.length===3)};next(s.p.length===3)}});
function askFor(w){const t=tagOf(w);
 if(/ of /.test(w)){const [u,n]=w.split(" of ");const uu=/s$/.test(u)?u:plural(u);return `How many ${uu} of ${n} are you taking? Is that enough for three days?`}
 if(t==="c"){const b=base(w);return `How many ${plural(b)} are you taking? Is that enough for three days?`}
 if(t==="u"||t==="b")return `How much ${base(w)} are you taking? Is that enough for three days?`;  // recast: "waters" -> "water"
 return `Tell me more about the ${w}. Why do you need it?`}
S("warmup","w3",{r(){const s=ss("w3");s.a=s.a||[];
 task("<b>Answer</b> each question. Write one or two sentences. Any answer is fine.");
 const draw=()=>{let h=`<div class="chat">`;st.picks.forEach((w,i)=>{if(i<=s.a.length)h+=`<div class="bub ai">${esc(askFor(w))}</div>`;if(s.a[i])h+=`<div class="bub me">${esc(s.a[i])}</div>`});
  if(s.a.length>=st.picks.length)h+=`<div class="bub ai">Thanks! That's a smart bag. Now let's visit some people who lost almost everything.</div>`;
  h+=`</div>`;if(s.a.length<st.picks.length)h+=`<div class="row"><input type="text" id="in" placeholder="Your answer" enterkeyhint="send"><button class="fbtn pri" id="send">Send</button></div>`;
  sc.innerHTML=h;const i=$("#in");if(i){$("#send").onclick=()=>{if(i.value.trim().split(/\s+/).length<2){fb("Write a little more, please.","info");return}fb("");i.blur();s.a.push(i.value.trim());save();draw()};i.onkeydown=e=>{if(e.key==="Enter")$("#send").click()}}
  sc.scrollTop=sc.scrollHeight;next(s.a.length>=st.picks.length)};draw()}});
S("warmup","w4",{r(){const s=ss("w4");
 task("<b>Play</b> both lines. Then <b>write</b> one sentence: what should the survivors do now?");
 sc.innerHTML=`<div class="slide"><div class="vis"><img src="img/p1_camp.jpg" alt=""></div></div>${clipCard("e5_201")}${clipCard("e5_107")}<textarea id="ta" style="height:96px" placeholder="I think they should ...">${esc(s.t||"")}</textarea>`;
 const ta=$("#ta"),u=()=>{s.t=ta.value;save();next(ta.value.trim().split(/\s+/).length>=3)};ta.oninput=u;u()}});

// personal sort (the learner's words shape board line 1)
S("p1","p1sort",{r(){const s=ss("p1sort");
 const mine=st.words.slice(0,8);const pool=[...mine];for(const w of ISLAND_WORDS){if(pool.length>=10)break;if(!pool.includes(w))pool.push(w)}
 s.pool=s.pool||pool;s.sel=null;
 task("<b>Sort</b> the words. Tap a word, then tap a box. <b>Orange</b> words are your own.");
 const draw=()=>{
  sc.innerHTML=`<div class="chips">${s.pool.map(w=>`<button class="chip ${st.sorted[w]?"done":""} ${s.sel===w?"sel":""}" data-w="${esc(w)}" style="${mine.includes(w)?"color:#b04a0c":""}">${esc(w)}</button>`).join("")}</div>
  <div class="crates"><div class="crate" data-b="c"><h4>we count it</h4>${s.pool.filter(w=>st.sorted[w]==="c").map(w=>`<span class="chip" style="display:inline-flex;align-items:center;margin:2px;height:30px;font-size:13px">${esc(w)}</span>`).join("")}</div>
  <div class="crate" data-b="u"><h4>we don't count it</h4>${s.pool.filter(w=>st.sorted[w]==="u").map(w=>`<span class="chip" style="display:inline-flex;align-items:center;margin:2px;height:30px;font-size:13px">${esc(w)}</span>`).join("")}</div></div>`;
  sc.querySelector(".chips").onclick=e=>{const b=e.target.closest(".chip");if(!b||st.sorted[b.dataset.w])return;sfx.tap();s.sel=b.dataset.w;draw()};
  sc.querySelectorAll(".crate").forEach(bn=>bn.onclick=()=>{if(!s.sel)return;const w=s.sel,t=tagOf(w),b=bn.dataset.b;
   if(t==="?"||t==="b"){st.sorted[w]=b;sfx.ok();fb(t==="b"?`Good. "${w}" can be both!`:"Okay.","ok")}
   else if(t===b){st.sorted[w]=b;sfx.ok();fb("Correct.","ok")}
   else{sfx.bad();fb(`Not quite. Can you say "two ${base(w)}s"?`,"bad");s.sel=null;draw();return}
   s.sel=null;save();draw()});
  next(s.pool.every(w=>st.sorted[w]))};draw()}});

// presentation player
function pres(pid){return {r(){const s=ss("pr_"+pid);s.k=s.k||0;s.max=s.max||0;const P=PRES[pid];
 const draw=(auto)=>{const sl=P[s.k];let vis="";
  if(sl.img)vis=`<div class="vis"><img src="${sl.img}" alt="">${sl.credit?`<span class="credit">${sl.credit}</span>`:""}</div>`;
  else if(sl.emoji)vis=`<div class="vis"><div class="emo">${emo(sl.emoji)}</div></div>`;
  else if(sl.clip)vis=`<div class="vis clips n${sl.clip.length}">${sl.clip.map(id=>clipCard(id)).join("")}</div>`;
  else if(sl.pairs)vis=`<div class="vis pairs">${sl.pairs.map(p=>`<div class="pair"><span class="pi">${emo(p[0])}</span><span class="pt">= ${esc(p[1])}</span></div>`).join("")}</div>`;
  else if(sl.board){unlock(sl.board);vis=`<div class="vis boardv">${bsec(BOARD.find(b=>b.id===sl.board),false)}</div>`}
  sc.innerHTML=`<div class="slide"><div>${vis}</div><div class="cap">${esc(sl.t)}</div><div class="vtx" id="vtx">${esc(sl.v)}</div>
  <div class="sctl"><button id="sp" ${s.k?"":"style=visibility:hidden"}>‹</button><div class="tl"><button class="txt" id="txt" aria-label="Show the words">Aa</button></div><button class="spk" id="say">🔊</button><div class="dots">${P.map((_,i)=>`<i class="${i===s.k?"on":""}"></i>`).join("")}</div><button id="sn" ${s.k<P.length-1?"":"style=visibility:hidden"}>›</button></div></div>
  ${sl.board?`<div class="card"><div class="say">This line is now on your board. Tap <b>Board</b> any time, and tap <b>?</b> for help.</div></div>`:""}`;
  $("#say").onclick=()=>speak(sl.v,$("#say"));$("#txt").onclick=()=>{const on=$(".slide").classList.toggle("txon");$("#txt").classList.toggle("on",on)};
  $("#sp").onclick=()=>{s.k--;save();draw(true)};$("#sn").onclick=()=>{s.k++;s.max=Math.max(s.max,s.k);save();draw(true)};
  if(auto)speak(sl.v,$("#say"));next(s.max>=P.length-1)};
 task("<b>Listen</b> to your teacher. Tap <b>›</b> for the next picture. Tap 🔊 to hear it again.");
 draw(true)}}}

// practice set: first 5, then "More"
let pcHold=-1;
function practice(pid,tk,act){return {act,r(){const s=ss("pc_"+pid);s.res=s.res||{};const L=PRAC[pid];
 task(tk||`<b>Do</b> the first 5 practices. Tap <b>Why?</b> after an answer to see the reason. More practice is in your Practice unit after the lesson.`);
 const drawAll=()=>{const n=Math.min(5,L.length);let h=act?actHead(act):"";for(let i=0;i<n;i++)h+=`<div class="pc" id="pc${i}"></div>`;
  sc.innerHTML=h;bindSkip();for(let i=0;i<n;i++)drawItem(i);
  check()};
 const check=()=>{if(pcHold>=0){next(false);return}const done5=[...Array(Math.min(5,L.length)).keys()].every(i=>s.res[i]&&s.res[i].done);
  const errs=Object.values(s.res).reduce((a,r)=>a+(r.miss||0),0);
  next(done5)};
 const drawItem=i=>{const it=L[i],r=s.res[i]||(s.res[i]={}),el=$("#pc"+i),seed=st.seed+i*97+pid.length*13;
  const head=`<div class="pch"><span>${i+1} / ${L.length}</span><span>${{sort:"🧺 Sort",listen:"🎧 Listen",choose:"✏️ Choose",pic:"🖼 Picture",odd:"🔍 Odd one out",tiles:"🧩 Build it",card:"🃏 Card",trap:it.who?"🚨 Grammar Police":"🪤 Trap detector",unit:"📦 Unit"}[it.type]}</span></div>`+(it.who?`<div class="meta" style="margin-bottom:4px">${WHO[it.who][1]} ${esc(it.note)} · <span style="color:var(--bad)">spot the error</span></div>`:"");
  const foot=`<div class="pf"><span class="pill ${r.done?(r.miss?"info":"ok"):""}">${r.done?(r.miss?"Got it now":"Correct"):""}</span><button class="why ${r.done?"on":""}">Why?</button></div><div class="whybox"><div>${esc(it.why)}</div><button class="spk2" data-say="${esc(it.why)}">🔊</button></div>`;
  let body="";
  const optsHTML=(opts,cls="opts2")=>{const O=shuf(opts,seed);return {O,h:`<div class="${O.length===2?"opts2":O.length===4?"opts4":"opts3"}" style="${O.length===3?"grid-template-rows:repeat(3,48px)":""}">${O.map(o=>{let c="opt";if(r.done&&it.a.includes(o))c+=" ok";else if((r.bad||[]).includes(o))c+=" bad";else if(r.done)c+=" dim";return `<button class="${c}" data-o="${esc(o)}">${esc(o)}</button>`}).join("")}</div>`}};
  const fill=q=>{const ans=r.done?(r.pick&&it.a.includes(r.pick)?r.pick:it.a[0]):"";return hl(q).replace("___",`<span class="gap">${ans?esc(/^___/.test(q)?cap(ans):ans):"&nbsp;"}</span>`)};
  if(["choose","listen","pic","card","unit"].includes(it.type)){
   let top="";if(it.type==="listen")top=clipCard(it.clip,!r.done);if(it.type==="pic")top=it.img?`<img class="picimg" src="${it.img}">`:`<div class="pic">${emo(it.pic)}</div>`;if(it.type==="unit")top=`<img class="unitimg" src="${it.img}">`;
   const q=it.type==="card"?`<div class="bigcard"><div>${hl(it.s)}</div></div>`:`<div class="pq">${fill(it.q)}</div>`;
   const {h}=optsHTML(it.opts);body=top+q+h;
  }else if(it.type==="odd"){const C=shuf(it.cards.map((c,k)=>[...c,k]),seed);
   body=`<div class="pq">${esc(it.q)}</div><div class="oddg">${C.map(c=>`<button class="oddc ${r.done&&c[2]===it.a?"ok":""} ${(r.bad||[]).includes(c[2])?"bad":""}" data-k="${c[2]}"><span>${c[0]}</span>${esc(c[1])}</button>`).join("")}</div>`;
  }else if(it.type==="sort"){r.placed=r.placed||{};const C=shuf(it.items.map((x,k)=>[...x,k]),seed);
   body=`<div class="pq">${esc(it.q)}</div><div class="sortw">${C.filter(c=>r.placed[c[3]]===undefined).map(c=>`<button class="chip ${r.sel===c[3]?"sel":""}" data-k="${c[3]}"><span>${emo(c[0])}</span>${esc(c[1])}</button>`).join("")}</div>
   <div class="crates">${it.bins.map((b,bi)=>`<div class="crate" data-bin="${bi}"><h4>${esc(b)}</h4>${it.items.map((x,k)=>r.placed[k]===bi?`<span class="w" title="${esc(x[1])}">${emo(x[0])}</span>`:"").join("")}</div>`).join("")}</div>`;
  }else if(it.type==="tiles"){r.seq=r.seq||[];const all=shuf([...it.tiles,...(it.extra||[])].map((t,k)=>[t,k]),seed);
   body=`<div class="pq">${esc(it.q)}</div><div class="ans">${r.done?it.tiles.map(t=>`<span class="tile">${esc(t)}</span>`).join(""):r.seq.map(k=>`<button class="tile" data-rm="${k}">${esc(all.find(a=>a[1]===k)[0])}</button>`).join("")}</div>
   <div class="tilesrc">${r.done?"":all.map(a=>`<button class="tile ${r.seq.includes(a[1])?"used":""}" data-k="${a[1]}">${esc(a[0])}</button>`).join("")}</div>${r.done?"":`<button class="opt" id="tc${i}" style="width:100%;margin-top:8px">Check</button>`}`;
  }else if(it.type==="trap"){const T=it.s.split(" ");
   body=`<div class="bigcard" style="flex-wrap:wrap">${T.map((w,j)=>{let c=/^[.,!?:;]$/.test(w)?"tok":"tok tap";if(j===it.w&&(r.found||r.done))c="tok bad";if((r.wt||[]).includes(j))c="tok";return `<span class="${c}" data-t="${j}">${esc(w)}</span>`+(j===it.w&&r.done?`<span class="tok fix">${(r.pick||it.a[0])==="(no word)"?"—":esc(r.pick&&it.a.includes(r.pick)?r.pick:it.a[0])}</span>`:"")}).join(" ")}</div>
   <div style="${r.found||r.done?"":"opacity:.35;pointer-events:none"}">${optsHTML(it.fix).h}</div>`;
  }
  if(it.protest&&r.done)body+=`<div class="msg" style="margin-top:8px"><div class="av">${WHO[it.who][1]}</div><div class="bub ai"><div class="nm">${WHO[it.who][0]}</div>${esc(it.protest.t)}</div><button class="spk3" data-say="${esc(it.protest.t)}" data-who="${it.who}">🔊</button></div>`;
  el.innerHTML=head+body+foot;
  const done=(ok,pick)=>{if(ok){r.done=1;r.pick=pick;sfx.ok();if(it.protest){pcHold=i;setTimeout(()=>speak(it.protest.t,null,it.who).then(()=>{pcHold=-1;sc.querySelectorAll(".pc.vhold").forEach(x=>x.classList.remove("vhold"));check()}),250)}}else{r.miss=(r.miss||0)+1;st.errs[pid]=(st.errs[pid]||0)+1;sfx.bad();if(r.miss>=2){r.done=1}}save();drawItem(i);check();if(r.done&&r.miss>=2)el.querySelector(".whybox").classList.add("on");holdAfter()};
  const holdAfter=()=>{if(pcHold<0)return;sc.querySelectorAll(".pc[id^=pc]").forEach(x=>{if(+x.id.slice(2)>pcHold)x.classList.add("vhold")});next(false)};
  el.querySelector(".why").onclick=()=>{const b=el.querySelector(".whybox");const on=!b.classList.contains("on");b.classList.toggle("on",on);if(on)speak(it.why,b.querySelector(".spk2"));else vo.pause()};
  if(r.done)return;
  if(["choose","listen","pic","card","unit"].includes(it.type)||(it.type==="trap"&&r.found)){
   el.querySelectorAll(".opt[data-o]").forEach(b=>b.onclick=()=>{const o=b.dataset.o;if(it.a.includes(o))done(true,o);else{(r.bad=r.bad||[]).push(o);done(false)}})}
  if(it.type==="odd")el.querySelectorAll(".oddc").forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(k===it.a)done(true);else{(r.bad=r.bad||[]).push(k);done(false)}});
  if(it.type==="sort"){el.querySelectorAll(".chip[data-k]").forEach(b=>b.onclick=()=>{sfx.tap();r.sel=+b.dataset.k;drawItem(i)});
   el.querySelectorAll(".crate").forEach(c=>c.onclick=()=>{if(r.sel===undefined||r.sel===null)return;const k=r.sel,bi=+c.dataset.bin;
    if(it.items[k][2]===bi){r.placed[k]=bi;r.sel=null;sfx.ok();if(Object.keys(r.placed).length===it.items.length){r.done=1;sfx.win()}save();drawItem(i);check()}
    else{r.miss=(r.miss||0)+1;st.errs[pid]=(st.errs[pid]||0)+1;r.sel=null;sfx.bad();save();drawItem(i)}})}
  if(it.type==="tiles"){el.querySelectorAll(".tilesrc .tile").forEach(b=>b.onclick=()=>{sfx.tap();r.seq.push(+b.dataset.k);drawItem(i)});
   el.querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>{r.seq=r.seq.filter(k=>k!==+b.dataset.rm);drawItem(i)});
   const all=[...it.tiles,...(it.extra||[])];
   $("#tc"+i).onclick=()=>{const said=r.seq.map(k=>all[k]).join(" ");if(said===it.tiles.join(" "))done(true);else{r.seq=[];done(false)}}}
  if(it.type==="trap"&&!r.found)el.querySelectorAll(".tok[data-t]").forEach(t=>t.onclick=()=>{const j=+t.dataset.t;if(j===it.w){r.found=1;if(it.who)siren();else sfx.ok();save();drawItem(i)}else{(r.wt=r.wt||[]).push(j);r.miss=(r.miss||0)+1;sfx.bad();save();drawItem(i)}});
 };
 drawAll()}}}

// memory match (teaches units before practice)
S("p1","pr_p1",pres("p1"));S("p1","pc_p1",practice("p1"));S("p1","odd",AF.odd());
S("p2","pr_p2",pres("p2"));S("p2","pc_p2",practice("p2"));
S("p3","pr_p3",pres("p3"));S("p3","pc_p3",practice("p3"));
S("p4","pr_p4",pres("p4"));S("p4","pc_p4",practice("p4","<b>Cross out</b> the mistake, then <b>choose</b> the correct word. Do all 5."));
S("p4","police",practice("police","<b>Grammar Police!</b> Each message has one written mistake. <b>Tap</b> the wrong word, then <b>tap</b> the fix. Do all 5.","grammar-police"));
S("p5","pr_p5",pres("p5"));
S("p5","pc_p5",practice("p5"));
S("p6","pr_p6",pres("p6"));S("p6","pc_p6",practice("p6"));
// GAME BREAK
function runGame(box,s,onEnd){
 const pool=shuf(["bottle","advice","suitcase","luggage","news","pill","furniture","survivor","equipment","fish","homework","boar","money","tent","information","coin","traffic","knife","research","shell","bread","loaf","weather","wave","evidence","plane","rice","bag","fuel","child"],st.seed+3+(s.round||0));
 const EMO={bottle:"🍾",advice:"💬",suitcase:"🧳",luggage:"🧳🧳",news:"📰",pill:"💊",furniture:"🛋",survivor:"🧍",equipment:"🔧",fish:"🐟",homework:"📚",boar:"🐗",money:"💰",tent:"⛺",information:"ℹ️",coin:"🪙",traffic:"🚗🚗",knife:"🔪",research:"🔬",shell:"🐚",bread:"🍞",loaf:"🍞",weather:"⛅",wave:"🌊",evidence:"🔎",plane:"✈️",rice:"🍚",bag:"👜",fuel:"⛽",child:"🧒"};
 const draw=(w,t,sc_)=>`<div class="game"><div class="gtop"><span>Score ${sc_}</span><span>${t} s</span></div><div class="gword" style="flex-direction:column"><div style="font-size:44px">${emo(EMO[w]||"")}</div>${w}</div><div class="opts2"><button class="opt" data-a="c">we count it</button><button class="opt" data-a="u">we don't count it</button></div></div>`;
 let t=40,score=0,k=0;const tick=()=>{box.innerHTML=draw(pool[k%pool.length],t,score);
  box.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{const w=pool[k%pool.length];const ok=tagOf(w)===b.dataset.a||(w==="fish"&&b.dataset.a==="c");score+=ok?1:0;ok?sfx.ok():sfx.bad();fb(ok?"✓ "+w:`✗ ${w}: ${tagOf(w)==="c"?"we count it":"we don't count it"}`,ok?"ok":"bad");k++;tick()})};
 tick();const iv=setInterval(()=>{t--;if(t<=5&&t>0)tone(880,.05,"triangle",.05);const e=box.querySelector(".gtop span:last-child");if(e)e.textContent=t+" s";if(t<=0){clearInterval(iv);s.round=(s.round||0)+1;sfx.win();fb(`Time! ${score} points.`,"ok");onEnd(score)}},1000)}
// tired: the game opens right now, over the lesson; then back to the same place
function gameNow(){const m=$("#emenu");const s=ss("game");m.classList.remove("hidden");task("Time for a break! For each word, <b>tap</b> “we count it” or “we don't count it”. 40 seconds.");
 m.innerHTML=`<div class="game"><div class="gtop"><span>Break</span><span>40 s</span></div><div class="gword">🎮 Game break</div><div class="opts2"><button class="opt" id="gs2">Start</button><button class="opt" id="gx2">Not now</button></div></div>`;
 const back=()=>{m.classList.add("hidden");fb("");SCR[st.idx].r()};
 $("#gx2").onclick=back;$("#gs2").onclick=()=>runGame(m,s,score=>{m.innerHTML=`<div class="game"><div class="gtop"><span>Score ${score}</span><span>0 s</span></div><div class="gword">🏆 ${score} points</div><div class="opts2"><button class="opt" id="gb2">Back to the lesson</button><button class="opt" id="ga2">Play again</button></div></div>`;$("#gb2").onclick=back;$("#ga2").onclick=gameNow})}
S("p7","pr_p7",pres("p7"));S("p7","pc_p7",practice("p7"));

// FREER + PRODUCTION: library activities (acts.js)
S("story","seq",AF.seq());S("culprit","culprit",AF.culprit());
S("complain","complain",AF.complain());

// YOUR TURN
S("yourturn","y1",{r(){const s=ss("y1");
 task("Write about <b>your</b> bag: 4 sentences or more. <b>Use the words below</b> (from your list) and the 4 things in the checklist. Then press <b>Check</b>.");
 const req=[["much or many",/\b(much|many)\b/i],["a few or a little",/\b(a few|a little)\b/i],["a unit + of (a bottle of …)",/\b(bottles?|pieces?|bags?|cups?|cans?|loa(f|ves)|slices?|bars?|packs?|boxes?|pairs?|tubes?) of\b/i],["a trap word (advice, information, luggage …)",/\b(advice|information|luggage|baggage|furniture|equipment|news|money|homework|knowledge)\b/i]];
 const draw=()=>{const t=s.t||"";sc.innerHTML=`<div class="chips" style="margin-bottom:12px">${st.words.slice(0,8).map(w=>`<span class="chip" style="display:inline-flex;align-items:center">${esc(w)}</span>`).join("")}</div>
  <textarea id="ta" placeholder="For my three days, I'm taking ...">${esc(t)}</textarea>
  <div class="ticks" id="tk"></div><div class="card" id="res" style="min-height:72px;margin-top:8px">${s.res||'<span class="meta">Your checked text will appear here.</span>'}</div>
  <div class="card"><div class="who">Say it</div><div class="say">Now read your text aloud and record it. Listen back once.</div><div class="rec"><button class="rbtn" id="rb"><i></i></button><button class="pbtn" id="pb" style="visibility:${s.audio?"visible":"hidden"}">▶</button><span class="meta" id="rs">${s.audio?"Recorded. Tap ▶ to listen.":"Tap the red button to record."}</span></div></div>`;
  const ta=$("#ta");const tk=()=>{s.t=ta.value;save();$("#tk").innerHTML=req.map(r=>`<div class="${r[1].test(ta.value)?"y":"n"}">${r[1].test(ta.value)?"✓":"○"} ${r[0]}</div>`).join("");
   const n=(ta.value.match(/[.!?](\s|$)/g)||[]).length;if(!s.checked)next(n>=4&&req.every(r=>r[1].test(ta.value)),"Check",checkIt)};ta.oninput=tk;tk();recUI(s)};
 const checkIt=()=>{$("#ta").blur();const E=check(s.t);s.res=E.length?markup(s.t,E)+`<div class="meta" style="margin-top:8px">${E.map(e=>esc(e.why)).join(" ")}</div>`:esc(s.t)+`<div class="meta" style="margin-top:8px;color:var(--ok)">No mistakes found in this lesson's points.</div>`;
  if(E.length){st.errs.yourturn=(st.errs.yourturn||0)+1;st.mist.push(s.t);sfx.bad()}else sfx.win();s.checked=1;save();draw();next(true);fb(E.length?"Fix the red words, then check again if you like.":"Great writing!",E.length?"bad":"ok")};
 draw();if(s.checked)next(true)}});
let mr=null,chunks=[],blobUrl=null;
function recUI(s){const rb=$("#rb");rb.onclick=async()=>{if(mr&&mr.state==="recording"){mr.stop();return}
 try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});mr=new MediaRecorder(stream);chunks=[];mr.ondataavailable=e=>chunks.push(e.data);
  mr.onstop=()=>{stream.getTracks().forEach(t=>t.stop());blobUrl=URL.createObjectURL(new Blob(chunks,{type:mr.mimeType}));s.audio=1;save();rb.classList.remove("on");$("#pb").style.visibility="visible";$("#rs").textContent="Recorded. Tap ▶ to listen."};
  mr.start();rb.classList.add("on");$("#rs").textContent="Recording … tap again to stop."}catch(e){$("#rs").textContent="The microphone is not available here."}};
 $("#pb").onclick=()=>{if(blobUrl){au.src=blobUrl;au.play()}}}

// MINI PROJECT (internet + AI)
S("project","pj",{r(){const s=ss("pj");
 task("<b>Choose</b> one mini project. Do it now or later today. Then <b>send</b> it to your AI teacher.");
 const P=[["🛒","Real basket","Open a real online supermarket. Fill a basket for your 3-day trip. Budget: 40 dollars. Then write your list with units and prices: a bag of rice, 2 dollars …","Screenshot of your basket + your list (8 lines)."],
  ["🎨","Survival poster","Ask an AI image app for a poster: “Island survival kit”. Then write the poster text: 5 lines with how much, how many, a few, a little.","Your poster + the 5 lines."],
  ["👨‍🍳","AI chef","Tell an AI chat what's in your kitchen. Ask for one recipe. Then rewrite the ingredients with units (a cup of …, two slices of …).","The recipe ingredients in your words."]];
 sc.innerHTML=P.map((p,i)=>`<div class="pc proj ${s.pick===i?"new":""}" data-p="${i}" style="${s.pick===i?"box-shadow:0 0 0 2px var(--acc)":""}"><div class="pq">${p[0]} ${p[1]}</div><div class="say">${esc(p[2])}</div><div class="meta" style="margin-top:6px">You send: ${esc(p[3])}</div></div>`).join("")+
  `<div class="card"><div class="who">Send to your AI teacher</div><textarea id="pt" style="height:96px" placeholder="Paste or write your work here">${esc(s.t||"")}</textarea><input type="file" id="pf" accept="image/*,audio/*,video/*,.txt,.pdf,.doc,.docx,.rtf,.pages" style="margin-top:8px;font-size:13px"><div id="pimg"></div></div>`;
 sc.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{s.pick=+b.dataset.p;save();sfx.tap();SCR[st.idx].r()});
 const ready=()=>next(s.pick!==undefined||!!(s.t&&s.t.trim())||!!s.file);
 $("#pt").oninput=e=>{s.t=e.target.value;save();ready()};
 $("#pf").onchange=e=>{const f=e.target.files[0];if(!f)return;s.file=f.name;save();const u=URL.createObjectURL(f);
  $("#pimg").innerHTML=/^image/.test(f.type)?`<img src="${u}" style="width:100%;border-radius:10px;margin-top:8px">`:/^audio/.test(f.type)?`<audio controls src="${u}" style="width:100%;margin-top:8px"></audio>`:/^video/.test(f.type)?`<video controls playsinline src="${u}" style="width:100%;border-radius:10px;margin-top:8px"></video>`:`<div class="meta" style="margin-top:8px">📄 ${esc(f.name)} is attached.</div>`;
  fb("Sent to your AI teacher. Press Next.","ok");sfx.ok();ready()};
 ready()}});

// CHECK
S("check","q",{r(){const s=ss("q");if(!s.res){s.res=[];s.k=0}
 const draw=()=>{fb("");
  if(s.k>=QUIZ.length){const cats={};QUIZ.forEach((q,i)=>{const c=q[3];cats[c]=cats[c]||[0,0];cats[c][1]++;if(s.res[i]===q[1][q[2]])cats[c][0]++});
   const tot=QUIZ.filter((q,i)=>s.res[i]===q[1][q[2]]).length;st.quiz={tot,cats};save();if(tot>=10)sfx.win();
   task(tot>=10?"<b>Passed!</b> Read your result. Then press Next.":"Read your result. Your weak parts go into your after-class work.");
   sc.innerHTML=`<div class="card"><div class="score">${tot} / ${QUIZ.length}</div><div class="bar"><i style="width:${tot/QUIZ.length*100}%"></i></div></div>`+Object.entries(cats).map(([c,v])=>`<div class="card" style="padding:10px 12px"><div style="display:flex;justify-content:space-between;font-size:13px"><span>${c}</span><span>${v[0]} / ${v[1]}</span></div><div class="bar"><i style="width:${v[0]/v[1]*100}%"></i></div></div>`).join("");
   next(true);return}
  const q=QUIZ[s.k];task("<b>Tap</b> the answer. One try only. No help in this part.");const O=shuf(q[1],st.seed+s.k*31);
  sc.innerHTML=`<div class="item"><div class="cnt"><span>Question ${s.k+1} of ${QUIZ.length}</span><span>Check</span></div><div class="sent"><div>${esc(q[0]).replace("___",'<span class="gap">&nbsp;</span>')}</div></div><div class="note"></div></div><div class="opts2">${O.map(o=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
  next(false);sc.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{sfx.tap();s.res[s.k]=b.dataset.o;s.k++;save();draw()})};draw()}});

// AFTER CLASS: personal, creative, podcast series
S("after","hw",{r(){const s=ss("hw");
 const w=st.words.filter(x=>tagOf(x)!=="?");const w1=w[0]||"water";
 const weak=st.quiz?Object.entries(st.quiz.cats).filter(([c,v])=>v[0]<v[1]).map(x=>x[0]):[];
 if(!st.topic){task("Your own podcast continues after every lesson. <b>Choose</b> its topic once. You can change it later.");
  sc.innerHTML=`<div class="card"><div class="who">🎙 Your podcast</div><div class="say">What is your show about?</div></div><div class="topics">${PODCAST_TOPICS.map(t=>`<button class="chip" data-t="${t}">${t}</button>`).join("")}</div>`;
  sc.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{st.topic=b.dataset.t;st.episode=(st.episode||2)+1;save();sfx.ok();SCR[st.idx].r()});next(false);return}
 task("Your work for after class. <b>Do</b> one a day. The podcast is the big one!");
 const H=[["🎙",`Podcast · ${st.topic} show · Episode ${st.episode}`,(st.topic==="My English journey"?`Record 90 seconds (audio or video). Title: “Too much or too many?” Talk about your English journey this week: how much time you studied, how many new words you learned, how much help you needed, and a piece of advice for other learners. Use at least 5 lines from today's board. Your AI teacher sends feedback and makes the cover for this episode.`:`Record 90 seconds (audio or video). Title: “Too much or too many?” Talk about ${st.topic.toLowerCase()} using at least 5 lines from today's board. Your AI teacher sends feedback and makes the cover for this episode.`)],
  ["🕵️","Mission: the missing water",`Sawyer says he didn't steal the water. You're the detective. Write his police report: who had how many bottles, how much water was left, and a piece of advice for the camp. 6 sentences.`],
  ["📸","Real-life hunt",`Take 5 photos at home or in a shop: things you count and things you don't. Add a caption to each: “a few ${/s$/.test(w1)?w1:plural(base(w1))}…”, “a little …”, “a bag of …”.`],
  weak.length||st.mist.length?["🎮","Your mistake game",`A mini-game made from your own mistakes today${weak.length?" ("+weak.join(", ")+")":""}. Beat it twice to unlock the next lesson's bonus.`]:["🎧","Song hunt","Find a song with much or many in it. Send the line and a link. Sing the line once (yes, really!)."]];
 sc.innerHTML=H.map(h=>`<div class="pc proj"><div class="pq">${h[0]} ${esc(h[1])}</div><div class="say">${esc(h[2])}</div></div>`).join("")+`<div class="card"><div class="who">Review</div><div class="say">Short reviews of this lesson come back tomorrow, in 3 days and in 7 days.</div></div>`;
 const puLink=()=>{if(!$("#pulink")){sc.insertAdjacentHTML("beforeend",`<a id="pulink" class="more" href="../pr1/" style="display:flex;align-items:center;justify-content:center;text-decoration:none">Practice unit ready →</a>`)}};
 if(localStorage.getItem("lessonDone:countable")==="1")puLink();
 next(true,"Finish ✓",()=>{localStorage.setItem("lessonDone:countable","1");sfx.win();fb("Lesson complete. Well done!","ok");puLink();const l=$("#pulink");if(l)l.scrollIntoView({block:"end"});next(false,"Done ✓")})}});

// ---------- navigation ----------
function go(d){closeBoard();$("#emenu").classList.add("hidden");au.pause();vo.pause();
 const n=st.idx+d;if(n<0||n>=SCR.length)return;st.idx=n;save();render()}
function render(){const s=SCR[st.idx];fb("");next(false);sc.scrollTop=0;sc.innerHTML="";$("#showme").classList.remove("on");
 $("#back").classList.toggle("inv",st.idx===0);rail();pcHold=-1;s.r();boardBadge();if(st.idx===0&&!$("#fbt").textContent)fb("Hold any word to see its meaning.","info")}
// REVIEW: lesson map (stages, screens, library activity ids) + jump
function lessonMap(){const m=$("#emenu");let h=`<div class="card"><div class="big">Lesson map · Station v3.1</div><div class="meta">Countable &amp; Uncountable · B · about 60–70 min · ${SCR.length} screens · library activities: ${new Set(SCR.filter(x=>x.act).map(x=>x.act)).size}</div></div>`;let g="";
 STOPS.forEach((stp,si)=>{const G=GROUP[stp[0]];if(G!==g){g=G;h+=`<div class="mapg">${esc(G)}</div>`}
  h+=`<div class="pc mapstop"><div class="pq" style="font-size:16px;margin:0 0 6px">${si+1}. ${esc(stp[1])}</div>${SCR.map((x,i)=>x.stop!==stp[0]?"":`<button class="mapscr" data-i="${i}"><span>${esc(x.id)}</span>${x.act?`<b>${esc(ACT[x.act].name)}</b> <code>${esc(x.act)}</code> <i>${esc(ACT[x.act].engine)}</i>`:`<em>${x.id.startsWith("pr_")?"voiced presentation":x.id.startsWith("pc_")?"practice set":"core lesson screen"}</em>`}</button>`).join("")}</div>`});
 h+=`<button class="more" id="mapgo">Start the lesson</button>`;m.innerHTML=h;m.classList.remove("hidden");m.scrollTop=0;
 m.onclick=e=>{if(e.target.closest("#mapgo")){m.classList.add("hidden");return}const b=e.target.closest("[data-i]");if(!b)return;m.classList.add("hidden");if(!st.words.length){st.words=["water","phone","bread","t-shirts","money","medicine","bottles of water","a book"];st.picks=st.words.slice(0,3)}st.idx=+b.dataset.i;save();render()}}
if(Q.has("review")){const d=document.createElement("div");d.className="rv";d.textContent="REVIEW · tap here for the lesson map";document.body.appendChild(d);
 d.onclick=lessonMap;$("#raillbl").onclick=lessonMap}
if(st.idx>=SCR.length)st.idx=0;
$("#energy").textContent={ok:"😊",tired:"😐",stop:"😴"}[st.energy]||"😊";
render();
if(Q.has("review"))lessonMap();
