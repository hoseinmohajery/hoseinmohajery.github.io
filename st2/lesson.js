// Station v2 · Countable & Uncountable · Level B — lesson content
// Voice: every text in v / why / help / Jack lines is spoken (natural TTS, file = voice/<hash>.mp3).
const CLIPS={
 e5_201:{ep:"Episode 5",t:"The [water]'s gone."},
 e5_283:{ep:"Episode 5",t:"You gave two [bottles] to the Koreans."},
 e5_286:{ep:"Episode 5",t:"You gave him your last two [bottles]?"},
 e5_287:{ep:"Episode 5",t:"[Water] has no value, freckles."},
 e5_114:{ep:"Episode 5",t:"Better if no one knows how [little] is left."},
 e5_107:{ep:"Episode 5",t:"It wouldn't be enough for 47 [people]."},
 e5_241:{ep:"Episode 5",t:"It's not [much], but it's what we have."},
 e5_77:{ep:"Episode 5",t:"God, I must've looked through 20 [suitcases]."},
 e5_402:{ep:"Episode 5",t:"Now I found [water], fresh water, up in the valley."},
 e2_341:{ep:"Episode 2",t:"How [much] time do we have? — Not much."},
 e2_137:{ep:"Episode 2",t:"Help me go through the [luggage]."},
 e2_14:{ep:"Episode 2",t:"Can I get you [a water]?"},
 e3_196:{ep:"Episode 3",t:"How [many] of those pills you gonna use to fix him up?"},
 e3_197:{ep:"Episode 3",t:"As [many] as it takes."},
 e3_134:{ep:"Episode 3",t:"If we gather electronic [equipment] ..."},
 e3_194:{ep:"Episode 3",t:"... had [a piece of] metal the size of my head ..."},
 e1_220:{ep:"Episode 1",t:"There's too [many] bodies!"},
 e1_55:{ep:"Episode 1",t:"I could use [a little] help here."},
 e4_177:{ep:"Episode 4",t:"Ocean's full of [fish]."},
 e4_180:{ep:"Episode 4",t:"You really don't think I can catch [a fish]?"},
 e4_44:{ep:"Episode 4",t:"There are better things to do with my [time] than collect firewood."}
};
const NOUNS={c:"bag backpack suitcase bottle shirt t-shirt sock shoe boot jacket coat sweater hat cap towel phone charger cable battery book notebook pen pencil knife lighter match torch flashlight tent blanket pillow map passport ticket key wallet card camera laptop tablet glasses sunglasses umbrella toothbrush comb brush razor apple banana orange egg sandwich biscuit cookie can tin box jar cup mug plate spoon fork pan pot candle radio watch ring dress skirt scarf glove pyjamas sandal slipper tissue pill bandage plaster mask lamp chair bed rope whistle compass gift present document photo picture coin snack nut".split(" "),
 u:"water food luggage baggage money cash information advice news furniture equipment homework research evidence bread rice milk juice tea sugar salt pepper oil soap shampoo toothpaste sunscreen sunblock clothing jewellery jewelry fuel gas petrol wood music traffic weather work knowledge help trouble gear stuff makeup cream butter cheese meat pasta flour honey jam soup cereal internet wifi luck fun patience energy space".split(" "),
 b:"coffee chocolate fruit paper hair glass chicken fish cake pizza light room experience medicine time".split(" ")};
const TAG={};for(const k in NOUNS)for(const w of NOUNS[k])TAG[w]=k;
const ISLAND_WORDS=["water","bottles","food","suitcases","luggage","fish","clothes"];

