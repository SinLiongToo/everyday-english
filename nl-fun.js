// 荷蘭文對照（Nederlands）：樂・娛樂休閒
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
addDutch("fun", {
  words: `
movie | de film | Laten we vanavond een film kijken.
music | de muziek | Ik luister elke dag naar muziek.
game | het spel; de game | Mijn broer speelt videogames.
weekend | het weekend | Wat doe je in het weekend?
fun | leuk; gezellig | Het feest was echt leuk.
favorite | favoriet; lievelings- | Mijn lievelingseten is dumplings.
song | het liedje | Dit liedje is zo pakkend.
sing | zingen | Laten we vanavond karaoke zingen.
dance | dansen | Ze houdt van dansen.
draw | tekenen | Ik teken graag katten.
picture | de foto; de tekening | Kijk eens naar deze foto!
photo | de foto | Kun je een foto van ons maken?
camera | de camera | Ik heb een nieuwe camera gekocht.
park | het park | Laten we naar het park gaan.
zoo | de dierentuin | We zagen panda's in de dierentuin.
beach | het strand | Vorige zomer gingen we naar het strand.
party | het feest | Kom zaterdag naar mijn feest!
birthday | de verjaardag | Gefeliciteerd met je verjaardag!
toy | het speelgoed | Mijn broertje is dol op dit speelgoed.
play | spelen | Laten we kaarten.
watch | kijken | Ik kijk tv na het eten.
cartoon | de tekenfilm | Kinderen zijn dol op deze tekenfilm.
story | het verhaal | Vertel me een verhaal.
piano | de piano | Ze speelt heel goed piano.
guitar | de gitaar | Ik leer gitaar spelen.
holiday | de vakantie; de feestdagen | Wat heb je in de vakantie gedaan?
picnic | de picknick | Laten we picknicken in het park.
trip | het uitstapje; de reis | We maakten een reisje naar Kenting.
travel | reizen | Ik hou van reizen.
museum | het museum | Het museum is op zondag gratis.
relax | ontspannen | Op zondag ontspan ik door te lezen.
boring | saai | De film was saai.
exciting | spannend | De wedstrijd was echt spannend!
comic | het stripboek | In het weekend lees ik strips.
karaoke | de karaoke | Laten we vanavond karaoke gaan zingen.
cards | de kaarten | We hebben de hele avond gekaart.
puzzle | de puzzel | Ik heb een puzzel van 1.000 stukjes gemaakt.
kite | de vlieger | Laten we vliegeren op het strand.
balloon | de ballon | De kinderen willen een rode ballon.
swing | de schommel | De kinderen zitten op de schommels.
slide | de glijbaan | Mijn zoon is dol op de glijbaan.
fishing | het vissen | Mijn vader vist graag.
video game | de videogame | Hij speelt elke avond videogames.
movie theater | de bioscoop | De bioscoop is in het winkelcentrum.
popcorn | de popcorn | Ik haal popcorn en iets te drinken.
show | de voorstelling | De voorstelling begint om acht uur.
magic | de goochelshow | De kinderen vonden de goochelshow geweldig.
clown | de clown | Er is een clown op het feest.
drum | de trommel; de drums | Hij speelt drums.
violin | de viool | Ze oefent elke dag viool.
painting | het schilderij | Haar schilderij hangt in het museum.
doll | de pop | Mijn zus heeft veel poppen.
teddy bear | de teddybeer | Ik slaap met een teddybeer.
robot | de robot | Ik heb een robot gebouwd met blokken.
blocks | de blokken | Kinderen bouwen graag met blokken.
Christmas | de kerst | Met kerst versieren we een boom.
New Year | het nieuwjaar | Gelukkig nieuwjaar!
fireworks | het vuurwerk | Het vuurwerk bij Taipei 101 is geweldig.
gift | het cadeau | Bedankt voor het cadeau!
vacation | de vakantie | Volgende week gaan we op vakantie.
mountain | de berg | We hebben een berg beklommen.
sea | de zee | Ik zwem graag in de zee.
river | de rivier | We hebben gepicknickt bij de rivier.
flower | de bloem | Ze kweekt bloemen.
free time | de vrije tijd | Wat doe je in je vrije tijd?
bowling | het bowlen | Laten we vrijdag gaan bowlen.
chess | het schaken | Mijn opa heeft me leren schaken.
ice skating | het schaatsen | We gingen schaatsen in Taichung.
film | de film | We hebben gisteravond een film gekeken.
radio | de radio | Ik luister naar de radio in de auto.
TV show | het tv-programma | Wat is je favoriete tv-programma?
ball | de bal | Gooi me de bal toe.
jump rope | het touwtjespringen | De kinderen doen in de pauze touwtjespringen.
hide-and-seek | het verstoppertje | Laten we verstoppertje spelen.
sandcastle | het zandkasteel | We bouwden een zandkasteel op het strand.
swim | zwemmen | Ik zwem graag in de zomer.
run | rennen | Laten we naar het park rennen.
jump | springen | Kun je hoog springen?
laugh | lachen | Ik moest lachen om die grap.
smile | glimlachen | Lach eens naar de camera!
happy | blij | Ik ben vandaag zo blij.
funny | grappig | De film was heel grappig.
scary | eng | Dat verhaal is eng.
loud | hard; luid | De muziek staat te hard.
ticket | het kaartje | Ik heb twee kaartjes voor de voorstelling.
circus | het circus | We zagen olifanten in het circus.
carousel | de draaimolen | Mijn zusje ging in de draaimolen.
Ferris wheel | het reuzenrad | We gingen 's avonds in het reuzenrad.
water park | het waterpark | Laten we deze zomer naar het waterpark gaan.
aquarium | het aquarium | We zagen haaien in het aquarium.
playground | de speeltuin | De kinderen zijn in de speeltuin.
sticker | de sticker | Ik verzamel stickerboeken.
coloring book | het kleurboek | Ze is dol op haar kleurboek.
storybook | het verhalenboek | Lees me alsjeblieft een verhaaltje voor.
marbles | de knikkers | Mijn opa knikkerde toen hij klein was.
yo-yo | de jojo | Kun je trucjes doen met een jojo?
trumpet | de trompet | Hij speelt trompet in de band.
flute | de dwarsfluit | Ze leert dwarsfluit spelen.
camp | kamperen | Elke zomer kamperen we bij het meer.
costume | het kostuum; de verkleedkleren | Ik droeg een kattenkostuum op het feest.
`,
  phrases: `
What do you like to do for fun? | Wat doe je graag voor je plezier?
Do you want to go to the movies? | Zullen we naar de bioscoop gaan?
That sounds great! | Dat klinkt geweldig!
What do you do for fun? | Wat doe je voor je plezier?
I like watching movies. | Ik kijk graag films.
Let's go to the movies. | Laten we naar de bioscoop gaan.
What's on TV tonight? | Wat is er vanavond op tv?
I love music. | Ik hou van muziek.
What kind of music do you like? | Van wat voor muziek hou je?
I like pop music. | Ik hou van popmuziek.
Let's sing karaoke. | Laten we karaoke zingen.
I can't sing well. | Ik kan niet goed zingen.
Can you play the guitar? | Kun jij gitaar spelen?
I play the piano. | Ik speel piano.
I like reading books. | Ik lees graag boeken.
I'm reading a good book. | Ik lees een goed boek.
Let's play a game. | Laten we een spelletje doen.
I like video games. | Ik hou van videogames.
Do you want to play cards? | Wil je kaarten?
It's your turn. | Jij bent aan de beurt.
I win! | Ik win!
You lose. | Jij verliest.
Let's play again. | Laten we nog een keer spelen.
Let's go to the park. | Laten we naar het park gaan.
Let's have a picnic. | Laten we gaan picknicken.
The weather is nice today. | Het is mooi weer vandaag.
Let's go to the beach. | Laten we naar het strand gaan.
I like swimming. | Ik zwem graag.
I like taking pictures. | Ik maak graag foto's.
Can you take a picture of us? | Kun je een foto van ons maken?
Smile! | Lachen!
Let's go to the zoo. | Laten we naar de dierentuin gaan.
I love animals. | Ik hou van dieren.
Let's go shopping this weekend. | Laten we dit weekend gaan winkelen.
What are you doing this weekend? | Wat ga je dit weekend doen?
I'm free on Saturday. | Zaterdag ben ik vrij.
I'm busy on Sunday. | Zondag heb ik het druk.
Do you want to come? | Wil je meekomen?
Sure, I'd love to. | Zeker, heel graag.
Sorry, I can't. | Sorry, ik kan niet.
Maybe next time. | Misschien de volgende keer.
That sounds fun! | Dat klinkt leuk!
I had a great time. | Ik heb het heel leuk gehad.
It was boring. | Het was saai.
I'm bored. | Ik verveel me.
Let's do something fun. | Laten we iets leuks doen.
I like drawing. | Ik teken graag.
I like dancing. | Ik dans graag.
Let's dance! | Laten we dansen!
I go hiking on weekends. | In het weekend ga ik wandelen.
I like cooking. | Ik kook graag.
My hobby is gardening. | Mijn hobby is tuinieren.
Let's go camping. | Laten we gaan kamperen.
Let's go to a concert. | Laten we naar een concert gaan.
The tickets are sold out. | De kaartjes zijn uitverkocht.
What time does the movie start? | Hoe laat begint de film?
Two tickets, please. | Twee kaartjes, alstublieft.
Let's get some popcorn. | Laten we popcorn halen.
That movie was great! | Die film was geweldig!
It was very funny. | Het was heel grappig.
It was scary. | Het was eng.
I cried at the end. | Ik moest huilen aan het eind.
Who is your favorite singer? | Wie is je favoriete zanger?
I love this song. | Ik ben dol op dit liedje.
Turn up the music. | Zet de muziek harder.
Let's go to the museum. | Laten we naar het museum gaan.
Let's go to the night market. | Laten we naar de avondmarkt gaan.
I want to travel. | Ik wil reizen.
Where do you want to go? | Waar wil je naartoe?
I want to go to Japan. | Ik wil naar Japan.
Let's go on a trip. | Laten we op reis gaan.
I'm on vacation. | Ik ben op vakantie.
Have fun! | Veel plezier!
Enjoy your trip! | Goede reis en veel plezier!
I like riding my bike. | Ik fiets graag.
Let's fly a kite. | Laten we gaan vliegeren.
I like puzzles. | Ik hou van puzzels.
Let's watch a cartoon. | Laten we een tekenfilm kijken.
I watch videos online. | Ik kijk online filmpjes.
I play games on my phone. | Ik speel spelletjes op mijn telefoon.
Let's go to the amusement park. | Laten we naar het pretpark gaan.
I want to ride the roller coaster. | Ik wil in de achtbaan.
I'm scared! | Ik ben bang!
That was fun! | Dat was leuk!
Let's go to a café. | Laten we naar een café gaan.
I like to relax at home. | Ik ontspan graag thuis.
I'm going to take a nap. | Ik ga even een dutje doen.
Let's go for a walk. | Laten we een wandeling maken.
Let's meet at the park. | Laten we afspreken in het park.
I collect stamps. | Ik verzamel postzegels.
I like the beach. | Ik hou van het strand.
I like the mountains. | Ik hou van de bergen.
It's a beautiful day. | Het is een prachtige dag.
We had a party. | We hebben een feest gehad.
It's my birthday today. | Ik ben vandaag jarig.
Happy birthday! | Gefeliciteerd!
Let's celebrate! | Laten we het vieren!
Are you having fun? | Heb je het naar je zin?
Let's go home. I'm tired. | Laten we naar huis gaan. Ik ben moe.
See you next weekend! | Tot volgend weekend!
`,
});

