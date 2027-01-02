// Station · Level 1 · Lesson 1 · Greetings (greetings.1) — lesson content
// Voice: every text in v / why / help is spoken by the teacher (Kokoro af_heart 0.92, file = voice/<hash>.mp3).
// dlg slides: [who,text] lines, each voiced by that character.
const LESSON={id:"l1-01-greetings",title:"Greetings",level:"Level 1",key:"stL1G",done:"lessonDone:l1-01-greetings",unit:null};
// Film moments (Lost S1), all clear lines (checked for Lesson 1 v6). _a = first speaker only.
const CLIPS={
 e3_100:{ep:"Episode 3",t:"[Good morning.] — [Morning.]"},
 e4_188:{ep:"Episode 4",t:"[Hi.] — [Hi.]"},
 e3_223:{ep:"Episode 3",t:"[Hi, Kate.] — [Hi.]"},
 e2_013:{ep:"Episode 2",t:"[Are you all right], sir? — [I'm good, thanks.]"},
 e1_227:{ep:"Episode 1",t:"[You okay?] — Yeah, [you?]"},
 e1_227_a:{ep:"Episode 1",t:"Jack: [You okay?]"},
 e1_045:{ep:"Episode 1",t:"[You okay?] — Yeah. Yeah. [You?]"}
};
const TAG={};   // (countable-lesson helper kept empty so shared engine code runs)

// ---------- Board: tables, one rule, (?) explains ----------
const BOARD=[
 {id:"p1",tbl:[["","Say"],["any time","Hello. · Hi."],["friends","Hey!"],["before 12","Good morning."],["12 to 6 pm","Good afternoon."],["after 6 pm","Good evening."],["hello at night","✗ Good night"]],h:"Say hello",
  rule:"Hello / Hi: any time. Good morning / afternoon / evening: by the clock. Good night = goodbye.",ex:"Hi! · Good morning. · Good evening.",
  help:"Hello and hi work at any time, with anyone. Good morning is for the morning, good afternoon is for after twelve, and good evening is for after six. Good night is not a hello. We say it when we leave, or when we go to bed."},
 {id:"p2",tbl:[["","Ask"],["everyone","How are you?"],["friends","How are you doing? · How's it going?"],["after trouble","Are you okay? · You okay?"],["word order","✗ How you are?"]],h:"Ask: How are you?",
  rule:"How + are + you? Friends: How's it going? After trouble: Are you okay?",ex:"How are you? · How's it going?",
  help:"The easy question for everyone is: how are you? With friends, you can say: how are you doing, or how's it going? When something bad happens, ask: are you okay? In the question, the word are comes before you."},
 {id:"p3",tbl:[["","Answer"],["😀","I'm great! · I'm very well."],["🙂","I'm good, thanks. · I'm fine, thanks."],["😐","I'm okay. · Not bad."],["🙁","Not great. · I'm tired."],["✗","✗ I fine · I'm very fine"]],h:"Answer",
  rule:"I'm + how you feel (+ thanks).",ex:"I'm good, thanks. · Not bad.",
  help:"Say I'm, then how you feel: I'm good, I'm okay, I'm tired. Add thanks to be friendly. For a really good day, say I'm great, or I'm very well."},
 {id:"p4",tbl:[["They ask","You answer","You ask back"],["How are you?","I'm good, thanks.","And you?"],["How's it going?","Not bad.","How about you?"],["You okay?","Yeah.","You?"]],h:"Ask back",
  rule:"Answer, then ask back: And you? · How about you? · What about you?",ex:"I'm good, thanks. And you?",
  help:"A good answer has two parts. First, say how you are. Then ask the other person: and you? how about you? or what about you?"},
 {id:"p5",tbl:[["They say","You say"],["🙂 I'm great.","Good to hear! · Great!"],["🙁 Not great.","Oh no. I'm sorry to hear that."],["😴 I'm tired.","Me too."]],h:"React",
  rule:"Good news: Good to hear! · Bad news: I'm sorry to hear that. · Same: Me too.",ex:"Oh no. I'm sorry to hear that.",
  help:"Listen to the answer, and show you care. Good news? Say good to hear. Bad news? Say oh no, I'm sorry to hear that. The same feeling? Say me too."}];

