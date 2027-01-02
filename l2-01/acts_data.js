// Station L2-01 · library activities woven into the present simple lesson. Content only.
// L(who,text): a voiced line. who: T teacher (af_heart), H Hurley, R Charlie, S Sawyer, K Kate, J Jack, G Island Gazette reporter.
// Every voiced line is a correct, full sentence (never model wrong English in audio). "|" marks a mentioned word (splice), see lesson.js.
const VLINES=[];function L(w,t){const c=t.replace(/\|/g,"");if(c!==t)SPLICE[c]=t;VLINES.push([w,c]);return {w,t:c}}
// Library cards used (id = engine/library/library.json id)
const ACT={
 "two-truths-and-a-lie":{name:"Two Truths and a Lie",engine:"quick_game"},
 "grammar-police":{name:"Grammar Police",engine:"quick_game"},
 "speed-dating":{name:"Speed Dating · tent neighbours",engine:"roleplay"},
 "my-secret-life":{name:"My Secret Life",engine:"roleplay"},
 "a-day-as-someone-else":{name:"A Day as Someone Else",engine:"roleplay"}};
const WHO={T:["Your teacher","🧑‍🏫"],H:["Hurley","🍔"],R:["Charlie","🎸"],S:["Sawyer","🤠"],K:["Kate","🏃‍♀️"],J:["Jack","🩺"],G:["Island Gazette reporter","📰"]};

// ---------- WARM-UP · Two Truths and a Lie (spontaneous) ----------
const TT_INTRO=L("T","Welcome back to the island. Today everyone is looking for a tent neighbour, and Hurley goes first. Listen to his three facts. Two are true, and one is a lie.");
const TT_H=[L("H","I eat a whole mango every morning before breakfast."),L("H","I know the names of all forty-seven survivors."),L("H","I talk to the crabs when I feel lonely.")];
const TT_LIE=1;
const TT_RIGHT=L("H","You got me! I don't know everyone's name. I call half the camp dude.");
const TT_WRONG=L("H","No, that one is true. The lie is the names. I don't know everyone's name. I call half the camp dude.");
const TT_YOU=L("T","Your turn. Write three quick facts about your life. Two are true, and one is a lie. Short sentences are fine.");
const TT_GUESS=[L("R","I think number one is the lie."),L("R","I think number two is the lie."),L("R","I think number three is the lie.")];
const TT_R_RIGHT=L("R","I knew it! I'm a very good detective.");
const TT_R_WRONG=L("R","Are you serious? I was sure. Okay, you're a great liar. That's a compliment.");

// ---------- CONTROLLED · Grammar Police (camp chat, written errors only) ----------
const POLICE=[
 {who:"H",note:"in the camp chat",s:"I am\u00a0knowing where the good mangoes are .",w:1,fix:["know","knows","am know"],a:["know"],protest:L("H","Dude, I know where the good mangoes are. I just don't tell everyone."),why:"Know is a state verb, so we use the simple form. I know where the good mangoes are."},
 {who:"S",note:"in the camp chat",s:"Kate don't like my nicknames .",w:1,fix:["doesn't","isn't","not"],a:["doesn't"],protest:L("S","Fine. Kate doesn't like my nicknames. Everybody else loves them."),why:"Kate is she, so the negative is doesn't.| Kate doesn't like my nicknames."},
 {who:"R",note:"in the camp chat",s:"Does Jack knows any songs ?",w:2,fix:["know","knowing","known"],a:["know"],protest:L("R","Okay, okay. Does Jack know any songs? I need a backing singer."),why:"After does,| the verb has no s. Does Jack know any songs?"},
 {who:"K",note:"in the camp chat",s:"Sawyer is\u00a0having a lot of books , but he never shares .",w:1,fix:["has","have","is have"],a:["has"],protest:L("K","Sawyer has a lot of books, and he never shares them. That's the real crime."),why:"Here, have means own, so it's a state. Sawyer has a lot of books."},
 {who:"J",note:"in the camp chat",s:"I am\u00a0wanting everyone at the fire at sunset .",w:1,fix:["want","wants","am want"],a:["want"],protest:L("J","I want everyone at the fire at sunset. Please don't be late."),why:"Want is a state verb, so we use the simple form. I want everyone at the fire."}];

