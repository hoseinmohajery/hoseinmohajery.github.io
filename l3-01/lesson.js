// Station L3-01 · Question tags (question_formation.4, B2) — lesson content (engine = Station v3.1)
// Voice: every text in v / help / why / character lines is spoken (Kokoro, file = voice/<hash>.mp3).
// "|" after a word = that word is mentioned as a word (spoken stressed + 250 ms pause); "?^" = falling tune (spoken with a full stop); "?~" = rising tune (pitch raised on the tag).
// Both marks are stripped from the screen and from the audio hash.
const CLIPS={
 e4_420:{ep:"Episode 4",t:"I told you I'd catch a fish, [didn't I]?"},
 e4_174:{ep:"Episode 4",t:"You just can't help yourself, [can you]?"},
 e5_75:{ep:"Episode 5",t:"You haven't found a hairbrush in there, [have you]?"},
 // character lines for the tune practice (Kokoro; ↘ = spoken with a full stop)
 t_i1:{ep:"🧢 Kate",t:"You locked the case, [didn't you]?"},
 t_i2:{ep:"🤠 Sawyer",t:"Nice weather, [isn't it]?"},
 t_i3:{ep:"🍔 Hurley",t:"You ate my last cookie, [didn't you]?"},
 t_i4:{ep:"🩺 Jack",t:"You're not allergic to anything, [are you]?"},
 t_i5:{ep:"🎸 Charlie",t:"We're on the same side, [aren't we]?"},
 t_i6:{ep:"🧢 Kate",t:"You've been to the caves before, [haven't you]?"}};
// tune of each character clip (for the generator): d = down (falling), u = up (rising)
const TUNE={t_i1:"u",t_i2:"d",t_i3:"d",t_i4:"u",t_i5:"d",t_i6:"u"};
// nouns list kept for engine helpers (unused in this lesson)
const NOUNS={c:[],u:[],b:[]};const TAG={};const ISLAND_WORDS=[];

// ---------- Board ----------
const BOARD=[
 {id:"p1",tbl:[["Statement","Tag"],["You're a doctor,","aren't you?"],["You aren't hurt,","are you?"],["It's hot,","isn't it?"],["It isn't far,","is it?"]],h:"Tag = opposite",
  rule:"Positive sentence → negative tag. Negative sentence → positive tag.",ex:"You're a doctor, aren't you?",
  help:"A question tag is a tiny question at the end of a sentence. We use it to check something we think is true. If the sentence is positive, the tag is negative. If the sentence is negative, the tag is positive."},
 {id:"p2",tbl:[["Helper","Statement","Tag"],["be","Kate is tired,","isn't she?"],["do","You like fish,","don't you?"],["does","Hurley snores,","doesn't he?"],["did","You saw it,","didn't you?"],["have","You've been here,","haven't you?"],["can","She can swim,","can't she?"],["will","He'll come back,","won't he?"]],h:"Copy the helper",
  rule:"Copy the helper verb. No helper? Use do / does / did. Then a pronoun.",ex:"You saw it, didn't you?",
  help:"Look for the helper verb in the sentence, like is,| can| or have,| and copy it into the tag. If there is no helper verb, use do,| does| or did.| After the helper, use a pronoun: Kate becomes she,| and Hurley becomes he.|"},
 {id:"p3",tbl:[["Voice","Meaning","Example"],["↘ down","I'm sure. Agree with me.","Lovely day, isn't it?"],["↗ up","I'm not sure. Tell me.","You locked it, didn't you?"]],h:"Voice up or down",
  rule:"↘ Voice down = I'm sure.   ↗ Voice up = a real question.",ex:"Lovely day, isn't it? ↘",
  help:"The same tag can mean two things. When your voice goes down, you are sure, and you just want the other person to agree. When your voice goes up, you are not sure, so it is a real question."},
 {id:"p4",tbl:[["Sentence","Tag"],["I'm late,","aren't I?  ✗ amn't I"],["Let's swim,","shall we?"],["Open the case,","will you?"],["There's a path,","isn't there?"],["That was loud,","wasn't it?"],["Everyone's here,","aren't they?"]],h:"Special tags",
  rule:"I'm → aren't I · Let's → shall we · a request → will you · there stays there · this / that → it · everyone / nobody → they",ex:"Let's swim, shall we?",
  help:"Some tags are special. After I'm,| the tag is aren't I.| After let's,| the tag is shall we.| After a request, use will you.| There| stays there| in the tag. This| and that| become it.| Everyone| and nobody| become they.|"},
 {id:"p5",tbl:[["Negative word","Sentence","Tag"],["never","You never lie,","do you?  ✗ don't you"],["nobody","Nobody saw him,","did they?"],["nothing","Nothing happened,","did it?"],["hardly","He hardly eats,","does he?"]],h:"Hidden negatives",
  rule:"never · nobody · nothing · hardly = negative → positive tag.",ex:"You never lie, do you?",
  help:"Some sentences have no not,| but they are still negative. Never,| nobody,| nothing| and hardly| make the sentence negative, so the tag is positive."},
 {id:"p6",tbl:[["Question","Answer","It means"],["You aren't hungry, are you?","No, I'm not.","I'm not hungry."],["You aren't hungry, are you?","Yes, I am.","I'm hungry."],["You saw Neil, didn't you?","Yes, I did.","I saw him."]],h:"Answering a tag",
  rule:"Answer the fact, not the tag. Add the helper: Yes, I am. / No, I'm not.",ex:"You aren't hungry, are you? — No, I'm not.",
  help:"When you answer a tag question, answer the fact, not the tag. If you are not hungry, say: no, I'm not. If you are hungry, say: yes, I am. A short answer with the helper verb sounds friendly and clear."}];