// ---------- Board: simple, one rule + one example, (?) explains ----------
const BOARD=[
 {id:"p1",h:"Count it or not?",rule:"Can you count it? Then a / an and -s. If not: no a, no -s.",ex:"a bottle · two bottles · water",
  help:"Some things are easy to count, like bottles: one bottle, two bottles. Other things are not, like water. We never say a water or two waters when we mean the liquid. We just say water."},
 {id:"p2",h:"much · many · a few · a little",rule:"many / a few + plural. much / a little + no-count. a lot of = both.",ex:"many bottles · much water · a lot of food",
  help:"Use many and a few with things you can count, like bottles. Use much and a little with things you can't count, like water. A lot of is easy: it works with both. In questions we ask: how many bottles? How much water?"},
 {id:"p3",h:"few or a few?",rule:"a few / a little = some 🙂   few / little = not enough 🙁",ex:"a little water (okay) · little water (trouble!)",
  help:"With a, the news is good: a little water means we have some. Without a, the news is bad: little water means it's not enough. Same for a few and few."},
 {id:"p4",h:"Trap words",rule:"These never take -s or a / an.",ex:"luggage · advice · information · news · furniture · equipment",
  help:"In many languages you can count these words. In English you can't. So no -s and no a. Say some advice, not an advice. And news takes is: the news is good."},
 {id:"p5",h:"Units",rule:"To count a no-count thing, add a unit + of.",ex:"a bottle of water · a piece of advice",
  help:"You can't say two waters. But you can count the bottles: two bottles of water. A unit is a little word that helps us count: a bottle of, a cup of, a slice of, a piece of."},
 {id:"p6",h:"Both kinds",rule:"Some words are both: the stuff, or one item.",ex:"coffee (the drink) · two coffees (two cups)",
  help:"Some words can be both. Coffee is the drink in general. Two coffees means two cups of coffee. A hair is one hair. Hair is all the hair on your head."},
 {id:"p7",h:"fewer or less?",rule:"fewer + plural · less + no-count. people / police / clothes → are",ex:"fewer bottles · less water · the news is",
  help:"Fewer goes with things you can count: fewer bottles. Less goes with things you can't count: less water. Watch out: people is already plural, so people are. News is singular, so the news is."}];