// ---------- Presentations (slides). vis: img | emoji | clip | dlg | board ----------
const PRES={
 p1:[{img:"img/morning-hello.jpg",t:"Good morning. · Morning.",v:"It's eight o'clock in the morning at the camp. Someone waves at you. What do you say? Good morning. Or, if you're lazy, just morning."},
     {clip:["e3_100"],t:"Listen: Good morning. — Morning.",v:"Listen to the film. A man says good morning. Kate answers with one short word: morning. Both are friendly."},
     {emoji:"☀️  🌤  🌙",t:"morning · afternoon · evening",v:"Before twelve o'clock, say good morning. From twelve to about six, say good afternoon. After six, say good evening."},
     {clip:["e4_188","e3_223"],t:"Listen: Hi. — Hi. · Hi, Kate. — Hi.",v:"Hello and hi work at any time of day. Listen. Charlie says hi, and Shannon says hi back. Then Hurley says hi, Kate, and Kate says hi."},
     {emoji:"🌙 😴 👋",t:"Good night = goodbye",v:"Be careful with good night. It is not a hello. We say good night when we leave, or when we go to bed. If Hurley walks into the camp at nine p.m. and says good night, everybody thinks he's going to sleep."},
     {board:"p1",t:"On the board",v:"Here is the first line on your board. Hello and hi, at any time. Good morning, good afternoon and good evening, by the clock. And good night is only for goodbye."}],
 p2:[{emoji:"👋 🙂 ❓",t:"How are you?",v:"After hello, we often ask: how are you? It's friendly, and it works with everyone: your boss, your doctor, or a stranger on the beach."},
     {emoji:"🤙 😎",t:"How are you doing? · How's it going?",v:"With friends, you can also say: how are you doing? Or: how's it going?"},
     {clip:["e2_013"],t:"Listen: Are you all right, sir?",v:"When something bad happens, we ask: are you okay? Or: are you all right? Listen. On the plane, a flight attendant asks Jack: are you all right, sir?"},
     {clip:["e1_227"],t:"Listen: You okay?",v:"In real life, people often make it very short: you okay? Listen to Jack and Kate after the crash."},
     {board:"p2",t:"On the board",v:"Here is line two. For everyone: how are you? For friends: how's it going? And after trouble: are you okay? In the question, the word are comes before you."}],
 p3:[{emoji:"😀  🙂  😐  🙁",t:"great · good · okay · not great",v:"How do you answer? Choose your real feeling. I'm great. I'm good. I'm okay. Or: not great."},
     {clip:["e2_013"],t:"Listen: I'm good, thanks.",v:"Listen again. Jack answers: I'm good, thanks. Notice the word thanks. It makes the answer friendly."},
     {emoji:"🙂 → 😀",t:"I'm fine. · I'm very well.",v:"I'm fine is correct, but people say it all the time, even on a terrible day. On a really good day, say I'm great, or I'm very well. Don't put the word very in front of fine."},
     {emoji:"😴  🍔",t:"I'm tired. · I'm hungry.",v:"You can also say how you really are. I'm tired. I'm hungry. Hurley always says he's hungry. On this island, it's always true."},
     {board:"p3",t:"On the board",v:"Here is line three. Say I'm, and then how you feel. Add thanks to be friendly."}],
 p4:[{emoji:"🎾 ↔️",t:"Answer, then ask back.",v:"A conversation is like tennis. Someone asks how you are. You answer, and then you send the ball back: and you?"},
     {clip:["e1_227"],t:"Listen: Yeah, you?",v:"Listen to Kate. Jack asks: you okay? Kate says: yeah, you? It's short, but she asks back."},
     {clip:["e1_045"],t:"Listen: Yeah. Yeah. You?",v:"Here's another moment from the first episode. You okay? Yeah, yeah. You?"},
     {emoji:"🔁 💬",t:"And you? · How about you? · What about you?",v:"Here are three easy ways to ask back. And you? How about you? What about you?"},
     {board:"p4",t:"On the board",v:"Here is line four. First answer, then ask back."}],
 p5:[{emoji:"😀 → 👍",t:"Good to hear!",v:"When someone says they're great, show you're happy for them. Good to hear! Or simply: great!"},
     {emoji:"🙁 → 🤝",t:"I'm sorry to hear that.",v:"When someone says they're not great, say: oh no, I'm sorry to hear that."},
     {emoji:"😴 = 😴",t:"Me too.",v:"When you feel the same, say: me too. I'm tired. Me too."},
     {dlg:[["R","Hi, Hurley! How's it going?"],["H","Not great, dude. A boar ate my sandwich."],["R","Oh no! I'm sorry to hear that."],["H","Thanks, man. How about you?"],["R","I'm great, thanks. I wasn't hungry anyway."]],t:"A full little talk",v:"Listen to a full little talk between Charlie and Hurley."},
     {board:"p5",t:"On the board",v:"Here is line five. Listen to the answer, and react: good to hear, I'm sorry to hear that, or me too."}]};

