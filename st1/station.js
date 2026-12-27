// Station engine. One screen at a time; zones never move. English only (Persian banned in-app).
const $=s=>document.querySelector(s);
const Q=new URLSearchParams(location.search);
if(Q.has("reset"))localStorage.removeItem("stB");
const STOPS=[["warmup","Warm-up"],["notice","Notice"],["board","Your board"],["pattern","Much or many?"],["practiceA","Practice A"],["trap","Trap words"],["practiceB","Practice B"],["units","Units"],["practiceC","Practice C"],["both","Both kinds"],["practiceD","Practice D"],["break","Break"],["practiceE","Practice E"],["meeting","Camp meeting"],["yourturn","Your turn"],["check","Check"],["after","After class"]];
const stopIdx=id=>STOPS.findIndex(s=>s[0]===id);
let st=JSON.parse(localStorage.getItem("stB")||"null")||{idx:0,words:[],picks:[],sorted:{},unlocked:[],seen:[],ss:{},energy:"ok",errs:{},extra:{},log:[]};
const save=()=>localStorage.setItem("stB",JSON.stringify(st));
const esc=x=>String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const hl=t=>esc(t).replace(/\[([^\]]+)\]/g,'<span class="o">$1</span>');
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function tagOf(w){w=w.toLowerCase().trim();if(TAG[w])return TAG[w];
 if(/ of /.test(w))return tagOf(w.split(" of ")[0]);
 const s=[w.replace(/ies$/,"y"),w.replace(/es$/,""),w.replace(/s$/,"")];for(const x of s)if(TAG[x])return TAG[x];
 const last=w.split(/[\s-]+/).pop();if(last!==w)return tagOf(last);return "?"}
function plural(w){if(/(s|x|ch|sh)$/.test(w))return w+"es";if(/[^aeiou]y$/.test(w))return w.slice(0,-1)+"ies";return w+"s"}
function parseList(t){return [...new Set(t.split(/[,\n;]+|\band\b/).map(x=>x.toLowerCase().replace(/[.!?]/g,"").trim()
 .replace(/^(a|an|some|my|the|one|two|three|four|five|six|seven|eight|nine|ten|a few|a lot of|lots of|[0-9]+)\s+/,"")
 .replace(/^(bottles?|pieces?|bags?|packs?|boxes?|cans?|cups?|pairs?) of\s+/,"$&").trim()).filter(x=>x&&x.length<28))]}

// ---------- UI helpers (fixed zones) ----------
const sc=$("#sc");
function task(h){const t=$("#ttext");t.innerHTML=h;t.style.fontSize="16px";let f=16;while(t.scrollHeight>t.clientHeight&&f>13){f--;t.style.fontSize=f+"px"}}
function fb(msg,kind){const e=$("#fbt");e.className=msg?kind:"";e.innerHTML=msg||""}
let showFn=null;function showme(fn){showFn=fn;$("#showme").classList.toggle("on",!!fn)}
$("#showme").onclick=()=>showFn&&showFn();
let nextFn=null;
function next(on,label="Next ›",fn=null){const b=$("#next");b.disabled=!on;b.textContent=label;nextFn=fn}
$("#next").onclick=()=>{if(nextFn){const f=nextFn;f();return}go(1)};
$("#back").onclick=()=>go(-1);
function rail(){const cur=stopIdx(SCR[st.idx].stop);$("#segs").style.gridTemplateColumns=`repeat(${STOPS.length},1fr)`;
 $("#segs").innerHTML=STOPS.map((s,i)=>`<i class="${i<cur?"done":i===cur?"cur":""}"></i>`).join("");
 $("#raillbl").innerHTML=`Stop ${cur+1} of ${STOPS.length} · <b>${STOPS[cur][1]}</b>`}
// audio
const au=$("#au");let playingBtn=null;
function clipCard(id){const c=CLIPS[id];return `<div class="clip"><button class="pl" data-clip="${id}">▶</button><div><div class="ep">${c.ep}</div><div class="ln">${hl(c.t)}</div></div></div>`}
sc.addEventListener("click",e=>{const b=e.target.closest("[data-clip]");if(!b)return;
 if(playingBtn===b&&!au.paused){au.pause();return}
 if(playingBtn){playingBtn.classList.remove("playing");playingBtn.textContent="▶"}
 au.src="clips/"+b.dataset.clip+".mp3";au.currentTime=0;au.play();playingBtn=b;b.classList.add("playing");b.textContent="❚❚";
 (st.played||(st.played={}))[b.dataset.clip]=1});
au.onended=au.onpause=()=>{if(playingBtn){playingBtn.classList.remove("playing");playingBtn.textContent="▶"}};

// ---------- Board ----------
function unlock(id){if(!st.unlocked.includes(id)){st.unlocked.push(id);st.newSec=id;save()}}
function boardHTML(){return BOARD.map(s=>{const on=st.unlocked.includes(s.id);
 if(!on)return `<div class="bsec locked"><h3>${s.h}</h3><div class="bhint">Later in this lesson.</div></div>`;
 let rows=s.rows||[];
 if(s.id==="count"){const c=Object.entries(st.sorted).filter(x=>x[1]==="c").map(x=>x[0]),u=Object.entries(st.sorted).filter(x=>x[1]==="u").map(x=>x[0]);
  rows=[["Your words",`count: ${c.join(" · ")||"—"}`],["",`don't count: ${u.join(" · ")||"—"}`],...rows]}
 return `<div class="bsec ${st.newSec===s.id?"new":""}"><h3>${s.h}</h3>${rows.map(r=>`<div class="brow"><b>${r[0]}</b><span>${esc(r[1])}</span></div>`).join("")}</div>`}).join("")}
$("#boardbtn").onclick=()=>{const b=$("#board");const open=b.classList.contains("hidden");
 if(open){$("#bd").innerHTML=boardHTML();b.classList.remove("hidden");$("#boardbtn").textContent="Close"}
 else{b.classList.add("hidden");$("#boardbtn").textContent="Board";st.newSec=null;save()}};