// ---------- Presentations (slides). vis: img | emoji | clip ----------
const PRES={
 p1:[{img:"img/p1_camp.jpg",t:"Some things we can count.",v:"Look at the camp. Some things we can count. One bottle, two bottles, three bottles, four bottles."},
     {emoji:"🍾 🍾 🍾 🍾",t:"one bottle → four bottles",v:"We can count bottles. So we say a bottle, or four bottles, with an s."},
     {emoji:"💧",t:"Water? We can't count it.",v:"Now look at the water. Can you count it? No. We don't say one water, two waters. We just say water."},
     {clip:["e5_283","e5_287"],t:"Listen: two bottles · water",v:"Listen to the island. Two bottles, with an s. And water, with no a and no s."},
     {board:"p1",t:"On the board",v:"So here is our first rule. Can you count it? Then use a, or an, and s. If you can't count it, no a and no s."}],
 p2:[{img:"img/p2_bottles_jug.jpg",t:"many bottles · much water",v:"Here are many bottles. And here is much water. Many goes with things we count. Much goes with things we don't count."},
     {emoji:"🍾 🍾 🍾",t:"a few bottles · a little water",v:"Only three bottles? That's a few bottles. Only a small amount of water? That's a little water."},
     {emoji:"🧳🧳🧳🧳🧳🧳",t:"a lot of = both",v:"A lot of is easy. A lot of suitcases. A lot of luggage. It works with both kinds."},
     {emoji:"❓",t:"How many bottles? · How much water?",v:"In questions, ask how many bottles, but how much water."},
     {clip:["e2_341","e3_196","e1_55"],t:"Listen: much time · many pills · a little help",v:"Listen. How much time. How many pills. A little help."},
     {board:"p2",t:"On the board",v:"Here is our second rule. Many and a few with plurals. Much and a little with things we don't count. A lot of with both."}],
 p3:[{emoji:"🙂 💧",t:"a little water = some",v:"We have a little water. That's good news. We have some."},
     {emoji:"🙁 💧",t:"little water = not enough",v:"We have little water. No a. That's bad news. It's not enough."},
     {clip:["e5_114"],t:"Listen: how little is left",v:"Listen. How little is left. That's bad news on the island."},
     {board:"p3",t:"On the board",v:"So, with a, the news is good. Without a, the news is bad."}],
 p4:[{img:"img/p4_luggage.jpg",t:"suitcases ✓ · luggage ✓ · luggages ✗",v:"Look at this pile. We can count the suitcases. One suitcase, twenty suitcases. But all of it together is luggage. We never say luggages."},
     {clip:["e5_77","e2_137"],t:"Listen: 20 suitcases · the luggage",v:"Listen. Twenty suitcases. Help me go through the luggage. Same bags, two words."},
     {img:"img/auth_baggage.jpg",credit:"Photo: Wikimedia Commons",t:"Real world: “Baggage claim”",v:"This is a real sign at an airport. Baggage claim. Not baggages. Baggage is like luggage. We don't count it."},
     {emoji:"💬 📰 🪑 🔧",t:"advice · news · furniture · equipment",v:"More trap words. Advice, information, news, furniture, equipment, homework. No s, and no a. And the news is good, not the news are."},
     {board:"p4",t:"On the board",v:"Remember these trap words. Never an s. Never a, or an."}],
 p5:[{img:"img/p5_units.jpg",t:"Count it with a unit",v:"We can't count water. But we can count bottles of water. A unit helps us count things we can't count."},
     {emoji:"🍾 = a bottle of water",t:"a bottle of water · two bottles of water",v:"A bottle of water. Two bottles of water. The unit takes the s, not the water."},
     {clip:["e5_286","e3_194"],t:"Listen: two bottles · a piece of metal",v:"Listen. Your last two bottles. A piece of metal. A piece of is the most useful unit. A piece of advice. A piece of news."},
     {board:"p5",t:"On the board",v:"To count a no-count thing, add a unit, and of."}],
 p6:[{emoji:"☕ / ☕☕",t:"coffee · two coffees",v:"I love coffee. That's the drink in general. Two coffees, please. That means two cups."},
     {clip:["e2_14","e5_402"],t:"Listen: a water · fresh water",v:"Listen. Can I get you a water? That means a bottle, or a glass. Then: fresh water. That's the liquid in general."},
     {emoji:"🍜 + one hair  ·  💇 hair",t:"a hair · hair",v:"There's a hair in my soup! That's one hair. She has long hair. That's all of it."},
     {board:"p6",t:"On the board",v:"Some words are both kinds. The stuff in general, or one item."}],
 p7:[{emoji:"🍾🍾🍾 → 🍾",t:"fewer bottles",v:"Yesterday we had three bottles. Today we have one. We have fewer bottles."},
     {emoji:"🫗 → 💧",t:"less water",v:"And we have less water. Fewer with plurals. Less with things we don't count."},
     {emoji:"👥 are · 📰 is",t:"people are · the news is",v:"Two more traps. People is already plural, so people are. News is singular, so the news is. Clothes, jeans and glasses take are."},
     {clip:["e5_107"],t:"Listen: 47 people",v:"Listen. Enough for forty-seven people. Never peoples."},
     {board:"p7",t:"On the board",v:"Fewer with plurals. Less with things we don't count."}]};