// ---------- Practice sets. Station shows the first 5 items; 6+ go to the Practice unit ----------
const PRAC={
 p1:[
  {type:"pic",pic:"☀️ 8:00 am",q:"It's 8 am. You meet Jack. “___, Jack.”",opts:["Good morning","Good evening","Good night"],a:["Good morning"],why:"It's before twelve, so we say good morning."},
  {type:"listen",clip:"e3_100",q:"The man says “Good morning.” Kate answers: “___”",opts:["Morning.","Evening.","Good night."],a:["Morning."],why:"Kate answers with a short good morning. She just says: morning."},
  {type:"pic",pic:"🔥 9:00 pm",q:"It's 9 pm. You arrive at the fire. “___, everyone!”",opts:["Good evening","Good night","Good afternoon"],a:["Good evening"],why:"It's after six, and you are arriving, so we say good evening. Good night is for goodbye."},
  {type:"card",s:"Good night, Kate. See you tomorrow.",opts:["👋 hello","😴 goodbye"],a:["😴 goodbye"],why:"Good night is a goodbye. We say it when we leave, or when we go to bed."},
  {type:"pic",pic:"🕑 2:00 pm",q:"It's 2 pm. “___, Doctor Shephard.”",opts:["Good afternoon","Good morning","Good night"],a:["Good afternoon"],why:"It's after twelve and before six, so we say good afternoon."},
  {type:"listen",clip:"e4_188",q:"Charlie says “Hi.” Shannon answers: “___”",opts:["Hi.","Bye.","Good night."],a:["Hi."],why:"When someone says hi, we say hi back."},
  {type:"tiles",q:"Build the greeting.",tiles:["Good","evening,","everyone."],extra:["night,"],why:"You are arriving in the evening, so we say good evening."}],
 p2:[
  {type:"tiles",q:"Build the question.",tiles:["How","are","you?"],extra:["is"],why:"The question is: how are you? With you, we always use are."},
  {type:"listen",clip:"e2_013",q:"The flight attendant asks: “Are you ___, sir?”",opts:["all right","all left","a right"],a:["all right"],why:"Are you all right means are you okay? People ask it when something bad may have happened."},
  {type:"choose",q:"Hurley is your friend. “Hey, Hurley! How's it ___?”",opts:["going","doing","go"],a:["going"],why:"The friendly question is: how's it going?"},
  {type:"pic",pic:"🧗 💥",q:"Charlie falls off a rock. You ask: “___”",opts:["Are you okay?","How's it going?","Good afternoon!"],a:["Are you okay?"],why:"Something bad just happened, so we ask: are you okay?"},
  {type:"choose",q:"A friendly question: “How are you ___?”",opts:["doing","going","do"],a:["doing"],why:"With friends, we can ask: how are you doing?"},
  {type:"choose",q:"Which question is correct?",opts:["How are you today?","How you are today?","How you today?"],a:["How are you today?"],why:"In the question, are comes before you: how are you today?"},
  {type:"listen",clip:"e1_227",q:"Jack asks Kate: “___”",opts:["You okay?","You hungry?","You lost?"],a:["You okay?"],why:"You okay is a short way to say: are you okay?"}],
 p3:[
  {type:"pic",pic:"😀",q:"How are you? — “I'm ___!”",opts:["great","not great","tired"],a:["great"],why:"The face is very happy, so we say: I'm great!"},
  {type:"listen",clip:"e2_013",q:"Jack answers: “I'm good, ___.”",opts:["thanks","thank","thanks you"],a:["thanks"],why:"Jack says: I'm good, thanks. We say thanks, or thank you."},
  {type:"choose",q:"You feel really good today. “I'm ___, thanks.”",opts:["very well","very fine","very good fine"],a:["very well"],why:"For a really good day, we say I'm very well, or I'm great."},
  {type:"pic",pic:"😐",q:"How's it going? — “Not ___.”",opts:["bad","good","fine"],a:["bad"],why:"Not bad means okay. It's a very common answer."},
  {type:"trap",s:"I'm fine , thanks you .",w:4,fix:["(no word)","much","very"],a:["(no word)"],why:"We say thanks, or thank you. So the answer is: I'm fine, thanks."},
  {type:"card",s:"Not great. I lost my shoes in the jungle.",opts:["🙂 a good day","🙁 a bad day"],a:["🙁 a bad day"],why:"Not great tells us it's a bad day."},
  {type:"choose",q:"How are you? — “___ tired.”",opts:["I'm","I","Me"],a:["I'm"],why:"We say I'm, then how we feel: I'm tired."}],
 p4:[
  {type:"choose",q:"— How are you?  — I'm good, thanks. ___",opts:["And you?","And me?","Goodbye."],a:["And you?"],why:"After your answer, ask back: and you?"},
  {type:"listen",clip:"e1_227",q:"Jack asks “You okay?” Kate answers: “Yeah, ___?”",opts:["you","me","okay"],a:["you"],why:"Kate answers, and then she asks back: yeah, you?"},
  {type:"tiles",q:"Build the answer.",tiles:["Not","bad.","How","about","you?"],extra:["are"],why:"First the answer, not bad. Then ask back: how about you?"},
  {type:"odd",q:"Which one does NOT ask back?",cards:[["🔁","And you?"],["🔁","How about you?"],["🔁","What about you?"],["🚪","See you!"]],a:3,why:"See you is a goodbye. The other three ask back."},
  {type:"choose",q:"Answer AND ask back. — How's it going?",opts:["Not bad, thanks. You?","Not bad.","How's it going?"],a:["Not bad, thanks. You?"],why:"This answer has two parts: not bad, thanks, and then a question back: you?"},
  {type:"listen",clip:"e1_045",q:"“You okay?” — “Yeah. Yeah. ___?”",opts:["You","Me","Okay"],a:["You"],why:"He answers yeah, and then he asks back: you?"},
  {type:"choose",q:"— I'm okay. ___ about you?",opts:["What","Who","Where"],a:["What"],why:"What about you and how about you mean the same thing."}],
 p5:[
  {type:"choose",q:"— I'm great today!  — “___”",opts:["Good to hear!","I'm sorry to hear that.","Oh no!"],a:["Good to hear!"],why:"It's good news, so we say: good to hear!"},
  {type:"choose",q:"— Not great. I'm sick.  — “___”",opts:["Oh no. I'm sorry to hear that.","Good to hear!","Great!"],a:["Oh no. I'm sorry to hear that."],why:"It's bad news, so we say: oh no, I'm sorry to hear that."},
  {type:"choose",q:"— I'm so tired.  — “___ I didn't sleep.”",opts:["Me too.","Good to hear!","Great!"],a:["Me too."],why:"You feel the same, so you say: me too."},
  {type:"pic",pic:"🐗 🥪",q:"Hurley: “Not great, dude. A boar ate my sandwich.” You: “___”",opts:["Oh no!","Good to hear!","Great!"],a:["Oh no!"],why:"Losing your sandwich is bad news. So we say: oh no!"},
  {type:"tiles",q:"Build the reply.",tiles:["I'm","sorry","to","hear","that."],extra:["listen"],why:"We say: I'm sorry to hear that. We use hear, not listen."},
  {type:"choose",q:"— I'm good, thanks.  — “___”",opts:["Good.","Oh no!","I'm sorry to hear that."],a:["Good."],why:"Good news gets a happy reply: good, or good to hear."},
  {type:"card",s:"I found fresh water today!",opts:["👍 Good to hear!","🤝 I'm sorry to hear that."],a:["👍 Good to hear!"],why:"Fresh water on the island is great news. Good to hear!"}]};

const QUIZ=[
 ["It's 8 pm. You arrive at a party: “___!”",["Good evening","Good night"],0,"say hello"],
 ["It's 9 am: “___, Jack!”",["Good morning","Good afternoon"],0,"say hello"],
 ["“Good night!” means …",["goodbye","hello"],0,"say hello"],
 ["___ are you?",["How","What"],0,"how are you"],
 ["How's it ___?",["going","doing"],0,"how are you"],
 ["I'm good, ___.",["thanks","thank"],0,"answer"],
 ["I'm very ___, thanks.",["well","fine"],0,"answer"],
 ["“You okay?” — “Yeah, ___?”",["you","me"],0,"ask back"],
 ["— Not bad. How ___ you?",["about","for"],0,"ask back"],
 ["— I'm sick. — “Oh no. I'm ___ to hear that.”",["sorry","glad"],0,"react"],
 ["— I'm great! — “Good to ___!”",["hear","listen"],0,"react"]];

const PODCAST_TOPICS=["My English journey","Travel","Food","Sport","Movies","Tech","Family","Health","Work"];
