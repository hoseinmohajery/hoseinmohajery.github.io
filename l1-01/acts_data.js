// Station L1-01 · library activities for the greetings lesson. Content only.
// L(who,text): a voiced line. who: T teacher (af_heart), J Jack, K Kate, R Charlie, H Hurley, S Sawyer, Q quizmaster.
// Every voiced line is a correct, full sentence (never model wrong English in audio).
const VLINES=[];function L(w,t){VLINES.push([w,t]);return {w,t}}
const ACT={
 "would-you-rather":{name:"Would You Rather",engine:"quick_game"},
 "odd-one-out":{name:"Odd One Out",engine:"quick_game"},
 "polite-vs-rude":{name:"Polite vs Rude",engine:"quick_game"},
 "forbidden-words":{name:"Forbidden Words",engine:"quick_game"},
 "random-situation":{name:"Random Situation",engine:"roleplay"}};
const WHO={T:["Your teacher","🧑‍🏫"],J:["Jack","🩺"],K:["Kate","🧢"],R:["Charlie","🎸"],Q:["Quizmaster","🎩"],H:["Hurley","🍔"],S:["Sawyer","🤠"]};

// ---------- WARM-UP · Would You Rather (spontaneous speaking) ----------
const WYR_INTRO=L("T","Let's start with two quick questions. There are no right answers, and short answers are fine.");
const WYR=[
 {q:L("T","You arrive at a new camp full of strangers. Would you rather say hello to everyone, one by one, or wait for people to say hello to you?"),
  opts:["👋 Say hello to everyone","🙈 Wait for them"],
  mates:[L("K","I'd say hello to everyone. Then I know who's dangerous."),L("R","I'd wait. Then I can pretend I'm busy with my guitar.")]},
 {q:L("T","Would you rather get a big hug from a stranger, or a very long handshake?"),
  opts:["🤗 A big hug","🤝 A very long handshake"],
  mates:[L("H","A hug, dude. Hugs are free."),L("S","Neither. A nod is enough for me.")]}];

// ---------- ELICIT ----------
const W2_CHARLIE=L("R","Good morning! How are you today?");
const W2_HURLEY=L("H","Morning, Charlie! I'm good, thanks. And you?");
const W3_Q="After “How are you?” or “You okay?”, what do people usually do?";
const W3_OPTS=[["They answer, and they often ask back.",1],["They say goodbye.",0],["They say nothing.",0]];
const W3_WHY=L("T","They answer, and they often ask back. Listen again: yeah, you?");

// ---------- CONTROLLED · Odd One Out ----------
const ODD=[
 {cards:[["☀️","Good morning"],["👋","Hi"],["🙂","Hello"],["😴","Good night"]],a:3,reasons:["It's a goodbye.","It's for the morning.","It's very formal."],ra:0,
  qm:L("Q","Correct. Good night is a goodbye. Although, with Charlie's guitar, nobody sleeps anyway."),why:"Good morning, hi and hello are greetings. Good night is a goodbye."},
 {cards:[["😀","I'm great."],["🙂","I'm good."],["😐","Not bad."],["❓","How are you?"]],a:3,reasons:["It's a question.","It's sad.","It's rude."],ra:0,
  qm:L("Q","Right. The other three are answers. This one starts the conversation."),why:"I'm great, I'm good and not bad are answers. How are you is the question."},
 {cards:[["🔁","And you?"],["🔁","How about you?"],["🔁","What about you?"],["🙏","Thanks."]],a:3,reasons:["It doesn't ask back.","It's a question.","It's only for friends."],ra:0,
  qm:L("Q","Exactly. Thanks is polite, but it doesn't send the ball back."),why:"And you, how about you and what about you all ask back. Thanks doesn't."},
 {cards:[["👍","Good to hear!"],["🎉","Great!"],["😊","Glad to hear it."],["🤝","I'm sorry to hear that."]],a:3,reasons:["It's for bad news.","It's for good news.","It's a hello."],ra:0,
  qm:L("Q","Yes. The other three are for good news. Nobody is sorry about good news. Except Sawyer."),why:"Good to hear, great and glad to hear it are for good news. I'm sorry to hear that is for bad news."},
 {cards:[["🤙","How's it going?"],["🙂","How are you?"],["💬","How are you doing?"],["🙋","What's your name?"]],a:3,reasons:["It doesn't ask how you feel.","It's very friendly.","It's for the morning."],ra:0,
  qm:L("Q","Very good. Now tell me out loud: why is it the odd one?"),why:"The other three ask how you are. What's your name asks for your name.",say:true}];
const ODD_MODEL="Because it doesn't ask how you feel.";