// ---------- Practice sets. Item types: sort, listen, choose, pic, odd, tiles, card, trap, unit ----------
// a = all valid answers. why = easy explanation (voiced, on demand).
const PRAC={
 p1:[
  {type:"sort",q:"Put each thing in the right box.",bins:["we count it","we don't count it"],items:[["🍾","bottle",0],["💧","water",1],["🧳","suitcase",0],["🍚","rice",1],["💊","pill",0],["🍞","bread",1],["🐟","fish",0],["💰","money",1]],why:"We can count bottles, suitcases, pills and fish. We can't count water, rice, bread and money."},
  {type:"listen",clip:"e5_283",q:"What did he give?",opts:["two bottles","two water","two waters"],a:["two bottles"],why:"Bottle: we can count it. So: two bottles, with s."},
  {type:"odd",q:"Which one is different?",cards:[["🧳","suitcase"],["💊","pill"],["💧","water"],["🍾","bottle"]],a:2,why:"We can count suitcases, pills and bottles. Water is different: we can't count it."},
  {type:"pic",pic:"🍎",q:"I'd like ___ apple.",opts:["an","a","some"],a:["an"],why:"We can count apples, so use a or an. Apple starts with a vowel sound, so: an apple."},
  {type:"pic",pic:"🍚",q:"We need ___ rice.",opts:["some","a","two"],a:["some"],why:"We can't count rice. No a, no two. Use some."},
  {type:"choose",q:"We found three ___ on the beach.",opts:["suitcases","luggages","luggage"],a:["suitcases"],why:"Three + a word we can count, with s: three suitcases."},
  {type:"listen",clip:"e4_177",q:"Ocean's full of ___.",opts:["fish","fishes","a fish"],a:["fish"],why:"Fish is special. One fish, two fish. No s."},
  {type:"tiles",q:"Build the sentence.",tiles:["There","is","no","water","left."],extra:["waters"],why:"Water: we can't count it. So no s: there is no water left."},
  {type:"odd",q:"Which one is different?",cards:[["🍞","bread"],["🧈","butter"],["🥚","egg"],["🥛","milk"]],a:2,why:"You can count eggs: one egg, two eggs. You can't count bread, butter or milk."},
  {type:"choose",q:"Can I have ___ egg, please?",opts:["an","a","some"],a:["an"],why:"Egg: we can count it. It starts with a vowel sound, so: an egg."}],
 p2:[
  {type:"pic",pic:"🍾🍾🍾🍾🍾🍾🍾🍾",q:"There are ___ bottles.",opts:["many","much","a little"],a:["many"],why:"Bottles: we can count them. Lots of them, so: many bottles."},
  {type:"pic",pic:"🫗",q:"There's only ___ water.",opts:["a little","a few","many"],a:["a little"],why:"Water: we can't count it. A small amount: a little water."},
  {type:"choose",q:"How ___ water is left?",opts:["much","many","a few"],a:["much"],why:"Water: we can't count it. So ask: how much water?"},
  {type:"choose",q:"How ___ bottles did Sawyer give away?",opts:["many","much","a little"],a:["many"],why:"Bottles: we can count them. So ask: how many bottles?"},
  {type:"listen",clip:"e2_341",q:"How ___ time do we have?",opts:["much","many","a few"],a:["much"],why:"Here, time is the amount of time. We can't count it. So: how much time?"},
  {type:"listen",clip:"e3_196",q:"How ___ of those pills…?",opts:["many","much","a little"],a:["many"],why:"Pills: we can count them. So: how many pills?"},
  {type:"tiles",q:"Build the question.",tiles:["How","many","suitcases","are","there?"],extra:["much"],why:"Suitcases: we can count them. So: how many suitcases?"},
  {type:"choose",q:"We don't have ___ food.",opts:["much","many","a few"],a:["much"],why:"Food: we can't count it. So: much food."},
  {type:"pic",pic:"🧳🧳🧳🧳🧳🧳🧳🧳🧳",q:"We've got ___ luggage.",opts:["a lot of","many","a few"],a:["a lot of"],why:"Luggage: we can't count it. Many and a few don't work. A lot of works with both kinds."},
  {type:"choose",q:"Just ___ minutes, please. I'm nearly ready.",opts:["a few","a little","much"],a:["a few"],why:"Minutes: we can count them. A small number: a few minutes."},
  {type:"listen",clip:"e1_55",q:"I could use ___ help here.",opts:["a little","a few","many"],a:["a little"],why:"Help: we can't count it. A small amount: a little help."},
  {type:"choose",q:"There aren't ___ people on this beach.",opts:["many","much","a little"],a:["many"],why:"People: we can count them. So: many people."},
  {type:"choose",q:"Add ___ salt to the fish. Not too much!",opts:["a little","a few","many"],a:["a little"],why:"Salt: we can't count it. So: a little salt."},
  {type:"tiles",q:"Build the question.",tiles:["How","much","money","do","you","need?"],extra:["many"],why:"Money: we can't count it. So: how much money?"}],
 p3:[
  {type:"card",s:"We have a little water. Let's share it.",opts:["🙂 good news","🙁 bad news"],a:["🙂 good news"],why:"A little water means some water. That's good news."},
  {type:"card",s:"We have little water. We're in trouble.",opts:["🙂 good news","🙁 bad news"],a:["🙁 bad news"],why:"Little water, without a, means not enough. Bad news."},
  {type:"card",s:"A few people helped me. Thanks, guys!",opts:["🙂 good news","🙁 bad news"],a:["🙂 good news"],why:"A few people means some people. Good news."},
  {type:"card",s:"Few people came to the meeting.",opts:["🙂 good news","🙁 bad news"],a:["🙁 bad news"],why:"Few people, without a, means not enough people. Bad news."},
  {type:"listen",clip:"e5_114",q:"Is this good news or bad news?",opts:["🙂 good news","🙁 bad news"],a:["🙁 bad news"],why:"How little is left: not enough water. That's bad news."},
  {type:"choose",q:"Don't worry, we still have ___ bottles.",opts:["a few","few"],a:["a few"],why:"Don't worry means good news. So: a few bottles, with a."},
  {type:"choose",q:"Sorry, I have ___ time today. I can't help you.",opts:["little","a little"],a:["little"],why:"I can't help means bad news. So: little time, without a."},
  {type:"choose",q:"I have ___ questions for you, if that's okay.",opts:["a few","few"],a:["a few"],why:"This means some questions. So: a few, with a."}],
 p4:[
  {type:"trap",s:"Can you give me some advices ?",w:5,fix:["advice","advise","an advice"],a:["advice"],why:"Advice is a trap word. Never advices. Say some advice."},
  {type:"listen",clip:"e2_137",q:"Help me go through the ___.",opts:["luggage","luggages","a luggage"],a:["luggage"],why:"Luggage is a trap word. No s, no a."},
  {type:"trap",s:"The news are bad .",w:2,fix:["is","be","were"],a:["is"],why:"News looks plural, but it is singular. The news is bad."},
  {type:"pic",img:"img/auth_baggage.jpg",q:"You're at the airport. What do you ask?",opts:["Where is my baggage?","Where are my baggages?","Where is my baggages?"],a:["Where is my baggage?"],why:"Baggage is like luggage. No s, and it takes is."},
  {type:"trap",s:"I need an information about the flight .",w:2,fix:["some","a","many"],a:["some"],why:"Information is a trap word. No an. Say some information."},
  {type:"trap",s:"We bought new furnitures for the flat .",w:3,fix:["furniture","furniture's","a furniture"],a:["furniture"],why:"Furniture is a trap word. Never furnitures."},
  {type:"trap",s:"How many equipment do we have ?",w:1,fix:["much","lot","few"],a:["much"],why:"Equipment: we can't count it. So: how much equipment?"},
  {type:"choose",q:"I have a lot of ___ tonight.",opts:["homework","homeworks","a homework"],a:["homework"],why:"Homework is a trap word. No s."},
  {type:"trap",s:"There was a heavy traffic this morning .",w:2,fix:["(no word)","one","an"],a:["(no word)"],why:"Traffic: we can't count it. No a. There was heavy traffic."},
  {type:"trap",s:"She gave me a good advice .",w:3,fix:["(no word)","a piece of","an"],a:["(no word)","a piece of"],why:"No a before advice. Say good advice, or a piece of good advice."},
  {type:"trap",s:"The police is coming .",w:2,fix:["are","be","was"],a:["are"],why:"Police is always plural. The police are coming."},
  {type:"trap",s:"We need more informations .",w:3,fix:["information","informing","an information"],a:["information"],why:"Information never takes s."}],
 p5:[
  {type:"unit",img:"img/u_bottle.jpg",q:"a ___ of water",opts:["bottle","slice","loaf","bar"],a:["bottle"],why:"Water comes in a bottle: a bottle of water."},
  {type:"unit",img:"img/u_loaf.jpg",q:"a ___ of bread",opts:["loaf","bar","cup","can"],a:["loaf"],why:"A whole bread is a loaf: a loaf of bread. Two loaves of bread."},
  {type:"unit",img:"img/u_slice.jpg",q:"a ___ of pizza",opts:["slice","bottle","bag","bar"],a:["slice","piece"],why:"One triangle of pizza is a slice: a slice of pizza."},
  {type:"listen",clip:"e5_286",q:"You gave him your last two ___?",opts:["bottles","waters","water"],a:["bottles"],why:"He gave bottles of water. The unit, bottle, takes the s."},
  {type:"unit",img:"img/u_bar_soap.jpg",q:"a ___ of soap",opts:["bar","slice","cup","loaf"],a:["bar"],why:"Soap comes in a bar: a bar of soap."},
  {type:"choose",q:"Fix it: “I bought two breads.”",opts:["two loaves of bread","two bread loafs","two breads of loaf"],a:["two loaves of bread"],why:"Bread: we can't count it. Count the loaves: two loaves of bread."},
  {type:"unit",img:"img/u_cup.jpg",q:"a ___ of coffee",opts:["cup","bag","can","bar"],a:["cup"],why:"Coffee comes in a cup: a cup of coffee."},
  {type:"listen",clip:"e3_194",q:"… had a ___ of metal the size of my head",opts:["piece","bar","slice"],a:["piece"],why:"Piece is the most useful unit: a piece of metal, a piece of advice."},
  {type:"unit",img:"img/u_bag.jpg",q:"a ___ of rice",opts:["bag","cup","slice","loaf"],a:["bag"],why:"Rice comes in a bag: a bag of rice."},
  {type:"choose",q:"Fix it: “She gave me two advices.”",opts:["two pieces of advice","two advices pieces","two advice"],a:["two pieces of advice"],why:"Advice: we can't count it. Count the pieces: two pieces of advice."},
  {type:"unit",img:"img/u_can.jpg",q:"a ___ of beans",opts:["can","loaf","slice","bar"],a:["can"],why:"Beans often come in a can: a can of beans."},
  {type:"choose",q:"Fix it: “I read an interesting news.”",opts:["an interesting piece of news","an interesting news piece of","interesting newses"],a:["an interesting piece of news"],why:"News: we can't count it. Say a piece of news."}],
 p6:[
  {type:"listen",clip:"e2_14",q:"Here, “a water” means …",opts:["a bottle or glass of water","all the water in the world","a mistake"],a:["a bottle or glass of water"],why:"A water means one bottle or one glass. People say this in cafés and on planes."},
  {type:"card",s:"Ocean [water] will make you thirsty.",opts:["the stuff","one item"],a:["the stuff"],why:"Here, water means the liquid in general. No a."},
  {type:"card",s:"There's [a hair] in my soup!",opts:["the stuff","one item"],a:["one item"],why:"A hair means one single hair."},
  {type:"card",s:"She has beautiful long [hair].",opts:["the stuff","one item"],a:["the stuff"],why:"Hair here means all the hair on her head. No a, no s."},
  {type:"card",s:"We had [a great time] in Sydney.",opts:["the stuff","one item"],a:["one item"],why:"A great time means one experience, one occasion."},
  {type:"card",s:"Hurry up! We don't have [time].",opts:["the stuff","one item"],a:["the stuff"],why:"Time here means minutes and hours in general. No a."},
  {type:"card",s:"Two [coffees], please.",opts:["the stuff","one item"],a:["one item"],why:"Two coffees means two cups of coffee."},
  {type:"card",s:"I don't drink [coffee] at night.",opts:["the stuff","one item"],a:["the stuff"],why:"Coffee here is the drink in general."},
  {type:"card",s:"Did you buy [a paper] this morning?",opts:["the stuff","one item"],a:["one item"],why:"A paper means a newspaper. One item."},
  {type:"card",s:"The window is made of [glass].",opts:["the stuff","one item"],a:["the stuff"],why:"Glass here is the material. No a."}],
 p7:[
  {type:"pic",pic:"🍾🍾🍾 → 🍾",q:"There are ___ bottles than yesterday.",opts:["fewer","less"],a:["fewer"],why:"Bottles: we can count them. So: fewer bottles."},
  {type:"pic",pic:"🫗 → 💧",q:"There's ___ water than yesterday.",opts:["less","fewer"],a:["less"],why:"Water: we can't count it. So: less water."},
  {type:"choose",q:"A large ___ of people came to the meeting.",opts:["number","amount"],a:["number"],why:"People: we can count them. So: a number of people."},
  {type:"choose",q:"A large ___ of luggage was lost.",opts:["amount","number"],a:["amount"],why:"Luggage: we can't count it. So: an amount of luggage."},
  {type:"choose",q:"Where ___ my glasses? I can't see a thing!",opts:["are","is"],a:["are"],why:"Glasses for your eyes is always plural. Where are my glasses?"},
  {type:"choose",q:"The news ___ good today.",opts:["is","are"],a:["is"],why:"News is singular. The news is good."},
  {type:"listen",clip:"e5_107",q:"It wouldn't be enough for 47 ___.",opts:["people","peoples","person"],a:["people"],why:"People is already plural. Never peoples."},
  {type:"choose",q:"Two ___ were playing on the beach.",opts:["children","childs","child"],a:["children"],why:"One child, two children. Never childs."},
  {type:"tiles",q:"Build the sentence.",tiles:["We","have","fewer","bottles","today."],extra:["less"],why:"Bottles: we can count them. So: fewer bottles."},
  {type:"choose",q:"My jeans ___ too tight.",opts:["are","is"],a:["are"],why:"Jeans is always plural. My jeans are tight."},
  {type:"choose",q:"There ___ a lot of luggage on the beach.",opts:["was","were"],a:["was"],why:"Luggage is singular. There was a lot of luggage."},
  {type:"choose",q:"I've caught three ___ today!",opts:["fish","fishs","fishes"],a:["fish"],why:"One fish, three fish. No s."}]};

