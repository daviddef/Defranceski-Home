/* The game's name, the six worlds, and every word. Edit freely.
   Words: "do(ph)in | sentence with ___". Brackets mark the tricky part.
   Beats: letter characters, then what happens. Moods after ":" are hat, zz, shh, crown, ghost, mad, heart.
   ORDER, near the end, says which levels belong to Year 1, Year 2 and Year 3, and in which order. */
const NAME='Sssspellbound';
const WORLDS=[
{n:'Hatchling Beach',term:'Year 1 refresh',sky:'#ffe9b0',mid:'#26b7c4',deep:'#0b6673',ink:'#073b44'},
{n:'Tangle Jungle',term:'Year 2, term 1',sky:'#c9ee6b',mid:'#35ae5c',deep:'#0c5a3c',ink:'#0b3324'},
{n:'Sizzle Desert',term:'Year 2, term 2',sky:'#ffd65c',mid:'#f58a2c',deep:'#a53a10',ink:'#4a1604'},
{n:'Frostbite Bay',term:'Year 2, term 3',sky:'#c4f1ff',mid:'#3fa7e4',deep:'#0d4c8c',ink:'#07294d'},
{n:'Midnight Castle',term:'Year 2, term 4',sky:'#ffb3c8',mid:'#5a4fb8',deep:'#262063',ink:'#1b1648'},
{n:'Comet Galaxy',term:'Year 3 ready',sky:'#c9c2ff',mid:'#3b3f9e',deep:'#191b52',ink:'#15164a'}];
const GRADE2=[
{k:'a_e',t:'The magic e',boss:'Grumblecake',chant:'Magic e, quiet as can be, makes the vowel shout its name for me!',
beats:[['c a p','The vowel in cap makes a short little sound. It is a bit shy.'],['c a p e:hat','Along comes magic e. It says nothing at all. It just waves its wand.'],['c a:crown p e:zz','ZAP! The vowel shouts its own name: A! Now cap is cape. Then e goes quiet.']],
q:['Which one says kite?','kite','kit'],fakes:['ai','ee','oa'],words:`sh(a)p(e) | A square is a ___ with four sides.
sm(i)l(e) | Say cheese and ___ for the photo.
st(o)n(e) | He threw a ___ into the pond.
fl(u)t(e) | She plays a tune on her ___.
pl(a)n(e) | The ___ landed at the airport.
pr(i)z(e) | I won first ___ in the race.
gl(o)b(e) | Spin the ___ to find Australia.
br(a)v(e) | The ___ knight fought the dragon.
wh(i)l(e) | Dad sang ___ he cooked dinner.
al(o)n(e) | The lost puppy was all ___.`},
{k:'ai ay',t:'Middle ai, end ay',boss:'Snailzilla',chant:'ai in the middle, ay at the end. Y loves to wave goodbye, my friend!',
beats:[['a i','A and I are best mates. They squash into the middle of words, like rain.'],['a i:mad','But I is scared of the edge! It will not stand at the end of a word.'],['a y:crown','So Y takes over at the end and waves goodbye: play, day, stay!']],
q:['Where does ay like to be?','At the end','In the middle'],fakes:['a','ee','ey'],words:`r(ai)n | Take a coat, it might ___.
tr(ai)n | The ___ stopped at the station.
p(ai)nt | We can ___ a picture with brushes.
sn(ai)l | A ___ carries its shell on its back.
ch(ai)n | My bike ___ fell off.
pl(ay) | Let's go outside and ___.
str(ay) | We found a ___ cat with no home.
tod(ay) | It is my birthday ___!
alw(ay)s | I ___ brush my teeth before bed.
spr(ay) | Do not ___ me with the hose!`},
{k:'ee ea',t:'The two e twins',boss:'Queen Screech',chant:'Two vowels go walking, the first does the talking!',
beats:[['e e','Two E twins hold hands and squeal: eee! You hear them in sleep.'],['e a:shh','Sometimes A borrows a hand. A stays quiet and E still squeals: beach!'],['e e e a','They sound the same, so make a picture: feet has two E toes, and you eat with ea in your meal.']],
q:['Which one do you do with food?','eat','eet'],fakes:['ey','ie','e'],words:`sl(ee)p | I ___ in a cosy bed.
qu(ee)n | The ___ wore a gold crown.
str(ee)t | Look both ways before you cross the ___.
ch(ee)k | Nan kissed me on the ___.
wh(ee)l | The bike has a flat front ___.
b(ea)ch | We built a sandcastle at the ___.
dr(ea)m | I had a funny ___ last night.
t(ea)cher | My ___ reads us a story.
cl(ea)n | Please ___ your messy room.
l(ea)f | A ___ fell from the tree.`},
{k:'oa ow',t:'The boat in the snow',boss:'Toadlord',chant:'oa goes in the middle of the boat. ow blows at the end like snow!',
beats:[['o a:shh','O and A sail in the middle of a word: boat, coat, float. O does all the talking.'],['o w','At the end of a word the wind blows in. O and W say oh: snow, grow!'],['o:crown w:shh','Careful! ow can also say ow, like in cow. Say the word and listen.']],
q:['Which one falls from a cold sky?','snow','snoa'],fakes:['o','oe','aw'],words:`b(oa)t | We sailed the ___ on the lake.
fl(oa)t | A leaf can ___ on water.
t(oa)st | I like jam on my ___.
c(oa)ch | The ___ taught us to kick the ball.
s(oa)p | Wash your hands with ___.
sn(ow) | We made a man out of ___.
gr(ow) | Plants need water to ___.
yell(ow) | A banana is ___.
wind(ow) | Look out the ___ at the rain.
pill(ow) | I rest my head on a ___.`},
{k:'igh',t:'Three letters, one sound',boss:'Frightbulb',chant:'I Got Home at night! i, g, h, hold on tight!',
beats:[['i g h','I is scared of the dark, so G and H come along to hold its hands.'],['i:crown g:shh h:shh','G and H never make a peep. Only I speaks up: night, light, bright!'],['y:crown','At the end of a short word, brave Y does it alone: cry, sky, why.']],
q:['How many sounds does igh make?','Just one','Three'],fakes:['ie','i','ite'],words:`n(igh)t | The stars come out at ___.
l(igh)t | Turn on the ___, it is dark.
br(igh)t | The sun is very ___.
fr(igh)t | The spider gave me a ___.
h(igh) | The kite flew up ___ in the sky.
cr(y) | Babies ___ when they are hungry.
sk(y) | The ___ is blue today.
wh(y) | Tell me ___ you are sad.
repl(y) | She asked me, but I did not ___.
fl(y) | Birds can ___ with their wings.`},
{k:'ck tch',t:'The bodyguards',boss:'Itchy Ditch',chant:'Short vowel, stand back! Here come tch and ck!',
beats:[['a:zz','Short vowels like the a in back are tiny and a bit wobbly.'],['a c:mad k:mad','They need bodyguards! After a short vowel, k brings c along: duck, clock, rocket.'],['a t:mad c h','And ch brings a t: catch, witch, kitchen. T stands in front to guard the vowel.']],
q:['Which one tells the time?','clock','clok'],fakes:['k','ch','c'],words:`tru(ck) | A big ___ took the bins away.
clo(ck) | The ___ on the wall goes tick tock.
chi(ck)en | The ___ laid an egg.
ro(ck)et | The ___ zoomed to the moon.
po(ck)et | I keep a shell in my ___.
ma(tch) | These two socks do not ___.
ca(tch) | Throw the ball and I will ___ it.
wi(tch) | The ___ flew on a broomstick.
ki(tch)en | We cook dinner in the ___.
stre(tch) | Cats ___ when they wake up.`},
{k:'ge dge',t:'J hates being last',boss:'Fudge Judge',chant:'J will never end a word, so ge and dge take the third!',
beats:[['j:mad','J has a rule. "I will NEVER stand at the end of an English word!"'],['g e:hat','So G does J\'s voice, and E sits behind to make it soft: huge, stage, change.'],['a d:mad g e','If there is a tiny short vowel in front, D joins as a bodyguard: badge, bridge, fudge.']],
q:['Which one can you walk over?','bridge','brij'],fakes:['j','g','je'],words:`ba(dge) | The police officer wore a shiny ___.
e(dge) | Do not stand near the ___ of the cliff.
bri(dge) | We walked over the ___ to cross the river.
fu(dge) | The chocolate ___ was sweet and sticky.
he(dge) | Grandpa trims the green ___ in the garden.
ju(dge) | The ___ gave the cake first prize.
hu(ge) | An elephant is ___.
sta(ge) | We sang on the ___ at school.
chan(ge) | I need to ___ into dry clothes.
villa(ge) | Ten families live in the tiny ___.`},
{k:'soft c',t:'When c goes sssoft',boss:'Circus Cy',chant:'If c sees e, i or y, it goes sss like a snake sliding by!',
beats:[['c:mad','C is tough. It says kuh, like in cat and cup.'],['c e i y','But when E, I or Y stands right behind it, C goes all soft and shy.'],['c:shh e','It hisses like Sssid! sss: city, race, fancy.']],
q:['What does c say in city?','sss','kuh'],fakes:['s','k','ss'],words:`(c)ity | Lots of tall buildings are in the ___.
(c)ircle | A ___ is a round shape.
i(c)e | Put some ___ in my cold drink.
ra(c)e | I ran my fastest in the ___.
dan(c)e | We ___ when the music plays.
pen(c)il | I write with a sharp ___.
fan(c)y | She wore a ___ dress to the party.
spa(c)e | The astronaut flew into ___.
(c)ircus | We saw a clown at the ___.
jui(c)e | I drink orange ___.`},
{k:'ph',t:'The ph phone call',boss:'The Phantom Pharaoh',chant:'P and H on the phone all day, "fff fff fff" is all they say!',
beats:[['p:mad h','P pops: puh! H puffs: huh! Together on the phone they are far too noisy.'],['p:shh h:shh','"Shhh!" So they whisper with their teeth on their lips: fff. Try it!'],['p:crown h:crown','They came from Greece long, long ago. Lots of ph words did: photo, dolphin, elephant.']],
q:['What do p and h say together?','fff','puh-huh'],fakes:['f','ff','v'],words:`(ph)one | Call me on the ___.
(ph)oto | Smile while I take a ___.
gra(ph) | We drew a bar ___ in maths.
dol(ph)in | The ___ jumped out of the sea.
tro(ph)y | The winner held up the gold ___.
al(ph)abet | There are 26 letters in the ___.
ele(ph)ant | An ___ has a long trunk.
ne(ph)ew | My brother's son is my ___.
(ph)antom | A spooky ___ floated in the castle.
micro(ph)one | Sing into the ___.`},
{k:'wh',t:'The windy wh',boss:'Whiskerwhack',chant:'What? When? Where? Why? Wh words ask as they whoosh on by!',
beats:[['h:hat w','A thousand years ago these words began hw. People blew out a puff of air: hwat!'],['w h:shh','Then H and W swapped places, and H got quieter and quieter.'],['w:crown h:zz','Now most of us only hear W. But H is still there in the question words: what, when, where, which.']],
q:['Which one asks about a place?','where','were'],fakes:['w','hw','h'],words:`(wh)at | Tell me ___ you would like to eat.
(wh)en | Tell me ___ you are ready.
(wh)ere | I can't find ___ I left my hat.
(wh)ich | I can't choose ___ one to buy.
(wh)ite | Snow is ___.
(wh)ale | A blue ___ is the biggest animal.
(wh)isper | Talk softly and ___ in my ear.
(wh)istle | The referee blew the ___.
(wh)eat | Flour is made from ___.
(wh)iskers | The cat has long ___ on its face.`},
{k:'kn gn',t:'The sleepy knight',boss:'Sir Gnaw-a-lot',chant:'K and G are fast asleep. N is up, but they won\'t peep!',
beats:[['k:crown n','Long ago people really said the k: kuh-nee, kuh-night! It was hard work.'],['k:zz n','K got so tired that it fell asleep. Nobody woke it up, so it is still in the spelling.'],['g:zz n','G dozed off too, next to the garden gnome. Tiptoe past: gnat, gnaw, gnome.']],
q:['What do you hear first in knee?','nnn','kuh'],fakes:['n','k','nn'],words:`(kn)ee | I fell over and hurt my ___.
(kn)ife | Cut the bread with a ___.
(kn)ight | The ___ wore shiny armour.
(kn)ock | Please ___ on the door.
(kn)ot | Tie a ___ in the rope.
(kn)eel | I ___ down to tie my shoe.
(kn)it | Nan can ___ a woolly jumper.
(gn)ome | A garden ___ has a pointy red hat.
(gn)at | A tiny ___ buzzed near my nose.
(gn)aw | Dogs like to ___ on bones.`},
{k:'wr mb',t:'The silent spies',boss:'Wrigglethumb',chant:'W hides before the r. B hides after m. Shhh, don\'t tell on them!',
beats:[['w:shh r','W is a spy. It hides in front of R and makes no sound: write, wrong, wrap.'],['m b:shh','B is a spy too. It hides behind M at the end: lamb, climb, comb.'],['w:ghost r m b:ghost','To catch them, say it the silly way in your head: wuh-rite, lam-buh, clim-buh!']],
q:['Which spy hides in thumb?','b','w'],fakes:['r','m','rh'],words:`(wr)ite | I can ___ my name with a pencil.
(wr)ong | One answer was right and one was ___.
(wr)ap | Help me ___ the present in paper.
(wr)ist | I wear a watch on my ___.
(wr)iggle | Worms ___ in the dirt.
la(mb) | A baby sheep is a ___.
thu(mb) | I have four fingers and a ___.
cli(mb) | Koalas ___ up trees.
co(mb) | Use a ___ to tidy your hair.
cru(mb) | The mouse ate a ___ of bread.`},
{k:'-le',t:'The candle at the end',boss:'Gigglepuddle',chant:'L stands tall like a candle, and e is the little handle!',
beats:[['l e:shh','Say little. The end sounds like ul. But you will not find a u there!'],['l:crown e:zz','L stands tall like a candle. Quiet E curls up beside it like a handle.'],['p p l e','If the vowel is short, the letter before gets a twin: apple, bottle, puddle.']],
q:['How do most words end when you hear ul?','le','ul'],fakes:['el','ul','al'],words:`app(le) | I ate a crunchy red ___.
litt(le) | An ant is very ___.
bott(le) | Fill your drink ___ with water.
tab(le) | Put the plates on the ___.
pudd(le) | I jumped in a muddy ___.
jung(le) | Monkeys live in the ___.
midd(le) | The jam is in the ___ of the doughnut.
purp(le) | Mix red and blue to make ___.
turt(le) | A ___ has a hard shell.
gigg(le) | Funny jokes make me ___.`},
{k:'double',t:'Double trouble',boss:'Hoppity Slopp',chant:'Short vowel, one letter after? Double it up, or it\'s a disaster!',
beats:[['h o p','Hop has a short vowel and one letter after it. Now -ing wants to join.'],['h o:mad p i n g','Careful! With one p it says hoping. That is wishing, not jumping!'],['h o p:crown p:crown i n g','Call in the twin to guard the vowel. Hop, hopping. Run, running.']],
q:['Which one means jumping?','hopping','hoping'],fakes:['n','p','t'],words:`ru(nn)ing | She is ___ to catch the bus.
ho(pp)ing | The rabbit is ___ on the grass.
swi(mm)ing | We went ___ in the pool.
si(tt)ing | The cat is ___ on my chair.
sto(pp)ed | The car ___ at the red light.
cla(pp)ed | Everyone ___ at the end of the show.
bi(gg)est | The whale is the ___ animal of all.
ho(tt)est | It was the ___ day of summer.
wi(nn)er | The ___ got a medal.
su(nn)y | It is a warm, ___ day.`},
{k:'drop e',t:'E packs its bags',boss:'Shiny Slimer',chant:'When -ing comes in, e goes out the door!',
beats:[['m a k e','Make has a quiet e on the end, sitting in the last seat.'],['e:mad i n g','Here comes -ing. "That is my seat!" There is no room for two vowels.'],['m a k e:ghost i n g','So e packs its bags and leaves. Make, making. It goes for -ed, -er, -est and -y too.']],
q:['bake + ing makes...','baking','bakeing'],fakes:['e','ei','ee'],words:`mak(i)ng | We are ___ a card for Mum.
bak(i)ng | Dad is ___ a cake in the oven.
hop(i)ng | I am ___ for a puppy for my birthday.
rid(i)ng | She is ___ her bike.
smil(i)ng | The happy baby is ___.
tak(i)ng | I am ___ my dog for a walk.
shin(y) | The new coin is bright and ___.
nic(e)st | She is the ___ person I know.
danc(e)d | We ___ at the disco last night.
hik(e)d | We ___ up the mountain last week.`},
{k:'y to i',t:'Y puts on a disguise',boss:'Copycat Carrie',chant:'Y says bye and changes to i!',
beats:[['b a b y','Y loves being last. It feels very important there.'],['b a b y:mad e s','Then -es pushes in behind it. Y is not last any more, and it is not happy!'],['b a b i:hat e s','So Y puts on a disguise and turns into i: baby, babies. Cry, cried. Happy, happier.']],
q:['One puppy, two...','puppies','puppys'],fakes:['y','ey','ys'],words:`bab(i)es | The two ___ sleep in their cots.
fl(i)es | A bird ___ over the house.
cr(i)es | My baby sister ___ when she is tired.
pupp(i)es | Our dog had six ___.
stor(i)es | Read me two bedtime ___.
cr(i)ed | He ___ when he hurt his knee.
tr(i)ed | I ___ my best yesterday.
happ(i)er | I feel ___ today than yesterday.
funn(i)est | That is the ___ joke in the world.
carr(i)ed | Dad ___ me on his back.`},
{k:'wa wor',t:'Bossy w',boss:'Wartwash Worm',chant:'W is a bossy bird: a says o, and or says er, like in word!',
beats:[['w:crown a','W is so bossy that it changes the letters behind it.'],['w:crown a:mad','It makes a say o! We write want, but we say wont. Wash, watch, swan.'],['w:crown o:mad r:mad','It makes or say er! Word, work, world, worm.']],
q:['Which one lives in the dirt?','worm','werm'],fakes:['o','er','ir'],words:`w(a)sp | A ___ can sting you.
w(a)sh | ___ your muddy hands.
w(a)tch | We ___ a film on Friday night.
sw(a)n | A white ___ glided on the lake.
sw(a)p | Let's ___ lunches.
w(or)d | Can you spell this tricky ___?
w(or)k | Bees ___ hard to make honey.
w(or)ld | Our ___ is round like a ball.
w(or)m | The bird pulled a ___ from the dirt.
w(or)st | That was the ___ smell ever!`},
{k:'twins',t:'Same sound, two spellings',boss:'The Two-Headed Too',chant:'Look for the clue that hides inside: ear in hear, and here in there!',
beats:[['h e a:crown r:crown','Some words sound the same but look different. Each one hides a clue. You hear with your ear!'],['t h e:crown r:crown e:crown','Here, there and where are all places. And here hides inside there!'],['t o o:crown','Too has too many Os. It means as well, or too much. Two is the number, with a silent w.']],
q:['Which one do your ears do?','hear','here'],fakes:['ee','a','u'],words:`th(eir) | The children put on ___ hats.
th(ere) | Look over ___ by the tree!
h(ere) | Come ___ and sit next to me.
h(ear) | I can ___ music with my ears.
t(wo) | I have ___ eyes and one nose.
t(oo) | Can I come to the park ___?
w(o)n | Our team ___ the game five to nil.
(o)ne | I have two hands but only ___ nose.
s(o)n | The king had a ___ and a daughter.
s(u)n | The ___ is hot and bright.`},
{k:"n't",t:'The letter that got squashed',boss:"Can'tasaurus",chant:'Squash two words and mind the gap. The apostrophe fills it with a tiny tap!',
beats:[['d o n o t','Do and not are two words. People say them so fast that they crash together.'],['d o n o:ghost t',"POP! The o gets squashed out. Now there is a gap."],["d o n ':crown t","A little apostrophe jumps up to mark the spot where the letter was: don't!"]],
q:['What does the apostrophe show?','A letter is missing','The word is finished'],fakes:['o','e','u'],words:`do(n't) | Please ___ touch, it is hot!
ca(n't) | Fish ___ walk.
did(n't) | I ___ hear you, say it again.
is(n't) | The milk ___ cold, it is warm.
was(n't) | He ___ at school yesterday.
could(n't) | I ___ reach the top shelf.
it('s) | Look, ___ a rainbow!
we('re) | Hurry up, ___ late!
you('re) | I think ___ very kind.
they('re) | Leave the ducks alone, ___ sleeping.`},
{k:'heart',heart:1,t:'Heart words: rule breakers',boss:'Emperor Exception',chant:'Big Elephants Can Always Understand Small Elephants!',
beats:[['b:crown e c a u s e','Some words break every rule. For these you need a trick. Because: Big Elephants Can Always Understand Small Elephants!'],['f r i e n d','A friend is with you to the end. See the word end in friend?'],['l a:heart u:heart g:heart h:heart','Laugh is a wild one. Use the first letters: Laugh And U Get Happy!']],
q:['Which word hides inside friend?','end','and'],fakes:['e','or','u'],words:`s(ai)d | "Hello," ___ the frog.
bec(au)se | I am wet ___ it is raining.
p(eo)ple | Lots of ___ came to the show.
fr(ie)nd | My best ___ sits next to me.
c(oul)d | I wish I ___ fly.
l(augh) | That joke made me ___.
ag(ai)n | That was fun, let's do it ___!
w(a)ter | Fish live in ___.`}];
const GRADE1=[
{k:'sounds',t:'Stretch it out',boss:'Stretchy Fred',chant:'Stretch it like a snake, sound by sound, till every single letter is found!',
beats:[['f r o g','Every sound in a word wants its own letter. Nobody likes to be left out!'],['f r:mad o g','Some sounds stand so close that they hide. Say frog slowly. Can you hear the r?'],['n e s:crown t:crown','Check the end of the word too. In nest, s and t are both there: nesssst!']],
q:['What is the last sound in nest?','t','s'],fakes:['e','a','p'],words:`f(r)og | The green ___ jumped into the pond.
ha(n)d | Put up your ___ to ask a question.
ju(m)p | Can you ___ over the puddle?
ne(s)t | The bird has eggs in its ___.
s(w)im | Fish ___ in the sea.
mi(l)k | I pour ___ on my cereal.
f(l)ag | The ___ is flying on the pole.
d(r)um | Bang the ___ with a stick.
lo(s)t | I cannot find my hat, it is ___.
be(s)t | You are my ___ friend.`},
{k:'sh ch th',t:'Two letters, one sound',boss:'Chompy Shush',chant:'sh says quiet, ch says choo, th pokes its tongue at you!',
beats:[['s h','S and H are best friends. Together they make one new sound: shhh! Ship, fish.'],['c h','C and H are a little train: ch, ch, ch! Chip, much.'],['t h','T and H are cheeky. Poke your tongue out and blow: th! This, with.']],
q:['Which two say shhh?','sh','ch'],fakes:['s','c','t'],words:`fi(sh) | A ___ swims in the water.
(sh)ip | The big ___ sailed across the sea.
(sh)op | We buy milk at the ___.
(ch)ip | I ate one hot potato ___.
mu(ch) | Thank you very ___.
lun(ch) | I ate a sandwich for ___.
(th)is | Come and look at ___ bug on my hand.
wi(th) | Come ___ me to the park.
ri(ng) | She has a gold ___ on her finger.
so(ng) | We sang a happy ___.`},
{k:'ff ll ss',t:'Twins at the end',boss:'Buzz Fuzzball',chant:'Short word, short vowel, f, l, s or z? Double the end, as easy as can be!',
beats:[['h i l','Hill has one short vowel and one l. But l feels lonely at the end.'],['h i l:crown l:crown','So it brings its twin! Hill, bell, tell.'],['f f s s z z','F, S and Z bring their twins too: puff, kiss, buzz!']],
q:['Which letter brings a twin in kiss?','s','k'],fakes:['l','s','f'],words:`o(ff) | Please turn ___ the light.
hi(ll) | Jack and Jill went up the ___.
be(ll) | Ring the ___ on the door.
te(ll) | Please ___ me a story.
mi(ss) | I ___ you when you are away.
cla(ss) | There are twenty children in my ___.
ki(ss) | Mum gave me a goodnight ___.
gra(ss) | Cows eat green ___.
pu(ff) | A ___ of smoke came from the fire.
bu(zz) | Bees ___ around the flowers.`},
{k:'oo ar',t:'Owls and pirates',boss:'Captain Hoot',chant:'oo says the owl up in the tree. ar says the pirate out at sea!',
beats:[['o o','Two round eyes, like an owl. It hoots: oo! Moon, food, zoo.'],['o:zz o:zz','Sometimes the owl is sleepy and says a short, soft oo: book, look.'],['a r:hat','A and R sail a pirate ship. What do pirates say? ARRR! Car, star, park.']],
q:['Which one does a pirate say?','ar','oo'],fakes:['o','a','u'],words:`m(oo)n | The ___ shines at night.
f(oo)d | We eat ___ when we are hungry.
z(oo) | We saw lions at the ___.
s(oo)n | Dinner will be ready ___.
b(oo)k | I read a ___ in bed.
l(oo)k | Please ___ at my picture.
c(ar) | Dad drives a red ___.
st(ar) | I can see one bright ___ in the sky.
p(ar)k | We play on the swings at the ___.
f(ar)m | Cows and sheep live on the ___.`},
{k:'heart',heart:1,t:'First heart words',boss:'Heart Muncher',chant:'Sound out the fair bits, heart the rest. That is how heart words stick the best!',
beats:[['t h e:heart','Heart words have one cheeky bit that does not play fair. In the, it is the e.'],['w a:heart s:heart','In was, w plays fair. But a says o, and s says z! Those are the heart letters.'],['w a:heart s:heart','So sound out the fair bits, and learn the heart letters by heart.']],
q:['In was, which letter plays fair?','w','a'],fakes:['u','o','e'],words:`th(e) | Look at ___ big red bus.
t(o) | We walk ___ school.
d(o) | What will we ___ today?
w(as) | It ___ hot yesterday.
y(ou) | I made this card for ___.
th(ey) | The boys said ___ were hungry.
ar(e) | We ___ going to the beach.
hav(e) | I ___ a pet rabbit.
c(o)m(e) | Please ___ to my party.
s(o)m(e) | Would you like ___ of my grapes?`}];
/* Heart words are common words with a part that breaks the rules. Brackets mark the heart letters. */
const HEARTS=[
{k:'heart',heart:1,t:'Heart words: lucky duck',boss:'Lucky Duckzilla',chant:'Oh, U Lucky Duck! Would and should, now you are unstuck!',
beats:[['w o:heart u:heart l:heart d','Would and should share a secret ending: o, u, l, d. Oh, U Lucky Duck!'],['w a l:ghost k','In walk and talk, l tiptoes past without making a sound.'],['d o e:heart s','Do grows into does. Go grows into goes. They look like twins but sound different!']],
q:['Which letter is silent in walk?','l','k'],fakes:['oo','e','u'],words:`w(oul)d | I ___ like a drink, please.
sh(oul)d | You ___ wear a hat in the sun.
w(al)k | Let's ___ to the shops.
t(al)k | We ___ on the phone.
g(oe)s | The bus ___ past my house.
d(oe)s | What ___ this button do?
(a)ny | Do you have ___ pets?
m(a)ny | How ___ fingers do you have?
(wh)o | Guess ___ is at the door?
y(our) | Is this ___ hat or mine?`},
{k:'heart',heart:1,t:'Heart words: tricky o',boss:'The Great Pretendo',chant:'O is a trickster, O loves to play. It changes its voice in the words that we say!',
beats:[['o:heart t h e r','In other, mother, brother and nothing, o pretends to be u.'],['d o:heart o:heart r','In door, floor and poor, two o\'s stand with r and say or.'],['m o:heart v e','In move it says oo. In both it says its own name. O loves dressing up!']],
q:['What does o say in mother?','u, like in up','o, like in hop'],fakes:['u','or','a'],words:`(o)ther | I found one sock but not the ___ one.
m(o)ther | My ___ is my mum.
br(o)ther | My baby ___ is a boy.
n(o)thing | The box is empty, there is ___ inside.
(o)n(ce) | Tell me ___ more, please.
d(oo)r | Please open the ___.
fl(oo)r | The baby is crawling on the ___.
p(oo)r | The ___ puppy hurt its paw.
b(o)th | Hold on with ___ hands.
m(o)v(e) | Can you ___ over a bit?`},
{k:'heart',heart:1,t:'Heart words: listen to your ear',boss:'Giggling Gertrude',chant:'An ear in the heart, an ear in the earth! Learn it by ear for all you are worth!',
beats:[['h e:heart a:heart r t','There is an ear hiding in your heart. Can you see it? You need ear to learn early too.'],['e:heart a:heart r t h','There is even an ear in earth. The whole planet is listening to you!'],['b u:heart s y','In busy, u says i. Say it the silly way in your head, buss-y, and you will never forget. Business starts the same way.']],
q:['Which word hides inside heart?','ear','eat'],fakes:['er','i','ar'],words:`h(ear)t | Your ___ pumps blood around your body.
(ear)th | We live on planet ___.
(ear)ly | We got up ___, before the sun.
l(ear)n | I want to ___ to swim.
j(our)ney | The long ___ took all day.
b(u)sy | Dad is ___ cooking dinner.
b(u)siness | My aunty runs her own ___.
(s)ure | Are you ___ you locked the door?
(eye) | I closed one ___ and winked.`}];
/* Added so the game covers every word on five school lists (see README). */
const MORE1=[
{k:'is a',heart:1,t:'Little words, big jobs',boss:'Teeny Tiny Tim',chant:'Is and his and as and has, all of them buzz with a z like jazz!',
beats:[['i:crown','The word I is always tall. It stands up straight because it is so proud.'],['i s:heart','In is, the letter s puts on a bee suit. It buzzes like a z!'],['o f:heart','In of, the letter f purrs like a v. Sneaky little f!']],
q:['Which letter buzzes like a z in his?','s','h'],fakes:['z','v','e'],words:`(I) | My sister and ___ like to dance.
(a) | I ate ___ banana.
i(s) | My cat ___ black and white.
a(s) | Dad sings ___ he drives us to school.
ha(s) | My dog ___ a waggy tail.
hi(s) | Tom put on ___ hat.
(th)at | Look at ___ big plane up there.
(th)em | I picked flowers and gave ___ to Mum.
(th)en | Wash your hands, and ___ we can eat.
o(f) | I drank a glass ___ water.`},
{k:'me go',t:'Shout your name',boss:'Shouty Me-Me',chant:'He, she, we and me, last in line and shouting e!',
beats:[['m e:crown','In a tiny word, a vowel at the end has nobody in its way.'],['g o:crown','So it shouts its own name! Me, we, go, no.'],['m y:hat','In my, the letter y dresses up and pretends to be i.']],
q:['Which one says go?','go','goe'],fakes:['ee','a','oa'],words:`h(e) | Is ___ your brother?
sh(e) | Is ___ your sister?
m(e) | Please pass ___ the salt.
b(e) | It will ___ sunny tomorrow.
w(e) | Shall ___ play a game?
g(o) | The light is green, so we can ___.
n(o) | I said ___, thank you.
s(o) | I was ___ tired that I fell asleep.
(oh) | The baby said ___ when the balloon popped.
m(y) | This is ___ own bed.`},
{k:'ck',t:'The end of the pack',boss:'Quacky Jack',chant:'Quick, quick, c and k stick! Back and sock and duck and kick!',
beats:[['c k','C and K are best mates. They make the same sound, so they share it.'],['d u c:crown k:crown','They love to stand together at the end of a short word: duck!'],['c:zz k:zz','You will never see them at the front. That is where they nap.']],
q:['Where does ck like to stand?','At the end','At the start'],fakes:['k','c','ch'],words:`ba(ck) | I put the book ___ on the shelf.
du(ck) | The ___ said quack.
lo(ck) | Turn the key to ___ the door.
ne(ck) | A giraffe has a very long ___.
pa(ck) | Help me ___ my bag for the trip.
ro(ck) | The lizard sat on a warm ___.
si(ck) | I stayed home because I felt ___.
so(ck) | There is a hole in my ___.
ki(ck) | You can ___ the ball into the net.
bla(ck) | The night sky is ___.`},
{k:'all or',t:'Roll the ball',boss:'Wally Tallpaw',chant:'All the balls fall off the wall, a and two l\'s, and that is all!',
beats:[['a l l','Next to two l\'s, the letter a rolls into a ball. All, call, fall!'],['o r','O and r make that same sound: for. Sometimes e tags along, and says nothing: more.'],['a w:crown','A and w can do it too. I saw a saw!']],
q:['Which one can you kick?','ball','borl'],fakes:['o','aw','l'],words:`(all) | We ate ___ of the pizza.
c(all) | I will ___ Nan on the phone.
b(all) | Throw the ___ to me.
t(all) | A giraffe is very ___.
f(all) | Hold on tight so you do not ___.
s(aw) | We ___ a rainbow after the storm.
f(or) | This present is ___ you.
(or) | Do you want an apple ___ a pear?
m(ore) | May I have some ___ milk, please?
bef(ore) | Brush your teeth ___ you go to bed.`},
{k:'ee',t:'Bees in the tree',boss:'Buzzy Beeline',chant:'Three bees in a tree, and every one of them says e!',
beats:[['b e e','Two e\'s sit side by side and squeal together: bee, see, tree!'],['e a:shh c h','In each and please, the e squeals and the a stays quiet.'],['th e s e:zz','In these, the last e is magic. It sleeps while the first e shouts.']],
q:['Which one buzzes?','bee','bea'],fakes:['e','i','ey'],words:`s(ee) | I can ___ a boat on the water.
b(ee) | A ___ landed on the flower.
tr(ee) | The bird built a nest in the ___.
thr(ee) | A triangle has ___ sides.
s(ee)n | Have you ___ my other shoe?
k(ee)p | You can ___ the pencil, it is yours.
(ea)ch | We had one cupcake ___.
pl(ea)se | May I have a drink, ___?
th(e)s(e) | Are ___ your shoes over here?`},
{k:'y ay',t:'Happy at the end',boss:'Silly Billy Goat',chant:'Happy, silly, every day, y at the end comes out to play!',
beats:[['h a p p y:crown','At the end of a longer word, y smiles and says e. Happy, silly, baby!'],['d a:crown y:shh','When a stands in front, a does the talking and y just waves. Day, say!'],['e v e:shh r y','In every, the middle e is so quiet that you may not hear it at all.']],
q:['Which one means full of smiles?','happy','happee'],fakes:['ee','ey','i'],words:`happ(y) | I feel ___ when I play with my friends.
sill(y) | The clown wore a ___ red nose.
bab(y) | The ___ is asleep in the cot.
ver(y) | An elephant is ___ big.
famil(y) | There are five people in my ___.
onl(y) | There is ___ one biscuit left.
ev(e)ry | I brush my teeth ___ night.
d(ay) | It is a lovely sunny ___.
s(ay) | What did you ___?
b(ir)thd(ay) | I got a cake for my ___.`},
{k:'i_e o',t:'Magic at home',boss:'Cakey Wakey',chant:'Take the cake and bake it at home, magic e lets the vowel moan!',
beats:[['c a k e:hat','Magic e is back! It taps the vowel and says nothing. Cake, home, time.'],['o:crown p e n','In open, over and hello, the o is brave enough to shout with no magic at all.'],['f i r e:zz m e n','Fire and men can snap together to make one long word: firemen.']],
q:['Which one can you eat?','cake','cak'],fakes:['ai','oa','y'],words:`c(a)k(e) | We put candles on the ___.
c(a)m(e) | Grandpa ___ to visit us.
t(a)k(e) | You can ___ one lolly.
l(i)k(e) | I ___ to eat ice cream.
h(o)m(e) | After school we go ___.
t(i)m(e) | What ___ is it on the clock?
f(ire)men | The ___ put out the fire.
(o)pen | Please ___ the window, it is hot.
(o)ver | The horse jumped ___ the fence.
hell(o) | I wave and say ___ to my teacher.`},
{k:'ow ou',t:'Ouch, a brown cow!',boss:'Meowing Growler',chant:'Ow, said the cow, I bumped my snout! Now we are down, and now we are out!',
beats:[['o w','O and w yelp together, like when you stub your toe: now, down, meow!'],['o u','O and u yelp the very same way: out, our, house. They like the middle or the start.'],['o y:crown','And o with y shouts oy, like a toy for a boy!']],
q:['Which one do you live in?','house','howse'],fakes:['o','oo','oi'],words:`n(ow) | Dinner is ready, so come here ___.
d(ow)n | We slid ___ the slide.
(ou)t | Let the dog ___ into the yard.
(ou)r | We love ___ new puppy.
h(ou)s(e) | We live in a ___ with a red door.
ab(ou)t | I read a book ___ sharks.
me(ow) | The cat said ___.
t(oy) | My little brother broke his ___.
g(oo)d | You did a ___ job!`},
{k:'er',t:'The tired endings',boss:'Sleepy Panther',chant:'Sister, ladder, panther, purr! At the end it is often er!',
beats:[['h e r:crown','E and r purr like a cat: her, were.'],['l a d d e:zz r:zz','At the end of a long word they get so tired that you only hear a tiny grunt. Ladder, sister.'],['d o c t o:zz r:zz','Watch out for doctor and dollar. They grunt the same way, but they spell it their own way!']],
q:['Which one do you climb?','ladder','ladda'],fakes:['a','ir','u'],words:`h(er) | Mia lost ___ hat.
w(ere) | We ___ late for the bus.
sist(er) | My ___ and I share a room.
fath(er) | My ___ is my dad.
(a)ft(er) | We played outside ___ lunch.
an(o)th(er) | Can I have ___ turn?
ladd(er) | He climbed up the ___ to the roof.
panth(er) | A ___ is a big black cat.
doct(or) | The ___ looked in my sore ear.
doll(ar) | I paid one ___ for the apple.`},
{k:'nd st',t:'Stick together',boss:'Gluey Louie',chant:'Listen hard to the end of the word, make sure every last sound is heard!',
beats:[['f a s t','S and t stick like glue at the end: fast, last. Say them both!'],['a s k e:shh d','In asked, you may only hear a t at the end, but it is written e d.'],['k i:crown n d','In find and kind, the letter i shouts its own name, all because of n and d.']],
q:['Which one means not slow?','fast','fas'],fakes:['t','e','ng'],words:`fa(st) | A cheetah can run very ___.
la(st) | Z is the ___ letter of the alphabet.
a(sk) | Put up your hand to ___ a question.
ask(ed) | I ___ Mum if we could go to the park.
k(i)nd | It is ___ to share your toys.
f(i)nd | I cannot ___ my other shoe.
thi(nk) | I need to ___ about the answer.
(ch)ildren | The ___ ran out to play.
int(o) | The frog jumped ___ the pond.
ont(o) | The cat climbed ___ the roof.`},
{k:'eight',heart:1,t:'Heart words: odd numbers',boss:'One-Eyed Wonky',chant:'Four and eight just look all wrong! Learn their hearts and sing their song!',
beats:[['s a:heart y:heart s','Say has a rhyme in day. But says will not rhyme with days. It says sez!'],['g o n e:heart','Gone, done, love and none all end in e, but the e has no magic. It is just resting.'],['e i:heart g:heart h:heart t','Eight hides g and h in the middle, and they never make a peep.']],
q:['Which number is this: 8?','eight','ate'],fakes:['u','e','or'],words:`g(o)n(e) | The biscuits are all ___.
d(o)n(e) | I have ___ all my homework.
n(o)n(e) | I wanted a grape, but there were ___ left.
l(o)v(e) | I ___ my family very much.
w(a)nt | I ___ a drink of water, please.
p(u)t | Please ___ your shoes away.
s(ay)s | The sign ___ to stop here.
f(our) | A dog has ___ legs.
(eigh)t | A spider has ___ legs.`},
{k:"I'm",t:'Tall letters and tiny marks',boss:'Mister Big Hat',chant:'Names and days all stand up tall, and a tiny mark shows where a letter let fall!',
beats:[['m:crown r','Names, titles and days start with a tall letter. Mr, Mrs, Monday, Thursday!'],['i:crown m','I am squashes up into one short word: I\'m. The tiny mark shows where the a fell out.'],['o:crown c l o c k','And o\'clock is short for of the clock. It got squashed long ago!']],
q:['Which day is written the right way?','Monday','monday'],fakes:['a','e','u'],words:`(Mr) | Our teacher is called ___ Brown.
(Mrs) | The lady next door is ___ Green.
(I'm) | Hello, ___ six years old.
(I've) | Look what ___ got in my bag!
(o')clock | We eat dinner at six ___.
should(n't) | You ___ touch a hot stove.
would(n't) | The cat ___ come down from the tree.
M(o)nday | The day after Sunday is ___.
Th(ur)sday | The day before Friday is ___.`},
{k:'school',heart:1,t:'Heart words: school rebels',boss:'Professor Muddle',chant:'Some words break rules every day, so learn their hearts and spell away!',
beats:[['s c h:heart o o l','In school, the h hides and does nothing at all. What a lazy student!'],['k:shh n e:heart w:heart','In knew, k is silent. Shh! It knew, but it did not tell.'],['k:shh n o w:crown','Know and knew are a pair. If you know it now, you knew it before!']],
q:['Which letter is lazy in school?','h','s'],fakes:['k','oo','er'],words:`s(ch)ool | We learn to read at ___.
c(ou)sin | My ___ is my aunty's son.
anim(al) | A kangaroo is an ___.
w(or)ds | This book has lots of long ___.
(kn)ew | She ___ all the answers in the quiz.
(kn)ow | I ___ all my times tables.
thr(ough) | The train went ___ the tunnel.
gr(ea)t | We had a ___ day at the beach.
fr(o)m | I got a letter ___ my grandma.
b(ee)n | Have you ever ___ on a plane?`}];
const MORE2=[
{k:'join',t:'Words that snap together',boss:'Snappy Clicker',chant:'Snap the small words, two or three, and make one long word, easy as can be!',
beats:[['s o m e','Some long words are just small words holding hands. Some and thing make something!'],['t o g e t','Together hides a secret message: to get her!'],['a l:crown','When all joins another word, it drops one l to fit in. Almost, already, alright.']],
q:['Which one is right?','almost','allmost'],fakes:['all','r','e'],words:`(some)thing | There is ___ in my shoe.
tom(orr)ow | Today is Monday, so ___ is Tuesday.
to(ge)ther | Let's do the puzzle ___.
(al)most | I am ___ as tall as my mum.
(al)right | I fell over, but I am ___ now.
(al)ready | It is ___ time for bed.
a(cr)oss | We walked ___ the bridge.
ag(ai)nst | He leaned the bike ___ the wall.`},
{k:'ough',t:'The ough monster',boss:'Rough Gruff Ough',chant:'Tough and rough and quite enough, g and h can huff and puff!',
beats:[['o u:mad g:mad h:mad','Meet the messiest team of letters. They never make the same sound twice in a row!'],['t o u g:crown h:crown','In tough, rough and enough, g and h blow out an f sound.'],['b o u g:shh h:shh t','In bought, caught and thought, g and h say nothing at all.']],
q:['What do g and h say in tough?','f','g'],fakes:['ff','or','u'],words:`t(ough) | The meat was too ___ to chew.
r(ough) | A cat's tongue feels ___.
en(ough) | I have had ___ to eat, thank you.
b(ough)t | We ___ milk at the shops.
br(ough)t | She ___ her teddy to school.
th(ough)t | I ___ it was Friday, but it is Thursday.
c(augh)t | I ___ the ball with one hand.
th(ough) | I like the rain, even ___ I get wet.
(al)th(ough) | He went swimming, ___ it was cold.`},
{k:'ui ou',t:'Build it, buy it',boss:'Billy Buildasaurus',chant:'U and i build it, u and y buy it! Say them out loud and give them a try, it is worth it!',
beats:[['b u:shh i l d','In build, u hides behind b. It holds the ladder and does not make a sound.'],['b u:shh y','It hides in buy as well. You buy a brick, and then you build!'],['y o:mad u:crown n g','In young and touch, o sits quiet and u does the talking.']],
q:['Which letter makes no sound in build?','u','l'],fakes:['i','ow','or'],words:`b(ui)ld | Let's ___ a tower with blocks.
b(ui)lt | We ___ a cubby house in the yard.
b(uy) | We need to ___ some bread.
(h)our | I have been waiting for a whole ___.
min(u)tes | The bus will come in five ___.
ar(ou)nd | The wheels go ___ and round.
y(ou)ng | A lamb is a ___ sheep.
t(ou)ch | Do not ___ the wet paint.
f(our)th | April is the ___ month of the year.`},
{k:'o',heart:1,t:'Heart words: slippery o',boss:'Slippery Ozzie',chant:'O is slippery, O is sly! Look at the word with your spelling eye!',
beats:[['m o:heart n t h','In month, above and among, o sounds just like the u in up.'],['w o:heart m a n','One woman, two women. Only one letter changes, but listen to how the start changes too!'],['w h o:heart s e','In whose, whom and lose, o says oo, like an owl.']],
q:['Which one means more than one?','women','woman'],fakes:['u','oo','e'],words:`ab(o)v(e) | The bird flew ___ the clouds.
am(o)ng | We found a frog ___ the leaves.
m(o)nth | January is the first ___ of the year.
wh(o)m | To ___ should I give this letter?
wh(o)se | I found a hat, but ___ is it?
l(o)se | Zip up your pocket so you don't ___ your money.
w(o)man | The ___ is walking with her son.
w(o)men | Two ___ won the race together.`},
{k:'truly',heart:1,t:'Heart words: truly odd',boss:'Truly Oddball',chant:'There is a lie in believe, it is true! Truly has dropped its e for you!',
beats:[['t r u l y','True gives up its e to make truly and truth. Goodbye, e!'],['b e l i:heart e:heart v e','Never believe a lie! The word lie is hiding right inside believe.'],['u n t i l:crown','Until drops an l when it joins up. Till has two, but until has only one.']],
q:['Which word hides inside believe?','lie','bee'],fakes:['ue','ee','ur'],words:`tr(u)th | Always tell the ___.
tr(u)ly | I am ___ sorry that I broke it.
r(ea)lly | That was a ___ funny joke.
bel(ie)ve | Do you ___ in magic?
pr(e)tty | What a ___ flower!
unti(l) | Wait here ___ I come back.
t(owar)ds | The dog ran ___ me.`},
{k:'long',t:'Long words in small bites',boss:'Gobblesaurus',chant:'Do not gobble a long word whole! Bite by bite is the spelling goal!',
beats:[['r e m e m','Long words look scary. So chop them into bites: re, mem, ber.'],['w e d:crown n:shh e:shh s','Say it the silly way in your head: Wed, nes, day! Now you will never forget the d.'],['f e b r:crown u','February has a shy r in the middle. Say it slowly: Feb, ru, ary.']],
q:['Which letter is shy in February?','The first r','The f'],fakes:['a','n','er'],words:`rem(em)ber | Do you ___ your first day at school?
s(ur)prise | Shh, the party is a ___!
de(ci)ded | We ___ to stay at home.
diff(er)ent | My two socks are ___ colours.
int(er)esting | I read an ___ book about space.
We(dn)esday | The day after Tuesday is ___.
Feb(ru)ary | The month after January is ___.`},
{k:'gu h',t:'The hide and seek letters',boss:'Guess Who Goo',chant:'U hides in guess, h hides in honest too. Look for the letters that hide from you!',
beats:[['g:mad u:shh e s s','In guess, u is a silent guard. It stands behind g to keep it tough.'],['h:shh o n e s t','In honest and honour, h hides at the very front and holds its breath.'],['a n s w:shh e r','In answer, w is crouching in the middle. Nobody hears it!']],
q:['Which letter hides in guess?','u','g'],fakes:['o','i','k'],words:`g(u)ess | Can you ___ what is in the box?
g(u)est | We have a ___ staying at our house.
g(u)ide | The ___ showed us around the cave.
g(u)ard | A ___ stood at the castle gate.
g(u)y | The ___ next door has a noisy dog.
ans(w)er | Do you know the ___ to this question?
(h)onest | Be ___ and tell me what happened.
(h)on(our) | It is an ___ to meet the queen.
dou(b)t | I ___ it will snow in the desert.
si(g)n | The ___ says to stop.`},
{k:'s ch',t:'Word travellers',boss:'Captain Voyage',chant:'Ch can say k, ch can say sh! Words from far lands bring sounds that are fresh!',
beats:[['i s:ghost l a n d','An island is land with water all around it. The s was dropped in the sea, so nobody hears it.'],['c h:crown a r','Some words came from Greece. There, c h says k: character!'],['m a c h:shh i n e','And some words came from France. There, c h whispers: machine!']],
q:['Which letter is silent in island?','s','l'],fakes:['k','sh','n'],words:`i(s)land | We took a boat to a tiny ___.
lis(t)en | Please ___ to the story.
of(t)en | How ___ do you brush your teeth?
(wh)ole | I ate the ___ cake by myself!
s(ci)ence | We mixed colours in our ___ lesson.
(ch)aracter | My favourite ___ in the story is the dragon.
ma(ch)ine | The washing ___ is full of socks.
o(ce)an | Whales swim in the deep blue ___.`},
{k:'eau',heart:1,t:'Heart words: big beauties',boss:'Beastly Beauty',chant:'Big Elephants Are Usually Tidy! Yes, that is how you spell a beauty!',
beats:[['b:crown e:heart a:heart u:heart t y','Beauty needs a trick. Use the first letters: Big Elephants Are Usually Tidy. Yes!'],['b r e a k f a s t','Breakfast is when you break your fast. You have not eaten all night!'],['h e:heart i:heart g:shh h:shh t','In height, weight and straight, g and h sit in silence near the end.']],
q:['Which word hides at the start of breakfast?','break','brake'],fakes:['ee','ay','or'],words:`b(eau)ty | The garden is a place of great ___.
b(eau)tiful | What a ___ rainbow!
br(ea)kfast | I had eggs on toast for ___.
str(aigh)t | Use a ruler to draw a ___ line.
w(eigh)t | The box was a heavy ___ to lift.
h(eigh)t | We measured my ___ against the wall.
fav(our)ite | Pizza is my ___ dinner.
col(our) | Blue is my best ___.`}];
/* The order the child meets them, one row for each world. An id never changes, because saved progress uses it. */
GRADE2.forEach((l,i)=>Object.assign(l,{id:String(i),m:i}));
GRADE1.forEach((l,i)=>Object.assign(l,{id:'g'+i,m:20+i}));
HEARTS.forEach((l,i)=>Object.assign(l,{id:'h'+i,m:25+i}));
MORE1.forEach((l,i)=>Object.assign(l,{id:'n'+i,m:28+i}));
MORE2.forEach((l,i)=>Object.assign(l,{id:'e'+i,m:41+i}));
const ORDER=['n0 n1 g0 g1 g2 n2 g4 n4 g3 n5 n3 n6 n7 n8 n9 9 n11 17 h0 n10 18 n12 19','0 1 2 3 4 e0','5 6 7 8 h1 e2','10 11 12 13 14 e1','15 16 e3 e4 e5','h2 e6 e7 e8'];
const LEVELS=ORDER.flatMap((row,w)=>row.split(' ').map(id=>Object.assign([...GRADE1,...GRADE2,...HEARTS,...MORE1,...MORE2].find(l=>l.id===id),{world:w,g:w===0?1:w===5?3:2})));
/* d: how hard the games are, from 0 to 28 */
{const y1=LEVELS.filter(l=>l.g===1).length;LEVELS.forEach((l,i)=>l.d=l.g===1?i*5/y1:5+(i-y1)*23/(LEVELS.length-y1))}
LEVELS.forEach((l,i)=>{l.i=i;l.w=l.words.split('\n').map(x=>{const [m,s]=x.split(' | ');
 return {w:m.replace(/[()]/g,''),c:[...m.matchAll(/\((.+?)\)|(.)/g)].map(a=>a[1]?{t:a[1],hot:1}:{t:a[2]}),s,l:i}})});
