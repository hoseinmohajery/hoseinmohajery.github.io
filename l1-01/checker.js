// Rule checker for free writing (prototype stand-in for the AI judge) · Lesson L1-01 Greetings.
// Finds only clear errors of this lesson's points. Returns [{i,j,wrong,fix,why}] over the text.
const ADJ=new Set("fine good great okay ok well tired hungry happy sad sick bad alright thirsty busy cold hot bored".split(" "));
function toks(s){const r=[];const re=/[A-Za-z']+/g;let m;while((m=re.exec(s)))r.push({w:m[0],l:m[0].toLowerCase().replace(/’/g,"'"),i:m.index,j:m.index+m[0].length});return r}
function check(s){
 const T=toks(s.replace(/’/g,"'")),E=[];const add=(k,fix,why,len=1)=>E.push({k,len,fix,why});
 for(let k=0;k<T.length;k++){
  const w=T[k].l,n=T[k+1]?.l,n2=T[k+2]?.l,p=T[k-1]?.l;
  if(w==="thanks"&&n==="you")add(k,"thank you",`Say "thanks" or "thank you".`,2);
  if(w==="thank"&&n!=="you"&&n!=="god"&&n!=="goodness"&&!(n==="u"))add(k,"thanks",`Say "thanks" or "thank you".`);
  if(w==="i"&&n&&ADJ.has(n))add(k,"I'm",`Say "I'm ${n}".`);
  if(w==="very"&&n==="fine")add(k,"very well",`Say "very well" or "great".`,2);
  if(w==="how"&&n==="you"&&n2==="are")add(k,"how are you",`In the question, "are" comes before "you".`,3);
  if(w==="how"&&n==="it's"&&n2==="going")add(k,"how's it going",`The question is "How's it going?"`,3);
  if(w==="how"&&n==="is"&&n2==="you")add(k+1,"are",`With "you", use "are": How are you?`);
  if(w==="you"&&n==="is"&&p!=="thank")add(k+1,"are",`With "you", use "are".`);
  if(w==="nice"&&n==="meet")add(k,"nice to meet",`Say "Nice to meet you".`,2);
  if(w==="sorry"&&n==="for"&&n2==="hear")add(k+1,"to",`Say "sorry to hear that".`);
  if((w==="sorry"||w==="good"||w==="glad")&&n==="to"&&n2==="listen")add(k+2,"hear",`Say "${w} to hear".`);
 }
 return E.map(e=>({i:T[e.k].i,j:T[e.k+e.len-1].j,wrong:s.slice(T[e.k].i,T[e.k+e.len-1].j),fix:/^[A-Z]/.test(s[T[e.k].i])&&/^[a-z]/.test(e.fix)?e.fix[0].toUpperCase()+e.fix.slice(1):e.fix,why:e.why}));
}
function markup(s,E){let o="",p=0;const esc=x=>x.replace(/&/g,"&amp;").replace(/</g,"&lt;");
 for(const e of [...E].sort((a,b)=>a.i-b.i)){if(e.i<p)continue;o+=esc(s.slice(p,e.i))+`<span class="strike">${esc(e.wrong)}</span> <span class="fix">${e.fix==="(no word)"?"—":esc(e.fix)}</span>`;p=e.j}
 return o+esc(s.slice(p))}
if(typeof module!=="undefined")module.exports={check,markup};
