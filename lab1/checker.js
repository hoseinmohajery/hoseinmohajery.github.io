// Rule-based checker for countable / uncountable errors (prototype stand-in for the live AI).
const U=["water","rice","food","bread","money","advice","information","luggage","baggage","furniture","equipment","homework","news","salt","sugar","soup","milk","meat","fuel","rope","help","sand","oil","juice","tea","cheese","butter","soap","traffic","research","music","shampoo","chocolate","coffee","garbage","trash","pasta","toothpaste","electricity","wood","fun"];
const A_OK=["water","coffee","tea","juice","chocolate","cheese","soup","help","wood","fun"]; // "a water" etc. can be fine
const PL_ERR={waters:"water",rices:"rice",moneys:"money",advices:"advice",informations:"information",luggages:"luggage",baggages:"baggage",furnitures:"furniture",equipments:"equipment",homeworks:"homework",breads:"bread",salts:"salt",milks:"milk",meats:"meat",soaps:"soap",sands:"sand",fuels:"fuel",musics:"music",traffics:"traffic",shampoos:"shampoo",garbages:"garbage",trashs:"trash",toothpastes:"toothpaste",ropes:"rope",fishes:"fish",breadss:"bread"};
const C=["hole","bottle","meal","bowl","cup","bag","pill","suitcase","dish","hair","fly","egg","apple","battery","match","knife","tent","item","thing","coin","kilo","plate","glass","slice","piece","loaf","can","bar","jar","day","song","spider","cockroach","rat","worm","sock","shoe","rock","stone","mirror","box","net","guitar","phone","dollar","minute","hour","time","bug","fish","person","customer","table","chair","sandwich","burger","banana","tomato","potato","onion","cookie","biscuit","nail","finger","toe","leaf","fork","spoon","napkin","friend"];
const NUM="two|three|four|five|six|seven|eight|nine|ten|twenty|fifty|hundred|several|many|a few|few|fewer|[2-9]|\\d{2,}";
function plural(w){const irr={knife:"knives",loaf:"loaves",leaf:"leaves",person:"people",fish:"fish",potato:"potatoes",tomato:"tomatoes",glass:"glasses",box:"boxes",match:"matches",dish:"dishes",sandwich:"sandwiches"};
 if(irr[w])return irr[w];if(/[^aeiou]y$/.test(w))return w.slice(0,-1)+"ies";if(/(s|x|ch|sh)$/.test(w))return w+"es";return w+"s"}
const NOT_PL=["news","less","grass","gas","glass","class","this","us","bus","yes","his","its","was","is","has","does","series","species","jeans","glasses","clothes","scissors","thanks","pants","shorts","always","perhaps","sometimes","sadness","fitness","business","mess","dress","boss","kiss","miss","lots","as","plus","bonus","virus","famous","serious","nervous","delicious","disgusting","various","dangerous","tons","months","years","days","weeks","hours","minutes"];
function findErrors(text){
 const errs=[];const t=" "+text+" ";const add=(re,fixFn,why)=>{let m;const r=new RegExp(re,"gi");while((m=r.exec(t))){const wrong=m[0].trim();const fix=fixFn(m);if(fix&&fix.toLowerCase()!==wrong.toLowerCase()&&!errs.some(e=>e.wrong===wrong))errs.push({wrong,fix,why:typeof why==="function"?why(m):why})}};
 const Ure=U.join("|"),Cre=C.join("|");
 add(`\\b(${Object.keys(PL_ERR).join("|")})\\b`,m=>PL_ERR[m[1].toLowerCase()],m=>`We can't count ${PL_ERR[m[1].toLowerCase()]}, so there's no s.`);
 add(`\\b(a|an)\\s+(${U.filter(w=>!A_OK.includes(w)).join("|")})\\b`,m=>m[2],m=>`We can't count ${m[2]}, so we don't use a or an.`);
 add(`\\b(many)\\s+(${Ure})\\b`,m=>"much "+m[2],m=>`${m[2]} is a no-count word, so we use much.`);
 add(`\\b(a few)\\s+(${Ure})\\b`,m=>"a little "+m[2],m=>`${m[2]} is a no-count word, so we use a little.`);
 add(`\\b(few)\\s+(${Ure})\\b`,m=>"little "+m[2],m=>`${m[2]} is a no-count word, so we use little.`);
 add(`\\b(fewer)\\s+(${Ure})\\b`,m=>"less "+m[2],m=>`${m[2]} is a no-count word, so we use less.`);
 add(`\\b(much|a little|little|less)\\s+([a-z]+s)\\b`,m=>{const w=m[2].toLowerCase();if(NOT_PL.includes(w)||U.includes(w)||PL_ERR[w]||/ss$|us$/.test(w))return null;const map={"much":"many","a little":"a few","little":"few","less":"fewer"};return map[m[1].toLowerCase()]+" "+m[2]},m=>`${m[2]} is plural, so we use ${({"much":"many","a little":"a few","little":"few","less":"fewer"})[m[1].toLowerCase()]}.`);
 add(`\\b(${NUM})\\s+(?:big |small |little |old |dead |cold |hot |dirty |huge |tiny |long |black |live |hairy |angry |fresh |green |red |empty |full |wet |broken |sad |nice |fried |rotten |stale |burnt )?(${Cre})\\b(?!s)`,m=>{const w=m[2].toLowerCase();if(w==="fish")return null;return m[0].trim().replace(new RegExp(m[2]+"$","i"),plural(w))},m=>`More than one ${m[2]}, so we say ${plural(m[2].toLowerCase())}.`);
 add(`\\b(one|a|an|1)\\s+(${C.map(plural).filter(p=>p!=="fish"&&p!=="people").join("|")})\\b`,m=>{const s=C.find(c=>plural(c)===m[2].toLowerCase());return m[1]+" "+s},m=>`Only one, so no s.`);
 add(`\\b(much|many)\\s+(people|persons)\\b`,m=>m[2].toLowerCase()==="persons"?m[1]+" people":(m[1].toLowerCase()==="much"?"many people":null),"People is plural, so we use many.");
 add(`\\bpeoples\\b`,()=>"people","People is already plural.");
 add(`\\bthe news are\\b`,()=>"the news is","News is singular.");
 return errs}
function markErrors(text,errs){let h=esc(text);errs.forEach(e=>{const re=new RegExp(e.wrong.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i");h=h.replace(re,`<s class="w">${esc(e.wrong)}</s> <b class="f">${esc(e.fix)}</b>`)});return h}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