// the board tables show "✗ x" after two spaces as struck text (station.js btable)

// ---------- Presentations ----------
const PRES={
 p1:[{img:"img/p1_camp.jpg",t:"Day 12. A stranger walks into the camp.",v:"Day twelve on the island. A man walks out of the jungle and into the camp. Nobody knows him, but he says he was on the plane. His name is Neil."},
     {emoji:"🧔 → 🩺",t:"You're a doctor, aren't you?",v:"Neil looks at Jack and says: you're a doctor, aren't you? He thinks it's true. He just wants Jack to say yes."},
     {emoji:"🩺 → 🧔",t:"You aren't hurt, are you?",v:"Jack looks at Neil's clean shirt and says: you aren't hurt, are you? This time, the sentence is negative, so the little question at the end is positive."},
     {clip:["e4_420","e5_75"],t:"Listen: didn't I? · have you?",v:"Now listen to the island. In the first line, the sentence is positive, and the tag is negative. In the second line, the sentence is negative, and the tag is positive."},
     {board:"p1",t:"On the board",v:"Here is our first rule. The little question is called a question tag. A positive sentence takes a negative tag, and a negative sentence takes a positive tag."}],
 p2:[{emoji:"😴 🧢",t:"Kate is tired, isn't she?",v:"Look at Kate. She didn't sleep last night. Kate is tired, isn't she? The sentence has is,| so the tag has isn't.| And Kate becomes she.|"},
     {emoji:"🐟 🙂 · 😴 🍔",t:"You like fish, don't you? · Hurley snores, doesn't he?",v:"Sometimes there is no helper verb. You like fish, don't you? Here we use do.| For he, she or it, we use does.| Hurley snores, doesn't he?"},
     {clip:["e4_420"],t:"Listen: I told you … didn't I?",v:"Listen to this line from the island. The verb told| is in the past, and there is no helper verb, so the tag is didn't I.|"},
     {emoji:"🏊 · 🔙 · 🏝",t:"can't she? · won't he? · haven't you?",v:"With can,| will| and have,| just copy the helper. She can swim, can't she? He'll come back, won't he? You've been here before, haven't you?"},
     {clip:["e4_174"],t:"Listen: can't … can you?",v:"Here is one more line. The sentence has can't,| so the tag is can you.|"},
     {board:"p2",t:"On the board",v:"So, copy the helper verb from the sentence. If there is no helper verb, use do, does or did. Then add a pronoun."}],
 p3:[{emoji:"☀️ ↘",t:"↘ Voice down: I'm sure. Agree with me.",v:"Listen to my voice. It's a lovely day, isn't it?^ My voice goes down at the end. I'm sure, and I just want you to agree."},
     {emoji:"🔒 ↗",t:"↗ Voice up: I'm not sure. Tell me.",v:"Now listen again. You locked the case, didn't you?~ My voice goes up at the end. I'm not sure, so this is a real question."},
     {emoji:"🤠 ↘ · 🧢 ↗",t:"Same words, different tune",v:"Sawyer is sure that Neil took his book. You took my book, didn't you?^ Kate really doesn't know who took her map. You took my map, didn't you?~"},
     {board:"p3",t:"On the board",v:"So listen to the end of the tag. Voice down means I'm sure. Voice up means it's a real question."}],
 p4:[{emoji:"⏰ 🎸",t:"I'm late, aren't I?",v:"Charlie runs to the fire with his guitar. I'm late, aren't I? After I'm,| the tag is aren't I.|"},
     {emoji:"🌊 🧢",t:"Let's swim, shall we?",v:"Kate has an idea. Let's go for a swim, shall we? After let's,| the tag is always shall we.|"},
     {emoji:"🧳 🤠",t:"Open the case, will you?",v:"Sawyer wants help with a locked case. Open the case, will you? After a request, we often use will you,| or could you| to sound more polite."},
     {emoji:"🛤 · 🔊 · 👥",t:"isn't there? · wasn't it? · aren't they?",v:"Here are three more. There's a path to the caves, isn't there? There| stays in the tag. That was loud, wasn't it? That| becomes it.| Everyone's here, aren't they? Everyone| becomes they.|"},
     {board:"p4",t:"On the board",v:"These special tags are on your board now. Tap the question mark any time for help."}],
 p5:[{emoji:"🤠 🤥",t:"You never lie, do you?",v:"Kate smiles at Sawyer. You never lie, do you? There is no not| in the sentence. But never| is negative, so the tag is positive."},
     {emoji:"👀 🧔",t:"Nobody saw him, did they?",v:"Hurley asks about Neil. Nobody saw him on the plane, did they? Nobody| is negative, so the tag is positive. And nobody| becomes they.|"},
     {emoji:"💥 🌙",t:"Nothing happened, did it?",v:"There was a strange noise last night. Nothing happened, did it? Nothing| is negative too, and it becomes it.|"},
     {emoji:"🍌 🤏",t:"He hardly eats, does he?",v:"Neil eats one banana a day. He hardly eats, does he? Hardly| means almost not, so the sentence is negative, and the tag is positive."},
     {board:"p5",t:"On the board",v:"Remember: never, nobody, nothing and hardly are negative words. After them, the tag is positive."}],
 p6:[{emoji:"🍌 🍔",t:"You aren't hungry, are you?",v:"Hurley is holding the last banana. He asks you: you aren't hungry, are you? Be careful with your answer."},
     {pairs:[["🙅","No, I'm not. = I'm not hungry."],["🙋","Yes, I am. = I'm hungry."]],t:"Answer the fact, not the tag",v:"If you are not hungry, say: no, I'm not. If you are hungry, say: yes, I am. Answer the fact, not the tag."},
     {emoji:"📖 🤠 🧢",t:"Yes, I have. Twice.",v:"A short answer with a helper verb sounds friendly. Sawyer asks: you've read this book, haven't you? Kate says: yes, I have. Twice."},
     {board:"p6",t:"On the board",v:"Here is the last line for the board. Answer the fact, and add the helper verb: yes, I am, or no, I'm not."}]};

