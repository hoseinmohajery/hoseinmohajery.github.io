// Station · Countable & Uncountable · Level B — content data
// Every film line: file in clips/, exact text as heard, [orange] = focus word.
const CLIPS={
 e5_201:{ep:"Episode 5",t:"The [water]'s gone."},
 e5_204:{ep:"Episode 5",t:"Was this the last of the camp's [water] supply?"},
 e5_283:{ep:"Episode 5",t:"You gave two [bottles] to the Koreans."},
 e5_286:{ep:"Episode 5",t:"You gave him your last two [bottles]?"},
 e5_287:{ep:"Episode 5",t:"[Water] has no value, freckles."},
 e5_114:{ep:"Episode 5",t:"Better if no one knows how [little] is left."},
 e5_107:{ep:"Episode 5",t:"It wouldn't be enough for 47 [people]."},
 e5_241:{ep:"Episode 5",t:"It's not [much], but it's what we have."},
 e5_77:{ep:"Episode 5",t:"God, I must've looked through 20 [suitcases]."},
 e5_56:{ep:"Episode 5",t:"Ocean [water] will make you thirsty."},
 e5_402:{ep:"Episode 5",t:"Now I found [water], fresh water, up in the valley."},
 e5_325:{ep:"Episode 5",t:"Then we're all in [a lot of] trouble."},
 e2_341:{ep:"Episode 2",t:"How [much] time do we have? — Not much."},
 e2_137:{ep:"Episode 2",t:"Help me go through the [luggage]."},
 e2_14:{ep:"Episode 2",t:"Can I get you [a water]?"},
 e2_29:{ep:"Episode 2",t:"We're going through some [clothes]."},
 e3_196:{ep:"Episode 3",t:"How [many] of those pills are you gonna use?"},
 e3_197:{ep:"Episode 3",t:"As [many] as it takes."},
 e3_137:{ep:"Episode 3",t:"We should begin rationing our remaining [food]."},
 e3_134:{ep:"Episode 3",t:"If we gather electronic [equipment] ..."},
 e3_194:{ep:"Episode 3",t:"... had [a piece of] metal the size of my head ..."},
 e3_82:{ep:"Episode 3",t:"... one [piece] at a time."},
 e1_220:{ep:"Episode 1",t:"There's too [many] bodies!"},
 e1_55:{ep:"Episode 1",t:"I could use [a little] help here."},
 e4_177:{ep:"Episode 4",t:"Ocean's full of [fish]."},
 e4_180:{ep:"Episode 4",t:"You really don't think I can catch [a fish]?"},
 e4_44:{ep:"Episode 4",t:"There are better things to do with my [time] than collect firewood."}
};

// Words the learner may type in the warm-up. c = count, u = don't count, b = both
const NOUNS={c:"bag backpack suitcase bottle shirt t-shirt sock shoe boot jacket coat sweater hat cap towel phone charger cable battery book notebook pen pencil knife lighter match torch flashlight tent blanket pillow map passport ticket key wallet card camera laptop tablet glasses sunglasses umbrella toothbrush comb brush razor apple banana orange egg sandwich biscuit cookie candy bar can tin box jar cup mug plate spoon fork pan pot candle radio watch ring dress skirt scarf glove pyjama pajama sandal slipper towel tissue pill tablet bandage plaster mask lamp chair bed rope whistle compass gift present document photo picture coin note banknote snack nut chocolate-bar".split(" "),
 u:"water food luggage baggage money cash information advice news furniture equipment homework research evidence bread rice milk juice tea sugar salt pepper oil soap shampoo toothpaste sunscreen sunblock clothing jewellery jewelry medicine fuel gas petrol wood music traffic weather work knowledge help trouble gear stuff makeup cream butter cheese meat pasta flour honey jam soup cereal tobacco internet wifi luck fun patience energy courage space time".split(" "),
 b:"coffee chocolate fruit paper hair glass chicken fish cake pizza light room experience".split(" ")};
const TAG={};for(const k in NOUNS)for(const w of NOUNS[k])TAG[w]=k;
for(const w of ["medicine","time","fruit","chocolate"])TAG[w]="b";

const ISLAND_WORDS=["water","bottles","food","suitcases","luggage","fish","medicine","clothes"];

