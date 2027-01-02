// Practice unit engine: host for the Station v3 activities moved out of the lesson (one Practice unit per Station lesson).
const $=s=>document.querySelector(s);
const Q=new URLSearchParams(location.search);
const KEY="puCount1";if(Q.has("reset"))localStorage.removeItem(KEY);
let st=JSON.parse(localStorage.getItem(KEY)||"null")||{idx:0,seed:Math.floor(Math.random()*1e6),words:[],picks:[],sorted:{},unlocked:[],ss:{},energy:"ok",errs:{},mist:[],pu:{}};
const save=()=>localStorage.setItem(KEY,JSON.stringify(st));if(!st.pu)st.pu={};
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
// Voice: AI lines never cut each other (queued), and answer controls wait until an AI line has finished (rule: wait for the voice before the next question).
let voQ=[],voAuto=false,voT=null,voCur=null;
function voBusy(on){document.body.classList.toggle("vbusy",on);clearTimeout(voT);if(on)voT=setTimeout(()=>voBusy(false),15000)}
// every line is a promise that resolves when it ends, fails, is stopped, or times out (b31 acts.js awaits them)
function voPlay(it){if(voCur){const c=voCur;voCur=null;c.res()}voCur=it;vo.pause();if(voBtn)voBtn.closest(".slide,.pc,.bsec,.card")?.classList.remove("speaking");
 vo.src=it.src;vo.currentTime=0;voAuto=it.auto;voBusy(voAuto);it.t0=Date.now();it.max=Math.min(15000,2500+(it.len||40)*85);
 voBtn=it.btn||null;if(voBtn)voBtn.closest(".slide,.pc,.bsec,.card")?.classList.add("speaking");vo.play().catch(()=>setTimeout(()=>{if(voCur===it)voDone()},400))}
function voDone(){const c=voCur;voCur=null;if(c)c.res();const n=voQ.shift();if(n)voPlay(n);else{voAuto=false;voBusy(false)}}
function voStop(){const c=voCur;voCur=null;if(c)c.res();voQ.forEach(x=>x.res());voQ=[];voAuto=false;voBusy(false)}
function voEnq(it){return new Promise(res=>{it.res=res;if(!it.btn&&voAuto&&voCur){voQ.push(it);return}voQ.forEach(x=>x.res());voQ=[];voPlay(it)})}
function speak(text,btn,who="T"){const key=(who&&who!=="T"?who+":":"")+text;return voEnq({src:"voice/"+hash(key)+".mp3",btn:btn||null,auto:!btn,len:text.length})}
function playVo(src,len){return voEnq({src,auto:true,len})}
function vIdle(max=15000){return new Promise(res=>{const t0=Date.now();const iv=setInterval(()=>{if((!voCur&&!voQ.length)||Date.now()-t0>max){clearInterval(iv);res()}},150)})}
setInterval(()=>{if(voCur&&Date.now()-voCur.t0>voCur.max)voDone()},300);
vo.addEventListener("ended",()=>{if(voCur)voDone()});vo.addEventListener("error",()=>{if(voCur&&vo.src.endsWith(voCur.src.split("/").pop()))voDone()});
vo.addEventListener("pause",()=>{if(voBtn&&vo.paused)voBtn.closest(".slide,.pc,.bsec,.card")?.classList.remove("speaking");if(vo.paused&&!vo.ended&&voCur)voStop()});
document.addEventListener("touchstart",function un(){vo.play().then(()=>vo.pause()).catch(()=>{});ac();document.removeEventListener("touchstart",un)},{once:true});