const WORDS=LEVELS.flatMap(l=>l.w),yearWords=g=>WORDS.filter(x=>LEVELS[x.l].g===g),BY=Object.fromEntries(WORDS.map(x=>[x.w,x]));
/* Prizes a grown-up gives, unlocked by golden words. These are starting examples. */
const PRIZES=[[5,'Pick what we have for dinner'],[20,'Choose the movie on movie night'],[50,'A trip for ice cream'],[100,'A day out you choose'],[200,'A big end-of-year surprise']];
/* Sssid's jokes, told between games: the question, then the answer. tools/voice.py records them in this order. */
const JOKES=[["What is a snake's favourite subject at school?","Hissss-tory!"],["What do you call a snake who builds houses?","A boa constructor!"],["What do you get if you cross a snake with a pie?","A pie-thon!"],["Why can't you trick a snake?","You can't pull its leg!"],
["How do you measure a snake?","In inches. It has no feet!"],["What do snakes do after a fight?","They hiss and make up!"],["What do you call a crab who will not share?","Shellfish!"],["What do you call a bee who can't make up its mind?","A maybe!"],
["How does a penguin build a house?","Igloos it together!"],["What do you call a dinosaur who is fast asleep?","A dino-snore!"],["What is worse than finding a worm in your apple?","Finding half a worm!"],["Which word is always spelt wrong?","The word wrong!"],
["What word gets shorter when you add two letters?","Short!"],["What do you call a fish with no eyes?","A fsh!"],["What did one toilet say to the other toilet?","You look a bit flushed!"],["Why did the banana go to the doctor?","It was not peeling well!"],
["Why did the teddy bear say no to cake?","She was already stuffed!"],["What is brown and sticky?","A stick!"],["What starts with T, ends with T and is full of T?","A teapot!"],["Why did my burp sit an exam?","It wanted to pass!"]];
