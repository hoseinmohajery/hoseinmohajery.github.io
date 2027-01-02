// Station dictionary (standalone, reusable): hold any English word ~450 ms (touch) or right-click it (desktop)
// to see a short learner definition. The next tap/click anywhere closes it. Needs dict.css.
// API: StationDict.lookup(word) -> {w,p,d,e}|null · StationDict.attach(rootEl) · StationDict.close()
(function(){
const RAW=`a|det|one; used before a countable noun that starts with a consonant sound|I have a bottle.
about|prep|on the subject of something|This lesson is about food.
accept|verb|to say yes to something that someone offers you|She accepted the gift.
accuse|verb|to say that someone did something wrong|He accused Sawyer of stealing.
across|prep|from one side to the other side|We walked across the beach.
action|noun [C]|something you do, like run or jump|Run is an action, know is not.
activity|noun [C]|something you do, often for fun or to learn|This activity is a game.
add|verb|to put something with something else|Add a little salt.
advice|noun [U]|what you think someone should do|She gave me some good advice.
advise|verb|to tell someone what you think they should do|I advise you to drink water.
afraid|adj|feeling fear; also used to say sorry politely|I'm afraid we have no water.
after|prep|later than something|We ate after the storm.
afternoon|noun [C]|the time between 12 o'clock and the evening|I swim in the afternoon.
again|adv|one more time|Say it again, please.
agent|noun [C]|a person whose job is to help customers or act for others|The agent wrote down my name.
ai|noun [U]|computer programs that can think a little like people|The AI answers your message.
air|noun [U]|what we breathe; the space above us|The air is hot today.
airport|noun [C]|a place where planes take off and land|We waited at the airport.
all|det|every one; the whole amount|All the water is gone.
almost|adv|nearly, but not completely|The bottle is almost empty.
aloud|adv|in a voice others can hear|Read the sentence aloud.
already|adv|before now, or sooner than expected|I've already eaten.
also|adv|too; in addition|I also need a towel.
although|conj|even though; but|Although it rained, we were happy.
always|adv|every time; at all times|I always drink coffee.
amount|noun [C]|how much of something there is|a small amount of water
an|det|one; used before a countable noun that starts with a vowel sound|I'd like an apple.
and|conj|used to join two words or ideas|bread and water
animal|noun [C]|a living thing that can move, like a dog or a boar|The boar is a wild animal.
another|det|one more; a different one|Can I have another coffee?
answer|noun [C]|what you say or write when someone asks something|Is your answer correct?
any|det|some, in questions and negatives; it doesn't matter which|Do we have any food?
anymore|adv|not now, although it was true before|He doesn't have friends anymore.
anyone|pron|any person|Does anyone speak French?
anything|pron|any thing; used in questions and negatives|I don't know anything.
app|noun [C]|a program on a phone or computer|This app helps you learn English.
apple|noun [C]|a round red or green fruit|I'd like an apple.
aren't|verb|are not|There aren't many chairs.
argue|verb|to speak angrily with someone who doesn't agree|They argued about the food.
around|prep|on every side of; in different parts of|Look around the camp.
article|noun [C]|a piece of writing in a newspaper or magazine|Hurley writes an article.
as|conj|in the same way; because; while|As many as it takes.
ask|verb|to say a question to someone|Ask Jack a question.
asleep|adj|sleeping|Wait until everyone is asleep.
at|prep|in a place or at a time|I'm at the beach.
attach|verb|to join or fix one thing to another|Attach the photo to your message.
auction|noun [C]|a sale where people offer money and the highest price wins|The grammar auction starts now.
audio|noun [U]|recorded sound|Play the audio again.
available|adj|free to use or get|Is this seat available?
away|adv|to another place; at a distance|He gave the bottles away.
baby|noun [C]|a very young child|The baby is sleeping.
back|adv|to the place where you were before|Come back later.
backpack|noun [C]|a bag you carry on your back|My backpack is heavy.
bad|adj|not good|That's bad news.
bag|noun [C]|a soft container you carry things in|a bag of rice
baggage|noun [U]|all the bags you take on a trip|Baggage claim is here.
baker|noun [C]|a person who makes bread and cakes|She is a secret camp baker.
banana|noun [C]|a long yellow fruit|I ate a banana.
band|noun [C]|a group of people who play music together|Charlie was in a band.
bandage|noun [C]|a piece of cloth you put around a cut|Put a bandage on it.
bank|noun [C]|a place that keeps your money; a list or store of things|Use the word bank.
bar|noun [C]|a long flat piece of something|a bar of soap
bargain|noun [C]|something you buy for a low price|This bag was a bargain!
basket|noun [C]|a container made of thin sticks, for carrying things|a basket of fruit
battery|noun [C]|a small thing that gives power to a phone or torch|My phone battery is low.
be|verb|to exist; used to say what or where someone is|The water is cold.
beach|noun [C]|the sand next to the sea|We slept on the beach.
bean|noun [C]|a small seed you cook and eat|a can of beans
beat|verb|to win against someone|Can you beat the clock?
beautiful|adj|very nice to look at|What a beautiful island!
because|conj|for the reason that|I'm tired because I walked a lot.
bed|noun [C]|the thing you sleep on|I need a bed.
before|prep|earlier than something|Drink water before you walk.
begin|verb|to start|The meeting begins at sunset.
behind|prep|at the back of something|He's behind the tree.
believe|verb|to think that something is true|I don't believe you.
belong|verb|to be someone's; belong to = be owned by|This bag belongs to Sawyer.
below|adv|under; lower down|Read the words below.
between|prep|in the space in the middle of two things|Put a comma between the words.
bid|verb|to offer money for something at an auction|I bid 20 coins.
big|adj|large in size|a big bag of rice
biscuit|noun [C]|a small, flat, dry cake|Would you like a biscuit?
bit|noun [C]|a small amount or piece|a bit of help
blanket|noun [C]|a warm cover for a bed|We need a few blankets.
boar|noun [C]|a wild pig|Locke hunted a boar.
board|noun [C]|a flat surface where rules and notes are written|This line is on your board.
boat|noun [C]|a small ship that carries people on water|The boat leaves at six.
body|noun [C]|a person's or animal's whole physical form|There are too many bodies!
bonus|noun [C]|something extra and good|Bonus: best concert on the island.
book|noun [C]|pages with writing, joined together|I'm reading a book.
boot|noun [C]|a strong shoe that covers your ankle|Where are my boots?
boss|noun [C]|the person who is in charge|Hurley is the camp's food boss.
both|det|the two; this one and that one|Coffee can be both kinds.
bottle|noun [C]|a container for drinks, with a narrow top|a bottle of water
bowl|noun [C]|a round deep dish for food|a bowl of rice
box|noun [C]|a container with flat sides|a box of matches
bread|noun [U]|a food made from flour, water and baked|a loaf of bread
break|noun [C]|a short time to rest|Time for a break!
breakfast|noun [C/U]|the first meal of the day|Breakfast is at eight.
bring|verb|to take something with you to a place|Bring some water.
brush|noun [C]|a tool with hairs, for cleaning or hair|a hair brush
budget|noun [C]|the money you can spend|Our budget is 100 coins.
build|verb|to make something by putting parts together|Build the sentence.
bus|noun [C]|a big vehicle that carries many people|I take the bus.
buses|noun [C]|more than one bus|The buses start at six.
but|conj|used to add something different|I have bread, but no water.
butter|noun [U]|a soft yellow food made from milk|a little butter
button|noun [C]|a small thing you press to make something work|Tap the red button.
buy|verb|to get something by paying money|I want to buy a bottle.
by|prep|near; also, who or what does something|Sit by the fire.
cable|noun [C]|a wire that carries power or signals|a phone cable
cake|noun [C/U]|a sweet baked food|a piece of cake
call|verb|to give a name to; to phone someone|This is called a loaf.
camera|noun [C]|a thing for taking photos|Where's my camera?
camp|noun [C]|a place where people live in tents for a time|Look at the camp.
can|verb|to be able to|Can you count it?
can't|verb|cannot; not able to|We can't count water.
candle|noun [C]|wax with a string that you burn for light|Light a candle.
cap|noun [C]|a soft hat with a front part|Kate wears a cap.
caption|noun [C]|words under a picture|Read the caption.
card|noun [C]|a small piece of stiff paper|Turn over a card.
careful|adj|thinking about what you do, to avoid danger or mistakes|We have to be careful.
carry|verb|to hold something and take it with you|I can carry one bag.
case|noun [C]|a problem to solve, like a crime; a container|The case is closed.
cash|noun [U]|money in coins and notes|I have no cash.
catch|verb|to take hold of something moving|Can I catch a fish?
celebrate|verb|to do something fun for a special day|Let's celebrate!
center|noun [C]|the middle of something|the center of the island
cereal|noun [U]|a breakfast food made from grain|a bowl of cereal
chain|noun [C]|metal rings joined together|a silver chain
chair|noun [C]|a seat for one person|There aren't many chairs.
challenge|noun [C]|something difficult that tests you|a survival challenge
champion|noun [C]|the winner of a competition|He's a crab-racing champion.
change|verb|to make or become different|Change one word.
character|noun [C]|a person in a film, series or book|Kate is a character in the series.
charger|noun [C]|a thing that puts power into a phone|Did you bring a charger?
charlie|name|a survivor who plays guitar|Charlie plays the guitar.
chat|noun [C]|a friendly talk; messages you send online|Read the chat.
check|verb|to look at something to see if it is right|Check your answer.
checklist|noun [C]|a list of things to do or look at|Use the checklist.
cheers|excl|said before drinking; thank you|Cheers, mate!
cheese|noun [U]|a food made from milk|a piece of cheese
chef|noun [C]|a cook in a restaurant|The chef is cooking rice.
chicken|noun [C/U]|a farm bird; its meat|I'd like some chicken.
child|noun [C]|a young person; plural: children|Three children were lost.
chip|noun [C]|a small button with a word on it; a thin fried potato|Tap a chip.
chocolate|noun [U]|a sweet brown food|a bar of chocolate
choice|noun [C]|something you choose|Interesting choices!
choose|verb|to pick one thing from several|Choose one answer.
cinema|noun [C]|a place where you watch films on a big screen|The cinema opens at ten.
claim|noun [C]|a place to get your bags; something you say is true|baggage claim
claire|name|a survivor on the island|Claire is sick.
class|noun [C]|a group of students; a lesson|See you in class.
claw|noun [C]|the sharp nail of an animal or crab|The crab has big claws.
clean|verb|to make something free of dirt|I clean my tent once a month.
click|verb|to press a button on a mouse or screen|Click the word.
climb|verb|to go up something using your hands and feet|They climb the hill every morning.
clip|noun [C]|a short part of a film|Play the clip.
close|verb|to shut; to end|Close the auction.
clothes|noun (plural)|things you wear; always plural|My clothes are wet.
clothing|noun [U]|clothes in general|warm clothing
cloud|noun [C]|a white or grey thing in the sky|Dark clouds mean rain.
clue|noun [C]|a fact that helps you solve a mystery|Read the clues.
coat|noun [C]|a warm jacket you wear outside|Bring a coat.
coconut|noun [C]|a big brown nut with white food and juice inside|coconut rice
coffee|noun [U/C]|a hot brown drink; a cup of it|Two coffees, please.
coin|noun [C]|a small round piece of metal money|You have 100 coins.
collect|verb|to bring things together|Collect firewood.
comb|noun [C]|a flat tool with teeth for your hair|a comb and a brush
come|verb|to move toward here|Come back later.
comma|noun [C]|the mark , in writing|Put a comma between them.
common|adj|happening often; usual|a common mistake
compass|noun [C]|a tool that shows north|A compass helps you find your way.
complain|verb|to say you are not happy about something|Complain to the office.
complaint|noun [C]|words saying you are not happy|I have a complaint.
complete|verb|to finish|Complete the sentence.
compliment|noun [C]|something nice you say about someone|That's a compliment.
contain|verb|to have something inside|Each message contains one mistake.
continue|verb|to keep doing something|Your podcast continues.
continuous|adj|going on without stopping; (grammar) the be + -ing form|She's running is the present continuous.
control|verb|to make something do what you want|a controlled practice
convinced|adj|sure that something is true|I'm not convinced.
cook|verb|to make food hot and ready to eat|Let's cook rice.
cookie|noun [C]|a small sweet baked food|a box of cookies
cool|adj|good, nice (informal)|Cool. Thanks, mate.
copy|verb|to make or write the same thing again|Copy the sentence.
correct|adj|right; with no mistakes|That's correct.
correctly|adv|in the right way|Say it correctly.
could|verb|past of can; used to ask politely|Could you say that again?
count|verb|to say numbers in order; to find how many|Can you count it?
countable|adj|that you can count, like bottles|Bottle is a countable noun.
coupon|noun [C]|a paper that gives you money off|No coupon today.
courage|noun [U]|being brave|It takes courage.
course|noun [C]|a set of lessons|an English course
cover|verb|to put something over something|Cover the rice.
crab|noun [C]|a sea animal with a hard shell and claws|The crab took the rice!
crate|noun [C]|a big box for carrying things|Put it in the crate.
crazy|adj|very strange or not sensible; mad|I think I'm going crazy.
cream|noun [U]|the thick part of milk; a soft thing for skin|sun cream
creative|adj|good at making new things or ideas|Write a creative story.
credit|noun [U]|a line that names who made a photo|Photo credit
crime|noun [C]|something bad that is against the law|This menu is a crime!
critic|noun [C]|a person who writes reviews|The food critic hated it.
culprit|noun [C]|the person who did something wrong|Who is the culprit?
cup|noun [C]|a small container for hot drinks|a cup of coffee
cut|verb|to open or divide with a knife|Cut the bottles.
dance|verb|to move your body to music|They dance by the fire.
dating|noun [U]|meeting people to get to know them (here: meeting possible neighbours)|It's like speed dating for tents.
day|noun [C]|24 hours|for three days
deal|noun [C]|an agreement, often about buying or selling|It's a deal!
decide|verb|to choose what to do|Decide what to take.
decision|noun [C]|a choice you make|a hard decision
deep|adj|going far down; (here) more detailed|This is a deeper lesson.
department|noun [C]|one part of a big office or shop|the complaint department
design|verb|to plan and draw how something will look|Design a restaurant.
detective|noun [C]|a person who solves crimes|Be a detective.
didn't|verb|did not|I didn't take the rice.
difference|noun [C]|the way two things are not the same|There's a difference.
different|adj|not the same|Which one is different?
dinner|noun [C/U]|the main meal of the evening|We're having dinner.
dish|noun [C]|a plate; food cooked in a special way|three dishes
dj|noun [C]|a person who plays music on the radio or at a party|He's a secret radio DJ.
do|verb|to perform an action|Do the first five.
doctor|noun [C]|a person who helps sick people|Jack is a doctor.
document|noun [C]|an official paper|a travel document
doesn't|verb|does not|It doesn't matter.
dollar|noun [C]|money used in the USA and other countries|five dollars
don't|verb|do not|We don't say waters.
down|adv|to a lower place|Sit down.
dress|noun [C]|a piece of clothing for women, top and skirt together|a long dress
drink|verb|to take liquid into your mouth|Drink a little water.
dude|noun [C]|informal word for a man or friend|Dude, that's great!
each|det|every one, one by one|Answer each question.
early|adv|before the usual time; near the start of the day|Kate gets up early.
easy|adj|not difficult|A lot of is easy.
eat|verb|to put food in your mouth and swallow|We have nothing to eat.
egg|noun [C]|a round thing from a bird, that we cook|Can I have an egg?
eight|number|the number 8|Breakfast is at eight.
electronic|adj|using electricity and small computer parts|electronic equipment
else|adv|other; more|What else do you need?
end|noun [C]|the last part|at the end of the word
energy|noun [U]|the strength to do things|I have no energy.
english|noun [U]|the language of the UK, USA and other places|good English
enough|det|as much or as many as you need|Is there enough water?
enter|verb|to go in; to type in|Enter your answer.
episode|noun [C]|one part of a TV series|Episode 5
equipment|noun [U]|the tools and things you need for a job|electronic equipment
error|noun [C]|a mistake|Spot the error.
especially|adv|more than others; mainly|I eat everything, especially fish.
even|adv|used to show something is surprising|Even the crab was hungry.
ever|adv|at any time|Best restaurant ever.
every|det|all, one by one|every hour
everybody|pron|every person|Everybody loves my nicknames.
everyone|pron|all the people|Tell everyone.
everything|pron|all things|I'm ordering everything.
evidence|noun [U]|facts that show something is true|We have no evidence.
exactly|adv|completely correct|Exactly right.
example|noun [C]|something that shows what you mean|For example: a bottle of water.
except|prep|but not|Nobody knows, except Hurley.
experience|noun [U/C]|what you know from doing; a thing that happens to you|a great experience
explain|verb|to make something clear|Explain why.
eye|noun [C]|the part of your face you see with|Close your eyes.
face|noun [C]|the front of your head|The sun hits my face.
fact|noun [C]|something that is true|Hurley tells three facts.
fair|adj|right and equal for everyone|Okay. Fair.
family|noun [C]|parents, children and other relatives|my family
fancy|adj|expensive and special|a fancy restaurant
far|adv|a long way away|far from any shops
fast|adv|quickly|Answer fast!
favourite|adj|liked more than all others|my favourite part
feedback|noun [U]|comments about how well you did|Read the feedback.
feel|verb|to have an emotion or a feeling in your body|How do you feel?
few|det|not many; a few means some|a few bottles
fewer|det|a smaller number of; used with plural nouns|fewer bottles
fifty|num|the number 50|fifty coins
file|noun [C]|a document or picture on a computer or phone|Attach your file here.
fill|verb|to make something full|Fill the gap.
film|noun [C]|a movie|The film starts at eight.
filter|verb|to clean water by passing it through something|Filter the rainwater.
final|adj|last|Final review.
finally|adv|at last; after everything else|Finally, we ate.
find|verb|to see or get something you were looking for|I found water.
fine|adj|okay; good enough|Short answers are fine.
finish|verb|to end; to complete|Finish the story.
fire|noun [C/U]|heat and flames from something burning|We sit by the fire.
firewood|noun [U]|wood you burn on a fire|collect firewood
first|adj|before all others|First, listen.
first-aid|adj|for helping a hurt person quickly|a first-aid kit
fish|noun [C]|an animal that lives in water; plural: fish|two fish
fit|adj|healthy and strong because you exercise|Kate is very fit.
five|num|the number 5|five bottles
fix|verb|to repair; to correct a mistake|Fix the sentence.
flashlight|noun [C]|a small light you hold (torch)|Bring a flashlight.
flat|noun [C]|rooms to live in, in a building|new furniture for the flat
flatmate|noun [C]|a person you share a flat with|My flatmate cooks every day.
flight|noun [C]|a trip on a plane|information about the flight
flour|noun [U]|a white powder for making bread|a bag of flour
fly|noun [C]|a small insect with wings|too many flies
food|noun [U]|things you eat|We need food.
foot|noun [C]|the part at the end of your leg; plural: feet|my feet
footprint|noun [C]|a mark your foot makes on the ground|tiny footprints
for|prep|used to say who gets something or why|This is for you.
fork|noun [C]|a tool with points, for eating|a knife and fork
form|noun [C]|a paper with spaces to write in|fill in the form
forty|number|the number 40|My flight leaves at six forty.
forty-seven|num|the number 47|forty-seven people
four|num|the number 4|four bottles
freckle|noun [C]|a small brown spot on the skin|Sawyer calls Kate "freckles".
free|adj|costing no money; able to do what you want|It's free.
freer|adj|more free; with fewer rules|freer practice
french|noun [U]|the language of France|Does anyone speak French?
frequency|noun [U]|how often something happens|Always and never are frequency words.
fresh|adj|new and clean; not old|fresh water
fridge|noun [C]|a cold box for keeping food|milk in the fridge
friend|noun [C]|a person you like and know well|He doesn't have friends anymore.
from|prep|starting at a place or person|a line from the show
front|noun [C]|the part that faces forward|in front of the word
fruit|noun [U/C]|food like apples and bananas|a piece of fruit
fuel|noun [U]|something you burn for power, like petrol|no fuel left
full|adj|with no space left|a full sentence
fun|noun [U]|enjoyment; a good time|It was fun.
furniture|noun [U]|chairs, tables, beds and so on|some furniture
future|noun [U]|the time after now|Timetables can be in the future.
game|noun [C]|an activity you play, with rules|Time for a game!
gas|noun [U]|fuel for cars; air-like stuff|We have no gas.
gather|verb|to collect things together|Gather some wood.
gear|noun [U]|the equipment you need for an activity|camping gear
general|adj|not specific; about all of it|coffee in general
genius|noun [C]|a very clever person|You're a genius!
get|verb|to receive, buy or bring something|Can I get you a water?
gift|noun [C]|something you give to someone; a present|a small gift
giraffe|noun [C]|a tall animal with a very long neck|a giraffe behind the tree
give|verb|to let someone have something|He gave two bottles away.
glad|adj|happy about something|I'm glad I'm just me.
glass|noun [C/U]|a cup for water; the clear material in windows|a glass of water
glasses|noun (plural)|two pieces of glass you wear to see better|My glasses are broken.
glove|noun [C]|a cover for your hand|a pair of gloves
go|verb|to move to another place|Let's go.
god|noun|used to show surprise or shock|God, I'm tired.
gonna|verb|informal: going to|I'm gonna help.
good|adj|nice, right, or of high quality|good news
grain|noun [C]|a very small piece of rice or sand|a few grains of rice
grammar|noun [U]|the rules of a language|Grammar Police!
great|adj|very good|Great story!
green|adj|the colour of grass|green means correct
group|noun [C]|some people or things together|the whole group
grumpy|adj|in a bad mood; unfriendly|Sawyer is always grumpy.
guess|verb|to say what you think is true without knowing for sure|Charlie guessed wrong.
guitar|noun [C]|an instrument with strings|Charlie plays the guitar.
gun|noun [C]|a weapon that shoots bullets|He doesn't believe in guns.
guy|noun [C]|informal: a man; guys can mean everyone|Hi, guys!
ha|excl|a sound of laughing or of winning|Ha! I knew it.
habit|noun [C]|something you do often, usually without thinking|Running every morning is a habit.
hair|noun [U/C]|what grows on your head; one single hair|long hair · a hair
half|noun [C]|one of two equal parts|half a teaspoon
hand|noun [C]|the part at the end of your arm|He catches fish with his hands.
happen|verb|to take place|It's happening right now.
happy|adj|feeling good|I'm happy.
harder|adj|more difficult|This one is harder.
hat|noun [C]|something you wear on your head|a sun hat
hate|verb|to dislike very much|I hate sand.
have|verb|to own or hold something|We have a little water.
he|pron|a man or boy already talked about|He gave two bottles.
head|noun [C]|the top part of your body|the size of my head
headphones|noun (plural)|things you wear on your ears to listen|Put on your headphones.
health|noun [U]|how well your body is|good for your health
hear|verb|to notice sounds with your ears|Can you hear me?
heart|noun [C]|the organ that pumps blood; also your feelings|Love is in your heart.
heavy|adj|weighing a lot|The bag is heavy.
height|noun [U]|how tall something is|the height of the tree
help|noun [U]|things you do to make it easier for someone|I could use a little help.
her|pron|a woman or girl already talked about|Give her the bottle.
here|adv|in this place|Here is the water.
hers|pron|belonging to her|The bag is hers.
hey|excl|a friendly way to say hello or get attention|Hey! How was your day?
hi|excl|hello|Hi, I'm Kate.
hide|verb|to put something where no one can see it|He hid the rice.
him|pron|a man or boy already talked about|You gave him your bottles?
hint|noun [C]|a small help to find the answer|Here's a hint.
his|det|belonging to him|his bag
hit|verb|to touch something hard and fast; (sun) to shine on|The sun hits my face.
hmm|excl|a sound you make when you are thinking|Hmm, let me see.
hold|verb|to keep something in your hand; to keep pressing|Hold any word.
hole|noun [C]|an empty space in something|a hole in the bag
home|noun [C]|the place where you live|far from home
homework|noun [U]|school work you do at home|a lot of homework
honest|adj|telling the truth|Be honest.
honey|noun [U]|a sweet food made by bees|a jar of honey
host|noun [C]|a person who presents a TV show|the show's host
hot|adj|very warm|hot coffee
hour|noun [C]|60 minutes|every hour
how|adv|in what way; used to ask about amount|How much water?
huge|adj|very big|a huge amount of money
huh|excl|a sound showing surprise or a question|Huh? Really?
hundred|num|the number 100|a hundred coins
hunt|verb|to chase and kill animals for food|Locke hunts boar.
hurley|name|a friendly survivor who loves food|Hurley's big bag of rice
hurry|verb|to move or do things quickly|Hurry up!
i|pron|the person who is speaking or writing|I need water.
i'd|pron|I would; I had|I'd like an apple.
i'll|pron|I will|I'll tell everyone.
i'm|pron|I am|I'm thirsty.
i've|pron|I have|I've got a little rice.
idea|noun [C]|a plan or thought|Good idea.
if|conj|used to say what happens in one situation|If you can count it, add -s.
image|noun [C]|a picture|Look at the image.
imagine|verb|to make a picture in your mind|Imagine this.
impress|verb|to make someone think you are very good|The quizmaster is impressed.
in|prep|inside|in the bag
include|verb|to have as a part|The price includes water.
info|noun [U]|short for information|more info
inform|verb|to tell someone facts|Please inform the pilot.
information|noun [U]|facts about something|some information
ingredient|noun [C]|one food you use in a recipe|Show us your ingredients.
input|noun [C]|a box where you type|Type in the input.
interest|noun [U/C]|wanting to know about something|I have an interest in movies.
interested|adj|wanting to know more|Are you interested?
interesting|adj|making you want to know more|an interesting choice
internet|noun [U]|the network that connects computers|no internet on the island
interrupt|verb|to stop someone while they are talking|Sorry to interrupt.
interview|noun [C]|a meeting where someone asks you questions|The reporter has an interview with you.
into|prep|to the inside of|Put it into the bag.
island|noun [C]|land with water all around it|a small island
isn't|verb|is not|There isn't much water.
it|pron|a thing already talked about|Can you count it?
it's|pron|it is; it has|It's not much.
item|noun [C]|one thing in a list or group|one single item
its|det|belonging to it|The crab and its claws.
jack|name|a doctor and leader on the island|Jack is a doctor.
jacket|noun [C]|a short coat|a warm jacket
jam|noun [U]|a sweet food made from fruit|a jar of jam
jar|noun [C]|a glass container with a lid|a jar of honey
jeans|noun (plural)|trousers made of strong blue cloth|My jeans are wet.
jewellery|noun [U]|rings, chains and so on that you wear|some jewellery
jewelry|noun [U]|American spelling of jewellery|some jewelry
join|verb|to become part of a group; to connect|Join the game.
joke|noun [C]|something funny you say|It's a joke.
journey|noun [C]|a trip from one place to another|my English journey
jug|noun [C]|a container with a handle, for pouring drinks|a jug of water
juice|noun [U]|the drink from fruit|a glass of juice
jump|verb|to push yourself up into the air with your legs|Kids jump into the sea.
jungle|noun [C]|a thick hot forest|lost in the jungle
just|adv|only; exactly; a short time ago|Just a little salt.
kate|name|a survivor on the island who wears a cap|Kate sees a different picture.
keep|verb|to have something and not give it away|Keep the water.
key|noun [C]|a metal thing that opens a lock|my house key
keyboard|noun [C]|the keys you type on|The keyboard appears when you type.
kg|noun [C]|short for kilogram; 1,000 grams|10 kg
kilo|noun [C]|a kilogram; 1,000 grams|You can carry 10 kilos.
kind|noun [C]|a type; a group of similar things|two kinds of nouns
kit|noun [C]|a set of things you need for one job|a first-aid kit
kitchen|noun [C]|the room where you cook|Island Kitchen
knife|noun [C]|a tool for cutting; plural: knives|a sharp knife
know|verb|to have information in your mind|I know.
knowledge|noun [U]|what you know|a lot of knowledge
korean|noun [C]|a person from Korea|He gave two bottles to the Koreans.
lab|noun [C]|a room for tests and experiments|Activity Lab
lamp|noun [C]|a thing that gives light|a small lamp
land|verb|to come down to the ground from the air|The plane landed.
language|noun [C]|the words people use to speak and write|a language pack
laptop|noun [C]|a small computer you can carry|my laptop
large|adj|big|a large bag
last|adj|the only one left; the one before now|your last two bottles
late|adj|after the usual or planned time|Don't be late!
later|adv|after now|Come back later.
latest|adj|the newest|What happens in the latest episode?
leak|noun [C]|a hole where water gets out|The bottle has a leak.
leaky|adj|with a hole that lets water out|a leaky bottle
learn|verb|to get new knowledge or skills|Learn new words.
learner|noun [C]|a person who is learning|English learners
least|adv|the smallest amount|at least six things
leave|verb|to go away from a place|You leave home tomorrow.
lend|verb|to give something to someone for a short time|Sawyer never lends his books.
length|noun [U]|how long something is|the length of the rope
less|det|a smaller amount of; used with uncountable nouns|less water
lesson|noun [C]|a time when you learn something|this lesson
let|verb|to allow|Let me help.
let's|verb|let us; used to suggest something|Let's go.
level|noun [C]|how good you are at something; a stage|This is Level 2.
liar|noun [C]|a person who says things that are not true|You're a great liar!
library|noun [C]|a place with books; a collection|the activity library
lie|verb|to say something that is not true|He lied about the rice.
life|noun [C/U]|the time you are alive; the way you live|Tell me about your secret life.
light|noun [U/C]|what comes from the sun or a lamp|a little light
lighter|noun [C]|a small thing that makes fire|Do you have a lighter?
like|verb|to enjoy; to think something is nice|I like coffee.
line|noun [C]|words someone says in a film; a row of words|Listen to the line.
link|noun [C]|a connection; a web address|Tap the link.
liquid|noun [U/C]|something like water that flows|Water is a liquid.
list|noun [C]|words written one after another|a shopping list
listen|verb|to pay attention to sounds|Listen to your teacher.
little|det|a little means some; little means not enough|a little water
live|verb|to have your home somewhere; to be alive|We live on an island.
loaf|noun [C]|a whole bread; plural: loaves|a loaf of bread
locke|name|a survivor on the island who hunts|Locke found a boar.
lonely|adj|sad because you are alone|I talk to the crabs when I feel lonely.
long|adj|big from one end to the other; lasting a lot of time|long hair
look|verb|to turn your eyes toward something|Look at the picture.
lose|verb|to not have something anymore|I lost my bag.
lot|noun|a lot of means a large amount or number|a lot of water
loud|adj|making a lot of noise|The kitchen is loud.
love|verb|to like very much|I love coffee.
lovely|adj|very nice|Have a lovely day.
low|adj|not high; almost gone|The water is low.
luck|noun [U]|good things that happen by chance|Good luck!
luggage|noun [U]|all the bags you take on a trip|a lot of luggage
lunch|noun [C/U]|the meal in the middle of the day|We're having lunch.
main|adj|most important|Always goes before the main verb.
make|verb|to create or produce something|Make a sentence.
maker|noun [C]|a person or thing that makes something|a coffee maker
makeup|noun [U]|colours you put on your face|some makeup
man|noun [C]|an adult male person; plural: men|a man on the beach
manager|noun [C]|a person in charge of others|Can I talk to the manager?
mango|noun [C]|a sweet yellow tropical fruit|I eat a mango every morning.
manners|noun (plural)|polite ways of behaving|good manners
many|det|a large number of; used with plural nouns|many bottles
map|noun [C]|a drawing of a place|a map of the island
march|noun [C]|a walk by many people to show they want something to change|He goes on marches.
mask|noun [C]|a cover for your face|a diving mask
mat|noun [C]|a small piece of thick cloth on the floor|a beach mat
match|noun [C]|a small stick that makes fire|a box of matches
mate|noun [C]|a friend; a classmate|Your mates answered.
material|noun [U/C]|what things are made of|strong material
maybe|adv|perhaps; possibly|Maybe six bottles.
me|pron|the person speaking|Help me.
meal|noun [C]|food you eat at one time, like lunch|a hot meal
mean|verb|to have a meaning; to want to say|What does it mean?
meaning|noun [C]|what a word or sentence means|Think has two meanings.
meat|noun [U]|food from animals|a piece of meat
medicine|noun [U/C]|something you take when you are sick|a little medicine
meet|verb|to see and talk to someone|Nice to meet you.
menu|noun [C]|a list of food in a restaurant|This menu is a crime.
message|noun [C]|words you send to someone|Read the message.
metal|noun [U]|a hard material like iron or silver|a piece of metal
microphone|noun [C]|a thing that records your voice|Allow the microphone.
middle|noun [C]|the centre; the part between the start and the end|I'm in the middle of a good book.
milk|noun [U]|a white drink from cows|some milk
mine|pron|belonging to me|Same in mine.
mini|adj|very small|a mini project
mini-game|noun [C]|a short, small game|Play the mini-game.
minus|prep|less; taking away|minus ten coins
minute|noun [C]|60 seconds|five minutes
mirror|noun [C]|glass where you see yourself|Use the mirror to signal.
miss|verb|to not catch or not see; to feel sad someone is gone|I miss my family.
mission|noun [C]|an important job|Your mission: find water.
mistake|noun [C]|something that is wrong|Find the mistake.
mmm|excl|a sound showing you like something|Mmm, tasty!
moment|noun [C]|a very short time; at the moment = now|What are you doing at the moment?
money|noun [U]|coins and notes you use to buy things|a lot of money
month|noun [C]|about four weeks|next month
more|det|a bigger amount or number|more water
morning|noun [C]|the first part of the day|this morning
most|det|the biggest amount or number|most people
mouse|noun [C]|a small animal; plural: mice|a mouse in the tent
move|noun [C]|one turn or action in a game|12 moves
movie|noun [C]|a film|I love movies.
much|det|a large amount of; used with uncountable nouns|much water
mug|noun [C]|a big cup with a handle|a mug of tea
music|noun [U]|sounds of songs and instruments|some music
must|verb|to have to; to be very sure|It must be the crab.
must've|verb|must have|I must've looked through 20 suitcases.
my|det|belonging to me|my bag
mystery|noun [C]|something you don't understand yet|a rice mystery
name|noun [C]|what someone or something is called|What's your name?
near|prep|close to|near the bag
nearly|adv|almost|nearly empty
need|verb|to must have something|We need water.
negative|noun [C]|(grammar) a sentence with not, don't or doesn't|She doesn't walk is a negative.
neighbor|noun [C]|a person who lives next to you (US spelling)|My neighbor is quiet.
neighbour|noun [C]|a person who lives next to you|Choose your tent neighbour.
net|noun [C]|material with holes, for catching fish|a fishing net
never|adv|not at any time|We never say waters.
new|adj|not old|new furniture
news|noun [U]|new information; takes a singular verb|The news is bad.
newspaper|noun [C]|printed pages with news|in the newspaper
next|adj|coming right after|the next picture
nice|adj|good, pleasant|Nice, but tell me more.
nickname|noun [C]|a funny or friendly name for someone|Kate doesn't like my nicknames.
night|noun [C]|the dark time|last night
no|det|not any|no water
no-count|adj|that you can't count; uncountable|a no-count word
nobody|pron|no person|Nobody knows why.
none|pron|not one; not any|None is left.
noon|noun [U]|12 o'clock in the middle of the day|I get up at noon.
nope|excl|informal: no|Nope, not me.
normal|adj|usual, ordinary|What do you do on a normal day?
normally|adv|usually|I normally get up at seven.
not|adv|used to make a sentence negative|It's not much.
note|noun [C]|a short piece of writing|a note about the rule
notebook|noun [C]|a book for writing in|my notebook
nothing|pron|not anything|We have nothing.
now|adv|at this time|Do it now.
number|noun [C]|a word like one, two, three; a quantity you count|a number of bottles
nut|noun [C]|a hard fruit with a shell|a bag of nuts
occasion|noun [C]|a special event or time|a special occasion
ocean|noun [C]|a very big sea|Ocean's full of fish.
odd|adj|different from the others; strange|the odd one out
of|prep|belonging to; made from; part of|a bottle of water
office|noun [C]|a room where people work|the supply office
officer|noun [C]|a police officer; a person in charge|Officer, help!
often|adv|many times|Water often comes in a bottle.
oh|excl|a sound showing surprise|Oh no!
oil|noun [U]|a thick liquid for cooking or engines|a little oil
ok|excl|okay; all right|OK, thanks.
okay|excl|all right; good enough|Okay. Thanks.
on|prep|touching the top of|on the beach
once|adv|one time|Choose once.
one|num|the number 1|one bottle
onion|noun [C]|a round vegetable with a strong taste|two onions
online|adj|on the internet|an online lesson
only|adv|no more than|Only a little is left.
open|verb|to make not closed|Open the board.
opinion|noun [C]|what you think about something|In my opinion…
or|conj|used between choices|water or juice
orange|noun [C]|a round orange fruit|an orange
order|noun [U/C]|the way things follow each other; a request for food|Put them in order.
other|adj|different; more of the same kind|the other picture
our|det|belonging to us|our camp
ours|pron|belonging to us|The rice is ours.
out|adv|away from the inside|Find the odd one out.
own|adj|belonging to you|your own words
pack|noun [C]|a set of things together|a language pack
page|noun [C]|one side of a sheet of paper; a screen of a website|This goes on the front page.
pair|noun [C]|two things that go together|a pair of gloves
palm|noun [C]|a tall tree with big leaves at the top|a palm tree
pan|noun [C]|a flat pot for cooking|a frying pan
paper|noun [U/C]|thin material for writing; a newspaper|a piece of paper
part|noun [C]|one piece of something bigger|my favourite part
partner|noun [C]|a person you do something with|Talk to your partner.
party|noun [C]|a meeting of friends for fun|a wonderful time at the party
pass|verb|to go past; to give to someone|Pass the salt.
passport|noun [C]|a travel document with your photo|my passport
past|noun|the time before now|in the past
pasta|noun [U]|Italian food made from flour|some pasta
patience|noun [U]|being able to wait calmly|a lot of patience
patient|noun [C]|a person who gets care from a doctor|Jack is seeing a patient.
pattern|noun [C]|a fixed way of putting words together|Try this pattern.
pause|verb|to stop for a short time|Pause the film here.
peace|noun [U]|a time or place that is calm and quiet|I need peace and quiet.
pen|noun [C]|a thing you write with, using ink|a pen and paper
pencil|noun [C]|a thing you write with, made of wood|a pencil
people|noun (plural)|men, women and children; always plural|47 people
pepper|noun [U]|a hot spice|salt and pepper
perfect|adj|with no mistakes; the best|Perfect!
perhaps|adv|maybe|Perhaps he took it.
person|noun [C]|one man, woman or child|one person
personal|adj|about you and your own life|Write something personal.
petrol|noun [U]|fuel for cars|no petrol
phone|noun [C]|a device for calling and messages|my phone
photo|noun [C]|a picture from a camera|a photo of the sign
phrase|noun [C]|a small group of words|useful phrases
pic|noun [C]|informal: a picture|Look at the pic.
pick|verb|to choose|Pick three things.
picture|noun [C]|a drawing or photo|Look at the picture.
piece|noun [C]|one part or bit of something|a piece of advice
pile|noun [C]|a lot of things one on top of another|a pile of suitcases
pill|noun [C]|a small medicine you swallow|a few pills
pillow|noun [C]|a soft thing for your head in bed|a pillow
pilot|noun [C]|a person who flies a plane|the rescue pilot
pinch|noun [C]|a very small amount you hold in your fingers|a pinch of salt
pizza|noun [C/U]|a flat bread with cheese and tomato|a slice of pizza
place|noun [C]|a space or area|a safe place
plan|noun [C]|what you have decided to do|I think it's a good plan.
plane|noun [C]|a vehicle that flies|The plane landed.
planning|noun [U]|deciding what to do before you do it|No planning: just write!
plaster|noun [C]|a small sticky cover for a cut|a plaster for my finger
plate|noun [C]|a flat dish for food|on my plate
play|verb|to start audio or video; to have fun in a game|Play the line.
please|adv|a polite word when you ask for something|Water, please.
plenty|pron|a lot; more than enough|plenty of water
plural|adj|more than one|a plural noun
plus|prep|and also; added to|plus ten coins
podcast|noun [C]|a recorded talk you listen to|your own podcast
point|noun [C]|a mark you win in a game|five points
police|noun (plural)|the people whose job is to stop crime; takes are|The police are coming.
polite|adj|kind and with good manners|Be polite.
politely|adv|in a polite way|Ask politely.
pool|noun [C]|a group of things to choose from; water to swim in|a word pool
possible|adj|that can happen or be true|a possible flatmate
poster|noun [C]|a big printed picture|Make a poster.
pot|noun [C]|a deep round container for cooking|a pot of rice
practice|noun [U/C]|doing something again to get better|five practices
practise|verb|to do something again to get better|Practise the words.
prefer|verb|to like one thing more than another|I prefer tea.
prepare|verb|to get ready|Prepare for the storm.
present|noun [C]|a gift|a birthday present
presentation|noun [C]|a talk that shows something new|a short presentation
press|verb|to push a button|Press Next.
pressure|noun [U]|a feeling of worry because you must do a lot|I understand pressure.
price|noun [C]|how much money something costs|a low price
problem|noun [C]|something that is wrong or difficult|What's the problem?
product|noun [C]|something that people sell|a useless product
production|noun [U]|making something; using language yourself|production practice
profile|noun [C]|a short description of a person|Write your tent-neighbour profile.
project|noun [C]|a piece of work you plan and do|a mini project
promise|verb|to say you will surely do something|Promise me less salt.
properly|adv|in the right way|Say it properly.
put|verb|to move something to a place|Put it in the bag.
pyjamas|noun (plural)|clothes you sleep in|my pyjamas
quantity|noun [C/U]|an amount or number|quantity words
question|noun [C]|what you ask|Answer the question.
quick|adj|fast|a quick game
quiet|adj|with little or no noise|Quiet, please. I'm thinking.
quirk|noun [C]|a strange little habit|Each survivor has a quirk.
quite|adv|a bit; very|not quite
quiz|noun [C]|a short test|The quiz has 12 questions.
quizmaster|noun [C]|the person who asks questions in a quiz|the quizmaster
race|verb|to compete to see who is fastest|They race crabs on the beach.
radio|noun [C]|a device for sending and hearing voices by air|The pilot is on the radio.
rain|noun [U]|water that falls from clouds|a lot of rain
rainwater|noun [U]|water from rain|some rainwater
rarely|adv|not often|I rarely eat meat.
rather|adv|would rather means would prefer|Would you rather…?
razor|noun [C]|a tool for cutting hair from your face|a razor
read|verb|to look at words and understand them|Read the clues.
ready|adj|prepared; able to start|Are you ready?
real|adj|true; not imagined|a real sign
real-life|adj|happening in the real world|real-life English
really|adv|very; in fact|Really?
reason|noun [C]|why something happens|Tap the reason.
recipe|noun [C]|instructions for cooking a dish|Hurley's recipe
recommend|verb|to say something is good to do|More is recommended.
record|verb|to save sound or pictures to play later|Tap to record.
red|adj|the colour of blood|red means wrong
reduce|verb|to make something smaller or less|Reduce the noise, please.
refuse|verb|to say no|The agent refused.
remember|verb|to keep in your mind|Remember the rule.
remove|verb|to take something away|Remove the wrong word.
repeat|verb|to say or do again|Repeat after me.
replace|verb|to put a new thing where an old thing was|Replace the mistake with the fix.
report|noun [C]|a written description of something|a short report
request|noun [C]|asking for something politely|a polite request
rescue|noun [C/U]|saving someone from danger|Rescue is on the way.
research|noun [U]|careful study to find facts|a lot of research
reset|verb|to start again from the beginning|Reset the lesson.
respect|verb|to think someone or something is good|I respect that.
rest|noun [U]|the part that is left; time to relax|the rest of the water
restaurant|noun [C]|a place where you buy and eat meals|the worst restaurant
result|noun [C]|what happens at the end|See your result.
return|verb|to go or give back|Return the rice.
review|noun [C]|a short text giving an opinion|a five-star review
rewrite|verb|to write again in a better way|Rewrite the sentence.
rice|noun [U]|small white grains you cook and eat|a bag of rice
right|adj|correct|That's right.
ring|noun [C]|jewellery you wear on your finger|a silver ring
rock|noun [U]|a type of loud music with guitars and drums|I love rock music.
roleplay|noun [C]|acting a situation to practise speaking|a short roleplay
room|noun [C/U]|a part of a house; free space|no room in the bag
rope|noun [C/U]|a thick string|a piece of rope
round|noun [C]|one part of a game|Round 2
routine|noun [C]|the things you usually do every day, in the same order|Tell me about your routine.
rule|noun [C]|what you must do; how grammar works|the first rule
run|verb|to move fast on your feet|Run!
safe|adj|not dangerous|I know which fruit is safe.
sale|noun [C]|selling something|for sale
salesman|noun [C]|a man whose job is selling|a salesman
salt|noun [U]|white stuff that makes food taste salty|a pinch of salt
same|adj|not different|the same bags
sand|noun [U]|tiny grains on the beach|hot sand
sandal|noun [C]|an open summer shoe|a pair of sandals
sandwich|noun [C]|bread with food between two pieces|a cheese sandwich
save|verb|to keep for later; to rescue|Everything is saved.
sawyer|name|a survivor on the island who likes to trade|Sawyer gave two bottles away.
say|verb|to speak words|Say it out loud.
saying|noun [C]|a short, well-known sentence|an old saying
scarf|noun [C]|cloth you wear around your neck|a warm scarf
schedule|noun [C]|a plan of times for things|Timetables and schedules use the present simple.
scissors|noun (plural)|a tool with two blades for cutting|The scissors are sharp.
score|noun [C]|the points you have|your score
screen|noun [C]|the flat part of a phone or computer|on the screen
screenshot|noun [C]|a picture of your screen|Send a screenshot.
scroll|verb|to move up or down on a screen|Scroll down.
second|adj|coming after the first|the second rule
secret|adj|that other people don't know about|Everybody has a secret life.
see|verb|to notice with your eyes|I see a crab.
seed|noun [C]|the small part of a plant that grows into a new one|a seed
seem|verb|to look or feel like something|It seems easy.
sell|verb|to give something for money|Sell it!
send|verb|to make a message go to someone|Send your answer.
sentence|noun [C]|a group of words with a subject and verb|a full sentence
sequence|noun [C]|things in a fixed order|a picture sequence
series|noun [C]|a TV show with many episodes|a TV series
settle|verb|to become calm or still|The page settles.
seven|number|the number 7|The water run starts at seven.
several|det|more than two but not many|several bottles
shampoo|noun [U]|liquid soap for your hair|a bottle of shampoo
share|verb|to give part of something to others|Share the water.
she|pron|a woman or girl already talked about|She has long hair.
shell|noun [C]|the hard outside of a sea animal or nut|a shell on the beach
shh|excl|a sound that tells someone to be quiet|Shh! Charlie is sleeping.
shirt|noun [C]|a piece of clothing for the top of your body|a clean shirt
shoe|noun [C]|what you wear on your foot|a pair of shoes
shop|noun [C]|a place where you buy things|far from any shops
short|adj|not long|Short answers are fine.
should|verb|used to say what is a good idea|You should drink water.
shout|verb|to say something very loudly|Don't shout at night.
show|verb|to let someone see something|Show me.
sick|adj|ill; not well|Claire is sick.
sign|noun [C]|a board with words that gives information|an airport sign
signal|verb|to send a message with light or movement|Signal the plane.
silence|noun [U]|no sound at all|I like silence.
silver|noun [U]|a shiny grey metal|a silver ring
simple|adj|easy; (grammar) present simple = I work, she works|Use the present simple.
sing|verb|to make music with your voice|Can you sing?
single|adj|only one|one single item
singular|adj|only one; not plural|News is singular.
sit|verb|to rest on a chair or the ground|Sit down.
six|num|the number 6|six things
size|noun [C]|how big something is|the size of my head
skip|verb|to not do something; to jump over it|Skip this one.
skirt|noun [C]|clothing for women that hangs from the waist|a long skirt
sleep|verb|to rest with your eyes closed|I can't sleep.
slice|noun [C]|a thin flat piece cut from something|a slice of pizza
slick|adj|clever and smooth, maybe too smooth|a slick salesman
slide|noun [C]|one page of a presentation|the next slide
slipper|noun [C]|a soft shoe for inside the house|a pair of slippers
slogan|noun [C]|a short, easy-to-remember sentence for a product|a funny slogan
small|adj|little; not big|a small amount
smart|adj|clever|That's smart.
smoke|noun [U]|the grey cloud from a fire|We can see your smoke.
snack|noun [C]|a small amount of food between meals|a quick snack
snore|verb|to make a loud noise through your nose when you sleep|Does Charlie snore?
snorer|noun [C]|a person who makes noise while sleeping|a loud snorer
so|conj|for that reason|It's liquid, so we can't count it.
soap|noun [U]|stuff you wash with|a bar of soap
sock|noun [C]|a cover for your foot, worn in a shoe|a pair of socks
solution|noun [C]|the answer to a problem|a good solution
solve|verb|to find the answer|Solve the case.
some|det|an amount or number of; not exact|some water · some bottles
somebody|pron|a person; someone|Somebody took the rice.
someone|pron|a person we don't know or name|Someone took the rice.
something|pron|a thing we don't know or name|Say something.
sometimes|adv|not always, but on some occasions|I sometimes read.
song|noun [C]|music with words|a few songs
soon|adv|in a short time from now|I'm going for a run soon.
sorry|adj|a word to say you feel bad about something|Sorry, I didn't hear.
sort|verb|to put things into groups|Sort the words.
sound|noun [C]|something you hear|a vowel sound
soup|noun [U]|a hot liquid food|too much salt in my soup
space|noun [U]|an empty area|no space in the bag
speak|verb|to say words|Speak slowly.
special|adj|different from usual|Fish is special.
species|noun [C]|a type of animal or plant|a new species
specific|adj|exact; one particular|a specific answer
speed|noun [U]|how fast something moves|a speed game
spend|verb|to use money or time|Spend 30 coins.
spider|noun [C]|a small animal with eight legs|too many spiders
spontaneous|adj|done without planning|a spontaneous answer
spoon|noun [C]|a tool for eating soup|a spoon of sugar
sport|noun [C/U]|games like football|I like sport.
spot|verb|to see or notice something|Spot the error.
stage|noun [C]|one part of a process|the next stage
star|noun [C]|a light in the night sky; a mark in a review|five stars
start|verb|to begin|Start the lesson.
state|noun [C]|(grammar) a verb about the mind or feelings, not an action|Know is a state.
station|noun [C]|a stop on a journey; a place for one activity|Station
stay|verb|to not leave|Only three things can stay.
steal|verb|to take something that is not yours|Who stole the rice?
step|noun [C]|one part of a process|the next step
still|adv|continuing until now|It's still raining.
stop|noun [C]|a place where you stop on a journey|Stop 3
storm|noun [C]|very bad weather with wind and rain|A storm is coming.
story|noun [C]|a description of events|Tell the story.
stuck|adj|not able to move or continue|I'm stuck.
study|verb|to learn about something|Study the rule.
stuff|noun [U]|things in general; a substance|the stuff in general
subject|noun [C]|(grammar) the person or thing that does the verb|The subject is he.
sugar|noun [U]|white sweet stuff in food and drinks|a little sugar
suitcase|noun [C]|a big bag for clothes when you travel|20 suitcases
sun|noun [C]|the star that gives us light|hot sun
sunblock|noun [U]|cream that protects your skin from the sun|some sunblock
sunglasses|noun (plural)|dark glasses for sunny days|My sunglasses are here.
sunscreen|noun [U]|cream that protects your skin from the sun|a bottle of sunscreen
sunset|noun [U]|the time when the sun goes down|The meeting begins at sunset.
sunshine|noun [U]|the light and heat of the sun|I like sunshine.
supermarket|noun [C]|a big shop for food|at the supermarket
supply|noun [C]|things people need, kept ready to use|the supply office
sure|adj|certain|Are you sure?
survival|noun [U]|staying alive|a survival challenge
survivor|noun [C]|a person who is still alive after danger|the survivors
suspect|noun [C]|a person who may have done a crime|Ask each suspect.
sweater|noun [C]|a warm top made of wool|a warm sweater
swim|verb|to move through water using your arms and legs|I swim in the afternoon.
sydney|name|a big city in Australia|a flight from Sydney
t-shirt|noun [C]|a cotton shirt with short arms|two t-shirts
table|noun [C]|furniture with a flat top and legs|on the table
tablet|noun [C]|a small flat computer; a pill|my tablet
take|verb|to carry something with you|What will you take?
talk|verb|to speak to someone|Talk to Jack.
tap|verb|to touch a screen quickly|Tap the word.
tarp|noun [C]|a big waterproof cover|put up a tarp
task|noun [C]|a piece of work you must do|Your task
taste|verb|to have a flavour; to try food|It tastes good.
tea|noun [U]|a hot drink made from leaves|a cup of tea
teacher|noun [C]|a person who teaches|Your teacher
teaspoon|noun [C]|a small spoon|half a teaspoon of salt
tech|noun [U]|informal: technology|Tech news
tell|verb|to say something to someone|Tell me more.
ten|num|the number 10|ten coins
tent|noun [C]|a shelter made of cloth|a tent on the beach
terrible|adj|very bad|The news is terrible.
test|noun [C]|questions to check what you know|a short test
text|noun [U/C]|written words|Show the text.
than|conj|used to compare|fewer bottles than yesterday
thank|verb|to say you are happy about what someone did|Thank you for meeting me.
thanks|excl|thank you|Thanks!
that|det|the one there; used to point|That's right.
that's|pron|that is|That's bad news.
the|det|used before a noun when we know which one|the water
their|det|belonging to them|their camp
them|pron|people or things already talked about|Give them water.
then|adv|after that|Then, we ate.
there|adv|in that place; there is/are says something exists|There is no water.
there's|pron|there is; there has|There's only a little water.
these|det|plural of this|these bottles
they|pron|people or things already talked about|They need water.
thing|noun [C]|an object; something|three things
think|verb|to have an idea or opinion|I think so.
third|adj|coming after the second|the third line
thirsty|adj|wanting to drink|I'm thirsty.
this|det|the one here|this bottle
those|det|plural of that|those pills
three|num|the number 3|three days
through|prep|from one side to the other; looking at everything in|go through the luggage
thus|adv|so; because of this|Thus, no -s.
ticket|noun [C]|a paper that lets you travel or enter|a plane ticket
tidy|adj|clean and in order|My tent is very tidy.
tight|adj|fitting very closely|tight jeans
tile|noun [C]|a small square with a word on it|Tap the tiles in order.
time|noun [U/C]|minutes, hours, days; an occasion|How much time? · a good time
timetable|noun [C]|a list of times when buses, trains, classes etc. happen|Hurley writes a timetable for the camp.
tin|noun [C]|a metal container for food|a tin of beans
tiny|adj|very small|tiny footprints
tip|noun [C]|a useful piece of advice|a quick tip
tired|adj|needing rest|I'm a bit tired.
tissue|noun [C]|a soft paper for your nose|a box of tissues
title|noun [C]|the name of a book, film, song or episode|The title is "Habits, needs and timetables".
to|prep|toward a place or person|Give it to me.
today|adv|on this day|today's lesson
together|adv|with each other|all of it together
tomorrow|adv|the day after today|tomorrow morning
tonight|adv|this evening or night|before tonight
too|adv|more than you want; also|too much salt · me too
tooth|noun [C]|one of the white things in your mouth; plural: teeth|my teeth
toothbrush|noun [C]|a small brush for your teeth|a toothbrush
toothpaste|noun [U]|the paste you clean your teeth with|a tube of toothpaste
topic|noun [C]|the subject you talk about|Choose a topic.
torch|noun [C]|a small light you hold (flashlight)|Bring a torch.
towel|noun [C]|a cloth for drying yourself|a beach towel
trade|verb|to give something and get something back|Let's trade.
traffic|noun [U]|cars and buses on the road|heavy traffic
train|noun [C]|a line of carriages on a railway|The train leaves at nine.
trap|noun [C]|something that catches you by surprise|trap words
trash|noun [U]|things you throw away|It's trash.
travel|verb|to go from place to place|I love to travel.
treasure|noun [U/C]|gold and valuable things|hidden treasure
tree|noun [C]|a tall plant with a wooden trunk|a palm tree
trip|noun [C]|a journey to a place and back|a three-day trip
trouble|noun [U]|problems|We're in trouble!
trousers|noun (plural)|clothing for your legs; always plural|My trousers are wet.
trust|verb|to believe someone is honest|I trusted that crab.
truth|noun [C/U]|what is true|Two truths and a lie.
try|verb|to attempt to do something|Try again.
turn|noun [C]|the time when you play or speak|Your turn
tv|noun [C/U]|television|a TV show
twenty|num|the number 20|twenty suitcases
twice|adv|two times|twice a day
two|num|the number 2|two bottles
type|verb|to write with keys|Type your answer.
uh-huh|excl|informal: yes|Uh-huh. Go on.
umbrella|noun [C]|a thing you hold over you in the rain|an umbrella
uncountable|adj|that you can't count, like water|Water is uncountable.
understand|verb|to know what something means|I understand.
undo|verb|to take back the last action|Undo
unit|noun [C]|a word that helps you count, like bottle or piece|a unit + of
unless|conj|except if|Don't go unless it's safe.
unlock|verb|to open with a key; to make available|Unlock the next line.
until|prep|up to a time|I play until three in the morning.
up|adv|toward a higher place|up in the valley
update|verb|to add the newest information|The tent map is updated.
us|pron|the speaker and others|Help us!
use|verb|to do something with a thing|Use a unit.
useful|adj|helping you do something|a useful word
useless|adj|of no use|a useless product
usually|adv|most of the time|I usually get up at seven.
valley|noun [C]|low land between hills|up in the valley
value|noun [U]|how much something is worth|Water has no value.
verb|noun [C]|a word for an action, like eat or go|a verb
very|adv|more than usual|very tired
video|noun [C]|moving pictures you can watch|a short video
visible|adj|able to be seen|visible from the plane
visit|verb|to go to see a person or place|Visit the camp.
voice|noun [C]|the sound you make when you speak|your teacher's voice
vowel|noun [C]|the letters a, e, i, o, u or their sounds|a vowel sound
wait|verb|to stay until something happens|Wait for the plane.
walk|verb|to move on foot|He walked past the bag.
wallet|noun [C]|a small case for money and cards|my wallet
want|verb|to wish to have something|I want water.
warm|adj|a little hot; warm-up = activity to get ready|The water is warm.
warm-up|noun [C]|an easy activity at the start|Warm-up
waste|verb|to use badly or more than needed|Don't waste water.
watch|verb|to look at something for a time|Watch the clip.
water|noun [U]|the clear liquid we drink; a water = a glass or bottle|some water
wave|noun [C]|a line of moving water in the sea|big waves
way|noun [C]|how you do something; a road|on the way
we|pron|the speaker and others|We need water.
we'll|pron|we will|We'll use less salt.
we're|pron|we are|We're lost.
we've|pron|we have|We've got a lot of luggage.
weak|adj|not strong|I feel weak.
wear|verb|to have clothes on your body|Wear a hat.
weather|noun [U]|rain, sun, wind and so on|bad weather
week|noun [C]|seven days|next week
weekday|noun [C]|Monday to Friday|What do you do on a normal weekday?
weekend|noun [C]|Saturday and Sunday|Do you cook at the weekend?
weird|adj|strange|That sounded weird.
welcome|excl|a word to greet someone|Welcome to the show!
well|adv|in a good way|Well done!
what|pron|used to ask about a thing|What do you need?
when|adv|at what time|When did it happen?
where|adv|in what place|Where is the water?
whether|conj|if (used for two choices)|Whether it needs it or not.
which|det|used to ask about one from a group|Which one is different?
while|conj|during the time that|while you wait
whisperer|noun [C]|(funny) a person who can calm an animal by talking softly|He's a boar whisperer.
whistle|noun [C]|a small thing you blow to make a loud sound|Blow the whistle.
who|pron|what person|Who took the rice?
whole|adj|all of something|the whole bag
whose|det|belonging to which person|Whose bag is this?
why|adv|for what reason|Why this order?
wifi|noun [U]|a way to connect to the internet without wires|no wifi
will|verb|used to talk about the future|I will help.
win|verb|to be the best in a game|You win!
window|noun [C]|glass in a wall that you look through|open the window
with|prep|together; having|coffee with milk
without|prep|not having|without water
woman|noun [C]|an adult female person; plural: women|a woman
won't|verb|will not|I won't waste water.
wonderful|adj|very good|a wonderful time
wood|noun [U]|the hard stuff trees are made of|some wood
word|noun [C]|a unit of language you say or write|trap words
work|noun [U]|a job; things you do|a lot of work
world|noun [C]|the earth and everyone on it|the worst in the world
worry|verb|to feel afraid something bad will happen|Don't worry.
would|verb|used for polite requests and wishes|I would like water.
wouldn't|verb|would not|It wouldn't be enough.
wow|excl|a word showing surprise|Wow!
wrap|verb|to put paper or cloth around something|Wrap the gift.
write|verb|to make words with a pen or keys|Write one sentence.
wrong|adj|not correct|That's wrong.
yeah|excl|yes (informal)|Yeah, I know.
year|noun [C]|twelve months|this year
yes|excl|a word to agree or say it is true|Yes, it's the same.
yesterday|adv|the day before today|three bottles yesterday
you|pron|the person you are talking to|Can you hear me?
you'll|pron|you will|You'll be far from shops.
you're|pron|you are|You're right.
you've|pron|you have|You've got no water.
your|det|belonging to you|your bag
yours|pron|belonging to you|Is this bag yours?`;
const D={};RAW.split("\n").forEach(l=>{const p=l.split("|");if(p.length===4)D[p[0]]={w:p[0],p:p[1],d:p[2],e:p[3]}});
const IRR={children:"child",childs:"child",men:"man",women:"woman",feet:"foot",teeth:"tooth",mice:"mouse",loaves:"loaf",loafs:"loaf",knives:"knife",
 went:"go",gone:"go",goes:"go",gave:"give",given:"give",took:"take",taken:"take",ate:"eat",eaten:"eat",saw:"see",seen:"see",found:"find",got:"get",gotten:"get",made:"make",
 said:"say",says:"say",thought:"think",bought:"buy",came:"come",left:"leave",lost:"lose",knew:"know",known:"know",sold:"sell",sent:"send",spent:"spend",was:"be",were:"be",is:"be",are:"be",am:"be",been:"be",being:"be",
 had:"have",has:"have",did:"do",does:"do",done:"do",better:"good",best:"good",worse:"bad",worst:"bad",caught:"catch",written:"write",wrote:"write",hid:"hide",hidden:"hide",
 stole:"steal",stolen:"steal",understood:"understand",chose:"choose",chosen:"choose",heard:"hear",kept:"keep",felt:"feel",held:"hold",meant:"mean",met:"meet",paid:"pay",
 ran:"run",sat:"sit",slept:"sleep",spoke:"speak",spoken:"speak",told:"tell",won:"win",wore:"wear",worn:"wear",built:"build",brought:"bring",drank:"drink",drunk:"drink",
 cut:"cut",shown:"show",showed:"show",put:"put",let:"let",read:"read",peoples:"people",fishes:"fish",fishs:"fish",waters:"water",advices:"advice",informations:"information",luggages:"luggage",
 furnitures:"furniture",equipments:"equipment",newses:"news",baggages:"baggage",homeworks:"homework",breads:"bread",rices:"rice",milks:"milk",salts:"salt",
 an:"an",lots:"lot",kilos:"kilo",cannot:"can't",wanna:"want",gotta:"get",bigger:"big",biggest:"big",smaller:"small",smallest:"small",easier:"easy",harder:"harder",
 fewest:"fewer",least:"least",more:"more",most:"most",less:"less",worse:"bad",hers:"hers",ours:"ours",yours:"yours",its:"its",this:"this",his:"his",us:"us",
 clothes:"clothes",news:"news",glasses:"glasses",jeans:"jeans",trousers:"trousers",scissors:"scissors",pyjamas:"pyjamas",sunglasses:"sunglasses",headphones:"headphones",
 species:"species",series:"series",always:"always",perhaps:"perhaps",thus:"thus",unless:"unless",yes:"yes",bus:"bus",gas:"gas",plus:"plus",minus:"minus",
 manners:"manners",thanks:"thanks",cheers:"cheers",police:"police",cooking:"cook",evening:"night",morning:"morning",nothing:"nothing",something:"something",everything:"everything"};
function lookup(raw){if(!raw)return null;let w=raw.toLowerCase().replace(/[’‘]/g,"'").replace(/^[^a-z]+|[^a-z]+$/g,"");if(!w)return null;
 const tryW=x=>x&&D[x]?D[x]:null;let r=tryW(w)||tryW(IRR[w]);if(r)return r;
 if(/'s$/.test(w)){r=lookup(w.slice(0,-2));if(r)return r}
 if(/s'$/.test(w)){r=lookup(w.slice(0,-1));if(r)return r}
 const C=[];const L=w.length;
 if(/ies$/.test(w))C.push(w.slice(0,-3)+"y");
 if(/(ches|shes|xes|sses|zes|oes)$/.test(w))C.push(w.slice(0,-2));
 if(/ves$/.test(w))C.push(w.slice(0,-3)+"f",w.slice(0,-3)+"fe");
 if(/s$/.test(w)&&!/ss$/.test(w))C.push(w.slice(0,-1));
 if(/ied$/.test(w))C.push(w.slice(0,-3)+"y");
 if(/ed$/.test(w)){C.push(w.slice(0,-1),w.slice(0,-2));if(/([b-df-hj-np-tv-z])\1ed$/.test(w))C.push(w.slice(0,-3))}
 if(/ing$/.test(w)&&L>4){C.push(w.slice(0,-3)+"e",w.slice(0,-3));if(/([b-df-hj-np-tv-z])\1ing$/.test(w))C.push(w.slice(0,-4))}
 if(/er$/.test(w))C.push(w.slice(0,-2),w.slice(0,-1));
 if(/est$/.test(w))C.push(w.slice(0,-3),w.slice(0,-2));
 if(/ly$/.test(w))C.push(w.slice(0,-2));
 for(const c of C){r=tryW(c)||tryW(IRR[c]);if(r)return r}
 return null}
// ---- find the word under a point ----
const WRE=/[A-Za-z]+(?:['’-][A-Za-z]+)*/g;
function inRect(R,x,y,pad){return x>=R.left-pad&&x<=R.right+pad&&y>=R.top-pad&&y<=R.bottom+pad}
function wordAt(x,y){const el=document.elementFromPoint(x,y);if(!el||el.closest("input,textarea,select,.dpop,.zoom"))return null;
 const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n,best=null;
 while((n=walker.nextNode())){const t=n.nodeValue;if(!/[A-Za-z]/.test(t))continue;WRE.lastIndex=0;let m;
  while((m=WRE.exec(t))){const rg=document.createRange();rg.setStart(n,m.index);rg.setEnd(n,m.index+m[0].length);
   for(const R of rg.getClientRects()){if(inRect(R,x,y,3)){best={text:m[0],rect:R,node:n,i:m.index};break}}if(best)break}if(best)break}
 if(!best)return null;
 // hyphen/apostrophe compound not in the glossary: use the part under the finger
 if(!lookup(best.text)&&/[-]/.test(best.text)){const parts=best.text.split("-");let off=best.i;for(const p of parts){const rg=document.createRange();rg.setStart(best.node,off);rg.setEnd(best.node,off+p.length);const R=rg.getBoundingClientRect();if(inRect(R,x,y,3))return {text:p,rect:R};off+=p.length+1}}
 return best}
// ---- popup ----
let pop=null,swallow=0;
function close(){if(pop){pop.remove();pop=null}}
function show(hit){close();const e=lookup(hit.text);pop=document.createElement("div");pop.className="dpop";pop.setAttribute("role","dialog");
 const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
 pop.innerHTML=e?`<div class="dw"><b>${esc(e.w)}</b> <i>${esc(e.p)}</i></div><div class="dd">${esc(e.d)}</div><div class="de">${esc(e.e)}</div>`
  :`<div class="dw"><b>${esc(hit.text.toLowerCase())}</b></div><div class="dd dn">No definition yet.</div>`;
 document.body.appendChild(pop);const R=hit.rect,W=innerWidth,H=innerHeight,pw=pop.offsetWidth,ph=pop.offsetHeight;
 let left=Math.min(Math.max(8,R.left+R.width/2-pw/2),W-pw-8);let top=R.top-ph-10;let below=false;if(top<8){top=R.bottom+10;below=true}if(top+ph>H-8)top=Math.max(8,H-ph-8);
 pop.style.left=left+"px";pop.style.top=top+"px";pop.classList.toggle("below",below);
 const ar=Math.min(Math.max(14,R.left+R.width/2-left),pw-14);pop.style.setProperty("--ax",ar+"px");
 const word=window.getSelection&&window.getSelection();if(word)word.removeAllRanges()}
function attach(root){root=root||document;
 let timer=null,sx=0,sy=0,fired=false;
 // any press while the popup is open just closes it (and does nothing else)
 const closer=ev=>{if(!pop)return;if(ev.target.closest&&ev.target.closest(".dpop")&&ev.type!=="touchstart"&&ev.type!=="mousedown")return;close();swallow=Date.now();ev.stopPropagation();if(ev.cancelable&&ev.type!=="touchstart")ev.preventDefault()};
 document.addEventListener("touchstart",closer,{capture:true,passive:true});document.addEventListener("mousedown",e=>{if(e.button===0)closer(e)},true);
 document.addEventListener("click",ev=>{if(swallow&&Date.now()-swallow<700){swallow=0;ev.preventDefault();ev.stopPropagation()}},true);
 // touch: long-press
 root.addEventListener("touchstart",ev=>{if(swallow&&Date.now()-swallow<50)return;if(ev.touches.length!==1)return;const t=ev.touches[0];sx=t.clientX;sy=t.clientY;fired=false;clearTimeout(timer);
  timer=setTimeout(()=>{const hit=wordAt(sx,sy);if(hit){fired=true;show(hit);if(navigator.vibrate)try{navigator.vibrate(10)}catch(e){}}},450)},{passive:true});
 root.addEventListener("touchmove",ev=>{const t=ev.touches[0];if(Math.abs(t.clientX-sx)>10||Math.abs(t.clientY-sy)>10)clearTimeout(timer)},{passive:true});
 root.addEventListener("touchend",ev=>{clearTimeout(timer);if(fired){fired=false;swallow=Date.now();if(ev.cancelable)ev.preventDefault()}},{passive:false});
 root.addEventListener("touchcancel",()=>clearTimeout(timer));
 // desktop: right-click (also Android long-press contextmenu)
 root.addEventListener("contextmenu",ev=>{if(ev.target.closest&&ev.target.closest("input,textarea"))return;ev.preventDefault();if(pop&&fired)return;const hit=wordAt(ev.clientX,ev.clientY);if(hit)show(hit)});
 addEventListener("resize",close);document.addEventListener("scroll",close,true)}
window.StationDict={lookup,attach,close,D};
})();