function closeBoard(){$("#board").classList.add("hidden");$("#boardbtn").textContent="Board"}

// ---------- Energy ----------
$("#energy").onclick=()=>{const m=$("#emenu");if(!m.classList.contains("hidden")){m.classList.add("hidden");return}
 m.innerHTML=`<div class="card"><div class="who">Check-in</div><div class="say">How do you feel right now?</div></div>
 <div class="opts3"><button class="opt" data-e="ok">😊 I'm fine. Keep going.</button><button class="opt" data-e="tired">😐 A bit tired.</button><button class="opt" data-e="stop">😴 Very tired.</button></div><div id="emsg" class="card" style="margin-top:12px;min-height:72px"></div>`;
 m.classList.remove("hidden");
 m.onclick=e=>{const b=e.target.closest("[data-e]");if(!b)return;st.energy=b.dataset.e;save();$("#energy").textContent={ok:"😊",tired:"😐",stop:"😴"}[st.energy];
  const msg={ok:"Great. Let's keep going.",tired:"Okay, slower now: fewer extra items, and a short game comes next.",stop:"No problem. Everything is saved. Come back later and you'll start right here."}[st.energy];
  $("#emsg").innerHTML=`<div class="say">${msg}</div>`;
  if(st.energy==="tired"&&!st.gameNow){st.gameNow=1;const gi=SCR.findIndex(s=>s.id==="game");if(gi>st.idx+1){const g=SCR.splice(gi,1)[0];SCR.splice(st.idx+1,0,g);st.movedGame=st.idx+1}save()}
  setTimeout(()=>m.classList.add("hidden"),st.energy==="stop"?2600:1600)}};

// ---------- Screen builders ----------
const SCR=[];
function S(stop,id,o){SCR.push(Object.assign({stop,id},o))}
function ss(id){return st.ss[id]||(st.ss[id]={})}

// WARM-UP (elicit: the topic is never named)
S("warmup","w1",{r(){const s=ss("w1");
 task("<b>Write</b> at least 6 things you'll take with you. Put a comma between them.");
 sc.innerHTML=`<div class="card"><div class="who">Your teacher</div><div class="say">Imagine this: tomorrow you leave home for three days. You'll be far from any shops, and you can carry only one bag. What goes in the bag?</div></div>
 <textarea id="ta" placeholder="e.g. my phone, ...">${esc(s.t||"")}</textarea><div class="meta" id="cnt" style="height:20px;margin-top:6px"></div>`;
 const ta=$("#ta"),upd=()=>{s.t=ta.value;const L=parseList(ta.value);$("#cnt").textContent=`${L.length} thing${L.length===1?"":"s"}`;next(L.length>=6);if(L.length>=6){st.words=L;save()}};ta.oninput=upd;upd()}});
S("warmup","w2",{r(){const s=ss("w2");s.p=s.p||[];
 task("<b>Tap</b> the 3 things you need most.");
 sc.innerHTML=`<div class="card"><div class="who">Your teacher</div><div class="say">The bag is heavy. Only three things can stay. Which ones?</div></div><div class="chips">${st.words.map(w=>`<button class="chip ${s.p.includes(w)?"sel":""}" data-w="${esc(w)}">${esc(w)}</button>`).join("")}</div>`;
 sc.querySelector(".chips").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;const w=b.dataset.w;
  if(s.p.includes(w))s.p=s.p.filter(x=>x!==w);else if(s.p.length<3)s.p.push(w);
  sc.querySelectorAll(".chip").forEach(c=>c.classList.toggle("sel",s.p.includes(c.dataset.w)));st.picks=s.p;save();next(s.p.length===3)};
 next(s.p.length===3)}});
function askFor(w){const t=tagOf(w);
 if(t==="c")return `How many ${/s$/.test(w)?w:plural(w)} are you taking? Is that enough for three days?`;
 if(t==="u")return `How much ${w} are you taking? Is that enough for three days?`;
 if(t==="b")return `How much ${w} are you taking? Is that enough for three days?`;
 return `Tell me more about the ${w}. Why do you need it?`}
S("warmup","w3",{r(){const s=ss("w3");s.a=s.a||[];
 task("<b>Answer</b> each question. Write one or two sentences. Any answer is fine.");
 const draw=()=>{let h=`<div class="chat">`;st.picks.forEach((w,i)=>{if(i<=s.a.length)h+=`<div class="bub ai">${esc(askFor(w))}</div>`;if(s.a[i])h+=`<div class="bub me">${esc(s.a[i])}</div>`});
  if(s.a.length>=st.picks.length)h+=`<div class="bub ai">Thanks! That's a smart bag. Now let's visit some people who lost almost everything.</div>`;
  h+=`</div>`;if(s.a.length<st.picks.length)h+=`<div class="row"><input type="text" id="in" placeholder="Your answer"><button class="fbtn pri" id="send">Send</button></div>`;
  sc.innerHTML=h;const i=$("#in");if(i){$("#send").onclick=()=>{if(i.value.trim().split(/\s+/).length<2){fb("Write a little more, please.","info");return}fb("");s.a.push(i.value.trim());save();draw()};i.onkeydown=e=>{if(e.key==="Enter")$("#send").click()}}
  sc.scrollTop=sc.scrollHeight;next(s.a.length>=st.picks.length)};draw()}});
S("warmup","w4",{r(){const s=ss("w4");
 task("<b>Play</b> both lines. Then <b>write</b> one sentence: what should the survivors do now?");
 sc.innerHTML=`<div class="card"><div class="say">On the island there are 47 survivors and one big problem.</div></div>${clipCard("e5_201")}${clipCard("e5_107")}<textarea id="ta" style="height:96px" placeholder="I think they should ...">${esc(s.t||"")}</textarea>`;
 const ta=$("#ta"),u=()=>{s.t=ta.value;save();next(ta.value.trim().split(/\s+/).length>=3)};ta.oninput=u;u()}});

