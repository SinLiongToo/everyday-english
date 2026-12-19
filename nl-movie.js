// 荷蘭文對照（Nederlands）：電影口語
// 格式和法文相同：words 為「英文 | 荷蘭文 | 荷蘭文例句」，phrases 為「英文 | 荷蘭文」。由 Claude 翻譯，未經荷蘭語母語者校對。
window.NLW = window.NLW || {};
window.NLP = window.NLP || {};
window.addDutch = window.addDutch || function (id, o) {
  const W = (window.NLW[id] = window.NLW[id] || {}), P = (window.NLP[id] = window.NLP[id] || {});
  const lines = (s) => (s || "").split("\n").map((l) => l.trim()).filter(Boolean).map((l) => l.split("|").map((x) => x.trim()));
  lines(o.words).forEach(([en, w, ex]) => { W[en] = [w, ex]; });
  lines(o.phrases).forEach(([en, f]) => { P[en] = f; });
};

// ---------- 基礎 Basic ----------
addDutch("movie", {
  words: `
come on | kom op | Kom op, we komen te laat.
no way | echt niet; niet te geloven | Niet te geloven! Heb je een filmster ontmoet?
way to go | goed zo | Goed zo, jongen!
give me a break | hou toch op | Ach, hou toch op!
hang in there | hou vol | Hou vol. Het wordt beter.
take it easy | rustig aan | Rustig aan, man.
calm down | rustig worden | Word rustig en luister naar me.
chill out | relax | Relax, het is maar een spelletje.
I'm in | ik doe mee | Een roadtrip? Ik doe mee!
count me out | zonder mij | Parachutespringen? Zonder mij.
count me in | ik doe mee | Pizza-avond? Ik doe mee.
my bad | mijn fout | Oeps, mijn fout.
gotcha | begrepen | Begrepen. Ik ben er om zes uur.
got it | begrepen | Begrepen, baas.
no problem | geen probleem | Helemaal geen probleem.
no worries | geen zorgen | Geen zorgen, het gebeurt.
never mind | laat maar | Laat maar, ik heb het gevonden.
whatever | maakt niet uit; boeiend | Boeiend. Doe wat je wilt.
seriously | serieus | Serieus? Heb je de hele taart opgegeten?
for real | echt waar | Echt waar? Dat is geweldig.
you bet | reken maar | Kun je helpen? Reken maar!
sure thing | komt goed | Komt goed, ik bel je.
big deal | nou en | Dus hij heeft een nieuwe auto. Nou en.
no big deal | geen punt | Maak je geen zorgen, het is geen punt.
shut up | hou op; dat meen je niet | Dat meen je niet! Heb je de baan?
get out | ga weg; dat meen je niet | Echt niet! Heb je de loterij gewonnen?
you're kidding | je maakt een grapje | Je maakt een grapje, toch?
just kidding | grapje | Grapje!
I'm just saying | ik zeg het maar | Ik zeg het maar, het is een slecht idee.
let's go | kom op; we gaan | We gaan!
hurry up | schiet op | Schiet op, de film begint!
hold on | wacht even | Wacht even, ik pak mijn jas.
wait up | wacht op me | Hé, wacht op me!
watch out | pas op | Pas op!
look out | kijk uit | Kijk uit! Een auto!
heads up | let op | Let op, de baas komt eraan.
behave | gedraag je | Gedraag je.
cut it out | hou op | Hou op, jullie twee!
knock it off | kappen nou | Kappen nou!
leave me alone | laat me met rust | Laat me gewoon met rust.
go away | ga weg | Ga weg!
get lost | rot op | Rot op!
mind your own business | bemoei je met je eigen zaken | Bemoei je met je eigen zaken.
none of your business | dat gaat je niets aan | Dat gaat je niets aan.
good for you | goed van je | Heb je je baan opgezegd? Goed van je.
good job | goed gedaan | Goed gedaan, allemaal!
nice try | goed geprobeerd | Goed geprobeerd, maar nee.
not bad | niet slecht | Niet slecht voor een beginner.
not again | niet weer | O nee, niet weer!
here we go again | daar gaan we weer | Daar gaan we weer.
tell me about it | zeg dat wel | Het is zo warm. Zeg dat wel.
you said it | zeg dat wel | Zeg dat wel!
I told you so | ik zei het toch | Zie je? Ik zei het toch!
I guess so | ik denk het | Ik denk het wel.
I don't buy it | ik geloof het niet | Mooi verhaal, maar ik geloof er niets van.
beats me | geen idee | Waar is hij? Geen idee.
search me | geen flauw idee | Geen flauw idee.
who cares | wat maakt het uit | Wat maakt het uit wat zij denken?
so what | nou en | Nou en, als ik te laat ben?
what's up | hoe is het | Hé, hoe is het?
what's wrong | wat is er | Wat is er? Je ziet er verdrietig uit.
what happened | wat is er gebeurd | Wat is hier gebeurd?
long time no see | lang niet gezien | Lang niet gezien!
take care | pas goed op jezelf | Pas goed op jezelf.
see you around | tot ziens | Tot ziens.
catch you later | tot later | Tot later!
I'm off | ik ga ervandoor | Oké, ik ga ervandoor. Doei!
bless you | gezondheid | Hatsjoe! Gezondheid.
cheers | proost | Proost!
thanks a lot | reuze bedankt (ironisch) | Reuze bedankt. Je hebt het verpest.
my pleasure | graag gedaan | Het was me een genoegen.
help me out | helpen | Kun je me even helpen?
trust me | vertrouw me | Vertrouw me, ik weet wat ik doe.
believe me | geloof me | Geloof me, het is het waard.
deal | afgesproken | Tien dollar? Afgesproken!
fair enough | dat is redelijk | Dat is redelijk.
don't worry | maak je geen zorgen | Maak je er geen zorgen over.
don't panic | geen paniek | Geen paniek!
don't move | verroer je niet | Verroer je niet!
freeze | staan blijven | Politie! Staan blijven!
run | rennen | Rennen!
help | help | Help! Help me iemand!
oh my God | o mijn god | O mijn god, kijk eens!
oh well | ach ja | Ach ja, misschien de volgende keer.
oops | oeps | Oeps! Ik heb het laten vallen.
ouch | au | Au! Dat deed pijn.
yikes | jakkes; o jee | O jee! Dat is een grote spin.
wow | wauw | Wauw, je ziet er geweldig uit!
awesome | geweldig | Dat is geweldig!
cool | cool; prima | Prima, tot dan.
sweet | top | Top! We hebben gewonnen!
gross | smerig; bah | Bah, smerig!
totally | helemaal | Ik was het helemaal vergeten!
exactly | precies | Precies!
absolutely | absoluut | Absoluut!
absolutely not | absoluut niet | Absoluut niet!
maybe later | misschien later | Misschien later.
not now | nu niet | Nu niet, ik heb het druk.
hang on | wacht even | Wacht even.
excuse me | pardon | Pardon? Wat zei je?
I'm over it | ik ben eroverheen | Dat was vorig jaar. Ik ben eroverheen.
I'm on my way | ik ben onderweg | Wacht even, ik ben onderweg.
I'm coming | ik kom eraan | Wacht! Ik kom eraan!
I'm done | ik ben er klaar mee | Zo is het genoeg. Ik ben er klaar mee.
I'm out | ik stap eruit | Dit is te riskant. Ik stap eruit.
I'm sold | ik ben om | Gratis pizza? Ik ben om.
I'm lost | ik snap het niet meer | Wacht, ik snap het niet meer. Zeg het nog eens.
I'm good | het is goed zo | Nog taart? Nee, dank je, het is goed zo.
I'm okay | het gaat goed met me | Maak je geen zorgen, het gaat goed met me.
I'm busy | ik heb het druk | Nu niet, ik heb het druk.
I'm bored | ik verveel me | Ik verveel me. Laten we eropuit gaan.
I'm late | ik ben te laat | O nee, ik ben te laat!
I'm here | ik ben er | Maak je geen zorgen, ik ben er.
you made it | je bent er | Je bent er! Kom binnen.
I made it | ik heb het gehaald | Ik heb het net op tijd gehaald.
no kidding | echt waar | Echt waar? Dat is geweldig!
you know what | weet je wat | Weet je wat? Laten we gewoon gaan.
here you go | alsjeblieft | Alsjeblieft.
there you go | zie je wel | Zie je wel! Het is je gelukt.
is that it | is dat alles | Is dat alles? Dat was makkelijk.
that's it | zo is het genoeg | Zo is het genoeg! Ik ga weg.
now what | en nu | De auto is kapot. En nu?
my turn | mijn beurt | Ik ben aan de beurt.
after you | na u | Na u.
so long | tot ziens | Tot ziens, tot volgend jaar.
how about you | en jij | Goed. En jij?
same here | hier ook | Hier ook.
me too | ik ook | Ik ook!
me neither | ik ook niet | Ik ook niet. Ik haat spinnen.
right back at you | insgelijks | Insgelijks!
anytime | altijd | Altijd. Daar zijn vrienden voor.
good call | goed idee | Goed idee. Laten we vroeg vertrekken.
it's raining cats and dogs | het regent pijpenstelen | Neem een paraplu mee. Het regent pijpenstelen.
rain on my parade | de pret bederven | Ik heb net de baan gekregen, dus bederf de pret niet.
when it rains, it pours | een ongeluk komt zelden alleen | Ik ben mijn sleutels en mijn telefoon kwijt. Een ongeluk komt zelden alleen.
right as rain | zo fit als een hoentje | Slaap wat, dan ben je weer zo fit als een hoentje.
save it for a rainy day | een appeltje voor de dorst bewaren | Geef niet alles uit. Bewaar een appeltje voor de dorst.
it's a breeze | het is een eitje | Maak je geen zorgen over de toets. Het is een eitje.
head in the clouds | met je hoofd in de wolken | Hij loopt altijd met zijn hoofd in de wolken.
a ray of sunshine | een zonnetje | Onze nieuwe buurvrouw is een echt zonnetje.
storm off | woedend weglopen | Loop niet zomaar woedend weg! Praat met me.
snowed under | bedolven onder het werk | Sorry, ik ben bedolven onder het werk.
brainstorm | brainstormen | Laten we wat ideeën brainstormen.
chase rainbows | luchtkastelen najagen | Je kunt niet eeuwig luchtkastelen najagen.
make it rain | met geld smijten | Betaaldag! Laten we met geld smijten!
rain or shine | weer of geen weer | We zijn er, weer of geen weer.
steal my thunder | met de eer strijken | Heb je mijn nieuws verteld? Strijk niet met mijn eer!
`,
  phrases: `
Come on, hurry up! | Kom op, schiet op!
No way! Are you serious? | Echt niet! Meen je dat?
You're kidding me. | Je houdt me voor de gek.
I'm not kidding. | Ik maak geen grapje.
I'm serious. | Ik meen het.
Just kidding! | Grapje!
Gotcha! | Hebbes!
Oh my God! | O mijn god!
Oh, come on! | Ach, kom op!
Give me a break. | Hou toch op.
Are you okay? | Gaat het?
I'm fine. | Het gaat goed.
I'm good, thanks. | Goed, dank je.
What's going on? | Wat is er aan de hand?
What are you doing here? | Wat doe jij hier?
Where have you been? | Waar was je?
I've been looking all over for you. | Ik heb je overal gezocht.
Let's get out of here. | Laten we hier weggaan.
Get in the car! | Stap in de auto!
Follow me. | Volg mij.
Stay here. | Blijf hier.
Stay close. | Blijf dichtbij.
Don't go anywhere. | Ga nergens heen.
I'll be right back. | Ik ben zo terug.
Wait for me! | Wacht op me!
Hold on a second. | Wacht even.
Be careful. | Wees voorzichtig.
Watch your step. | Kijk uit waar je loopt.
Look out! | Kijk uit!
Run! | Rennen!
Help! | Help!
Call 911! | Bel het alarmnummer!
Somebody help me! | Help me, iemand!
It's going to be okay. | Het komt goed.
Everything is going to be fine. | Alles komt goed.
Don't worry about it. | Maak je er geen zorgen over.
Calm down. | Rustig maar.
Take a deep breath. | Haal diep adem.
I'm here for you. | Ik ben er voor je.
I'm sorry. | Het spijt me.
It's okay. | Het is oké.
It's not your fault. | Het is niet jouw schuld.
It's my fault. | Het is mijn schuld.
My bad. | Mijn fout.
Forget it. | Laat maar.
Never mind. | Laat maar zitten.
Whatever. | Boeiend.
Who cares? | Wat maakt het uit?
So what? | Nou en?
Big deal. | Nou en.
I don't care. | Het kan me niet schelen.
I don't know. | Ik weet het niet.
I have no idea. | Ik heb geen idee.
Beats me. | Geen idee.
Good question. | Goede vraag.
Tell me about it. | Zeg dat wel.
You're right. | Je hebt gelijk.
You're telling me. | Wie zeg je het.
I knew it! | Ik wist het!
I told you so. | Ik zei het toch.
See? | Zie je?
Here we go again. | Daar gaan we weer.
Not again! | Niet weer!
Are you sure? | Weet je het zeker?
Trust me. | Vertrouw me.
Promise? | Beloofd?
I promise. | Ik beloof het.
Deal? | Afgesproken?
Deal! | Afgesproken!
I'm in. | Ik doe mee.
Count me out. | Zonder mij.
Let's do this! | We gaan ervoor!
You can do it! | Je kunt het!
Go for it! | Ga ervoor!
Good luck! | Succes!
Way to go! | Goed zo!
Nice job! | Goed gedaan!
That was awesome! | Dat was geweldig!
Cool! | Gaaf!
Wow! | Wauw!
Thank you so much. | Heel erg bedankt.
Thanks a lot. | Reuze bedankt.
No problem. | Geen probleem.
You're welcome. | Graag gedaan.
Anytime. | Altijd.
Shut up! | Hou je mond!
Leave me alone. | Laat me met rust.
Get out! | Eruit!
Go away! | Ga weg!
Stop it! | Hou op!
Knock it off! | Kappen nou!
That's enough! | Zo is het genoeg!
What's wrong with you? | Wat is er mis met jou?
Are you crazy? | Ben je gek?
I can't believe it. | Ik kan het niet geloven.
This is crazy. | Dit is gekkenwerk.
I love you. | Ik hou van je.
I miss you. | Ik mis je.
See you later. | Tot later.
Take care. | Pas goed op jezelf.
I'm over it. | Ik ben eroverheen.
Don't worry, I'm over it now. | Maak je geen zorgen, ik ben er nu overheen.
I'm on my way! | Ik ben onderweg!
Coming! | Ik kom!
I'm done with this. | Ik ben hier klaar mee.
I'm out. Good luck, guys. | Ik stap eruit. Succes, jongens.
Free food? I'm sold! | Gratis eten? Ik ben om!
Sorry, I'm lost. Can you say that again? | Sorry, ik snap het niet meer. Kun je dat nog eens zeggen?
No thanks, I'm good. | Nee, dank je, het is goed zo.
I'm okay, really. | Het gaat echt goed met me.
I'm kind of busy right now. | Ik heb het nu een beetje druk.
I'm so bored. | Ik verveel me zo.
I'm late again! | Ik ben alweer te laat!
I'm right here. | Ik ben hier.
You made it! | Je bent er!
We made it! | We hebben het gehaald!
No kidding! | Echt waar!
You know what? You're right. | Weet je wat? Je hebt gelijk.
Here you go. | Alsjeblieft.
There you go! | Zie je wel!
Is that it? | Is dat alles?
That's it for today. | Dat was het voor vandaag.
So, now what? | En nu?
Your turn. | Jouw beurt.
After you. | Na u.
Same here. | Hier ook.
Me neither. | Ik ook niet.
Right back at you. | Insgelijks.
Anytime! | Altijd!
Good call. | Goed idee.
Look outside! It's raining cats and dogs. | Kijk naar buiten! Het regent pijpenstelen.
Sorry to rain on your parade, but it's canceled. | Sorry dat ik je pret bederf, maar het is afgelast.
Don't rain on my parade! | Bederf mijn pret niet!
Great. When it rains, it pours. | Geweldig. Een ongeluk komt zelden alleen.
Don't worry. You'll be right as rain tomorrow. | Geen zorgen. Morgen ben je weer zo fit als een hoentje.
I'm saving this money for a rainy day. | Ik bewaar dit geld als appeltje voor de dorst.
Cooking pasta? It's a breeze. | Pasta koken? Dat is een eitje.
Get your head out of the clouds! | Kom eens met je hoofd uit de wolken!
You're a ray of sunshine, you know that? | Je bent een echt zonnetje, weet je dat?
She got angry and stormed off. | Ze werd boos en liep woedend weg.
I can't come. I'm snowed under. | Ik kan niet komen. Ik ben bedolven onder het werk.
Let's brainstorm before the meeting. | Laten we voor de vergadering brainstormen.
Stop chasing rainbows and get a job. | Stop met luchtkastelen najagen en zoek een baan.
He just won big, and now he wants to make it rain. | Hij heeft net flink gewonnen, en nu wil hij met geld smijten.
The game is on, rain or shine. | De wedstrijd gaat door, weer of geen weer.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("movie", {
  words: `
humor me | doe me een plezier | Ik weet dat het gek klinkt, maar doe me een plezier.
what's in it for me | wat levert het mij op | Goed, ik help. Maar wat levert het mij op?
cut to the chase | ter zake komen | Laten we ter zake komen.
spill the beans | het verklappen; vertel op | Kom op, vertel op!
break a leg | toi toi toi | Toi toi toi vanavond!
piece of cake | een eitje | De toets was een eitje.
I've got your back | ik sta achter je | Maak je geen zorgen, ik sta achter je.
no hard feelings | geen wrok | Geen wrok, oké?
long story short | om een lang verhaal kort te maken | Om een lang verhaal kort te maken: we hebben de vlucht gemist.
it's on me | ik trakteer | Doe je portemonnee weg. Ik trakteer.
call it a day | het voor gezien houden | Laten we het voor vandaag voor gezien houden.
hit the road | op pad gaan | Tijd om op pad te gaan.
hit the sack | je bed in duiken | Ik duik mijn bed in.
under the weather | niet lekker | Ik voel me niet zo lekker.
on the same page | op één lijn zitten | Zitten we op één lijn?
my hands are tied | mijn handen zijn gebonden | Sorry, mijn handen zijn gebonden.
cut me some slack | wees wat milder | Wees wat milder, het is mijn eerste dag.
give it a shot | het eens proberen | Waarom probeer je het niet eens?
it's not rocket science | het is geen hogere wiskunde | Relax, het is geen hogere wiskunde.
the ball is in your court | de bal ligt bij jou | Ik heb mijn bod gedaan. De bal ligt bij jou.
I'm all ears | ik ben een en al oor | Ga door, ik ben een en al oor.
keep me posted | houd me op de hoogte | Houd me op de hoogte.
fill me in | praat me bij | Praat me bij over wat er gebeurd is.
I owe you one | ik sta bij je in het krijt | Bedankt, ik sta bij je in het krijt.
you owe me | je bent me iets schuldig | Hiervoor ben je me iets schuldig.
big time | flink; enorm | Hij heeft het flink verpest.
mess up | verpesten | Verpest het deze keer niet.
get over it | eroverheen komen | Het is jaren geleden. Kom eroverheen.
move on | verdergaan | Het is tijd om verder te gaan.
let it go | laat het los | Laat het gewoon los.
it is what it is | het is wat het is | Het is wat het is.
whatever it takes | wat er ook voor nodig is | Ik doe wat er ook voor nodig is.
I mean it | ik meen het | Deze keer meen ik het.
I didn't mean it | ik meende het niet | Sorry, ik meende het niet.
you've got to be kidding me | dat meen je niet | Dat meen je niet!
don't get me wrong | begrijp me niet verkeerd | Begrijp me niet verkeerd, ik vind hem aardig.
it's up to you | het is aan jou | Het is aan jou.
suit yourself | moet je zelf weten | Prima, moet je zelf weten.
be my guest | ga je gang | Mag ik het proberen? Ga je gang.
you name it | noem maar op | Pizza, sushi, taco's, noem maar op.
I'll pass | ik sla over | Bedankt, maar ik sla over.
rain check | iets tegoed houden | Mag ik het tegoed houden?
on second thought | bij nader inzien | Bij nader inzien blijven we thuis.
for the record | voor de duidelijkheid | Voor de duidelijkheid: ik had gelijk.
off the record | onder ons; off the record | Onder ons gezegd: de deal is rond.
between you and me | onder ons gezegd | Onder ons gezegd: hij gaat weg.
my lips are sealed | mijn lippen zijn verzegeld | Maak je geen zorgen, mijn lippen zijn verzegeld.
speak of the devil | als je het over de duivel hebt | Als je het over de duivel hebt, daar is hij!
what a small world | wat is de wereld klein | Wat is de wereld klein!
you can say that again | zeg dat wel | Zeg dat wel!
get a grip | beheers je | Beheers je!
pull yourself together | raap jezelf bij elkaar | Raap jezelf bij elkaar.
snap out of it | kom tot jezelf | Kom tot jezelf!
keep it down | doe wat zachter | Doe wat zachter, er slapen mensen.
keep it real | blijf jezelf | Blijf jezelf.
get real | doe normaal; wees realistisch | Wees realistisch, dat gaat nooit gebeuren.
in your dreams | in je dromen | Ik, met jou uit? In je dromen!
over my dead body | over mijn lijk | Je verkoopt dit huis alleen over mijn lijk.
not in a million years | nog in geen miljoen jaar | Nog in geen miljoen jaar.
when pigs fly | als de kalveren op het ijs dansen | Hij zegt sorry als de kalveren op het ijs dansen.
I could use | ik kan wel gebruiken | Ik kan wel een koffie gebruiken.
I'm dying to | ik sta te popelen om | Ik sta te popelen om die film te zien.
I'm starving | ik rammel van de honger | Ik rammel van de honger!
I'm beat | ik ben kapot | Ik ben kapot. Laten we naar huis gaan.
I'm broke | ik ben blut | Ik kan niet mee. Ik ben blut.
I'm stuffed | ik zit propvol | Geen toetje voor mij, ik zit propvol.
you're on | de weddenschap staat | Een wedstrijdje? De weddenschap staat!
bring it on | kom maar op | Kom maar op!
game on | laat het spel beginnen | Laat het spel beginnen!
it's a long shot | het is een gok | Het is een gok, maar laten we het proberen.
no strings attached | zonder verplichtingen | Het is een cadeau, zonder verplichtingen.
easy does it | rustig aan | Rustig aan.
you rock | je bent top | Bedankt, je bent top!
hands down | zonder twijfel | Het is zonder twijfel de beste pizza van de stad.
my two cents | mijn twee centen | Dat zijn mijn twee centen.
the last straw | de druppel die de emmer doet overlopen | Dat was de druppel die de emmer deed overlopen.
get the hang of it | de slag te pakken krijgen | Je krijgt de slag wel te pakken.
it slipped my mind | het is me ontschoten | Sorry, het is me ontschoten.
I'm on it | ik ga ermee aan de slag | Dit repareren? Ik ga ermee aan de slag.
you do you | doe jij maar jouw ding | Hé, doe jij maar jouw ding.
been there, done that | ken ik al | Ken ik al, heb ik al gedaan.
what's the catch | wat is het addertje onder het gras | Is het gratis? Wat is het addertje onder het gras?
too good to be true | te mooi om waar te zijn | Het klinkt te mooi om waar te zijn.
you can't be serious | dat kun je niet menen | Dat kun je niet menen!
I'll take it from here | ik neem het vanaf hier over | Bedankt, ik neem het vanaf hier over.
I've had it | ik ben het zat | Ik ben deze baan zat!
that's the spirit | zo mag ik het horen | Zo mag ik het horen!
look who's talking | moet je horen wie het zegt | Moet je horen wie het zegt!
so far so good | tot nu toe gaat het goed | Tot nu toe gaat het goed.
better late than never | beter laat dan nooit | Beter laat dan nooit.
no pain, no gain | zonder moeite geen resultaat | Zonder moeite geen resultaat.
my treat | ik trakteer | Ik trakteer op de lunch.
how come | hoe komt het | Hoe komt het dat je te laat bent?
what's the big idea | wat moet dat | Hé! Wat moet dat?
count on me | op mij rekenen | Je kunt op me rekenen.
I've got this | ik heb het onder controle | Maak je geen zorgen, ik heb het onder controle.
are you in or out | doe je mee of niet | Nou, doe je mee of niet?
I'm all set | ik heb alles | Bedankt, ik heb alles.
you're telling me | wie zeg je het | Wie zeg je het! Ik was erbij.
I'm game | ik doe mee | Vanavond karaoke? Ik doe mee.
in for a penny, in for a pound | wie A zegt, moet ook B zeggen | We zijn al zo ver gekomen. Wie A zegt, moet ook B zeggen.
plan B | plan B | We hebben een plan B nodig.
exit strategy | de exitstrategie | Wat is onze exitstrategie?
a decoy | het lokaas; de afleiding | De vrachtwagen was een afleidingsmanoeuvre.
checkmate | schaakmat | Schaakmat. Je verliest.
a pawn | een pion | Ik was maar een pion in hun spel.
one step ahead | een stap voor | Ze zijn ons altijd een stap voor.
call his bluff | zijn bluf doorprikken | Laten we zijn bluf doorprikken.
an ace up my sleeve | een troef achter de hand | Relax, ik heb nog een troef achter de hand.
hold the line | stand houden | Houd stand! Laat ze er niet door!
hold the fort | de boel draaiende houden | Kun jij de boel draaiende houden terwijl ik weg ben?
rally the troops | de troepen verzamelen | Tijd om de troepen te verzamelen.
sitting duck | een makkelijk doelwit | Als we hier blijven, zijn we een makkelijk doelwit.
a loose cannon | een ongeleid projectiel | Hij is een ongeleid projectiel.
friendly fire | het eigen vuur | Twee soldaten werden geraakt door eigen vuur.
the front line | de frontlinie | Verpleegkundigen staan in de frontlinie.
reinforcements | de versterkingen | Er is versterking onderweg.
the cavalry | de cavalerie | Relax, de cavalerie is gearriveerd.
a ceasefire | een staakt-het-vuren | Beide partijen stemden in met een staakt-het-vuren.
a stalemate | een patstelling | De onderhandelingen eindigden in een patstelling.
standoff | de impasse | De impasse duurde zes uur.
a truce | een wapenstilstand | Laten we een wapenstilstand sluiten.
take the bait | in de val trappen; toehappen | Hij hapte niet toe.
retreat | terugtrekken | Terugtrekken! Terug!
fall back | terugvallen | Terug naar de brug!
outnumbered | in de minderheid | We zijn met tien tegen één in de minderheid.
outsmart | te slim af zijn | We kunnen ze niet verslaan, maar we kunnen ze te slim af zijn.
ambush | de hinderlaag | Het is een hinderlaag!
the high ground | de hoger gelegen positie | Wie de hoger gelegen positie heeft, wint.
live to fight another day | een andere keer opnieuw vechten | Ren nu weg, dan kun je een andere keer opnieuw vechten.
a war room | een crisiskamer | We hebben beneden een crisiskamer ingericht.
a game plan | een strijdplan | We hebben een strijdplan nodig.
a dry run | een generale repetitie | Laten we eerst een generale repetitie doen.
go rogue | op eigen houtje gaan | Ga niet op eigen houtje te werk.
radio silence | de radiostilte | Houd radiostilte tot de dageraad.
a double agent | een dubbelagent | Hij was al die tijd een dubbelagent.
a mole | een mol | Er zit een mol in de dienst.
need-to-know | strikt vertrouwelijk | Dit is strikt vertrouwelijk.
I'm on board | ik doe mee | Goed plan. Ik doe mee.
I'm onto you | ik heb je door | Goed geprobeerd. Ik heb je door.
I'm into it | ik vind het leuk | Deze serie is raar, maar ik vind hem leuk.
I'm up for it | ik heb er zin in | Een nachtwandeling? Ik heb er zin in.
I'm in over my head | het groeit me boven het hoofd | Eerlijk gezegd groeit het me boven het hoofd.
I'm out of it | ik ben er niet helemaal bij | Sorry, ik ben er vandaag niet helemaal bij.
I'm all for it | ik ben er helemaal voor | Een vrije dag? Ik ben er helemaal voor.
I'm sick of it | ik ben het zat | Ik ben het zat!
I'm fed up | ik ben het beu | Ik ben zijn smoesjes beu.
I'm cool with it | ik vind het prima | Als je wilt blijven, vind ik het prima.
I'm with you | ik ben het met je eens | Hierin ben ik het met je eens.
I'm not following | ik kan je niet volgen | Sorry, ik kan je niet volgen.
I'm just looking | ik kijk alleen even | Nee, dank u, ik kijk alleen even.
I'm all yours | ik ben helemaal van jou | Oké, ik ben helemaal van jou. Wat is er?
I'm flattered | ik voel me gevleid | Wauw, ik voel me gevleid.
I'm speechless | ik ben sprakeloos | Ik ben sprakeloos.
I'm touched | ik ben ontroerd | Ik ben ontroerd. Dank je.
I'm kidding | ik maak een grapje | Relax, ik maak een grapje!
I'm not myself today | ik ben mezelf niet vandaag | Sorry, ik ben mezelf niet vandaag.
it's on | het gaat beginnen | O, nu gaat het beginnen!
it's a deal | afgesproken | Afgesproken!
you got it | komt eraan | Twee koffie? Komt eraan.
got it covered | het geregeld hebben | Maak je geen zorgen, ik heb het geregeld.
I'll get it | ik neem wel op | De telefoon gaat. Ik neem wel op.
get it over with | het achter de rug hebben | Laten we het gewoon achter de rug hebben.
get on with it | ermee verdergaan | Stop met praten en ga ermee verder.
I can't help it | ik kan er niets aan doen | Ik kan er niets aan doen. Het is zo grappig.
I'll think about it | ik denk erover na | Ik denk erover na.
I'll see what I can do | ik zal zien wat ik kan doen | Laat het maar aan mij over. Ik zal zien wat ik kan doen.
don't mention it | graag gedaan | Graag gedaan.
it's about time | het werd tijd | Je bent er! Het werd tijd.
you can't miss it | je kunt het niet missen | Het is het grote rode gebouw. Je kunt het niet missen.
what's it to you | wat gaat jou dat aan | Wat gaat jou dat aan?
make it quick | maak het kort | Maak het kort.
take it or leave it | graag of niet | Dat is mijn laatste bod. Graag of niet.
every cloud has a silver lining | elk nadeel heeft zijn voordeel | Ik miste de bus, maar ik ontmoette jou. Elk nadeel heeft zijn voordeel.
silver lining | het lichtpuntje | Het lichtpuntje is dat niemand gewond is geraakt.
a storm in a teacup | een storm in een glas water | Relax. Het is maar een storm in een glas water.
weather the storm | de storm doorstaan | Samen doorstaan we de storm.
the perfect storm | de perfecte storm | Slecht weer, geen geld en een kapotte auto: het was de perfecte storm.
take the world by storm | de wereld stormenderhand veroveren | Deze band gaat de wereld stormenderhand veroveren.
a bolt from the blue | een donderslag bij heldere hemel | Zijn ontslag kwam als een donderslag bij heldere hemel.
lightning never strikes twice | de bliksem slaat nooit twee keer op dezelfde plek in | Relax. De bliksem slaat nooit twee keer op dezelfde plek in.
get wind of | lucht krijgen van | Laat de baas hier geen lucht van krijgen.
second wind | een tweede adem | Ik was moe, maar nu heb ik mijn tweede adem.
throw caution to the wind | alle voorzichtigheid laten varen | Laten we alle voorzichtigheid laten varen en gaan!
shoot the breeze | wat kletsen | Kom zitten en klets wat met ons.
fair-weather friend | een vriend in goede tijden | Hij was gewoon een vriend in goede tijden.
under a cloud | onder een wolk van verdenking | Hij verliet het bedrijf onder een wolk van verdenking.
snowball | als een sneeuwbal groeien | Kleine problemen kunnen snel als een sneeuwbal groeien.
a snowball's chance in hell | geen schijn van kans | Hij heeft geen schijn van kans.
frosty reception | een ijzige ontvangst | We kregen een ijzige ontvangst van haar ouders.
in a fog | in een waas | Sorry, ik loop vanochtend in een waas.
face like thunder | een gezicht als een donderwolk | Hij kwam binnen met een gezicht als een donderwolk.
greased lightning | als de gesmeerde bliksem | Hij rende als de gesmeerde bliksem.
come hell or high water | wat er ook gebeurt | Ik ben er, wat er ook gebeurt.
steal the scene | de show stelen | De hond steelt misschien de show.
binge-watch | bingewatchen | Ik heb de hele serie gebingewatcht.
a tearjerker | een tranentrekker | Die film is een tranentrekker.
edge-of-your-seat | bloedstollend | Het is een bloedstollende thriller.
hit the big screen | op het witte doek verschijnen | Het boek verschijnt volgend jaar op het witte doek.
behind the scenes | achter de schermen | Laten we de video achter de schermen kijken.
happy ending | het happy end | Ik hou van een happy end.
star-studded | met veel sterren | Het is een sterrencast.
blockbuster | de kaskraker | Het was de grootste kaskraker van de zomer.
a must-see | een must-see | Deze film is een must-see.
cult classic | de cultklassieker | Het is nu een cultklassieker.
check your coat | je jas afgeven | Welkom op het gala. Mag ik uw jas aannemen?
bear with me | heb even geduld met me | Heb even geduld, ik ben bijna klaar.
spill it | vertel op | Je glimlacht. Kom op, vertel op!
you had one job | je had maar één taak | Ben je de kaartjes vergeten? Je had maar één taak!
says who | wie zegt dat | "Je mag hier niet zitten." "Wie zegt dat?"
don't quote me on that | pin me er niet op vast | Ik denk dat het om acht uur begint, maar pin me er niet op vast.
play along | meespelen | Speel gewoon mee en doe verrast.
indulge me | doe me een plezier | Ik weet dat het laat is, maar doe me een plezier. Nog één scène.
hear me out | laat me uitpraten | Voordat je nee zegt, laat me uitpraten.
spare me | bespaar me | Bespaar me je smoesjes.
your call | jij beslist | Pizza of sushi? Jij beslist.
come again | wat zeg je | Wat zeg je? Heb je ontslag genomen?
say no more | zeg maar niets meer | Heb je een lift nodig? Zeg maar niets meer.
point taken | punt genoteerd | Punt genoteerd. Ik zal de volgende keer voorzichtiger zijn.
not on my watch | niet zolang ik er ben | Spieken bij de toets? Niet zolang ik er ben.
keep your shirt on | maak je niet zo druk | Maak je niet zo druk, ik kom eraan!
play it cool | cool blijven | Ze komt hierheen. Blijf cool.
the jig is up | het spel is uit | Het spel is uit. We weten dat jij het geld hebt gepakt.
go figure | snap jij het | Hij haat katten, maar hij heeft er een geadopteerd. Snap jij het.
say when | zeg maar stop | Ik schenk wat wijn voor je in. Zeg maar stop.
level with me | wees eerlijk tegen me | Wees eerlijk tegen me. Zitten we in de problemen?
roll with it | het over je heen laten komen; meebewegen | De plannen zijn veranderd, dus beweeg gewoon mee.
`,
  phrases: `
Just humor me. | Doe me nou een plezier.
What's in it for me? | Wat levert het mij op?
Let's cut to the chase. | Laten we ter zake komen.
Spill the beans! | Vertel op!
Long story short, I got the job. | Om een lang verhaal kort te maken: ik heb de baan.
I've got your back. | Ik sta achter je.
You've got my word. | Je hebt mijn woord.
You have my word. | Je hebt mijn woord.
No hard feelings? | Geen wrok?
No hard feelings. | Geen wrok.
Dinner's on me. | Ik trakteer op het eten.
This one's on me. | Deze is van mij.
I owe you one. | Ik sta bij je in het krijt.
You owe me big time. | Je bent me heel wat schuldig.
We're even. | We staan quitte.
Let's call it a day. | Laten we het voor vandaag voor gezien houden.
I'm going to hit the sack. | Ik duik mijn bed in.
I'm feeling a bit under the weather. | Ik voel me een beetje beroerd.
Are we on the same page? | Zitten we op één lijn?
Sorry, my hands are tied. | Sorry, mijn handen zijn gebonden.
Cut me some slack. | Wees een beetje mild voor me.
Give it a shot. | Probeer het eens.
It's not rocket science. | Het is geen hogere wiskunde.
The ball is in your court. | De bal ligt bij jou.
I'm all ears. | Ik ben een en al oor.
Keep me posted. | Houd me op de hoogte.
Fill me in. | Praat me bij.
Let it go. | Laat het los.
Get over it. | Kom eroverheen.
It is what it is. | Het is wat het is.
Move on. | Ga verder.
I'll do whatever it takes. | Ik doe wat er ook voor nodig is.
I mean it. | Ik meen het.
I didn't mean it. | Ik meende het niet.
I didn't mean to hurt you. | Het was niet mijn bedoeling je pijn te doen.
You've got to be kidding me. | Dat meen je niet.
Don't get me wrong. | Begrijp me niet verkeerd.
It's up to you. | Het is aan jou.
Suit yourself. | Moet je zelf weten.
Be my guest. | Ga je gang.
I'll pass. | Ik sla over.
Can I take a rain check? | Mag ik het tegoed houden?
On second thought, never mind. | Bij nader inzien, laat maar.
For the record, I was against it. | Voor de duidelijkheid: ik was ertegen.
This stays between you and me. | Dit blijft onder ons.
My lips are sealed. | Mijn lippen zijn verzegeld.
Speak of the devil. | Als je het over de duivel hebt.
Small world! | Wat is de wereld klein!
You can say that again. | Zeg dat wel.
Get a grip! | Beheers je!
Pull yourself together. | Raap jezelf bij elkaar.
Snap out of it! | Kom tot jezelf!
Keep it down! | Doe wat zachter!
Get real. | Wees realistisch.
In your dreams! | In je dromen!
Over my dead body! | Over mijn lijk!
Not in a million years. | Nog in geen miljoen jaar.
When pigs fly. | Als de kalveren op het ijs dansen.
I could use a drink. | Ik kan wel een drankje gebruiken.
I'm dying to know. | Ik sta te popelen om het te weten.
I'm starving. | Ik rammel van de honger.
I'm beat. | Ik ben kapot.
I'm broke. | Ik ben blut.
You're on! | De weddenschap staat!
Bring it on! | Kom maar op!
It's a long shot. | Het is een gok.
What's the catch? | Wat is het addertje onder het gras?
It's too good to be true. | Het is te mooi om waar te zijn.
You can't be serious. | Dat kun je niet menen.
I've had it! | Ik ben het zat!
That's the last straw. | Dat is de druppel die de emmer doet overlopen.
Look who's talking. | Moet je horen wie het zegt.
That's the spirit! | Zo mag ik het horen!
So far, so good. | Tot nu toe gaat het goed.
Better late than never. | Beter laat dan nooit.
How come? | Hoezo?
What's the big idea? | Wat moet dat?
You can count on me. | Je kunt op me rekenen.
I've got this. | Ik heb het onder controle.
Leave it to me. | Laat het maar aan mij over.
I'm on it. | Ik ga ermee aan de slag.
You rock! | Je bent top!
Hands down, the best day ever. | Zonder twijfel de beste dag ooit.
Just my two cents. | Gewoon mijn twee centen.
You'll get the hang of it. | Je krijgt de slag wel te pakken.
Sorry, it slipped my mind. | Sorry, het is me ontschoten.
Been there, done that. | Ken ik al, heb ik al gedaan.
You do you. | Doe jij maar jouw ding.
Are you in or out? | Doe je mee of niet?
I'm game. | Ik doe mee.
I'm all set. | Ik heb alles.
What do you want from me? | Wat wil je van me?
Who do you think you are? | Wie denk je wel dat je bent?
Don't you dare! | Waag het niet!
How dare you! | Hoe durf je!
Get off my back! | Laat me met rust!
Mind your own business. | Bemoei je met je eigen zaken.
I'm not in the mood. | Ik ben niet in de stemming.
Make yourself at home. | Voel je thuis.
Hang in there. Things will get better. | Hou vol. Het wordt beter.
In for a penny, in for a pound. | Wie A zegt, moet ook B zeggen.
We've come this far. In for a penny, in for a pound. | We zijn al zo ver gekomen. Wie A zegt, moet ook B zeggen.
What's the game plan? | Wat is het strijdplan?
We need a plan B. | We hebben een plan B nodig.
What's our exit strategy? | Wat is onze exitstrategie?
I'm calling your bluff. | Ik prik door je bluf heen.
I've still got an ace up my sleeve. | Ik heb nog een troef achter de hand.
Hold the line! | Houd stand!
Can you hold the fort for an hour? | Kun jij een uurtje de boel draaiende houden?
It's an ambush! | Het is een hinderlaag!
Fall back! | Terugtrekken!
We're outnumbered. | We zijn in de minderheid.
Reinforcements are on the way. | Er is versterking onderweg.
The cavalry is here! | De cavalerie is er!
He didn't take the bait. | Hij hapte niet toe.
It's a trap! | Het is een val!
Let's call a truce. | Laten we een wapenstilstand sluiten.
They're always one step ahead of us. | Ze zijn ons altijd een stap voor.
I was just a pawn in their game. | Ik was maar een pion in hun spel.
Checkmate. | Schaakmat.
Let's live to fight another day. | Laten we een andere keer opnieuw vechten.
Keep radio silence. | Houd radiostilte.
This is need-to-know only. | Dit is strikt vertrouwelijk.
Don't go rogue on me. | Ga niet op eigen houtje te werk.
There's a mole in our team. | Er zit een mol in ons team.
Let's do a dry run first. | Laten we eerst een generale repetitie doen.
We can't outgun them, but we can outsmart them. | We zijn ze in vuurkracht niet de baas, maar we kunnen ze te slim af zijn.
Count me in. I'm on board. | Reken op mij. Ik doe mee.
Nice try. I'm onto you. | Goed geprobeerd. Ik heb je door.
I wasn't sure at first, but now I'm really into it. | Eerst twijfelde ik, maar nu vind ik het echt leuk.
A road trip? I'm up for it. | Een roadtrip? Ik heb er zin in.
I took the job, but I'm in over my head. | Ik heb de baan aangenomen, maar het groeit me boven het hoofd.
Sorry, I'm a little out of it today. | Sorry, ik ben er vandaag niet helemaal bij.
If it saves money, I'm all for it. | Als het geld bespaart, ben ik er helemaal voor.
I'm sick and tired of it. | Ik ben het spuugzat.
I'm fed up with this traffic. | Ik ben dit verkeer beu.
If you're cool with it, so am I. | Als jij het prima vindt, vind ik het ook prima.
I'm with you on that. | Daarin ben ik het met je eens.
Sorry, I'm not following you. | Sorry, ik kan je niet volgen.
I'm just looking, thanks. | Ik kijk alleen even, dank u.
I'm all yours. What do you need? | Ik ben helemaal van jou. Wat heb je nodig?
I'm flattered, but no thanks. | Ik voel me gevleid, maar nee, dank je.
I'm speechless. | Ik ben sprakeloos.
I'm really touched. | Ik ben echt ontroerd.
I'm kidding! Relax. | Grapje! Relax.
Sorry, I'm not myself today. | Sorry, ik ben mezelf niet vandaag.
Oh, it's on! | O, nu gaat het beginnen!
It's a deal. | Afgesproken.
You got it, boss. | Komt voor elkaar, baas.
Relax. I've got it covered. | Relax. Ik heb het geregeld.
I'll get it! | Ik pak hem wel!
Let's just get it over with. | Laten we het gewoon achter de rug hebben.
Get on with it! | Schiet op!
Sorry, I can't help it. | Sorry, ik kan er niets aan doen.
Let me think about it. | Laat me erover nadenken.
I'll see what I can do. | Ik zal zien wat ik kan doen.
Don't mention it. | Graag gedaan.
It's about time! | Het werd tijd!
It's right there. You can't miss it. | Het is daar. Je kunt het niet missen.
What's it to you? | Wat gaat jou dat aan?
Make it quick. I'm busy. | Maak het kort. Ik heb het druk.
Take it or leave it. | Graag of niet.
Look on the bright side. Every cloud has a silver lining. | Kijk naar de zonnige kant. Elk nadeel heeft zijn voordeel.
At least there's a silver lining. | Er is tenminste een lichtpuntje.
It's just a storm in a teacup. It'll blow over. | Het is maar een storm in een glas water. Het waait wel over.
We've been through worse. We'll weather this storm too. | We hebben ergere dingen meegemaakt. Ook deze storm doorstaan we.
Everything went wrong at once. It was the perfect storm. | Alles ging tegelijk mis. Het was de perfecte storm.
Her first movie took the world by storm. | Haar eerste film veroverde de wereld stormenderhand.
The news hit me like a bolt from the blue. | Het nieuws trof me als een donderslag bij heldere hemel.
Don't worry. Lightning never strikes twice. | Maak je geen zorgen. De bliksem slaat nooit twee keer op dezelfde plek in.
How did you get wind of it? | Hoe heb je er lucht van gekregen?
After lunch, I got my second wind. | Na de lunch kreeg ik mijn tweede adem.
For once, let's throw caution to the wind. | Laten we voor één keer alle voorzichtigheid laten varen.
We sat on the porch, just shooting the breeze. | We zaten op de veranda een beetje te kletsen.
Where are your fair-weather friends now? | Waar zijn je vrienden in goede tijden nu?
He's been under a cloud since the scandal. | Sinds het schandaal hangt er een wolk van verdenking boven hem.
One small lie snowballed into a disaster. | Eén kleine leugen groeide uit tot een ramp.
You don't have a snowball's chance in hell of winning. | Je hebt geen schijn van kans om te winnen.
We got a pretty frosty reception. | We kregen een behoorlijk ijzige ontvangst.
I've been in a fog all day. | Ik loop de hele dag al in een waas.
Uh-oh. Dad's got a face like thunder. | O jee. Papa kijkt als een donderwolk.
He was out the door like greased lightning. | Hij was als de gesmeerde bliksem de deur uit.
Come hell or high water, we finish this tonight. | Wat er ook gebeurt, we maken dit vanavond af.
`,
});

// ---------- 高級 Advanced ----------
addDutch("movie", {
  words: `
bite the bullet | door de zure appel heen bijten | Ik bijt gewoon door de zure appel heen en bel hem.
the elephant in the room | de olifant in de kamer | Laten we het over de olifant in de kamer hebben.
jump the gun | op de zaken vooruitlopen | Laten we niet op de zaken vooruitlopen.
read the room | de sfeer aanvoelen | Voel de sfeer eens aan, gast.
throw him under the bus | hem voor de bus gooien | Gooi hem niet voor de bus.
drop the ball | de bal laten vallen; steken laten vallen | Laat hierin geen steken vallen.
pull some strings | aan een paar touwtjes trekken | Ik kan aan een paar touwtjes trekken.
play devil's advocate | advocaat van de duivel spelen | Laat me advocaat van de duivel spelen.
beat around the bush | om de hete brij heen draaien | Draai niet om de hete brij heen.
the whole nine yards | het hele pakket; alles erop en eraan | Ze pakten het uit met alles erop en eraan.
back to square one | terug naar af | We zijn terug bij af.
a blessing in disguise | een geluk bij een ongeluk | Die baan kwijtraken was een geluk bij een ongeluk.
cross that bridge when we come to it | dat zien we dan wel | Dat zien we dan wel als het zover is.
add insult to injury | om het nog erger te maken | Om het nog erger te maken, begon het te regenen.
on thin ice | op glad ijs | Je begeeft je op glad ijs.
burn bridges | schepen achter je verbranden | Verbrand je schepen niet bij je oude baas.
call the shots | de lakens uitdelen | Hier deel ik de lakens uit.
the tip of the iceberg | het topje van de ijsberg | Dat is maar het topje van de ijsberg.
a game changer | een gamechanger | Deze app is een gamechanger.
the bottom line | waar het op neerkomt | Waar het op neerkomt, is dat we meer geld nodig hebben.
get cold feet | koudwatervrees krijgen | Krijg nu geen koudwatervrees.
let the cat out of the bag | het verklappen | Wie heeft het verklapt?
sit tight | blijf zitten | Blijf zitten, er komt hulp.
lay low | zich gedeisd houden | We moeten ons een tijdje gedeisd houden.
cover for me | mij dekken | Kun je me dekken?
take the fall | de schuld op zich nemen | Ik neem niet de schuld op me voor jou.
come clean | opbiechten | Het is tijd om op te biechten.
it's a long story | het is een lang verhaal | Het is een lang verhaal.
I'll make it up to you | ik maak het goed met je | Sorry. Ik maak het goed met je.
I wouldn't count on it | ik zou er niet op rekenen | Komt hij? Ik zou er niet op rekenen.
don't push your luck | tart het lot niet | Tart het lot niet.
you're pushing it | je gaat te ver | Nu ga je te ver.
it's not what it looks like | het is niet wat het lijkt | Wacht! Het is niet wat het lijkt!
we need to talk | we moeten praten | We moeten praten.
I've got a bad feeling about this | ik heb hier een slecht gevoel over | Ik heb hier een slecht gevoel over.
trust no one | vertrouw niemand | Vertrouw niemand.
it's now or never | het is nu of nooit | Het is nu of nooit.
there's no turning back | er is geen weg terug | Als we eenmaal naar binnen gaan, is er geen weg terug.
we've got company | we krijgen gezelschap | Koppen omlaag, we krijgen gezelschap.
cover me | dek me | Dek me, ik ga naar binnen!
stand down | ophouden; de actie staken | Staak de actie! Het is voorbij.
hold your fire | niet schieten | Niet schieten!
copy that | begrepen | Begrepen.
roger that | roger; begrepen | Roger, over.
over and out | over en uit | Over en uit.
game over | game over; het is voorbij | Het is game over voor hem.
you're fired | je bent ontslagen | Je bent ontslagen!
I quit | ik neem ontslag | Ik neem ontslag!
case closed | zaak gesloten | Zaak gesloten.
mission accomplished | missie volbracht | Missie volbracht!
plot twist | de plotwending | Plotwending: de butler heeft het gedaan.
spoiler alert | spoileralert | Spoileralert: hij gaat aan het eind dood.
cliffhanger | de cliffhanger | Het seizoen eindigde met een cliffhanger.
the moment of truth | het moment van de waarheid | Dit is het moment van de waarheid.
in a nutshell | in een notendop | In een notendop: we zijn blut.
by the book | volgens het boekje | We doen dit volgens het boekje.
off the hook | vrijuit gaan | Je gaat vrijuit.
on the house | van het huis | De drankjes zijn van het huis.
a sight for sore eyes | een lust voor het oog | Wat ben ik blij je te zien!
break the ice | het ijs breken | Een grapje kan het ijs breken.
hit the nail on the head | de spijker op zijn kop slaan | Je slaat de spijker op zijn kop.
not my cup of tea | niet mijn ding | Opera is niet mijn ding.
cost an arm and a leg | een fortuin kosten | Die auto kostte een fortuin.
once in a blue moon | eens in de zoveel tijd | Hij belt eens in de zoveel tijd.
the real deal | het echte werk | Deze gast is het echte werk.
a piece of work | een lastpak | Je baas is een lastpak.
a wake-up call | een wake-upcall | Het ongeluk was een wake-upcall.
a no-brainer | een uitgemaakte zaak | De baan aannemen is een uitgemaakte zaak.
up in the air | nog onzeker | Onze plannen zijn nog onzeker.
the last thing I need | het laatste wat ik nodig heb | Meer huiswerk is wel het laatste wat ik nodig heb.
get your act together | zorg dat je je zaakjes op orde hebt | Zorg dat je je zaakjes op orde krijgt!
on the tip of my tongue | op het puntje van mijn tong | Zijn naam ligt op het puntje van mijn tong.
don't hold your breath | reken er maar niet op | Betaalt hij je terug? Reken er maar niet op.
miss the boat | de boot missen | Schiet op, anders mis je de boot.
see eye to eye | het met elkaar eens zijn | We zijn het niet met elkaar eens.
hold your horses | rustig aan | Rustig aan!
I'm out of here | ik ben weg | Zo is het genoeg, ik ben weg.
it takes two to tango | waar twee kijven, hebben twee schuld | Waar twee kijven, hebben twee schuld.
a bitter pill to swallow | een bittere pil | Verliezen was een bittere pil.
the writing is on the wall | het is duidelijk hoe het afloopt | De bui hangt al in de lucht.
the devil is in the details | de duivel zit in de details | De duivel zit in de details.
when in Rome | 's lands wijs, 's lands eer | 's Lands wijs, 's lands eer.
keep your cool | je kalmte bewaren | Bewaar je kalmte.
lose your temper | je zelfbeheersing verliezen | Verlies je zelfbeheersing niet.
pick your battles | kies je gevechten | Kies je gevechten.
you're on your own | je staat er alleen voor | Vanaf hier sta je er alleen voor.
I'm not going anywhere | ik ga nergens heen | Ik ga nergens heen.
we'll see about that | dat zullen we nog wel eens zien | Dat zullen we nog wel eens zien.
don't even think about it | denk er niet eens aan | Denk er niet eens aan.
make my day | maak mijn dag goed | Kom maar op, maak mijn dag goed.
no offense | niet beledigend bedoeld | Niet beledigend bedoeld, maar je hebt het mis.
none taken | geen probleem | Niet beledigend bedoeld. Geen probleem.
with all due respect | met alle respect | Met alle respect, meneer, dat is een vergissing.
agree to disagree | het erover eens zijn dat je het oneens bent | Laten we het erover eens zijn dat we het oneens zijn.
get the ball rolling | de bal aan het rollen brengen | Laten we de bal aan het rollen brengen.
a small price to pay | een kleine prijs | Het is een kleine prijs voor vrijheid.
sleep on it | er een nachtje over slapen | Laat me er een nachtje over slapen.
the calm before the storm | de stilte voor de storm | Dit is de stilte voor de storm.
out of the blue | uit het niets | Ze belde me uit het niets.
the point of no return | het punt waarop er geen weg terug is | We hebben het punt bereikt waarop er geen weg terug is.
burn the boats | de schepen achter je verbranden | Soms moet je je schepen achter je verbranden.
cross the Rubicon | de Rubicon oversteken | Zodra we tekenen, steken we de Rubicon over.
the die is cast | de teerling is geworpen | De teerling is geworpen. Er is geen weg terug.
divide and conquer | verdeel en heers | Hun strategie was verdeel en heers.
a war of attrition | een uitputtingsoorlog | Dit is een uitputtingsoorlog geworden.
scorched earth | de verschroeide aarde | Ze pasten de tactiek van de verschroeide aarde toe.
a Pyrrhic victory | een pyrrusoverwinning | Het was een pyrrusoverwinning.
a Trojan horse | een paard van Troje | De gratis app was een paard van Troje.
a double-edged sword | een tweesnijdend zwaard | Roem is een tweesnijdend zwaard.
a pincer movement | een tangbeweging | Het leger zette een tangbeweging in.
outflank | de flank omtrekken; te slim af zijn | Ze probeerden het concurrerende bedrijf te slim af te zijn.
outmaneuver | te slim af zijn | Ze was elke tegenstander te slim af.
endgame | het einddoel | Wat is je einddoel?
play the long game | op de lange termijn spelen | Slimme beleggers denken op de lange termijn.
lose the battle but win the war | de slag verliezen maar de oorlog winnen | We verliezen misschien de slag, maar winnen de oorlog.
the enemy of my enemy is my friend | de vijand van mijn vijand is mijn vriend | De vijand van mijn vijand is mijn vriend.
the fog of war | de mist van de oorlog | In de mist van de oorlog worden fouten gemaakt.
a tactical retreat | een tactische terugtocht | Het is geen vluchten. Het is een tactische terugtocht.
a calculated risk | een berekend risico | Het is een berekend risico.
a contingency plan | een noodplan | Heb altijd een noodplan.
a feint | een schijnbeweging | De aanval in het noorden was een schijnbeweging.
a diversion | een afleidingsmanoeuvre | Zorg voor afleiding!
reconnaissance | de verkenning | We hebben eerst betere verkenning nodig.
take no prisoners | geen genade kennen | Ze speelt om te winnen en kent geen genade.
dig in your heels | je hakken in het zand zetten | Zet je hakken niet in het zand over kleinigheden.
close ranks | de gelederen sluiten | Als de partij wordt aangevallen, sluit ze de gelederen.
last stand | het laatste verzet | Dit is ons laatste verzet.
a suicide mission | een zelfmoordmissie | Dit is een zelfmoordmissie.
a power vacuum | een machtsvacuüm | Zijn dood liet een machtsvacuüm achter.
leverage | het drukmiddel | Op dit moment hebben we geen drukmiddel.
a bargaining chip | een onderhandelingstroef | Ze gebruikten de gijzelaars als onderhandelingstroef.
a red line | een rode lijn | Dat is voor ons een rode lijn.
deterrence | de afschrikking | Nucleaire afschrikking bewaarde de vrede.
mutually assured destruction | de wederzijds verzekerde vernietiging | Wederzijds verzekerde vernietiging hield beide kanten in toom.
a zero-sum game | een nulsomspel | Zakendoen is geen nulsomspel.
shock and awe | shock and awe | Het was een shock-and-awe-campagne.
collateral damage | de nevenschade | Burgers werden nevenschade.
smoking gun | het rokende pistool; het onomstotelijke bewijs | We hebben eindelijk het onomstotelijke bewijs gevonden.
plausible deniability | de geloofwaardige ontkenbaarheid | Houd de baas erbuiten, zodat hij het geloofwaardig kan ontkennen.
a sleeper agent | een slapende agent | Hij was jarenlang een slapende agent.
the eleventh hour | het allerlaatste moment | De deal werd op het allerlaatste moment gered.
Achilles' heel | de achilleshiel | Trots is zijn achilleshiel.
a war of nerves | een zenuwoorlog | De onderhandeling werd een zenuwoorlog.
psychological warfare | de psychologische oorlogvoering | Dat is psychologische oorlogvoering.
I'm over the moon | ik ben in de wolken | Ik ben in de wolken met het nieuws.
I'm on the fence | ik twijfel | Ik twijfel over verhuizen.
I'm on cloud nine | ik zit op een roze wolk | Ze zei ja! Ik zit op een roze wolk.
I'm at my wits' end | ik ben ten einde raad | Ik ben ten einde raad met deze printer.
I'm at a loss for words | ik weet niet wat ik moet zeggen | Ik weet niet wat ik moet zeggen.
I'm on a roll | ik ben goed op dreef | Drie keer op rij gewonnen. Ik ben goed op dreef!
I'm off the clock | ik ben niet meer aan het werk | Bel me niet over werk. Ik ben vrij.
I'm swamped | ik zit tot over mijn oren in het werk | Ik zit deze week tot over mijn oren in het werk.
I'm running on empty | ik ben helemaal op | Ik ben helemaal op.
I'm all over it | ik ben er volop mee bezig | Maak je geen zorgen over het rapport. Ik ben er volop mee bezig.
I'm calling it | ik voorspel het | Ik voorspel het: ze gaan trouwen.
I'm not cut out for this | ik ben hier niet voor in de wieg gelegd | Ik ben niet in de wieg gelegd voor deze baan.
I'm drawing a blank | ik heb geen idee meer | Sorry, ik kom er niet op.
I'm not losing sleep over it | ik lig er niet wakker van | Hij is boos, maar ik lig er niet wakker van.
I'm beside myself | ik ben buiten mezelf | Ik ben buiten mezelf van bezorgdheid.
I'm in the zone | ik zit in de flow | Praat niet tegen me. Ik zit in de flow.
take it with a grain of salt | met een korreltje zout nemen | Neem het met een korreltje zout.
get over yourself | doe niet zo gewichtig | Ach, doe niet zo gewichtig.
own it | ervoor uitkomen | Je hebt een fout gemaakt. Kom ervoor uit.
nail it | het perfect doen | Je gaat het perfect doen.
crush it | het geweldig doen | Je gaat het geweldig doen!
wing it | improviseren | Ik heb me niet voorbereid. Ik improviseer wel.
blow it | het verknallen | Verknal het deze keer niet.
fake it till you make it | doe alsof tot het lukt | Doe alsof tot het je lukt.
hit it off | meteen klikken | We klikten meteen.
call it even | quitte spelen | Laten we zeggen dat we quitte staan.
call it quits | ermee ophouden | Laten we er voor vandaag mee ophouden.
let it slide | het door de vingers zien | Deze keer zie ik het door de vingers.
rub it in | het inwrijven | Oké, ik heb verloren. Wrijf het er niet in.
sugarcoat it | het mooier maken dan het is | Maak het niet mooier dan het is. Vertel me de waarheid.
spit it out | zeg het nou | Kom op, zeg het nou!
cut it close | het krap houden | Houd het de volgende keer niet zo krap.
step on it | geef gas | Geef gas! We zijn te laat.
zip it | mond dicht | Mond dicht!
save it | bespaar me | Bespaar me je smoesjes. Ik wil ze niet horen.
rain on me | kom maar op | Kom maar op. Laat het maar regenen. Ik kan het hebben.
it never rains but it pours | een ongeluk komt zelden alleen | Eerst de overstroming, toen de brand. Een ongeluk komt zelden alleen.
any port in a storm | nood breekt wet | Het is geen geweldig hotel, maar nood breekt wet.
know which way the wind blows | weten uit welke hoek de wind waait | Een goede politicus leert weten uit welke hoek de wind waait.
sail close to the wind | dicht aan de wind zeilen | Pas op. Zeil niet te dicht aan de wind.
the winds of change | de wind van verandering | De wind van verandering waait door de sector.
take the wind out of his sails | hem de wind uit de zeilen nemen | Niets kan hem de wind uit de zeilen nemen.
a breath of fresh air | een verademing | Onze nieuwe coach is een verademing.
cloud your judgment | je oordeel vertroebelen | Laat woede je oordeel niet vertroebelen.
the eye of the storm | het oog van de storm | Op dit moment zitten we in het oog van de storm.
batten down the hatches | alles potdicht maken | Maak alles potdicht. De baas is boos.
a tempest in a teapot | een storm in een glas water | Deze ruzie is een storm in een glas water.
blow hot and cold | van warm naar koud gaan | Ga niet steeds van warm naar koud met mij.
a storm brewing | er broeit iets | Ik voel dat er iets broeit op dit kantoor.
put it on ice | in de ijskast zetten | Laten we het tot volgend jaar in de ijskast zetten.
make hay while the sun shines | het ijzer smeden als het heet is | Het gaat goed met de zaak, dus smeed het ijzer als het heet is.
a place in the sun | een plekje onder de zon | Iedereen wil een plekje onder de zon.
the calm after the storm | de rust na de storm | Geniet van de rust na de storm.
throw shade | sneren | Sneer niet naar haar. Ze heeft hard gewerkt.
rain down | neerdalen | Kijk hoe de confetti op de winnaars neerdaalt.
it's showtime | het is showtime | Het is showtime, allemaal!
the show must go on | de show moet doorgaan | De show moet doorgaan.
lights, camera, action | licht, camera, actie | Licht, camera, actie!
play it by ear | het op zijn beloop laten | Laten we het op zijn beloop laten.
in the limelight | in de schijnwerpers | Ze staat graag in de schijnwerpers.
upstage | de show stelen | Steel de show niet van de bruid.
a hard act to follow | moeilijk te overtreffen | Zijn speech was moeilijk te overtreffen.
stage fright | de plankenkoorts | Ik heb plankenkoorts voor speeches.
typecast | getypecast | Hij wordt altijd getypecast als de schurk.
waiting in the wings | klaarstaan om het over te nemen | Er staat een nieuwe ster klaar.
jump the shark | over het hoogtepunt heen zijn | Langlopende series gaan vaak over hun hoogtepunt heen.
it's a wrap | het zit erop | Dat was het, het zit erop!
get your fifteen minutes of fame | je vijftien minuten roem krijgen | Post een grappig filmpje en krijg je vijftien minuten roem.
larger than life | groter dan het leven | De held is groter dan het leven.
bring the house down | de zaal plat krijgen | Haar lied krijgt de zaal plat.
we're not in Kansas anymore | we zijn niet meer thuis | Kijk eens naar deze plek. We zijn niet meer thuis.
you can't handle the truth | je kunt de waarheid niet aan | Wil je het weten? Prima, maar je kunt de waarheid niet aan.
whatever floats your boat | ieder zijn ding | Ananas op pizza? Ieder zijn ding.
talk me down | me tot rede brengen | Ik sta op het punt ontslag te nemen. Breng me alsjeblieft tot rede.
`,
  phrases: `
Let's address the elephant in the room. | Laten we de olifant in de kamer bespreken.
I'll just have to bite the bullet. | Ik moet gewoon door de zure appel heen bijten.
Let's not jump the gun. | Laten we niet op de zaken vooruitlopen.
Read the room! | Voel de sfeer eens aan!
Don't throw me under the bus. | Gooi me niet voor de bus.
Somebody dropped the ball. | Iemand heeft steken laten vallen.
I can pull a few strings. | Ik kan aan een paar touwtjes trekken.
Let me play devil's advocate for a second. | Laat me even advocaat van de duivel spelen.
Stop beating around the bush. | Hou op met om de hete brij heen draaien.
We're back to square one. | We zijn terug bij af.
It was a blessing in disguise. | Het was een geluk bij een ongeluk.
We'll cross that bridge when we come to it. | Dat zien we wel als het zover is.
You're on thin ice. | Je begeeft je op glad ijs.
Don't burn your bridges. | Verbrand je schepen niet achter je.
I call the shots around here. | Hier deel ik de lakens uit.
That's just the tip of the iceberg. | Dat is maar het topje van de ijsberg.
The bottom line is, we're out of time. | Waar het op neerkomt: we hebben geen tijd meer.
He's getting cold feet. | Hij krijgt koudwatervrees.
Who let the cat out of the bag? | Wie heeft het verklapt?
Sit tight. I'm on my way. | Blijf waar je bent. Ik ben onderweg.
We need to lay low for a while. | We moeten ons een tijdje gedeisd houden.
Can you cover for me? | Kun je me dekken?
I'm not taking the fall for this. | Ik neem hier niet de schuld voor op me.
It's time to come clean. | Het is tijd om op te biechten.
It's a long story. | Het is een lang verhaal.
I'll make it up to you, I promise. | Ik maak het goed met je, dat beloof ik.
I wouldn't count on it. | Ik zou er niet op rekenen.
Don't push your luck. | Tart het lot niet.
It's not what it looks like! | Het is niet wat het lijkt!
We need to talk. | We moeten praten.
I've got a bad feeling about this. | Ik heb hier een slecht gevoel over.
Trust no one. | Vertrouw niemand.
It's now or never. | Het is nu of nooit.
There's no turning back now. | Er is nu geen weg terug.
We've got company. | We krijgen gezelschap.
Cover me! | Dek me!
Hold your fire! | Niet schieten!
Copy that. | Begrepen.
Roger that. Over and out. | Roger. Over en uit.
You're fired! | Je bent ontslagen!
I quit! | Ik neem ontslag!
Case closed. | Zaak gesloten.
Mission accomplished. | Missie volbracht.
Plot twist! | Plotwending!
Spoiler alert! | Spoileralert!
Don't spoil the ending! | Verklap het einde niet!
It ended on a cliffhanger. | Het eindigde met een cliffhanger.
This is the moment of truth. | Dit is het moment van de waarheid.
In a nutshell, we're in trouble. | In een notendop: we zitten in de problemen.
We do this by the book. | We doen dit volgens het boekje.
You're off the hook. | Je gaat vrijuit.
Drinks are on the house! | De drankjes zijn van het huis!
You're a sight for sore eyes. | Wat ben ik blij je te zien.
You hit the nail on the head. | Je slaat de spijker op zijn kop.
It's not my cup of tea. | Het is niet mijn ding.
It cost me an arm and a leg. | Het kostte me een fortuin.
He's the real deal. | Hij is het echte werk.
She's a real piece of work. | Ze is een echt lastpak.
That was a wake-up call. | Dat was een wake-upcall.
It's a no-brainer. | Het is een uitgemaakte zaak.
Everything is still up in the air. | Alles is nog onzeker.
Get your act together! | Zorg dat je je zaakjes op orde krijgt!
It's on the tip of my tongue. | Het ligt op het puntje van mijn tong.
Don't hold your breath. | Reken er maar niet op.
Hold your horses! | Rustig aan!
I'm out of here. | Ik ben weg.
It takes two to tango. | Waar twee kijven, hebben twee schuld.
The writing is on the wall. | De bui hangt al in de lucht.
With all due respect, you're wrong. | Met alle respect, je hebt het mis.
Let's agree to disagree. | Laten we het erover eens zijn dat we het oneens zijn.
No offense. | Niet beledigend bedoeld.
None taken. | Geen probleem.
We'll see about that. | Dat zullen we nog wel eens zien.
Don't even think about it. | Denk er niet eens aan.
Go ahead, make my day. | Kom maar op, maak mijn dag goed.
Let me sleep on it. | Laat me er een nachtje over slapen.
It came out of nowhere. | Het kwam uit het niets.
This is the calm before the storm. | Dit is de stilte voor de storm.
May the Force be with you. | Moge de Kracht met je zijn.
I'll be back. | Ik kom terug.
Houston, we have a problem. | Houston, we hebben een probleem.
Here's looking at you, kid. | Op jou, meisje.
You can't handle the truth! | Je kunt de waarheid niet aan!
Life is like a box of chocolates. | Het leven is als een doos bonbons.
I'm the king of the world! | Ik ben de koning van de wereld!
Show me the money! | Laat het geld maar zien!
You had me at hello. | Bij hallo had je me al.
To infinity and beyond! | Tot in het oneindige en verder!
Why so serious? | Waarom zo serieus?
I see dead people. | Ik zie dode mensen.
There's no place like home. | Oost west, thuis best.
Just keep swimming. | Gewoon blijven zwemmen.
Keep your friends close, but your enemies closer. | Houd je vrienden dichtbij, maar je vijanden nog dichterbij.
I'm going to make him an offer he can't refuse. | Ik ga hem een aanbod doen dat hij niet kan weigeren.
You're gonna need a bigger boat. | We hebben een grotere boot nodig.
Carpe diem. Seize the day. | Carpe diem. Pluk de dag.
With great power comes great responsibility. | Grote kracht brengt grote verantwoordelijkheid met zich mee.
Winter is coming. | De winter komt eraan.
How you doin'? | Hoe gaat 'ie?
We were on a break! | We hadden even pauze!
We've burned our boats. There's no going back. | We hebben onze schepen achter ons verbrand. Er is geen weg terug.
We've crossed the Rubicon. | We hebben de Rubicon overgestoken.
The die is cast. | De teerling is geworpen.
Divide and conquer. | Verdeel en heers.
This is turning into a war of attrition. | Dit wordt een uitputtingsoorlog.
It was a Pyrrhic victory. | Het was een pyrrusoverwinning.
Fame is a double-edged sword. | Roem is een tweesnijdend zwaard.
What's your endgame? | Wat is je einddoel?
She's playing the long game. | Ze denkt op de lange termijn.
We may lose this battle, but we'll win the war. | We verliezen deze slag misschien, maar we winnen de oorlog.
The enemy of my enemy is my friend. | De vijand van mijn vijand is mijn vriend.
It's a calculated risk. | Het is een berekend risico.
Create a diversion! | Zorg voor afleiding!
That's a red line for us. | Dat is voor ons een rode lijn.
It's not a zero-sum game. | Het is geen nulsomspel.
We found the smoking gun. | We hebben het onomstotelijke bewijs gevonden.
It all came down to the eleventh hour. | Het kwam allemaal aan op het allerlaatste moment.
This is our last stand. | Dit is ons laatste verzet.
All warfare is based on deception. | Alle oorlogvoering is gebaseerd op misleiding.
If you know the enemy and know yourself, you need not fear the result of a hundred battles. | Als je de vijand kent en jezelf kent, hoef je de uitkomst van honderd veldslagen niet te vrezen.
Every battle is won before it is ever fought. | Elke veldslag is gewonnen voordat hij wordt uitgevochten.
I love the smell of napalm in the morning. | Ik hou van de geur van napalm in de ochtend.
Gentlemen, you can't fight in here! This is the War Room! | Heren, u kunt hier niet vechten! Dit is de oorlogskamer!
A strange game. The only winning move is not to play. | Een vreemd spel. De enige winnende zet is niet spelen.
Failure is not an option. | Falen is geen optie.
Earn this. | Verdien dit.
This is Sparta! | Dit is Sparta!
At my signal, unleash hell. | Op mijn teken: laat de hel losbarsten.
What we do in life echoes in eternity. | Wat we in het leven doen, weerklinkt in de eeuwigheid.
Are you not entertained? | Worden jullie niet vermaakt?
Strength and honor. | Kracht en eer.
They may take our lives, but they'll never take our freedom! | Ze kunnen ons leven nemen, maar nooit onze vrijheid!
Every man dies, not every man really lives. | Iedereen sterft, maar niet iedereen leeft echt.
We shall never surrender. | Wij zullen ons nooit overgeven.
We few, we happy few, we band of brothers. | Wij weinigen, wij gelukkige weinigen, wij broederschap.
Once more unto the breach, dear friends, once more. | Nog eens naar de bres, beste vrienden, nog eens.
Never tell me the odds! | Vertel me nooit de kansen!
It's over, Anakin! I have the high ground! | Het is voorbij, Anakin! Ik sta hoger!
When you play the game of thrones, you win or you die. | Als je het spel om de troon speelt, win je of sterf je.
Chaos isn't a pit. Chaos is a ladder. | Chaos is geen put. Chaos is een ladder.
It's not personal. It's strictly business. | Het is niet persoonlijk. Het is puur zakelijk.
Never tell anyone outside the family what you're thinking. | Vertel nooit iemand buiten de familie wat je denkt.
Just when I thought I was out, they pull me back in. | Net toen ik dacht dat ik eruit was, trekken ze me er weer in.
Some men just want to watch the world burn. | Sommige mensen willen gewoon de wereld zien branden.
The needs of the many outweigh the needs of the few. | De behoeften van velen wegen zwaarder dan die van enkelen.
I feel the need, the need for speed! | Ik voel de drang, de drang naar snelheid!
It's not the plane, it's the pilot. | Het is niet het vliegtuig, het is de piloot.
Adapt or die. | Aanpassen of sterven.
You don't get to 500 million friends without making a few enemies. | Je komt niet aan 500 miljoen vrienden zonder een paar vijanden te maken.
Whatever it takes. | Wat er ook voor nodig is.
Your mission, should you choose to accept it... | Uw missie, mocht u die aanvaarden...
May the odds be ever in your favor. | Mogen de kansen altijd in je voordeel zijn.
Fear is the mind-killer. | Angst is de geestdoder.
Even the smallest person can change the course of the future. | Zelfs de kleinste persoon kan de loop van de toekomst veranderen.
Now I am become Death, the destroyer of worlds. | Nu ben ik de Dood geworden, de vernietiger van werelden.
Sometimes it is the people no one imagines anything of who do the things no one can imagine. | Soms zijn het de mensen van wie niemand iets verwacht die de dingen doen die niemand zich kan voorstellen.
I'm over the moon! | Ik ben in de wolken!
I'm still on the fence. | Ik twijfel nog.
I've been on cloud nine all week. | Ik zit de hele week al op een roze wolk.
I'm at my wits' end. | Ik ben ten einde raad.
I'm at a loss for words. | Ik weet niet wat ik moet zeggen.
I'm on a roll today! | Ik ben vandaag goed op dreef!
Sorry, I'm off the clock. | Sorry, ik ben niet meer aan het werk.
I'm swamped right now. Can it wait? | Ik zit nu tot over mijn oren in het werk. Kan het wachten?
I haven't slept in two days. I'm running on empty. | Ik heb al twee dagen niet geslapen. Ik ben helemaal op.
Leave it to me. I'm all over it. | Laat het maar aan mij over. Ik ben er volop mee bezig.
I'm calling it now: he's the killer. | Ik voorspel het nu al: hij is de moordenaar.
I'm just not cut out for this. | Ik ben hier gewoon niet voor in de wieg gelegd.
I know his name, but I'm drawing a blank. | Ik ken zijn naam, maar ik kom er niet op.
I'm not losing any sleep over it. | Ik lig er niet wakker van.
She was beside herself with worry. | Ze was buiten zichzelf van bezorgdheid.
Shh, I'm in the zone. | Sst, ik zit in de flow.
Take what he says with a grain of salt. | Neem wat hij zegt met een korreltje zout.
Oh, get over yourself. | Ach, doe niet zo gewichtig.
You messed up. Own it. | Je hebt het verpest. Kom ervoor uit.
You nailed it! | Perfect gedaan!
Go out there and crush it! | Ga erop af en doe het geweldig!
I didn't prepare. I'm just going to wing it. | Ik heb me niet voorbereid. Ik ga gewoon improviseren.
Don't blow it! | Verknal het niet!
Fake it till you make it. | Doe alsof tot het je lukt.
We hit it off right away. | We klikten meteen.
You paid for lunch, I paid for coffee. Let's call it even. | Jij betaalde de lunch, ik de koffie. Dan staan we quitte.
I think it's time to call it quits. | Ik denk dat het tijd is om ermee op te houden.
I'll let it slide this time. | Deze keer zie ik het door de vingers.
All right, you won. No need to rub it in. | Goed, je hebt gewonnen. Je hoeft het er niet in te wrijven.
Don't sugarcoat it. Just tell me. | Maak het niet mooier dan het is. Zeg het gewoon.
Come on, spit it out! | Kom op, zeg het nou!
That was cutting it close. | Dat was op het nippertje.
Step on it! | Geef gas!
Zip it! | Mond dicht!
Save it for someone who cares. | Bewaar het maar voor iemand die het iets kan schelen.
Go ahead, rain on me. I'm not going anywhere. | Kom maar op, laat het maar regenen. Ik ga nergens heen.
It never rains but it pours. | Een ongeluk komt zelden alleen.
It's a terrible motel, but any port in a storm. | Het is een vreselijk motel, maar nood breekt wet.
He always knows which way the wind is blowing. | Hij weet altijd uit welke hoek de wind waait.
Your plan sails a little close to the wind. | Je plan zeilt wel erg dicht aan de wind.
I can feel the winds of change. | Ik voel de wind van verandering.
Her reply really took the wind out of his sails. | Haar antwoord nam hem echt de wind uit de zeilen.
You're a breath of fresh air in this place. | Je bent een verademing hier.
Don't let your feelings cloud your judgment. | Laat je gevoelens je oordeel niet vertroebelen.
Stay calm. We're in the eye of the storm. | Blijf kalm. We zitten in het oog van de storm.
Batten down the hatches. Here comes trouble. | Maak alles potdicht. Daar komen de problemen.
It's a tempest in a teapot. Let it go. | Het is een storm in een glas water. Laat het rusten.
One day he loves me, the next day he doesn't. He blows hot and cold. | De ene dag houdt hij van me, de volgende niet. Hij gaat van warm naar koud.
There's a storm brewing between those two. | Er broeit iets tussen die twee.
The project's been put on ice. | Het project is in de ijskast gezet.
Make hay while the sun shines. You won't be young forever. | Smeed het ijzer als het heet is. Je blijft niet eeuwig jong.
After years of struggle, she finally found her place in the sun. | Na jaren van strijd vond ze eindelijk haar plekje onder de zon.
This is the calm after the storm. Enjoy it. | Dit is de rust na de storm. Geniet ervan.
Was that comment throwing shade at me? | Was die opmerking een sneer naar mij?
Let the applause rain down. | Laat het applaus maar neerdalen.
`,
});
