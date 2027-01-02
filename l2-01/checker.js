// Rule checker for free writing (prototype stand-in for the AI judge) · L2-01 Present Simple.
// Finds only CLEAR errors of this lesson (he/she/it -s, do/does, don't/doesn't, state verbs + -ing, adverb position).
// Returns [{i,j,wrong,fix,why}] over word tokens. Unknown words are never flagged.
const BASEV="know need want like love hate believe understand remember mean belong prefer own seem go get work live eat drink play watch sleep snore cook run swim read write speak talk make take wake leave arrive start begin finish study teach help share clean wash walk drive come see think have do say tell ask call feel look listen open close buy sell pay spend use wear carry find lose keep sing dance travel visit stay wait try smoke rain".split(" ");
const IRR3={have:"has",do:"does",go:"goes"};
function third(v){if(IRR3[v])return IRR3[v];if(/(s|x|z|ch|sh|o)$/.test(v))return v+"es";if(/[^aeiou]y$/.test(v))return v.slice(0,-1)+"ies";return v+"s"}
const V3={};for(const v of BASEV)V3[third(v)]=v;   // "knows" -> "know"
const STATIVE=new Set("know need want like love hate believe understand remember mean belong prefer own seem".split(" "));
const ING={};for(const v of STATIVE){ING[v.replace(/e$/,"")+"ing"]=v}ING.owning="own";ING.seeming="seem";
const FREQ=new Set("always never rarely seldom".split(" "));  // end position of usually/often/sometimes is fine
const SUBJ3=new Set(["he","she","it"]),SUBJ=new Set(["i","you","we","they"]);
function toks(s){const r=[];const re=/[A-Za-z']+/g;let m;while((m=re.exec(s)))r.push({w:m[0],l:m[0].toLowerCase().replace(/’/g,"'"),i:m.index,j:m.index+m[0].length});return r}
function check(s){
 const T=toks(s.replace(/’/g,"'")),E=[];const add=(k,fix,why,len=1)=>E.push({k,len,fix,why});
 for(let k=0;k<T.length;k++){
  const w=T[k].l,n=T[k+1]?.l,n2=T[k+2]?.l,p=T[k-1]?.l;
  // he/she/it + base verb (not after a modal / to)
  if(SUBJ3.has(w)&&n&&BASEV.includes(n)&&!(p&&/^(do|does|did|can|will|would|should|could|must|might|may|let|make|to)$/.test(p)))add(k+1,third(n),`With ${w}, the verb takes -s: ${w} ${third(n)}.`);
  // I/you/we/they + verb-s
  if(SUBJ.has(w)&&n&&V3[n]&&!(p&&/^(do|does|can|will)$/.test(p)))add(k+1,V3[n],`With ${w}, no -s: ${w} ${V3[n]}.`);
  // he/she/it + don't
  if(SUBJ3.has(w)&&(n==="don't"||(n==="do"&&n2==="not")))add(k+1,"doesn't",`With ${w}, use doesn't.`);
  // I/you/we/they + doesn't
  if(SUBJ.has(w)&&(n==="doesn't"))add(k+1,"don't",`With ${w}, use don't.`);
  // Do he / Does they
  if(w==="do"&&SUBJ3.has(n)&&(k===0||/^(what|where|when|why|how|who|which|often|time)$/.test(p||"")))add(k,"does",`Ask with does for ${n}.`);
  if(w==="does"&&SUBJ.has(n)&&n!=="i"&&(k===0||/^(what|where|when|why|how|who|which|often|time)$/.test(p||"")))add(k,"do",`Ask with do for ${n}.`);
  // does/doesn't/don't/did + verb-s
  if(/^(does|doesn't|don't|didn't|do|did)$/.test(w)&&n&&V3[n])add(k+1,V3[n],`After ${w}, no -s: ${V3[n]}.`);
  if(/^(does|do|did)$/.test(w)&&n&&(SUBJ3.has(n)||SUBJ.has(n))&&n2&&V3[n2])add(k+2,V3[n2],`After ${w}, the verb has no -s: ${V3[n2]}.`);
  // am/is/are (+ contractions) + stative -ing (think/have/see are fine: two meanings)
  if(n&&ING[n]){const b=ING[n];const C=x=>T[k].w[0]===T[k].w[0].toUpperCase()?x.charAt(0).toUpperCase()+x.slice(1):x;
   if(/^(am|are)$/.test(w))add(k,b,`"${b}" is a state verb: use the simple form.`,2);
   else if(w==="is")add(k,third(b),`"${b}" is a state verb: use the simple form.`,2);
   else if(/^(i'm|we're|they're|you're)$/.test(w))add(k,C(w.split("'")[0]+" "+b),`"${b}" is a state verb: use the simple form.`,2);
   else if(/^(he's|she's|it's)$/.test(w))add(k,C(w.split("'")[0]+" "+third(b)),`"${b}" is a state verb: use the simple form.`,2);}
  // verb + frequency adverb (I go always) -> adverb before the verb (skip be/modals)
  if(FREQ.has(n)&&(BASEV.includes(w)||V3[w])&&p&&(SUBJ.has(p)||SUBJ3.has(p)))add(k,`${n} ${w}`,`"${n}" goes before the main verb: ${n} ${w}.`,2);
 }
 // merge "I'm knowing": the contraction token holds the subject; fix shows "I know"
 return E.map(e=>{const wr=s.slice(T[e.k].i,T[e.k+e.len-1].j);const fx=/^[A-Z]/.test(wr)?e.fix.charAt(0).toUpperCase()+e.fix.slice(1):e.fix;return {i:T[e.k].i,j:T[e.k+e.len-1].j,wrong:wr,fix:fx,why:e.why}});
}
function markup(s,E){let o="",p=0;const esc=x=>x.replace(/&/g,"&amp;").replace(/</g,"&lt;");
 for(const e of [...E].sort((a,b)=>a.i-b.i)){if(e.i<p)continue;o+=esc(s.slice(p,e.i))+`<span class="strike">${esc(e.wrong)}</span> <span class="fix">${e.fix==="(no word)"?"—":esc(e.fix)}</span>`;p=e.j}
 return o+esc(s.slice(p))}
if(typeof module!=="undefined")module.exports={check,markup};