// NOTICE (flood of film lines)
const NOTICE=[["e5_283","c"],["e5_287","u"],["e5_77","c"],["e2_137","u"],["e3_137","u"],["e4_177","c"],["e3_134","u"],["e5_107","c"],["e3_196","c"],["e4_44","u"]];
function classifyList(sid,list,labels,done){const s=ss(sid);s.a=s.a||{};
 sc.innerHTML=list.map(([id,ans],k)=>`${clipCard(id)}<div class="clipq" data-k="${k}">${labels.map((l,j)=>`<button class="opt" data-j="${j}">${l}</button>`).join("")}</div>`).join("");
 const paint=()=>{list.forEach(([id,ans],k)=>{const row=sc.querySelector(`.clipq[data-k="${k}"]`);const r=s.a[k];
   row.querySelectorAll(".opt").forEach((b,j)=>{b.className="opt";if(!r)return;if(r.ok!==undefined&&j===r.ok)b.classList.add("ok");(r.bad||[]).includes(j)&&b.classList.add("bad")})});
  const all=list.every((_,k)=>s.a[k]&&s.a[k].ok!==undefined);next(all);if(all&&done)done()};
 sc.onclick2=null;
 sc.querySelectorAll(".clipq").forEach(row=>row.onclick=e=>{const b=e.target.closest(".opt");if(!b)return;const k=+row.dataset.k,j=+b.dataset.j,ans=list[k][1];
  const r=s.a[k]||(s.a[k]={bad:[]});if(r.ok!==undefined)return;const want=labels.length===2?(ans==="c"?0:1):ans;
  if(j===want){r.ok=j;fb(list[k][2]||"Correct.","ok")}else{r.bad.push(j);fb("Not this one. Listen again.","bad");if(r.bad.length>=1&&labels.length===2){r.ok=want}}
  save();paint()});
 paint()}
S("notice","n1",{r(){task("<b>Play</b> each line. Can you count the orange thing? <b>Tap</b> your answer.");
 classifyList("n1",NOTICE.map(x=>x[0]==="e4_177"?[...x,"Yes! One fish, two fish: no -s."]:x),["we count it","we don't count it"])}});

// YOUR BOARD (the learner's own words shape the board)
S("board","b1",{r(){const s=ss("b1");
 const mine=st.words.slice(0,8);const pool=[...mine];for(const w of ISLAND_WORDS){if(pool.length>=10)break;if(!pool.includes(w))pool.push(w)}
 s.pool=s.pool||pool;s.sel=null;
 task("<b>Sort</b> the words. Tap a word, then tap a box. <b>Orange</b> words are your own.");
 const draw=()=>{const left=s.pool.filter(w=>!st.sorted[w]);
  sc.innerHTML=`<div class="chips">${s.pool.map(w=>`<button class="chip ${st.sorted[w]?"done":""} ${s.sel===w?"sel":""}" data-w="${esc(w)}" style="${mine.includes(w)?"color:#b04a0c":""}">${esc(w)}</button>`).join("")}</div>
  <div class="bins"><div class="bin" data-b="c"><h4>WE COUNT IT</h4>${s.pool.filter(w=>st.sorted[w]==="c").map(w=>`<span class="w ${mine.includes(w)?"mine":""}">${esc(w)}</span>`).join("")}</div>
  <div class="bin" data-b="u"><h4>WE DON'T COUNT IT</h4>${s.pool.filter(w=>st.sorted[w]==="u").map(w=>`<span class="w ${mine.includes(w)?"mine":""}">${esc(w)}</span>`).join("")}</div></div>`;
  sc.querySelector(".chips").onclick=e=>{const b=e.target.closest(".chip");if(!b||st.sorted[b.dataset.w])return;s.sel=b.dataset.w;draw()};
  sc.querySelectorAll(".bin").forEach(bn=>bn.onclick=()=>{if(!s.sel)return;const w=s.sel,t=tagOf(w),b=bn.dataset.b;
   if(t==="?"){st.sorted[w]=b;fb(`Okay. I'll check "${w}" with you later.`,"info")}
   else if(t==="b"){st.sorted[w]=b;fb(`Good. "${w}" can be both! You'll see why soon.`,"ok")}
   else if(t===b){st.sorted[w]=b;fb("Correct.","ok")}
   else{fb(`Not quite. Think: can you say "two ${w.replace(/s$/,"")}s"?`,"bad");s.sel=null;draw();return}
   s.sel=null;save();draw()});
  const done=s.pool.every(w=>st.sorted[w]);if(done)unlock("count");next(done)};draw()}});
S("board","b2",{r(){const s=ss("b2");
 task("<b>Read</b> your board. Then <b>tap</b> the answer: what can COUNT words do?");
 sc.innerHTML=`<div class="bsec"><h3>1 · Count it or not?</h3>${boardHTML().match(/<div class="brow">.*?<\/div>/g).slice(0,2).join("")}</div>
 <div class="opts3"><button class="opt" data-j="0">They can take a or an, and -s.</button><button class="opt" data-j="1">They always start with "the".</button><button class="opt" data-j="2">They are always food.</button></div>`;
 optOnce(s,0,"Yes. Count words: a bottle, two bottles. The board has two new lines.",()=>{st.newSec="count";save()})}});
function optOnce(s,want,okmsg,cb){const opts=[...sc.querySelectorAll(".opt[data-j]")];
 const paint=()=>{opts.forEach(b=>{const j=+b.dataset.j;b.className="opt"+(s.ok===j?" ok":"")+((s.bad||[]).includes(j)?" bad":"")});next(s.ok!==undefined)};
 opts.forEach(b=>b.onclick=()=>{if(s.ok!==undefined)return;const j=+b.dataset.j;const W=[].concat(want);
  if(W.includes(j)){s.ok=j;fb(okmsg,"ok");cb&&cb()}else{(s.bad=s.bad||[]).push(j);fb("Not this one. Try again.","bad")}save();paint()});
 showme(()=>{if(s.ok===undefined){s.ok=[].concat(want)[0];fb(okmsg,"info");cb&&cb();save();paint()}});paint()}