// Units teaching game: memory match (before practice)
const MATCH=[["img/u_bottle.jpg","a bottle of water"],["img/u_loaf.jpg","a loaf of bread"],["img/u_slice.jpg","a slice of pizza"],["img/u_bar_soap.jpg","a bar of soap"],["img/u_cup.jpg","a cup of coffee"],["img/u_bag.jpg","a bag of rice"],["img/u_can.jpg","a can of beans"],["img/u_bar_choc.jpg","a bar of chocolate"]];

// FREER: camp inventory picture; several answers OK, but they must fit the picture and the pattern
const INVENTORY=[["🍾","bottles",2],["🫗","water","low"],["🍞","bread",0],["🧳","suitcases",20],["💊","pills",4],["🐟","fish",3]];
const FREER=[
 {frame:"There isn't much ___.",acc:["water"],why:"There isn't much goes with a no-count word. Water is low in the picture."},
 {frame:"There are only a few ___.",acc:["bottles","pills","fish"],why:"A few goes with a plural you can count, and a small number: bottles, pills or fish."},
 {frame:"We've got a lot of ___.",acc:["suitcases","luggage","bags"],why:"There are twenty suitcases. You can say suitcases or luggage."},
 {frame:"We don't have any ___.",acc:["bread"],why:"The bread box is empty: zero bread."},
 {frame:"How many ___ do we have?",acc:["bottles","pills","fish","suitcases"],why:"How many goes with a plural you can count."},
 {frame:"How much ___ is left?",acc:["water","bread","food"],why:"How much goes with a no-count word."}];

