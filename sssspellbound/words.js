/* The game's name, the five worlds, and every word. Edit freely.
   Words: "do(ph)in | sentence with ___". Brackets mark the tricky part.
   Beats: letter characters, then what happens. Moods after ":" are hat, zz, shh, crown, ghost, mad, heart.
   Grade 1 comes first (GRADE1), then grade 2 (GRADE2) with a heart word level (HEARTS) closing each term. */
const NAME='Sssspellbound';
const WORLDS=[
{n:'Hatchling Beach',term:'Grade 1',sky:'#ffe9b0',mid:'#26b7c4',deep:'#0b6673',ink:'#073b44'},
{n:'Tangle Jungle',term:'Term 1',sky:'#c9ee6b',mid:'#35ae5c',deep:'#0c5a3c',ink:'#0b3324'},
{n:'Sizzle Desert',term:'Term 2',sky:'#ffd65c',mid:'#f58a2c',deep:'#a53a10',ink:'#4a1604'},
{n:'Frostbite Bay',term:'Term 3',sky:'#c4f1ff',mid:'#3fa7e4',deep:'#0d4c8c',ink:'#07294d'},
{n:'Midnight Castle',term:'Term 4',sky:'#ffb3c8',mid:'#5a4fb8',deep:'#262063',ink:'#1b1648'}];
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
clo(ck) | The ___ says it is three o'clock.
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
(kn)ow | I ___ all my times tables.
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
q:['Which one lives in the dirt?','worm','werm'],fakes:['o','er','ir'],words:`w(a)nt | I ___ a drink of water, please.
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
beats:[['b:crown e c a u s e','Some words break every rule. For these you need a trick. Because: Big Elephants Can Always Understand Small Elephants!'],['f r i e n d','A friend is with you to the end. See the word end in friend?'],['o u:crown r','In Australia we put u in colour and favourite. There is always room for u!']],
q:['Which word hides inside friend?','end','and'],fakes:['e','or','u'],words:`s(ai)d | "Hello," ___ the frog.
bec(au)se | I am wet ___ it is raining.
p(eo)ple | Lots of ___ came to the show.
fr(ie)nd | My best ___ sits next to me.
c(oul)d | I wish I ___ fly.
b(eau)tiful | What a ___ rainbow!
ag(ai)n | That was fun, let's do it ___!
w(a)ter | Fish live in ___.
col(our) | Blue is my best ___.
fav(our)ite | Pizza is my ___ dinner.`}];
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
{k:'heart',heart:1,t:'Heart words: get happy',boss:'Giggling Gertrude',chant:'Laugh And U Get Happy!',
beats:[['l a:heart u:heart g:heart h:heart','Laugh is a wild one. Use the first letters: Laugh And U Get Happy!'],['h e:heart a:heart r t','There is an ear hiding in your heart. Can you see it? You need ear to learn early too.'],['b u:heart s y','In busy, u says i. Say it the silly way in your head, buss-y, and you will never forget.']],
q:['Which word hides inside heart?','ear','eat'],fakes:['ff','i','ar'],words:`l(augh) | That joke made me ___.
(eye) | I closed one ___ and winked.
(h)our | There are sixty minutes in an ___.
b(u)sy | Dad is ___ cooking dinner.
(s)ure | Are you ___ you locked the door?
h(ear)t | Your ___ pumps blood around your body.
(ear)ly | We got up ___, before the sun.
l(ear)n | I want to ___ to swim.
b(uy) | We need to ___ some bread.
b(ui)ld | Let's ___ a tower with blocks.`}];
/* The order the child meets them. id never changes, because saved progress uses it. */
GRADE2.forEach((l,i)=>Object.assign(l,{id:String(i),m:i,g:2,world:1+(i/5|0)}));
GRADE1.forEach((l,i)=>Object.assign(l,{id:'g'+i,m:20+i,g:1,world:0}));
HEARTS.forEach((l,i)=>Object.assign(l,{id:'h'+i,m:25+i,g:2,world:1+i}));
const LEVELS=[...GRADE1,...[0,1,2,3].flatMap(t=>[...GRADE2.slice(t*5,t*5+5),...HEARTS.slice(t,t+1)])];
/* Recorded voice, when there is one: {shape:'voice/shape.mp3'}. Words without a clip use the best voice on hand. */
const CLIPS={};
LEVELS.forEach((l,i)=>{l.i=i;l.w=l.words.split('\n').map(x=>{const [m,s]=x.split(' | ');
 return {w:m.replace(/[()]/g,''),c:[...m.matchAll(/\((.+?)\)|(.)/g)].map(a=>a[1]?{t:a[1],hot:1}:{t:a[2]}),s,l:i}})});
const WORDS=LEVELS.flatMap(l=>l.w),GRADE2WORDS=WORDS.filter(x=>LEVELS[x.l].g===2),BY=Object.fromEntries(WORDS.map(x=>[x.w,x]));
/* Prizes a grown-up gives, unlocked by golden words. These are starting examples. */
const PRIZES=[[5,'Pick what we have for dinner'],[20,'Choose the movie on movie night'],[50,'A trip for ice cream'],[100,'A day out you choose'],[200,'A big end-of-year surprise']];