// ---------- CONTROLLED · Polite vs Rude (practice engine; the character reacts after the right answer) ----------
const POLITE=[
 {who:"K",note:"Kate, at the water",q:"Kate: “Good morning! How are you?” The friendly reply:",opts:["Morning, Kate! I'm good, thanks. And you?","What do you want?","Don't talk to me before coffee."],a:["Morning, Kate! I'm good, thanks. And you?"],
  protest:L("K","I'm good too, thanks. It's nice to see a friendly face."),why:"A friendly reply has a hello, an answer with thanks, and a question back."},
 {who:"S",note:"Sawyer, in a bad mood",q:"Sawyer: “Morning.” The friendly reply:",opts:["Morning, Sawyer! How's it going?","Whatever.","Go away."],a:["Morning, Sawyer! How's it going?"],
  protest:L("S","Not bad, thanks for asking. Don't tell anyone I was nice."),why:"Even when someone is grumpy, a friendly hello and a question work best."},
 {who:"H",note:"Hurley, near the food",q:"Hurley: “Hey, dude! How's it going?” The friendly reply:",opts:["Not bad, thanks. How about you?","Why?","I'm busy."],a:["Not bad, thanks. How about you?"],
  protest:L("H","Starving, as usual. But thanks, dude."),why:"Answer the question, say thanks, and ask back: how about you?"},
 {who:"J",note:"Jack, the doctor",q:"Jack: “You okay? You look tired.” The friendly reply:",opts:["Yeah, I'm okay, thanks. Just tired. And you?","Leave me alone.","Stop looking at me."],a:["Yeah, I'm okay, thanks. Just tired. And you?"],
  protest:L("J","I'm fine, thanks. Get some sleep tonight. Doctor's orders."),why:"Jack is kind, so answer honestly, say thanks, and ask back."},
 {who:"R",note:"Charlie, with his guitar",q:"Charlie: “Evening! How are you?” The friendly reply:",opts:["Good evening, Charlie! I'm great, thanks. You?","No.","Please stop singing."],a:["Good evening, Charlie! I'm great, thanks. You?"],
  protest:L("R","I'm great too! That calls for a song. Don't run away."),why:"It's the evening, so say good evening. Then answer, say thanks, and ask back."}];
PRAC.polite=POLITE.map(p=>Object.assign({type:"choose",tag:"friendly or rude?"},p));

// ---------- FREER · Forbidden Words (constraint-talking: banned word "fine") ----------
const FORBID_INTRO=L("T","New island rule: everybody here says fine, and it's boring. Answer each person and ask back, but you can't use the word fine. And don't give the same answer twice.");
const FORBID=[
 {who:"K",q:L("K","Hi! How are you today?"),back:L("K","I'm good, thanks. I found a shower in the jungle. Don't tell Sawyer.")},
 {who:"H",q:L("H","Hey, dude! How's it going?"),back:L("H","Not bad, dude. Well, I'm hungry. I'm always hungry.")},
 {who:"R",q:L("R","Good afternoon! How are you doing?"),back:L("R","I'm great, thanks! I wrote a new song. It's about sand.")},
 {who:"S",q:L("S","Evening. You okay?"),back:L("S","Me? I'm okay. Don't get used to me being friendly.")}];
const FORBID_BUZZ=L("T","Buzz! That word is banned on this island. Try another answer.");
const FORBID_SAME=L("T","You gave that answer already. Try a different one.");
const FORBID_NOBACK={K:L("K","Thanks! Aren't you going to ask about me?"),H:L("H","Cool. Hey, aren't you going to ask about me?"),R:L("R","Lovely. And what about me? Ask me!"),S:L("S","Okay. You're not going to ask about me? Fine by me.")};
const FORBID_NOANS={K:L("K","Sorry, but how are you? Tell me how you feel."),H:L("H","Dude, I asked how you are."),R:L("R","Sorry, I mean: how do you feel today?"),S:L("S","That's not an answer. How are you?")};
const FORBID_ERR=[L("T","Almost. Fix the red part and send it again.")];
const FORBID_END=L("T","Well done! Four answers, and nobody was bored.");

// ---------- FREER · Random Situation (slot machine: who · when · mood) ----------
const RSIT_INTRO=L("T","Spin the machine. You get a person, a time and a mood. Then talk: say hello, answer and ask back, and react to their news.");
const RSIT=[
 {who:"H",reels:["🍔 Hurley","🌅 7 am","😫 starving"],when:"morning",
  turns:[
   {ai:L("H","Good morning, dude!"),target:"greet",hint:"Say hello for the time of day.",model:"Good morning, Hurley!"},
   {ai:L("H","So, how are you?"),target:"answer",hint:"Answer and ask back.",model:"I'm good, thanks. And you?"},
   {ai:L("H","Honestly? Not great. I'm starving, and a boar ate my breakfast."),target:"react_bad",hint:"It's bad news. React.",model:"Oh no! I'm sorry to hear that."}],
  end:L("H","Thanks, dude. You're a good friend. Want half a mango?")},
 {who:"S",reels:["🤠 Sawyer","🌙 10 pm","😏 grumpy"],when:"evening",
  turns:[
   {ai:L("S","Evening."),target:"greet",hint:"Say hello for the time of day.",model:"Good evening, Sawyer."},
   {ai:L("S","So, how's it going?"),target:"answer",hint:"Answer and ask back.",model:"Not bad, thanks. How about you?"},
   {ai:L("S","Great, actually. I just won a card game against Hurley."),target:"react_good",hint:"It's good news. React.",model:"Good to hear!"}],
  end:L("S","Thanks. Now go to bed before I start liking you.")}];
const RSIT_NIGHT={H:L("H","Good night? Dude, the sun just came up."),S:L("S","Good night? You're leaving already? You just got here.")};
const RSIT_WRONGTIME={H:L("H","It's seven in the morning, dude. Try again."),S:L("S","It's ten at night, friend. Try again.")};
const RSIT_OFF={greet:{H:L("H","Aren't you going to say hello?"),S:L("S","Don't people say hello where you come from?")},
 answer:{H:L("H","Cool. But how are you? And ask about me too."),S:L("S","So how are you? And don't forget to ask about me.")},
 react_bad:{H:L("H","Dude, that's bad news. Can I get a little sympathy?")},
 react_good:{S:L("S","That's good news, friend. You could be happy for me.")}};
const RSIT_ERR=[L("T","Almost. Fix the red part and send it again.")];
const RSIT_DONE=L("T","Great talking! Two people, two times of day, two moods.");
