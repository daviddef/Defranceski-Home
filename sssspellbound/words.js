/* The game's name, the eight worlds, and every word. Edit freely.
   Words: "do(ph)in | sentence with ___". Brackets mark the tricky part.
   Beats: letter characters, then what happens. Moods after ":" are hat, zz, shh, crown, ghost, mad, heart.
   ORDER, near the end, says which levels belong to each school year, Year 1 to Year 5, and in which order. */
const NAME='Sssspellbound';
const WORLDS=[
{n:'Hatchling Beach',term:'Year 1 refresh',sky:'#ffe9b0',mid:'#26b7c4',deep:'#0b6673',ink:'#073b44'},
{n:'Tangle Jungle',term:'Year 2, term 1',sky:'#c9ee6b',mid:'#35ae5c',deep:'#0c5a3c',ink:'#0b3324'},
{n:'Sizzle Desert',term:'Year 2, term 2',sky:'#ffd65c',mid:'#f58a2c',deep:'#a53a10',ink:'#4a1604'},
{n:'Frostbite Bay',term:'Year 2, term 3',sky:'#c4f1ff',mid:'#3fa7e4',deep:'#0d4c8c',ink:'#07294d'},
{n:'Midnight Castle',term:'Year 2, term 4',sky:'#ffb3c8',mid:'#5a4fb8',deep:'#262063',ink:'#1b1648'},
{n:'Comet Galaxy',term:'Year 3',sky:'#c9c2ff',mid:'#3b3f9e',deep:'#191b52',ink:'#15164a'},
{n:'Mount Magma',term:'Year 4',sky:'#ffc49a',mid:'#c8402a',deep:'#5a1220',ink:'#3d0a14'},
{n:'Neon City',term:'Year 5',sky:'#b8f0ff',mid:'#1f6f9e',deep:'#0c2747',ink:'#0a1f3b'}];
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
/* Year 3: the rest of the year. Longer words, first beginnings and endings, and words that sound the same. */
const YEAR3=[
{k:'un dis',t:'Beginnings that flip a word',boss:'Opposite Oswald',chant:'Un and dis, a flick of the switch, and happy flips over without a glitch!',
beats:[['u n:mad','Stick un on the front and the word flips over. Kind becomes unkind. Fair becomes unfair.'],['d i s:mad','Dis does the same trick. Agree becomes disagree. Appear becomes disappear. Poof!'],['d i s a p p','The old word never changes. Dis plus appear. One S, two P, just count the parts.']],
q:['What does un do to happy?','Flips it to the opposite','Makes it happier'],fakes:['in','re','mis'],words:`(un)happy | The baby was ___ without her teddy.
(un)lock | Use the key to ___ the door.
(un)tidy | My bedroom is so ___ that I lost my bed.
(un)kind | It is ___ to laugh at someone who fell.
(un)fair | It is ___ if he gets two turns.
(dis)like | I ___ the smell of old socks.
(dis)agree | We ___ about which team is best.
(dis)appear | The magician made the rabbit ___.
(dis)honest | Telling a lie is ___.`},
{k:'re mis',t:'Do it again, do it wrong',boss:'Rewind Rex',chant:'Re means again and mis means wrong. Pre comes before, so sing it along!',
beats:[['r e:crown','Re means again, or back. Refill the cup. Replay the song. Return the book.'],['m i s:mad','Mis means badly. A mistake is a bad take! Mislead means lead the wrong way.'],['m i s s p e l','Misspell is a funny one to misspell. It is mis plus spell, so keep both S twins.']],
q:['What does re mean in replay?','Again','Wrong'],fakes:['un','de','ri'],words:`(re)turn | Please ___ your book to the library.
(re)fill | Can you ___ my empty glass?
(re)play | Let's ___ that funny video.
(re)build | They will ___ the fallen tower.
(re)mind | Please ___ me to feed the cat.
(mis)take | Everybody makes a ___ sometimes.
(mis)spell | It is easy to ___ a tricky word.
(mis)lead | A wrong sign can ___ people.
(pre)view | We watched a ___ of the new movie.
(pre)pare | Help me ___ dinner for tonight.`},
{k:'ful ness',t:'Endings that fill and empty',boss:'Fearless Phil',chant:'Full of care, but one L there! Less means none and the cupboard is bare!',
beats:[['f u l:crown','Careful means full of care. But at the end of a word, full drops an L. Ful!'],['l e s s:shh','Less means without. Fearless has no fear. Careless takes no care. It keeps both S twins.'],['n e s s','Ness turns a describing word into a thing. Kind becomes kindness. Dark becomes darkness.']],
q:['How does helpful end?','One L','Two Ls'],fakes:['full','les','nes'],words:`care(ful) | Be ___ with that sharp knife.
help(ful) | It was ___ of you to set the table.
play(ful) | The ___ puppy chased its own tail.
hope(ful) | We are ___ that our team will win.
care(less) | The ___ painter dripped paint on the cat.
fear(less) | The ___ diver swam with sharks.
home(less) | The shelter helps ___ dogs find a family.
kind(ness) | Thank you for your ___ and help.
dark(ness) | The torch lit up the ___.
sad(ness) | A tear of ___ rolled down his cheek.`},
{k:'ly',t:'How did it happen?',boss:'Slowly Moley',chant:'How did it happen? Ly will tell! Quickly, slowly, loudly, as well!',
beats:[['l y:crown','Ly tells you how. How did the snail move? Slowly! Just stick ly on the end.'],['i:hat l y','If the word ends in Y, the Y turns into I. Easy, easily. Angry, angrily.'],['g e n t l y','Gentle ends in L E. The E steps out and Y steps in. Gentle, gently.']],
q:['How do you spell happy plus ly?','happily','happyly'],fakes:['ley','ie','ee'],words:`quick(ly) | Come ___, the bus is leaving!
slow(ly) | The old tortoise walked ___.
loud(ly) | The band played ___ all night.
safe(ly) | The plane landed ___ in the storm.
final(ly) | After ten tries, I ___ did it!
usual(ly) | I ___ walk to school, but today I rode.
eas(ily) | The giant ___ lifted the car.
angr(ily) | He ___ slammed the door.
happ(ily) | The dog ___ wagged its tail.
gent(ly) | Pat the baby chick very ___.`},
{k:'aw au',t:'The big yawn',boss:'Yawning Paul',chant:'Aw at the end when you yawn on the lawn. Au in the middle from dusk until dawn!',
beats:[['a w:zz','Open wide and yawn! In yawn, crawl and straw, a-w makes the yawning sound.'],['a u:crown','A-u makes it too, but never at the end of an English word. Sauce, author, haunted.'],['a s t r o:hat','Astronaut is Greek. Astro means star and naut means sailor. A star sailor!']],
q:['Which one can end a word?','aw','au'],fakes:['or','o','ow'],words:`y(aw)n | I always ___ when I am tired.
cr(aw)l | Babies ___ before they walk.
str(aw) | I drank my milkshake through a ___.
(aw)ful | The rotten egg had an ___ smell.
s(au)ce | I like tomato ___ on my pie.
p(au)se | Press ___ while I get some popcorn.
(au)thor | The ___ signed her new book.
h(au)nted | Nobody sleeps in the ___ house.
(au)tumn | Leaves fall from the trees in ___.
astron(au)t | The ___ floated inside the rocket.`},
{k:'oi oy',t:'Oi, that noise!',boss:'Noisy Royboy',chant:'Oi in the middle makes all the noise. Oy at the end like toys and boys!',
beats:[['o i:mad','Oi! That is the noise these two make. You find o-i in the middle: noise, voice, point.'],['o y:crown','At the end, Y takes over from I. Enjoy, annoy, destroy.'],['r o y a l','O-y can also sit before a vowel, like in royal. Bow to the royal Y!']],
q:['Which one goes at the end of a word?','oy','oi'],fakes:['ow','ou','ay'],words:`n(oi)se | What is that strange ___ under the bed?
v(oi)ce | She sang in a loud, clear ___.
ch(oi)ce | You have a ___ of three flavours.
p(oi)nt | It is rude to ___ at people.
j(oi)n | Would you like to ___ our club?
sp(oi)l | Too much salt will ___ the soup.
p(oi)son | Some frogs have ___ on their skin.
enj(oy) | I hope you ___ the party.
ann(oy) | Stop poking me just to ___ me!
destr(oy) | The dragon will ___ the village.
r(oy)al | The ___ family lives in a palace.`},
{k:'ew ue',t:'Gooey spellings',boss:'Chewy Louie',chant:'Chew with ew and glue with ue. Fruit wears a suit and sails off to sea!',
beats:[['e w:crown','E-w is for things that happened. The wind blew. She threw the ball.'],['u e:zz','U-e sticks at the end like glue. Clue, rescue, argue.'],['f r u i t:hat','In fruit, suit and bruise, the I is a stowaway. You see it, but you never hear it.']],
q:['Which letter hides in fruit?','I','R'],fakes:['oo','u','ou'],words:`ch(ew) | Close your mouth when you ___.
bl(ew) | She ___ out the candles.
thr(ew) | He ___ the ball over the fence.
scr(ew) | Turn the ___ until it is tight.
cl(ue) | The detective found a ___.
gl(ue) | Stick the paper down with ___.
resc(ue) | The firefighters came to ___ the cat.
arg(ue) | My brothers ___ about whose turn it is.
fr(ui)t | A mango is my favourite ___.
s(ui)t | Dad wore a ___ and tie to the wedding.
br(ui)se | I have a purple ___ on my knee.`},
{k:'ur ir er',t:'One sound, three costumes',boss:'Burpy Kirby',chant:'The nurse in the shirt saw a person first. Ur, ir, er, and a very loud burp!',
beats:[['u r:crown i r:crown','These two sound exactly the same. Surf has u-r and shirt has i-r. There is no rule, so make a picture.'],['n u r s e','The nurse has a purse and she loves to surf. Put all the u-r words in one silly picture!'],['p e r:hat','In person, perfect and perfume, it is e-r. All three start with per.']],
q:['How does perfect start?','per','pur'],fakes:['or','ar','re'],words:`n(ur)se | The ___ put a bandage on my arm.
p(ur)se | Mum keeps her coins in a ___.
s(ur)f | We ___ on the big waves.
b(ur)st | The balloon ___ with a loud bang.
sh(ir)t | Do up the buttons on your ___.
th(ir)d | I came ___ in the race.
th(ir)sty | I was so ___ that I drank it all.
squ(ir)t | Don't ___ me with the hose!
p(er)son | One ___ can carry this box.
p(er)fect | You got them all right, a ___ score!
p(er)fume | Grandma's ___ smells like roses.`},
{k:'air are',t:'A bear on the stairs',boss:'Scary Beary',chant:'A bear on the stairs would give you a scare. Air, are and ear, they all say air!',
beats:[['a i r','A-i-r is the plain one. Chair, stairs, repair.'],['s c a r e:shh','In scare and share, E sits at the end and says nothing. It just enjoys the scare.'],['b e a r:crown','And only a few have e-a-r: bear, pear, wear, tear. A bear can wear a pear!']],
q:['How do you spell the animal?','bear','bare'],fakes:['er','ir','ae'],words:`ch(air) | Please sit on your ___.
st(air)s | I ran up the ___ to my room.
f(air)y | The tooth ___ left me a coin.
rep(air) | Can you ___ my broken bike?
sc(are) | Did that spider ___ you?
sh(are) | We can ___ the last biscuit.
squ(are) | A ___ has four equal sides.
bew(are) | The sign says ___ of the dog.
b(ear) | The brown ___ caught a fish.
p(ear) | I ate a ripe green ___.
w(ear) | You must ___ a hat in the sun.`},
{k:'ves',t:'F turns to V',boss:'Wolfgang Halves',chant:'One wolf, two wolves, the F has fled. V took the job and brought E S instead!',
beats:[['w o l f:mad','One wolf is trouble. But what do you call more than one?'],['w o l v:hat e s','F cannot howl in a group. It turns into V and brings e-s along. Wolves!'],['k n i v:hat e s','It works for knife, shelf, loaf and thief too. Knives, shelves, loaves, thieves.']],
q:['What is more than one shelf?','shelves','shelfs'],fakes:['fs','ff','fes'],words:`wol(ves) | The ___ howled at the moon.
kni(ves) | Put the forks and ___ on the table.
wi(ves) | The six kings and their ___ sat down to eat.
shel(ves) | The library has ___ full of books.
hal(ves) | Cut the apples into ___.
loa(ves) | The baker made ten ___ of bread.
thie(ves) | The ___ stole the crown jewels.
scar(ves) | We wear ___ and gloves in winter.
cal(ves) | The cows stood with their baby ___.
el(ves) | Santa's ___ make the toys.`},
{k:'twins 2',t:'Sound-alike words',boss:'Mirror Mixer',chant:'They sound the same, but look and see. The meaning tells you which it will be!',
beats:[['p i e:crown c e','A piece of pie! The word piece has pie at the front. Peace means no fighting.'],['b r a k e:mad','You brake with a car, so it ends like bike and joke. You break a plate, and it is broken.'],['t a l e','A tale is a story, like a fairy tale. A tail is what your dog wags.']],
q:['Which one do you eat?','A piece of cake','A peace of cake'],fakes:['ae','ei','wr'],words:`p(ie)ce | May I have a ___ of cake?
p(ea)ce | After the war there was ___.
br(ea)k | If you drop the plate, it will ___.
br(a)k(e) | Use the ___ to stop your bike.
t(ai)l | The dog wags its ___.
t(a)l(e) | Grandpa told us a ___ about a dragon.
r(igh)t | That is the ___ answer, well done!
n(ew) | I got a ___ bike for my birthday.
h(o)l(e) | The rabbit dug a deep ___.
w(ai)t | Please ___ here until I come back.`},
{k:'ey',t:'The monkey tail',boss:'Monkey Donkey',chant:'Monkey, donkey, valley and key, swing on the tail and it says E!',
beats:[['k e y:crown','Some words end with a longer tail: e-y. It says E, like in key.'],['m o n k e y','Picture a donkey and a monkey in a valley, eating honey and turkey. All of them end in e-y.'],['g r e y:ghost','Two are rebels. In grey and obey, e-y says A.']],
q:['Which one is spelt right?','monkey','monky'],fakes:['ee','ie','y'],words:`k(ey) | I lost the ___ to my diary.
mon(ey) | I am saving my ___ for a new game.
hon(ey) | Bees make sweet ___.
monk(ey) | The ___ stole my banana.
donk(ey) | The stubborn ___ would not move.
turk(ey) | We had roast ___ for Christmas lunch.
vall(ey) | A river runs through the ___.
chimn(ey) | Smoke rose from the ___.
hock(ey) | You play ___ with a stick.
gr(ey) | The elephant has thick ___ skin.
ob(ey) | Good dogs ___ their owners.`},
{k:'tt nn',t:'Double in the middle',boss:'Butter Batter',chant:'Short vowel first, so double it quick! Summer and dinner, that is the trick!',
beats:[['d i n n:crown e r','Listen to the I in dinner. It is short. Two Ns stand behind it to keep it short.'],['d i n e r:mad','With only one N, it says diner. That is a place to eat, not your dinner!'],['b a l l o o n','Balloon is full of doubles. Two Ls and two Os, all puffed up and ready to pop.']],
q:['Why does dinner have two Ns?','To keep the I short','Because it is a long word'],fakes:['t','n','l'],words:`di(nn)er | We had pasta for ___.
su(mm)er | It is hot in ___.
le(ss)on | I have a piano ___ after school.
ki(tt)en | The cat had one tiny ___.
ha(pp)en | What will ___ if I press this button?
pa(tt)ern | The snake has a zigzag ___.
fo(ll)ow | The ducklings ___ their mother.
su(dd)en | There was a ___ flash of lightning.
mu(ff)in | I ate a blueberry ___.
ba(ll)oon | My red ___ floated away.`},
{k:'sugar',heart:1,t:'Heart words: sweet and strange',boss:'Sugar Sherbet',chant:'Quiet has diet, and quite has bite. Say what you see and you will spell it right!',
beats:[['s:heart u g a r','Sugar and sure are the only two everyday words where a plain S says sh at the start.'],['q u i e t:shh','Quiet has two beats: qui, et. Quite has one, and it ends like bite.'],['b i:crown c y c','Bi means two and cycle means wheel. A bicycle has two wheels.']],
q:['Which one means no noise?','quiet','quite'],fakes:['sh','k','ai'],words:`(s)ugar | Do you take ___ in your tea?
qu(ie)t | Please be ___ in the library.
qu(ite) | I am ___ sure that I locked the door.
h(ear)d | I ___ a strange noise last night.
gr(ou)p | A ___ of children played in the park.
spe(ci)al | Today is a ___ day, it is my birthday!
ima(gine) | Close your eyes and ___ a purple cow.
prom(ise) | I ___ to keep your secret.
bi(cy)cle | My ___ has a flat tyre.
exer(cise) | Running is good ___.
a(rr)ive | What time does the train ___?`}];
/* Year 4: big endings, new beginnings, silent letters and rules for adding endings. */
const YEAR4=[
{k:'tion',t:'The shun ending',boss:'Captain Lotion',chant:'T-i-o-n, say it with me: shun! Station, action, motion, done!',
beats:[['t i o n:crown','These four letters say shun. There is no S H in sight. Station, action, motion.'],['a c t:mad i o n','If the base word ends in T, just add ion. Act, action. Invent, invention. Direct, direction.'],['q u e s t:hat','Question is a rebel. After an S, the ending says chun.']],
q:['How does the shun in action look?','tion','shun'],fakes:['shun','sion','ton'],words:`ac(tion) | I love ___ movies with car chases.
sta(tion) | The train pulled into the ___.
mo(tion) | The rocking ___ of the boat made me sick.
lo(tion) | Rub some ___ on your dry hands.
sec(tion) | The library has a ___ for comics.
fic(tion) | A made-up story is called ___.
ques(tion) | Put up your hand to ask a ___.
direc(tion) | Which ___ is north?
atten(tion) | Pay ___ or you will miss it.
inven(tion) | The telephone was a clever ___.`},
{k:'sion cian',t:'More ways to say shun',boss:'Professor Explosion',chant:'Explode, explosion. Discuss, discussion. Magic, magician, all in a rush, shun!',
beats:[['s i o n:mad','If the verb ends in d-e or s-e, use s-i-o-n. Explode, explosion. Confuse, confusion. Boom!'],['s s i o n','If it ends in s-s or m-i-t, use double S. Discuss, discussion. Permit, permission.'],['c i a n:hat','If it is a person with a skill, use c-i-a-n. A magician does magic. A musician plays music.']],
q:['Who plays the trumpet?','A musician','A musision'],fakes:['tion','shon','tian'],words:`explo(sion) | The volcano made a huge ___.
deci(sion) | You must make a ___ now, red or blue?
confu(sion) | There was ___ when both twins said hello.
televi(sion) | We watched the cricket on ___.
ver(sion) | The new ___ of the game is faster.
mi(ssion) | The spy was on a secret ___.
permi(ssion) | Ask for ___ before you borrow it.
discu(ssion) | We had a long ___ about pets.
magi(cian) | The ___ pulled a rabbit from a hat.
musi(cian) | The ___ played three instruments.
electri(cian) | The ___ fixed our lights.`},
{k:'ous',t:'Full of it',boss:'Furious Fabius',chant:'O-u-s means full of the stuff. Danger, dangerous, that is enough!',
beats:[['o u s:crown','O-u-s means full of. Dangerous is full of danger. Poisonous is full of poison.'],['f a m o u s','Fame has a silent E. It leaves before the O arrives. Fame, famous.'],['f u r i:hat o u s','If the word ends in Y, change it to I first. Fury, furious. Vary, various.']],
q:['How do you spell full of fame?','famous','fameous'],fakes:['us','ise','uss'],words:`fam(ous) | The ___ singer waved to her fans.
nerv(ous) | I felt ___ before the big test.
enorm(ous) | A blue whale is ___.
danger(ous) | It is ___ to play on the road.
poison(ous) | Do not eat that ___ mushroom.
jeal(ous) | He was ___ of his sister's new phone.
gener(ous) | It was ___ of you to share your lunch.
seri(ous) | Stop laughing, this is ___!
curi(ous) | The ___ cat looked inside the box.
furi(ous) | Mum was ___ when I broke the window.
vari(ous) | The shop sells hats in ___ colours.`},
{k:'ture sure',t:'Creatures and treasure',boss:'Creature Feature',chant:'Creature in the picture, t-u-r-e. Treasure to measure, with an s-u-r-e!',
beats:[['t u r e:crown','Say picture. The end sounds like cher, but it is spelt t-u-r-e. Picture, nature, future.'],['s u r e:hat','Now say treasure. That softer buzz is s-u-r-e. Treasure, measure, pleasure.'],['p i c t:mad','Say pic-ture, not pitcher. A pitcher holds lemonade. A picture holds a C!']],
q:['Which one hangs on the wall?','picture','pitcher'],fakes:['cher','chure','zure'],words:`pic(ture) | I drew a ___ of my family.
na(ture) | We saw a wombat on our ___ walk.
fu(ture) | In the ___, cars might fly.
crea(ture) | A strange ___ crawled out of the swamp.
adven(ture) | The pirates set off on an ___.
mix(ture) | Stir the cake ___ with a spoon.
cap(ture) | The ranger tried to ___ the crocodile.
furni(ture) | Chairs and tables are ___.
trea(sure) | The pirate buried his ___.
mea(sure) | Use a ruler to ___ the line.
plea(sure) | It was a ___ to meet you.`},
{k:'silent',t:'The silent gang',boss:'Ghostly Gus',chant:'Rhythm Helps Your Two Hips Move! Say the first letters and find the groove!',
beats:[['g h:ghost o s t','Ghost once had no H. The first printers in England put it in, and it has haunted the word ever since.'],['m u s c:shh l e','Muscle comes from a Latin word for little mouse. A flexed arm looked like a mouse under the skin!'],['r h y t h m','No normal vowel at all! Use the first letters: Rhythm Helps Your Two Hips Move.']],
q:['Which letter is silent in castle?','T','S'],fakes:['ss','k','im'],words:`g(h)ost | A ___ floated through the wall.
cas(t)le | The king lives in a stone ___.
wres(t)le | The two bears began to ___.
mus(c)le | Lift weights to build ___.
s(c)issors | Cut the paper with ___.
s(c)ene | The last ___ of the play made me cry.
(rh)yme | Cat and hat are words that ___.
(rh)ythm | Clap your hands to the ___ of the drum.
sa(l)mon | The bear caught a pink ___.
colum(n) | Add up the numbers in this ___.`},
{k:'in im il ir',t:'Not, not, not!',boss:'Impossibill',chant:'In says not, but it likes to blend. It copies the letter it meets, my friend!',
beats:[['i n:mad','In can mean not. Not correct is incorrect. Not visible is invisible.'],['i m:hat p','N is hard to say before P or M, so it changes into M. Impossible, impatient, immature.'],['i l:hat l e g a l','Before L it turns into L, and before R into R. Illegal, irregular. That is why they have doubles!']],
q:['What is not legal?','illegal','inlegal'],fakes:['un','em','ill'],words:`(in)correct | The answer was ___, so I tried again.
(in)visible | The ___ man left only footprints.
(in)credible | What an ___ goal from halfway!
(in)active | The volcano has been ___ for years.
(im)possible | It is ___ to lick your own elbow.
(im)patient | He was too ___ to wait in line.
(im)mature | Pulling faces at the teacher is ___.
(il)legal | It is ___ to steal a car.
(il)logical | A square wheel is an ___ idea.
(ir)regular | The coast has an ___ shape.`},
{k:'sub super',t:'Under, over and between',boss:'Super Subby',chant:'Sub goes under and super goes high. Inter goes between as the messages fly!',
beats:[['s u b:zz','Sub means under. A submarine goes under the sea. Marine means sea!'],['s u p e r:crown','Super means above or beyond. A superhero is way beyond an ordinary hero.'],['i n t e r','Inter means between. The internet joins the nets between computers.']],
q:['What does sub mean?','Under','Over'],fakes:['sup','soup','enter'],words:`(sub)marine | The ___ dived deep under the sea.
(sub)way | In New York you can ride the ___.
(super)hero | My favourite ___ can fly.
(super)market | We buy our milk at the ___.
(inter)net | You can look it up on the ___.
(inter)view | The reporter did an ___ with the player.
(mid)night | The clock strikes twelve at ___.
(fore)head | She wiped the sweat from her ___.
(fore)cast | The weather ___ says rain.
(under)water | Goggles help you see ___.`},
{k:'uni tri',t:'Numbers hiding in words',boss:'Triple Trouble',chant:'Uni is one and tri is three. Octo is eight, as you can see!',
beats:[['u n i:crown','Uni means one. A unicorn has one horn. A uniform is one form for everyone.'],['t r i:crown','Tri means three. A triangle has three angles and a tricycle has three wheels.'],['o c t o:hat','Octo means eight. An octopus has eight arms. October was once the eighth month!']],
q:['How many years in a decade?','Ten','A hundred'],fakes:['you','try','sent'],words:`(uni)corn | The ___ had one shiny horn.
(uni)form | I wear a ___ to school.
(tri)angle | A ___ has three sides.
(tri)cycle | My little brother rides a ___.
(tri)ple | She won a gold medal and set a ___ jump record.
(quar)ter | Cut the pizza so we each get a ___.
(octo)pus | An ___ has eight arms.
(Octo)ber | The month after September is ___.
(dec)ade | Ten years is a ___.
(cent)ury | One hundred years is a ___.
(centi)metre | My fingernail is about one ___ wide.`},
{k:'ie ei',t:'I before E, except after C',boss:'Chief Mischief',chant:'I before E, except after C, when the two of them together say E!',
beats:[['i:crown e','When the sound is E, I usually goes first. Field, thief, chief, shield.'],['c e:crown i','But right after C, they swap. Receive, ceiling, receipt.'],['w e:mad i r d','Weird breaks the rule, because weird is weird! So does protein.']],
q:['Which one is right?','ceiling','cieling'],fakes:['ee','ea','e'],words:`f(ie)ld | The cows are eating grass in the ___.
sh(ie)ld | The knight held up his ___.
th(ie)f | The ___ ran off with the jewels.
ch(ie)f | The fire ___ gave the order.
n(ie)ce | My brother's daughter is my ___.
shr(ie)k | I heard a loud ___ from the haunted house.
br(ie)f | Keep it ___, we only have a minute.
rec(ei)ve | Did you ___ my letter?
c(ei)ling | A spider is hanging from the ___.
rec(ei)pt | The shop gave me a ___ for my shoes.
w(ei)rd | That green sandwich smells ___.`},
{k:'ch',t:'Greek chaos, French chic',boss:'Chaos Chorus',chant:'Greek says k in chaos and choir. French says sh, like a chef by the fire!',
beats:[['c h:crown a o s','Words from Greek use c-h for the K sound. Chaos, echo, anchor, stomach.'],['a c h e:zz','Ache has the same c-h. Now join it up: headache, toothache, stomach ache. Ouch!'],['c h:hat e f','Words from French use c-h for sh. Chef, parachute, moustache.']],
q:['What sound does c-h make in echo?','k','sh'],fakes:['k','sh','ck'],words:`e(ch)o | Shout in the cave and hear the ___.
(ch)aos | It was ___ when the goats got into the shop.
an(ch)or | The sailors dropped the ___.
stoma(ch) | My ___ rumbles when I am hungry.
(ch)orus | Everyone sang the ___ together.
heada(ch)e | Loud music gives me a ___.
or(ch)estra | She plays violin in the ___.
(ch)emist | We bought medicine at the ___.
(ch)ef | The ___ cooked a five-star dinner.
para(ch)ute | He jumped from the plane with a ___.
mousta(ch)e | Grandpa curls the ends of his ___.`},
{k:'twins 3',t:'More sound-alikes',boss:'The Echo Twins',chant:'Read the whole sentence before you begin. The meaning will tell you which word to put in!',
beats:[['a l o u d','Aloud has loud inside it, so you can hear it. Allowed means you may.'],['w e a:crown t h','Weather has eat in it. Eat outside in good weather! Whether is for choosing, like which.'],['s t e e l:mad','Steel is a metal. Steal is what thieves do. Steal has tea in it, so someone will steal your tea!']],
q:['Are we ___ to go in?','allowed','aloud'],fakes:['ow','oo','ur'],words:`w(ea)ther | The ___ is hot and sunny today.
(wh)ether | I don't know ___ to laugh or cry.
all(ow)ed | You are not ___ to run by the pool.
al(ou)d | The teacher read the story ___.
st(ea)l | It is wrong to ___.
st(ee)l | The bridge is made of strong ___.
gr(oa)n | The bad joke made us all ___.
gr(ow)n | My feet have ___ two sizes.
b(e)rry | I picked a ripe red ___ from the bush.
b(u)ry | Dogs like to ___ their bones.`},
{k:'double 2',t:'To double or not to double',boss:'Regretta',chant:'If the end is strong, then double it long! If the start has the beat, leave it neat!',
beats:[['b e g i n:crown','Say begin. The loud part is at the end: be-GIN. So double the N. Beginning!'],['o:crown p e n','Say open. The loud part is at the start: O-pen. So leave it alone. Opening!'],['t r a v e l l','L is greedy. In Australia, we double it anyway. Travelled, cancelled.']],
q:['Which one is right?','beginning','begining'],fakes:['n','t','l'],words:`begi(nn)ing | Start at the ___ of the book.
forgo(tt)en | I have ___ my lunch again.
regre(tt)ed | He ___ eating the whole cake.
permi(tt)ed | Dogs are not ___ on this beach.
prefe(rr)ed | She ___ the blue one.
trave(ll)ed | We ___ to Perth by train.
cance(ll)ed | The match was ___ because of rain.
visi(t)ed | We ___ Grandma on Sunday.
ope(n)ing | I heard the door ___.
garde(n)ing | Mum put on her ___ gloves.`},
{k:'ough 2',t:'The trickiest four letters',boss:'Naughty Dotty',chant:'Cough and dough and plough and thorough. Learn them today and you will know them tomorrow!',
beats:[['o u g h:mad','Four letters, lots of sounds! Cough says off. Dough says oh. Plough says ow.'],['a u g h:crown t','Daughter, naughty and taught all share a-u-g-h-t. It says ort.'],['l a u g h t e r','Put S in front of laughter and it is slaughter. The sound changes completely. What a wild word!']],
q:['What does the end of cough sound like?','off','oh'],fakes:['off','ort','ow'],words:`c(ough) | Cover your mouth when you ___.
d(ough) | Roll out the pizza ___.
pl(ough) | The farmer used a ___ to dig the field.
dr(ough)t | No rain fell during the long ___.
thor(ough) | Give your teeth a ___ clean.
f(ough)t | The knights ___ with swords.
d(augh)ter | The queen has one son and one ___.
n(augh)ty | The ___ puppy ate my homework.
t(augh)t | My uncle ___ me how to fish.
l(augh)ter | We heard ___ from the next room.`},
{k:'long 2',t:'Words people always get wrong',boss:'Baron Botch',chant:'There is a rat in separate! Find the small word and it all falls straight!',
beats:[['a r a t:mad','There is a rat in separate! Sep, a rat, e. Once you see it, you cannot forget it.'],['p r o b a b','Probably is probable with a Y. Say all three beats: prob-ab-ly.'],['m e d i c:crown','A medic gives you medicine. Hear the C change from hard to soft.']],
q:['What animal hides in separate?','A rat','A cat'],fakes:['er','e','i'],words:`sep(arat)e | Put the eggs in a ___ bag.
calend(ar) | I marked my birthday on the ___.
lib(rar)y | I borrowed a book from the ___.
ordin(ary) | It was just an ___ day until the aliens came.
prob(ab)ly | It will ___ rain, so take a coat.
partic(ular) | I like one ___ kind of cheese.
pop(ular) | Soccer is a very ___ sport.
exper(i)ment | Our science ___ went bang!
medi(c)ine | Take this ___ twice a day.
op(po)site | Hot is the ___ of cold.`},
{k:'strength',heart:1,t:'Heart words: strong stuff',boss:'Major Strength',chant:'Hear the G in strength and in length. Breath is short, but breathe has the strength!',
beats:[['s t r e n g:crown','Strength comes from strong, and length comes from long. That is why they both keep the G.'],['b r e a t h e','Breath is the thing. Breathe is the doing, and it has an extra E to stretch out the sound.'],['k:shh n o w l e d g','Knowledge has know inside it. Know, ledge. Picture all you know, sitting on a ledge.']],
q:['Which one do you do?','breathe','breath'],fakes:['nth','eeth','nol'],words:`stre(ng)th | It took all my ___ to lift it.
le(ng)th | Measure the ___ of the rope.
br(ea)th | Take a deep ___ and jump.
br(ea)the | Fish ___ through their gills.
(kn)ow(ledge) | Her ___ of dinosaurs is amazing.
gramm(ar) | Good ___ helps people understand you.
a(dd)re(ss) | Write your name and ___ on the envelope.
ac(tually) | I thought it was a stick, but it was ___ a snake.
occa(s)ion | A wedding is a special ___.
po(ss)e(ss) | Do you ___ a magic wand?
n(eigh)bour | Our next-door ___ has a parrot.`}];
/* Year 5: word parts from Latin, Greek and beyond, tricky endings and words that keep adults guessing. */
const YEAR5=[
{k:'able ible',t:'Can you do it?',boss:'Horribelle',chant:'If the whole word stands on its own, it is able. If only a piece is left, it is probably ible!',
beats:[['a b l e:crown','Comfort is a whole word, so it takes able. Comfortable. Enjoy, enjoyable. Wash, washable.'],['i b l e:mad','Take ible off horrible and you get horr. That is not a word! So it takes ible.'],['v a l u:shh a b l e','A silent E usually leaves. Value, valuable. Adore, adorable. But sensible breaks the rule, which is not very sensible.']],
q:['Which one is right?','horrible','horrable'],fakes:['uble','abel','ibel'],words:`comfort(able) | This old couch is so ___ that I fell asleep.
enjoy(able) | We had an ___ day at the beach.
reli(able) | My ___ old bike has never broken down.
valu(able) | The museum guards a ___ diamond.
avail(able) | Sorry, there are no tickets ___.
ador(able) | Look at that ___ sleeping puppy.
terr(ible) | The burnt toast tasted ___.
horr(ible) | A ___ smell came from my lunch box.
sens(ible) | Wear ___ shoes for the long hike.
flex(ible) | Gymnasts have very ___ bodies.
respons(ible) | Who is ___ for this mess?`},
{k:'ance ence',t:'Ants and tents',boss:'Elegant Elephant',chant:'Distant has an ant, so distance has one too. Silent has a tent pole, so silence follows through!',
beats:[['a n t:crown','You cannot hear the difference between ant and ent at the end of a word. So use its family.'],['d i s t:mad a n t','Distant has an ant, so distance keeps the A. Elegant, elegance. Important, importance.'],['s i l e n t:shh','Silent has e-n-t, so silence keeps the E. Confident, confidence. Patient, patience.']],
q:['Distant goes with which word?','distance','distence'],fakes:['ince','unt','anse'],words:`dist(ance) | We could see the mountains in the ___.
entr(ance) | The ___ to the cave was hidden.
import(ant) | It is ___ to drink water on hot days.
eleg(ant) | She wore a long, ___ gown to the ball.
assist(ant) | The magician sawed his ___ in half.
sil(ence) | There was total ___ in the exam room.
differ(ence) | Can you spot the ___ between the two pictures?
evid(ence) | The detective searched for ___.
audi(ence) | The ___ clapped and cheered.
confid(ent) | I feel ___ that we will win.
pati(ent) | Be ___, it is almost your turn.
excell(ent) | That was an ___ goal!`},
{k:'cial tial',t:'Suspicious endings',boss:'Sir Suspicious',chant:'Space gives spacious, grace gives gracious. Caution, cautious. How audacious!',
beats:[['c i a l:crown','These say shul. After a vowel it is usually c-i-a-l. Social, official.'],['t i a l:crown','After a consonant it is usually t-i-a-l. Partial, essential.'],['c i o u s:hat','And these say shus. If the family word has c-e, use c. Space, spacious. If it has t-i-o-n, use t. Caution, cautious.']],
q:['Space turns into which word?','spacious','spatious'],fakes:['shul','sial','shus'],words:`so(cial) | Ants are ___ insects that live in groups.
offi(cial) | The ___ score was two all.
artifi(cial) | Those flowers are plastic, so they are ___.
par(tial) | We saw a ___ eclipse of the moon.
essen(tial) | Water is ___ for life.
poten(tial) | You have the ___ to be a great artist.
deli(cious) | Your chocolate cake is ___.
pre(cious) | Gold is a ___ metal.
suspi(cious) | The dog was ___ of the man in the mask.
spa(cious) | The new house has a ___ kitchen.
cau(tious) | Be ___ when you cross the road.
ambi(tious) | It was an ___ plan to climb the mountain.`},
{k:'Greek parts',t:'Greek building blocks',boss:'Professor Telescope',chant:'Tele is far and phone is a sound. Graph is for writing. Swap them around!',
beats:[['t e l e:crown','Tele is Greek for far. Telescope: far look. Telephone: far sound. Television: far sight.'],['g r a p h:crown','Graph means write or draw. Photograph is drawing with light. Autograph is writing your own name.'],['b i o:crown l o g y','Bio is life and ology is the study of. Biology! Geo is Earth, so what is geology?']],
q:['What does tele mean?','Far','Loud'],fakes:['fone','graf','tella'],words:`(tele)scope | Look at Saturn through the ___.
(tele)phone | The ___ rang in the middle of the night.
photo(graph) | Smile while I take your ___.
auto(graph) | The cricketer signed an ___ on my hat.
para(graph) | Start a new ___ on the next line.
(geo)graphy | We learn about countries in ___.
bio(logy) | In ___ you study living things.
techno(logy) | Phones and robots are kinds of ___.
micro(scope) | You can see tiny germs with a ___.
(thermo)meter | The ___ says it is forty degrees.`},
{k:'Latin parts',t:'Roman building blocks',boss:'The Eruptor',chant:'Rupt means break and struct means build. Port means carry till the ship is filled!',
beats:[['r u p t:mad','Rupt is Latin for break. A volcano breaks out: erupt. You break in while I talk: interrupt!'],['s t r u c t','Struct means build. Construct a tower. A structure is a thing that has been built.'],['p o r t:crown','Port means carry. Export is carry out. Import is carry in. Transport is carry across.']],
q:['What does rupt mean?','Break','Run'],fakes:['ruped','struk','scribe'],words:`e(rupt) | The volcano could ___ at any moment.
inter(rupt) | Please don't ___ me when I am talking.
con(struct) | They plan to ___ a bridge over the river.
(struct)ure | The Eiffel Tower is a tall steel ___.
trans(port) | Buses and trains are public ___.
ex(port) | Farmers ___ wool to other countries.
in(spect) | The officer will ___ your bag.
(spect)ator | One ___ caught the ball in the stands.
de(scribe) | Can you ___ the person you saw?
pre(dict) | Nobody can ___ the future.
manu(script) | The monk wrote the ___ by hand.`},
{k:'silent 2',t:'Letters with a secret',boss:'Silent Nightmare',chant:'Solemn and column, condemn and hymn. The N at the end is as quiet as him!',
beats:[['d e b:ghost t','Debt was once spelt without a B. Then scholars added one, just to show it came from the Latin debitum.'],['s o l e m n:shh','The N in solemn is silent. But listen to solemnity. There it is! It wakes up when the word gets longer.'],['s i:heart g:shh n','Foreign and campaign hide a G, just like sign and design.']],
q:['Which letter is silent in debt?','B','D'],fakes:['m','tt','ain'],words:`de(b)t | He paid back his ___ of ten dollars.
su(b)tle | There is a ___ hint of lemon in this cake.
plum(b)er | The ___ fixed our leaking tap.
tom(b) | They found gold in the pharaoh's ___.
hym(n) | The choir sang a ___ in church.
solem(n) | His face was ___ at the funeral.
condem(n) | We all ___ cruelty to animals.
forei(g)n | She collects coins from ___ countries.
campai(g)n | They ran a ___ to save the forest.
desi(g)n | I will ___ my own T-shirt.
ai(s)le | The bride walked down the ___.`},
{k:'French',t:'Words from France',boss:'Monsieur Baguette',chant:'Ballet and buffet, the T will not speak. Antique and unique both finish with eek!',
beats:[['b a l l e t:shh','English borrowed thousands of words from French. In ballet, buffet and bouquet, the final T stays silent.'],['q u e:crown','At the end of a French word, q-u-e just says K. Antique, unique, mosque.'],['g u e:crown','And g-u-e just says G. League, vague, fatigue.']],
q:['How does ballet end when you say it?','With an A sound','With a T sound'],fakes:['ay','eek','gg'],words:`ball(et) | She wore pink shoes to her ___ class.
buff(et) | We ate as much as we liked at the ___.
bou(quet) | He gave her a ___ of roses.
ba(guette) | We bought a long, crusty ___ for lunch.
anti(que) | That ___ clock is two hundred years old.
uni(que) | Every snowflake is ___.
mos(que) | They went to the ___ to pray.
lea(gue) | Our team is on top of the ___.
va(gue) | I have only a ___ idea of the way.
rest(au)rant | We had dinner at an Italian ___.
s(ou)venir | I bought a tiny Eiffel Tower as a ___.`},
{k:'world',t:'Words from around the world',boss:'Kooky Kookaburra',chant:'Kangaroo, wombat and billabong too. The first Australians gave these words to you!',
beats:[['k a n g a:crown','Kangaroo comes from Guugu Yimidhirr, a language of north Queensland. Sailors on the Endeavour wrote it down in 1770.'],['w o m b a t:heart','Koala, wombat and boomerang come from Dharug, the language of the Sydney area.'],['t:shh s u n a m i','Tsunami is Japanese for harbour wave. Safari is Swahili for a journey. Pyjamas came from India!']],
q:['Which language gave us wombat?','Dharug','French'],fakes:['oo','rr','ll'],words:`kangar(oo) | The ___ had a joey in its pouch.
k(oa)la | The ___ slept in a gum tree.
w(o)mbat | A ___ digs a burrow with its claws.
b(oo)merang | Throw the ___ and it comes back.
bi(ll)abong | The swagman camped by the ___.
kookabu(rr)a | The ___ laughed at us from the fence.
(ts)unami | The earthquake caused a huge ___.
safar(i) | We saw lions on our African ___.
p(y)jamas | Put on your ___ and go to bed.
shamp(oo) | Wash your hair with ___.
volcan(o) | Hot lava poured out of the ___.
(yogh)urt | I had banana and ___ for breakfast.`},
{k:'plurals',t:'Peculiar plurals',boss:'Potato Mosquito',chant:'Potatoes have toes and heroes do too! Pianos have none, just black keys and blue!',
beats:[['t o e:crown s','Potatoes, tomatoes and heroes all have toes, or at least an O and an E and an S.'],['p i a n o s:hat','But short names and music words just take S. Pianos, videos, photos.'],['c a c t i:crown','Latin and Greek words keep their old plurals. One cactus, two cacti. One crisis, two crises.']],
q:['More than one potato?','potatoes','potatos'],fakes:['os','ese','uses'],words:`potat(oes) | We dug up a bag of ___.
tomat(oes) | Red ___ grow on our vine.
her(oes) | Firefighters are real ___.
ech(oes) | Our shouts made ___ in the canyon.
mosquit(oes) | I was bitten by three ___.
volcan(oes) | Hawaii has many active ___.
pian(os) | The music shop sells drums and ___.
cact(i) | Those prickly ___ grow in the desert.
fung(i) | Mushrooms are a kind of ___.
g(ee)se | Two ___ chased me across the farm.
oas(es) | Camels drink at the ___ in the desert.
cris(es) | The leader handled two ___ in one week.`},
{k:'twins 4',t:'Words adults mix up',boss:'Principal Pickle',chant:'Ice is a noun, so advice is a thing. The principal is your pal when the school bells ring!',
beats:[['a d v:crown i c e','Ice is a thing, and advice is a thing. Advise, with an S, is what you do.'],['p r a c t:mad i c e','Practice works the same way. Go to practice, the thing. Then practise your kicks, the action.'],['d e s s:heart e r t','Dessert has two S twins because you always want seconds! The dry, sandy desert has only one.']],
q:['Which one is sweet?','dessert','desert'],fakes:['ize','st','el'],words:`adv(ice) | Grandpa always gives me good ___.
adv(ise) | The doctor will ___ you to rest.
pract(ice) | We have football ___ on Mondays.
pract(ise) | You must ___ your violin every day.
pa(ss)ed | The bus ___ my house at eight o'clock.
pa(s)t | We walked ___ the old haunted house.
de(s)ert | Camels can cross the dry ___.
de(ss)ert | We had ice cream for ___.
princi(pal) | The school ___ spoke at assembly.
princi(ple) | Being fair is an important ___.`},
{k:'doubles 3',t:'Double trouble',boss:'Commodore Double',chant:'Necessary: one collar, two sleeves! One C, two S, and everyone believes!',
beats:[['n e c e s s','A shirt is necessary. It has one collar and two sleeves. One C, two S!'],['a c c o m m:crown','Accommodate has room for two Cs and two Ms. It accommodates them all.'],['r r:mad s s:heart','Go really red and smile shyly when you embarrass yourself. Two Rs and two Ss!']],
q:['How many Cs are in necessary?','One','Two'],fakes:['c','m','s'],words:`ne(c)e(ss)ary | Is it ___ to shout so loudly?
a(cc)o(mm)odate | The hotel can ___ fifty guests.
emba(rr)a(ss) | Dad's dancing will ___ me at the party.
reco(mm)end | Which book do you ___?
co(mm)i(tt)ee | The ___ voted for a new playground.
di(s)a(pp)oint | I am sorry to ___ you, but the pool is closed.
a(gg)re(ss)ive | The ___ magpie swooped at us.
su(cc)e(ss) | The school play was a big ___.
o(cc)u(rr)ed | The accident ___ last night.
exa(gg)erate | Don't ___, the fish was not that big!
para(ll)el | Train tracks are ___ lines.
i(mm)ediately | Come here ___!`},
{k:'trans anti',t:'Clever beginnings',boss:'Transformo',chant:'Trans goes across and anti is against. Semi is half, and the rest is just sense!',
beats:[['t r a n s:crown','Trans means across. Translate carries words across to a new language. Transform crosses to a new shape.'],['a n t i:mad','Anti means against. An antidote is given against poison.'],['s e m i:hat','Semi means half. A semicircle is half a circle. Multi means many. Auto means self.']],
q:['What does semi mean?','Half','Many'],fakes:['tranz','ante','simi'],words:`(trans)form | Caterpillars ___ into butterflies.
(trans)late | Can you ___ this into Italian?
(trans)parent | Glass is ___, so you can see through it.
(anti)dote | The nurse gave him the ___ for the snake bite.
(anti)social | Playing loud music at midnight is ___.
(semi)circle | We sat in a ___ around the fire.
(semi)final | If we win the ___, we play for the cup.
(multi)ply | If you ___ six by seven, you get forty-two.
(multi)media | The ___ show had music, film and lights.
(auto)matic | The ___ doors opened by themselves.
(non)sense | Pigs that fly? What ___!`},
{k:'ise ify',t:'Turn it into a doing word',boss:'Terrifying Terry',chant:'Add ise, add ify, add ate, and then a naming word does things again!',
beats:[['i s e:crown','An ending can change the job of a word. Apology is a thing. Apologise is something you do.'],['i f y:crown','Ify means to make. Terrify: make terror. Magnify: make big. Classify: put into a class.'],['r e c o g n','Recognise hides a G that lazy talkers skip. Say it properly: re-cog-nise.']],
q:['Which one is a doing word?','apologise','apology'],fakes:['ize','efy','ait'],words:`organ(ise) | I need to ___ my messy desk.
real(ise) | I didn't ___ that it was so late.
apolog(ise) | You should ___ for breaking the window.
recogn(ise) | I didn't ___ you in that wig!
memor(ise) | Actors must ___ their lines.
magn(ify) | Use the lens to ___ the ant.
ident(ify) | Can you ___ this bird by its call?
terr(ify) | Giant spiders ___ my brother.
class(ify) | Scientists ___ whales as mammals.
celebr(ate) | Let's ___ your birthday with a party.
decor(ate) | We ___ the tree every Christmas.`},
{k:'ary ery ory',t:'The mystery endings',boss:'Mystery Factory',chant:'A baker in a bakery, a victor with a victory. Look for the word inside to solve the mystery!',
beats:[['b a k e r y:crown','A baker works in a bakery. If you can hear a person that ends in e-r, use e-r-y.'],['v i c t o r y','A victor has a victory and a director has a directory. If the person ends in o-r, use o-r-y.'],['s e c r e t:shh','A secretary once kept secrets. Secret plus ary! That is how you remember it.']],
q:['Which word hides in secretary?','secret','secure'],fakes:['airy','ury','iry'],words:`diction(ary) | Look up the word in the ___.
secret(ary) | The school ___ answered the phone.
imagin(ary) | My little sister has an ___ friend.
milit(ary) | The soldiers marched past the ___ base.
bak(ery) | The ___ smells of fresh bread.
discov(ery) | The dinosaur bone was an amazing ___.
myst(ery) | Who ate the last biscuit? It is a ___.
machin(ery) | The factory is full of noisy ___.
fact(ory) | They make chocolate at the ___.
vict(ory) | The team celebrated their ___.
mem(ory) | An elephant has a very good ___.
categ(ory) | Which ___ does this word belong in?`},
{k:'hidden',t:'Words inside words',boss:'Hidden Harry',chant:'Look for the iron in environment. Find who will govern in government!',
beats:[['g o v e r n:crown','To govern is to rule. So the government needs its N, even if nobody says it.'],['i r o n:mad','There is iron in the environment. E-n-v, iron, m-e-n-t.'],['l i a:hat m','Who sits in parliament? Liam does! Par, Liam, ment.']],
q:['What is hiding in environment?','iron','ironing'],fakes:['er','ir','le'],words:`gover(n)ment | The ___ makes the laws.
env(iron)ment | Pick up rubbish to protect the ___.
par(lia)ment | The leaders argued in ___.
temp(era)ture | The ___ dropped below zero.
veg(eta)ble | A carrot is a ___.
light(n)ing | We saw ___ before we heard the thunder.
twel(fth) | December is the ___ month.
desp(era)te | The lost hikers were ___ for water.
av(era)ge | She is taller than the ___ player.
marve(ll)ous | What a ___ idea!`},
{k:'queue',heart:1,t:'Heart words: the final bosses',boss:'The Grand Finale',chant:'Q stands in front with four in a line. Queue up for the last ones and you will be fine!',
beats:[['q:crown u:shh e:shh u:shh e:shh','Queue is Q with four silent letters waiting in line behind it.'],['y a:heart c:shh h:shh t','Yacht comes from a Dutch word for a fast ship that hunts pirates. The c-h is silent now.'],['s c i e n c e:crown','Conscience has science inside it. Con, science. Conscious keeps the s-c-i too.']],
q:['How many silent letters queue behind the Q?','Four','Two'],fakes:['kew','ot','sh'],words:`q(ueue) | We stood in a long ___ for ice cream.
y(ach)t | They sailed the ___ around the island.
sol(di)er | The ___ polished his boots.
con(sci)ence | My guilty ___ kept me awake.
con(sci)ous | The boxer was still ___ after the fall.
g(ua)rantee | We ___ you will love this game.
a(wkw)ard | There was an ___ silence after my joke.
famil(iar) | That song sounds ___.
an(ci)ent | The pyramids are in ___ Egypt.
l(ei)sure | I like to draw in my ___ time.`}];
/* The last heart words from the UFLI cards, for Year 1 and Year 2. */
const MORE3=[
{k:'give',heart:1,t:'Heart words: the sleepy E',boss:'Snoozy Susie',chant:'Give and live have a sleepy E. Push and pull and full make three!',
beats:[['g i v e:zz','Give and live look like magic E words. But this E is fast asleep, so the I stays short.'],['p u:heart l l','In push, pull and full, the letter U says a short sound, like in book.'],['h a l:shh f','In half, the L is there, but nobody hears it. It tiptoes, just like in walk.']],
q:['What does the E do in give?','It sleeps','It does magic'],fakes:['oo','iv','er'],words:`giv(e) | Please ___ me a hug.
liv(e) | Fish ___ in water.
(u)se | You can ___ my red pencil.
f(u)ll | My cup is ___ to the top.
p(u)sh | I will ___ you on the swing.
p(u)ll | Two horses ___ the cart.
ha(l)f | You can have ___ of my apple.
sh(oe) | I lost one ___ at the beach.
fr(o)nt | We sat in the ___ row.`},
{k:'aunt',heart:1,t:'Heart words: odd ones out',boss:'Oddball Audrey',chant:'Four has a U, but it ran away. Forty has none and it likes it that way!',
beats:[['f o r t y:crown','Four has a U, but forty does not! The U got lost on the way to forty.'],['a n y o n e','Anyone is two small words holding hands: any and one. Look for the small words inside.'],['t e a r:mad','Here, tear rhymes with bear, pear and wear. Please do not tear the bear!']],
q:['Which one is right?','forty','fourty'],fakes:['ou','air','ar'],words:`any(one) | Is ___ home?
(au)nt | My ___ is my mum's sister.
f(or)ty | Four tens make ___.
for(ward) | Take one step ___ and touch the wall.
back(ward) | He fell ___ into the pool.
t(ear) | Don't ___ the page out of the book.
pr(o)ve | Can you ___ that you are right?
f(a)lse | The answer is either true or ___.
j(our)nal | I write in my ___ every night.`}];
/* The order the child meets them, one row for each world. An id never changes, because saved progress uses it. */
GRADE2.forEach((l,i)=>Object.assign(l,{id:String(i),m:i}));
GRADE1.forEach((l,i)=>Object.assign(l,{id:'g'+i,m:20+i}));
HEARTS.forEach((l,i)=>Object.assign(l,{id:'h'+i,m:25+i}));
MORE1.forEach((l,i)=>Object.assign(l,{id:'n'+i,m:28+i}));
MORE2.forEach((l,i)=>Object.assign(l,{id:'e'+i,m:41+i}));
MORE3.forEach((l,i)=>Object.assign(l,{id:'x'+i,m:95+i}));
YEAR3.forEach((l,i)=>Object.assign(l,{id:'t'+i,m:50+i}));
YEAR4.forEach((l,i)=>Object.assign(l,{id:'f'+i,m:64+i}));
YEAR5.forEach((l,i)=>Object.assign(l,{id:'v'+i,m:79+i}));
/* Everyday words: the plain words children write most, sorted by pattern. */
const EVERY1=[
{k:'a',t:'Snap goes the short a',boss:'Apple Snapper',chant:'Apple, apple! Open wide and snap! Cat and man and sad and bad!',
beats:[['c a:mad t','The first sound in apple opens your mouth wide, like a big bite.'],['a n d','And is the busiest word you own. Listen for all three sounds.'],['s a:heart d','Change one letter and sad turns into bad, had or sat. Try it!']],
q:['Which word has a short a?','man','made'],fakes:['e','u','ai'],words:`(a)t | Meet me ___ the gate.
(a)m | I ___ six years old.
(a)n | She ate ___ orange.
(a)nd | I like peas ___ corn.
h(a)d | We ___ pizza for tea.
b(a)d | That was a ___ dream.
s(a)d | The ___ boy lost his kite.
m(a)n | The ___ has a long beard.
r(a)n | The dog ___ after the stick.
c(a)t | My ___ likes to nap in the sun.
s(a)t | Grandpa ___ in his chair.
d(a)d | My ___ makes the best pancakes.`},
{k:'e',t:'The short e egg',boss:'Eggy Meg',chant:'Egg, egg, egg! Crack it on the bed! Ten red pets went off to get fed!',
beats:[['r e:mad d','Listen to the first sound in egg. You hear it in red and bed too. Crack!'],['w e n t','Went has four sounds. Do not lose the N, it hides behind the E.'],['w e l:heart l:heart','Well ends in twins, just like bell and tell.']],
q:['Which one is right?','went','wet to the shop'],fakes:['i','a','ea'],words:`g(e)t | Please ___ your hat.
l(e)t | Mum ___ me stay up late.
r(e)d | A fire truck is ___.
b(e)d | It is time to go to ___.
p(e)t | My ___ is a fluffy rabbit.
t(e)n | I can count up to ___.
w(ell) | You did very ___ today.
w(e)nt | We ___ to the zoo.
(e)nd | This is the ___ of the book.
h(e)lp | Can you ___ me carry this?
n(e)xt | Who is ___ in line?
f(ell) | The cup ___ on the floor.`},
{k:'i',t:'The itchy short i',boss:'Itchy Iggy',chant:'Itchy, itchy, itchy! Scratch it with a stick! Big and hit and six and quick!',
beats:[['b i:mad g','The first sound in insect is quick and itchy. You hear it in big and six.'],['h i m','It, in, if and him are tiny. Say them fast and spell every sound.'],['w i l:heart l:heart','Will and still end in twins, so write the L two times.']],
q:['How does still end?','ll','l'],fakes:['e','y','ee'],words:`(i)t | Look at the puppy, ___ is so small.
(i)n | The milk is ___ the fridge.
(i)f | We can swim ___ it is hot.
h(i)m | I gave ___ a high five.
d(i)d | We ___ a puzzle together.
b(i)g | An elephant is very ___.
b(i)t | Can I have a ___ of cake?
h(i)t | She ___ the ball with a bat.
s(i)x | A beetle has ___ legs.
w(ill) | I ___ see you tomorrow.
st(ill) | Sit ___ while I cut your hair.
th(i)ng | What is that slimy ___?`},
{k:'o',t:'The short o octopus',boss:'Octopus Todd',chant:'Octopus, octopus! Hop, stop, pop! Got a hot dog on the top!',
beats:[['h o:mad t','Say octopus. Your mouth goes round at the start. It does that in hot and dog too.'],['b o x:crown','X does the job of K and S all by itself. So box needs only three letters.'],['s t o p','Stop starts with two sounds, S and T. Say it slowly and catch them both.']],
q:['Which one is right?','box','boks'],fakes:['a','u','aw'],words:`(o)n | Put the lid ___ the pot.
g(o)t | I ___ a letter from Nan.
n(o)t | It is ___ time for bed yet.
h(o)t | The soup is too ___ to eat.
l(o)t | We picked a ___ of apples.
d(o)g | The ___ wags its tail.
b(o)x | The toys are in a big ___.
t(o)p | He climbed to the ___ of the hill.
st(o)p | Cars must ___ at a red light.
l(o)ng | A snake has a ___ body.
(o)ld | The ___ tree is very tall.
sh(o)t | She took a ___ at the goal.`},
{k:'u',t:'Up jumps the short u',boss:'Grubby Gus',chant:'U, u, up! Mud on my mum! Run for the bus, it is so much fun!',
beats:[['u:mad p','Short u sounds like you got a surprise. Uh!'],['b u t','But, bus and run have three sounds and three letters. Easy!'],['j u s t','Just has two sounds at the end, s and t. Say them both.']],
q:['Which one is right?','just','jus'],fakes:['o','a','oo'],words:`(u)p | The balloon went ___ into the sky.
(u)s | Come and play with ___.
b(u)t | I like jam ___ not honey.
b(u)s | The school ___ is yellow.
r(u)n | How fast can you ___?
f(u)n | The party was so much ___.
m(u)m | My ___ reads to me at night.
j(u)st | I ___ missed the train.
st(uff) | My bag is full of ___.
(u)nder | The cat hid ___ the bed.
(u)pon | Once ___ a time there was a queen.
p(u)ppy | The ___ chewed my shoe.`},
{k:'a_e',t:'Magic e makes A say its name',boss:'Gamey Jamey',chant:'E at the end, do not make a sound! Make A shout its name all around!',
beats:[['g a:mad m e:shh','The E on the end is silent, but it makes A shout its own name.'],['m a d e:crown','Take the E off made and you get mad. That E does a big job!'],['p l a c e','In place and face, the C sits next to E, so it goes soft like S.']],
q:['Which word is right?','name','naim'],fakes:['ai','ay','a'],words:`m(a)d(e) | Dad ___ a cake.
m(a)k(e) | Let's ___ a cubby house.
g(a)v(e) | Nan ___ me a book.
g(a)m(e) | This ___ is fun to play.
n(a)m(e) | My dog's ___ is Rex.
s(a)m(e) | We have the ___ hat.
(a)t(e) | The bird ___ the crumbs.
f(a)c(e) | Wash your ___ with soap.
pl(a)c(e) | The park is my best ___.
l(a)t(e) | Hurry up or we will be ___.`},
{k:'i_e',t:'Magic e gets I, O and U',boss:'Spike the Magic Bike',chant:'Ride a bike and woke a mole! E is silent on the whole!',
beats:[['r i:mad d e:shh','Magic e works on I too. Rid turns into ride!'],['w o:mad k e:shh','And on O. Woke and drove both say oh.'],['f i v e','Listen to five. The I says its name and the E stays quiet.']],
q:['Which word is right?','five','fiv'],fakes:['ie','oa','y'],words:`f(i)v(e) | I have ___ fingers on one hand.
r(i)d(e) | Can I ___ your horse?
l(i)f(e) | A butterfly has a short ___.
n(i)c(e) | It was ___ of you to share.
f(i)r(e) | We sat around the camp ___.
b(i)t(e) | Take a ___ of this apple.
w(o)k(e) | I ___ up before the sun.
dr(o)v(e) | Mum ___ us to the beach.
(u)s(e)d | I ___ all the blue paint.`},
{k:'old',t:'Old gold',boss:'Goldie Coldtoes',chant:'Old, cold, gold, told! O says its name and it is bold!',
beats:[['g o:crown l d','Before L D, the letter O says its own name. No magic e needed!'],['m o:crown s t','Most does it too, and so does ghost.'],['t o l d','Told means someone said it. Told, not telled!']],
q:['Which one is right?','told','tolled a story'],fakes:['oa','ow','oe'],words:`c(ol)d | Ice cream is ___.
g(ol)d | The pirate found ___ coins.
t(ol)d | Dad ___ us a funny story.
m(o)st | Who has the ___ points?
al(so) | I play drums and ___ sing.
k(i)ng | The ___ wore a crown.
k(e)pt | She ___ the shell in a jar.
f(e)lt | I ___ happy when we won.
f(ew) | Only a ___ grapes are left.`},
{k:'ee',t:'More ee and ea',boss:'Peabody Green',chant:'Green team, eat your greens! Need a week to eat those beans!',
beats:[['n e:crown e:crown d','Two E letters side by side say ee, as in need and week.'],['e:crown a:shh t','E and A can say ee too. The A stays quiet in eat and team.'],['e v e n','Even is odd! One E says its name all by itself.']],
q:['Which one can you do to a plum?','eat','eet'],fakes:['ey','e','ie'],words:`n(ee)d | Plants ___ water to grow.
w(ee)k | There are seven days in a ___.
gr(ee)n | Frogs are often ___.
(ea)t | Monkeys love to ___ bananas.
t(ea)m | Our ___ won the match.
(e)ven | Two, four and six are ___ numbers.
y(ear) | My birthday comes once a ___.
scr(ea)m | Did you hear that loud ___?
m(ea)n | It is ___ to call people names.
r(ea)d | We ___ a book every night.`},
{k:'oo',t:'Cool pool',boss:'Loopy Moonpool',chant:'Cool, cool, jump in the pool! Took a good look, that is the rule!',
beats:[['p o:crown o:crown l','In pool, room and cool, the two O letters say a long oo, like a ghost.'],['t o:shh o:shh k','In took, they say a short sound, just like in book and look.'],['r o o m','Say it both ways and see which one makes a real word.']],
q:['Which word sounds like book?','took','pool'],fakes:['u','ou','ew'],words:`r(oo)m | Tidy up your ___, please.
p(oo)l | We swim in the ___.
c(oo)l | It is ___ in the shade.
t(oo)k | He ___ the last biscuit.
f(oo)tball | We kick the ___ at lunch.
sch(oo)lbag | My lunch is in my ___.
sp(oo)n | Eat your soup with a ___.
r(oo)f | Rain fell on the ___.`},
{k:'ow',t:'Lost and found',boss:'Hound of the Ground',chant:'Ow, ow, a brown cow in town! Found it, found it, on the ground!',
beats:[['f o:mad u:mad n d','O and U say ow in the middle, like you stubbed your toe.'],['t o:mad w:mad n','O and W say ow too, often before an N.'],['g r o u n d','Ground, found and round all rhyme. Learn one and get them all.']],
q:['Which one is right?','found','fownd'],fakes:['oa','ow','au'],words:`f(ou)nd | I ___ a coin in the grass.
gr(ou)nd | The leaf fell to the ___.
t(ow)n | We live in a small ___.
br(ow)n | The bear is big and ___.
r(ou)nd | A ball is ___.
sh(ou)t | You don't need to ___.
l(ou)d | Thunder is very ___.
cl(ou)d | A dark ___ covers the sun.
cr(ow)d | A big ___ came to watch.
(ou)ch | I said ___ when I hit my toe.`},
{k:'in + side',t:'Two words in one',boss:'Everybody Eddie',chant:'Some and one make someone! Every, any, stick them, done!',
beats:[['s o m e:heart o n e:heart','Someone is some and one holding hands. You can spell both already!'],['i n s i d e','In and side make inside. Out and side make outside.'],['e v e r y','Every has a sneaky E in the middle that you hardly hear. Ev-er-y!']],
q:['Which two words make weekend?','week and end','we and kend'],fakes:['sum','evry','wun'],words:`in(side) | Come ___, it is raining.
out(side) | Let's play ___ in the sun.
(some)one | Can ___ open the door?
(every)one | Did ___ get a slice of cake?
(every)thing | We packed ___ for the trip.
(any)thing | Is there ___ in the box?
week(end) | We go camping on the ___.
(no)body | There was ___ at home.
my(self) | I made this all by ___.
grand(ma) | My ___ knits warm socks.`}];
const EVERY2=[
{k:'ed',t:'E D has three voices',boss:'Shouty Eddie',chant:'Walked says t and played says d! Wanted, wanted, count to three!',
beats:[['w a l k e:zz d:mad','In walked and jumped, E D sounds like t. But you still write E D!'],['p l a y e:zz d','In played and turned, E D sounds like d.'],['w a n t e:mad d:mad','In wanted and started, you hear all of it. Want-ed!']],
q:['Which one is right?','jumped','jumpt'],fakes:['t','d','id'],words:`play(ed) | We ___ chess all afternoon.
want(ed) | The baby ___ her teddy.
start(ed) | The race ___ with a bang.
look(ed) | He ___ under the rug.
walk(ed) | We ___ to the shops.
jump(ed) | The frog ___ into the pond.
call(ed) | Mum ___ us in for dinner.
open(ed) | She ___ the gift slowly.
turn(ed) | The car ___ left at the corner.
watch(ed) | We ___ the stars come out.
shout(ed) | The coach ___ across the field.
finish(ed) | I ___ my homework early.`},
{k:'ing',t:'Just add ing',boss:'Bling Ding',chant:'Go and going, play and playing! Just add ing, that is what I am saying!',
beats:[['p l a y i n g','Most words just add I N G. Nothing else changes.'],['c o m i n g','Come drops its E first. The E packs its bag when I N G arrives.'],['g e t t i n g','Get doubles its T first, to keep the E short.']],
q:['Which one is right?','coming','comeing'],fakes:['in','eing','ng'],words:`go(ing) | Where are you ___?
play(ing) | The kittens are ___ with string.
do(ing) | What are you ___ after school?
walk(ing) | We are ___ up the hill.
look(ing) | I am ___ for my other sock.
eat(ing) | The panda is ___ bamboo.
com(ing) | My cousins are ___ to stay.
hav(ing) | We are ___ a great time.
ge(tt)ing | It is ___ dark outside.
fly(ing) | The kite is ___ high.`},
{k:'er ir',t:'Bossy R strikes again',boss:'Growly Pearl',chant:'Er and ir and ar and or! Hear that bossy letter roar!',
beats:[['g i r:mad l','When R stands behind a vowel, it takes over and changes the sound.'],['n e v e r:mad','Never, ever and later end in E R, said very softly.'],['h o:shh r:mad s e:shh','In horse, the E on the end is silent.']],
q:['Which one is right?','girl','gerl'],fakes:['ur','ir','a'],words:`g(ir)l | The ___ rode her scooter.
ev(er) | Have you ___ seen a whale?
nev(er) | I have ___ been to the moon.
lat(er) | See you ___, alligator!
d(ar)k | It gets ___ at night.
h(ar)d | The rock is very ___.
p(ar)ty | Will you come to my ___?
h(or)se | The ___ ate a carrot.
m(or)ning | I eat toast every ___.
st(or)y | Tell me a ___ about pirates.`},
{k:'head',heart:1,t:'Heart words: e, a and friends',boss:'Headless Fred',chant:'Head and ready, E A says e! Eyes on both sides, look and see!',
beats:[['h e:heart a:shh d','In head and ready, E and A say e, like egg.'],['b l u:heart e:heart','Blue ends in U E, and the two of them say oo.'],['e:heart y e:heart s','Eyes has an E on each side of the Y, like two eyes and a nose!']],
q:['Which one is right?','ready','reddy'],fakes:['e','er','ie'],words:`h(ea)d | Put a hat on your ___.
r(ea)dy | Are you ___ to go?
(eye)s | Close your ___ and count to ten.
bl(ue) | The sky is bright ___.
h(air) | Brush your ___ before school.
g(i)ant | The ___ was as tall as a tree.
par(e)nts | My ___ like to dance.
m(o)v(ie) | We saw a funny ___.
h(our)s | The trip took three ___.`},
{k:'story',t:'Story time',boss:'The Dragon Writer',chant:'Dragon, monster, forest, king! Clap each part to spell the thing!',
beats:[['d r a g o n','Clap it: drag-on. Spell one clap at a time.'],['s u d:crown d:crown e n l y','Suddenly has twin D letters. Sud-den-ly!'],['s c a r y','Scary has one R. Take off the Y, add E D, and you get scared.']],
q:['How many claps in suddenly?','3','2'],fakes:['ley','on','ist'],words:`drag(on) | The ___ breathed fire.
monst(er) | A hairy ___ lives in my cupboard.
f(or)est | We got lost in the ___.
sud(den)ly | The lights ___ went out.
scar(y) | The cave was dark and ___.
s(c)ared | I was ___ of the thunder.
ex(c)ited | We were so ___ about the trip.
pol(ice) | The ___ car had flashing lights.
choc(o)late | I love ___ cake.
clo(the)s | Hang up your ___.`},
{k:'days',t:'Weekend words',boss:'Saturday Satyr',chant:'Sat-ur-day, U in the middle! Sun-day, sun, that is the riddle!',
beats:[['S:crown a t u:mad r','Saturday starts with sat and has U R in the middle. Sat-ur-day!'],['S:crown u n d a y','Sunday is the day of the sun. Both days need a capital.'],['s e c o n d','Second ends in o-n-d, even though it sounds like und.']],
q:['Which one is right?','Saturday','Saterday'],fakes:['er','un','sat'],words:`Sat(ur)day | We play sport on ___.
Sund(ay) | On ___ we visit Nan.
sec(o)nd | I came ___ in the race.
f(ir)st | Who was ___ to finish?
hap(pen)ed | Tell me what ___ next.
arr(i)ved | The train ___ on time.
repl(ied) | I'm fine, she ___.
g(oa)l | He kicked a ___.
m(igh)t | It ___ rain today.
sm(all) | A mouse is ___.
aw(ay) | The bird flew ___.
I'(ll) | Wait here and ___ get it.`}];
EVERY1.forEach((l,i)=>Object.assign(l,{id:'y'+i,m:97+i}));EVERY2.forEach((l,i)=>Object.assign(l,{id:'z'+i,m:109+i}));
const ORDER=['n0 y0 n1 g0 y1 g1 y3 g2 y2 n2 y4 g4 n4 y8 g3 y9 n5 n3 y7 n6 y5 y6 n7 y10 n8 n9 9 n11 17 y11 h0 n10 18 n12 19 x0','0 1 2 3 4 e0 z1','5 6 7 z2 8 h1 e2','10 z0 11 12 13 14 e1','15 z3 16 e3 z5 e4 z4 e5 x1','h2 e6 e7 e8 t0 t1 t2 t3 t4 t5 t6 t7 t8 t9 t10 t11 t12 t13','f0 f1 f2 f3 f4 f5 f6 f7 f8 f9 f10 f11 f12 f13 f14','v0 v1 v2 v3 v4 v5 v6 v7 v8 v9 v10 v11 v12 v13 v14 v15'];
const LEVELS=ORDER.flatMap((row,w)=>row.split(' ').map(id=>Object.assign([...GRADE1,...GRADE2,...HEARTS,...MORE1,...MORE2,...MORE3,...EVERY1,...EVERY2,...YEAR3,...YEAR4,...YEAR5].find(l=>l.id===id),{world:w,g:[1,2,2,2,2,3,4,5][w]})));
/* d: how hard the games are, from 0 to 28. The first four Year 3 levels are part of the climb, and it stays at the top after them */
{const y1=LEVELS.filter(l=>l.g===1).length,top=LEVELS.findIndex(l=>l.id==='e8')+1;LEVELS.forEach((l,i)=>l.d=l.g===1?i*5/y1:Math.min(28,5+(i-y1)*23/(top-y1)))}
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
["Why did the teddy bear say no to cake?","She was already stuffed!"],["What is brown and sticky?","A stick!"],["What starts with T, ends with T and is full of T?","A teapot!"],["Why did my burp sit an exam?","It wanted to pass!"],
["Why was the maths book so sad?","It had too many problems!"],["Why can't your nose be twelve inches long?","Because then it would be a foot!"],["What do you call a fake noodle?","An impasta!"],["Why did the scarecrow win a prize?","He was outstanding in his field!"],
["What has four letters, sometimes nine, but never five?","Exactly. Count them!"],["Which word has five letters but sounds like one?","Queue. The rest are just waiting in line!"],["Why don't scientists trust atoms?","They make up everything!"],["What is the longest word in the dictionary?","Smiles. There is a mile between the first and last letters!"],
["Why did the full stop break up with the comma?","It wanted the sentence to end!"],["What do you call a dinosaur who knows a lot of words?","A thesaurus!"],["I tried to catch some fog.","I mist!"],["Why are ghosts such bad liars?","You can see right through them!"],
["What do you call a snake who works for the government?","A civil serpent!"],["What do you say to comfort a grammar expert?","There, their, they're!"],["Why can't you hear a pterodactyl on the toilet?","Because the P is silent!"],["What is the difference between a cat and a comma?","A cat has claws at the end of its paws. A comma is a pause at the end of a clause!"],
["How many seconds are there in a year?","Twelve. The second of January, the second of February..."],["What comes once in a minute, twice in a moment, but never in a thousand years?","The letter M!"],["What is the end of everything?","The letter G!"],["What did zero say to eight?","Nice belt!"],
["What do you call a bear with no teeth?","A gummy bear!"],["What kind of songs do planets sing?","Neptunes!"],["I used to hate facial hair.","But then it grew on me!"],["Why was the computer so cold?","It left its windows open!"]];
/* Letter teams: letters that stand together and make one sound. The colour belongs to the sound, so ph, gh and f words match.
   TEAMS: the letters, then each sound they can make: a colour key, what to tell the child, and the words (none listed means all the rest). */