// ---------- FREER · Speed Dating (speed friending: choose your tent neighbour) ----------
const SPEED_INTRO=L("H","Okay, dude. Three people want the tent next to yours. Ask each of them two questions. Then you choose.");
// topic regex -> voiced answer. Order matters: first match wins.
const SPEED=[
 {who:"R",name:"Charlie",quirk:"musician · sleeps late",hi:L("R","Hi! I'm Charlie. I'm in a band. Well, I was. Ask me anything."),
  ans:[[/snor|sleep|bed|night/i,L("R","I don't snore. I just sing in my sleep. Is that a problem?")],
   [/get up|wake|morning|early/i,L("R","I get up at noon. Mornings are for people with no band.")],
   [/music|guitar|play|sing|song|noise|loud|quiet/i,L("R","I play the guitar every night, usually until three in the morning.")],
   [/cook|food|eat|fish|hungry/i,L("R","I don't cook, but I eat everything, especially other people's fish.")],
   [/clean|tidy|wash/i,L("R","I clean my tent once a month, whether it needs it or not.")],
   [/read|book/i,L("R","I don't read much. I write songs.")],
   [/need|want/i,L("R","I need a quiet neighbour who likes loud music.")],
   [/like|love|hate|favourite|favorite|hobby|free time/i,L("R","I love rock music and I hate sand. Bad choice of island, really.")]],
  def:L("R","That's a good question. I don't really know. Ask me something else, mate."),back:L("R","My turn. Do you like music at night?")},
 {who:"S",name:"Sawyer",quirk:"reader · never shares",hi:L("S","My name's Sawyer. Make it quick. I'm in the middle of a good book."),
  ans:[[/snor/i,L("S","Do I snore? Nobody stays long enough to tell me.")],
   [/get up|wake|morning|early/i,L("S","I get up when the sun hits my face. Usually around ten.")],
   [/shar|lend|borrow|give/i,L("S","I don't share. I trade. There's a difference.")],
   [/read|book/i,L("S","I read every night, and I never lend my books.")],
   [/cook|food|eat|fish|hungry/i,L("S","I don't cook. I know people who cook, and I trade with them.")],
   [/clean|tidy|wash/i,L("S","My tent is very tidy. Nobody goes in, so nothing moves.")],
   [/music|guitar|play|sing|song|noise|loud|quiet/i,L("S","I hate guitars, especially at three in the morning.")],
   [/need|want/i,L("S","I need peace and quiet, and a neighbour who doesn't ask questions.")],
   [/like|love|hate|favourite|favorite|hobby|free time|sleep|night|bed/i,L("S","I like books, sunshine and silence, but mostly silence.")]],
  def:L("S","Ask me another question. I don't answer that one."),back:L("S","Now I ask. Do you talk a lot in the morning?")},
 {who:"K",name:"Kate",quirk:"runner · always ready to go",hi:L("K","Hi, I'm Kate. I don't have much time. I'm going for a run soon."),
  ans:[[/snor|sleep|bed|night/i,L("K","I don't snore, but I talk in my sleep sometimes. Don't listen.")],
   [/get up|wake|morning|early/i,L("K","I get up at five and go for a run every day.")],
   [/run|swim|sport|exercise|fit/i,L("K","I run every morning and I swim in the afternoon.")],
   [/cook|food|eat|fish|hungry/i,L("K","I don't cook much, but I know which fruit is safe.")],
   [/clean|tidy|wash|bag/i,L("K","I always keep my things in one bag. I like to be ready to go.")],
   [/music|guitar|play|sing|song|noise|loud|quiet/i,L("K","I like music, but not at three in the morning, Charlie.")],
   [/read|book/i,L("K","I sometimes read, when Sawyer lends me a book. That almost never happens.")],
   [/need|want/i,L("K","I need a neighbour who doesn't ask too many questions about my past.")],
   [/like|love|hate|favourite|favorite|hobby|free time/i,L("K","I love the jungle and I hate waiting.")]],
  def:L("K","I'd rather not answer that. Ask me something else."),back:L("K","Can I ask you something? Do you get up early?")}];
const SPEED_OK=[L("R","That's cool. Thanks, mate."),L("S","That's good to know."),L("K","Okay, that's good to know.")];
const SPEED_ASK=L("T","Please ask a question. Start with do, does, or a question word, like what time or how often.");
const SPEED_END=L("H","Great choice, dude. I'm writing it on the tent map right now.");