// ---------- Practice sets (Station shows the first 5; items 6+ = Practice unit) ----------
const OK2=["✓ correct","✗ wrong"];
const UD=["↘ sure: agree with me","↗ not sure: a real question"];
const PRAC={
 p1:[
  {type:"choose",q:"Neil: “You're a doctor, ___?”",opts:["aren't you","are you","don't you"],a:["aren't you"],why:"You are a doctor is positive, so the tag is negative: aren't you?"},
  {type:"choose",q:"Jack: “You aren't hurt, ___?”",opts:["are you","aren't you","do you"],a:["are you"],why:"You aren't hurt is negative, so the tag is positive: are you?"},
  {type:"listen",clip:"e4_420",q:"I told you I'd catch a fish, ___?",opts:["didn't I","did I","wasn't I"],a:["didn't I"],why:"I told you is positive, so the tag is negative: didn't I?"},
  {type:"card",s:"It isn't far, [is it]?",opts:OK2,a:["✓ correct"],why:"It isn't far is negative, and the tag is positive. That's correct."},
  {type:"tiles",q:"Build the question.",tiles:["It's","cold","tonight,","isn't","it?"],extra:["is"],why:"It's cold is positive, so the tag is negative: isn't it?"},
  {type:"listen",clip:"e5_75",q:"You haven't found a hairbrush in there, ___?",opts:["have you","haven't you","did you"],a:["have you"],why:"You haven't found is negative, so the tag is positive: have you?"},
  {type:"choose",q:"They're from Sydney, ___?",opts:["aren't they","are they","isn't it"],a:["aren't they"],why:"They are from Sydney is positive, so the tag is negative: aren't they?"},
  {type:"card",s:"We aren't lost, [aren't we]?",opts:OK2,a:["✗ wrong"],why:"We aren't lost is negative, so the tag must be positive: are we?"}],
 p2:[
  {type:"choose",q:"Kate is tired, ___?",opts:["isn't she","doesn't she","isn't it"],a:["isn't she"],why:"The helper is is, and Kate is a she. So the tag is isn't she?"},
  {type:"choose",q:"You like fish, ___?",opts:["don't you","aren't you","doesn't you"],a:["don't you"],why:"There's no helper verb, and the verb is like. With you, we use don't you?"},
  {type:"choose",q:"Hurley snores, ___?",opts:["doesn't he","don't he","isn't he"],a:["doesn't he"],why:"Snores is present, with he. There's no helper, so we use doesn't he?"},
  {type:"choose",q:"Kate found the case, ___?",opts:["didn't she","doesn't she","wasn't she"],a:["didn't she"],why:"Found is past, and there's no helper verb. So the tag is didn't she?"},
  {type:"choose",q:"She can swim, ___?",opts:["can't she","doesn't she","isn't she"],a:["can't she"],why:"Copy the helper can. The sentence is positive, so the tag is can't she?"},
  {type:"listen",clip:"e4_174",q:"You just can't help yourself, ___?",opts:["can you","can't you","do you"],a:["can you"],why:"The sentence has can't, so it's negative. The tag is positive: can you?"},
  {type:"choose",q:"You've been here before, ___?",opts:["haven't you","didn't you","weren't you"],a:["haven't you"],why:"You've means you have. Copy have: haven't you?"},
  {type:"choose",q:"Neil will help Jack, ___?",opts:["won't he","will he","doesn't he"],a:["won't he"],why:"Copy will. The negative of will is won't. So the tag is won't he?"},
  {type:"tiles",q:"Build the question.",tiles:["You","saw","the","smoke,","didn't","you?"],extra:["don't"],why:"Saw is past, and there's no helper. So the tag is didn't you?"}],
 p3:[
  {type:"listen",clip:"t_i1",q:"Is Kate sure?",opts:UD,a:[UD[1]],why:"Kate's voice goes up at the end. She isn't sure, so it's a real question."},
  {type:"listen",clip:"t_i2",q:"Is Sawyer sure?",opts:UD,a:[UD[0]],why:"Sawyer's voice goes down. He's sure it's nice weather. He just wants you to agree."},
  {type:"listen",clip:"t_i3",q:"Is Hurley sure?",opts:UD,a:[UD[0]],why:"Hurley's voice goes down. He's sure you ate his cookie."},
  {type:"listen",clip:"t_i4",q:"Is Jack sure?",opts:UD,a:[UD[1]],why:"Jack's voice goes up. He's a doctor, and he really needs to know the answer."},
  {type:"card",s:"You watch a beautiful sunset with a friend: [Amazing, isn't it?]",opts:["↘ down","↗ up"],a:["↘ down"],why:"You're sure it's amazing, and you want your friend to agree. So your voice goes down."},
  {type:"card",s:"A doctor meets a new patient: [You've had this pain before, haven't you?]",opts:["↘ down","↗ up"],a:["↗ up"],why:"The doctor doesn't know the answer. It's a real question, so the voice goes up."},
  {type:"listen",clip:"t_i5",q:"Is Charlie sure?",opts:UD,a:[UD[0]],why:"Charlie's voice goes down. He's sure, and he wants you to agree."},
  {type:"listen",clip:"t_i6",q:"Is Kate sure?",opts:UD,a:[UD[1]],why:"Kate's voice goes up. She doesn't know, so she's asking."}],
 p4:[
  {type:"choose",q:"Charlie: “I'm late, ___?”",opts:["aren't I","isn't I","don't I"],a:["aren't I"],why:"After I'm, the tag is aren't I."},
  {type:"choose",q:"Let's build a raft, ___?",opts:["shall we","don't we","do we"],a:["shall we"],why:"After let's, the tag is always shall we."},
  {type:"choose",q:"Pass me the water, ___?",opts:["will you","do you","are you"],a:["will you"],why:"This is a request. After a request, we use will you, or could you."},
  {type:"choose",q:"There's a path to the caves, ___?",opts:["isn't there","isn't it","doesn't it"],a:["isn't there"],why:"There stays there in the tag: isn't there?"},
  {type:"choose",q:"That was a strange noise, ___?",opts:["wasn't it","wasn't that","isn't it"],a:["wasn't it"],why:"That becomes it in the tag. The verb was is past: wasn't it?"},
  {type:"choose",q:"Everyone is here, ___?",opts:["aren't they","isn't he","isn't everyone"],a:["aren't they"],why:"Everyone becomes they in the tag. With they, we say aren't they?"},
  {type:"choose",q:"Don't tell Sawyer, ___?",opts:["will you","do you","don't you"],a:["will you"],why:"This is an order with don't. After it, the tag is will you?"},
  {type:"choose",q:"There were two people in the cave, ___?",opts:["weren't there","weren't they","wasn't it"],a:["weren't there"],why:"There stays there. The verb is were, so the tag is weren't there?"}],
 p5:[
  {type:"choose",q:"Kate: “You never lie, ___?”",opts:["do you","don't you","are you"],a:["do you"],why:"Never is negative, so the tag is positive: do you?"},
  {type:"choose",q:"Nobody saw Neil on the plane, ___?",opts:["did they","didn't they","did he"],a:["did they"],why:"Nobody is negative, so the tag is positive. Nobody becomes they: did they?"},
  {type:"trap",s:"Nothing happened last night , didn't it ?",w:5,fix:["did","does","was"],a:["did"],why:"Nothing is negative, so the tag is positive: did it?"},
  {type:"choose",q:"Neil hardly eats, ___?",opts:["does he","doesn't he","is he"],a:["does he"],why:"Hardly means almost not. The sentence is negative, so the tag is positive: does he?"},
  {type:"trap",s:"Sawyer never says thank you , doesn't he ?",w:6,fix:["does","do","is"],a:["does"],why:"Never is negative, so the tag is positive: does he?"},
  {type:"choose",q:"No one has water, ___?",opts:["have they","haven't they","has it"],a:["have they"],why:"No one is negative, and it becomes they: have they?"},
  {type:"choose",q:"We hardly know him, ___?",opts:["do we","don't we","are we"],a:["do we"],why:"Hardly is negative, so the tag is positive: do we?"},
  {type:"trap",s:"You've never been here , haven't you ?",w:5,fix:["have","did","are"],a:["have"],why:"Never is negative, so the tag is positive: have you?"}],
 p6:[
  {type:"choose",q:"Hurley: “You aren't hungry, are you?” You ARE hungry. You say:",opts:["Yes, I am.","No, I'm not.","Yes, I'm not."],a:["Yes, I am."],why:"Answer the fact. You are hungry, so you say: yes, I am."},
  {type:"choose",q:"Jack: “You didn't take the pills, did you?” You didn't take them. You say:",opts:["No, I didn't.","Yes, I didn't.","Yes, I did."],a:["No, I didn't."],why:"Answer the fact. You didn't take them, so you say: no, I didn't."},
  {type:"choose",q:"Kate: “You've seen my map, haven't you?” You saw it. You say:",opts:["Yes, I have.","No, I haven't.","Yes, I haven't."],a:["Yes, I have."],why:"You saw the map, so you say: yes, I have."},
  {type:"choose",q:"Sawyer: “You can't swim, can you?” You CAN swim. You say:",opts:["Yes, I can.","No, I can't.","No, I can."],a:["Yes, I can."],why:"You can swim, so answer the fact: yes, I can."},
  {type:"choose",q:"Neil: “You don't trust me, do you?” You don't trust him. You say:",opts:["No, I don't.","Yes, I do.","Yes, I don't."],a:["No, I don't."],why:"You don't trust him, so you say: no, I don't."},
  {type:"choose",q:"Charlie: “You liked my song, didn't you?” You didn't like it. You say:",opts:["Well, no, I didn't.","Yes, I didn't.","No, I did."],a:["Well, no, I didn't."],why:"You didn't like it, so the honest answer is: no, I didn't. Well makes it softer."},
  {type:"choose",q:"Jack: “It isn't broken, is it?” It IS broken. You say:",opts:["Yes, it is.","No, it isn't.","No, it is."],a:["Yes, it is."],why:"It is broken, so answer the fact: yes, it is."}]};

const QUIZ=[
 ["You're Neil, ___?",["aren't you","are you"],0,"opposite"],
 ["It isn't safe, ___?",["is it","isn't it"],0,"opposite"],
 ["Kate found the case, ___?",["didn't she","doesn't she"],0,"helper"],
 ["Hurley can cook, ___?",["can't he","doesn't he"],0,"helper"],
 ["You've met Neil, ___?",["haven't you","didn't you"],0,"helper"],
 ["I'm right, ___?",["aren't I","amn't I"],0,"special"],
 ["Let's go, ___?",["shall we","don't we"],0,"special"],
 ["There's no water, ___?",["is there","isn't it"],0,"special"],
 ["You never listen, ___?",["do you","don't you"],0,"hidden negatives"],
 ["Nobody called, ___?",["did they","didn't they"],0,"hidden negatives"],
 ["“You aren't tired, are you?” (You ARE tired.)",["Yes, I am.","No, I am."],0,"answering"],
 ["“You didn't eat it, did you?” (You didn't.)",["No, I didn't.","Yes, I didn't."],0,"answering"]];

const PODCAST_TOPICS=["My English journey","Travel","Food","Sport","Movies","Tech","Family","Health","Work"];
