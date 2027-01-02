// Station L3-01 · library activities for the question-tag lesson. Content only.
// L(who,text): a voiced line. Every voiced line is a correct, full sentence (never wrong English in audio).
// "?^" at the end of a tag = falling tune (spoken with a full stop); "|" = mentioned word.
const VLINES=[];function L(w,t){VLINES.push([w,t]);return {w,t}}
const ACT={
 "would-you-rather":{name:"Would You Rather",engine:"quick_game"},
 "odd-one-out":{name:"Odd One Out",engine:"quick_game"},
 "emotional-acting":{name:"Emotional Acting",engine:"voice_stage"},
 "grammar-police":{name:"Grammar Police",engine:"quick_game"},
 "detective-interview":{name:"Detective Interview",engine:"mystery_board"}};
const WHO={T:["Your teacher","🧑‍🏫"],J:["Jack","🩺"],K:["Kate","🧢"],R:["Charlie","🎸"],Q:["Quizmaster","🎩"],H:["Hurley","🍔"],S:["Sawyer","🤠"],N:["Neil","🧔"]};

// ---------- WARM-UP · Would You Rather (spontaneous) ----------
const WYR=[
 {q:L("T","A stranger arrives at your camp. Would you rather he asks you a hundred questions a day, or never says a single word?"),
  opts:["❓ A hundred questions a day","🤐 Never says a word"],
  mates:[L("K","The quiet one. Quiet people are hard to read, but at least they let me sleep."),L("H","Questions, dude. Silent guys are creepy, aren't they?")]},
 {q:L("T","Would you rather everyone on the island knows all your secrets, or you know everyone else's secrets?"),
  opts:["🙈 Everyone knows mine","🕵️ I know everyone's"],
  mates:[L("S","I'd know everyone's. Information is the best thing to trade on a desert island."),L("K","Sawyer would say that, wouldn't he? I'll keep my secrets, thanks.")]}];
const WYR_INTRO=L("T","In this lesson, short answers are fine. When a task needs a full sentence, it will say so.");

// ---------- ELICIT · the island guesses you ----------
const GUESS=[L("T","Let me guess a few things about you. You drink coffee in the morning, don't you?"),
 L("T","You've watched something in English this month, haven't you?"),
 L("T","And you can't sleep on planes, can you?")];
const GUESS_END=L("T","Thanks! I guessed, and you told me the facts. Now it's your turn to guess.");
const SAWYER_CARD=["📚 He reads a lot, with glasses.","🏷 He gives everyone nicknames.","💰 He trades everything, even water.","🙅 He says he doesn't care about anyone."];
const SAWYER_IN=L("S","So you think you know me, freckles? Go on, then. Check your guesses.");
const SAWYER_OUT=L("S","Not bad. Half right, maybe. I'm not telling you which half.");

// ---------- CONTROLLED · Odd One Out ----------
const ODD=[
 {cards:[["🩺","You're a doctor, aren't you?"],["🐟","You like fish, don't you?"],["🏊","She can swim, can't she?"],["🍗","He's hungry, doesn't he?"]],a:3,reasons:["The tag doesn't copy the helper.","The tag is positive.","It's about sleep."],ra:0,
  qm:L("Q","Correct. He's means he is, so the tag is isn't he? Nobody on this island is too hungry for grammar."),why:"He's hungry means he is hungry. The helper is is, so the tag is isn't he?"},
 {cards:[["🔙","You came back, didn't you?"],["🧳","You opened it, didn't you?"],["🌙","You slept well, did you?"],["🔥","You made a fire, didn't you?"]],a:2,reasons:["Its tag is positive, but the sentence is positive too.","It has no helper verb.","It's about the night."],ra:0,
  qm:L("Q","Right. A positive sentence needs a negative tag: you slept well, didn't you?"),why:"You slept well is positive, so the tag should be negative: didn't you?"},
 {cards:[["🏝","You've been here, haven't you?"],["🎸","He'll play tonight, won't he?"],["🍫","They've got chocolate, haven't they?"],["😴","She's tired, hasn't she?"]],a:3,reasons:["Here 's means is, not has.","The tag is positive.","It's a medical question."],ra:0,
  qm:L("Q","Exactly. She's tired means she is tired, so we say isn't she? Well spotted, detective."),why:"She's tired means she is tired. So the tag copies is: isn't she?"},
 {cards:[["🤥","You never lie, do you?"],["👀","Nobody saw it, did they?"],["💥","Nothing broke, did it?"],["🍌","He hardly eats, doesn't he?"]],a:3,reasons:["Hardly is negative, so the tag should be positive.","It's about food.","It has no helper verb."],ra:0,
  qm:L("Q","Very good. Now tell me out loud: what's wrong with the banana man?"),why:"Hardly is a negative word. So the tag must be positive: does he?",say:true}];
const ODD_MODEL="Hardly is negative, so the tag should be does he.";
const ODD_FB="Not that one. Check the helper verb and the tag.";

