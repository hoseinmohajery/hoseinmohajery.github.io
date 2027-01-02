// Station · library activity screens (uses station.js helpers: task, next, fb, sc, sfx, speak, ss, save, st, esc, shuf, check, markup).
// Rule-based replies stand in for the live AI (as in Activity Lab).

const AF={};
// ---------- shared bits ----------
function actHead(id){const a=ACT[id];const scr=SCR[st.idx];
 const skip=st.energy==="tired"&&scr.opt?`<button class="askip" id="askip">Skip this one (tired)</button>`:"";
 return `<div class="actlbl"><span>Activity: ${esc(a.name)}</span>${skip}</div>`}
function bindSkip(){const b=$("#askip");if(b)b.onclick=()=>go(1)}
const alive=el=>el&&document.body.contains(el);
const sayLab=(id,len)=>playVo("voice/lab/"+id+".mp3",len);
// plays lines one after another; resolves when the last one finishes (or the sequence is replaced)
let seqTok=0;async function speakSeq(arr){const tok=++seqTok;for(const [t,w] of arr){if(tok!==seqTok)return;await speak(t,null,w)}}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function toksOf(s){return s.match(/[A-Za-z'’]+|[^\sA-Za-z'’]/g)}
function joinToks(T){return T.map((t,i)=>(i&&!/^[.,!?:;]$/.test(t.replace(/<[^>]+>/g,""))?" ":"")+t).join("")}
// chat: ai line (voiced by speaker code or lab clip id), learner line, system line
function chatBox(el){return {
 ai(who,line,labId){if(!alive(el))return Promise.resolve();const [nm,av]=WHO[who]||[who,"💬"];const t=typeof line==="string"?line:line.t;const d=document.createElement("div");d.className="msg";
  d.innerHTML=`<div class="av">${av}</div><div class="bub ai"><div class="nm">${esc(nm)}</div>${esc(t)}</div><button class="spk3" aria-label="Listen">🔊</button>`;el.appendChild(d);
  const play=()=>labId?sayLab(labId,t.length):speak(t,null,who);d.querySelector(".spk3").onclick=play;sc.scrollTop=sc.scrollHeight;return play()},
 me(html,bad){if(!alive(el))return;const d=document.createElement("div");d.className="msg me";d.innerHTML=`<div class="bub me ${bad?"badb":""}">${html}</div>`;el.appendChild(d);sc.scrollTop=sc.scrollHeight},
 sys(html,cls){if(!alive(el))return;const d=document.createElement("div");d.className="fbk "+(cls||"");d.innerHTML=html;el.appendChild(d);sc.scrollTop=sc.scrollHeight}}}
// one turn: the learner answers until the answer has no clear error and fits the target
function turn(inp,box,o){return new Promise(res=>{let tries=0;
 inp.innerHTML=`<div class="row"><input type="text" enterkeyhint="send" autocomplete="off" autocapitalize="sentences" placeholder="${esc(o.ph||"Your answer")}"><button class="fbtn pri">Send</button></div><div class="hint">${esc(o.hint||"")}</div>`;
 const i=inp.querySelector("input");const send=()=>{const v=i.value.trim();if(!v)return;
  if(o.full&&v.split(/\s+/).length<4){fb("A full sentence, please (4 words or more).","info");return}
  i.value="";i.blur();fb("");const E=check(v);const okT=o.target(v);
  if(!E.length&&okT){sfx.ok();box.me(esc(v));inp.innerHTML="";res({tries,text:v});return}
  tries++;sfx.bad();
  const lock=p=>{i.disabled=true;inp.querySelector("button").disabled=true;p.then(()=>{if(!alive(i))return;i.disabled=false;inp.querySelector("button").disabled=false})};
  if(E.length){box.me(markup(v,E),true);fb(E[0].why,"bad");const w=o.wrong[(tries-1)%o.wrong.length];lock(box.ai(w.w||o.who,w.t||w,w.id))}
  else{box.me(esc(v));const off=o.offFn?o.offFn(v):o.off;lock(box.ai(off.w||o.who,off.t||off,off.id))}
  if(tries>=2&&o.model)inp.querySelector(".hint").innerHTML=`Try something like: <b>${esc(o.model)}</b>`};
 inp.querySelector("button").onclick=send;i.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();send()}})})}