// PATTERN: much / many / few / little
const PATTERN=[["e2_341","u","much + time: we don't count time here."],["e3_196","c","many + pills: one pill, two pills."],["e3_197","c","many (pills)."],["e1_220","c","many + bodies."],["e5_114","u","little (water): we don't count water."],["e5_241","u","much (food and water)."],["e1_55","u","a little + help."]];
S("pattern","p1",{r(){task("<b>Play</b> each line. What does the orange word talk about? <b>Tap</b>: something we count, or not?");
 classifyList("p1",PATTERN,["we count it","we don't count it"])}});
S("pattern","p2",{r(){const s=ss("p2");s.x=s.x||{};
 task("<b>Finish</b> the two rules. Tap one answer in each box.");
 sc.innerHTML=`<div class="card"><div class="big"><b>many</b> and <b>a few</b> go with …</div></div><div class="opts2" data-q="0"><button class="opt" data-j="0">we count it</button><button class="opt" data-j="1">we don't count it</button></div>
 <div class="card" style="margin-top:16px"><div class="big"><b>much</b> and <b>a little</b> go with …</div></div><div class="opts2" data-q="1"><button class="opt" data-j="0">we count it</button><button class="opt" data-j="1">we don't count it</button></div>`;
 const want=[0,1];const paint=()=>{sc.querySelectorAll(".opts2").forEach(g=>{const q=+g.dataset.q,r=s.x[q]||{};g.querySelectorAll(".opt").forEach(b=>{const j=+b.dataset.j;b.className="opt"+(r.ok===j?" ok":"")+((r.bad||[]).includes(j)?" bad":"")})});
  const d=s.x[0]?.ok!==undefined&&s.x[1]?.ok!==undefined;if(d)unlock("little");next(d)};
 sc.querySelectorAll(".opts2").forEach(g=>g.onclick=e=>{const b=e.target.closest(".opt");if(!b)return;const q=+g.dataset.q,j=+b.dataset.j,r=s.x[q]||(s.x[q]={bad:[]});if(r.ok!==undefined)return;
  if(j===want[q]){r.ok=j;fb(q?"Right: much water, a little help. Line 2 is on the board now.":"Right: many pills, a few contractions.","ok")}else{r.bad.push(j);fb("Listen again to the lines and try once more.","bad")}save();paint()});paint()}});
S("pattern","p3",{r(){const s=ss("p3");
 task("<b>Open</b> the board and read the line “Bad news”. Then <b>tap</b> the sentence that is bad news.");
 sc.innerHTML=`${clipCard("e5_114")}<div class="opts3"><button class="opt" data-j="0">We have a little water. Let's share it.</button><button class="opt" data-j="1">We have little water. We're in trouble.</button><button class="opt" data-j="2">We have a lot of water.</button></div>`;
 optOnce(s,1,"Yes. little = not enough. a little = some. “How little is left” is bad news.")}});