// ---------- fixed-zone helpers ----------
const sc=$("#sc");
function task(h){const t=$("#ttext");t.innerHTML=h;t.style.fontSize="16px";let f=16;while(t.scrollHeight>t.clientHeight&&f>13){f--;t.style.fontSize=f+"px"}}
function fb(msg,kind){const e=$("#fbt");e.className=msg?kind:"";e.textContent=msg||""}
let nextFn=null;function next(on,label="Next ›",fn=null){const b=$("#next");b.disabled=!on;b.textContent=label;nextFn=fn}
//NAV
if(window.visualViewport){const vv=visualViewport;const fit=()=>{const kb=window.innerHeight-vv.height>120;document.body.classList.toggle("kb",kb);$("#app").style.height=kb?vv.height+"px":"";if(kb){window.scrollTo(0,0);const a=document.activeElement;if(a&&/INPUT|TEXTAREA/.test(a.tagName))setTimeout(()=>a.scrollIntoView({block:"center"}),50)}};vv.addEventListener("resize",fit);vv.addEventListener("scroll",()=>{if(document.body.classList.contains("kb"))window.scrollTo(0,0)})}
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
function unlock(id){if(!st.unlocked.includes(id)){st.unlocked.push(id);st.newSec=id;save()}}
function bsec(s,withQ=true){const on=st.unlocked.includes(s.id);
 if(!on)return `<div class="bsec locked"><h3>${s.h}</h3><div class="bhint">Later in this lesson.</div></div>`;
 return `<div class="bsec ${st.newSec===s.id?"new":""}" data-b="${s.id}"><h3>${s.h}</h3>${withQ?`<button class="qbtn" data-help="${s.id}">?</button>`:""}${s.tbl?btable(s.tbl):`<div class="bex">${esc(s.ex)}</div>`}<div class="brule">${esc(s.rule)}</div>
 <div class="bhelp" id="h_${s.id}"><div>${esc(s.help)}</div><button class="spk2" data-say="${esc(s.help)}">🔊</button></div></div>`}
function btable(T){const [hd,...rows]=T;return `<table class="btab"><thead><tr>${hd.map(c=>`<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>i===0&&hd[0]===""?`<th>${esc(c)}</th>`:`<td>${/^✗ /.test(c)?c.slice(2).split(" · ").map(x=>`<s>${esc(x)}</s>`).join(" · "):esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`}
$("#boardbtn").onclick=()=>{const b=$("#board");const open=b.classList.contains("hidden");
 if(open){$("#bd").innerHTML=BOARD.map(s=>bsec(s)).join("");b.classList.remove("hidden");$("#boardbtn").textContent="Close"}
 else{b.classList.add("hidden");$("#boardbtn").textContent="Board";st.newSec=null;save();vo.pause()}};
document.addEventListener("click",e=>{const h=e.target.closest("[data-help]");if(h){const box=h.closest(".bsec").querySelector(".bhelp");const on=!box.classList.contains("on");box.classList.toggle("on",on);if(on)speak(BOARD.find(x=>x.id===h.dataset.help).help,box.querySelector(".spk2"));else vo.pause();return}
 const s=e.target.closest("[data-say]");if(s){speak(s.dataset.say,s,s.dataset.who||"T")}});
function closeBoard(){$("#board").classList.add("hidden");$("#boardbtn").textContent="Board"}

