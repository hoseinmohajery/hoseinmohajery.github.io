// Station · Level 2 · Lesson 1 · Present Simple (deeper): habits, state verbs, timetables — lesson content
// Voice: every v / help / why / protest text is spoken (Kokoro, file = voice/<hash>.mp3).
// "|" right after a word = that word is MENTIONED (e.g. the letter s, does, doesn't): it is voiced stressed + 250 ms pause
// (splice method). The "|" is removed before display and hashing; SPLICE keeps the marked version for the generator.
const SPLICE={};
const CLIPS={
 e3_94:{ep:"Episode 3",t:"He [doesn't believe] in guns. He [goes] on marches."},
 e2_334:{ep:"Episode 2",t:"[Does] anyone [speak] French? — She [does]."},
 e2_189:{ep:"Episode 2",t:"Yeah, I know, we [move] a lot."},
 e5_304:{ep:"Episode 5",t:"I [think] I'm going crazy."},
 e1_233:{ep:"Episode 1",t:"I [need] that water."},
 e1_138:{ep:"Episode 1",t:"I [don't know] your name."},
 e5_173:{ep:"Episode 5",t:"I [understand] pressure."},
 e5_169:{ep:"Episode 5",t:"He [doesn't have] friends anymore."}
};

// ---------- Board: tables, one rule, (?) explains ----------
const BOARD=[
 {id:"p1",tbl:[["","I · you · we · they","he · she · it"],["+","They get up early.","Kate gets up early."],["−","They don't cook.","Sawyer doesn't cook."],["?","Do they snore?","Does Charlie snore?"],["after does","","✗ Does he snores? · He doesn't cooks."]],h:"he · she · it + -s",rule:"Habits and facts. he / she / it: add -s. After does / doesn't: no -s.",ex:"Kate runs. Does she run? She doesn't walk.",
  help:"We use the present simple for habits and facts. With he, she and it, we add an s| to the verb: Kate runs every morning. In questions and negatives, we use does| and doesn't:| Does she run? She doesn't walk. After does,| the verb has no s."},
 {id:"p2",tbl:[["","Habit (present simple)","Now (present continuous)"],["Kate","She runs every morning.","She's running now."],["Charlie","He always plays at night.","He's playing right now."],["signal words","always · usually · often · never · every day","now · right now · at the moment"]],h:"Habit or now?",rule:"Habit → present simple. Now → am / is / are + -ing. always / never: before the verb, after am / is / are.",ex:"He always plays at night. He's playing now.",
  help:"The present simple is for things we do again and again: Kate runs every morning. The present continuous is for now: look, she's running right now. Words like always, usually and never go before the main verb: he always plays at night. But they go after am, is and are: he is never quiet."},
 {id:"p3",tbl:[["State verb","✓ Say","✗ Don't say"],["know","I know.","✗ I'm knowing."],["need","Jack needs help.","✗ Jack is needing help."],["want · like · love · hate","I want a quiet tent.","✗ I'm wanting a quiet tent."],["understand · believe · remember · mean","Do you understand?","✗ Are you understanding?"]],h:"State verbs: no -ing",rule:"These verbs are states, not actions. Use the present simple, even for right now.",ex:"I know. I need a doctor. Do you understand?",
  help:"Some verbs are not actions. They are states: things in your head or your heart, like know, need, want, like, understand and believe. Even right now, we use the present simple with them. We say I know. We say I need a doctor. We don't use the continuous form with these verbs."},
 {id:"p4",tbl:[["","State (no -ing)","Action (-ing is fine)"],["think","I think it's bad. (opinion)","I'm thinking. (in my head)"],["have","He has books. (owns)","We're having dinner."],["see","I see. (understand)","He's seeing a patient."]],h:"Two meanings: think · have · see",rule:"Opinion / own / understand → simple. Doing something → -ing is fine.",ex:"I think so. · I'm thinking about it.",
  help:"Some verbs have two meanings. Think can be an opinion: I think it's a bad idea. Then we use the simple form. But think can also be an action in your head: I'm thinking about my family. Have can mean own: Sawyer has a lot of books. Or it can be an activity: we're having dinner. See can mean understand: I see what you mean. Or it can mean meet: Jack is seeing a patient."},
 {id:"p5",tbl:[["","Timetable → present simple"],["camp","The water run starts at seven."],["real life","My flight leaves at 6:40 tomorrow."],["question","When does the film start?"]],h:"Timetables",rule:"Timetables and schedules (even for the future) → present simple.",ex:"My flight leaves at 6:40 tomorrow.",
  help:"We also use the present simple for timetables, like buses, flights, films and classes. This is true even for the future: my flight leaves at six forty tomorrow morning. The film starts at eight. When does the class begin?"}];