// ---------- CONTROLLED · Emotional Acting (tune) ----------
const TUNE_ACT=[
 {sit:"You saw Sawyer take Kate's map. You're sure.",line:"You took Kate's map, didn't you?^",tune:"d"},
 {sit:"You think Neil is from Sydney, but you don't know.",line:"You're from Sydney, aren't you?~",tune:"u"},
 {sit:"The sunset is beautiful. You want Hurley to agree.",line:"It's beautiful, isn't it?^",tune:"d"},
 {sit:"You think the plane had forty-eight people. You're not sure.",line:"There were forty-eight of us, weren't there?~",tune:"u"}];

// ---------- CONTROLLED · Grammar Police (written errors only; characters protest in correct English) ----------
const POLICE=[
 {who:"H",note:"Hurley's note to Neil",s:"You're a dentist , isn't you ?",w:4,fix:["aren't","are","don't"],a:["aren't"],
  protest:L("H","Okay, okay. You're a dentist, aren't you? Happy now, officer?"),why:"You're means you are. So the tag is aren't you?"},
 {who:"S",note:"Sawyer's sign",s:"Nobody touches my stuff , don't they ?",w:5,fix:["do","does","are"],a:["do"],
  protest:L("S","Fine. Nobody touches my stuff, do they? Don't write me a ticket."),why:"Nobody is negative, so the tag is positive: do they?"},
 {who:"R",note:"Charlie's message",s:"Let's play a song tonight , don't we ?",w:6,fix:["shall","will","do"],a:["shall"],
  protest:L("R","Right. Let's play a song tonight, shall we? Cheers, officer."),why:"After let's, the tag is shall we?"},
 {who:"K",note:"Kate's note",s:"Neil didn't sleep last night , didn't he ?",w:6,fix:["did","does","was"],a:["did"],
  protest:L("K","Neil didn't sleep last night, did he? Now can we talk about Neil, please?"),why:"Neil didn't sleep is negative, so the tag is positive: did he?"},
 {who:"J",note:"Jack's notebook",s:"Neil has been here before , hasn't Neil ?",w:7,fix:["he","it","they"],a:["he"],
  protest:L("J","Neil has been here before, hasn't he? Noted, officer."),why:"In the tag, use a pronoun, not the name. Neil becomes he: hasn't he?"},
 {who:"H",note:"Hurley's question",s:"I'm next in line , amn't I ?",w:5,fix:["aren't","isn't","don't"],a:["aren't"],
  protest:L("H","I'm next in line, aren't I? Better, right?"),why:"After I'm, the tag is aren't I."},
 {who:"S",note:"Sawyer's note",s:"There's no more rum , is it ?",w:6,fix:["there","it","rum"],a:["there"],
  protest:L("S","There's no more rum, is there? Still a tragedy."),why:"There stays there in the tag: is there?"}];
PRAC.police=POLICE.map(p=>Object.assign({type:"trap"},p));

// ---------- FREER · Detective Interview: the man from row 23 ----------
const NEIL_INTRO=L("K","This is Neil. He says he was on the plane. Here are my notes from yesterday. Check each thing he said with a question tag. Don't ask an open question. Just check.");
const NEIL=[
 {note:"“I'm a dentist.”",key:/dentist/i,model:"You're a dentist, aren't you?",
  ans:L("N","Yes, I am. Twenty years of teeth. Open wide, please.")},
 {note:"“I sat in row 23.”",key:/\b(23|twenty-three|row)\b/i,model:"You sat in row 23, didn't you?",
  ans:L("N","That's right. Seat twenty-three J, next to the window. Lovely view of the ocean.")},
 {note:"“I can't swim.”",key:/swim/i,model:"You can't swim, can you?",
  ans:L("N","No, I can't. I hate water. That's why I walked here through the jungle.")},
 {note:"“I've never met Sawyer.”",key:/sawyer/i,model:"You've never met Sawyer, have you?",
  ans:L("N","Never. I don't know any Sawyer. Although he does owe me forty dollars.")},
 {note:"“I'll help Jack at the clinic.”",key:/(help|jack|clinic)/i,model:"You'll help Jack, won't you?",
  ans:L("N","Of course I will. I'm a doctor. I mean, a dentist. Teeth are part of the body, aren't they?")}];
const NEIL_CLUES=["✈️ Row 23 has seats A to F only.","🤠 He has never met Sawyer… but Sawyer owes him forty dollars?","🩺 He said doctor, then dentist."];
const NEIL_OFF=L("N","Sorry, what are you asking? Just check my story, detective.");
const NEIL_ERR=[L("N","Sorry, could you ask that again? I didn't catch the end."),L("N","Hmm. That question sounds a bit strange. Try once more.")];
const NEIL_OPEN=L("K","That's an open question. Use a question tag: a sentence, then a little question at the end.");
const NEIL_END_OK=L("K","Exactly. His story doesn't add up, does it? Let's talk to Jack.");
const NEIL_END_NO=L("K","Really? Look at the notes again. Seat twenty-three J doesn't exist, does it?");