// generic drill player
function drill(def,kind){return {r(){const s=ss("d"+def.id);
 if(!s.items){s.items=def.main.map((_,i)=>["m",i]);s.k=0;s.res=[];s.ext=false}
 const item=()=>{const [src,i]=s.items[s.k];return (src==="m"?def.main:def.backup)[i]};
 const draw=()=>{showme(null);fb("");const it=item();const r=s.res[s.k]||(s.res[s.k]={bad:[]});
  task({A:"<b>Tap</b> the word that fits the gap. Sometimes two answers are correct.",B:"One word is wrong. <b>Tap</b> it. Then <b>tap</b> the fix.",C:"<b>Tap</b> the unit that fits. Sometimes two are correct.",C2:"<b>Tap</b> the correct way to say it.",D:"What does the orange word mean here? <b>Tap</b> one.",E:"<b>Tap</b> the word that fits the gap."}[kind]);
  const head=`<div class="cnt"><span>Item ${s.k+1} of ${s.items.length}</span><span>${def.name}</span></div>`;
  let sent="",opts="",note="";
  if(kind==="A"||kind==="C"||kind==="E"){const O=kind==="E"?it[1]:def.opts;const ans=kind==="E"?[O[it[2]]]:it[1];
   let filled=r.ok!==undefined?O[r.ok]:"";if(filled&&/^___/.test(it[0]))filled=cap(filled);
   sent=esc(it[0]).replace("___",`<span class="gap">${esc(filled)||"&nbsp;"}</span>`);
   opts=`<div class="${O.length===8?"opts8":O.length===4?"opts4":"opts2"}">${O.map((o,j)=>`<button class="opt ${r.ok===j?"ok":""} ${r.bad.includes(j)?"bad":""} ${r.ok!==undefined&&r.ok!==j&&!r.bad.includes(j)?"dim":""}" data-j="${j}">${esc(o)}</button>`).join("")}</div>`;
   if(r.ok!==undefined)note=ruleNote(kind,O[r.ok],ans,O);
   wire(j=>ans.includes(O[j]),()=>O.findIndex(o=>ans.includes(o)))}
  else if(kind==="D"){sent=hl(it[0]);
   opts=`<div class="opts2">${def.opts.map((o,j)=>`<button class="opt ${r.ok===j?"ok":""} ${r.bad.includes(j)?"bad":""}" data-j="${j}">${o}</button>`).join("")}</div>`;
   if(r.ok!==undefined)note=it[1]?"Here it's one thing or one occasion, so a / an or -s is fine.":"Here it's the stuff in general: no a, no -s.";
   wire(j=>j===it[1],()=>it[1])}
  else if(kind==="C2"){sent=`<span class="strike">${esc(it[0])}</span>`;
   opts=`<div class="opts3">${it[1].map((o,j)=>`<button class="opt ${r.ok===j?"ok":""} ${r.bad.includes(j)?"bad":""}" data-j="${j}">${esc(o)}</button>`).join("")}</div>`;
   if(r.ok!==undefined)note="Use a unit + of: two loaves of bread, a piece of advice.";
   wire(j=>j===it[2],()=>it[2])}
  else if(kind==="B"){const T=it[0].split(" ");r.found=r.found||false;
   sent=T.map((w,j)=>{let c="tok tap";if(j===it[1]&&r.found)c="tok bad";if((r.wt||[]).includes(j))c="tok";return `<span class="${c}" data-t="${j}">${esc(w)}</span>`+(j===it[1]&&r.ok!==undefined?`<span class="tok fix">${it[2][r.ok]==="(no word)"?"—":esc(it[2][r.ok])}</span>`:"")}).join(" ");
   opts=`<div class="opts2" style="${r.found?"":"opacity:.35;pointer-events:none"}">${it[2].map((o,j)=>`<button class="opt ${r.ok===j?"ok":""} ${r.bad.includes(j)?"bad":""}" data-j="${j}">${esc(o)}</button>`).join("")}</div>`;
   if(r.ok!==undefined)note=trapNote(it);
   wireB(it)}
  sc.innerHTML=`<div class="item">${head}<div class="sent"><div>${sent}</div></div><div class="note">${note}</div></div>${opts}`;
  bind();next(r.ok!==undefined,s.k===s.items.length-1?"Finish ›":"Next ›",r.ok!==undefined?advance:null);
  if(r.ok===undefined)showme(()=>{reveal()});};
 let bind=()=>{},reveal=()=>{};
 function wire(isOk,correctIdx){bind=()=>sc.querySelectorAll(".opt[data-j]").forEach(b=>b.onclick=()=>{const r=s.res[s.k];if(r.ok!==undefined)return;const j=+b.dataset.j;
  if(isOk(j)){r.ok=j;if(!r.bad.length)r.first=1;fb(r.bad.length?"Correct now.":"Correct.","ok")}else{r.bad.push(j);log(def.id);if(r.bad.length>=2){r.ok=correctIdx();fb("Here's the answer. Read the note.","info")}else fb("Not this one. Try again.","bad")}
  save();draw();if(r.ok!==undefined&&r.bad.length)fb(r.bad.length>=2?"Here's the answer. Read the note.":"Correct now.",r.bad.length>=2?"info":"ok");else if(r.ok!==undefined)fb("Correct.","ok")});
  reveal=()=>{const r=s.res[s.k];r.ok=correctIdx();r.bad.push(-1);log(def.id);save();draw();fb("Here's the answer. Read the note.","info")}}
 function wireB(it){bind=()=>{const r=s.res[s.k];
  sc.querySelectorAll(".tok[data-t]").forEach(t=>t.onclick=()=>{if(r.found)return;const j=+t.dataset.t;if(j===it[1]){r.found=true;fb("Yes, that's the wrong word. Now tap the fix.","ok")}else{(r.wt=r.wt||[]).push(j);r.bad.push(-2);log(def.id);fb("That word is fine. Look again.","bad")}save();draw();fb(r.found?"Yes, that's the wrong word. Now tap the fix.":"That word is fine. Look again.",r.found?"ok":"bad")});
  sc.querySelectorAll(".opt[data-j]").forEach(b=>b.onclick=()=>{if(r.ok!==undefined||!r.found)return;const j=+b.dataset.j;
   if(it[3].includes(it[2][j])){r.ok=j;if(!r.bad.length)r.first=1;save();draw();fb("Correct.","ok")}else{r.bad.push(j);log(def.id);save();draw();fb("Not this one. Try again.","bad")}})};
  reveal=()=>{const r=s.res[s.k];r.found=true;r.ok=it[2].findIndex(o=>it[3].includes(o));r.bad.push(-1);log(def.id);save();draw();fb("Here's the answer. Read the note.","info")}}
 function advance(){if(s.k<s.items.length-1){s.k++;save();draw();sc.scrollTop=0;return}
  // adaptivity at the end of the main set
  if(!s.ext&&def.backup){const firsts=s.res.filter(r=>r.first).length,acc=firsts/s.res.length;
   const need=st.energy==="tired"?acc<0.6:acc<0.8;
   if(need){s.ext=true;def.backup.forEach((_,i)=>s.items.push(["b",i]));s.k++;save();draw();fb("Let's do a few more of these. You're getting there.","info");return}}
  go(1)}
 draw()}}}
function ruleNote(kind,chosen,ans,O){const m={"much":"much + things we don't count","many":"many + plural things we count","a few":"a few + plural: some, not many","a little":"a little + things we don't count: some, not much",
 fewer:"fewer + plural things we count",less:"less + things we don't count",number:"a number of + plural",amount:"an amount of + things we don't count",is:"Singular here: is.",are:"Plural here: are.",was:"Singular here: was.",were:"Plural here: were.",people:"person → people (already plural)",children:"child → children",fish:"fish → fish (no -s)"};
 let t=m[ans[0]]||(kind==="C"?`a ${ans[0]} of …`:"");if(ans.length>1)t+=` · Also correct: ${ans.join(" / ")}`;return esc(t)}
function trapNote(it){const T=it[0].split(" ");const w=T[it[1]].toLowerCase();
 if(["advices","luggages","furnitures","homeworks","informations","hairs","peoples"].includes(w))return `${esc(w.replace(/s$/,""))}: no -s.`;
 if(["are","is"].includes(w))return "Look at the noun before the verb.";
 if(["a","an"].includes(w))return "No a / an before a word we don't count.";
 if(w==="many")return "much + things we don't count.";return ""}
function log(id){st.errs[id]=(st.errs[id]||0)+1}

S("practiceA","dA",drill(DRILL_A,"A"));
// TRAP
S("trap","t1",{r(){const s=ss("t1");task("Same bags, two words! <b>Play</b> both lines. Then <b>tap</b> the correct sentence.");
 sc.innerHTML=`${clipCard("e5_77")}${clipCard("e2_137")}<div class="opts3"><button class="opt" data-j="0">Help me with the luggages.</button><button class="opt" data-j="1">Help me with the luggage.</button><button class="opt" data-j="2">Help me with a luggage.</button></div>`;
 optOnce(s,1,"Yes. suitcases can be counted; luggage can't. Line 3 is on the board now.",()=>unlock("trap"))}});