// ---------- Presentations (slides). vis: img | emoji | clip | board ----------
const PRES={
 p1:[{emoji:"🏃‍♀️ 🌅",t:"Kate runs every morning.",v:"Meet Kate. She gets up at five and runs on the beach every morning, every single morning. Nobody knows why."},
     {emoji:"🎸 🌙",t:"I play → Charlie plays",v:"Charlie says: I play the guitar at night. We say: Charlie plays the guitar at night. With he, she and it, we add an s.|"},
     {clip:["e3_94","e2_334"],t:"Listen: doesn't believe · goes · Does … speak? · She does.",v:"Now listen to the island. First: he doesn't believe in guns. He goes on marches. Then: does anyone speak French? She does."},
     {emoji:"❓ Does she…?  ·  🚫 She doesn't…",t:"Does Kate run? Yes, she does. She doesn't walk.",v:"In questions and negatives, we use does| and doesn't.| Does Kate run every day? Yes, she does. She doesn't walk. After does,| the verb has no s."},
     {board:"p1",t:"On the board",v:"Here is our first line. Habits and facts. With he, she and it, add an s.| In questions and negatives, use does| or doesn't,| and then the verb with no s."}],
 p2:[{emoji:"🏃‍♀️ 🔁  ·  🏃‍♀️ ⏱",t:"She runs every morning. · She's running now.",v:"Kate runs every morning. That's a habit. Look, she's running right now. That's happening now."},
     {emoji:"🎸 🌙 🌙 🌙",t:"He always plays at night.",v:"Charlie always plays the guitar at night. Always goes before the main verb. Usually, often, sometimes and never go there too."},
     {emoji:"🔊 😤",t:"He's never quiet. · Sawyer is always grumpy.",v:"But with am, is and are, the word goes after the verb. Charlie is never quiet. And Sawyer is always grumpy."},
     {clip:["e2_189"],t:"Listen: we move a lot (habit)",v:"Listen to this line. Yeah, I know, we move a lot. Moving is a habit in their life, so it's present simple."},
     {board:"p2",t:"On the board",v:"So, for habits, use the present simple. For now, use the present continuous: he's playing. And always, usually and never go before the main verb."}],
 p3:[{clip:["e1_233","e1_138"],t:"Listen: I need · I don't know",v:"Listen to two lines from the first days on the island. I need that water. I don't know your name. Both are about right now, but the verbs are simple."},
     {emoji:"🧠 ❤️",t:"know · need · want · like · love · hate · understand · believe · remember · mean",v:"These verbs are not actions. They are states: things in your head or your heart. Know, need, want, like, love, hate, understand, believe, remember and mean."},
     {emoji:"🩺 ✓",t:"✓ I need a doctor. (even right now)",v:"So even right now, we use the present simple. I need a doctor. I know the way. Do you understand? We don't use the continuous form with these verbs."},
     {clip:["e5_173"],t:"Listen: I understand pressure.",v:"Listen to Jack. I understand pressure. Understand is a state, so it's simple."},
     {board:"p3",t:"On the board",v:"Here is the rule for the board. Know, need, want, like, understand and believe are states. Use the present simple with them, even for right now."}],
 p4:[{emoji:"💭 👍  ·  💭 🏠",t:"I think it's a bad idea. · I'm thinking about home.",v:"Some verbs have two meanings. I think it's a bad idea. That's an opinion, so it's simple. I'm thinking about home. That's an action in my head right now, so the continuous form is fine."},
     {clip:["e5_304"],t:"Listen: I think I'm going crazy.",v:"Listen to this line. I think I'm going crazy. Think is an opinion, so it's simple. Going crazy is happening now, so it's continuous."},
     {emoji:"📚  ·  🍽",t:"Sawyer has a lot of books. · We're having dinner.",v:"Have is the same. Sawyer has a lot of books. That means he owns them. But the survivors are having dinner. That means eating, so the continuous form is fine."},
     {clip:["e5_169"],t:"Listen: He doesn't have friends anymore.",v:"Listen to this line. He doesn't have friends anymore. Here, have is a state, so it's simple."},
     {emoji:"💡 👀  ·  🩺 🧑",t:"I see what you mean. · Jack is seeing a patient.",v:"The verb see is the same. I see what you mean. That means I understand. Jack is seeing a patient. That means he's meeting someone."},
     {board:"p4",t:"On the board",v:"So, when the verb is an opinion, or means own or understand, use the simple form. When it means doing something, the continuous form is fine."}],
 p5:[{emoji:"🕖 💧  ·  🕗 🍳  ·  🌅 🔥",t:"The water run starts at seven.",v:"Hurley writes a timetable for the camp. The water run starts at seven. Breakfast is at eight. The fire meeting begins at sunset."},
     {emoji:"✈️ 6:40",t:"My flight leaves at 6:40 tomorrow.",v:"In real life, we use the present simple for timetables too, like flights, trains, films and classes. It works for the future too. My flight leaves at six forty tomorrow morning."},
     {emoji:"❓ 🎬 🕗",t:"When does the film start?",v:"To ask about a timetable, use does.| When does the film start? What time does the bus leave?"},
     {board:"p5",t:"On the board",v:"So, for timetables and schedules, use the present simple, even when they are in the future."}]};