function ss(id){return st.ss[id]||(st.ss[id]={})}
const POOL={};function S(stop,id,o){POOL[id]=Object.assign({stop,id},o)}
// practice set: first 5, then "More"
let pcHold=-1;
function practice(pid,tk,act){return {act,r(){const s=ss("pc_"+pid);s.res=s.res||{};const L=PRAC[pid];const X=pid.startsWith("x_");if(X)s.more=1;const N5=X?L.length:Math.min(5,L.length);
 task(tk||`<b>Do</b> the first 5 practices. Tap <b>Why?</b> after an answer to see the reason. Want more? Tap <b>More</b>.`);
 const drawAll=()=>{const n=s.more?L.length:Math.min(5,L.length);let h=act?actHead(act):"";for(let i=0;i<n;i++)h+=`<div class="pc" id="pc${i}"></div>`;
  if(!s.more&&L.length>5)h+=`<button class="more" id="more">More (${L.length-5})</button>`;
  sc.innerHTML=h;bindSkip();for(let i=0;i<n;i++)drawItem(i);
  const m=$("#more");if(m)m.onclick=()=>{s.more=1;save();const y=sc.scrollTop;drawAll();sc.scrollTop=y};
  check()};
 const check=()=>{if(pcHold>=0){next(false);return}const done5=[...Array(N5).keys()].every(i=>s.res[i]&&s.res[i].done);
  const errs=Object.values(s.res).reduce((a,r)=>a+(r.miss||0),0);
  next(done5);if(done5&&!s.more&&errs>=2&&L.length>5){const m=$("#more");if(m){m.textContent=`More (${L.length-5}) · recommended`;}}};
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
S("p5","match",{r(){const s=ss("match");
 if(!s.cards){s.cards=shuf(MATCH.flatMap((m,k)=>[["i",k],["t",k]]),st.seed+7);s.done=[];s.open=[];s.moves=0}
 task("<b>Match</b> each picture with its words. Tap two cards. Listen when you find a pair!");
 const draw=()=>{sc.innerHTML=`<div class="meta" style="height:20px">Pairs ${s.done.length/2} / ${MATCH.length} · moves ${s.moves}</div><div class="mem">${s.cards.map((c,j)=>{const open=s.open.includes(j)||s.done.includes(j);return `<button class="mc ${open?"open":""} ${s.done.includes(j)?"done":""}" data-j="${j}">${open?(c[0]==="i"?`<img src="${MATCH[c[1]][0]}">`:esc(MATCH[c[1]][1])):'<span class="q">?</span>'}</button>`}).join("")}</div>`;
  sc.querySelectorAll(".mc").forEach(b=>b.onclick=()=>{const j=+b.dataset.j;if(s.done.includes(j)||s.open.includes(j)||s.open.length>=2)return;sfx.flip();s.open.push(j);draw();
   if(s.open.length===2){s.moves++;const [a,b2]=s.open.map(x=>s.cards[x]);
    if(a[1]===b2[1]&&a[0]!==b2[0]){s.done.push(...s.open);s.open=[];sfx.ok();speak(MATCH[a[1]][1]);save();draw();if(s.done.length===s.cards.length){sfx.win();unlock("p5");fb(`All pairs in ${s.moves} moves!`,"ok")}next(s.done.length===s.cards.length)}
    else setTimeout(()=>{s.open=[];draw()},900)}});
  next(s.done.length===s.cards.length)};draw()}});
function runGame(box,s,onEnd){
 const pool=shuf(["bottle","advice","suitcase","luggage","news","pill","furniture","survivor","equipment","fish","homework","boar","money","tent","information","coin","traffic","knife","research","shell","bread","loaf","weather","wave","evidence","plane","rice","bag","fuel","child"],st.seed+3+(s.round||0));
 const EMO={bottle:"🍾",advice:"💬",suitcase:"🧳",luggage:"🧳🧳",news:"📰",pill:"💊",furniture:"🛋",survivor:"🧍",equipment:"🔧",fish:"🐟",homework:"📚",boar:"🐗",money:"💰",tent:"⛺",information:"ℹ️",coin:"🪙",traffic:"🚗🚗",knife:"🔪",research:"🔬",shell:"🐚",bread:"🍞",loaf:"🍞",weather:"⛅",wave:"🌊",evidence:"🔎",plane:"✈️",rice:"🍚",bag:"👜",fuel:"⛽",child:"🧒"};
 const draw=(w,t,sc_)=>`<div class="game"><div class="gtop"><span>Score ${sc_}</span><span>${t} s</span></div><div class="gword" style="flex-direction:column"><div style="font-size:44px">${emo(EMO[w]||"")}</div>${w}</div><div class="opts2"><button class="opt" data-a="c">we count it</button><button class="opt" data-a="u">we don't count it</button></div></div>`;
 let t=40,score=0,k=0;const tick=()=>{box.innerHTML=draw(pool[k%pool.length],t,score);
  box.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{const w=pool[k%pool.length];const ok=tagOf(w)===b.dataset.a||(w==="fish"&&b.dataset.a==="c");score+=ok?1:0;ok?sfx.ok():sfx.bad();fb(ok?"✓ "+w:`✗ ${w}: ${tagOf(w)==="c"?"we count it":"we don't count it"}`,ok?"ok":"bad");k++;tick()})};
 tick();const iv=setInterval(()=>{t--;if(t<=5&&t>0)tone(880,.05,"triangle",.05);const e=box.querySelector(".gtop span:last-child");if(e)e.textContent=t+" s";if(t<=0){clearInterval(iv);s.round=(s.round||0)+1;sfx.win();fb(`Time! ${score} points.`,"ok");onEnd(score)}},1000)}
S("break","game",{r(){const s=ss("game");
 task(s.done?"<b>Well done!</b> Press Next when you're ready.":"Game! For each word, <b>tap</b> “we count it” or “we don't count it”. 40 seconds. Go fast!");
 if(s.done){sc.innerHTML=`<div class="game"><div class="gtop"><span>Score ${s.score}</span><span>0 s</span></div><div class="gword">🏆 ${s.score} points</div><div class="opts2"><button class="opt" id="again">Play again</button><button class="opt" style="visibility:hidden">.</button></div></div>`;$("#again").onclick=()=>{s.done=0;save();SCR[st.idx].r()};next(true);return}
 sc.innerHTML=`<div class="game"><div class="gtop"><span>Score 0</span><span>40 s</span></div><div class="gword">Ready?</div><div class="opts2"><button class="opt" id="gs">Start</button><button class="opt" id="gk">Skip game</button></div></div>`;
 next(false);$("#gk").onclick=()=>{s.done=1;s.score=0;save();go(1)};
 $("#gs").onclick=()=>runGame(sc,s,score=>{s.done=1;s.score=score;save();SCR[st.idx].r()})}});
//UNIT// ================= PRACTICE UNIT =================
// Extra practice per board line: items 6+ of each Station practice set (Station v3.1 keeps the first 5).
const LINE={p1:"Count it or not?",p2:"much · many",p3:"few or a few?",p4:"Trap words",p5:"Units",p6:"Both kinds",p7:"fewer or less?"};
for(const p in LINE)PRAC["x_"+p]=PRAC[p].slice(5);
PRAC.x_p4=PRAC.x_p4.concat(PRAC.police.slice(5));
const ENG={quick_game:"🎯",decision_board:"⚖️",mystery_board:"🔎",roleplay:"🎭",story_chain:"🧩",voice_stage:"🎙",maker:"🛠"};
const UNIT=[
 {id:"game",sec:"Quick games",name:"Speed Sort",eng:"speed game",icon:"⏱",min:2,key:"game",scr:POOL.game},
 {id:"match",sec:"Quick games",name:"Memory Match: units",eng:"memory match",icon:"🃏",min:4,key:"match",scr:POOL.match},
 {id:"auction",sec:"Quick games",act:"grammar-auction",min:10,key:"auc",scr:AF.auction()},
 {id:"wpic",sec:"Activities",act:"what-s-in-the-picture",min:8,key:"wpic",scr:AF.pic()},
 {id:"surv",sec:"Activities",act:"survival-challenge",min:10,key:"surv",scr:AF.surv()},
 {id:"sell",sec:"Activities",act:"sell-the-useless-product",min:12,key:"sell",scr:AF.sell()},
 {id:"cook",sec:"Activities",act:"cooking-challenge",min:12,key:"cook",scr:AF.cook()},
 {id:"rest",sec:"Activities",act:"the-world-s-worst-restaurant",min:10,key:"rest",scr:AF.rest()},
 ...Object.keys(LINE).map((p,i)=>({id:"x_"+p,sec:"More practice · board lines",name:`Line ${i+1}: ${LINE[p]}`,eng:`practice set · ${PRAC["x_"+p].length} items`,icon:"✏️",min:Math.max(3,Math.round(PRAC["x_"+p].length*.7)),key:"pc_x_"+p,
  scr:practice("x_"+p,`<b>Do</b> all ${PRAC["x_"+p].length} practices. Tap <b>Why?</b> after an answer to see the reason.`)}))];
UNIT.forEach(u=>{if(u.act){u.name=ACT[u.act].name;u.eng=ACT[u.act].engine.replace("_"," ");u.icon=ENG[ACT[u.act].engine]||"🎲"}});
const SCR=UNIT.map(u=>Object.assign({stop:"unit",id:u.id},u.scr));
const MEDAL=b=>b>=90?"🥇":b>=70?"🥈":b>=40?"🥉":"";
const DAY=864e5,GAP=[1,3,7,14];
const unlocked=()=>Q.has("review")||Q.has("unlock")||st.open||localStorage.getItem("lessonDone:countable")==="1";
// score: share of first-try answers (practice sets) or of right vs wrong moves (activities)
let RUN={ok:0,bad:0};const _ok=sfx.ok,_bad=sfx.bad;sfx.ok=()=>{RUN.ok++;_ok()};sfx.bad=()=>{RUN.bad++;_bad()};
function scoreOf(u){if(u.key.startsWith("pc_")){const r=ss(u.key).res||{},L=PRAC[u.id];return Math.round(100*L.filter((_,i)=>r[i]&&r[i].done&&!r[i].miss).length/L.length)}
 const n=RUN.ok+RUN.bad;return n?Math.round(100*RUN.ok/n):null}
let view="menu";st.idx=-1;
function finish(skipped){const u=UNIT[st.idx];const p=st.pu[u.id]||(st.pu[u.id]={best:0,plays:0,rev:0});
 let sc_=scoreOf(u);if(sc_===null)sc_=skipped?0:(p.best||100);
 p.best=Math.max(p.best||0,sc_);p.last=sc_;p.plays++;p.done=1;p.rev++;p.due=Date.now()+GAP[Math.min(p.rev-1,3)]*DAY;delete p.started;save();
 sfx.win&&!skipped&&sfx.win();menu(`${u.name}: ${sc_}%${MEDAL(p.best)?" · best "+MEDAL(p.best)+" "+p.best+"%":""}`)}
function go(d){closeBoard();$("#emenu").classList.add("hidden");au.pause();vo.pause();if(view!=="act")return;if(d>0)finish(false);else menu()}
function openCard(i){if(!unlocked())return;const u=UNIT[i],p=st.pu[u.id];
 if(p&&p.done&&!p.started){delete st.ss[u.key];st.seed=Math.floor(Math.random()*1e6)}  // a revisit starts fresh
 (st.pu[u.id]=st.pu[u.id]||{best:0,plays:0,rev:0}).started=1;
 RUN={ok:0,bad:0};st.idx=i;view="act";save();document.body.classList.remove("umenu");
 $("#back").textContent="‹ Menu";$("#back").classList.remove("inv");$("#boardbtn").style.visibility="";
 fb("");next(false);sc.scrollTop=0;sc.innerHTML="";rail();pcHold=-1;SCR[i].r()}
function rail(){const n=UNIT.filter(u=>st.pu[u.id]&&st.pu[u.id].done).length;
 $("#segs").style.gridTemplateColumns=`repeat(${UNIT.length},1fr)`;
 $("#segs").innerHTML=UNIT.map((u,i)=>`<i class="${st.pu[u.id]&&st.pu[u.id].done?"done":i===st.idx&&view==="act"?"cur":""}"></i>`).join("");
 $("#raillbl").innerHTML=view==="act"?`Practice · <b>${esc(UNIT[st.idx].name)}</b>`:`Practice · <b>${n} of ${UNIT.length} done</b>`}
function status(u){const p=st.pu[u.id];if(!p||(!p.done&&!p.started))return `<span class="ust">Not started</span>`;
 if(!p.done)return `<span class="ust go">In progress</span>`;
 const d=Math.ceil((p.due-Date.now())/DAY);
 return `<span class="ust ok">${MEDAL(p.best)||"✓"} ${p.best}%</span><span class="udue ${d<=0?"now":""}">${d<=0?"Revisit today":"Revisit in "+d+" day"+(d>1?"s":"")}</span>`}
function menu(msg){view="menu";st.idx=-1;save();document.body.classList.add("umenu");vo.pause();
 const open=unlocked();
 task(open?"<b>Choose</b> any practice, in any order. Each one gives a medal: 🥉 40% · 🥈 70% · 🥇 90%. Cards marked <b>Revisit today</b> come back for spaced review.":"This unit opens after you <b>finish</b> Station Lesson 1. Go back to the lesson first.");
 let h=`<a class="uback" href="../st31/">‹ Back to Station lesson</a>`;
 if(!open)h+=`<div class="card"><div class="say">🔒 Finish the lesson <b>Countable &amp; Uncountable</b> to open these practices.</div></div>`;
 let sec="";UNIT.forEach((u,i)=>{if(u.sec!==sec){sec=u.sec;h+=`<div class="mapg">${esc(sec)}</div>`}
  h+=`<button class="ucard ${open?"":"lock"}" data-u="${i}"><span class="uico">${u.icon}</span><span class="ubody"><b>${esc(u.name)}</b><span class="umeta">${esc(u.eng)} · about ${u.min} min</span></span><span class="uright">${status(u)}</span></button>`});
 sc.innerHTML=h;sc.scrollTop=0;fb(msg||"",msg?"ok":"");next(false);
 $("#back").classList.add("inv");$("#boardbtn").style.visibility="hidden";rail();
 sc.querySelectorAll("[data-u]").forEach(b=>b.onclick=()=>{sfx.tap();openCard(+b.dataset.u)})}
$("#next").onclick=()=>{sfx.tap();if(nextFn){const f=nextFn;f();return}go(1)};
$("#back").onclick=()=>go(-1);
// ⏭ test only: in a card it finishes the card; on the menu it opens the unit
$("#skip").onclick=()=>{if(view==="act"){closeBoard();au.pause();vo.pause();finish(true)}else{st.open=1;save();menu("Test: unit opened.")}};
st.unlocked=BOARD.map(b=>b.id);if(!st.words.length){st.words=["water","phone","bread","t-shirts","money","medicine","bottles of water","a book"];st.picks=st.words.slice(0,3)}
if(Q.has("review")){const d=document.createElement("div");d.className="rv";d.textContent="REVIEW · all practices open";document.body.appendChild(d)}
menu();