// ---------- 中級 Intermediate ----------
addDutch("fun", {
  words: `
concert | het concert | We hebben kaartjes voor het concert.
binge-watch | bingewatchen | In het weekend bingewatch ik series.
hobby | de hobby | Fotografie is mijn hobby.
spoiler | de spoiler | Geen spoilers alsjeblieft! Ik heb hem nog niet gezien.
streaming | het streamen | Streamingdiensten hebben veranderd hoe we tv kijken.
sold out | uitverkocht | De kaartjes waren binnen enkele minuten uitverkocht.
festival | het festival | Het lantaarnfestival is prachtig.
exhibition | de tentoonstelling | Er is een nieuwe fototentoonstelling in de binnenstad.
theater | het theater | We zagen een toneelstuk in het Nationaal Theater.
musical | de musical | Ik heb die musical drie keer gezien.
band | de band | Mijn favoriete band toert door Azië.
album | het album | Hun nieuwe album komt vrijdag uit.
lyrics | de songtekst | Ik begrijp de songtekst niet.
playlist | de afspeellijst | Ik heb een afspeellijst gemaakt voor onze roadtrip.
podcast | de podcast | Ik luister naar een podcast op weg naar mijn werk.
documentary | de documentaire | We keken een documentaire over walvissen.
comedy | de komedie | Ik heb een goede komedie nodig om op te vrolijken.
thriller | de thriller | Die thriller hield me op het puntje van mijn stoel.
sequel | het vervolg | Het vervolg is beter dan het origineel.
trailer | de trailer | Heb je de trailer al gezien?
director | de regisseur | De regisseur won een prijs in Cannes.
actor | de acteur | Hij is mijn favoriete acteur.
audience | het publiek | Het publiek gaf een staande ovatie.
review | de recensie | De film kreeg lovende recensies.
rating | de waardering | De serie heeft online een hoge waardering.
board game | het bordspel | We hebben de hele avond een bordspel gespeeld.
amusement park | het pretpark | Laten we zaterdag naar het pretpark gaan.
camping | het kamperen | We gingen kamperen in de bergen.
craft | het handwerk | Ze verkoopt haar handwerk op weekendmarkten.
subscribe | zich abonneren | Ik heb een abonnement op drie streamingdiensten.
influencer | de influencer | Die influencer heeft twee miljoen volgers.
fan | de fan | Ik ben een enorme fan van K-pop.
episode | de aflevering | De laatste aflevering wordt vanavond uitgezonden.
gallery | de galerie | We bezochten een kleine kunstgalerie.
performance | de voorstelling | De voorstelling duurde twee uur.
stage | het podium | De band kwam om negen uur het podium op.
ticket booth | het kaartjesloket | Koop kaartjes bij het loket.
front row | de eerste rij | We zaten op de eerste rij.
encore | de toegift | Het publiek riep om een toegift.
lineup | de line-up | De line-up van het festival is dit jaar geweldig.
cosplay | de cosplay | Ze maakt haar eigen cosplaykostuums.
anime | de anime | Ik heb elke anime van Miyazaki gezien.
manga | de manga | Hij leest manga in de metro.
K-drama | het K-drama | Ik ben verslaafd aan K-drama's.
variety show | de amusementsshow | Taiwanese amusementsshows zijn hilarisch.
reality show | de realityshow | Ik kan realityshows niet uitstaan.
talk show | de talkshow | De talkshow had een beroemde gast.
stand-up comedy | de stand-upcomedy | Stand-upcomedy wordt populair in Taipei.
escape room | de escaperoom | We kwamen met nog één minuut over uit de escaperoom.
theme park | het themapark | Het themapark heeft een nieuwe achtbaan.
roller coaster | de achtbaan | Ik gilde in de achtbaan.
arcade | de speelhal | We hebben al onze munten in de speelhal uitgegeven.
claw machine | de grijpautomaat | Ik heb een knuffel gewonnen uit de grijpautomaat.
mobile game | het mobiele spel | Ze is verslaafd aan een spelletje op haar telefoon.
livestream | de livestream | Hij kijkt elke avond naar gaming-livestreams.
followers | de volgers | Ze heeft tienduizend volgers.
meme | de meme | Die meme is overal.
photography | de fotografie | Ik volg een cursus fotografie.
gardening | het tuinieren | Tuinieren helpt me ontspannen.
knitting | het breien | Mijn tante is gaan breien.
baking | het bakken | Brood bakken is mijn weekendhobby.
volunteer | vrijwilligerswerk doen | Ik doe vrijwilligerswerk in een dierenasiel.
day trip | het dagje uit | Laten we een dagje naar Jiufen gaan.
staycation | de staycation | We hadden een staycation in een hotel in Taipei.
hot spring | de warmwaterbron | Beitou staat bekend om zijn warmwaterbronnen.
bucket list | de bucketlist | Het noorderlicht zien staat op mijn bucketlist.
horror | de horror | Ik kan niet alleen naar horrorfilms kijken.
romance | de romantische film; het liefdesverhaal | Ze houdt van een goed liefdesverhaal.
animation | de animatie | Studio Ghibli maakt prachtige animatie.
fantasy | de fantasy | Het boek is een fantasy-avontuur.
science fiction | de sciencefiction | Ik lees graag sciencefictionromans.
subtitles | de ondertiteling | Ik kijk buitenlandse films met ondertiteling.
dubbed | nagesynchroniseerd | Ik heb liever het origineel dan de nagesynchroniseerde versie.
season | het seizoen | Het nieuwe seizoen komt in mei uit.
finale | de finale; de slotaflevering | De slotaflevering was zo emotioneel.
membership | het lidmaatschap | Mijn sportschoolabonnement is inclusief het zwembad.
gig | het optreden | De band heeft vrijdagavond een optreden.
venue | de locatie; de zaal | De zaal biedt plaats aan 5.000 mensen.
autograph | de handtekening | Ik heb de handtekening van de zanger!
selfie | de selfie | Laten we hier een selfie maken.
souvenir | het souvenir | Ik heb een souvenir gekocht voor mijn zus.
lantern | de lantaarn | We lieten in Pingxi een wensballon op.
parade | de optocht | De optocht trok door het stadscentrum.
fair | de beurs; de kermis | We gingen zondag naar de boekenbeurs.
carnival | het carnaval | Op het carnaval was er muziek en waren er eetkraampjes.
street performer | de straatartiest | Een straatartiest stond te jongleren op het plein.
puppet show | de poppenkast; het poppenspel | Taiwanees poppenspel is een traditionele kunstvorm.
open mic | de open podium-avond | Ik heb gezongen op een open podium-avond.
jam session | de jamsessie | De muzikanten hielden na de show een jamsessie.
rehearsal | de repetitie | We hebben een repetitie voor het concert.
audition | de auditie | Ze heeft een auditie voor de musical.
workshop | de workshop | Ik deed mee aan een fotografieworkshop.
pottery | het pottenbakken | Pottenbakken is heel ontspannend.
calligraphy | de kalligrafie | Mijn opa beoefent kalligrafie.
origami | de origami | Ze kan een kraanvogel vouwen met origami.
jigsaw puzzle | de legpuzzel | We hebben een legpuzzel van 1.000 stukjes gemaakt.
crossword | de kruiswoordpuzzel | Hij maakt elke ochtend de kruiswoordpuzzel.
trivia | de quiz | Ons team won de quizavond.
sightseeing | het bezienswaardigheden bekijken | We hebben de hele dag bezienswaardigheden bekeken.
backpacking | het backpacken | Ik ben gaan backpacken in Zuidoost-Azië.
have a blast | het enorm naar je zin hebben | We gaan ons kostelijk vermaken op het concert.
paint the town red | de bloemetjes buiten zetten | Laten we vanavond de bloemetjes buiten zetten!
let your hair down | je laten gaan | Laat je lekker gaan op het feest.
kick back | relaxen; lekker niksen | Ik wil dit weekend gewoon lekker niksen.
a night out | een avondje uit | We hebben een avondje uit nodig.
party animal | het feestbeest | Hij is een echt feestbeest.
all work and no play | alleen maar werken en geen plezier | Alleen maar werken en nooit ontspannen maakt een mens saai.
steal the show | de show stelen | De kleine danseres gaat de show stelen.
two thumbs up | twee duimen omhoog | Die film krijgt twee duimen omhoog.
a barrel of laughs | reuzeleuk; om je te bescheuren | De reis was om je te bescheuren.
on the edge of your seat | op het puntje van je stoel | Dit spel houdt je op het puntje van je stoel.
killjoy | de spelbreker | Wees geen spelbreker.
free as a bird | zo vrij als een vogel | Op vakantie voel ik me zo vrij als een vogel.
the life of the party | de gangmaker | Zij is altijd de gangmaker van het feest.
just for kicks | gewoon voor de lol | We deden het gewoon voor de lol.
`,
  phrases: `
Have you seen the latest episode? | Heb je de nieuwste aflevering gezien?
I'm not really into horror movies. | Ik heb niet zo veel met horrorfilms.
It was a total waste of time. | Het was compleet zonde van de tijd.
I've been really into hiking lately. | Ik ben de laatste tijd helemaal weg van wandelen.
I'm trying to find a new hobby. | Ik probeer een nieuwe hobby te vinden.
I've taken up rock climbing. | Ik ben begonnen met klimmen.
I used to play the violin, but I gave it up. | Vroeger speelde ik viool, maar ik ben ermee gestopt.
I'm thinking of learning to surf. | Ik denk erover om te leren surfen.
Have you seen the new Marvel movie? | Heb je de nieuwe Marvel-film gezien?
No spoilers, please! | Geen spoilers alsjeblieft!
I'm binge-watching a new series. | Ik ben een nieuwe serie aan het bingewatchen.
I stayed up all night watching it. | Ik ben de hele nacht opgebleven om het te kijken.
What are you watching these days? | Wat kijk jij tegenwoordig?
It's worth watching. | Het is de moeite waard om te kijken.
The ending was a bit disappointing. | Het einde was een beetje teleurstellend.
The book is better than the movie. | Het boek is beter dan de film.
I read about two books a month. | Ik lees ongeveer twee boeken per maand.
I prefer e-books because they're lighter. | Ik heb liever e-books omdat die lichter zijn.
I listen to audiobooks on my commute. | Ik luister naar luisterboeken onderweg naar mijn werk.
I joined a book club. | Ik ben lid geworden van een leesclub.
Are you going to the music festival? | Ga jij naar het muziekfestival?
The concert was absolutely amazing. | Het concert was echt fantastisch.
We queued for hours to get in. | We stonden uren in de rij om binnen te komen.
I managed to get tickets online. | Het is me gelukt om online kaartjes te krijgen.
The tickets sold out in minutes. | De kaartjes waren binnen enkele minuten uitverkocht.
The seats were too far from the stage. | De stoelen waren te ver van het podium.
I'm a huge fan of that band. | Ik ben een enorme fan van die band.
I've been to three of their concerts. | Ik ben bij drie van hun concerten geweest.
Let's check out the new exhibition. | Laten we de nieuwe tentoonstelling gaan bekijken.
The museum is free on Wednesdays. | Het museum is op woensdag gratis.
The gallery is showing some local artists. | De galerie toont werk van een paar lokale kunstenaars.
I'm not really into modern art. | Ik heb niet zo veel met moderne kunst.
Let's go for a bike ride along the river. | Laten we een fietstocht langs de rivier maken.
We're going camping in the mountains this weekend. | We gaan dit weekend kamperen in de bergen.
Don't forget to bring insect repellent. | Vergeet geen insectenwerend middel mee te nemen.
The view from the top was breathtaking. | Het uitzicht vanaf de top was adembenemend.
Let's watch the sunset from the beach. | Laten we vanaf het strand naar de zonsondergang kijken.
We're planning a weekend getaway. | We plannen een weekendje weg.
Let's book a hot spring hotel. | Laten we een hotel met warmwaterbronnen boeken.
I need a break from work. | Ik heb even pauze van mijn werk nodig.
I'm going to spend the weekend doing nothing. | Ik ga het weekend helemaal niets doen.
Sometimes I just like to stay in and relax. | Soms blijf ik gewoon graag thuis om te ontspannen.
Let's have a movie night at home. | Laten we thuis een filmavond houden.
How about a board game night? | Wat dacht je van een spelletjesavond?
I'm terrible at this game. | Ik ben vreselijk slecht in dit spel.
Beginner's luck! | Beginnersgeluk!
You're so competitive! | Je bent zo competitief!
It's just a game. | Het is maar een spelletje.
I spend too much time gaming. | Ik besteed te veel tijd aan gamen.
I'm trying to cut down on screen time. | Ik probeer minder tijd achter een scherm door te brengen.
I play online with my friends. | Ik speel online met mijn vrienden.
Do you want to join our team? | Wil je bij ons team komen?
I've been learning to cook new dishes. | Ik leer de laatste tijd nieuwe gerechten koken.
Baking is a great way to relax. | Bakken is een geweldige manier om te ontspannen.
I go to a pottery class every Tuesday. | Elke dinsdag ga ik naar les pottenbakken.
I've started journaling. | Ik ben begonnen met een dagboek bijhouden.
I find painting very relaxing. | Ik vind schilderen heel ontspannend.
I go to the gym three times a week. | Ik ga drie keer per week naar de sportschool.
Yoga helps me unwind. | Yoga helpt me tot rust te komen.
I joined a running club. | Ik ben lid geworden van een hardloopclub.
I volunteer at an animal shelter on weekends. | In het weekend doe ik vrijwilligerswerk in een dierenasiel.
Let's try that escape room. | Laten we die escaperoom proberen.
I'd love to try paragliding someday. | Ik zou ooit graag paragliden.
That's on my bucket list. | Dat staat op mijn bucketlist.
Shall we go out for drinks? | Zullen we wat gaan drinken?
There's a great bar with live music nearby. | Er is hier vlakbij een geweldige bar met livemuziek.
I'm not much of a party person. | Ik ben niet zo'n feestganger.
I'm more of a homebody. | Ik ben meer een huismus.
Let's go to the night market and try some snacks. | Laten we naar de avondmarkt gaan en wat hapjes proberen.
The theme park is packed on weekends. | Het themapark is in het weekend stampvol.
Let's go on a weekday to avoid the crowds. | Laten we doordeweeks gaan om de drukte te vermijden.
The line for that ride is an hour long. | De rij voor die attractie is een uur lang.
I've been saving up for a trip to Europe. | Ik spaar voor een reis naar Europa.
I prefer traveling on my own. | Ik reis liever alleen.
I like to plan everything in advance. | Ik plan graag alles van tevoren.
I'd rather go with the flow. | Ik zie liever hoe het loopt.
I'm into photography these days. | Ik ben tegenwoordig veel met fotografie bezig.
I post my photos on Instagram. | Ik zet mijn foto's op Instagram.
I've started a small YouTube channel. | Ik ben een klein YouTube-kanaal begonnen.
Let's go fishing this weekend. | Laten we dit weekend gaan vissen.
I love going to festivals. | Ik ga dolgraag naar festivals.
The lantern festival is beautiful at night. | Het lantaarnfestival is 's avonds prachtig.
The fireworks were spectacular. | Het vuurwerk was spectaculair.
Let's go for a drive along the coast. | Laten we een ritje langs de kust maken.
It's a good day for a picnic. | Het is een mooie dag om te picknicken.
I'm learning to play the ukulele. | Ik leer ukelele spelen.
I practice for half an hour every day. | Ik oefen elke dag een halfuur.
I'm not very good yet, but I'm improving. | Ik ben nog niet zo goed, maar ik word beter.
Do you want to come along? | Wil je mee?
The more, the merrier. | Hoe meer zielen, hoe meer vreugd.
I'll pass this time. | Deze keer sla ik over.
Count me in! | Ik doe mee!
What time should we meet? | Hoe laat zullen we afspreken?
Let's play it by ear. | Laten we het gewoon zien als het zover is.
I'm exhausted, but it was worth it. | Ik ben uitgeput, maar het was het waard.
That was the best weekend in ages. | Dat was in tijden het beste weekend.
We should do this more often. | Dit moeten we vaker doen.
I need a holiday after my holiday! | Ik heb vakantie nodig na mijn vakantie!
Have you ever tried stand-up paddleboarding? | Heb je ooit suppen geprobeerd?
Let's grab dinner before the show. | Laten we voor de voorstelling even wat eten.
`,
});

