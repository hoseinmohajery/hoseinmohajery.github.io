// Station v3 · library activity screens (uses station.js helpers: task, next, fb, sc, sfx, speak, ss, save, st, esc, shuf, check, markup).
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

// ================= WARM-UP: What's in the Picture? =================
AF.pic=()=>({act:"what-s-in-the-picture",r(){const s=ss("wpic");s.a=s.a||{};s.t=s.t||{};
 task("Kate sees a <b>different</b> picture. <b>Listen</b> to each line. Is it the same in <b>your</b> picture? If not, <b>say</b> what's in yours.");
 const draw=()=>{const n=Object.keys(s.a).length;const all=n>=PIC_KATE.length;
  let h=actHead("what-s-in-the-picture")+`<div class="slide"><div class="vis"><img src="img/p1_camp.jpg" alt="Your picture"></div><div class="cap" style="height:40px;font-size:16px">Your picture</div></div>`;
  PIC_KATE.forEach((k,i)=>{if(i>n)return;const r=s.a[i];
   h+=`<div class="pc"><div class="msg" style="margin:0"><div class="av">🧢</div><div class="bub ai"><div class="nm">Kate</div>${esc(k.s.t)}</div><button class="spk3" data-say="${esc(k.s.t)}" data-who="K">🔊</button></div>`;
   if(r===undefined)h+=`<div class="opts2" style="margin-top:8px"><button class="opt" data-d="0" data-i="${i}">Same in mine</button><button class="opt" data-d="1" data-i="${i}">Different</button></div>`;
   else{const ok=(r==="1")===k.diff;h+=`<div class="pf" style="margin-top:6px"><span class="pill ${ok?"ok":"info"}">${ok?(k.diff?"Yes, it's different":"Yes, same"):(k.diff?"Look again: it's different":"Look again: it's the same")}</span></div>`;
    if(k.diff)h+=s.t[i]?`<div class="say" style="margin-top:6px">You: ${s.t[i].html}</div><div class="meta">Kate hears: ${esc(k.fix)}</div>`:`<div class="row"><input type="text" id="pt${i}" placeholder="In my picture, …" enterkeyhint="done"><button class="fbtn pri" data-t="${i}">OK</button></div>`}
   h+=`</div>`});
  if(all&&PIC_KATE.every((k,i)=>!k.diff||s.t[i]))h+=`<div class="pc"><div class="msg" style="margin:0"><div class="av">🧢</div><div class="bub ai"><div class="nm">Kate</div>${esc(PIC_END.t)}</div></div><div class="slide" style="margin-top:8px"><div class="vis"><img src="img/camp_b.jpg" alt="Kate's picture"></div><div class="cap" style="height:40px;font-size:16px">Kate's picture</div></div></div>`;
  const y=sc.scrollTop;sc.innerHTML=h;sc.scrollTop=y;bindSkip();
  sc.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;s.a[i]=b.dataset.d;const ok=(b.dataset.d==="1")===PIC_KATE[i].diff;ok?sfx.ok():sfx.bad();save();
   if(!PIC_KATE[i].diff&&i+1<PIC_KATE.length)setTimeout(()=>speak(PIC_KATE[i+1].s.t,null,"K"),300);draw();sc.scrollTop=sc.scrollHeight});
  sc.querySelectorAll("[data-t]").forEach(b=>{const i=+b.dataset.t;const inp=$("#pt"+i);inp.onkeydown=e=>{if(e.key==="Enter")b.click()};b.onclick=()=>{const v=inp.value.trim();if(!v){fb("Write a few words, please.","info");return}inp.blur();
   const E=check(v);s.t[i]={v,html:E.length?markup(v,E):esc(v)};fb(E.length?"Small fix shown in red and green. That's fine in a warm-up!":"Thanks!",E.length?"info":"ok");sfx.ok();save();
   if(i+1<PIC_KATE.length)setTimeout(()=>speak(PIC_KATE[i+1].s.t,null,"K"),300);else setTimeout(()=>{speak(PIC_END.t,null,"K");sfx.win()},300);draw();sc.scrollTop=sc.scrollHeight}});
  const fin=all&&PIC_KATE.every((k,i)=>!k.diff||s.t[i]);
  if(fin){const got=PIC_KATE.filter((k,i)=>(s.a[i]==="1")===k.diff).length;fb(`You found ${got} of ${PIC_KATE.length}. Here is Kate's picture.`,"ok")}
  next(fin)};
 draw();if(!Object.keys(s.a).length)speak(PIC_KATE[0].s.t,null,"K")}});