const TEAMS={
sh:{say:'S and H stop saying their own sounds. Together they say shh, like asking for quiet.',by:[['sh','shh']]},
ch:{say:'C and H team up three ways. Mostly they say ch, like a train. Sometimes they say k or shh.',by:[['ch','ch'],['k','k','school schoolbag character echo chaos anchor stomach chorus headache orchestra chemist technology echoes'],['sh','shh','machine machinery chef parachute moustache']]},
th:{say:'Poke out your tongue a little. In thin, th blows air. In this, th buzzes and tickles your tongue.',by:[['th','blows air'],['dh','buzzes',"that them then this with the they these father another their there they're together other mother brother though although weather whether breathe rhythm clothes"]]},
ph:{say:'P and H never say puh or huh here. Together they say f, just like the F in fish.',by:[['f','f']]},
gh:{say:'At the end of a few words, G and H say f, just like ph does.',by:[['f','f','laugh laughter rough tough enough cough']],only:1},
wh:{say:'W and H mostly say w. In who and whole, they say h.',by:[['w','w'],['h','h','who whom whose whole']]},
ck:{say:'C and K both say k, so together they say it just once, after a short vowel.',by:[['k','k']]},
ng:{say:'N and G say ng, like a ringing bell. Feel it hum in your nose.',by:[['ng','ng']]},
tch:{say:'Three letters, one sound. The T is quiet and they all say ch.',by:[['ch','ch']]},
dge:{say:'Three letters, one sound. Together they say j, as in jump.',by:[['j','j']]},
qu:{say:'Q never goes out without U. Together they say kw. In words from French they say k.',by:[['w','kw'],['k','k','bouquet antique unique mosque mosquitoes']]},
kn:{say:'The K is asleep. You only hear n.',by:[['n','n']]},
wr:{say:'The W is asleep. You only hear r.',by:[['r','r']]},
gn:{say:'The G is asleep. You only hear n.',by:[['n','n']]},
mb:{say:'The B is asleep. You only hear m.',by:[['m','m']]}};
/* words where the letters are only neighbours and each keeps its own sound */
const APART='dishonest yacht change dangerous jungle angrily triangle kangaroo fungi darkness recognise magnify remember ambitious wombat embarrass queue'.split(' ');
const setTeams=x=>{const w=x.w.toLowerCase();x.t=[];if(APART.includes(w))return;for(let i=0;i<w.length;i++){const k=['tch','dge',...Object.keys(TEAMS)].find(k=>w.startsWith(k,i));if(!k)continue;const T=TEAMS[k],b=T.by.find(b=>b[2]?.split(' ').includes(w))||(T.only?null:T.by[0]);if(b){x.t.push({k,i,n:k.length,c:b[0],say:b[1]});i+=k.length-1}}};
WORDS.forEach(setTeams);
/* Say it with Sssid: sound practice, one sound at a time. The mouth cues are ours and no speech pathologist has checked them.
   k: letters. as: a word with it. hold: how to write the sound. pairs: this sound against its near miss, both words in the game.
   join: first piece, second piece, the name of the recording, a word that has it (and which part). words: start first, then the end. line: brackets mark the sound. */