const TRAPMS=[["Can I give you some advice?",1],["She gave me an advice.",0],["The news is good.",1],["I need some informations.",0],["We bought some new furniture.",1],["How much luggage do you have?",1]];
S("trap","t2",{r(){const s=ss("t2");s.sel=s.sel||[];
 task("<b>Read</b> line 3 on the board. Then <b>tap</b> every correct sentence and press <b>Check</b>.");
 const draw=()=>{sc.innerHTML=`<div class="opts3" style="grid-template-rows:repeat(6,48px)">${TRAPMS.map((x,j)=>{let c="opt";if(s.checked){c+=x[1]?(s.sel.includes(j)?" ok":" dim"):(s.sel.includes(j)?" bad":" dim")}else if(s.sel.includes(j))c+=" sel";return `<button class="${c}" data-j="${j}">${esc(x[0])}</button>`}).join("")}</div>`;
  sc.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(s.checked)return;const j=+b.dataset.j;s.sel=s.sel.includes(j)?s.sel.filter(x=>x!==j):[...s.sel,j];save();draw()});
  if(s.checked)next(true);else next(s.sel.length>0,"Check",()=>{s.checked=true;const ok=TRAPMS.every((x,j)=>!!x[1]===s.sel.includes(j));if(!ok)log("B");save();draw();fb(ok?"All correct!":"Not all. Correct ones are green; wrong picks are struck. Missed ones are pale.",ok?"ok":"info")})};draw()}});
S("practiceB","dB",drill(DRILL_B,"B"));
// UNITS
S("units","u1",{r(){const s=ss("u1");task("<b>Play</b> the lines. Sawyer gave water away, but not “two waters”. What did he give? <b>Tap</b> one.");
 sc.innerHTML=`${clipCard("e5_283")}${clipCard("e5_286")}${clipCard("e3_194")}<div class="opts3"><button class="opt" data-j="0">two bottles of water</button><button class="opt" data-j="1">two waters</button><button class="opt" data-j="2">two water</button></div>`;
 optOnce(s,0,"Yes. To count it, add a unit: two bottles of water, a piece of metal. Line 4 is on the board.",()=>unlock("units"))}});
S("practiceC","dC",drill(DRILL_C,"C"));
S("practiceC","dC2",drill(DRILL_C2,"C2"));
// BOTH KINDS
S("both","bk1",{r(){const s=ss("bk1");task("<b>Play</b> both lines. The speaker says “a water”. Is that a mistake? <b>Tap</b> one.");
 sc.innerHTML=`${clipCard("e2_14")}${clipCard("e5_402")}<div class="opts3"><button class="opt" data-j="0">Yes, it's a mistake.</button><button class="opt" data-j="1">No. It means a bottle (or a glass) of water.</button><button class="opt" data-j="2">No. Water is always countable.</button></div>`;
 optOnce(s,1,"Right. Some words are both: water (the stuff) and a water (one bottle). Line 5 is on the board.",()=>unlock("both"))}});
S("both","bk2",{r(){const s=ss("bk2");task("<b>Play</b> both lines. Why is “fish” the same in both? <b>Tap</b> one.");
 sc.innerHTML=`${clipCard("e4_177")}${clipCard("e4_180")}<div class="opts3"><button class="opt" data-j="0">fish = one fish, two fish: no -s.</button><button class="opt" data-j="1">fish can't be counted.</button><button class="opt" data-j="2">The speaker made a mistake.</button></div>`;
 optOnce(s,0,"Yes. a fish, two fish, an ocean full of fish.")}});
S("practiceD","dD",drill(DRILL_D,"D"));
// BREAK: game
S("break","game",{r(){const s=ss("game");
 task(s.done?"<b>Well done!</b> Press Next when you're ready.":"Quick game! For each word, <b>tap</b> “we count it” or “we don't count it”. You have 40 seconds.");
 const pool=shuffle(["bottle","advice","suitcase","luggage","news","pill","furniture","survivor","equipment","fish","homework","boar","money","tent","information","coin","traffic","knife","research","shell","bread","loaf","weather","wave","evidence","plane","rice","bag","fuel","child"]);
 const draw=(w,t,sc_)=>`<div class="game"><div class="gtop"><span>Score ${sc_}</span><span>${t} s</span></div><div class="gword">${w}</div><div class="opts2"><button class="opt" data-a="c">we count it</button><button class="opt" data-a="u">we don't count it</button></div></div>`;
 if(s.done){sc.innerHTML=draw(`${s.score} points`,0,s.score);next(true);return}
 sc.innerHTML=`<div class="game"><div class="gtop"><span>Score 0</span><span>40 s</span></div><div class="gword">Ready?</div><div class="opts2"><button class="opt" id="gs">Start</button><button class="opt" id="gk">Skip game</button></div></div>`;
 next(false);$("#gk").onclick=()=>{s.done=1;s.score=0;save();go(1)};
 $("#gs").onclick=()=>{let t=40,score=0,k=0;const tick=()=>{sc.innerHTML=draw(pool[k%pool.length],t,score);
   sc.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{const w=pool[k%pool.length];const ok=tagOf(w)===b.dataset.a||(w==="fish"&&b.dataset.a==="c");score+=ok?1:0;fb(ok?"✓ "+w:`✗ ${w}: ${tagOf(w)==="c"?"count":"don't count"}`,ok?"ok":"bad");k++;tick()})};
  tick();const iv=setInterval(()=>{t--;const e=sc.querySelector(".gtop span:last-child");if(e)e.textContent=t+" s";if(t<=0){clearInterval(iv);s.done=1;s.score=score;save();fb(`Time! ${score} points.`,"ok");SCR[st.idx].r()}},1000)}}});