// ================= CONTROLLED: Odd One Out =================
AF.odd=()=>({act:"odd-one-out",r(){const s=ss("odd");s.r=s.r||{};
 task("<b>Tap</b> the odd one out. Then <b>tap</b> the reason. A short reason is enough.");
 const draw=()=>{let h=actHead("odd-one-out");const n=Math.min(ODD.length,(Object.values(s.r).filter((r,j)=>r.done&&j!==oddHold).length)+1);
  for(let i=0;i<n;i++){const it=ODD[i],r=s.r[i]||(s.r[i]={});const C=shuf(it.cards.map((c,k)=>[...c,k]),st.seed+i*41);
   h+=`<div class="pc"><div class="pch"><span>Round ${i+1} / ${ODD.length}</span><span>🎩 Quizmaster</span></div><div class="pq">Which one is different?</div>
   <div class="oddg ${ODD[i].cards[0][1].length>12?"sent":""}">${C.map(c=>`<button class="oddc ${r.pick!==undefined&&c[2]===it.a?"ok":""} ${(r.bad||[]).includes(c[2])?"bad":""}" data-i="${i}" data-k="${c[2]}"><span>${emo(c[0])}</span>${esc(c[1])}</button>`).join("")}</div>`;
   if(r.pick!==undefined){const R=shuf(it.reasons.map((t,k)=>[t,k]),st.seed+i*7);h+=`<div class="meta" style="margin:8px 0 4px">Why?</div><div class="opts3">${R.map(x=>`<button class="opt ${r.rdone&&x[1]===it.ra?"ok":""} ${(r.rbad||[]).includes(x[1])?"bad":""}" data-ri="${i}" data-r="${x[1]}">${esc(x[0])}</button>`).join("")}</div>`}
   if(r.rdone)h+=`<div class="msg" style="margin-top:8px"><div class="av">🎩</div><div class="bub ai"><div class="nm">Quizmaster</div>${esc(it.qm.t)}</div><button class="spk3" data-say="${esc(it.qm.t)}" data-who="Q">🔊</button></div>`;
   if(r.rdone&&it.say)h+=`<div class="card" style="margin-top:8px"><div class="who">🎤 Say it</div><div class="say">Say your reason out loud. For example: <b>${esc(ODD_MODEL)}</b></div>${recBox("oddsay")}</div>`;
   h+=`<div class="pf"><span class="pill ${r.done?(r.miss?"info":"ok"):""}">${r.done?(r.miss?"Got it now":"Correct"):""}</span><button class="why ${r.rdone?"on":""}" data-w="${i}">Why?</button></div><div class="whybox" id="ow${i}"><div>${esc(it.why)}</div><button class="spk2" data-say="${esc(it.why)}">🔊</button></div></div>`}
  const y=sc.scrollTop;sc.innerHTML=h;sc.scrollTop=y;bindSkip();
  sc.querySelectorAll(".oddc").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,k=+b.dataset.k,r=s.r[i],it=ODD[i];if(r.pick!==undefined)return;
   if(k===it.a){r.pick=k;sfx.ok()}else{(r.bad=r.bad||[]).push(k);r.miss=(r.miss||0)+1;sfx.bad();fb(typeof ODD_FB!=="undefined"?ODD_FB:"Not that one.","bad");if(r.miss>=2)r.pick=it.a}save();draw()});
  sc.querySelectorAll("[data-ri]").forEach(b=>b.onclick=()=>{const i=+b.dataset.ri,k=+b.dataset.r,r=s.r[i],it=ODD[i];if(r.rdone)return;
   if(k===it.ra){r.rdone=1;sfx.ok();fb("")}else{(r.rbad=r.rbad||[]).push(k);r.miss=(r.miss||0)+1;sfx.bad();fb("Try another reason.","bad");if((r.rbad||[]).length>=2)r.rdone=1}
   if(r.rdone){r.done=!it.say;oddHold=i;const el=sc;speak(it.qm.t,null,"Q").then(()=>{oddHold=-1;if(alive(el)&&SCR[st.idx].id==="odd"){const y=sc.scrollTop;draw();sc.scrollTop=sc.scrollHeight}})}save();draw();sc.scrollTop=sc.scrollHeight});
  sc.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{const bx=$("#ow"+b.dataset.w);const on=!bx.classList.contains("on");bx.classList.toggle("on",on);if(on)speak(ODD[+b.dataset.w].why,bx.querySelector(".spk2"));else vo.pause()});
  const last=s.r[ODD.length-1];if(last&&last.rdone)bindRec(s,"oddsay",()=>{last.done=1;save();sfx.win();fb("Great. The quizmaster is impressed.","ok");next(true)});
  next(oddHold<0&&ODD.every((_,i)=>s.r[i]&&s.r[i].done))};oddHold=-1;draw()}});

