// Station v3 · library activities woven into the countable lesson. Content only.
// L(who,text): a voiced line. who: T teacher (af_heart), J Jack, K Kate, R Charlie, Q quizmaster/auctioneer,
// A supply-office agent, C cooking-show host, H Hurley, S Sawyer (the last two only for new lines).
// Every voiced line is a correct, full sentence (never model wrong English in audio).
const VLINES=[];function L(w,t){VLINES.push([w,t]);return {w,t}}
// Library cards used (id = engine/library/library.json id)
const ACT={
 "would-you-rather":{name:"Would You Rather",engine:"quick_game"},
 "what-s-in-the-picture":{name:"What’s in the Picture?",engine:"mystery_board"},
 "odd-one-out":{name:"Odd One Out",engine:"quick_game"},
 "grammar-police":{name:"Grammar Police",engine:"quick_game"},
 "grammar-auction":{name:"Grammar Auction",engine:"decision_board"},
 "picture-sequence-story":{name:"Picture Sequence Story",engine:"story_chain"},
 "survival-challenge":{name:"Survival Challenge",engine:"decision_board"},
 "sell-the-useless-product":{name:"Sell the Useless Product",engine:"roleplay"},
 "find-the-culprit":{name:"Find the Culprit",engine:"mystery_board"},
 "complaint-department":{name:"Complaint Department",engine:"roleplay"},
 "cooking-challenge":{name:"Cooking Challenge",engine:"voice_stage"},
 "the-world-s-worst-restaurant":{name:"The World’s Worst Restaurant",engine:"maker"}};
const WHO={T:["Your teacher","🧑‍🏫"],J:["Jack","🩺"],K:["Kate","🧢"],R:["Charlie","🎸"],Q:["Quizmaster","🎩"],A:["Supply office","🏢"],C:["Island Kitchen host","👩‍🍳"],H:["Hurley","🍔"],S:["Sawyer","🤠"],P:["Pilot (radio)","📻"]};

// ---------- WARM-UP 1 · Would You Rather (spontaneous, speaking) ----------
const WYR=[
 {q:L("T","Imagine you're stuck on the island for a month. Would you rather have a lot of water and no food, or a little water and plenty of fish?"),
  opts:["💧 A lot of water, no food","🐟 A little water, plenty of fish"],
  mates:[L("K","I'd take the fish. When it rains, I can catch some water."),L("R","Water, for sure. I can live on coconuts and bad jokes.")]},
 {q:L("T","Here's a harder one. Would you rather share your tent with a lot of spiders, or with one very loud snorer?"),
  opts:["🕷 A lot of spiders","😴 One loud snorer"],
  mates:[L("K","The spiders. At least they don't talk in their sleep."),L("R","The snorer. I'll just wear headphones. Oh, wait. I don't have any.")]}];
const WYR_INTRO=L("T","In this lesson, short answers are fine. When a task needs a full sentence, it will say so.");

// ---------- WARM-UP 2 · What's in the Picture? (info gap with Kate) ----------
const PIC_KATE=[
 {s:L("K","In my picture, there are only two bottles of water on the box."),diff:true,fix:"In my picture, there are four bottles."},
 {s:L("K","There's a big water jug, but there isn't any water in it."),diff:true,fix:"My jug is full of water."},
 {s:L("K","There's a first-aid kit with a few pills in it."),diff:false},
 {s:L("K","There's only one suitcase, and it's red."),diff:true,fix:"There are two suitcases: a red one and a green one."},
 {s:L("K","There are three fish on the mat, but there isn't any fruit."),diff:true,fix:"There's a lot of fruit and some bread on my mat."},
 {s:L("K","There's a guitar next to the box."),diff:true,fix:"There isn't a guitar in my picture."}];
const PIC_END=L("K","And there's a giraffe behind the palm tree. No? Just me, then.");

// ---------- CONTROLLED · Odd One Out (quizmaster) ----------
const ODD=[
 {cards:[["🍚","rice"],["💧","water"],["🏖","sand"],["🍾","bottle"]],a:3,reasons:["We can count it.","We can't count it.","It's a drink."],ra:0,
  qm:L("Q","Correct. You can say two bottles. Rice, water and sand have no plural."),why:"Bottle is the only one we can count: one bottle, two bottles."},
 {cards:[["🧳","suitcase"],["🧳🧳","luggage"],["👜","bag"],["🎒","backpack"]],a:1,reasons:["We can't count it.","We can count it.","It's very heavy."],ra:0,
  qm:L("Q","Right. Although I'd argue the backpack is odd too. It's the only one Locke would carry."),why:"Luggage is all the bags together. We can't count it, so there's no a and no s."},
 {cards:[["🪙","coin"],["💰","money"],["💵","dollar"],["💳","card"]],a:1,reasons:["We can't count it.","We can count it.","It's made of paper."],ra:0,
  qm:L("Q","Exactly. We count coins and dollars, but money has no plural."),why:"We can count coins, dollars and cards. Money is different: we can't count it."},
 {cards:[["💬","advice"],["ℹ️","information"],["📰","news"],["💡","tip"]],a:3,reasons:["We can count it.","We can't count it.","It's bad news."],ra:0,
  qm:L("Q","Yes! A tip, two tips. The other three never take a or an."),why:"A tip is one piece of advice. We can count tips. Advice, information and news are trap words."},
 {cards:[["🪑","chair"],["🛏","bed"],["🛋","furniture"],["🪵","table"]],a:2,reasons:["We can't count it.","We can count it.","It's in the kitchen."],ra:0,
  qm:L("Q","Very good. Now tell me out loud: why is furniture the odd one?"),why:"Chairs, beds and tables are things we count. Furniture is all of them together, and we can't count it.",say:true}];