// ---------- FREER · My Secret Life (reporter interview) ----------
const SECRET_IDS=["🐗 night-time boar whisperer","🎙 secret jungle radio DJ","🧁 secret camp baker","🦀 crab-racing champion"];
const SECRET_Q=[
 {q:L("G","Thank you for meeting me. I know about your secret life. So, tell me. What do you do, exactly?"),target:"any",hint:"I'm a … . I … every night.",model:"I'm a secret camp baker. I make bread for the whole camp.",off:L("G","Interesting, but tell me what you do. Use a full sentence, please.")},
 {q:L("G","What does a normal night look like for you? Start with: every night, I…"),target:"routine",hint:"Every night, I … . Then I usually …",model:"Every night, I wait until everyone is asleep. Then I usually walk to the kitchen.",off:L("G","Nice, but tell me about your routine. Use every night, always, usually or never.")},
 {q:L("G","How often do you do it? And does anyone know about it?"),target:"freq",hint:"I do it … . Nobody knows. / Only Hurley knows.",model:"I do it almost every night. Nobody knows, except Hurley.",off:L("G","But how often do you do it? Use words like always, usually, sometimes or every day.")},
 {q:L("G","And right now, at this moment, what are you doing? Be honest."),target:"now",hint:"Right now, I'm … .",model:"Right now, I'm talking to a reporter, and I'm hiding some flour.",off:L("G","I mean right now, at this moment. Use I'm and a verb like hiding or waiting.")}];
const SECRET_EXTRA=[L("G","One more thing. What do you always do before you start?"),L("G","And what do you never do in your secret life?")];
const SECRET_ADV_OFF=L("G","Use always or never in your answer, please.");
const SECRET_ERR=[L("G","Sorry, I'm writing this down. Can you say that again, more carefully?")];
const SECRET_END=L("G","What a story. This goes on the front page tomorrow. Don't worry, I never use real names.");

// ---------- PRODUCTION · A Day as Someone Else (Charlie asks about the day) ----------
const DAYAS_WHO=[["🩺","Jack","the island doctor"],["🍔","Hurley","the camp's food boss"],["🐗","the island's boar","the jungle's most hated animal"]];
const DAYAS_PACK=["First, I …","Then I …","After that, I …","In the evening, I …","Finally, I …","If I were Jack, I would have slept more.","If I were Hurley, I would have eaten the last mango.","If I were the boar, I would have stayed in the jungle."];
const DAYAS_Q=[
 {q:L("R","Hey, so you're someone else today. What do you do first, every morning?"),target:"first",hint:"First, I … / At six, I …",model:"First, I get up at six and check the patients.",off:L("R","Sure, but what do you do first? Start with first, or with a time.")},
 {q:L("R","What do you usually do after that?"),target:"linker",hint:"Then I … / After that, I …",model:"After that, I usually look for water with Kate.",off:L("R","Okay, but what comes next? Use then or after that.")},
 {q:L("R","What do you do in the evening, when the sun goes down?"),target:"linker",hint:"In the evening, I … / Finally, I …",model:"In the evening, I sit by the fire. Finally, I sleep for four hours.",off:L("R","Tell me about the evening. Use in the evening, later, or finally.")},
 {q:L("R","Be honest. If you were this person, what would you have done differently today?"),target:"ifwere",hint:"If I were …, I would have … (slept / said / eaten / stayed)",model:"If I were Jack, I would have slept more today.",off:L("R","Try this pattern: if I were Jack, I would have slept more today.")}];
const DAYAS_MORE=L("R","Wait, tell me one more thing. What do you do later in the day? Use then, after that or finally.");
const DAYAS_ERR=[L("R","Sorry, mate, the waves are loud. Can you say that again?")];
const DAYAS_END=L("R","Wow, I'm glad I'm just me. You told that really well.");

// Grammar Police runs on the practice engine (trap items + who/protest)
POLICE.forEach(p=>{if(p.why.includes("|")){const c=p.why.replace(/\|/g,"");SPLICE[c]=p.why;p.why=c}});
PRAC.police=POLICE.map(p=>Object.assign({type:"trap"},p));