// ---------- Practice sets (first 5 shown). Item types: listen, choose, pic, odd, tiles, card, trap ----------
// a = all valid answers. why = easy explanation (voiced, on demand). Tokens joined by a no-break space count as one word (trap).
const PRAC={
 p1:[
  {type:"choose",q:"Kate ___ on the beach every morning.",opts:["runs","run","running"],a:["runs"],why:"Kate is she, and it's a habit. So we add an s:| Kate runs every morning."},
  {type:"listen",clip:"e3_94",q:"He doesn't believe in guns. He ___ on marches.",opts:["goes","go","going"],a:["goes"],why:"It's a habit, and the subject is he. So we say he goes on marches."},
  {type:"tiles",q:"Build the question.",tiles:["Does","Charlie","snore","at","night?"],extra:["snores"],why:"In a question with does,| the verb has no s. Does Charlie snore at night?"},
  {type:"trap",s:"Sawyer doesn't shares his books .",w:2,fix:["share","shared","sharing"],a:["share"],why:"After doesn't,| the verb has no s. Sawyer doesn't share his books."},
  {type:"listen",clip:"e2_334",q:"Does anyone speak French? — She ___.",opts:["does","do","is"],a:["does"],why:"The question starts with does,| so the short answer uses does| too. She does."}],
 p2:[
  {type:"card",s:"Kate [runs] every morning.",opts:["🔁 habit","⏱ now"],a:["🔁 habit"],why:"Every morning tells us it's a habit, so we use the present simple."},
  {type:"card",s:"Shh! Charlie [is sleeping].",opts:["🔁 habit","⏱ now"],a:["⏱ now"],why:"Shh tells us it's happening right now, so we use the present continuous."},
  {type:"choose",q:"Look! Hurley ___ a fish with his hands!",opts:["is catching","catches","catch"],a:["is catching"],why:"Look tells us it's happening now. So we say Hurley is catching a fish."},
  {type:"tiles",q:"Build the sentence.",tiles:["Sawyer","never","shares","his","food."],extra:["is"],why:"Never goes before the main verb. Sawyer never shares his food."},
  {type:"listen",clip:"e2_189",q:"Yeah, I know, we ___ a lot.",opts:["move","are moving","moves"],a:["move"],why:"Moving a lot is a habit in their life, so it's present simple. We move a lot."}],
 p3:[
  {type:"choose",q:"Don't explain it again. I ___ what you mean.",opts:["understand","am understanding","understands"],a:["understand"],why:"Understand is a state verb. We use the simple form, even right now. I understand."},
  {type:"listen",clip:"e1_233",q:"I ___ that water.",opts:["need","am needing","needs"],a:["need"],why:"Need is a state verb. We say I need, even right now."},
  {type:"trap",s:"Jack is\u00a0needing some sleep .",w:1,fix:["needs","need","is need"],a:["needs"],why:"Need is a state verb, and Jack is he. So we say Jack needs some sleep."},
  {type:"odd",q:"Which one is an action?",cards:[["🧠","know"],["❤️","love"],["🏃","run"],["🤝","believe"]],a:2,why:"Know, love and believe are states. Run is an action, so we can say I'm running."},
  {type:"listen",clip:"e1_138",q:"I ___ your name.",opts:["don't know","am not knowing","doesn't know"],a:["don't know"],why:"Know is a state verb, and the subject is I. So we say I don't know your name."}],
 p4:[
  {type:"card",s:"I [think] Hurley is right.",opts:["💭 opinion","🏃 action"],a:["💭 opinion"],why:"Here, think is an opinion, so we use the simple form."},
  {type:"card",s:"Quiet, please. [I'm thinking].",opts:["💭 opinion","🏃 action"],a:["🏃 action"],why:"Here, thinking is an action in your head right now, so the continuous form is correct."},
  {type:"choose",q:"Sawyer ___ a lot of books in his tent.",opts:["has","is having","have"],a:["has"],why:"Here, have means own, so it's a state. Sawyer has a lot of books."},
  {type:"choose",q:"Can I call you back? We ___ dinner.",opts:["are having","have","has"],a:["are having"],why:"Having dinner means eating, and it's happening now. So we say we're having dinner."},
  {type:"listen",clip:"e5_304",q:"I ___ I'm going crazy.",opts:["think","am thinking","thinks"],a:["think"],why:"Here, think is an opinion, so it's simple. I think I'm going crazy."}],
 p5:[
  {type:"choose",q:"The rescue boat ___ at six tomorrow. Don't be late!",opts:["leaves","is leave","leave"],a:["leaves"],why:"It's a timetable, so we use the present simple, even for tomorrow. The boat leaves at six."},
  {type:"pic",pic:"✈️ 🕡",q:"My flight ___ at 6:40 tomorrow morning.",opts:["leaves","leave","leaving"],a:["leaves"],why:"Flight times are a timetable. So we say my flight leaves at six forty."},
  {type:"tiles",q:"Build the question.",tiles:["What","time","does","the","film","start?"],extra:["starts"],why:"After does,| the verb has no s. What time does the film start?"},
  {type:"choose",q:"When ___ the next bus leave?",opts:["does","is","do"],a:["does"],why:"The bus is it, so we ask with does.| When does the next bus leave?"},
  {type:"choose",q:"Hurley's timetable: “The fire meeting ___ at sunset.”",opts:["begins","is beginning","begin"],a:["begins"],why:"A fixed time in a timetable uses the present simple. The fire meeting begins at sunset."}]};

