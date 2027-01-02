// Rule checker for free writing (prototype stand-in for the AI judge) · Level 3 · question tags.
// Finds only CLEAR tag errors. check(text) -> [{i,j,wrong,fix,why}] (char offsets). expectTags(statement) -> [tags] | null (unsure).
// tagsIn(text) -> [{stmt,tag,i,j,exp,ok}] for every "statement, tag?" in the text.
const AUX=["am","is","are","was","were","have","has","had","do","does","did","can","could","will","would","shall","should","must","might","may"];
const NEG={am:"aren't",is:"isn't",are:"aren't",was:"wasn't",were:"weren't",have:"haven't",has:"hasn't",had:"hadn't",do:"don't",does:"doesn't",did:"didn't",can:"can't",could:"couldn't",will:"won't",would:"wouldn't",shall:"shan't",should:"shouldn't",must:"mustn't",might:"mightn't",may:"mightn't"};
const NEGWORDS=/\b(not|never|nobody|no one|nothing|none|hardly|barely|scarcely|seldom|rarely|neither|nowhere)\b/;
const PRON={i:"I",you:"you",he:"he",she:"she",it:"it",we:"we",they:"they",there:"there",this:"it",that:"it",these:"they",those:"they",
 everyone:"they",everybody:"they",someone:"they",somebody:"they",anyone:"they",anybody:"they",nobody:"they","no one":"they",
 everything:"it",something:"it",nothing:"it",anything:"it",people:"they",children:"they",police:"they"};
const NAMES={jack:"he",sawyer:"he",hurley:"he",charlie:"he",locke:"he",sayid:"he",michael:"he",jin:"he",walt:"he",boone:"he",neil:"he",
 kate:"she",claire:"she",shannon:"she",sun:"she",rose:"she"};