// small recorder (any number per screen)
let REC={mr:null};
function recBox(key,label){return `<div class="rec" data-rec="${key}"><button class="rbtn"><i></i></button><button class="pbtn" style="visibility:hidden">▶</button><span class="meta">${esc(label||"Tap the red button to record.")}</span></div>`}
function bindRec(s,key,onDone){const box=sc.querySelector(`[data-rec="${key}"]`);if(!box)return;const rb=box.querySelector(".rbtn"),pb=box.querySelector(".pbtn"),ms=box.querySelector(".meta");
 if(s[key]){pb.style.visibility="visible";ms.textContent="Recorded. Tap ▶ to listen, or record again."}
 rb.onclick=async()=>{if(REC.mr&&REC.mr.state==="recording"){REC.mr.stop();return}
  try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});const mr=new MediaRecorder(stream);REC.mr=mr;const ch=[];mr.ondataavailable=e=>ch.push(e.data);
   mr.onstop=()=>{stream.getTracks().forEach(t=>t.stop());REC[key]=URL.createObjectURL(new Blob(ch,{type:mr.mimeType}));s[key]=1;save();rb.classList.remove("on");pb.style.visibility="visible";ms.textContent="Recorded. Tap ▶ to listen.";onDone&&onDone()};
   mr.start();rb.classList.add("on");ms.textContent="Recording… tap again to stop."}catch(e){s[key]="nomic";save();ms.textContent="No microphone here. Say it aloud, then go on.";onDone&&onDone()}};
 pb.onclick=()=>{if(REC[key]){au.src=REC[key];au.play()}}}

