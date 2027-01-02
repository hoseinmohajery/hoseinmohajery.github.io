// Station L2-01 · library activity screens (uses station.js helpers: task, next, fb, sc, sfx, speak, ss, save, st, esc, shuf, check, markup).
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
  if(E.length){box.me(markup(v,E),true);fb(E[0].why,"bad");const w=o.wrong[(tries-1)%o.wrong.length];lock(box.ai(o.who,w.t||w,w.id))}
  else{box.me(esc(v));lock(box.ai(o.who,o.off.t||o.off,o.off.id))}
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

// small helpers for this lesson
const words=v=>v.trim().split(/\s+/).filter(Boolean).length;
const bubble=(who,t,lbl)=>`<div class="msg" style="margin:0 0 6px"><div class="av">${WHO[who][1]}</div><div class="bub ai"><div class="nm">${esc(WHO[who][0])}${lbl?" · "+esc(lbl):""}</div>${esc(t)}</div><button class="spk3" data-say="${esc(t)}" data-who="${who}">🔊</button></div>`;
const teach=t=>`<div class="card"><div class="who">Your teacher</div><div class="say">${esc(t)}</div><button class="spk2" data-say="${esc(t)}" style="margin-top:6px">🔊</button></div>`;

// ================= WARM-UP: Two Truths and a Lie =================
let ttHold=false;
AF.tt=()=>({act:"two-truths-and-a-lie",r(){const s=ss("tt");s.f=s.f||["","",""];
 task("<b>Listen</b> to Hurley's 3 facts and <b>tap</b> the lie. Then <b>write</b> 3 quick facts about <b>you</b>: 2 true, 1 lie. No planning: just write!");
 const draw=()=>{let h=actHead("two-truths-and-a-lie")+teach(TT_INTRO.t);
  h+=`<div class="pc">${TT_H.map((x,i)=>bubble("H",x.t,"fact "+(i+1))).join("")}
  <div class="pq" style="margin-top:6px">Which one is the lie?</div><div class="opts3" style="grid-template-columns:repeat(3,1fr);grid-template-rows:48px">${[0,1,2].map(i=>{let c="opt";if(s.g!==undefined){if(i===TT_LIE)c+=" ok";else if(i===s.g)c+=" bad";else c+=" dim"}return `<button class="${c}" data-g="${i}" ${ttHold||s.g!==undefined?"disabled":""}>${i+1}</button>`}).join("")}</div>
  ${s.g!==undefined?`<div style="margin-top:8px">${bubble("H",(s.g===TT_LIE?TT_RIGHT:TT_WRONG).t)}</div>`:""}</div>`;
  if(s.g!==undefined&&!ttHold){h+=teach(TT_YOU.t)+`<div class="pc">${[0,1,2].map(i=>`<div class="row" style="margin-bottom:6px"><b style="width:22px;align-self:center">${i+1}</b>${s.done?`<div class="say" style="flex:1">${s.html?s.html[i]:esc(s.f[i])}</div>`:`<input type="text" id="tf${i}" value="${esc(s.f[i])}" placeholder="${["I have two brothers.","I play the piano.","I never drink coffee."][i]}" enterkeyhint="next">`}</div>`).join("")}
   <div class="pq" style="margin-top:6px">Which one is <b>your</b> lie? (secret)</div><div class="opts3" style="grid-template-columns:repeat(3,1fr);grid-template-rows:48px">${[0,1,2].map(i=>`<button class="opt ${s.lie===i?"sel":""}" data-l="${i}" ${s.done?"disabled":""}>${i+1}</button>`).join("")}</div>
   ${s.done?"":`<button class="more" id="ttgo">Let Charlie guess</button>`}
   ${s.cg!==undefined?`<div style="margin-top:8px">${bubble("R",TT_GUESS[s.cg].t)}${s.rev?bubble("R",(s.cg===s.lie?TT_R_RIGHT:TT_R_WRONG).t):""}</div>`:""}</div>`}
  const y=sc.scrollTop;sc.innerHTML=h;sc.scrollTop=y;bindSkip();
  sc.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{if(s.g!==undefined||ttHold)return;s.g=+b.dataset.g;s.g===TT_LIE?sfx.ok():sfx.bad();save();ttHold=true;draw();
   speak((s.g===TT_LIE?TT_RIGHT:TT_WRONG).t,null,"H").then(()=>{ttHold=false;if(SCR[st.idx].id==="tt"){draw();speak(TT_YOU.t);sc.scrollTop=sc.scrollHeight}})});
  [0,1,2].forEach(i=>{const e=$("#tf"+i);if(e)e.oninput=()=>{s.f[i]=e.value;save()}});
  sc.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{sfx.tap();s.lie=+b.dataset.l;save();draw()});
  const go=$("#ttgo");if(go)go.onclick=async()=>{[0,1,2].forEach(i=>{const e=$("#tf"+i);if(e)s.f[i]=e.value.trim()});
   if(s.f.some(x=>words(x)<2)){fb("Write three short facts (2 words or more each).","info");return}
   if(s.lie===undefined){fb("Tap the number of your lie.","info");return}
   document.activeElement&&document.activeElement.blur();
   const bad=s.f.map(x=>check(x));s.html=s.f.map((x,i)=>bad[i].length?markup(x,bad[i]):esc(x));
   fb(bad.some(e=>e.length)?"Small fixes are shown in red and green. That's fine in a warm-up!":"","info");
   s.done=1;s.cg=st.seed%3;save();ttHold=true;draw();sc.scrollTop=sc.scrollHeight;
   await speak(TT_GUESS[s.cg].t,null,"R");if(SCR[st.idx].id!=="tt")return;s.rev=1;save();draw();sc.scrollTop=sc.scrollHeight;
   await speak((s.cg===s.lie?TT_R_RIGHT:TT_R_WRONG).t,null,"R");ttHold=false;if(SCR[st.idx].id!=="tt")return;
   if(s.cg!==s.lie){sfx.win();fb("Bonus! Charlie guessed wrong.","ok")}else fb("Charlie found your lie. Good game!","ok");next(true)};
  next(!!(s.rev&&!ttHold))};
 const first=s.g===undefined;ttHold=first;draw();
 if(first)speakSeq([[TT_INTRO.t,"T"],...TT_H.map(x=>[x.t,"H"])]).then(()=>{if(SCR[st.idx].id==="tt"&&s.g===undefined){ttHold=false;draw()}})}});

