// Rule checker for free writing (prototype stand-in for the AI judge).
// Finds only clear errors of this lesson. Returns [{i,j,wrong,fix,why}] over word tokens.
const UNC=new Set("water food luggage baggage money cash information advice furniture equipment homework research evidence bread rice milk juice sugar salt soap shampoo toothpaste sunscreen sunblock clothing jewellery jewelry fuel petrol traffic weather knowledge help trouble gear stuff cereal flour honey butter".split(" "));
const UNCPL={informations:"information",advices:"advice",luggages:"luggage",baggages:"baggage",furnitures:"furniture",equipments:"equipment",homeworks:"homework",evidences:"evidence",knowledges:"knowledge",researches:"research",traffics:"traffic",weathers:"weather",breads:"bread",rices:"rice",moneys:"money",sugars:"sugar",soaps:"soap",fuels:"fuel",stuffs:"stuff",jewelleries:"jewellery",clothings:"clothing"};
const IRR={peoples:"people",childs:"children",childrens:"children",mans:"men",womans:"women",foots:"feet",tooths:"teeth",mouses:"mice",fishs:"fish"};
const NOTPL=new Set("less unless was is has this thus yes us bus gas plus always perhaps its his hers ours yours whose news glasses clothes jeans trousers scissors series species minus across".split(" "));
const ALWAYSPL=new Set("people police clothes jeans trousers scissors glasses children men women".split(" "));
function toks(s){const r=[];const re=/[A-Za-z']+/g;let m;while((m=re.exec(s)))r.push({w:m[0],l:m[0].toLowerCase(),i:m.index,j:m.index+m[0].length});return r}
function isPl(w){return w.length>3&&w.endsWith("s")&&!w.endsWith("ss")&&!NOTPL.has(w)&&!UNC.has(w)&&!UNCPL[w]}
function check(s){
 const T=toks(s),E=[];const add=(k,fix,why,len=1)=>E.push({k,len,fix,why});
 for(let k=0;k<T.length;k++){
  const w=T[k].l,n=T[k+1]?.l,n2=T[k+2]?.l;
  if(UNCPL[w])add(k,UNCPL[w],`"${UNCPL[w]}" never takes -s.`);
  if(IRR[w])add(k,IRR[w],`The plural is "${IRR[w]}".`);
  if(w==="much"&&n&&isPl(n))add(k,"many",`"${n}" can be counted: many.`);
  if(w==="many"&&n&&UNC.has(n))add(k,"much",`"${n}" can't be counted: much.`);
  if(w==="few"&&n&&UNC.has(n))add(k,"little",`"${n}" can't be counted: little.`);
  if(w==="fewer"&&n&&UNC.has(n))add(k,"less",`"${n}" can't be counted: less.`);
  if(w==="less"&&n&&isPl(n)&&!(T[k-1]&&T[k-1].l==="no"))add(k,"fewer",`"${n}" can be counted: fewer (better).`);
  if(w==="several"&&n&&UNC.has(n))add(k,"some",`"${n}" can't be counted.`);
  if(w==="number"&&n==="of"&&n2&&UNC.has(n2))add(k,"amount",`"${n2}" can't be counted: amount of.`);
  if(w==="amount"&&n==="of"&&n2&&isPl(n2))add(k,"number",`"${n2}" can be counted: number of.`);
  if((w==="a"||w==="an")&&n){
   if(UNC.has(n))add(k,"(no word)",`No "${w}" before "${n}". Try "some ${n}" or "a piece of ${n}".`);
   else if(n2&&UNC.has(n2)&&!["bottle","piece","bag","cup","can","loaf","slice","bar","glass","lot","little","kind","bit","box","jar"].includes(n))add(k,"(no word)",`No "${w}" before "${n2}".`);
  }
  if(w==="news"&&(n==="are"||n==="were"))add(k+1,n==="are"?"is":"was",`"news" takes a singular verb.`);
  if(UNC.has(w)&&(n==="are"||n==="were")&&!(T[k-1]&&/^(bottles|pieces|bags|cups|cans|slices|bars|loaves)$/.test(T[k-1].l)))add(k+1,n==="are"?"is":"was",`"${w}" takes a singular verb.`);
  if(ALWAYSPL.has(w)&&(n==="is"||n==="was")&&!(T[k-1]&&/^(the|this)$/.test(T[k-1].l)&&w==="police"&&false))add(k+1,n==="is"?"are":"were",`"${w}" takes a plural verb.`);
 }
 return E.map(e=>({i:T[e.k].i,j:T[e.k+e.len-1].j,wrong:s.slice(T[e.k].i,T[e.k+e.len-1].j),fix:e.fix,why:e.why}));
}
function markup(s,E){let o="",p=0;const esc=x=>x.replace(/&/g,"&amp;").replace(/</g,"&lt;");
 for(const e of [...E].sort((a,b)=>a.i-b.i)){if(e.i<p)continue;o+=esc(s.slice(p,e.i))+`<span class="strike">${esc(e.wrong)}</span> <span class="fix">${e.fix==="(no word)"?"—":esc(e.fix)}</span>`;p=e.j}
 return o+esc(s.slice(p))}
if(typeof module!=="undefined")module.exports={check,markup};