// ---------- Drills ----------
// options are fixed per drill (same order on every item). a = all valid answers.
const DRILL_A={id:"A",name:"much · many · a few · a little",opts:["much","many","a few","a little"],
 main:[
 ["How ___ bottles are left?",["many"]],
 ["How ___ water is left?",["much"]],
 ["We don't have ___ food.",["much"]],
 ["There aren't ___ people on this side of the island.",["many"]],
 ["Can you give me ___ help with this bag?",["a little"]],
 ["Just ___ minutes, I promise. Then I'll help you.",["a few"]],
 ["There's only ___ juice left. Let's share it.",["a little"]],
 ["___ survivors went into the jungle this morning.",["a few","many"]],
 ["How ___ money did you spend on the trip?",["much"]],
 ["How ___ suitcases did you check in?",["many"]],
 ["Hurry up. We haven't got ___ time.",["much"]],
 ["She packed ___ shirts and one jacket.",["a few","many"]]],
 backup:[
 ["How ___ sugar do you take in your tea?",["much"]],
 ["I only know ___ words in Korean.",["a few"]],
 ["There isn't ___ space in the tent.",["much"]],
 ["We didn't see ___ boats near the beach.",["many"]],
 ["Add ___ salt to the fish. Not too much!",["a little"]],
 ["How ___ times did you call him?",["many"]],
 ["I have ___ questions for you, if that's okay.",["a few","many"]],
 ["Don't drink too ___ coffee before bed.",["much"]]]};

// Drill B: find the wrong word (tap it), then pick the fix. w = index of wrong token, f = fix options, a = valid fixes
const DRILL_B={id:"B",name:"Trap words",
 main:[
 ["Can you give me some advices ?",5,["advice","advise"],["advice"]],
 ["The news are bad .",2,["is","be"],["is"]],
 ["I need an information about the flight .",2,["some","a"],["some"]],
 ["Help me go through the luggages .",5,["luggage","luggage's"],["luggage"]],
 ["We bought new furnitures for the flat .",3,["furniture","furniture's"],["furniture"]],
 ["How many equipment do we have ?",1,["much","lot"],["much"]],
 ["I have a lot of homeworks tonight .",5,["homework","homeworking"],["homework"]],
 ["There was a heavy traffic this morning .",2,["(no word)","one"],["(no word)"]],
 ["She gave me a good advice .",3,["(no word)","a piece of"],["(no word)","a piece of"]],
 ["The police is coming .",2,["are","be"],["are"]]],
 backup:[
 ["We need more informations .",3,["information","informing"],["information"]],
 ["Your trousers is on the chair .",2,["are","be"],["are"]],
 ["Two peoples were missing .",1,["people","person"],["people"]],
 ["We had a lovely weather in Sydney .",2,["(no word)","one"],["(no word)"]],
 ["There isn't many fuel in the engine .",2,["much","lot"],["much"]],
 ["My hairs are still wet after the swim .",1,["hair","hair's"],["hair"]]]};

// Drill C1: units (fixed 8 options, 2 rows)
const DRILL_C={id:"C",name:"Units",opts:["bottle","piece","slice","loaf","bar","cup","bag","can"],
 main:[
 ["a ___ of water",["bottle","cup"]],
 ["a ___ of advice",["piece"]],
 ["a ___ of bread (the whole thing)",["loaf"]],
 ["a ___ of pizza",["slice","piece"]],
 ["a ___ of soap",["bar"]],
 ["a ___ of coffee",["cup"]],
 ["a ___ of rice",["bag"]],
 ["a ___ of beans",["can","bag"]],
 ["a ___ of news",["piece"]],
 ["a ___ of chocolate",["bar","piece"]]],
 backup:[
 ["a ___ of furniture",["piece"]],
 ["a ___ of tea",["cup"]],
 ["a ___ of cake",["slice","piece"]],
 ["a ___ of crisps",["bag"]],
 ["a ___ of juice",["bottle","can","cup"]],
 ["a ___ of paper",["piece"]]]};

// Drill C2: fix the sentence (3 fixed-position options)
const DRILL_C2={id:"C2",name:"Fix it with a unit",
 main:[
 ["I bought two breads.",["two loaves of bread","two bread loafs","two breads of loaf"],0],
 ["She gave me two advices.",["two advices pieces","two pieces of advice","two advice"],1],
 ["We need four soaps for the bathroom.",["four soap bars of","four soaps bar","four bars of soap"],2],
 ["Pack five rices for the trip.",["five bags of rice","five rice bags of","five rices bag"],0],
 ["We moved three furnitures.",["three furniture","three pieces of furniture","three furnitures pieces"],1],
 ["I read an interesting news today.",["an interesting news piece of","interesting newses","an interesting piece of news"],2]],
 backup:[
 ["Can you buy two milks?",["two milk cartons of","two cartons of milk","two milks carton"],1],
 ["He gave me three informations.",["three pieces of information","three information","three informations pieces"],0]]};

// Drill D: both kinds. 2 fixed options
const DRILL_D={id:"D",name:"Both kinds",opts:["stuff / in general","one item / one time"],
 main:[
 ["Can I get you [a water]?",1],
 ["Ocean [water] will make you thirsty.",0],
 ["There's [a hair] in my soup!",1],
 ["She has beautiful long [hair].",0],
 ["We had [a great time] in Sydney.",1],
 ["We don't have [time].",0],
 ["Two [coffees], please.",1],
 ["I don't drink [coffee] at night.",0],
 ["I need some [paper] to write on.",0],
 ["Did you buy [a paper] this morning?",1]],
 backup:[
 ["The window is made of [glass].",0],
 ["Can I have [a glass], please?",1],
 ["Travelling alone was [an amazing experience].",1],
 ["Do you have any [experience] with boats?",0]]};