// PRACTICE E
S("practiceE","e0",{r(){const s=ss("e0");unlock("plural");task("<b>Read</b> line 6 on the board. Then <b>tap</b> the correct sentence.");
 sc.innerHTML=`<div class="opts3"><button class="opt" data-j="0">There's less people today.</button><button class="opt" data-j="1">There are fewer people today.</button><button class="opt" data-j="2">There are less peoples today.</button></div>`;
 optOnce(s,1,"Yes. people is plural: fewer people, people are.")}});
S("practiceE","dE",drill(DRILL_E,"E"));
// CAMP MEETING (AI plays Jack)
const JACK=[["Someone says the water's gone. How much water do we have left?","We don't have much water. Only a little is left."],
 ["Sawyer gave some bottles away. How many bottles did he give to the Koreans?","He gave them two bottles."],
 ["Claire is sick. What can we look for in the luggage?","We can look for some pills and some medicine in the luggage."],
 ["There are 47 of us. Is the food enough for everyone?","No, there isn't enough food for 47 people."],
 ["Any advice for the group before tonight?","My advice is: drink a little water at a time and don't waste any."]];
S("meeting","m1",{r(){const s=ss("m1");s.a=s.a||[];
 task("You're at the camp meeting. Jack asks you 5 questions. <b>Answer</b> each one in a full sentence.");
 const draw=()=>{let h=`<div class="chat">`;JACK.forEach((q,i)=>{if(i>s.a.length)return;h+=`<div class="bub ai"><b>Jack:</b> ${esc(q[0])}</div>`;const a=s.a[i];
   if(a){const E=check(a);h+=`<div class="bub me">${E.length?markup(a,E).replace(/class="fix"/g,'class="fix" style="color:#7fe0a3"'):esc(a)}</div>`;
    h+=E.length?`<div class="bub ai">${esc(E[0].why)}</div>`:`<div class="bub ai">${["Okay. Thanks.","Right. Good to know.","Good idea.","I know. We have to be careful.","Thanks. I'll tell everyone."][i]}</div>`;
    h+=`<div class="bub model">One way to say it: ${esc(q[1])}</div>`}});
  h+=`</div>`;if(s.a.length<JACK.length)h+=`<div class="row"><input type="text" id="in" placeholder="Your answer"><button class="fbtn pri" id="send">Send</button></div>`;
  sc.innerHTML=h;const i=$("#in");if(i){$("#send").onclick=()=>{const v=i.value.trim();if(v.split(/\s+/).length<4){fb("A full sentence, please (4 words or more).","info");return}
   const E=check(v);if(E.length){log("P1");(st.mist=st.mist||[]).push(v)}s.a.push(v);save();draw();fb(E.length?"Small fix shown in red and green.":"No mistakes found.",E.length?"bad":"ok")};i.onkeydown=e=>{if(e.key==="Enter")$("#send").click()}}
  sc.scrollTop=sc.scrollHeight;next(s.a.length>=JACK.length)};draw()}});
// YOUR TURN: personal production + speaking
S("yourturn","y1",{r(){const s=ss("y1");
 task("Write about <b>your</b> bag. <b>Write</b> 4 sentences or more. Use the 4 things in the list. Then press <b>Check</b>.");
 const req=[["much or many",/\b(much|many)\b/i],["a few or a little",/\b(a few|a little)\b/i],["a unit + of (a bottle of …)",/\b(bottles?|pieces?|bags?|cups?|cans?|loa(f|ves)|slices?|bars?|packs?|boxes?|pairs?|tubes?) of\b/i],["a trap word (advice, information, luggage …)",/\b(advice|information|luggage|baggage|furniture|equipment|news|money|homework|knowledge)\b/i]];
 const draw=()=>{const t=s.t||"";sc.innerHTML=`<div class="chips" style="margin-bottom:12px">${st.words.slice(0,8).map(w=>`<span class="chip" style="display:inline-flex;align-items:center">${esc(w)}</span>`).join("")}</div>
  <textarea id="ta" placeholder="For my three days, I'm taking ...">${esc(t)}</textarea>
  <div class="ticks" id="tk"></div><div class="card" id="res" style="min-height:72px;margin-top:8px">${s.res||'<span class="meta">Your checked text will appear here.</span>'}</div>
  <div class="card"><div class="who">Say it</div><div class="say">Now read your text aloud and record it. Listen back once.</div><div class="rec"><button class="rbtn" id="rb"><i></i></button><button class="pbtn" id="pb" style="visibility:${s.audio?"visible":"hidden"}">▶</button><span class="meta" id="rs">${s.audio?"Recorded. Tap ▶ to listen.":"Tap the red button to record."}</span></div></div>`;
  const ta=$("#ta");const tk=()=>{s.t=ta.value;save();$("#tk").innerHTML=req.map(r=>`<div class="${r[1].test(ta.value)?"y":"n"}">${r[1].test(ta.value)?"✓":"○"} ${r[0]}</div>`).join("");
   const n=(ta.value.match(/[.!?](\s|$)/g)||[]).length;next(n>=4&&req.every(r=>r[1].test(ta.value)),"Check",checkIt)};ta.oninput=tk;tk();
  recUI(s)};
 const checkIt=()=>{const E=check(s.t);s.res=E.length?markup(s.t,E)+`<div class="meta" style="margin-top:8px">${E.map(e=>esc(e.why)).join(" ")}</div>`:esc(s.t)+`<div class="meta" style="margin-top:8px;color:var(--ok)">No mistakes found in this lesson's points.</div>`;
  if(E.length){log("P2");(st.mist=st.mist||[]).push(s.t)}s.checked=1;save();draw();next(true);fb(E.length?"Look at the red and green words. You can fix and check again.":"Great writing!",E.length?"bad":"ok")};
 draw();if(s.checked)next(true)}});