const ODD_MODEL="Because we can't count furniture.";

// ---------- CONTROLLED · Grammar Police (written errors only; characters protest in correct English) ----------
const POLICE=[
 {who:"H",note:"Hurley's supply list",s:"We don't have many water , dude .",w:3,fix:["much","many","a few"],a:["much"],
  protest:L("H","Okay, okay. We don't have much water. Happy now, officer?"),why:"We can't count water. So we say much water, not many."},
 {who:"S",note:"Sawyer's trade list",s:"I found some useful equipments in the plane .",w:4,fix:["equipment","equipment's","an equipment"],a:["equipment"],
  protest:L("S","Fine. Some useful equipment. Don't write me a ticket."),why:"Equipment is a trap word. It never takes an s."},
 {who:"R",note:"Charlie's note",s:"Can somebody give me an advice about my guitar ?",w:4,fix:["some","a","many"],a:["some"],
  protest:L("R","Right. Can somebody give me some advice? Cheers, officer."),why:"We don't use a or an with advice. We say some advice, or a piece of advice."},
 {who:"K",note:"Kate's message",s:"The news are good : we found fresh water !",w:2,fix:["is","be","were"],a:["is"],
  protest:L("K","The news is good. Now can we celebrate, please?"),why:"News looks plural, but it is singular. The news is good."},
 {who:"J",note:"Jack's notebook",s:"We need more informations about the island .",w:3,fix:["information","informing","an information"],a:["information"],
  protest:L("J","We need more information about the island. Noted, officer."),why:"Information never takes an s."},
 {who:"H",note:"Hurley's question",s:"How many luggage did you carry from the plane ?",w:1,fix:["much","many","few"],a:["much"],
  protest:L("H","How much luggage did you carry? Better, right?"),why:"We can't count luggage. So we ask, how much luggage?"},
 {who:"S",note:"Sawyer's sign",s:"Two breads for one bottle . Best deal on the beach .",w:1,fix:["loaves of bread","bread","breads of"],a:["loaves of bread"],
  protest:L("S","Two loaves of bread for one bottle. Still the best deal on the beach."),why:"We can't count bread, so we count the loaves: two loaves of bread."}];

// ---------- CONTROLLED · Grammar Auction ----------
const AUCTION=[
 {s:"There isn't much fruit left.",ok:true,rival:10,why:"Fruit as food in general can't be counted, so we say not much fruit."},
 {s:"How many rice do we have?",ok:false,w:1,fix:["much","many","few"],a:["much"],rival:50,why:"We can't count rice. So we ask, how much rice?"},
 {s:"Can I get you a coffee?",ok:true,rival:0,why:"A coffee means one cup of coffee. That's correct."},
 {s:"She gave me a good advice.",ok:false,w:3,fix:["(no word)","many","an"],a:["(no word)"],rival:20,why:"No a before advice. Say good advice, or a piece of good advice."},
 {s:"We found two bottles of water.",ok:true,rival:20,why:"We count the bottles, so the unit takes the s."},
 {s:"We bought three breads.",ok:false,w:3,fix:["loaves of bread","bread","breads of"],a:["loaves of bread"],rival:30,why:"We can't count bread. We count the loaves: three loaves of bread."},
 {s:"There's a hair in my soup!",ok:true,rival:0,why:"A hair is one single hair, so a is correct here."},
 {s:"Hurley has too many luggage.",ok:false,w:3,fix:["much","many","few"],a:["much"],rival:10,why:"We can't count luggage, so we say too much luggage."}];
const AUC_INTRO=L("Q","Welcome to the island's first grammar auction. You have one hundred coins. Buy the sentences you think are correct.");
const AUC_RIVAL=L("S","Fifty coins for sentence two! It's beautiful. I'm sure of it.");
const AUC_END=L("Q","Sold! Now let's see who bought good English and who bought trouble.");

// ---------- FREER · Picture Sequence Story (card 145) ----------
const SEQ=[{img:"img/seq1_prepare.jpg",k:"prepare",alt:"Storm clouds. Two survivors cut a few bottles and put up a tarp."},
 {img:"img/seq2_rain.jpg",k:"rain",alt:"Rain. Water runs from the tarp into a few bottles."},
 {img:"img/seq3_rice.jpg",k:"rice",alt:"Hurley finds a big bag of rice in a suitcase."},
 {img:"img/seq4_check.jpg",k:"check",alt:"Jack checks the bottles. The sun is hot again."},
 {img:"img/seq5_share.jpg",k:"share",alt:"Evening. They cook a small pot of rice and share the water."},
 {img:"img/seq6_crab.jpg",k:"crab",alt:"A crab sits on the bag of rice.",odd:true}];