// ================= FREER: Speed Dating (speed friending · choose your tent neighbour) =================
AF.speed=()=>({act:"speed-dating",r(){const s=ss("speed");s.i=s.i||0;s.log=s.log||{};
 const isQ=v=>/^(do|does|what|when|where|how|why|who|which|are|is|can|have|did)\b/i.test(v.trim());
 const draw=()=>{let h=actHead("speed-dating")+`<div class="card"><div class="big">🏕 Island Tent-Neighbour Finder</div><div class="meta">Meet 3 survivors. Ask each one 2 questions (Do you…? What time do you…? How often…?). Then choose your neighbour.</div></div>`;
  h+=`<div class="chips" style="margin-bottom:8px">${SPEED.map((p,i)=>`<span class="chip sm ${i<s.i?"done":i===s.i?"sel":""}">${WHO[p.who][1]} ${p.name}${i<s.i?" ✓":""}</span>`).join("")}</div>`;
  h+=`<div id="chat" class="chatx"></div><div id="inp"></div>`;
  sc.innerHTML=h;bindSkip()};
 if(s.done){task("You chose your tent neighbour. Press <b>Next</b>.");draw();const box=chatBox($("#chat"));box.me(esc(s.why));box.sys("✅ "+esc(SPEED_END.t),"ok");next(true);return}
 task("<b>Ask</b> each survivor <b>2 questions</b> about their habits. Start with <b>Do you…?</b> or a question word. Then answer their question.");
 draw();next(false);run();
 async function run(){const inp=$("#inp");const box=chatBox($("#chat"));
  if(s.i===0&&!s.intro){s.intro=1;save();await box.ai("H",SPEED_INTRO.t)}
  for(;s.i<SPEED.length;){const P=SPEED[s.i];if(!alive(inp))return;
   await vIdle();if(!alive(inp))return;await box.ai(P.who,P.hi.t);
   for(let q=0;q<2;q++){if(!alive(inp))return;
    const v=await new Promise(res=>{inp.innerHTML=`<div class="row"><input type="text" enterkeyhint="send" autocomplete="off" placeholder="${q?"Another question…":"Do you …?"}"><button class="fbtn pri">Ask</button></div><div class="hint">Question ${q+1} of 2 for ${esc(P.name)}</div>`;
     const i=inp.querySelector("input"),b=inp.querySelector("button");
     const send=()=>{const v=i.value.trim();if(!v)return;if(words(v)<3){fb("Ask a full question (3 words or more).","info");return}
      if(!isQ(v)){sfx.bad();fb("That's not a question yet. Start with Do you…, Does…, or What time…","bad");i.disabled=b.disabled=true;speak(SPEED_ASK.t).then(()=>{if(alive(i)){i.disabled=b.disabled=false}});return}
      const E=check(v);if(E.length){sfx.bad();box.me(markup(v,E),true);fb(E[0].why+" Ask again.","bad");i.value="";return}
      i.value="";i.blur();fb("");sfx.ok();res(v)};
     b.onclick=send;i.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();send()}})});
    if(!alive(inp))return;inp.innerHTML="";box.me(esc(/\?$/.test(v)?v:v+"?"));
    const hit=P.ans.find(a=>a[0].test(v));await box.ai(P.who,(hit?hit[1]:P.def).t)}
   if(!alive(inp))return;await box.ai(P.who,P.back.t);
   const a=await new Promise(res=>{inp.innerHTML=`<div class="row"><input type="text" enterkeyhint="send" placeholder="Yes, I do. / No, I don't. …"><button class="fbtn pri">Send</button></div><div class="hint">A short answer is fine.</div>`;
    const i=inp.querySelector("input"),b=inp.querySelector("button");const send=()=>{const v=i.value.trim();if(!v)return;i.blur();res(v)};b.onclick=send;i.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();send()}})});
   if(!alive(inp))return;inp.innerHTML="";const E=check(a);box.me(E.length?markup(a,E):esc(a),E.length>0);if(E.length)fb(E[0].why,"info");
   await box.ai(P.who,SPEED_OK[s.i].t);s.i++;save();
   if(!alive(inp))return;sc.querySelectorAll(".chips .chip").forEach((c,k)=>{c.className="chip sm "+(k<s.i?"done":k===s.i?"sel":"")})}
  await vIdle();if(!alive(inp))return;
  task("<b>Choose</b> your tent neighbour. Then <b>write</b> why in one sentence about him or her: use <b>-s</b> or <b>doesn't</b> (he gets up… / she doesn't snore…).");
  inp.innerHTML=`<div class="pc"><div class="pq">Who sleeps next to you?</div><div class="opts3" style="grid-template-columns:repeat(3,1fr);grid-template-rows:48px">${SPEED.map((p,k)=>`<button class="opt" data-p="${k}">${WHO[p.who][1]} ${p.name}</button>`).join("")}</div>
   <div class="row" style="margin-top:8px"><input type="text" id="spw" placeholder="I choose … because he / she …" enterkeyhint="done"><button class="fbtn pri" id="spb">Choose</button></div></div>`;sc.scrollTop=sc.scrollHeight;
  inp.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{sfx.tap();s.pick=+b.dataset.p;save();inp.querySelectorAll("[data-p]").forEach(x=>x.classList.toggle("sel",+x.dataset.p===s.pick))});
  $("#spb").onclick=()=>{const v=$("#spw").value.trim();if(s.pick===undefined){fb("Tap a survivor first.","info");return}
   if(words(v)<5){fb("Write one sentence: who and why (5 words or more).","info");return}
   const E=check(v);if(E.length){sfx.bad();fb(E[0].why,"bad");box.me(markup(v,E),true);return}
   if(!/\b(he|she)\s+(doesn't|does not|never|always|usually|often|sometimes|really|also|just)?\s*[a-z]+s\b/i.test(v)&&!/\bdoesn't\b/i.test(v)){sfx.bad();fb("Add a fact with -s or doesn't: he plays… / she doesn't snore…","info");return}
   $("#spw").blur();s.why=v;s.done=1;save();inp.innerHTML="";box.me(esc(v));sfx.win();box.ai("H",SPEED_END.t).then(()=>{if(alive(sc))next(true)});box.sys("✅ Tent map updated.","ok");fb("Great questions!","ok")}}}});