const JACK=[
 ["The water's gone. How much water do we have left?","We don't have much water. Only a little is left."],
 ["Sawyer gave some bottles away. How many bottles did he give to the Koreans?","He gave them two bottles."],
 ["Claire is sick. What can we look for in the luggage?","We can look for some pills and a little medicine in the luggage."],
 ["There are 47 of us. Is the food enough for everyone?","No, there isn't enough food for 47 people."],
 ["Any advice for the group before tonight?","My advice is: drink a little water at a time, and don't waste any."]];
const JACK_OK=["Okay. Thanks.","Right. Good to know.","Good idea.","I know. We have to be careful.","Thanks. I'll tell everyone."];

const QUIZ=[
 ["How ___ luggage did you bring?",["much","many"],0,"much / many"],
 ["We don't have ___ chairs for everyone.",["many","much"],0,"much / many"],
 ["There's ___ milk in the fridge, so we can make tea.",["a little","little"],0,"few / a few"],
 ["Can you give me some ___?",["advice","advices"],0,"trap words"],
 ["The news ___ terrible.",["is","are"],0,"trap words"],
 ["a ___ of soap",["bar","slice"],0,"units"],
 ["I read an interesting ___ in the paper.",["piece of news","news"],0,"units"],
 ["We had a wonderful ___ at the party.",["time","times"],0,"both kinds"],
 ["___ people came this year.",["Fewer","Less"],0,"fewer / less"],
 ["a huge ___ of money",["amount","number"],0,"fewer / less"],
 ["Three ___ were lost in the jungle.",["children","childs"],0,"fewer / less"],
 ["There ___ a lot of equipment on the plane.",["was","were"],0,"trap words"]];

const PODCAST_TOPICS=["Travel","Food","Sport","Movies","Tech","Family","Health","Work"];