// ================= WARM-UP =================
let wyrHold=false,oddHold=-1,culHold=false,aucHold=false;
AF.wyr=()=>({act:"would-you-rather",r(){const s=ss("wyr");s.k=s.k||0;s.pick=s.pick||{};s.why=s.why||{};
 task("<b>Choose</b> one answer. Then <b>say</b> or <b>type</b> why. Any reason is fine: just say what you think.");
 const draw=(auto)=>{const it=WYR[s.k];const p=s.pick[s.k];
  sc.innerHTML=actHead("would-you-rather")+(s.k===0?`<div class="card"><div class="who">Your teacher</div><div class="say">${esc(WYR_INTRO.t)}</div></div>`:"")+
  `<div class="card"><div class="who">Question ${s.k+1} of ${WYR.length}</div><div class="say big">${esc(it.q.t)}</div><button class="spk2" id="wq" style="margin-top:8px">🔊</button></div>
  <div class="opts3" style="grid-template-rows:repeat(2,56px)">${shuf(it.opts,st.seed+s.k).map(o=>`<button class="opt ${p===o?"sel":""}" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div><div id="mates" class="chatx"></div>
  <div id="wyrin" style="${p&&!wyrHold?"":"display:none"}"><div class="row"><input type="text" id="wi" placeholder="Because…" value="${esc(s.why[s.k]||"")}" enterkeyhint="done"><button class="fbtn pri" id="wsend">OK</button></div>${recBox("wr"+s.k,"Or tap the red button and say it.")}</div>`;
  $("#wq").onclick=()=>speak(it.q.t,$("#wq"));if(auto)speak(it.q.t,$("#wq"));bindSkip();
  const box=chatBox($("#mates"));if(p)it.mates.forEach(m=>{const d=document.createElement("div");d.className="msg";d.innerHTML=`<div class="av">${WHO[m.w][1]}</div><div class="bub ai"><div class="nm">${WHO[m.w][0]}</div>${esc(m.t)}</div><button class="spk3" data-say="${esc(m.t)}" data-who="${m.w}">🔊</button>`;$("#mates").appendChild(d)});
  sc.querySelectorAll("[data-o]").forEach(b=>b.onclick=async()=>{if(s.pick[s.k])return;sfx.tap();s.pick[s.k]=b.dataset.o;save();wyrHold=true;draw();
   const k=s.k;await speakSeq(it.mates.map(m=>[m.t,m.w]));wyrHold=false;const w=$("#wyrin");if(w&&s.k===k)w.style.display=""});
  const done=()=>{s.why[s.k]=($("#wi")||{}).value||s.why[s.k]||"(said aloud)";save();
   if(s.k<WYR.length-1){fb("Thanks! Next question.","ok");next(true,"Next ›",()=>{s.k++;save();draw(true)})}else{fb("Thanks! Interesting choices.","ok");next(true)}};
  if(p){$("#wsend").onclick=()=>{const v=$("#wi").value.trim();if(!v){fb("Write or say a reason, please.","info");return}$("#wi").blur();sfx.ok();done()};bindRec(s,"wr"+s.k,done)}
  if(s.why[s.k])done();else next(false)};draw(true)}});


// ================= CONTROLLED: Odd One Out =================
AF.odd=()=>({act:"odd-one-out",r(){const s=ss("odd");s.r=s.r||{};
 task("<b>Tap</b> the odd one out. Then <b>tap</b> the reason. A short reason is enough.");
 const draw=()=>{let h=actHead("odd-one-out");const n=Math.min(ODD.length,(Object.values(s.r).filter((r,j)=>r.done&&j!==oddHold).length)+1);
  for(let i=0;i<n;i++){const it=ODD[i],r=s.r[i]||(s.r[i]={});const C=shuf(it.cards.map((c,k)=>[...c,k]),st.seed+i*41);
   h+=`<div class="pc"><div class="pch"><span>Round ${i+1} / ${ODD.length}</span><span>🎩 Quizmaster</span></div><div class="pq">Which one is different?</div>
   <div class="oddg">${C.map(c=>`<button class="oddc ${r.pick!==undefined&&c[2]===it.a?"ok":""} ${(r.bad||[]).includes(c[2])?"bad":""}" data-i="${i}" data-k="${c[2]}"><span>${emo(c[0])}</span>${esc(c[1])}</button>`).join("")}</div>`;
   if(r.pick!==undefined){const R=shuf(it.reasons.map((t,k)=>[t,k]),st.seed+i*7);h+=`<div class="meta" style="margin:8px 0 4px">Why?</div><div class="opts3">${R.map(x=>`<button class="opt ${r.rdone&&x[1]===it.ra?"ok":""} ${(r.rbad||[]).includes(x[1])?"bad":""}" data-ri="${i}" data-r="${x[1]}">${esc(x[0])}</button>`).join("")}</div>`}
   if(r.rdone)h+=`<div class="msg" style="margin-top:8px"><div class="av">🎩</div><div class="bub ai"><div class="nm">Quizmaster</div>${esc(it.qm.t)}</div><button class="spk3" data-say="${esc(it.qm.t)}" data-who="Q">🔊</button></div>`;
   if(r.rdone&&it.say)h+=`<div class="card" style="margin-top:8px"><div class="who">🎤 Say it</div><div class="say">Say your reason out loud. For example: <b>${esc(ODD_MODEL)}</b></div>${recBox("oddsay")}</div>`;
   h+=`<div class="pf"><span class="pill ${r.done?(r.miss?"info":"ok"):""}">${r.done?(r.miss?"Got it now":"Correct"):""}</span><button class="why ${r.rdone?"on":""}" data-w="${i}">Why?</button></div><div class="whybox" id="ow${i}"><div>${esc(it.why)}</div><button class="spk2" data-say="${esc(it.why)}">🔊</button></div></div>`}
  const y=sc.scrollTop;sc.innerHTML=h;sc.scrollTop=y;bindSkip();
  sc.querySelectorAll(".oddc").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,k=+b.dataset.k,r=s.r[i],it=ODD[i];if(r.pick!==undefined)return;
   if(k===it.a){r.pick=k;sfx.ok()}else{(r.bad=r.bad||[]).push(k);r.miss=(r.miss||0)+1;sfx.bad();fb("Not that one. Look again.","bad");if(r.miss>=2)r.pick=it.a}save();draw()});
  sc.querySelectorAll("[data-ri]").forEach(b=>b.onclick=()=>{const i=+b.dataset.ri,k=+b.dataset.r,r=s.r[i],it=ODD[i];if(r.rdone)return;
   if(k===it.ra){r.rdone=1;sfx.ok();fb("")}else{(r.rbad=r.rbad||[]).push(k);r.miss=(r.miss||0)+1;sfx.bad();fb("Try another reason.","bad");if((r.rbad||[]).length>=2)r.rdone=1}
   if(r.rdone){r.done=!it.say;oddHold=i;const el=sc;speak(it.qm.t,null,"Q").then(()=>{oddHold=-1;if(alive(el)&&SCR[st.idx].id==="odd"){const y=sc.scrollTop;draw();sc.scrollTop=sc.scrollHeight}})}save();draw();sc.scrollTop=sc.scrollHeight});
  sc.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{const bx=$("#ow"+b.dataset.w);const on=!bx.classList.contains("on");bx.classList.toggle("on",on);if(on)speak(ODD[+b.dataset.w].why,bx.querySelector(".spk2"));else vo.pause()});
  const last=s.r[ODD.length-1];if(last&&last.rdone)bindRec(s,"oddsay",()=>{last.done=1;save();sfx.win();fb("Great. The quizmaster is impressed.","ok");next(true)});
  next(oddHold<0&&ODD.every((_,i)=>s.r[i]&&s.r[i].done))};oddHold=-1;draw()}});

// ================= CONTROLLED: Grammar Auction =================

// ================= greetings helpers =================
const FEEL=/\b(not bad|not great|not so good|not too bad|so-so|so so|all right|great|good|well|okay|ok|alright|tired|hungry|thirsty|happy|sad|sick|terrible|awful|bad|excellent|wonderful|amazing|fantastic|brilliant|lovely|cold|hot|bored|busy|nervous|scared|worried|sleepy|exhausted|better|hurt|perfect|super|cool|fine)\b/i;
const ASKBACK=/(and you|about you|and yourself|how are you|how's it going|how is it going|\byou\s*\?)/i;
const GREET=/\b(hi|hello|hey|good (morning|afternoon|evening)|morning|afternoon|evening)\b/i;
const NIGHT=/\bgood ?night\b/i;
const feelKey=v=>{const m=v.toLowerCase().replace(/\bi'?m\b|\bi am\b|\bvery\b|\breally\b|\bso\b(?!-| so)|\bpretty\b/g," ").match(FEEL);return m?m[1].replace(/\s+/g," ").replace(/^ok$/,"okay").replace(/^alright$/,"all right"):null};

// ================= FREER: Forbidden Words (no "fine", no answer twice, ask back) =================
AF.forbid=()=>({act:"forbidden-words",r(){const s=ss("fbd");
 task("Answer each person <b>and ask back</b>. 🚫 Banned word: <b>fine</b>. Don't give the same answer twice.");
 sc.innerHTML=actHead("forbidden-words")+`<div class="lab"><div class="card"><div class="big">🚫 fine</div><div class="say">${esc(FORBID_INTRO.t)}</div><button class="spk2" data-say="${esc(FORBID_INTRO.t)}" style="margin-top:6px">🔊</button></div><div id="chat" class="chatx"></div><div id="inp"></div></div>`;bindSkip();
 if(s.done){const box=chatBox($("#chat"));(s.log||[]).forEach(x=>box.me(esc(x)));box.sys("✅ Four answers, no “fine”.","ok");next(true);return}next(false);run();
 async function run(){const box=chatBox($("#chat")),inp=$("#inp");const used=[];s.log=[];
  await speak(FORBID_INTRO.t);if(!alive(inp))return;
  const MODELS=["I'm great, thanks. And you?","Not bad, thanks. How about you?","I'm tired, but okay. What about you?","I'm hungry! And you?"];
  for(let k=0;k<FORBID.length;k++){const f=FORBID[k];if(!alive(inp))return;await vIdle();if(!alive(inp))return;
   await box.ai(f.who,f.q.t);if(!alive(inp))return;
   const r=await turn(inp,box,{who:f.who,ph:"Your answer + a question back",hint:"Banned: fine. Used: "+(used.join(", ")||"nothing yet"),model:MODELS[k],wrong:FORBID_ERR,
    target:v=>!/\bfine\b/i.test(v)&&!!feelKey(v)&&!used.includes(feelKey(v))&&ASKBACK.test(v),
    offFn:v=>{if(/\bfine\b/i.test(v)){siren();return FORBID_BUZZ}const fk=feelKey(v);if(!fk)return FORBID_NOANS[f.who];if(used.includes(fk))return FORBID_SAME;return FORBID_NOBACK[f.who]}});
   used.push(feelKey(r.text));s.log.push(r.text);save();if(!alive(inp))return;await box.ai(f.who,f.back.t);await wait(250)}
  if(!alive(inp))return;box.ai("T",FORBID_END.t);sfx.win();box.sys("✅ Four answers, no “fine”.","ok");s.done=1;save();next(true)}}});

// ================= FREER: Random Situation (slot machine: who · when · mood) =================
let rsTok=0;
AF.rsit=()=>({act:"random-situation",r(){const s=ss("rsit");s.k=s.k||0;const tok=++rsTok;
 task("<b>Spin</b> the machine. Then talk: <b>say hello</b> for the time, <b>answer and ask back</b>, and <b>react</b> to their news. Short answers are fine.");
 const REELS=[["🍔 Hurley","🤠 Sawyer","🧢 Kate","🎸 Charlie","🩺 Jack"],["🌅 7 am","🌞 1 pm","🌙 10 pm","🌆 7 pm"],["😫 starving","😏 grumpy","😴 sleepy","😄 happy"]];
 const draw=()=>{const all=s.k>=RSIT.length;const R=RSIT[Math.min(s.k,RSIT.length-1)];
  sc.innerHTML=actHead("random-situation")+`<div class="card"><div class="say">${esc(RSIT_INTRO.t)}</div><button class="spk2" data-say="${esc(RSIT_INTRO.t)}" style="margin-top:6px">🔊</button></div>
  <div class="card slot"><div class="who">🎰 Spin ${Math.min(s.k+1,RSIT.length)} of ${RSIT.length}</div><div class="reels" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0">${[0,1,2].map(i=>`<div class="reel" id="rl${i}" style="border:1px solid var(--line,#ddd);border-radius:10px;padding:10px 4px;text-align:center;font-size:14px;min-height:44px">${all||s.spun?esc(R.reels[i]):"❔"}</div>`).join("")}</div>
  ${all?"":`<button class="opt" id="spin" style="width:100%" ${s.spun?"disabled":""}>${s.k?"🎰 Spin again":"🎰 Spin"}</button>`}</div><div id="chat" class="chatx"></div><div id="inp"></div>`;bindSkip();
  if(all){chatBox($("#chat")).sys("✅ Two situations done.","ok");next(true);return}
  next(false);if(s.spun){s.spun=0;save();draw();return}
  $("#spin").onclick=()=>{const b=$("#spin");b.disabled=true;sfx.tap();let n=0;const iv=setInterval(()=>{[0,1,2].forEach(i=>{const e=$("#rl"+i);if(e)e.textContent=REELS[i][(n+i*2)%REELS[i].length]});n++;if(n%2)tone(600+n*20,.04,"triangle",.03);
   if(n>14){clearInterval(iv);if(tok!==rsTok)return;[0,1,2].forEach(i=>{const e=$("#rl"+i);if(e)e.textContent=R.reels[i]});sfx.ok();s.spun=1;save();talk(R)}},80)}};
 async function talk(R){const box=chatBox($("#chat")),inp=$("#inp");const who=R.who;
  const T={greet:v=>GREET.test(v)&&!NIGHT.test(v)&&!(R.when==="morning"&&/\b(evening|afternoon)\b/i.test(v))&&!(R.when==="evening"&&/\b(morning|afternoon)\b/i.test(v)),
   answer:v=>!!feelKey(v)&&ASKBACK.test(v),
   react_bad:v=>/(sorry|oh no|too bad|that's bad|terrible|poor you|oh dear|awful)/i.test(v),
   react_good:v=>/(good to hear|glad|great|nice|cool|wow|congrat|well done|lucky|awesome|good for you|that's good|amazing)/i.test(v)&&!/(sorry|oh no)/i.test(v)};
  for(const t of R.turns){if(!alive(inp)||tok!==rsTok)return;await vIdle();if(!alive(inp)||tok!==rsTok)return;await box.ai(who,t.ai.t);if(!alive(inp)||tok!==rsTok)return;
   await turn(inp,box,{who,hint:t.hint,model:t.model,wrong:RSIT_ERR,target:T[t.target],
    offFn:v=>{if(t.target==="greet"){if(NIGHT.test(v))return RSIT_NIGHT[who];if(GREET.test(v))return RSIT_WRONGTIME[who]}return (RSIT_OFF[t.target]||{})[who]||RSIT_ERR[0]}});await wait(250)}
  if(!alive(inp)||tok!==rsTok)return;await box.ai(who,R.end.t);if(!alive(inp)||tok!==rsTok)return;sfx.win();
  s.k++;s.spun=0;save();
  if(s.k>=RSIT.length){box.ai("T",RSIT_DONE.t);box.sys("✅ Two situations done.","ok");next(true)}
  else{const d=document.createElement("div");d.innerHTML=`<button class="opt" id="spin2" style="width:100%;margin-top:10px">🎰 Next spin</button>`;$("#chat").appendChild(d);sc.scrollTop=sc.scrollHeight;$("#spin2").onclick=()=>{draw();sc.scrollTop=0}}}
 draw()}});