const SEQ_BANK=["First,","Then","After that,","Later,","Finally,","a few bottles","some rainwater","a bag of rice","a lot of rice","not much water","a little water","a pot of rice","a cup of water"];
const SEQ_WHY=L("H","Wait, why this order? Tell me in one line.");
const SEQ_END=L("H","Dude, great story. And the crab part is my favourite.");

// ---------- FREER · Find the Culprit ----------
const CASE_INTRO=L("T","Last night, someone took rice from Hurley's big bag. This morning, only a little rice is left. Ask each suspect one question, then decide who did it.");
const SUSPECTS=[
 {who:"S",name:"Sawyer",av:"🤠",q:["How many bottles did you trade last night?","How much bottles did you trade last night?"],
  ans:L("S","I traded two bottles for a few fish. I don't even like rice. Ask the boar. He was with me all night.")},
 {who:"R",name:"Charlie",av:"🎸",q:["How much rice did you cook last night?","How many rice did you cook last night?"],
  ans:L("R","None at all. I only had a little water and a lot of chocolate. Then a boar ate my chocolate.")},
 {who:"K",name:"Kate",av:"🧢",q:["How many people were near the bag?","How much people were near the bag?"],
  ans:L("K","Only a few. Hurley, Charlie and that crab. The crab was there all night.")},
 {who:"T",name:"The crab",av:"🦀",q:["How much rice did you eat?","How many rice did you eat?"],
  ans:L("T","The crab says nothing. But there's a lot of rice on its claws, and it looks very full.")}];
const CLUES=["👣 A lot of tiny footprints around the bag.","🍚 A few grains of rice near Sawyer's tent. He walked past the bag.","🐗 The boar was with Sawyer all night. It has no opinion about rice.","🍫 Charlie's chocolate is gone. A boar took it."];
const CASE_RIGHT=L("H","The crab? Dude. I trusted that crab.");
const CASE_WRONG=L("T","Hmm. Read the clues again. Who was next to the bag all night?");

// ---------- PRODUCTION · Complaint Department ----------
const COMPLAIN=[
 {a:L("A","Good morning, and welcome to the Island Supply Office. How can I help you today?"),
  target:"problem",hint:"Say what's wrong. Use too much, too many, not enough, or not much.",model:"There's too much sand in my rice, and there aren't enough blankets.",
  off:L("A","I'm sorry, I don't understand the problem. Is there too much of something, or not enough?")},
 {a:L("A","I'm so sorry to hear that. As a solution, here's a free coupon for more sand. What else would you like us to do?"),
  target:"request",hint:"Ask politely for a solution: Could I have… / I'd like… + some, a few, a bag of…",model:"Could I have a new bag of rice and a few more blankets, please?",
  off:L("A","Of course. But what exactly would you like? Please ask for something specific.")},
 {a:L("A","Hmm. We have very little rice this week. Would you accept less rice and a few more coconuts?"),
  target:"deal",hint:"Accept, refuse or ask for the manager. Use less, fewer, more or a few.",model:"I can accept less rice if you give me a few more blankets.",
  off:L("A","So, is that a yes or a no? Please tell me in a full sentence.")}];
const COMPLAIN_END=L("A","Wonderful. One bag of rice, a few blankets, and no coupon. Have a lovely day on the island.");
const COMPLAIN_ERR=[L("A","Sorry, could you say that again? I want to write it down correctly."),L("A","I'm afraid our form doesn't accept that. Could you try once more?")];

// ---------- PRODUCTION · Cooking Challenge ----------
const COOK_ING=[["🍚","rice",["two cups of rice","two rices","many rice"],0],["💧","water",["a lot of water","a lot of waters","many water"],0],["🥥","coconut milk",["a can of coconut milk","a coconut milks","many coconut milk"],0],["🧂","salt",["a little salt","a few salt","many salts"],0],["🧅","onions",["a few onions","a little onions","much onions"],0],["🐟","fish",["two fish","two fishs","a fishes"],0]];
const COOK_HOST=[L("C","Welcome to Island Kitchen Live! Today's chef is cooking Hurley's coconut rice. Show us your ingredients."),
 L("C","Wait, wait. How much salt exactly? My doctor is watching this show."),
 L("C","Mmm! Too much coconut? Never. That's ten out of ten from me.")];
const COOK_ERR=[L("C","Sorry, chef, the kitchen is loud. Could you say that again?")];

// ---------- After the story / culprit: Hurley lines reused from Activity Lab (voice/lab/*.mp3) ----------
// Grammar Police runs on the practice engine (trap items + who/protest)
PRAC.police=POLICE.map(p=>Object.assign({type:"trap"},p));