// ================= CONTROLLED: Grammar Auction =================
AF.auction=()=>({act:"grammar-auction",r(){const s=ss("auc");s.bid=s.bid||AUCTION.map(()=>0);s.fx=s.fx||{};
 const left=()=>100-s.bid.reduce((a,b)=>a+b,0);
 const draw=()=>{let h=actHead("grammar-auction");
  if(!s.closed){task("You have <b>100 coins</b>. <b>Bid</b> on the sentences you think are <b>correct</b> (+ / −). Then tap <b>Close the auction</b>.");
   h+=`<div class="cap2"><span>🪙 Coins left</span><b>${left()}</b></div>`+AUCTION.map((a,i)=>`<div class="pc auc"><div class="pch"><span>Sentence ${i+1}</span><span>${s.bid[i]?"Your bid":""}</span></div><div class="asent">${esc(a.s)}</div>
    <div class="bidrow"><button class="bb" data-m="${i}">−</button><b>${s.bid[i]}</b><button class="bb" data-p="${i}">+</button></div></div>`).join("")+`<button class="more" id="close">Close the auction</button>`;
   sc.innerHTML=h;bindSkip();
   sc.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{const i=+b.dataset.p;if(left()<10){sfx.bad();fb("No coins left.","info");return}sfx.tap();s.bid[i]+=10;save();const y=sc.scrollTop;draw();sc.scrollTop=y});
   sc.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{const i=+b.dataset.m;if(!s.bid[i])return;sfx.tap();s.bid[i]-=10;save();const y=sc.scrollTop;draw();sc.scrollTop=y});
   $("#close").onclick=()=>{if(left()>70){fb("Spend at least 30 coins first.","info");return}s.closed=1;save();aucHold=true;draw();sc.scrollTop=0;speakSeq([[AUC_RIVAL.t,"S"],[AUC_END.t,"Q"]]).then(()=>{aucHold=false;if(SCR[st.idx].id==="auction"){draw();sc.scrollTop=0}})};
   next(false);return}
  if(aucHold){task("<b>Listen.</b> The auction is closing…");sc.innerHTML=h+[[AUC_RIVAL,"S"],[AUC_END,"Q"]].map(([l,w])=>`<div class="msg"><div class="av">${WHO[w][1]}</div><div class="bub ai"><div class="nm">${esc(WHO[w][0])}</div>${esc(l.t)}</div></div>`).join("");next(false);return}
  const mine=AUCTION.map((a,i)=>s.bid[i]>0&&s.bid[i]>=a.rival);
  const good=AUCTION.reduce((t,a,i)=>t+(a.ok?s.bid[i]:0),0),spent=100-left();const pct=spent?Math.round(good/spent*100):0;
  const toFix=AUCTION.map((a,i)=>i).filter(i=>mine[i]&&!AUCTION[i].ok);
  task(toFix.length?"<b>Fix</b> every wrong sentence you bought: tap the wrong word, then tap the fix.":"See what you bought. Tap <b>Why?</b> for the reason. Then press <b>Next</b>.");
  h+=`<div class="card"><div class="score">${pct}% of your coins on good English</div><div class="bar"><i style="width:${pct}%"></i></div><div class="meta" style="margin-top:6px">${typeof AUC_NOTE!=="undefined"?AUC_NOTE:""}</div></div>`;
  h+=AUCTION.map((a,i)=>{const T=toksOf(a.s),f=s.fx[i]||{};const sold=mine[i]?"Sold to you":(a.rival?"Sold to Sawyer":"Not sold");
   let body;if(!a.ok&&mine[i]&&!f.done){body=`<div class="asent">${joinToks(T.map((t,j)=>`<span class="tok ${j===a.w&&f.found?"bad":"tap"}" data-t="${i}:${j}">${esc(t)}</span>`))}</div>`+(f.found?`<div class="opts3">${shuf(a.fix,st.seed+i).map(o=>`<button class="opt ${(f.bad||[]).includes(o)?"bad":""}" data-fx="${i}" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>`:"")}
   else if(!a.ok){body=`<div class="asent">${joinToks(T.map((t,j)=>j===a.w?`<span class="tok bad">${esc(t)}</span> <span class="tok fix">${a.a[0]==="(no word)"?"—":esc(a.a[0])}</span>`:esc(t)))}</div>`}
   else body=`<div class="asent">${esc(a.s)}</div>`;
   return `<div class="pc auc"><div class="pch"><span>${i+1} · ${a.ok?"✓ correct":"✗ wrong"}</span><span>${sold}${s.bid[i]?` · you bid ${s.bid[i]}`:""}</span></div>${body}
    <div class="pf"><span class="pill ${a.ok?"ok":"bad"}">${a.ok?"Good English":"Trouble"}</span><button class="why on" data-w="${i}">Why?</button></div><div class="whybox" id="aw${i}"><div>${esc(a.why)}</div><button class="spk2" data-say="${esc(a.why)}">🔊</button></div></div>`}).join("");
  const y=sc.scrollTop;sc.innerHTML=h;sc.scrollTop=y;bindSkip();
  sc.querySelectorAll("[data-t]").forEach(t=>t.onclick=()=>{const [i,j]=t.dataset.t.split(":").map(Number);const f=s.fx[i]=s.fx[i]||{};if(f.found)return;if(j===AUCTION[i].w){f.found=1;sfx.ok()}else{sfx.bad();fb("Not that word. Look again.","bad")}save();draw()});
  sc.querySelectorAll("[data-fx]").forEach(b=>b.onclick=()=>{const i=+b.dataset.fx,o=b.dataset.o,f=s.fx[i];if(AUCTION[i].a.includes(o)){f.done=1;sfx.ok();fb("Fixed!","ok")}else{(f.bad=f.bad||[]).push(o);sfx.bad();if(f.bad.length>=2)f.done=1}save();draw()});
  sc.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{const bx=$("#aw"+b.dataset.w);const on=!bx.classList.contains("on");bx.classList.toggle("on",on);if(on)speak(AUCTION[+b.dataset.w].why,bx.querySelector(".spk2"));else vo.pause()});
  const allFixed=toFix.every(i=>s.fx[i]&&s.fx[i].done);if(allFixed&&!s.won){s.won=1;save();sfx.win()}next(allFixed)};
 draw();if(!s.closed&&!s.heard){s.heard=1;save();speak(AUC_INTRO.t,null,"Q")}}});

// ================= FREER: Picture Sequence Story (card 145) =================
AF.seq=()=>({act:"picture-sequence-story",opt:false,r(){const s=ss("seq");s.order=s.order||[];s.sent=s.sent||{};
 const pool=shuf(SEQ.map((_,k)=>k),st.seed+145);
 const draw=()=>{let h=actHead("picture-sequence-story");
  if(s.phase!==2){task("<b>Put the pictures in order</b>: tap them one by one. Any order is fine if you can explain it. Where does the crab go? You decide!");
   h+=`<div class="slots">${SEQ.map((_,j)=>{const k=s.order[j];return `<div class="slot6">${k!==undefined?`<img src="${SEQ[k].img}" alt=""><b>${j+1}</b>`:`<span>${j+1}</span>`}</div>`}).join("")}</div>
   <div class="seqpool">${pool.filter(k=>!s.order.includes(k)).map(k=>`<button class="seqimg" data-k="${k}"><img src="${SEQ[k].img}" alt="${esc(SEQ[k].alt)}"></button>`).join("")}</div>
   ${s.order.length?`<button class="opt" id="undo" style="width:100%;margin-top:8px">Undo last</button>`:""}`;
   if(s.order.length===SEQ.length){const story=s.order.filter(k=>!SEQ[k].odd);const ai=[0,1,2,3,4];const same=story.every((k,j)=>k===ai[j]);
    if(!same&&!s.just)h+=`<div class="msg" style="margin-top:12px"><div class="av">🍔</div><div class="bub ai"><div class="nm">Hurley</div>${esc(SEQ_WHY.t)}</div></div><div class="row"><input type="text" id="sj" placeholder="Because…" enterkeyhint="done"><button class="fbtn pri" id="sjb">OK</button></div>`;
    else if(s.just)h+=`<div class="fbk ok">Your reason: ${esc(s.just)}</div>`}
   sc.innerHTML=h;bindSkip();
   sc.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{sfx.tap();s.order.push(+b.dataset.k);save();draw();if(s.order.length===SEQ.length){const story=s.order.filter(k=>!SEQ[k].odd);if(!story.every((k,j)=>k===j))speak(SEQ_WHY.t,null,"H")}});
   const u=$("#undo");if(u)u.onclick=()=>{s.order.pop();s.just="";save();draw()};
   const sj=$("#sjb");if(sj)sj.onclick=()=>{const v=$("#sj").value.trim();if(v.split(/\s+/).length<3){fb("Give a short reason (3 words or more).","info");return}$("#sj").blur();s.just=v;sfx.ok();save();draw()};
   const story=s.order.filter(k=>!SEQ[k].odd);const ready=s.order.length===SEQ.length&&(story.every((k,j)=>k===j)||s.just);
   next(ready,"Write ›",()=>{s.phase=2;save();draw();sc.scrollTop=0});return}
  task("<b>Write one sentence</b> for each picture. Use <b>First, Then, After that…</b> (3 or more) and words like <b>a few, a little, much</b>. Short sentences are fine.");
  h+=`<div class="chips" style="margin-bottom:10px">${SEQ_BANK.map(w=>`<span class="chip sm">${esc(w)}</span>`).join("")}</div>`;
  h+=s.order.map((k,j)=>{const r=s.sent[j]||{};return `<div class="pc seqrow"><img src="${SEQ[k].img}" alt=""><div><div class="meta">Picture ${j+1}${SEQ[k].odd?" · the crab!":""}</div>${r.html&&r.ok?`<div class="say">${r.html}</div>`:`<input type="text" id="ss${j}" value="${esc(r.v||"")}" placeholder="${j===0?"First, …":"Then …"}" enterkeyhint="done">${r.html?`<div class="say" style="margin-top:4px">${r.html}</div>`:""}`}</div></div>`}).join("");
  h+=`<button class="more" id="chk">Check my story</button><div id="sres"></div>`;
  if(s.checked)h+=`<div class="card"><div class="who">🎤 Tell it</div><div class="say">Now read your whole story aloud and record it.</div>${recBox("seqrec")}</div>`;
  const y=sc.scrollTop;sc.innerHTML=h;sc.scrollTop=y;bindSkip();
  $("#chk").onclick=()=>{let bad=0;const vals=s.order.map((_,j)=>{const r=s.sent[j]||(s.sent[j]={});const el=$("#ss"+j);if(el)r.v=el.value.trim();return r});
   vals.forEach(r=>{if(r.ok)return;if(!r.v){bad++;r.html="";return}const E=check(r.v);r.html=E.length?markup(r.v,E):esc(r.v);r.ok=!E.length;if(E.length)bad++});
   const txt=vals.map(r=>r.v||"").join(" ");const seqn=(txt.match(/\b(first|then|after that|next|later|finally|in the end|afterwards)\b/gi)||[]).length;
   const qn=vals.filter(r=>/\b(much|many|a few|a little|few|little|a lot of|lots of|some|any|enough|plenty of|not much|not many|\w+s? of)\b/i.test(r.v||"")).length;
   save();if(bad){sfx.bad();fb(vals.some(r=>!r.v)?"Write a sentence for every picture.":"Fix the red words, then check again.","bad");draw();return}
   if(seqn<3){sfx.bad();fb(`Use ${3-seqn} more: First, Then, After that, Finally…`,"info");draw();return}
   if(qn<3){sfx.bad();fb(`Use quantity words in ${3-qn} more sentences (a few, a little, much…).`,"info");draw();return}
   s.checked=1;save();sfx.win();fb("Great story! Now tell it out loud.","ok");draw();speak(SEQ_END.t,null,"H")};
  if(s.checked)bindRec(s,"seqrec",()=>next(true));next(!!(s.checked&&s.seqrec))};
 draw()}});

// ================= FREER: Survival Challenge (Activity Lab, reused) =================
const ITEMS=[["💧","3 bottles of water",3,5,"water"],["🍚","a bag of rice",2,3,"rice"],["🩹","a first-aid kit",1,4,"kit"],["🔋","a few batteries",1,1,"batteries"],["🪢","some rope",1,3,"rope"],["🔪","a knife",1,4,"knife"],["🍫","a lot of chocolate",2,2,"chocolate"],["⛺","a tent",4,3,"tent"],["🎸","a guitar",3,0,"guitar"],["📱","a phone (no signal)",1,0,"phone"],["🧴","a bottle of shampoo",1,0,"shampoo"],["🔥","a box of matches",1,5,"matches"],["🎣","a fishing net",2,4,"net"],["🪞","a mirror",1,3,"mirror"]];
AF.surv=()=>({act:"survival-challenge",opt:true,r(){const s=ss("surv");s.sel=s.sel||[];const CAP=10;
 const kg=()=>s.sel.reduce((a,i)=>a+ITEMS[i][2],0);
 const draw=()=>{if(s.phase===2)return explain();
  task("Your small plane landed on the wrong island. You can carry <b>10 kilos</b>. <b>Tap</b> the things you take.");
  sc.innerHTML=actHead("survival-challenge")+`<div class="lab"><div class="card"><div class="big">🎒 Survival challenge</div><div class="meta">Rescue comes in three days. Choose well.</div></div><div class="capx"><span>Your bag</span><b>${kg()} / ${CAP} kg</b></div><div class="items">${ITEMS.map((it,i)=>`<button class="it ${s.sel.includes(i)?"on":""} ${!s.sel.includes(i)&&kg()+it[2]>CAP?"no":""}" data-i="${i}"><span class="e">${it[0]}</span>${esc(it[1])}<div class="c">${it[2]} kg</div></button>`).join("")}</div></div>`;bindSkip();
  sc.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(s.sel.includes(i))s.sel=s.sel.filter(x=>x!==i);else if(kg()+ITEMS[i][2]<=CAP)s.sel.push(i);else{sfx.bad();fb("Too heavy! Take something out first.","info");return}sfx.tap();save();const y=sc.scrollTop;draw();sc.scrollTop=y});
  next(s.sel.length>0,"Next ›",()=>{s.phase=2;save();draw()})};
 function explain(){task("<b>Write 3 sentences</b> about your bag. Use at least 3 of these: <b>much · many · a few · a little · a ___ of</b>.");
  sc.innerHTML=actHead("survival-challenge")+`<div class="lab"><div class="card"><div class="meta">In your bag</div><div style="font-size:24px;margin-top:4px">${s.sel.map(i=>ITEMS[i][0]).join(" ")}</div></div><textarea id="ex" placeholder="I took a few batteries because…">${esc(s.t||"")}</textarea><div id="exf"></div>${s.okx?"":`<button class="more" id="exc" style="margin-top:8px">Check</button>`}<div id="chat" class="chatx"></div><div id="inp"></div></div>`;bindSkip();next(false);
  if(s.okx){$("#ex").readOnly=true;$("#exf").innerHTML=`<div class="fbk ok">✓ Great. The rescue pilot is calling.</div>`;pilot();return}
  $("#ex").oninput=e=>{s.t=e.target.value;save()};
  $("#exc").onclick=()=>{const v=$("#ex").value.trim();$("#ex").blur();const E=check(v);const forms=["\\bmuch\\b","\\bmany\\b","\\ba few\\b","\\ba little\\b","\\ba(n)? \\w+ of\\b|\\b\\d+ \\w+s of\\b|\\b(two|three|four|five) \\w+ of\\b"].filter(f=>new RegExp(f,"i").test(v)).length;
   const sents=v.split(/[.!?]+/).filter(x=>x.trim().split(/\s+/).length>=3).length;
   if(E.length){sfx.bad();$("#exf").innerHTML=`<div class="fbk bad">${markup(v,E)}</div>`;fb(E[0].why,"bad");return}
   if(sents<3){sfx.bad();fb(`Write 3 sentences. You have ${sents}.`,"info");return}
   if(forms<3){sfx.bad();fb(`Use ${3-forms} more of: much, many, a few, a little, a ___ of.`,"info");return}
   sfx.ok();s.okx=1;save();explain()}}
 async function pilot(){const box=chatBox($("#chat")),inp=$("#inp");const has=k=>s.sel.some(i=>ITEMS[i][4]===k);
  task("The rescue pilot is on the radio. <b>Answer</b> the question. A short answer is fine.");
  if(s.pdone){box.sys("📻 Rescue is on the way.","ok");next(true);return}
  await box.ai("P","This is rescue one. We can see your smoke. Can you hear me?","p_1");await wait(300);if(!alive(inp))return;
  let q;if(!has("water"))q={t:"You've got no water at all? How much water do you need for three days?",id:"p_q1",target:v=>/\b(water|bottles?|liters?|litres?)\b/i.test(v),model:"I need a lot of water. Maybe six bottles."};
  else if(has("guitar"))q={t:"A guitar? Really? How many songs can you play while you wait?",id:"p_q2",target:v=>/\b(songs?|a few|many|one|two|three|\d+|lots|a lot)\b/i.test(v),model:"I can play a few songs. Maybe ten."};
  else if(has("mirror"))q={t:"Smart, the mirror. How many times a day will you use it to signal?",id:"p_q3",target:v=>/\b(times?|a few|many|once|twice|\d+|one|two|three|every)\b/i.test(v),model:"I'll use it a few times every hour."};
  else q={t:"How much food have you got for three days?",id:"p_q4",target:v=>/\b(food|rice|chocolate|fish|a little|a lot|not much|enough|much)\b/i.test(v),model:"I've got a little rice and a lot of chocolate."};
  await vIdle();box.ai("P",q.t,q.id);
  const r=await turn(inp,box,{who:"P",target:q.target,hint:"Answer with an amount.",model:q.model,wrong:[{t:"Sorry, the radio's bad. Can you say that again?",id:"p_w1"},{t:"I didn't get that. Say it again, please.",id:"p_w2"}],off:{t:"Please answer the question. We need to know.",id:"p_o1"}});
  box.ai("P","Copy that. Hold on. We're coming to get you.","p_e");
  const surv=s.sel.reduce((a,i)=>a+ITEMS[i][3],0);box.sys(`<div class="score2"><div>Survival<b>${Math.min(100,Math.round(surv/22*100))}%</b></div><div>English<b>${r.tries===0?"✓✓":"✓"}</b></div></div>${has("guitar")?"🎸 Bonus: best concert on the island.":""}`,"ok");
  s.pdone=1;save();sfx.win();next(true)}
 draw()}});

// ================= FREER: Sell the Useless Product (Activity Lab, with language pack) =================
const PACK=[["🧺","Words",["a bag of rice","a hole","a leak","a meal","a bowl","a bargain","a deal"]],
 ["🔗","Word partners",["a real bargain","a fair price","a great deal","plenty of rice","only one small hole","enough for twenty meals"]],
 ["💬","Sales phrases",["Think of it as…","It's perfect for…","You won't find a better deal.","Trust me, …","Let's make a deal."]],
 ["📜","Sayings",["One man's trash is another man's treasure.","Every cloud has a silver lining."]],
 ["🎯","Answer Sawyer",["How much…? → There's a lot of / a little / not much rice.","How many…? → There's only one hole. / There are a few holes.","Ask for something → I want two bottles of water."]]];
AF.sell=()=>({act:"sell-the-useless-product",opt:true,r(){const s=ss("sell");
 if(!s.packed){task("<b>Read</b> the language pack. You can use these words and phrases with Sawyer. Then <b>press</b> Start selling.");
  sc.innerHTML=actHead("sell-the-useless-product")+`<div class="lab"><div class="card"><div class="big">📦 Language pack</div><div class="meta">For selling the leaky rice bag</div></div>${PACK.map(g=>`<div class="pack"><div class="ph">${g[0]} ${g[1]}</div><div class="pk">${g[2].map(x=>`<span>${esc(x)}</span>`).join("")}</div></div>`).join("")}</div>`;
  bindSkip();next(true,"Start selling ›",()=>{s.packed=1;save();SCR[st.idx].r()});return}
 task("<b>Sell</b> this bag of rice with a hole in it to Sawyer. <b>Answer</b> his questions. Short answers are fine. Every mistake makes him less interested.");
 sc.innerHTML=actHead("sell-the-useless-product")+`<div class="lab"><div class="card"><div class="big">🍚 The leaky rice bag</div><div class="meta">A bag of rice with a hole in it. You want something useful for it.</div><div class="meta" style="margin-top:6px">Sawyer's interest</div><div class="meter"><i id="dm" style="width:${s.deal?Math.min(100,10+s.deal):10}%"></i></div></div><div id="chat" class="chatx"></div><div id="inp"></div></div>`;bindSkip();
 if(s.done){chatBox($("#chat")).sys(`🏁 ${s.pts} of 5 answers right the first time.`,"ok");next(true);return}
 next(false);run();
 async function run(){const box=chatBox($("#chat")),inp=$("#inp");let pts=0,deal=0;const bump=t=>{deal+=t===0?20:t===1?12:6;pts+=t===0?1:0;const m=$("#dm");if(m)m.style.width=Math.min(100,10+deal)+"%"};
  const W=[{t:"Come again? That didn't sound right, Slick.",id:"s_w1"},{t:"Nope. Say it properly and maybe I'll listen.",id:"s_w2"},{t:"Ha! Try that one more time.",id:"s_w3"}];
  const Qs=[
   {a:{t:"Well, well. Look who's here. What have you got in that bag, Slick?",id:"s_q1"},target:v=>/\brice\b/i.test(v),hint:"Rice is a no-count word.",model:"It's a bag of rice.",off:{t:"I asked what's in the bag. Use your words.",id:"s_o1"},r:{t:"Rice. Wow. Fancy.",id:"s_r1"}},
   {a:{t:"But there's a hole in the bag. How much rice is left?",id:"s_q2"},target:v=>/\b(a little|a lot|lots|not much|some|plenty|half|enough|kilos?|cups?|bowls?|\d+|one|two|three|four|five|much)\b/i.test(v),hint:"How much? Use a little, a lot of, not much…",model:"There's still a lot of rice.",off:{t:"How much, Slick. Give me an amount.",id:"s_o2"},r:{t:"Uh-huh. Sure.",id:"s_r2"}},
   {a:{t:"And how many holes are there? Don't lie to me.",id:"s_q3"},target:v=>/\b(hole|holes|one|only|just|a few|two|three|several|\d+)\b/i.test(v),hint:"How many? Count them.",model:"There's only one small hole.",off:{t:"How many holes. It's a number, genius.",id:"s_o3"},r:{t:"Huh. Not bad.",id:"s_r3"}},
   {a:{t:"Fine. How many meals can I get out of it?",id:"s_q4"},target:v=>/\b(meals?|bowls?|plates?|dinners?|lunches?|days?|weeks?|cups?|\d+|one|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|fifty|hundred|dozens?|more than|at least|about|around|a lot|lots|many|a few|several|plenty|enough)\b/i.test(v),hint:"Meals, bowls, plates… we can count them.",model:"You can get about twenty bowls of rice.",off:{t:"Meals, Slick. How many?",id:"s_o4"},r:{t:"Okay, now you're talking.",id:"s_r4"}},
   {a:{t:"Last thing. I've got a few bottles of water, some fish, and a lot of advice. What do you want for your little treasure?",id:"s_q5"},target:v=>/\b(water|fish|advice|bottles?)\b/i.test(v),hint:"Ask for something. Bottles of water? Some fish? A piece of advice?",model:"I want two bottles of water and a fish.",off:{t:"Pick something from my list. Water, fish, or advice.",id:"s_o5"},r:{t:"Hmm. Let me think.",id:"s_r5"}}];
  for(const q of Qs){if(!alive(inp))return;await vIdle();if(!alive(inp))return;box.ai("S",q.a.t,q.a.id);const r=await turn(inp,box,{who:"S",target:q.target,hint:q.hint,model:q.model,wrong:W,off:q.off});bump(r.tries);await vIdle();await box.ai("S",q.r.t,q.r.id);await wait(300)}
  const end=pts>=4?{t:"Deal. You're a terrible salesman, Slick, but your English is better than my manners.",id:"s_e1"}:pts>=2?{t:"Half a deal. And here's a piece of advice for free. Practise more.",id:"s_e2"}:{t:"No deal. Come back when you know your rice from your bottles.",id:"s_e3"};
  box.ai("S",end.t,end.id);sfx.win();box.sys(`🏁 ${pts} of 5 answers right the first time.`,"ok");s.done=1;s.pts=pts;s.deal=deal;save();next(true)}}});

// ================= FREER: Find the Culprit =================
AF.culprit=()=>({act:"find-the-culprit",opt:true,r(){const s=ss("cul");s.asked=s.asked||{};s.bad=s.bad||{};
 const draw=()=>{const n=Object.keys(s.asked).length;let h=actHead("find-the-culprit");
  if(n<SUSPECTS.length){task("<b>Ask</b> each suspect one question. <b>Tap the correct question</b> to ask it. Then read the clues.");}
  else task("<b>Who took the rice?</b> Tap a suspect. Then <b>write</b> why in one sentence, with <b>much, many, a few, a little</b> or <b>a lot of</b>.");
  h+=`<div class="slide"><div class="vis" style="height:150px"><img src="img/seq3_rice.jpg" alt="" style="height:150px"></div></div><div class="card"><div class="say">${esc(CASE_INTRO.t)}</div><button class="spk2" data-say="${esc(CASE_INTRO.t)}" style="margin-top:6px">🔊</button></div>`;
  SUSPECTS.forEach((p,i)=>{const a=s.asked[i];h+=`<div class="pc"><div class="pch"><span>${p.av} ${esc(p.name)}</span><span>${a?"asked":"suspect"}</span></div>`;
   if(!a)h+=`<div class="opts3" style="grid-template-rows:none;gap:8px">${shuf(p.q.map((q,k)=>[q,k]),st.seed+i*5).map(x=>`<button class="opt qopt ${(s.bad[i]||[]).includes(x[1])?"bad":""}" data-s="${i}" data-q="${x[1]}">${esc(x[0])}</button>`).join("")}</div>`;
   else h+=`<div class="say" style="margin-bottom:6px"><b>You:</b> ${esc(p.q[0])}</div><div class="msg" style="margin:0"><div class="av">${p.av}</div><div class="bub ai"><div class="nm">${esc(p.name)}</div>${esc(p.ans.t)}</div><button class="spk3" data-say="${esc(p.ans.t)}" data-who="${p.who}">🔊</button></div>`;
   h+=`</div>`});
  if(n>=SUSPECTS.length&&!culHold){h+=`<div class="card"><div class="who">🔎 Clues</div>${CLUES.map(c=>`<div class="say" style="margin:4px 0">${esc(c)}</div>`).join("")}</div>`;
   if(!s.solved){h+=`<div class="pc"><div class="pq">Who did it?</div><div class="opts4">${SUSPECTS.map((p,i)=>`<button class="opt ${s.acc===i?"sel":""}" data-a="${i}">${p.av} ${esc(p.name)}</button>`).join("")}</div>
    <div class="chips" style="margin-top:10px">${["It must be…","It can't be … because…","There was a lot of…","There were a few…"].map(c=>`<span class="chip sm">${esc(c)}</span>`).join("")}</div>
    <div class="row"><input type="text" id="cw" placeholder="It must be … because …" enterkeyhint="done" value="${esc(s.w||"")}"><button class="fbtn pri" id="cb">Accuse</button></div><div id="cres"></div></div>`}
   else h+=`<div class="pc"><div class="say">${s.html}</div><div class="msg" style="margin-top:8px"><div class="av">🍔</div><div class="bub ai"><div class="nm">Hurley</div>${esc(CASE_RIGHT.t)}</div></div></div>`}
  const y=sc.scrollTop;sc.innerHTML=h;sc.scrollTop=y;bindSkip();
  sc.querySelectorAll(".qopt").forEach(b=>b.onclick=()=>{const i=+b.dataset.s,k=+b.dataset.q;if(k===0){s.asked[i]=1;sfx.ok();fb("");const last=Object.keys(s.asked).length>=SUSPECTS.length;if(last)culHold=true;speak(SUSPECTS[i].ans.t,null,SUSPECTS[i].who).then(()=>{if(last&&culHold){culHold=false;if(SCR[st.idx].id==="culprit"){draw();sc.scrollTop=sc.scrollHeight}}})}else{(s.bad[i]=s.bad[i]||[]).push(k);sfx.bad();fb(/rice/.test(SUSPECTS[i].q[0])?"Rice can't be counted: how much?":"Bottles and people can be counted: how many?","bad")}save();draw()});
  sc.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{s.acc=+b.dataset.a;sfx.tap();s.w=($("#cw")||{}).value||s.w;save();draw()});
  const cb=$("#cb");if(cb)cb.onclick=()=>{const v=$("#cw").value.trim();s.w=v;$("#cw").blur();if(s.acc===undefined){fb("Tap a suspect first.","info");return}
   if(s.acc!==3){sfx.bad();fb("Not convinced. Read the clues again.","bad");speak(CASE_WRONG.t,null,"T");return}
   if(v.split(/\s+/).length<4){fb("Write one sentence: who and why.","info");return}
   const E=check(v);if(E.length){sfx.bad();$("#cres").innerHTML=`<div class="fbk bad">${markup(v,E)}</div>`;fb(E[0].why,"bad");return}
   if(!/\b(much|many|a few|a little|a lot of|lots of|few|little|some|any)\b/i.test(v)){sfx.bad();fb("Add much, many, a few, a little or a lot of.","info");return}
   s.solved=1;s.html=esc(v);save();sfx.win();fb("Case closed!","ok");speak(CASE_RIGHT.t,null,"H");draw();sc.scrollTop=sc.scrollHeight};
  next(!!s.solved)};draw()}});

// ================= PRODUCTION: Complaint Department =================
AF.complain=()=>({act:"complaint-department",r(){const s=ss("cmp");
 task("Complain to the island's supply office. <b>Answer</b> the agent in <b>full sentences</b> (4 words or more). Be polite, but get what you need!");
 sc.innerHTML=actHead("complaint-department")+`<div class="lab"><div class="card"><div class="big">🏢 Island Supply Office</div><div class="meta">Your bag of rice is full of sand, and the camp doesn't have enough blankets.</div></div><div id="chat" class="chatx"></div><div id="inp"></div></div>`;bindSkip();
 if(s.done){chatBox($("#chat")).sys("✅ Complaint solved.","ok");next(true);return}next(false);run();
 async function run(){const box=chatBox($("#chat")),inp=$("#inp");
  const T={problem:v=>/\b(too (much|many)|not enough|enough|not (much|many)|no more|any)\b/i.test(v),request:v=>/\b(could|can|would|may|i'd like|i would like|please)\b/i.test(v)&&/\b(some|a few|a little|a bag|bags|a lot|more|new|another|two|three|blankets?|rice)\b/i.test(v),deal:v=>/\b(less|fewer|more|a few|a little|manager|accept|agree|okay|ok|fine|deal|no|yes)\b/i.test(v)};
  for(const c of COMPLAIN){if(!alive(inp))return;await vIdle();if(!alive(inp))return;box.ai("A",c.a.t);await turn(inp,box,{who:"A",full:true,target:T[c.target],hint:c.hint,model:c.model,wrong:COMPLAIN_ERR,off:c.off});await wait(300)}
  await vIdle();
  box.ai("A",COMPLAIN_END.t);sfx.win();box.sys("✅ Complaint solved. You got what you needed.","ok");s.done=1;save();next(true)}}});

// ================= PRODUCTION: Cooking Challenge (voice stage) =================
AF.cook=()=>({act:"cooking-challenge",r(){const s=ss("cook");s.q=s.q||{};s.lines=s.lines||["","","",""];
 const draw=()=>{let h=actHead("cooking-challenge");
  if(!s.ing){task("You're on a TV cooking show! <b>Tap the right amount</b> for each ingredient of Hurley's coconut rice.");
   h+=`<div class="card"><div class="big">📺 Island Kitchen Live</div><div class="say">${esc(COOK_HOST[0].t)}</div><button class="spk2" data-say="${esc(COOK_HOST[0].t)}" data-who="C" style="margin-top:6px">🔊</button></div>`+
   COOK_ING.map((g,i)=>{const r=s.q[i]||{};return `<div class="pc"><div class="pch"><span>${g[0]} ${esc(g[1])}</span><span>${r.ok?"✓":""}</span></div><div class="opts3">${shuf(g[2].map((o,k)=>[o,k]),st.seed+i*3).map(x=>`<button class="opt ${r.ok&&x[1]===g[3]?"ok":""} ${(r.bad||[]).includes(x[1])?"bad":""} ${r.ok&&x[1]!==g[3]?"dim":""}" data-i="${i}" data-k="${x[1]}">${esc(x[0])}</button>`).join("")}</div></div>`}).join("");
   const y=sc.scrollTop;sc.innerHTML=h;sc.scrollTop=y;bindSkip();
   sc.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,k=+b.dataset.k,r=s.q[i]=s.q[i]||{};if(r.ok)return;if(k===COOK_ING[i][3]){r.ok=1;sfx.ok()}else{(r.bad=r.bad||[]).push(k);sfx.bad();fb(/rice|water|salt|milk/.test(COOK_ING[i][1])?"We can't count it. No -s.":"We can count it: a few, two…","bad");if(r.bad.length>=2)r.ok=1}save();draw()});
   const all=COOK_ING.every((_,i)=>s.q[i]&&s.q[i].ok);next(all,"Cook ›",()=>{s.ing=1;save();draw();sc.scrollTop=0});return}
  if(!s.written){task("<b>Write 4 steps</b> for the camera. Every step needs an amount (<b>a cup of, a little, a few…</b>). Use <b>First, Then…</b> at least twice.");
   h+=COOK_ING.map(g=>`<span class="chip sm" style="display:inline-flex;align-items:center;margin:0 6px 6px 0">${g[0]} ${esc(g[2][g[3]])}</span>`).join("")+
   [0,1,2,3].map(j=>`<div class="slotx"><label class="meta">Step ${j+1}</label><input type="text" id="cl${j}" value="${esc(s.lines[j])}" placeholder="${["First, wash two cups of rice.","Then add …","After that, …","Finally, …"][j]}" enterkeyhint="done"></div>`).join("")+`<div id="cres"></div><button class="more" id="cchk">Check my recipe</button>`;
   const y=sc.scrollTop;sc.innerHTML=h;sc.scrollTop=y;bindSkip();next(false);
   $("#cchk").onclick=()=>{s.lines=[0,1,2,3].map(j=>$("#cl"+j).value.trim());save();document.activeElement&&document.activeElement.blur();
    const errs=s.lines.map(l=>check(l));const bi=errs.findIndex(e=>e.length);
    if(s.lines.some(l=>l.split(/\s+/).length<3)){fb("Write all 4 steps (3 words or more each).","info");sfx.bad();return}
    if(bi>=0){sfx.bad();$("#cres").innerHTML=s.lines.map((l,j)=>errs[j].length?`<div class="fbk bad">Step ${j+1}: ${markup(l,errs[j])}</div>`:"").join("");fb(errs[bi][0].why,"bad");return}
    const noAmt=s.lines.findIndex(l=>!/\b(a few|a little|a lot of|lots of|some|much|many|enough|a pinch of|\w+s? of|two|three|four|five|half|\d+)\b/i.test(l));if(noAmt>=0){sfx.bad();fb(`Step ${noAmt+1} needs an amount.`,"info");return}
    const sq=(s.lines.join(" ").match(/\b(first|then|after that|next|finally|now|later)\b/gi)||[]).length;if(sq<2){sfx.bad();fb("Use First, Then, After that or Finally at least twice.","info");return}
    s.written=1;save();sfx.ok();draw();sc.scrollTop=0};return}
  task(s.answered?"🎤 <b>Record</b> your whole recipe for the show. Read your 4 steps aloud.":"The host interrupts! <b>Answer</b> her question. A short answer is fine.");
  h+=`<div class="card"><div class="who">Your recipe</div>${s.lines.map((l,j)=>`<div class="say">${j+1}. ${esc(l)}</div>`).join("")}</div><div id="chat" class="chatx"></div><div id="inp"></div>`+(s.answered?`<div class="card"><div class="who">🎬 On air</div>${recBox("cookrec","Tap the red button and present your recipe.")}</div>`:"");
  sc.innerHTML=h;bindSkip();next(!!s.cookrec);const box=chatBox($("#chat"));
  if(!s.answered){(async()=>{box.ai("C",COOK_HOST[1].t);await turn($("#inp"),box,{who:"C",target:v=>/\b(a little|a pinch|a bit|not much|a spoon|teaspoons?|spoons?|half|one|two|very little|just)\b/i.test(v),hint:"How much salt? a little, a pinch of, a teaspoon of…",model:"Just a little salt. About half a teaspoon.",wrong:COOK_ERR,off:{t:"How much salt, chef? Tell me the amount."}});
   s.answered=1;save();await vIdle();sfx.win();await box.ai("C",COOK_HOST[2].t);if(SCR[st.idx].id!=="cook")return;draw();sc.scrollTop=sc.scrollHeight})()}
  else{box.sys("⭐ Ten out of ten from the host.","ok");bindRec(s,"cookrec",()=>{sfx.win();fb("That's a wrap! Great show.","ok");next(true)})}};
 draw()}});

// ================= PRODUCTION: The World's Worst Restaurant (Activity Lab, reused) =================
const UNITRE=/\b(a|an|one|two|three|four|five|\d+)\s+(bowls?|cups?|glass(es)?|plates?|slices?|pieces?|bottles?|bags?|cans?|loaf|loaves|bars?|jars?|spoonfuls?|handfuls?|boxes|box|buckets?|tubes?|kilos?|liters?|litres?)\s+of\s+\w+/i;
AF.rest=()=>({act:"the-world-s-worst-restaurant",opt:true,r(){const s=ss("rest");
 if(!s.menu){task("<b>Design</b> the worst restaurant in the world: a name, a slogan and 3 dishes. Each dish needs a unit, like <b>a bowl of</b> or <b>a slice of</b>.");
  sc.innerHTML=actHead("the-world-s-worst-restaurant")+`<div class="lab"><div class="card"><div class="big">🍽 The World's Worst Restaurant</div><div class="meta">Hurley, the island's food critic, is coming tonight.</div></div>
  <div class="slotx"><label class="meta">Restaurant name</label><input id="rn" type="text" placeholder="e.g. The Dirty Spoon"></div>
  <div class="slotx"><label class="meta">Slogan with too much or too many</label><input id="rs" type="text" placeholder="e.g. Too much salt, too many flies!"><div id="rsf"></div></div>
  ${[1,2,3].map(n=>`<div class="slotx"><label class="meta">Dish ${n} (a unit + of + food + something terrible)</label><input id="d${n}" type="text" placeholder="${["a bowl of cold soup with a few hairs","a slice of burnt bread with too much salt","a glass of warm milk with two dead flies"][n-1]}"><div id="d${n}f"></div></div>`).join("")}
  <button class="more" id="chk">Check my menu</button></div>`;bindSkip();next(false);
  $("#chk").onclick=()=>{let ok=true;document.activeElement&&document.activeElement.blur();
   const chk=(id,fid,need,msg)=>{const v=$("#"+id).value.trim(),f=$("#"+fid);const E=check(v);
    if(!v){f.innerHTML=`<div class="fbk bad">Write something here.</div>`;ok=false;return}
    if(E.length){f.innerHTML=`<div class="fbk bad">${markup(v,E)}</div>`;ok=false;return}
    if(need&&!need(v)){f.innerHTML=`<div class="fbk bad">${msg}</div>`;ok=false;return}f.innerHTML=`<div class="fbk ok">✓ Good.</div>`};
   if(!$("#rn").value.trim())ok=false;
   chk("rs","rsf",v=>/\btoo (much|many)\b/i.test(v),"Use too much or too many.");
   [1,2,3].forEach(n=>chk("d"+n,"d"+n+"f",v=>UNITRE.test(v),"Add a unit, like a bowl of, a slice of, a glass of."));
   if(!ok){sfx.bad();fb("Fix the red parts, then check again.","bad");return}
   sfx.ok();s.menu={name:$("#rn").value.trim(),slogan:$("#rs").value.trim(),dishes:[1,2,3].map(n=>$("#d"+n).value.trim()),prices:shuf(["$999","$0.50","$47","$13","one shoe","$3"],st.seed)};save();SCR[st.idx].r()};return}
 const R=s.menu;task("Hurley is eating at your restaurant. <b>Answer</b> his complaint. Promise <b>less</b> of one thing and <b>fewer</b> of another.");
 sc.innerHTML=actHead("the-world-s-worst-restaurant")+`<div class="lab"><div class="menu"><h2>${esc(R.name.toUpperCase())}</h2><div class="sl">“${esc(R.slogan)}”</div>${R.dishes.map((d,i)=>`<div class="d"><span>${esc(d)}</span><span>${R.prices[i]}</span></div>`).join("")}</div><div id="chat" class="chatx"></div><div id="inp"></div></div>`;bindSkip();
 if(s.done){chatBox($("#chat")).sys(`<div class="stars">⭐⭐⭐⭐⭐</div>“One star for taste, five stars for courage.” · Hurley`,"ok");next(true);return}next(false);
 (async()=>{const box=chatBox($("#chat")),inp=$("#inp");
  await box.ai("H","Dude, this menu is a crime. I'm ordering everything.","h_1");if(!alive(inp))return;
  box.ai("H","Okay, so, there's way too much salt in my soup, and there are too many flies on my plate. What are you going to do about it?","h_2");
  await turn(inp,box,{who:"H",target:v=>/\bless\s+\w+/i.test(v)&&/\bfewer\s+\w+/i.test(v),hint:"Use less ___ and fewer ___.",model:"Sorry! Next time we'll use less salt, and there will be fewer flies.",wrong:[{t:"Dude, that sounded weird. Say it again?",id:"h_w1"},{t:"Hmm, not quite, man. Try again.",id:"h_w2"}],off:{t:"Promise me less of something and fewer of something, dude.",id:"h_o1"}});
  await vIdle();await box.ai("H","Okay. Fair. I respect that.","h_3");if(!alive(inp))return;box.ai("H","Final review: worst food on the island. Best restaurant ever. Five stars.","h_4");
  box.sys(`<div class="stars">⭐⭐⭐⭐⭐</div>“I had ${esc(R.dishes[0])}. One star for taste, five stars for courage.” · Hurley`,"ok");sfx.win();s.done=1;save();next(true)})()}});