// ---------- Quick "a bit tired" game: state or action? ----------
const GAME_WORDS={know:"s",need:"s",want:"s",believe:"s",understand:"s",love:"s",hate:"s",remember:"s",mean:"s",belong:"s",prefer:"s",own:"s",seem:"s",like:"s",
 run:"a",swim:"a",cook:"a",jump:"a",write:"a",climb:"a",eat:"a",build:"a",catch:"a",sing:"a",dance:"a",carry:"a",read:"a",walk:"a",fish:"a",shout:"a"};
const GAME_EMO={know:"🧠",need:"🆘",want:"🙏",believe:"🤝",understand:"💡",love:"❤️",hate:"😠",remember:"📸",mean:"💬",belong:"🏷",prefer:"👍",own:"🔑",seem:"🤔",like:"🙂",
 run:"🏃",swim:"🏊",cook:"🍳",jump:"🤸",write:"✍️",climb:"🧗",eat:"🍽",build:"🔨",catch:"🎣",sing:"🎤",dance:"💃",carry:"📦",read:"📖",walk:"🚶",fish:"🐟",shout:"📢"};

const QUIZ=[
 ["Hurley ___ a mango every morning.",["eats","eat"],0,"he / she -s"],
 ["___ Sawyer share his books?",["Does","Do"],0,"do / does"],
 ["Kate doesn't ___ in the afternoon.",["run","runs"],0,"do / does"],
 ["Shh! The baby ___.",["is sleeping","sleeps"],0,"habit or now"],
 ["Charlie ___ plays the guitar at night.",["always","is always"],0,"habit or now"],
 ["I ___ what you mean.",["understand","am understanding"],0,"state verbs"],
 ["Claire ___ a doctor right now.",["needs","is needing"],0,"state verbs"],
 ["This bag ___ to Sawyer.",["belongs","is belonging"],0,"state verbs"],
 ["I ___ it's a good plan.",["think","am thinking"],0,"two meanings"],
 ["Sorry, I can't talk. We ___ lunch.",["are having","have"],0,"two meanings"],
 ["My flight ___ at 6:40 tomorrow.",["leaves","leave"],0,"timetables"],
 ["What time ___ the film start?",["does","is"],0,"timetables"]];

const PODCAST_TOPICS=["My English journey","Travel","Food","Sport","Movies","Tech","Family","Health","Work"];

// strip splice marks (see top)
(function(){const fix=o=>{for(const k of ["v","help","why"])if(o&&typeof o[k]==="string"&&o[k].includes("|")){const c=o[k].replace(/\|/g,"");SPLICE[c]=o[k];o[k]=c}};
 BOARD.forEach(fix);Object.values(PRES).forEach(a=>a.forEach(fix));Object.values(PRAC).forEach(a=>a.forEach(fix))})();