const TALK={
sh:{k:'sh',as:'ship',hold:'shhh',cue:'Push your lips out round. Keep your teeth close. Now blow softly.',pairs:[['ship','chip'],['share','chair'],['wash','watch'],['shoe','chew']],join:[['sh','oo','shoo','shoe'],['sh','ee','shee','she'],['a','sh','ash','splash','the end of']],words:['shop','shoe','ship','fish','push','wash'],line:'[Sh]e [sh]ook the [sh]iny [sh]oe.'},
ch:{k:'ch',as:'chip',hold:'ch!',cue:'Push your lips out round. Tongue up behind your teeth. Let it pop out like a sneeze.',pairs:[['chip','ship'],['chair','share'],['watch','wash'],['chew','shoe']],join:[['ch','oo','choo','chew'],['ch','ee','chee','cheese','the start of'],['a','tch','atch','catch','the end of']],words:['chip','chair','children','much','lunch','beach'],line:'[Ch]eeky [ch]ickens mun[ch] [ch]eese and [ch]ips.'},
th:{k:'th',as:'think',hold:'thhh',cue:'Rest the tip of your tongue between your teeth. Now blow softly.',pairs:[['three','tree'],['thumb','some'],['both','boat']],join:[['th','or','thor','thought','the start of'],['th','ee','thee','theme','the start of'],['ar','th','arth','bath','the end of']],words:['thing','three','think','month','both','fourth'],line:'[Th]ree [th]umbs [th]ink about [th]ings on [Th]ursday.'},
dh:{k:'th',as:'this',hold:'thhh, with a buzz',cue:'Rest the tip of your tongue between your teeth. Turn your voice on and feel it buzz.',pairs:[['they','day'],['then','ten'],['though','dough']],join:[['th','ee','dhee','these','the start of'],['th','a','dha','that','the start of'],['ee','the','eedh','breathe','the end of']],words:['this','that','they','mother','brother','with'],line:'[Th]is bro[th]er and [th]at bro[th]er play toge[th]er.'}};