// ---------- 高級 Advanced ----------
addDutch("fun", {
  words: `
plot twist | de plotwending | De plotwending aan het einde overviel iedereen.
critically acclaimed | door critici geprezen | Het is een door critici geprezen indiefilm.
immersive | meeslepend; immersief | Het museum biedt een immersieve kunstbeleving.
mainstream | de mainstream | Haar muziek is eindelijk mainstream geworden.
nostalgic | nostalgisch | De soundtrack maakt me nostalgisch.
escapism | het escapisme | Fantasyromans bieden een vorm van escapisme.
genre | het genre | Sciencefiction is mijn favoriete genre.
cinematography | de cinematografie | De cinematografie won een Oscar.
screenplay | het scenario | Ze heeft het scenario zelf geschreven.
soundtrack | de soundtrack | De soundtrack staat in mijn afspeellijst.
protagonist | de hoofdpersoon | De hoofdpersoon is een eenzame robot.
antagonist | de tegenspeler; de antagonist | De antagonist is verrassend sympathiek.
cliffhanger | de cliffhanger | Het seizoen eindigde met een cliffhanger.
cameo | de cameo | De regisseur speelt in elke film een cameo.
box office | de bioscoopkassa | De film stond drie weken bovenaan in de bioscooplijsten.
blockbuster | de kaskraker | De zomer is het seizoen van de kaskrakers.
indie | indie | Ik heb liever indiemuziek dan pop.
avant-garde | avant-gardistisch | De galerie toont avant-gardistische installaties.
satire | de satire | De serie is een scherpe politieke satire.
parody | de parodie | Ze maakten een parodie op de beroemde reclame.
fandom | de fanschare | De fanschare zamelde geld in voor een goed doel.
cult classic | de cultklassieker | Hij flopte in de bioscoop, maar werd een cultklassieker.
virtual reality | de virtual reality | Virtual-realitygames worden steeds realistischer.
leisure | de vrije tijd | Wat doe je in je vrije tijd?
pastime | het tijdverdrijf | Vissen is hier een populair tijdverdrijf.
subculture | de subcultuur | Cosplay begon als een kleine subcultuur.
aesthetic | de esthetiek | Het café heeft een minimalistische esthetiek.
highbrow | intellectueel; hoogdravend | Het festival mengt intellectuele en populaire films.
remake | de remake | De remake kan niet tippen aan het origineel.
adaptation | de verfilming; de bewerking | De tv-bewerking volgt de roman nauwgezet.
franchise | de franchise; de filmreeks | De filmreeks telt inmiddels tien films.
premiere | de première | De première is volgende vrijdag in Taipei.
phenomenon | het fenomeen | De serie werd een wereldwijd fenomeen.
auteur | de auteur-regisseur | De auteur-regisseur bepaalt elk detail van zijn films.
arthouse | het filmhuis | Het filmhuis vertoont buitenlandse films.
critique | de kritiek; de recensie | Haar kritiek op de film was hard.
pacing | het tempo | Het tempo in het tweede bedrijf is traag.
character arc | de karakterontwikkeling | De karakterontwikkeling van de held is bevredigend.
foreshadowing | de vooraankondiging | De openingsscène bevat slimme vooraankondigingen.
unreliable narrator | de onbetrouwbare verteller | De roman gebruikt een onbetrouwbare verteller.
ensemble cast | de ensemblecast | De film heeft een ensemblecast.
typecast | getypecast | Hij is getypecast als schurk.
box-office flop | de flop | Het vervolg was een flop in de bioscoop.
sleeper hit | de onverwachte hit | De low-budgetfilm werd een onverwachte hit.
streaming wars | de streamingoorlog | De streamingoorlog dreef de productiekosten op.
algorithmic | algoritmisch | Algoritmische aanbevelingen bepalen wat we kijken.
binge culture | de bingecultuur | De bingecultuur veranderde hoe series worden geschreven.
spin-off | de spin-off | De spin-off is beter dan het origineel.
intellectual property | het intellectueel eigendom | Studio's leunen op bestaand intellectueel eigendom.
reboot | de reboot | Er komt weer een reboot van Spider-Man.
canon | de canon | Fans discussiëren over wat canon is.
fan fiction | de fanfictie | Ze schrijft online fanfictie.
immersive theater | het immersief theater | Bij immersief theater kan het publiek rondlopen.
installation | de installatie | De installatie vult de hele zaal.
curator | de conservator | De conservator gaf uitleg bij de tentoonstelling.
retrospective | de overzichtstentoonstelling | Het museum hield een overzichtstentoonstelling van haar werk.
gamification | de gamificatie | Gamificatie maakt leren leuker.
microtransaction | de microtransactie | Spelers haten games vol microtransacties.
creator economy | de creator-economie | De creator-economie beloont virale content.
parasocial | parasociaal | Fans gaan parasociale relaties aan met streamers.
doomscrolling | het doomscrollen | Ik heb de avond verdaan met doomscrollen.
digital detox | de digitale detox | Ik doe dit weekend een digitale detox.
hedonism | het hedonisme | De film is een ode aan het hedonisme.
catharsis | de catharsis | Een tragedie biedt het publiek catharsis.
zeitgeist | de tijdgeest | Het liedje ving de tijdgeest van de jaren negentig.
virality | de viraliteit | Viraliteit is moeilijk te voorspellen.
narrative | het verhaal; het narratief | Het spel heeft een meeslepend verhaal.
storytelling | het vertellen | Goed vertellen houdt je geboeid.
worldbuilding | de wereldbouw | De wereldbouw in de serie is opmerkelijk.
montage | de montage | De trainingsmontage is een filmcliché.
voiceover | de voice-over | De documentaire heeft een rustige voice-over.
dialogue | de dialoog | De dialoog voelde natuurlijk aan.
monologue | de monoloog | Haar slotmonoloog was krachtig.
symbolism | de symboliek | De film zit vol religieuze symboliek.
allegory | de allegorie | De roman is een allegorie op politieke macht.
anthology | de bloemlezing | Het is een bloemlezing van korte horrorverhalen.
biopic | de biopic | De biopic vertelt het verhaal van een beroemde zanger.
period drama | het kostuumdrama | Ik hou van kostuumdrama's die in de Qing-dynastie spelen.
noir | de noir | De film is een stijlvolle noirthriller.
slapstick | de slapstick | Slapstick werkt in elke taal.
deadpan | droog; met een uitgestreken gezicht | Zijn droge humor is hilarisch.
pun | de woordspeling | Vadergrappen zijn meestal vreselijke woordspelingen.
irony | de ironie | De ironie ontging het grootste deel van het publiek.
melodrama | het melodrama | Het verhaal ontaardde in melodrama.
tearjerker | de tranentrekker | Neem zakdoekjes mee; het is een echte tranentrekker.
page-turner | de pageturner | De thriller is een echte pageturner.
bestseller | de bestseller | Haar eerste roman werd een bestseller.
critic | de criticus | Critici waren dol op de film, maar het publiek niet.
masterpiece | het meesterwerk | Velen beschouwen het als een meesterwerk van de cinema.
overhyped | overgehypet | Ik vond de serie overgehypet.
underrated | ondergewaardeerd | Het is een ondergewaardeerd pareltje uit de jaren negentig.
binge-worthy | bingewaardig | De serie is echt bingewaardig.
must-see | het must-see | De tentoonstelling is een must-see.
guilty pleasure | de guilty pleasure | Reality-tv is mijn guilty pleasure.
flow state | de flow | Schilderen brengt me in een flow.
mindfulness | de mindfulness | Wandelen is voor mij een vorm van mindfulness.
experiential | belevingsgericht | Mensen geven nu meer uit aan belevingsreizen.
overtourism | het overtoerisme | Overtoerisme beschadigt populaire plekken.
patronage | het mecenaat | De kunsten waren ooit afhankelijk van koninklijk mecenaat.
royalties | de royalty's | Streamingroyalty's zijn voor de meeste artiesten piepklein.
whoop it up | het feestelijk vieren | Laten we de overwinning uitbundig vieren.
a feast for the eyes | een lust voor het oog | Het vuurwerk was een lust voor het oog.
a far cry from | in geen velden of wegen te vergelijken met | Dit hotel is in geen velden of wegen te vergelijken met het vorige.
the time of your life | de tijd van je leven | Je gaat de tijd van je leven hebben.
go with the flow | met de stroom meegaan | Op vakantie ga ik gewoon met de stroom mee.
hit the spot | precies goed vallen | Dat ijsje viel echt precies goed.
make a splash | furore maken | De nieuwe serie gaat furore maken.
in full swing | in volle gang | Het feest was in volle gang.
a busman's holiday | een vakantie die op werk lijkt | Koken op vakantie is voor een kok net werken.
ham it up | overdreven acteren | Hij zet het op het podium graag dik aan.
let off steam | stoom afblazen | Dansen helpt me stoom af te blazen.
over the moon | in de wolken | Ik was in de wolken met de kaartjes.
break the ice | het ijs breken | Spelletjes helpen het ijs te breken.
call it a night | het voor gezien houden | Laten we het voor vanavond voor gezien houden.
rain check | iets tegoed houden | Mag ik het tegoed houden?
`,
  phrases: `
It didn't live up to the hype. | Het maakte de hype niet waar.
The cinematography was breathtaking, but the pacing dragged. | De cinematografie was adembenemend, maar het tempo was traag.
It's the kind of film that stays with you long after the credits roll. | Het is het soort film dat je nog lang na de aftiteling bijblijft.
Leisure time has become another thing we try to optimize. | Vrije tijd is weer iets geworden wat we proberen te optimaliseren.
We've turned hobbies into side hustles. | We hebben hobby's veranderd in bijverdiensten.
Not everything you enjoy needs to be monetized. | Niet alles wat je leuk vindt, hoeft geld op te leveren.
There's real value in doing something purely for pleasure. | Er zit echte waarde in iets puur voor je plezier doen.
Boredom can actually spark creativity. | Verveling kan juist creativiteit aanwakkeren.
We rarely allow ourselves to be idle anymore. | We staan onszelf zelden nog toe om niets te doen.
Doomscrolling isn't really rest. | Doomscrollen is niet echt rust.
Streaming has fundamentally changed how we watch TV. | Streaming heeft de manier waarop we tv kijken fundamenteel veranderd.
Algorithms decide much of what we end up watching. | Algoritmes bepalen grotendeels wat we uiteindelijk kijken.
Recommendation engines can trap you in a bubble. | Aanbevelingssystemen kunnen je in een bubbel opsluiten.
Subscription fatigue is setting in. | Er ontstaat abonnementsmoeheid.
The sheer amount of content is overwhelming. | De enorme hoeveelheid content is overweldigend.
I spend more time choosing what to watch than actually watching. | Ik besteed meer tijd aan kiezen wat ik ga kijken dan aan het kijken zelf.
The film was visually stunning but emotionally hollow. | De film was visueel prachtig maar emotioneel leeg.
The plot was riddled with holes. | Het verhaal zat vol gaten.
The pacing dragged in the second half. | In de tweede helft zakte het tempo in.
The performances carried an otherwise forgettable script. | De acteerprestaties droegen een verder vergeetbaar script.
It's a slow burn, but the payoff is worth it. | Het komt langzaam op gang, maar de ontknoping is het wachten waard.
The series has been renewed for another season. | De serie is verlengd met nog een seizoen.
The franchise is running out of steam. | De filmreeks raakt uitgeblust.
Hollywood relies too heavily on sequels and remakes. | Hollywood leunt te zwaar op vervolgen en remakes.
Independent films often take more creative risks. | Onafhankelijke films nemen vaak meer creatieve risico's.
Korean dramas have taken the world by storm. | Koreaanse drama's hebben de wereld stormenderhand veroverd.
Soft power is projected through popular culture. | Via populaire cultuur wordt soft power uitgestraald.
Fandoms can be intensely loyal and occasionally toxic. | Fangemeenschappen kunnen uiterst loyaal en soms toxisch zijn.
Live music has a raw energy that recordings can't capture. | Livemuziek heeft een rauwe energie die opnames niet kunnen vangen.
Ticket scalping has become a serious problem. | Zwarthandel in kaartjes is een serieus probleem geworden.
Dynamic pricing has made concerts unaffordable for many fans. | Door dynamische prijzen zijn concerten voor veel fans onbetaalbaar geworden.
Artists earn a pittance from streaming royalties. | Artiesten verdienen een schijntje aan streamingroyalty's.
Vinyl has made a surprising comeback. | Vinyl heeft een verrassende comeback gemaakt.
Nostalgia is a powerful driver of consumption. | Nostalgie is een krachtige aanjager van consumptie.
Gaming is now a bigger industry than film and music combined. | Gaming is nu een grotere industrie dan film en muziek samen.
Esports fill stadiums and attract huge sponsorships. | Esports vullen stadions en trekken enorme sponsordeals aan.
Video games can be a legitimate art form. | Videogames kunnen een volwaardige kunstvorm zijn.
Loot boxes have been criticized as a form of gambling. | Lootboxen worden bekritiseerd als een vorm van gokken.
Games are designed to be as addictive as possible. | Games zijn ontworpen om zo verslavend mogelijk te zijn.
Gaming can foster community as well as isolation. | Gamen kan zowel gemeenschapszin als isolement bevorderen.
Board games have enjoyed a renaissance. | Bordspellen beleven een renaissance.
Analog hobbies offer a welcome break from screens. | Analoge hobby's bieden een welkome pauze van schermen.
Crafting has a meditative quality. | Knutselen heeft iets meditatiefs.
Working with your hands is deeply satisfying. | Met je handen werken geeft diepe voldoening.
Flow is that state where you lose track of time. | Flow is die toestand waarin je de tijd vergeet.
I find gardening incredibly grounding. | Tuinieren geeft me ongelooflijk veel rust en houvast.
Spending time in nature has measurable health benefits. | Tijd in de natuur doorbrengen heeft meetbare gezondheidsvoordelen.
Forest bathing has become popular in recent years. | Bosbaden is de laatste jaren populair geworden.
Outdoor activities have boomed since the pandemic. | Buitenactiviteiten zijn sinds de pandemie enorm gegroeid.
Popular trails are suffering from overcrowding. | Populaire wandelpaden lijden onder overbevolking.
Leave no trace when you camp. | Laat geen sporen achter als je kampeert.
Overtourism is damaging fragile ecosystems. | Overtoerisme beschadigt kwetsbare ecosystemen.
Instagram has turned scenic spots into photo queues. | Instagram heeft mooie plekken veranderd in rijen voor foto's.
People seem more interested in documenting experiences than living them. | Mensen lijken meer bezig met belevenissen vastleggen dan ze te beleven.
I try to put my phone away and just be present. | Ik probeer mijn telefoon weg te leggen en gewoon in het moment te zijn.
Travel broadens the mind, but only if you're open to it. | Reizen verruimt de blik, maar alleen als je ervoor openstaat.
Slow travel means staying longer in fewer places. | Langzaam reizen betekent langer op minder plekken blijven.
I prefer experiences over possessions. | Ik verkies ervaringen boven bezittingen.
Theme parks have become increasingly expensive. | Themaparken worden steeds duurder.
Paid fast passes have created a two-tier experience. | Betaalde voorrangspassen hebben een tweedeling in de beleving gecreëerd.
Museums are reinventing themselves to attract younger audiences. | Musea vinden zichzelf opnieuw uit om een jonger publiek te trekken.
Immersive exhibitions blur the line between art and entertainment. | Immersieve tentoonstellingen vervagen de grens tussen kunst en vermaak.
Public funding for the arts is always the first to be cut. | Overheidsgeld voor kunst is altijd het eerste waarop wordt bezuinigd.
Culture shouldn't be a luxury reserved for the few. | Cultuur zou geen luxe voor een kleine groep moeten zijn.
Community events strengthen local identity. | Buurtevenementen versterken de lokale identiteit.
Traditional festivals are evolving to stay relevant. | Traditionele feesten ontwikkelen zich om relevant te blijven.
Commercialization has stripped some festivals of their meaning. | Commercialisering heeft sommige feesten van hun betekenis beroofd.
Work-life balance is impossible without real downtime. | Een goede balans tussen werk en privé is onmogelijk zonder echte rust.
Many people feel guilty when they're not being productive. | Veel mensen voelen zich schuldig als ze niet productief zijn.
Rest is not a reward; it's a necessity. | Rust is geen beloning; het is een noodzaak.
Hobbies give you an identity outside of work. | Hobby's geven je een identiteit buiten je werk.
Shared interests are a great way to make friends as an adult. | Gedeelde interesses zijn een prima manier om als volwassene vrienden te maken.
Amateur sports leagues build a sense of community. | Amateurcompetities versterken het gemeenschapsgevoel.
Picking up a new skill as an adult can be humbling. | Als volwassene een nieuwe vaardigheid leren kan je bescheiden maken.
Being a beginner again is good for the ego. | Weer beginner zijn is goed voor het ego.
You don't need to be good at something to enjoy it. | Je hoeft ergens niet goed in te zijn om ervan te genieten.
I've given myself permission to be mediocre at my hobbies. | Ik heb mezelf toestemming gegeven om middelmatig te zijn in mijn hobby's.
Comparison is the thief of joy. | Vergelijken is de dief van vreugde.
Social media turns hobbies into performances. | Sociale media maken van hobby's een optreden.
The pressure to have an interesting life is exhausting. | De druk om een interessant leven te hebben is uitputtend.
Some of my best memories are from doing nothing in particular. | Sommige van mijn mooiste herinneringen komen van momenten waarop ik niets bijzonders deed.
The anticipation is often half the pleasure. | Voorpret is vaak het halve plezier.
Novelty makes time feel longer in memory. | Door nieuwe ervaringen voelt de tijd achteraf langer.
Routine makes the weeks blur together. | Door routine lopen de weken in elkaar over.
I try to do at least one new thing every month. | Ik probeer elke maand minstens één nieuw ding te doen.
Stepping out of your comfort zone is how you grow. | Buiten je comfortzone stappen is hoe je groeit.
Adventure doesn't have to mean traveling far. | Avontuur hoeft niet te betekenen dat je ver reist.
Exploring your own city with fresh eyes can be eye-opening. | Je eigen stad met een frisse blik verkennen kan een eyeopener zijn.
Leisure time is unequally distributed across society. | Vrije tijd is ongelijk verdeeld in de samenleving.
Many workers simply can't afford time off. | Veel werknemers kunnen zich vrij nemen simpelweg niet veroorloven.
Paid vacation is far from universal. | Betaald verlof is lang niet overal vanzelfsprekend.
A four-day week would transform how people spend their time. | Een vierdaagse werkweek zou veranderen hoe mensen hun tijd besteden.
We overestimate how much free time we'll have in the future. | We overschatten hoeveel vrije tijd we in de toekomst zullen hebben.
Free time expands to fill whatever you put into it. | Vrije tijd vult zich met alles wat je erin stopt.
Play is as important for adults as it is for children. | Spelen is voor volwassenen net zo belangrijk als voor kinderen.
Laughter is one of the best stress relievers there is. | Lachen is een van de beste stressverlagers die er zijn.
A good book can transport you to another world. | Een goed boek kan je naar een andere wereld voeren.
Fiction builds empathy by letting you inhabit other lives. | Fictie kweekt empathie doordat je in andermans leven kruipt.
Art lets us see the familiar in a new light. | Kunst laat ons het vertrouwde in een nieuw licht zien.
Music has an uncanny ability to evoke memories. | Muziek heeft een griezelig vermogen om herinneringen op te roepen.
`,
});