let mr=null,chunks=[],blobUrl=null;
function recUI(s){const rb=$("#rb");rb.onclick=async()=>{if(mr&&mr.state==="recording"){mr.stop();return}
 try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});mr=new MediaRecorder(stream);chunks=[];mr.ondataavailable=e=>chunks.push(e.data);
  mr.onstop=()=>{stream.getTracks().forEach(t=>t.stop());blobUrl=URL.createObjectURL(new Blob(chunks,{type:mr.mimeType}));s.audio=1;save();rb.classList.remove("on");$("#pb").style.visibility="visible";$("#rs").textContent="Recorded. Tap ▶ to listen."};
  mr.start();rb.classList.add("on");$("#rs").textContent="Recording … tap again to stop."}catch(e){$("#rs").textContent="The microphone is not available here."}};
 $("#pb").onclick=()=>{if(blobUrl){au.src=blobUrl;au.play()}}}
// CHECK (quiz)
S("check","q",{r(){const s=ss("q");if(!s.res){s.res=[];s.k=0}
 const draw=()=>{showme(null);fb("");
  if(s.k>=QUIZ.length){const cats={};QUIZ.forEach((q,i)=>{const c=q[3];cats[c]=cats[c]||[0,0];cats[c][1]++;if(s.res[i]===q[2])cats[c][0]++});
   const tot=QUIZ.filter((q,i)=>s.res[i]===q[2]).length;st.quiz={tot,cats};save();
   task(tot>=10?"<b>Passed!</b> Read your result. Then press Next.":"Read your result. The weak parts go into your after-class work.");
   sc.innerHTML=`<div class="card"><div class="score">${tot} / ${QUIZ.length}</div><div class="bar"><i style="width:${tot/QUIZ.length*100}%"></i></div></div>`+Object.entries(cats).map(([c,v])=>`<div class="card" style="padding:10px 12px"><div style="display:flex;justify-content:space-between;font-size:13px"><span>${c}</span><span>${v[0]} / ${v[1]}</span></div><div class="bar"><i style="width:${v[0]/v[1]*100}%"></i></div></div>`).join("");
   next(true);return}
  const q=QUIZ[s.k];task("<b>Tap</b> the answer. One try only. No help in this part.");
  sc.innerHTML=`<div class="item"><div class="cnt"><span>Question ${s.k+1} of ${QUIZ.length}</span><span>Check</span></div><div class="sent"><div>${esc(q[0]).replace("___",'<span class="gap">&nbsp;</span>')}</div></div><div class="note"></div></div><div class="opts2">${q[1].map((o,j)=>`<button class="opt" data-j="${j}">${esc(o)}</button>`).join("")}</div>`;
  next(false);sc.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{s.res[s.k]=+b.dataset.j;s.k++;save();draw()})};draw()}});
// AFTER CLASS: personalised homework
S("after","hw",{r(){const w=st.words.filter(x=>tagOf(x)!=="?");const w1=w[0]||"water",w2=w[1]||"bread";
 const weak=st.quiz?Object.entries(st.quiz.cats).filter(([c,v])=>v[0]<v[1]).map(x=>x[0]):[];
 task("Here is your work for after class. <b>Do</b> one task a day. It's saved here.");
 const hw=[["1 · Your real shopping list",`Write next week's shopping list in English with real amounts: 8 lines. Use units (a bag of, a bottle of, a loaf of …). Start with ${esc(w1)} and ${esc(w2)}.`],
  ["2 · Sawyer's note","Someone left this empty bottle on Sawyer's bag. Write the note inside it: angry but polite, 5 sentences. Use how much, how many, fewer and less."],
  weak.length||(st.mist||[]).length?["3 · Fix your own five",`Five sentences from today's lesson, with your own mistakes in them. Rewrite each one correctly.${weak.length?" Focus: "+esc(weak.join(", "))+".":""}`]:["3 · Teach it","Record a 1-minute voice note for a friend: what is the difference between luggage and suitcases? Give 3 examples."]];
 sc.innerHTML=hw.map(h=>`<div class="card hw"><h4>${h[0]}</h4><div class="say">${h[1]}</div></div>`).join("")+`<div class="card"><div class="who">Review</div><div class="say">This lesson comes back for short reviews tomorrow, in 3 days and in 7 days.</div></div>`;
 next(true,"Finish ✓",()=>{fb("Lesson complete. Well done!","ok");next(false,"Done ✓")})}});

// ---------- navigation ----------
function go(d){closeBoard();$("#emenu").classList.add("hidden");au.pause();
 const n=st.idx+d;if(n<0||n>=SCR.length)return;st.idx=n;save();render()}
function render(){const s=SCR[st.idx];fb("");showme(null);next(false);sc.scrollTop=0;sc.innerHTML="";
 $("#back").classList.toggle("inv",st.idx===0);rail();s.r();
 if(st.newSec&&s.stop!=="board"){}}
if(Q.has("review")){const d=document.createElement("div");d.className="rv";d.textContent="REVIEW · tap the stop name to jump";document.body.appendChild(d);
 $("#raillbl").onclick=()=>{const m=$("#emenu");m.innerHTML=`<div class="opts3" style="grid-template-rows:none">${SCR.map((s,i)=>`<button class="opt" data-i="${i}" style="margin-bottom:8px">${i+1}. ${STOPS[stopIdx(s.stop)][1]} · ${s.id}</button>`).join("")}</div>`;m.classList.remove("hidden");
  m.onclick=e=>{const b=e.target.closest("[data-i]");if(!b)return;m.classList.add("hidden");if(!st.words.length){st.words=["water","phone","bread","t-shirts","money","medicine","bottles","a book"];st.picks=st.words.slice(0,3)}st.idx=+b.dataset.i;save();render()}}}
if(st.gameNow&&st.movedGame!=null){const gi=SCR.findIndex(s=>s.id==="game");if(gi!==st.movedGame){const g=SCR.splice(gi,1)[0];SCR.splice(st.movedGame,0,g)}}
if(st.idx>=SCR.length)st.idx=0;
$("#energy").textContent={ok:"😊",tired:"😐",stop:"😴"}[st.energy]||"😊";
render();