// ================= FREER: My Secret Life =================
AF.secret=()=>({act:"my-secret-life",r(){const s=ss("secret");
 const T={any:v=>words(v)>=4,routine:v=>/\b(every|always|usually|often|sometimes|never|normally)\b/i.test(v),freq:v=>/\b(always|usually|often|sometimes|never|rarely|every|once|twice|times)\b/i.test(v),now:v=>/\b(i'm|i am)\s+(\w+ )?\w+ing\b/i.test(v.replace(/’/g,"'")),adv:v=>/\b(always|usually|often|sometimes|never|rarely)\b/i.test(v)};
 const head=()=>actHead("my-secret-life")+`<div class="card"><div class="big">📰 The Island Gazette</div><div class="meta">${s.id?"Your secret life: <b>"+esc(s.id)+"</b>":"Everybody on this island has a secret life. What's yours?"}</div></div>`;
 if(!s.id){task("<b>Choose</b> your secret life. Then a reporter interviews you. Use <b>always, usually, often, sometimes, never</b> (3 or more).");
  sc.innerHTML=head()+`<div class="opts3" style="grid-template-rows:none;gap:8px">${SECRET_IDS.map(x=>`<button class="opt" data-i="${esc(x)}">${esc(x)}</button>`).join("")}</div>`;bindSkip();
  sc.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{sfx.ok();s.id=b.dataset.i;save();SCR[st.idx].r()});next(false);return}
 task("<b>Answer</b> the reporter in <b>full sentences</b> (4 words or more). Use <b>always, usually, often, sometimes, never</b>: 3 or more in the whole interview.");
 sc.innerHTML=head()+`<div class="lab"><div id="chat" class="chatx"></div><div id="inp"></div></div>`;bindSkip();
 if(s.done){chatBox($("#chat")).sys("✅ Interview finished. Front page tomorrow!","ok");next(true);return}next(false);run();
 async function run(){const box=chatBox($("#chat")),inp=$("#inp");const A=[];
  const one=async(q,o)=>{await vIdle();if(!alive(inp))return null;box.ai("G",q.t);const r=await turn(inp,box,Object.assign({who:"G",full:true,wrong:SECRET_ERR},o));A.push(r.text);await wait(250);return r};
  for(const c of SECRET_Q){if(!alive(inp))return;if(await one(c.q,{target:T[c.target],hint:c.hint,model:c.model,off:c.off})===null)return}
  const cnt=()=>(A.join(" ").match(/\b(always|usually|often|sometimes|never|rarely|normally)\b/gi)||[]).length;
  for(const x of SECRET_EXTRA){if(cnt()>=3)break;if(!alive(inp))return;if(await one(x,{target:T.adv,hint:"I always … / I never …",model:x===SECRET_EXTRA[0]?"I always check that nobody is watching.":"I never tell Sawyer anything.",off:SECRET_ADV_OFF})===null)return}
  await vIdle();if(!alive(inp))return;box.ai("G",SECRET_END.t);sfx.win();box.sys(`✅ Interview finished. You used ${cnt()} frequency words.`,"ok");s.done=1;save();await vIdle();if(alive(inp))next(true)}}});

// ================= PRODUCTION: A Day as Someone Else =================
AF.dayas=()=>({act:"a-day-as-someone-else",r(){const s=ss("dayas");
 const LK=/\b(first|then|after that|later|next|in the evening|finally|afterwards|at night|in the afternoon)\b/gi;
 const T={first:v=>/\b(first|at (\d|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|sunrise|dawn))\b/i.test(v),linker:v=>new RegExp(LK.source,"i").test(v),ifwere:v=>/\bif i were\b.*\bwould have\s+\w+/i.test(v)};
 const pack=`<div class="card"><div class="who">Language pack</div><div class="chips">${DAYAS_PACK.map(w=>`<span class="chip sm">${esc(w)}</span>`).join("")}</div></div>`;
 if(s.p===undefined){task("<b>Choose</b> who you are today. Read the language pack. Then Charlie asks about your day.");
  sc.innerHTML=actHead("a-day-as-someone-else")+pack+`<div class="opts3" style="grid-template-rows:none;gap:8px">${DAYAS_WHO.map((p,i)=>`<button class="opt" data-p="${i}" style="height:auto;min-height:56px;padding:8px">${p[0]} <b>${esc(p[1])}</b> · ${esc(p[2])}</button>`).join("")}</div>`;bindSkip();
  sc.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{sfx.ok();s.p=+b.dataset.p;save();SCR[st.idx].r()});next(false);return}
 const P=DAYAS_WHO[s.p];
 task(`You are <b>${esc(P[1])}</b> today. <b>Answer</b> Charlie in <b>full sentences</b>. Use <b>First, Then, After that…</b> (3 or more), and one <b>If I were…, I would have…</b>.`);
 sc.innerHTML=actHead("a-day-as-someone-else")+`<div class="card"><div class="big">${P[0]} A day as ${esc(P[1])}</div><div class="meta">${esc(P[2])}</div></div>`+pack+`<div class="lab"><div id="chat" class="chatx"></div><div id="inp"></div></div>`;bindSkip();
 if(s.done){chatBox($("#chat")).sys("✅ Great day. You told it really well.","ok");next(true);return}next(false);run();
 async function run(){const box=chatBox($("#chat")),inp=$("#inp");const A=[];
  const one=async(q,o)=>{await vIdle();if(!alive(inp))return null;box.ai("R",q.t);const r=await turn(inp,box,Object.assign({who:"R",full:true,wrong:DAYAS_ERR},o));A.push(r.text);await wait(250);return r};
  for(let k=0;k<3;k++){const c=DAYAS_Q[k];if(await one(c.q,{target:T[c.target],hint:c.hint,model:c.model,off:c.off})===null)return}
  if((A.join(" ").match(LK)||[]).length<3){if(await one(DAYAS_MORE,{target:T.linker,hint:"Then I … / After that, I … / Finally, I …",model:"After that, I help Hurley with the fish.",off:DAYAS_MORE})===null)return}
  const c=DAYAS_Q[3];const m=["If I were Jack, I would have slept more today.","If I were Hurley, I would have eaten the last mango.","If I were the boar, I would have stayed in the jungle."][s.p];
  if(await one(c.q,{target:T.ifwere,hint:c.hint,model:m,off:c.off})===null)return;
  await vIdle();if(!alive(inp))return;box.ai("R",DAYAS_END.t);sfx.win();box.sys("✅ Great day. You told it really well.","ok");s.done=1;save();await vIdle();if(alive(inp))next(true)}}});