const AMBIG=new Set("read put cut let hit set shut hurt cost quit spread".split(" "));
const IRRPAST=new Set("saw went came took told said made found left gave got ate drank slept met sat ran swam wrote heard knew thought brought bought caught taught felt kept lost put stood understood began broke chose drove fell forgot flew grew hid held hurt lay led lent let meant paid rode rang rose sang sank sent shot shut spent spoke stole struck swore threw woke wore won".split(" "));
const PART=new Set("been gone done seen eaten taken given known written spoken stolen broken chosen driven fallen forgotten flown grown hidden ridden risen sung swum thrown woken worn got gotten had made found lost left met told said heard brought bought caught taught felt kept".split(" "));
const BASEV=new Set("open close pass give take tell bring help come go look listen sit stand stop wait call try put let get make keep leave show send find hold turn eat drink sleep run walk swim read write say ask check wash cook follow hurry".split(" "));
function low(s){return s.toLowerCase().replace(/[’‘]/g,"'")}
function expand(s){s=" "+low(s).replace(/[.,!?;:"“”]/g," ")+" ";
 s=s.replace(/\bwon't\b/g,"will not").replace(/\bcan't\b/g,"can not").replace(/\bshan't\b/g,"shall not").replace(/\bain't\b/g,"is not").replace(/\bcannot\b/g,"can not")
  .replace(/n't\b/g," not").replace(/\bi'm\b/g,"i am").replace(/'re\b/g," are").replace(/'ve\b/g," have").replace(/'ll\b/g," will").replace(/\blet's\b/g,"let_us")
  .replace(/'s\b/g," 'S").replace(/'d\b/g," 'D");return s.trim().split(/\s+/).filter(Boolean)}
// expected tags for a statement (array of acceptable tags, first = best) or null when unsure
function expectTags(stmt){let T=expand(stmt);if(!T.length)return null;
 while(T.length&&/^(so|well|oh|and|but|okay|ok|hey|look|dude|man|yeah|now)$/.test(T[0]))T.shift();if(!T.length)return null;
 const txt=" "+T.join(" ")+" ";const neg=NEGWORDS.test(txt.replace(/\bnot\b only/g,""));
 if(T[0]==="let_us")return ["shall we"];
 if(T[0]==="don't"||(T[0]==="do"&&T[1]==="not")||(T[0]==="please")||(BASEV.has(T[0])&&T.length>1&&!PRON[T[0]]))return ["will you","won't you","would you","can you","could you"];
 // subject
 let k=0,subj=null,first=T[0];
 if(PRON[first]&&!(first==="that"&&T[1]&&!AUX.includes(T[1])&&T[1]!=="'S")){subj=PRON[first];k=1;if(first==="no"&&T[1]==="one")k=2}
 else if(first==="no"&&T[1]==="one"){subj="they";k=2}
 else if(NAMES[first]){subj=NAMES[first];k=1;
  if(T[1]==="and"){subj="they";k=3}}
 else if(/^(the|my|your|his|her|our|their|this|that|these|those|a|an|all|some|every|each)$/.test(first)){
  // noun phrase: up to the first aux / 's
  let j=1;while(j<T.length&&j<5&&!AUX.includes(T[j])&&T[j]!=="'S"&&T[j]!=="'D")j++;
  if(j>=T.length||j>=5)return null;const head=T[j-1];
  subj=(/^(these|those|all|some)$/.test(first)||(/s$/.test(head)&&!/ss$/.test(head))||PRON[head]==="they")?"they":"it";k=j}
 else return null;
 while(T[k]&&/^(really|just|always|often|usually|also|still|already|sometimes|probably|definitely|never|hardly|barely|only|even)$/.test(T[k]))k++;
 const v=T[k];if(!v)return null;const nx=T[k+1];const pron=subj;
 const TH={is:"are",was:"were",has:"have",does:"do"};
 const mk=(aux)=>{if(aux==="am")return neg?["am I"]:["aren't I"];if(pron==="they"&&TH[aux])aux=TH[aux];return [neg?aux+" "+pron:NEG[aux]+" "+pron]};
 const pro=(list)=>pron==="he/she"?list:list;
 if(v==="'S"){const has=nx&&(PART.has(nx)||(nx==="not"&&T[k+2]&&PART.has(T[k+2])));const isAdj=nx&&/ed$/.test(nx);
  if(has&&!isAdj&&nx!=="got")return [...mk("has"),...mk("is")].filter((x,i,a)=>a.indexOf(x)===i);
  if(nx==="got")return [...mk("has"),...mk("is")];return mk("is")}
 if(v==="'D"){if(nx==="better")return mk("had");return [...mk("would"),...mk("had")]}
 if(AUX.includes(v)){if(v==="am"&&pron!=="I")return null;if(pron==="I"&&v==="am")return mk("am");return mk(v)}
 // no helper: main verb
 if(neg&&T.slice(k).some(x=>x==="not"))return null;
 if(AMBIG.has(v)){if(/^(I|you|we|they)$/.test(pron))return [...mk("do"),...mk("did")];return mk("did")}
 if(IRRPAST.has(v)||/ed$/.test(v))return mk("did");
 if(/^(he|she|it)$/.test(pron)){if(/s$/.test(v))return mk("does");return null}
 if(/^(I|you|we|they)$/.test(pron)){if(/s$/.test(v)&&!/ss$/.test(v))return null;return mk("do")}
 return null}
const TAGRE=/([^.!?]*?),\s*((?:[a-z]+n't|am|is|are|was|were|have|has|had|do|does|did|can|could|will|would|shall|should|must|might|may|amn't)\s+(?:i|you|he|she|it|we|they|there|[a-z]+))\s*\?/gi;
function tagsIn(text){const out=[];let m;TAGRE.lastIndex=0;const t=text.replace(/[’‘]/g,"'");
 while((m=TAGRE.exec(t))){const stmt=m[1].trim(),tag=m[2].replace(/\s+/g," ").trim();const i=m.index+m[0].indexOf(m[2],m[1].length),j=i+m[2].length;
  const exp=expectTags(stmt);const norm=x=>low(x).replace(/\bi\b/g,"i");let ok=null;
  if(exp){const g=norm(tag);ok=exp.some(e=>norm(e)===g)}
  out.push({stmt,tag,i,j,exp,ok})}
 return out}
function check(s){const E=[];
 for(const t of tagsIn(s)){if(t.ok===false){const why=/\bnever|nobody|nothing|hardly|no one\b/i.test(t.stmt)&&!/n't/.test(t.stmt)?"This sentence is negative (never, nobody, nothing, hardly), so the tag is positive.":/^(\s*let's)/i.test(t.stmt)?"After let's, the tag is shall we.":/^\s*i'm\b/i.test(t.stmt)?"After I'm, the tag is aren't I.":"Positive sentence → negative tag; negative → positive. Copy the helper (or use do / does / did).";
  E.push({i:t.i,j:t.j,wrong:s.replace(/[’‘]/g,"'").slice(t.i,t.j),fix:t.exp[0],why})}}
 return E}
function markup(s,E){let o="",p=0;const esc=x=>x.replace(/&/g,"&amp;").replace(/</g,"&lt;");
 for(const e of [...E].sort((a,b)=>a.i-b.i)){if(e.i<p)continue;o+=esc(s.slice(p,e.i))+`<span class="strike">${esc(e.wrong)}</span> <span class="fix">${e.fix==="(no word)"?"—":esc(e.fix)}</span>`;p=e.j}
 return o+esc(s.slice(p))}
if(typeof module!=="undefined")module.exports={check,markup,expectTags,tagsIn};