// Drill E: fewer/less, number/amount, plural nouns, agreement. 2 options per item (fixed positions: left, right)
const DRILL_E={id:"E",name:"fewer · less · number · amount · is · are",
 main:[
 ["There are ___ bottles than yesterday.",["fewer","less"],0],
 ["There's ___ water than yesterday.",["fewer","less"],1],
 ["A large ___ of people came to the meeting.",["number","amount"],0],
 ["A large ___ of luggage was lost.",["number","amount"],1],
 ["Where ___ my glasses? I can't see a thing.",["is","are"],1],
 ["The news ___ good today.",["is","are"],0],
 ["People ___ scared.",["is","are"],1],
 ["My jeans ___ too tight.",["is","are"],1],
 ["Ten ___ survived the night in the jungle.",["people","peoples"],0],
 ["Two ___ were playing on the beach.",["childs","children"],1]],
 backup:[
 ["We have ___ food than we need.",["fewer","less"],1],
 ["I've caught three ___ today!",["fish","fishs"],0],
 ["The scissors ___ in the bag.",["is","are"],1],
 ["There ___ a lot of luggage on the beach.",["was","were"],0],
 ["Everyone ___ thirsty.",["is","are"],0],
 ["Your clothes ___ dry now.",["is","are"],1]]};

const QUIZ=[
 ["How ___ luggage did you bring?",["much","many"],0,"much/many"],
 ["We don't have ___ chairs for everyone.",["much","many"],1,"much/many"],
 ["There's ___ milk in the fridge. Not a lot.",["a few","a little"],1,"much/many"],
 ["Can you give me some ___?",["advice","advices"],0,"trap words"],
 ["The news ___ terrible.",["is","are"],0,"trap words"],
 ["a ___ of soap",["bar","slice"],0,"units"],
 ["I read an interesting ___ in the paper.",["piece of news","news"],0,"units"],
 ["We had a wonderful ___ at the party.",["time","times"],0,"both kinds"],
 ["___ people came this year.",["Fewer","Less"],0,"fewer/less"],
 ["a huge ___ of money",["number","amount"],1,"fewer/less"],
 ["Three ___ were lost in the jungle.",["childs","children"],1,"plural nouns"],
 ["There ___ a lot of equipment on the plane.",["was","were"],0,"plural nouns"]];

// Board: sections unlock by stop id. Order and size never change.
const BOARD=[
 {id:"count",h:"1 · Count it or not?",unlock:"board",rows:[
   ["Count","one bottle → two bottles · a suitcase · fish → fish (no -s)"],
   ["Don't count","water · food · luggage → no a, no -s"]]},
 {id:"little",h:"2 · Small words before nouns",unlock:"pattern",rows:[
   ["Count","many · a few · few · fewer · a number of"],
   ["Don't count","much · a little · little · less · an amount of"],
   ["Both","a lot of · some · any · enough · no"],
   ["Questions","How many bottles? · How much water?"],
   ["Bad news","few / little = not enough: How little is left! · a few / a little = some"]]},
 {id:"trap",h:"3 · Trap words (never -s, never a/an)",unlock:"trap",rows:[
   ["Things","luggage · baggage · furniture · equipment · money"],
   ["Ideas","advice · information · news · knowledge · evidence"],
   ["Work","homework · research · work · traffic · weather"],
   ["Watch out","The news is good. · Some advice, not an advice."]]},
 {id:"units",h:"4 · Count them with a unit",unlock:"units",rows:[
   ["Drinks","a bottle of water · a cup of coffee · a can of juice"],
   ["Food","a loaf of bread · a slice of pizza · a bag of rice · a bar of chocolate"],
   ["Anything","a piece of advice · a piece of news · a piece of furniture"]]},
 {id:"both",h:"5 · Both kinds",unlock:"both",rows:[
   ["Water","Water has no value. · Can I get you a water? (a bottle, a glass)"],
   ["Time","We don't have time. · We had a great time. (an occasion)"],
   ["More","hair / a hair · coffee / a coffee · paper / a paper · glass / a glass · experience / an experience"]]},
 {id:"plural",h:"6 · fewer / less · is / are",unlock:"practiceE",rows:[
   ["Count","fewer bottles · a number of people"],
   ["Don't count","less water · an amount of luggage"],
   ["Always plural","clothes · jeans · trousers · glasses · scissors · police → are"],
   ["Irregular","person → people · child → children · fish → fish · man → men · foot → feet"],
   ["Singular verb","news is · everyone is · luggage is · there was a lot of equipment"]]}];
