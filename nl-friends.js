// 荷蘭文對照（Nederlands）：朋友談話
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
addDutch("friends", {
  words: `
friend | de vriend; de vriendin | Zij is mijn beste vriendin.
meet | ontmoeten; kennismaken | Leuk je te ontmoeten!
name | de naam | Hoe heet je?
free | vrij | Ben je morgen vrij?
call | bellen | Ik bel je straks.
happy | blij | Ik ben blij je te zien.
hello | hallo | Hallo! Ik ben Lisa.
goodbye | tot ziens | Tot ziens! Tot morgen.
thanks | bedankt | Bedankt voor je hulp!
sorry | sorry | Sorry, ik ben te laat.
please | alsjeblieft | Ga alsjeblieft zitten.
welcome | graag gedaan | Graag gedaan!
nice | aardig; leuk | Je vriend is echt aardig.
fine | goed | Het gaat goed, dank je.
same | hetzelfde; dezelfde | We zitten in dezelfde klas.
talk | praten | Kunnen we straks praten?
chat | chatten; kletsen | We chatten elke avond online.
laugh | lachen | Hij laat me altijd lachen.
smile | de glimlach | Ze heeft een prachtige glimlach.
sad | verdrietig | Waarom ben je verdrietig?
angry | boos | Ben je boos op me?
funny | grappig | Die grap is zo grappig!
cool | gaaf; cool | Je nieuwe telefoon is gaaf.
classmate | de klasgenoot | Zij is mijn klasgenoot.
message | het bericht | Ik heb je een bericht gestuurd.
phone number | het telefoonnummer | Mag ik je telefoonnummer?
like | mooi vinden; leuk vinden | Ik vind je tas mooi.
join | meedoen; erbij komen | Mag ik erbij komen?
come | komen | Kom na school naar mijn huis.
age | de leeftijd | We zijn even oud.
hometown | de geboorteplaats | Mijn geboorteplaats is Hualien.
joke | de grap | Vertel eens een grap!
miss | missen | Ik mis je!
bored | verveeld | Ik verveel me. Laten we eropuit gaan.
best friend | de beste vriend | Amy is mijn beste vriendin.
yes | ja | Ja, heel graag!
no | nee | Nee, dank je.
okay | oké | Oké, tot zes uur.
maybe | misschien | Misschien een volgende keer.
give | geven | Kun je me je nummer geven?
take | nemen | Neem een koekje!
bring | meenemen | Neem je vrienden mee!
borrow | lenen (van) | Mag ik je pen lenen?
lend | uitlenen | Kun je me 100 dollar lenen?
surprised | verrast | Ik ben zo verrast je te zien!
scared | bang | Ik ben bang in het donker.
good | goed | Goedemorgen!
bad | slecht | Ik had een slechte dag.
great | geweldig | Dat is geweldig nieuws!
wonderful | heerlijk; prachtig | We hebben een heerlijke tijd gehad.
card | de kaart | Bedankt voor de verjaardagskaart!
tell | vertellen | Vertel me over je dag.
say | zeggen | Wat zei je?
hear | horen | Ik kan je niet horen.
see | zien | Tot morgen!
look | kijken | Kijk eens!
hate | haten | Ik haat regenachtige dagen.
hi | hoi | Hoi, Tom! Hoe gaat het?
bye | doei | Doei! Pas goed op jezelf!
take care | pas goed op jezelf | Pas goed op jezelf.
tonight | vanavond | Ben je vanavond vrij?
later | later; straks | Spreek je later!
soon | gauw | Tot gauw!
friendship | de vriendschap | Onze vriendschap betekent veel voor me.
polite | beleefd | Ze is altijd beleefd.
rude | onbeleefd | Doe niet zo onbeleefd.
shy | verlegen | Hij is eerst verlegen.
smart | slim | Ze is echt slim.
party | het feest | Kom zaterdag naar mijn feest!
game | het spel | Laten we een spelletje doen.
movie | de film | Wil je naar de film?
coffee | de koffie | Laten we koffie gaan drinken.
lunch | de lunch | Wil je met me lunchen?
together | samen | We lopen altijd samen naar huis.
kind | aardig; lief | Ze is heel aardig.
help | de hulp | Bedankt voor je hulp.
share | delen | Laten we deze taart delen.
gift | het cadeau | Dit cadeau is voor jou.
birthday | de verjaardag | Wanneer ben je jarig?
photo | de foto | Stuur me de foto.
fun | het plezier | We hebben zo veel plezier gehad!
play | spelen | Kun je na school spelen?
visit | bezoeken | Mag ik dit weekend bij je langskomen?
wait | wachten | Wacht op me!
hug | de knuffel | Geef me een knuffel!
high five | de high five | High five! We hebben gewonnen!
wave | zwaaien | Ze zwaaide vanuit de bus naar me.
nickname | de bijnaam | Wat is je bijnaam?
neighbor | de buurman; de buurvrouw | Mijn buurman is een goede vriend van me.
team | het team | We zitten in hetzelfde team.
partner | de partner | Jij kunt mijn partner zijn.
buddy | de maat | Hé, maat! Hoe gaat het?
pal | de makker | Hij is een oude makker van school.
stranger | de vreemde | Praat niet met vreemden.
group | de groep | Onze groep komt elke vrijdag bij elkaar.
friendly | vriendelijk | Iedereen hier is vriendelijk.
lonely | eenzaam | Ik voel me eenzaam zonder mijn vrienden.
excited | enthousiast; opgewonden | Ik heb er zo'n zin in om je te zien!
worried | bezorgd | Ik maak me zorgen om je.
tired | moe | Je ziet er moe uit.
`,
  phrases: `
How are you doing? | Hoe gaat het met je?
Long time no see! | Lang niet gezien!
See you later! | Tot later!
Hi! How are you? | Hoi! Hoe gaat het?
I'm fine, thanks. And you? | Goed, dank je. En met jou?
What's your name? | Hoe heet je?
Nice to meet you. | Leuk je te ontmoeten.
Where are you from? | Waar kom je vandaan?
I'm from Taiwan. | Ik kom uit Taiwan.
What do you do? | Wat doe je voor werk?
I'm a student. | Ik ben student.
How old are you? | Hoe oud ben je?
Do you live near here? | Woon je hier in de buurt?
What's new? | Nog nieuws?
Not much. | Niet veel.
What are you doing? | Wat ben je aan het doen?
Are you free tonight? | Ben je vanavond vrij?
Let's hang out. | Laten we iets samen doen.
Let's get coffee. | Laten we koffie gaan drinken.
Do you want to come with me? | Wil je met me mee?
Sure! | Tuurlijk!
Sounds good. | Klinkt goed.
See you later. | Tot later.
See you tomorrow. | Tot morgen.
Take care. | Pas goed op jezelf.
Bye! | Doei!
Thank you so much. | Heel erg bedankt.
You're welcome. | Graag gedaan.
No problem. | Geen probleem.
I'm sorry. | Het spijt me.
That's okay. | Geeft niet.
Excuse me. | Pardon.
What's your phone number? | Wat is je telefoonnummer?
Can I have your LINE ID? | Mag ik je LINE-ID?
Text me. | App me even.
I'll call you. | Ik bel je.
You're my best friend. | Jij bent mijn beste vriend.
I like you. | Ik vind je leuk.
You're so funny! | Je bent zo grappig!
That's so cool! | Wat gaaf!
Really? | Echt?
Me too. | Ik ook.
Me neither. | Ik ook niet.
I agree. | Daar ben ik het mee eens.
I don't think so. | Dat denk ik niet.
Good idea! | Goed idee!
Happy birthday! | Gefeliciteerd met je verjaardag!
This is for you. | Dit is voor jou.
I have a present for you. | Ik heb een cadeautje voor je.
Congratulations! | Gefeliciteerd!
Good luck! | Succes!
You can do it! | Je kunt het!
Don't worry. | Maak je geen zorgen.
Are you okay? | Gaat het?
What's wrong? | Wat is er?
I'm sad. | Ik ben verdrietig.
I'm happy. | Ik ben blij.
I'm tired. | Ik ben moe.
I'm busy today. | Ik heb het vandaag druk.
Wait for me! | Wacht op me!
Hurry up! | Schiet op!
I'm here. | Ik ben er.
Where are you? | Waar ben je?
I'm on my way. | Ik ben onderweg.
Sorry I'm late. | Sorry dat ik te laat ben.
Let's meet at the station. | Laten we afspreken bij het station.
What time? | Hoe laat?
At six o'clock. | Om zes uur.
Let's take a selfie. | Laten we een selfie maken.
Send me the photo. | Stuur me de foto.
I miss you. | Ik mis je.
Come and visit me. | Kom eens bij me langs.
Can I come over? | Mag ik langskomen?
Come on in. | Kom binnen.
Do you like it? | Vind je het mooi?
I love it! | Ik vind het geweldig!
That's great news! | Dat is geweldig nieuws!
That's too bad. | Wat jammer.
Have a good weekend. | Fijn weekend.
How was your weekend? | Hoe was je weekend?
It was fun. | Het was leuk.
What did you do? | Wat heb je gedaan?
I stayed home. | Ik ben thuisgebleven.
Let's play together. | Laten we samen spelen.
Can I join you? | Mag ik meedoen?
This is my friend, Amy. | Dit is mijn vriendin Amy.
Do you know him? | Ken je hem?
We met at school. | We hebben elkaar op school leren kennen.
We're good friends. | We zijn goede vrienden.
You look great! | Je ziet er geweldig uit!
I like your bag. | Ik vind je tas mooi.
Thanks for coming. | Bedankt voor je komst.
Thanks for your help. | Bedankt voor je hulp.
Let me help you. | Laat me je helpen.
Lunch is on me. | Ik trakteer op de lunch.
Next time, it's my treat. | De volgende keer trakteer ik.
Have fun! | Veel plezier!
Talk to you soon. | Spreek je snel.
What's your favorite food? | Wat is je lievelingseten?
Do you have any pets? | Heb je huisdieren?
That's not what I meant. | Zo bedoelde ik het niet.
Can we talk about this calmly? | Kunnen we hier rustig over praten?
I need you to listen to me. | Ik wil dat je naar me luistert.
I don't feel comfortable with that. | Daar voel ik me niet prettig bij.
That's a personal matter. | Dat is een persoonlijke kwestie.
I'd rather not talk about it. | Ik praat er liever niet over.
I need some space right now. | Ik heb nu even wat ruimte nodig.
I value our friendship. | Ik waardeer onze vriendschap.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("friends", {
  words: `
catch up | bijpraten | Laten we koffie drinken en bijpraten.
hang out | rondhangen; tijd samen doorbrengen | We hangen meestal rond in het park.
invite | uitnodigen | Ik wil je uitnodigen voor mijn feest.
text | appen; een sms sturen | App me als je thuis bent.
plans | de plannen | Heb je plannen voor dit weekend?
cancel | afzeggen | Sorry, ik moet vanavond afzeggen.
get together | afspreken; samenkomen | Laten we dit weekend afspreken.
chill | chillen | Laten we vanavond gewoon thuis chillen.
gossip | roddelen | Ik roddel niet graag over vrienden.
rumor | het gerucht | Geloof dat gerucht niet.
secret | het geheim | Kun je een geheim bewaren?
trust | vertrouwen | Ik vertrouw je volkomen.
loyal | trouw; loyaal | Hij is een trouwe vriend.
honest | eerlijk | Bedankt dat je eerlijk tegen me bent.
jealous | jaloers | Ben je jaloers op haar?
awkward | ongemakkelijk | Er viel een ongemakkelijke stilte.
embarrassed | beschaamd | Ik schaamde me dood!
compliment | het compliment | Bedankt voor het compliment!
apologize | zich verontschuldigen | Ik wil mijn excuses aanbieden voor gisteren.
forgive | vergeven | Vergeef me alsjeblieft.
favor | de gunst; de dienst | Kun je me een plezier doen?
advice | het advies | Ik heb je advies nodig.
support | steunen | Mijn vrienden steunen me altijd.
disagree | het oneens zijn | Het is oké om het oneens te zijn.
make up | het weer goedmaken | Hebben jullie het al goedgemaakt?
group chat | de groepschat | Ik zet het in de groepschat.
selfie | de selfie | Laten we een selfie maken!
acquaintance | de kennis | Hij is meer een kennis dan een vriend.
close friend | de goede vriend | Zij is een van mijn goede vriendinnen.
show up | komen opdagen | Hij kwam gisteravond niet opdagen.
flake | afhaken | Haak niet weer op het laatste moment af!
introduce | voorstellen | Laat me je voorstellen aan mijn vriend Tom.
mutual friend | de gemeenschappelijke vriend | We hebben elkaar via een gemeenschappelijke vriend leren kennen.
grab a bite | een hapje eten | Zin om na het werk een hapje te eten?
drop by | langskomen | Kom gerust langs wanneer je wilt.
run into | tegen het lijf lopen | Ik hoop dat ik haar nog eens tegen het lijf loop.
keep in touch | contact houden | Laten we contact houden!
lose touch | het contact verliezen | Verlies het contact met je oude vrienden niet.
reply | het antwoord | Sorry voor mijn late antwoord.
seen | gelezen | Ze heeft me weer op gelezen laten staan.
emoji | de emoji | Hij antwoordt alleen met emoji's.
sticker | de sticker | LINE-stickers zijn zo schattig.
voice message | het spraakbericht | Ik stuur je een spraakbericht.
profile picture | de profielfoto | Leuke nieuwe profielfoto!
surprise party | het verrassingsfeest | We plannen een verrassingsfeest voor Jenny.
potluck | het etentje waarbij iedereen iets meeneemt | Neem een gerecht mee naar het samengestelde etentje.
split | delen | Laten we de taxikosten delen.
treat | trakteren | Ik trakteer vanavond op het eten.
owe | schuldig zijn | Ik sta bij je in het krijt!
promise | beloven | Ik beloof dat ik het aan niemand vertel.
personality | de persoonlijkheid | Ze heeft een geweldige persoonlijkheid.
outgoing | extravert; open | Hij is open en maakt makkelijk vrienden.
easygoing | relaxed; makkelijk in de omgang | Mijn huisgenoot is heel makkelijk in de omgang.
reliable | betrouwbaar | Sam is de betrouwbaarste persoon die ik ken.
mean | gemeen | Doe niet zo gemeen tegen haar.
annoying | irritant | Zijn grappen zijn irritant.
argument | de ruzie; de discussie | We kregen ruzie over politiek.
misunderstanding | het misverstand | Het was gewoon een misverstand.
peer | de leeftijdsgenoot | Tieners geven om wat hun leeftijdsgenoten denken.
crush | de verliefdheid | Ik ben verliefd op iemand in mijn klas.
date | het afspraakje; de date | Ze hadden gisteravond een date.
break up | uit elkaar gaan | Ze besloten uit elkaar te gaan.
blind date | de blind date | Mijn vriendin heeft een blind date voor me geregeld.
stay over | blijven slapen | Mag ik bij jou blijven slapen?
pajama party | het pyjamafeestje | We hadden vrijdag een pyjamafeestje.
comfort | troosten | Ik probeerde haar na het examen te troosten.
hit it off | meteen klikken | We klikten meteen.
in common | gemeen hebben | We hebben veel gemeen.
chat app | de chatapp | We praten elke dag via een chatapp.
unfollow | ontvolgen | Ze ontvolgde me na onze ruzie.
block | blokkeren | Ik moest hem blokkeren op sociale media.
mute | dempen | Ik heb de groep gedempt omdat hij zo druk was.
read receipt | de leesbevestiging | Ik heb leesbevestigingen uitgezet.
last-minute | last minute | Sorry voor de wijziging op het laatste moment.
rain check | iets tegoed houden | Mag ik het etentje tegoed houden?
BFF | de BFF; de allerbeste vriend | Ze is al sinds de kleuterschool mijn allerbeste vriendin.
roommate | de kamergenoot; de huisgenoot | Mijn kamergenoot komt uit Japan.
housemate | de huisgenoot | Mijn huisgenoot maakt geweldige curry.
reunion | de reünie | Onze klassenreünie is volgende maand.
farewell party | het afscheidsfeest | We gaven een afscheidsfeest voor hem.
welcome party | het welkomstfeest | We hielden een welkomstfeest voor de nieuwe student.
karaoke night | de karaoke-avond | Kom je naar de karaoke-avond?
game night | de spelletjesavond | Elke vrijdag hebben we spelletjesavond.
brunch | de brunch | Laten we zondag afspreken voor een brunch.
happy hour | het happy hour | Het happy hour begint om vijf uur.
toast | de toost | Laten we een toost uitbrengen op onze vriendschap.
cheers | proost | Proost, allemaal!
sense of humor | het gevoel voor humor | Hij heeft een geweldig gevoel voor humor.
kindness | de vriendelijkheid | Ik zal je vriendelijkheid nooit vergeten.
generous | gul | Ze is altijd gul met haar tijd.
stingy | gierig | Doe niet zo gierig!
bossy | bazig | Ze kan een beetje bazig zijn.
moody | humeurig | Hij is de hele week humeurig.
considerate | attent | Het was attent van je om te bellen.
thoughtful | attent; doordacht | Wat een attent cadeau!
talkative | spraakzaam | Mijn vriend is heel spraakzaam.
quiet | stil | Hij is stil, maar heel grappig.
sincere | oprecht | Bedankt voor je oprechte advies.
bestie | de bestie; de beste vriendin | Ik ga winkelen met mijn bestie.
get along | goed met elkaar overweg kunnen | We kunnen het heel goed met elkaar vinden.
a friend in need is a friend indeed | in nood leert men zijn vrienden kennen | In nood leert men zijn vrienden kennen.
birds of a feather flock together | soort zoekt soort | Soort zoekt soort.
best friends forever | vrienden voor altijd | We zijn vrienden voor altijd.
have your back | achter je staan | Maak je geen zorgen, ik sta achter je.
two peas in a pod | twee handen op één buik | Ze zijn twee handen op één buik.
lend an ear | een luisterend oor bieden | Heb je even een luisterend oor voor me?
just kidding | grapje | Grapje! Word niet boos.
when pigs fly | als de kalveren op het ijs dansen | Mike die het eten betaalt? Ja, als de kalveren op het ijs dansen!
pull my leg | iemand voor de gek houden | Probeer je me voor de gek te houden?
peace out | later; doei | Oké, ik moet gaan. Later!
spot on | precies goed; in de roos | Je zit er precies goed. Zo is het precies gegaan.
get stood up | laten zitten worden | Het is vreselijk om op een eerste date te worden laten zitten.
stand someone up | iemand laten zitten | Het is onbeleefd om iemand te laten zitten.
bail on | iemand laten vallen; afhaken | Laat ons niet in de steek!
it's not that deep | zo diep zit het niet | Relax, zo diep zit het niet. Niemand maalt erom.
don't sweat it | maak je niet druk | Maak je niet druk. Ik had geen haast.
buy your story | je verhaal geloven | Ik geloof je verhaal niet.
a zero | een nul | Hij is een nul als het om problemen oplossen gaat.
kiss and tell | uit de school klappen over je liefdesleven | Ik hou niet van mensen die uit de school klappen over hun liefdesleven.
punch line | de clou | De clou van zijn grap liet iedereen lachen.
okey-dokey | okidoki | Okidoki, ik ben er over vijf minuten.
no-no | een absolute no-go | Met vuur spelen is een absolute no-go.
chit-chat | kletsen | We brachten de middag kletsend bij de thee door.
later, gator | doei, later | Oké, ik zie je later. Doei!
no strings attached | zonder verplichtingen | Je mag mijn auto dit weekend lenen, zonder verplichtingen.
hunky-dory | prima in orde | Maak je geen zorgen om mij, alles is prima in orde.
ring a bell | een belletje doen rinkelen | Doet de naam Kevin een belletje rinkelen?
YOLO | YOLO; je leeft maar één keer | Ik heb last minute een reis naar Japan geboekt. Je leeft maar één keer!
leave someone on read | iemand op gelezen laten staan | Het is onbeleefd om iemand dagenlang op gelezen te laten staan.
guilt-trip | een schuldgevoel aanpraten | Praat me geen schuldgevoel aan om naar het feest te gaan.
friend-zone | in de vriendenzone plaatsen | Ik ben bang dat ze me in de vriendenzone plaatst.
catch feelings | gevoelens krijgen | We hielden het luchtig, maar ik kreeg gevoelens.
play it cool | cool blijven | Hij komt hierheen. Blijf gewoon cool.
easy peasy | een fluitje van een cent | Deze puzzel is een fluitje van een cent.
child's play | kinderspel | Voor een kok als zij is dit recept kinderspel.
easy as pie | een eitje | De printer repareren was een eitje.
cakewalk | een makkie | De eerste ronde was een makkie.
nothing to it | er is niets aan | Druk gewoon op deze knop. Er is niets aan.
in the bag | in kannen en kruiken | Relax, de deal is in kannen en kruiken.
plain sailing | van een leien dakje gaan | Toen we de vergunning hadden, ging het van een leien dakje.
easy money | makkelijk geld | Oude boeken online verkopen is makkelijk geld.
second nature | een tweede natuur | Na een maand was typen in het Engels een tweede natuur.
like clockwork | als een geoliede machine | De treinen rijden hier als een geoliede machine.
a cinch | een makkie | De app instellen is een makkie.
too easy | komt voor elkaar | Kun je koffie voor me halen? Komt voor elkaar!
tough nut to crack | een harde noot om te kraken | Dit wiskundeprobleem is een harde noot om te kraken.
easier said than done | makkelijker gezegd dan gedaan | Stoppen met suiker is makkelijker gezegd dan gedaan.
breeze through | er fluitend doorheen gaan | Ze komt fluitend door het sollicitatiegesprek.
ace it | het fantastisch doen | Je hebt hard gestudeerd. Je gaat het fantastisch doen!
nailed it | het perfect doen | Perfect gedaan! Die speech was geweldig.
home and dry | binnen zijn | Nog één examen en we zijn binnen.
a doddle | een peulenschil | Het rijexamen was een peulenschil.
deal breaker | de dealbreaker | Roken is voor mij een dealbreaker.
messing with you | je in de maling nemen | Relax, ik neem je gewoon in de maling.
sweat bullets | doodsangsten uitstaan | Ik sta altijd doodsangsten uit voor een sollicitatiegesprek.
home free | vrij spel hebben; klaar zijn | Als dit rapport af is, ben ik klaar.
I feel you | ik snap je | Ik snap je. Maandagen zijn zwaar.
forget it | laat maar | Laat maar. Het is niet belangrijk.
let go | loslaten | Het is tijd om het verleden los te laten.
my age | even oud als ik | Hij is even oud als ik, dus we hebben veel gemeen.
Are you game? | Doe je mee? | We gaan morgen wandelen. Doe je mee?
what a pity | wat jammer | Wat jammer! Ik heb de bus gemist.
do me a favor | doe me een plezier | Doe me een plezier en geef me het zout even.
help yourself | ga je gang; pak maar | Pak maar van de snacks.
fine by me | prima wat mij betreft | Zeven uur? Prima wat mij betreft.
in big trouble | flink in de problemen | Als ze het ontdekt, zit je flink in de problemen.
how dare you | hoe durf je | Hoe durf je zo tegen me te praten?
on to you | je doorhebben | Stop met liegen. Ik heb je door.
a close call | op het nippertje | Die auto raakte ons bijna. Dat was op het nippertje!
zone out | wegdromen | Ik droom vaak weg in lange vergaderingen.
no peeking | niet spieken | Doe je ogen dicht, en niet spieken!
right under your nose | vlak onder je neus | Je sleutels lagen vlak onder je neus.
hit a snag | op een probleem stuiten | We stuitten op een probleem met het visum.
get the picture | het snappen | Ik snap het, je hoeft het niet uit te leggen.
lose steam | verslappen; vaart verliezen | Veel projecten verslappen na de eerste maand.
break the bank | een fortuin kosten | Een lekker etentje hoeft geen fortuin te kosten.
running on coffee | op koffie draaien | Ik heb nauwelijks geslapen. Ik draai vandaag op koffie.
six seven | six seven (jongerenslang) | Waarom zegt iedereen steeds six seven?
on the dot | precies op tijd | De trein kwam precies om 9.00 uur aan.
I gotta run | ik moet ervandoor | Het wordt laat. Ik moet ervandoor!
have a good one | nog een fijne dag | Bedankt voor je hulp. Nog een fijne dag!
what gives | wat is er aan de hand | Je doet de hele dag al raar. Wat is er aan de hand?
heading that way | die kant op gaan | Stap in. Ik moet toch die kant op.
on my way | op mijn route | Het postkantoor ligt op mijn route naar het werk.
out of my way | niet op mijn route; een omweg | Sorry, het vliegveld is voor mij een flinke omweg.
go out of your way | moeite doen; extra moeite doen | Je had geen extra moeite voor me hoeven doen.
thanks, but no thanks | bedankt, maar nee bedankt | Hij bood aan te helpen, maar ik zei: bedankt, maar nee bedankt.
I second that | daar sluit ik me bij aan | Vanavond pizza? Daar sluit ik me bij aan!
go to the dogs | naar de knoppen gaan | Zonder goede managers kan het bedrijf naar de knoppen gaan.
let's do this | kom op, we gaan ervoor | Iedereen klaar? We gaan ervoor!
home bird | de huismus | Mijn broer is een huismus en gaat zelden uit.
use your noodle | gebruik je verstand | Gebruik je verstand en lees de vraag nog eens.
long in the tooth | op leeftijd | Mijn auto is inmiddels wat op leeftijd.
all for nothing | allemaal voor niets | We hebben maandenlang getraind, en het was allemaal voor niets.
cold fish | een koude kikker | Haar nieuwe baas lijkt een koude kikker.
ten to one | tien tegen een | Tien tegen een dat hij zijn sleutels weer vergeten is.
bite me | krijg wat | Ik vroeg hem op te ruimen, en hij zei alleen: "Krijg wat."
banana oil | flauwekul | Opa noemt alle reclame flauwekul.
on the go | in de weer | Verpleegkundigen zijn de hele dienst in de weer.
dig | gaaf vinden | Ik vind dit liedje echt gaaf.
sigma | sigma (eenling-type) | Hij denkt dat het feest overslaan hem een sigma maakt.
rizz | charme; versierkunst | Mijn neef heeft nul versierkunst bij meisjes.
Fanum tax | de Fanum-belasting (eten afpakken) | Mijn broertje heeft een deel van mijn chips ingepikt.
no cap | echt waar; geen grap | Dit is de beste burger van de stad, echt waar.
that's cap | dat is gelogen | Heb je voor het ontbijt tien kilometer gerend? Dat is gelogen.
touch grass | ga naar buiten | Leg je telefoon weg en ga eens naar buiten.
bussin | heerlijk; top | Oma's dumplings zijn echt top.
delulu | waanachtig; in een droomwereld | Ze leeft een beetje in een droomwereld wat beroemd worden betreft.
can't decide | niet kunnen kiezen | Ik kan niet kiezen tussen de rode en de blauwe.
torn between | twijfelen tussen | Ze twijfelt tussen twee baanaanbiedingen.
indecisive | besluiteloos | Mijn vader is zo besluiteloos in restaurants.
having a crisis | in een crisis zitten | Ik zit in een crisis over mijn kapsel.
flip-flopping | steeds van mening veranderen | Stop met steeds van mening veranderen en kies een datum.
in two minds | in dubio staan | Ik sta in dubio over verhuizen naar Taipei.
January and May | een stel met groot leeftijdsverschil | Mensen noemden hun huwelijk een stel met een groot leeftijdsverschil.
feel like | zin hebben in | Heb je zin in noedels?
bump into | tegen het lijf lopen | Je weet nooit wie je op de avondmarkt tegen het lijf loopt.
little did I know | ik wist toen nog niet | Ik wist toen nog niet dat het verlegen buurjongetje mijn man zou worden.
hang tight | even geduld | Even geduld, de bus is er bijna.
have a heart | heb een hart | Heb een hart en laat de kinderen wat langer opblijven.
do the honors | de eer hebben | Jij hebt de plek gevonden, dus jij mag de eer hebben om te bestellen.
dog-tired | hondsmoe | Na de verhuizing waren we allemaal hondsmoe.
no biggie | geen punt | Je hebt mijn koffie gemorst? Geen punt.
a ten | een tien | Mijn vrienden zeggen dat hij een tien is, maar ik vind gewoon zijn grappen leuk.
I'm over you | ik ben over je heen | Stuur me alsjeblieft geen berichtjes meer. Ik ben over je heen.
get a life | zoek een leven | Iemand online zei dat ik een leven moest zoeken.
something else | iets bijzonders | Dat uitzicht vanaf de top was iets bijzonders.
how kind of you | wat aardig van je | Wat aardig van je om soep voor ons mee te nemen!
how big of you | wat ruimhartig van je (ironisch) | Ik mag mijn eigen auto gebruiken? Wat ruimhartig van je.
fill you in | je bijpraten | Heb je de vergadering gemist? Amy praat je wel bij.
up to speed | op de hoogte | Laat me je op de hoogte brengen van het project.
the way it is | zo gaat het nu eenmaal | De huur blijft stijgen. Zo gaat het nu eenmaal.
that's life | zo is het leven | We verloren de finale, maar zo is het leven.
that's the way the cookie crumbles | zo gaat dat nu eenmaal | De deal is niet doorgegaan. Ach, zo gaat dat nu eenmaal.
such is life | zo is het leven | Ik heb weer de laatste trein gemist. Zo is het leven.
winning streak | de winnende reeks | Hij zit de hele maand al in een winnende reeks met schaken.
losing streak | de verliesreeks | Ons team heeft eindelijk de verliesreeks doorbroken.
lucky streak | de geluksreeks | Mijn geluksreeks eindigde toen ik mijn portemonnee kwijtraakte.
salty about | gepikeerd over | Hij is nog steeds gepikeerd dat hij niet voor het team is gekozen.
your move | jouw zet | Ik heb als eerste sorry gezegd. Jouw zet.
forty winks | een tukje | Opa doet na de lunch een tukje.
ditto | idem | Heb je honger? Idem.
five by five | luid en duidelijk | Radiocheck: ik ontvang je luid en duidelijk.
loud and clear | luid en duidelijk | Kun je me horen? Luid en duidelijk.
one-eighty | een draai van 180 graden | Na de reis maakte ze een draai van 180 graden over kamperen.
snow job | de mooie praatjes | De verkoper verkocht ons mooie praatjes.
clear my head | mijn hoofd leegmaken | Ik ga een stukje wandelen om mijn hoofd leeg te maken.
unwind | ontspannen | Een warm bad helpt me na het werk te ontspannen.
decompress | tot rust komen | Geef me tien minuten om na de vergadering tot rust te komen.
veg out | hangen; niksen | Dit weekend wil ik gewoon op de bank hangen.
switch off | uitschakelen; loskomen | Ik kan zelfs op vakantie niet loskomen van mijn werk.
breather | de adempauze | Laten we even op adem komen voor de volgende ronde.
blank out | dichtklappen | Ik klap altijd dicht als iemand naar mijn telefoonnummer vraagt.
mind went blank | een black-out krijgen | Ik kreeg een black-out toen de leraar me de beurt gaf.
cooked | kapot; gaar | Ik heb nauwelijks geslapen. Ik ben vandaag helemaal kapot.
kill two birds with one stone | twee vliegen in één klap slaan | Ik laat mijn hond uit en sport tegelijk, dus ik sla twee vliegen in één klap.
let sleeping dogs lie | geen slapende honden wakker maken | Ze zijn eindelijk gestopt met ruziemaken. Maak geen slapende honden wakker.
catch up on | inhalen | Ik moet veel werk inhalen.
make the most of | het beste maken van | Ik wil het beste maken van mijn vakantie.
brain rot | de hersenmoeheid | Na een budgetvergadering van drie uur zijn mijn hersenen gaar.
nobody asked | niemand vroeg erom | Niemand vroeg erom, maar bedankt voor het delen.
cool story, bro | boeiend verhaal, gast | Hij praatte een uur over zijn auto, en ik zei alleen: "Boeiend verhaal, gast."
extra | overdreven | Heb je een smoking aan naar een barbecue? Je bent zo overdreven.
sounds like a you problem | klinkt als jouw probleem | Ben je je huiswerk vergeten? Klinkt als jouw probleem.
cringe | gênant; tenenkrommend | Zijn dans op de bruiloft was zo tenenkrommend.
mid | middelmatig | Iedereen vond die film geweldig, maar ik vond hem middelmatig.
weird flex but ok | rare manier van opscheppen, maar oké | "Ik heb al twee dagen niet geslapen." "Rare manier van opscheppen, maar oké."
basic | standaard; doorsnee | Alweer een pumpkin spice latte? Je bent zo doorsnee.
cry me a river | huil maar een potje | Moet je één zaterdag werken? Huil maar een potje.
take the L | je verlies nemen | Je hebt de weddenschap verloren, dus neem je verlies.
`,
  phrases: `
What have you been up to? | Wat heb je allemaal gedaan?
I'll take a rain check. | Ik hou het tegoed.
Just kidding! | Grapje!
What have you been up to lately? | Wat heb je de laatste tijd zoal gedaan?
I've been swamped with work. | Ik ben bedolven onder het werk.
We should catch up sometime. | We moeten een keer bijpraten.
Let's grab a drink after work. | Laten we na het werk iets gaan drinken.
How about this Friday? | Wat dacht je van deze vrijdag?
I'm afraid I already have plans. | Ik heb helaas al plannen.
Can I take a rain check? | Mag ik het tegoed houden?
Something came up, so I have to cancel. | Er is iets tussengekomen, dus ik moet afzeggen.
Sorry for the short notice. | Sorry dat ik het zo laat laat weten.
No worries. Another time. | Geen zorgen. Een andere keer.
I'm running about ten minutes late. | Ik ben ongeveer tien minuten later.
Save me a seat. | Houd een plekje voor me vrij.
It's been ages since we last met. | Het is eeuwen geleden dat we elkaar zagen.
You haven't changed a bit. | Je bent geen spat veranderd.
How's your family doing? | Hoe gaat het met je familie?
Are you still working at the same place? | Werk je nog steeds op dezelfde plek?
I heard you got a new job. Congratulations! | Ik hoorde dat je een nieuwe baan hebt. Gefeliciteerd!
I'm so happy for you. | Ik ben zo blij voor je.
You deserve it. | Je verdient het.
I'm sorry to hear that. | Wat vervelend om te horen.
That must be really hard. | Dat moet echt zwaar zijn.
Let me know if there's anything I can do. | Laat het me weten als ik iets kan doen.
I'm here if you need to talk. | Ik ben er als je wilt praten.
Do you want to talk about it? | Wil je erover praten?
I didn't mean to upset you. | Het was niet mijn bedoeling je van streek te maken.
I think there's been a misunderstanding. | Ik denk dat er een misverstand is.
Let's not argue about it. | Laten we er geen ruzie over maken.
I owe you one. | Ik sta bij je in het krijt.
You saved my life! | Je hebt mijn leven gered!
Don't mention it. | Graag gedaan, hoor.
What are friends for? | Waar zijn vrienden anders voor?
I couldn't have done it without you. | Zonder jou had ik het niet gekund.
Can you keep a secret? | Kun je een geheim bewaren?
My lips are sealed. | Mijn lippen zijn verzegeld.
Don't tell anyone, okay? | Vertel het aan niemand, oké?
You won't believe what happened. | Je gelooft nooit wat er gebeurd is.
Guess who I ran into yesterday? | Raad eens wie ik gisteren tegenkwam?
No way! | Echt niet!
Are you serious? | Meen je dat?
You're kidding me! | Je houdt me voor de gek!
I'm just joking. | Ik maak maar een grapje.
That's hilarious. | Dat is hilarisch.
I couldn't stop laughing. | Ik kon niet stoppen met lachen.
That's a good point. | Dat is een goed punt.
I see what you mean. | Ik snap wat je bedoelt.
I'm not so sure about that. | Daar ben ik niet zo zeker van.
To be honest, I'm not a fan. | Eerlijk gezegd ben ik er geen fan van.
It's up to you. | Het is aan jou.
I don't mind either way. | Het maakt mij niet uit.
Whatever works for you. | Wat jou het beste uitkomt.
Let me think about it. | Ik denk er even over na.
Speaking of which, did you hear about Tom? | Over gesproken, heb je het van Tom gehoord?
Anyway, enough about me. How are you? | Maar genoeg over mij. Hoe gaat het met jou?
I've got to go, but let's talk soon. | Ik moet gaan, maar laten we snel weer praten.
It was great seeing you. | Het was fijn je te zien.
Say hi to your sister for me. | Doe de groeten aan je zus.
Keep in touch. | Laten we contact houden.
Let me know when you're back in town. | Laat het me weten als je weer in de stad bent.
We should do this more often. | Dit moeten we vaker doen.
I made a new friend at the gym. | Ik heb in de sportschool een nieuwe vriend gemaakt.
We hit it off right away. | We klikten meteen.
We have a lot in common. | We hebben veel gemeen.
We've known each other since elementary school. | We kennen elkaar al van de basisschool.
We lost touch after high school. | Na de middelbare school zijn we elkaar uit het oog verloren.
We reconnected on social media. | Via sociale media kregen we weer contact.
She's more of an acquaintance than a friend. | Ze is meer een kennis dan een vriendin.
He's a friend of a friend. | Hij is een vriend van een vriend.
I'm throwing a party on Saturday. You should come. | Ik geef zaterdag een feest. Je moet komen.
Feel free to bring a friend. | Neem gerust een vriend mee.
Should I bring anything? | Moet ik iets meenemen?
Just bring yourself. | Neem alleen jezelf mee.
Thanks for having me. | Bedankt voor de uitnodiging.
I had a blast. | Ik heb me kostelijk vermaakt.
Let's split the bill. | Laten we de rekening delen.
I'll get the next one. | De volgende is voor mij.
Can I borrow some money? I'll pay you back tomorrow. | Mag ik wat geld lenen? Ik betaal je morgen terug.
Could you do me a favor? | Kun je me een plezier doen?
Sure, what do you need? | Tuurlijk, wat heb je nodig?
I'm not really in the mood. | Ik heb er niet echt zin in.
I'm feeling a bit down today. | Ik voel me vandaag een beetje somber.
Cheer up! | Kop op!
Things will get better. | Het komt wel goed.
Hang in there. | Hou vol.
I've got your back. | Ik sta achter je.
You're a true friend. | Je bent een echte vriend.
I'm lucky to have you. | Ik bof met jou.
Are you seeing anyone? | Heb je iemand?
We've been dating for a few months. | We gaan al een paar maanden met elkaar.
I think I have a crush on someone. | Ik denk dat ik verliefd ben op iemand.
They broke up last week. | Ze zijn vorige week uit elkaar gegaan.
Do you want to come to my place for dinner? | Wil je bij mij komen eten?
Let's do a video call this weekend. | Laten we dit weekend videobellen.
I'll send you the link. | Ik stuur je de link.
Did you see my message? | Heb je mijn bericht gezien?
Sorry, I didn't see it. | Sorry, ik had het niet gezien.
Let's plan something fun. | Laten we iets leuks plannen.
I'll introduce you to my friends. | Ik stel je voor aan mijn vrienden.
I waited for an hour. I got stood up! | Ik heb een uur gewacht. Ik ben laten zitten!
He stood me up again. | Hij heeft me weer laten zitten.
I can't believe he stood me up! | Ik kan niet geloven dat hij me heeft laten zitten!
She stood her best friend up. | Ze liet haar beste vriendin zitten.
She bailed on me at the last minute. | Ze haakte op het laatste moment af.
He flaked on me again! | Hij heeft weer afgezegd!
I hate it when people flake on plans. | Ik haat het als mensen afspraken afzeggen.
We were supposed to meet, but she ghosted me. | We zouden afspreken, maar ze liet niets meer van zich horen.
I appreciate your honesty. | Ik waardeer je eerlijkheid.
I didn't mean to hurt your feelings. | Het was niet mijn bedoeling je te kwetsen.
Please don't jump to conclusions. | Trek alsjeblieft geen overhaaste conclusies.
I see where you're coming from. | Ik begrijp je standpunt.
We don't have to agree on everything. | We hoeven het niet over alles eens te zijn.
Let's agree to disagree. | Laten we het erover eens zijn dat we het oneens zijn.
I don't want this to come between us. | Ik wil niet dat dit tussen ons in komt.
Let's not make a big deal out of it. | Laten we er geen drama van maken.
I hope we can work this out. | Ik hoop dat we dit kunnen oplossen.
I think we need to be honest with each other. | Ik denk dat we eerlijk tegen elkaar moeten zijn.
I'd rather clear the air than let things get awkward. | Ik maak het liever uit de wereld dan dat het ongemakkelijk wordt.
I can't believe I spilled coffee during the meeting. | Niet te geloven dat ik koffie heb gemorst tijdens de vergadering.
Relax, it's not that deep. Nobody cares. | Relax, zo diep zit het niet. Niemand maalt erom.
Sorry I replied so late! | Sorry dat ik zo laat antwoord!
Don't sweat it. I wasn't in a rush. | Maak je niet druk. Ik had geen haast.
I don't buy your story. | Ik geloof je verhaal niet.
You say you lost your wallet? Yeah, right. I don't buy your story. | Ben je je portemonnee kwijt? Ja hoor. Ik geloof er niets van.
He is a zero when it comes to solving problems. | Hij is een nul als het om problemen oplossen gaat.
I don't like people who kiss and tell. | Ik hou niet van mensen die uit de school klappen over hun liefdesleven.
The punch line of his joke made everyone laugh. | De clou van zijn grap liet iedereen lachen.
Okey-dokey, I'll be there in five minutes. | Okidoki, ik ben er over vijf minuten.
Playing with fire is a big no-no. | Met vuur spelen is een absolute no-go.
Eating during the meeting is a no-no here. | Eten tijdens de vergadering is hier not done.
We spent the afternoon chit-chatting over tea. | We brachten de middag kletsend bij de thee door.
Alright, I'll catch you later. Later, gator! | Oké, ik zie je later. Doei!
No strings attached. | Zonder verplichtingen.
He helped me move, no strings attached. | Hij hielp me verhuizen, zonder er iets voor terug te verwachten.
Is this really free, with no strings attached? | Is dit echt gratis, zonder verplichtingen?
Everything's hunky-dory. | Alles is prima in orde.
Things aren't exactly hunky-dory at work right now. | Op het werk is het momenteel niet bepaald rozengeur en maneschijn.
On the surface, everything looked hunky-dory. | Aan de oppervlakte leek alles prima in orde.
Does that ring a bell? | Doet dat een belletje rinkelen?
That name rings a bell. | Die naam doet een belletje rinkelen.
Sorry, it doesn't ring a bell. | Sorry, het zegt me niets.
Her face rings a bell, but I can't remember where we met. | Haar gezicht komt me bekend voor, maar ik weet niet meer waar we elkaar ontmoet hebben.
Just go for it. YOLO! | Gewoon doen. Je leeft maar één keer!
I quit my job to travel the world. YOLO. | Ik ben gestopt met mijn baan om de wereld rond te reizen. Je leeft maar één keer.
YOLO isn't an excuse for bad decisions. | "Je leeft maar één keer" is geen excuus voor slechte beslissingen.
He ghosted me after our second date. | Na onze tweede date liet hij niets meer van zich horen.
She left me on read all weekend. | Ze liet me het hele weekend op gelezen staan.
Don't bail on me at the last minute. | Haak niet op het laatste moment af.
I felt like a third wheel at their dinner. | Ik voelde me het vijfde wiel aan de wagen bij hun etentje.
Stop trying to guilt-trip me into saying yes. | Probeer me geen schuldgevoel aan te praten zodat ik ja zeg.
She friend-zoned him. | Ze plaatste hem in de vriendenzone.
He stood me up last night. | Hij liet me gisteravond zitten.
We met at a party and hit it off immediately. | We ontmoetten elkaar op een feest en klikten meteen.
I've had a crush on him for years. | Ik ben al jaren verliefd op hem.
I tried to play it cool when I saw him. | Ik probeerde cool te blijven toen ik hem zag.
We used to be close, but we've drifted apart. | Vroeger waren we close, maar we zijn uit elkaar gegroeid.
They had a big argument, but they made up. | Ze hadden flinke ruzie, maar ze hebben het bijgelegd.
I didn't expect to catch feelings for him. | Ik had niet verwacht dat ik gevoelens voor hem zou krijgen.
Easy peasy, lemon squeezy! | Een fluitje van een cent!
Don't worry, it's in the bag. | Geen zorgen, het is in kannen en kruiken.
Nailed it! | Perfect gedaan!
This is a deal breaker. | Dit is een dealbreaker.
I'm just messing with you. | Ik neem je gewoon in de maling.
He should be sweating bullets. | Hij zou doodsangsten moeten uitstaan.
The project is finished. I'm home free now. | Het project is af. Nu ben ik klaar.
Say no more. I get it. | Zeg maar niets meer. Ik snap het.
I feel you. I know how hard it is. | Ik snap je. Ik weet hoe moeilijk het is.
I didn't mean to upset you. No hard feelings, okay? | Het was niet mijn bedoeling je van streek te maken. Geen wrok, oké?
Forget it! I'm not going to help you this time. | Vergeet het maar! Deze keer help ik je niet.
Slow down! You're talking too fast. | Rustig aan! Je praat te snel.
The movie was not bad. | De film was niet slecht.
Are you game? | Doe je mee?
That was a close call. | Dat was op het nippertje.
Stop trying to deceive me. I'm on to you. | Stop met proberen me te bedriegen. Ik heb je door.
What's it to you if I go out tonight? | Wat gaat het jou aan als ik vanavond uitga?
I zoned out during the meeting. | Ik droomde weg tijdens de vergadering.
Don't zone out while I'm talking to you. | Droom niet weg terwijl ik tegen je praat.
No peeking! It's a surprise. | Niet spieken! Het is een verrassing.
The answer was right under my nose the whole time. | Het antwoord lag de hele tijd vlak onder mijn neus.
They were selling drugs right under the police's nose. | Ze verkochten drugs vlak onder de neus van de politie.
We've hit a snag, so the launch is delayed. | We zijn op een probleem gestuit, dus de lancering is uitgesteld.
Cut him some slack. It's his first day. | Wees een beetje mild voor hem. Het is zijn eerste dag.
Do you get the picture now? | Snap je het nu?
Read the report first to get the full picture. | Lees eerst het rapport om het volledige beeld te krijgen.
I'm starting to lose steam after lunch. | Na de lunch begin ik vaart te verliezen.
The campaign is losing steam. | De campagne verliest vaart.
We got home safe and sound. | We kwamen veilig en wel thuis.
This phone won't break the bank. | Deze telefoon kost geen fortuin.
We'll be there, rain or shine. | We zijn er, weer of geen weer.
I'm running on coffee and four hours of sleep. | Ik draai op koffie en vier uur slaap.
Please keep me in the loop if anything changes. | Houd me alsjeblieft op de hoogte als er iets verandert.
Before we start, let's make sure we're on the same page. | Laten we voordat we beginnen zorgen dat we op één lijn zitten.
I've been cleaning the house all afternoon. I'm beat! | Ik ben de hele middag het huis aan het schoonmaken geweest. Ik ben kapot!
Sorry I forgot to bring your book. | Sorry dat ik vergeten ben je boek mee te nemen.
Don't sweat it. You can bring it next time. | Maak je niet druk. Je kunt het de volgende keer meenemen.
The movie starts at 7:30, so let's be there right on the dot. | De film begint om 19.30 uur, dus laten we er precies op tijd zijn.
Don't worry about the test. It's a piece of cake. | Maak je geen zorgen over de toets. Het is een eitje.
My brother lives abroad, so I only see him once in a blue moon. | Mijn broer woont in het buitenland, dus ik zie hem maar eens in de zoveel tijd.
Sorry, I gotta run. Talk later! | Sorry, ik moet ervandoor. Spreek je later!
You too, have a good one! | Jij ook, nog een fijne dag!
The store was supposed to open at nine. What gives? | De winkel zou om negen uur opengaan. Wat is er aan de hand?
Can you drop me off near the station? | Kun je me bij het station afzetten?
Sure! I'm heading that way anyway. | Tuurlijk! Ik moet toch die kant op.
Is the supermarket far from here? | Is de supermarkt ver hiervandaan?
No, it's on my way home. | Nee, het ligt op mijn route naar huis.
Would it be too much trouble to take this to the office? | Zou het te veel moeite zijn om dit naar kantoor te brengen?
Not at all. It's not out of my way. | Helemaal niet. Het is geen omweg voor me.
I can pick you up. It's on my way. | Ik kan je ophalen. Het ligt op mijn route.
Are you sure? I don't want you to go out of your way. | Weet je het zeker? Ik wil niet dat je extra moeite moet doen.
It's a bit out of my way, but I don't mind. | Het is een kleine omweg, maar dat vind ik niet erg.
Thanks for going out of your way to help me. | Bedankt dat je zoveel moeite hebt gedaan om me te helpen.
Which way are you heading? | Welke kant ga je op?
Do you fancy coming to the cinema with us tonight? | Heb je zin om vanavond met ons naar de bioscoop te gaan?
Thanks, but no thanks. I'm a little tired. | Bedankt, maar nee bedankt. Ik ben een beetje moe.
I think we should take a break. | Ik denk dat we even pauze moeten nemen.
I second that! | Daar sluit ik me bij aan!
This neighborhood has really gone to the dogs. | Deze buurt is echt naar de knoppen gegaan.
We've got a big project ahead of us. Let's do this! | We hebben een groot project voor de boeg. We gaan ervoor!
She's a real home bird. She prefers staying in. | Ze is een echte huismus. Ze blijft liever thuis.
Come on, use your noodle! You can figure it out. | Kom op, gebruik je verstand! Je komt er wel uit.
This computer is getting a bit long in the tooth. | Deze computer raakt een beetje op leeftijd.
She's your double! | Ze is je dubbelganger!
She's the spitting image of her mother. | Ze is het evenbeeld van haar moeder.
My dad will go bananas if he finds out. | Mijn vader wordt gek als hij erachter komt.
Stop dilly-dallying! We're going to be late. | Hou op met treuzelen! We komen te laat.
I worked so hard, but it was all for nothing. | Ik heb zo hard gewerkt, maar het was allemaal voor niets.
He's a real cold fish. He never shows any emotion. | Hij is een echte koude kikker. Hij toont nooit emotie.
Ten to one, she's already at home. | Tien tegen een dat ze al thuis is.
You're not the boss of me. Bite me! | Jij bent mijn baas niet. Krijg wat!
That's a bunch of banana oil! | Dat is een hoop flauwekul!
We had a disagreement, but no hard feelings. | We waren het oneens, maar zonder wrok.
We hit it off at the party. | We klikten op het feest.
You don't have to impress anyone. Just keep it real. | Je hoeft niemand te imponeren. Blijf gewoon jezelf.
I've been on the go all day. | Ik ben de hele dag in de weer geweest.
It took me months to get over the breakup. | Het kostte me maanden om over de breuk heen te komen.
Forget it! I'm not changing my mind. | Vergeet het maar! Ik verander niet van gedachten.
You're speaking too fast. Slow down! | Je praat te snel. Rustig aan!
You need to slow down and get some rest. | Je moet het rustiger aan doen en wat rust nemen.
I dig your style. It's really cool. | Ik vind je stijl gaaf. Echt cool.
He's my age. | Hij is even oud als ik.
She's my age, so we have a lot in common. | Ze is even oud als ik, dus we hebben veel gemeen.
Bro is wearing all black and ignoring everyone... total sigma energy. | Die gast draagt helemaal zwart en negeert iedereen... totale sigma-vibe.
How did you get her number? Teach me your rizz! | Hoe kom je aan haar nummer? Leer me je versiertrucs!
Hand over your fries. It's the Fanum tax! | Geef je patat maar hier. Belasting!
I aced the test, no cap! | Ik heb de toets fantastisch gemaakt, echt waar!
That's cap. | Dat is gelogen.
You've been online for ten hours... go touch grass. | Je zit al tien uur online... ga eens naar buiten.
This pizza is bussin! | Deze pizza is echt top!
I'm delulu if I think he'll text me back. | Ik leef in een droomwereld als ik denk dat hij me terug appt.
Delulu is the solulu. | Een beetje dromen is de oplossing.
I can't decide what to eat tonight. | Ik kan niet beslissen wat ik vanavond eet.
I can't decide between pasta and pizza. | Ik kan niet kiezen tussen pasta en pizza.
I'm still on the fence about buying this phone. | Ik twijfel nog of ik deze telefoon koop.
I'm torn between staying home and going out. | Ik twijfel tussen thuisblijven en uitgaan.
I think I'm overthinking this. | Ik denk dat ik hier te veel over nadenk.
I'm so indecisive when it comes to shopping. | Ik ben zo besluiteloos als het om winkelen gaat.
I'm having a crisis over what to wear tonight. | Ik zit in een crisis over wat ik vanavond aantrek.
I keep flip-flopping between the two options. | Ik blijf heen en weer schieten tussen de twee opties.
I'm in two minds about taking the job. | Ik sta in dubio of ik de baan aanneem.
Just pick one. You can't go wrong. | Kies er gewoon één. Je kunt niet fout gaan.
Their relationship is a real January and May romance. | Hun relatie is een romance met een groot leeftijdsverschil.
I feel like having something sweet. | Ik heb zin in iets zoets.
I don't feel like going out tonight. | Ik heb geen zin om vanavond uit te gaan.
I bumped into my former classmate at the supermarket. | Ik liep mijn oude klasgenoot tegen het lijf in de supermarkt.
Spill the tea! I want to know what happened. | Vertel op! Ik wil weten wat er gebeurd is.
Who's got the tea about their breakup? | Wie weet de roddels over hun breuk?
Little did I know that he would become my best friend. | Ik wist toen nog niet dat hij mijn beste vriend zou worden.
Hang tight. I'll be right back. | Even geduld. Ik ben zo terug.
Hang tight while I check your reservation. | Een momentje, ik controleer uw reservering.
No way! You actually met him? | Echt niet! Heb je hem echt ontmoet?
No way am I paying for all of this. | Ik ga dit echt niet allemaal betalen.
I'm exhausted. I'm going to hit the sack. | Ik ben uitgeput. Ik duik mijn bed in.
It's getting late. Let's hit the sack. | Het wordt laat. Laten we gaan slapen.
Have a heart! She's having a really hard day. | Heb een hart! Ze heeft een heel zware dag.
Would you do the honors and open the gift? | Wil jij de eer hebben om het cadeau open te maken?
Who wants to do the honors and make the first toast? | Wie wil de eer hebben om de eerste toost uit te brengen?
I've been running around all day. I'm dog-tired. | Ik ben de hele dag rondgerend. Ik ben hondsmoe.
She came home dog-tired after work. | Ze kwam hondsmoe thuis van het werk.
He's always late, so don't hold your breath. | Hij is altijd te laat, dus reken er maar niet op.
Don't hold your breath waiting for an apology. | Reken maar niet op een excuus.
You rock! Your advice really helped me. | Je bent top! Je advies heeft me echt geholpen.
Break a leg! I know you're going to do great. | Toi toi toi! Ik weet dat je het geweldig gaat doen.
Sorry I forgot to call you. | Sorry dat ik vergeten ben je te bellen.
No biggie. Don't worry about it. | Geen punt. Maak je er geen zorgen over.
He's a ten in my book. | Voor mij is hij een tien.
It's time to bite the bullet and have that difficult conversation. | Het is tijd om door de zure appel heen te bijten en dat moeilijke gesprek te voeren.
Can I take a rain check? I'm tied up this weekend. | Mag ik het tegoed houden? Ik zit dit weekend vol.
I'm finally over him. I feel much better now. | Ik ben eindelijk over hem heen. Ik voel me nu veel beter.
Get a life! Stop worrying about what other people do. | Zoek een leven! Maak je niet druk om wat anderen doen.
She's always on the ball during meetings. | Ze is altijd scherp tijdens vergaderingen.
Don't jump the gun. We haven't made a final decision yet. | Loop niet op de zaken vooruit. We hebben nog geen definitieve beslissing genomen.
You are something else! | Jij bent echt iets bijzonders!
You finished the whole thing in one night? You're something else. | Heb je het allemaal in één nacht afgemaakt? Jij bent echt bijzonder.
Her voice is really something else. | Haar stem is echt iets bijzonders.
You ate my cake again? You're something else, you know that? | Heb je weer mijn taart opgegeten? Jij bent me er eentje, weet je dat?
How kind of you to help that old man carry his bags! | Wat aardig van je om die oude man te helpen zijn tassen te dragen!
I stayed up late last night, so I'm not myself today. | Ik ben gisteravond laat opgebleven, dus ik ben vandaag niet mezelf.
You look so stressed. Why not chill out for a while? | Je ziet er zo gestrest uit. Waarom ontspan je niet even?
If you keep practicing, you'll ace it. | Als je blijft oefenen, ga je het fantastisch doen.
You aced the interview! | Je hebt het sollicitatiegesprek fantastisch gedaan!
Hold your horses! We still have plenty of time. | Rustig aan! We hebben nog tijd zat.
The news came out of the blue. | Het nieuws kwam als een donderslag bij heldere hemel.
He called me out of the blue. | Hij belde me volkomen onverwacht.
Don't spill the beans about the surprise party! | Verklap niets over het verrassingsfeest!
He's rich, but he's still very down to earth. | Hij is rijk, maar nog steeds heel nuchter.
Let's cut to the chase. What's the real problem? | Laten we ter zake komen. Wat is het echte probleem?
You hit the nail on the head. That's exactly the problem. | Je slaat de spijker op zijn kop. Dat is precies het probleem.
Hold on, I'm grabbing my keys. | Wacht even, ik pak mijn sleutels.
Hold on a second. I'll be right back. | Wacht even. Ik ben zo terug.
I haven't heard the story yet. Fill me in. | Ik heb het verhaal nog niet gehoord. Praat me even bij.
Fill me in on what I missed. | Praat me bij over wat ik gemist heb.
I'll fill you in later. | Ik praat je later wel bij.
Can someone fill me in? What's going on? | Kan iemand me bijpraten? Wat is er aan de hand?
Let me bring you up to speed. | Laat me je op de hoogte brengen.
It is the way it is. | Het is wat het is.
That's just the way it is. We can't change it. | Zo gaat het nu eenmaal. We kunnen het niet veranderen.
I don't like it either, but that's the way it is. | Ik vind het ook niet leuk, maar zo is het nu eenmaal.
It rained on our only beach day. That's life. | Het regende op onze enige stranddag. Zo is het leven.
You can't win them all. | Je kunt niet altijd winnen.
I'm on a winning streak. | Ik zit in een winnende reeks.
I've won three games in a row. I'm on a winning streak! | Ik heb drie spellen op rij gewonnen. Ik zit in een winnende reeks!
Let's keep the streak going. | Laten we de reeks voortzetten.
Our team is on a losing streak. | Ons team zit in een verliesreeks.
My lucky streak finally ran out. | Mijn geluksreeks is eindelijk voorbij.
She's salty. | Ze is gepikeerd.
She's still salty about losing the game. | Ze is nog steeds gepikeerd dat ze het spel verloren heeft.
I've made my offer. Your move. | Ik heb mijn bod gedaan. Jouw zet.
I'm going to catch forty winks before dinner. | Ik ga voor het eten even een tukje doen.
I really need a vacation. | Ik heb echt vakantie nodig.
Ditto! | Idem!
Fixing this computer problem is a piece of cake for him. | Dit computerprobleem oplossen is voor hem een eitje.
It was a piece of cake! | Het was een eitje!
She's been on cloud nine since she got the promotion. | Ze zit op een roze wolk sinds ze promotie heeft gekregen.
I read you five by five. Go ahead. | Ik ontvang je luid en duidelijk. Ga je gang.
Loud and clear. | Luid en duidelijk.
He did a one-eighty on the issue. | Hij maakte een draai van 180 graden in deze kwestie.
Can I ask you a few questions? | Mag ik je een paar vragen stellen?
Sure, fire away! | Tuurlijk, vraag maar raak!
Let me pour you some water. Say when. | Ik schenk wat water voor je in. Zeg maar stop.
That's enough, thanks. | Zo is het genoeg, dank je.
Don't fall for his snow job. He's just trying to sell you something you don't need. | Trap niet in zijn mooie praatjes. Hij probeert je gewoon iets te verkopen wat je niet nodig hebt.
I need to zone out for a bit. | Ik moet even helemaal niets.
I need to clear my head. | Ik moet mijn hoofd leegmaken.
My brain is fried. I need to switch off for a while. | Mijn hoofd is gaar. Ik moet even uitschakelen.
After that exam, I just want to veg out. | Na dat examen wil ik gewoon lekker niksen.
I'm going to sit by the sea and do nothing. | Ik ga aan zee zitten en helemaal niets doen.
Leave me alone for ten minutes. I need to decompress. | Laat me tien minuten met rust. Ik moet tot rust komen.
Sorry, I spaced out. What did you say? | Sorry, ik was even weg. Wat zei je?
I just need a breather. | Ik heb gewoon even een adempauze nodig.
I blanked out during the test. | Ik klapte dicht tijdens de toets.
My mind went blank. | Ik kreeg een black-out.
I was so nervous that my mind went blank on stage. | Ik was zo zenuwachtig dat ik op het podium een black-out kreeg.
Sorry, I totally blanked on your name. | Sorry, ik ben je naam helemaal kwijt.
If my boss sees this mistake, I'm cooked. | Als mijn baas deze fout ziet, ben ik de klos.
You need to pull yourself together before the meeting. | Je moet jezelf bij elkaar rapen voor de vergadering.
She got cold feet just before the wedding. | Ze kreeg vlak voor de bruiloft koudwatervrees.
You should sign up now, or you might miss the boat. | Je moet je nu aanmelden, anders mis je misschien de boot.
My brother cooks dinner once in a blue moon. | Mijn broer kookt maar heel af en toe.
Someone spilled the beans about our surprise party. | Iemand heeft ons verrassingsfeest verklapt.
I'm feeling a little under the weather, so I'll stay home today. | Ik voel me een beetje beroerd, dus ik blijf vandaag thuis.
We haven't decided where to eat. Let's play it by ear. | We hebben nog niet besloten waar we eten. Laten we het gewoon zien.
That restaurant's name rings a bell. Have we been there before? | De naam van dat restaurant doet een belletje rinkelen. Zijn we er al eens geweest?
I stayed up too late last night. I need to catch up on sleep. | Ik ben gisteravond te laat opgebleven. Ik moet slaap inhalen.
I spent the weekend catching up on my homework. | Ik heb het weekend mijn huiswerk ingehaald.
I've been so busy lately. I need to catch up on my missed workouts. | Ik heb het zo druk gehad. Ik moet mijn gemiste trainingen inhalen.
I need to catch up on my tuition payments. | Ik moet mijn achterstallige collegegeld bijbetalen.
Let's make the most of today and get everything done. | Laten we het beste maken van vandaag en alles afkrijgen.
You should make the most of this opportunity. | Je moet het beste maken van deze kans.
I'm going to make the most of my time here. | Ik ga het beste maken van mijn tijd hier.
You have to make the most of what you have. | Je moet het beste maken van wat je hebt.
I've been scrolling short videos all night. Total brain rot. | Ik heb de hele nacht korte filmpjes zitten scrollen. Mijn hersens zijn pap.
Why are you so salty? | Waarom ben je zo gepikeerd?
You're capping. | Je liegt.
You're delulu. | Je leeft in een droomwereld.
Drama much? | Een beetje overdreven, niet?
It's mid. | Het is middelmatig.
That's cringe. | Dat is gênant.
`,
});

// ---------- 高級 Advanced ----------
addDutch("friends", {
  words: `
small talk | de smalltalk; het koetjes-en-kalfjesgesprek | Ik ben niet zo goed in smalltalk.
drift apart | uit elkaar groeien | Veel vrienden groeien na hun studie uit elkaar.
confide in | in vertrouwen nemen | Ik kan haar altijd in vertrouwen nemen.
reconnect | weer contact krijgen | Via sociale media kreeg ik weer contact met oude klasgenoten.
tactful | tactvol | Probeer tactvol te zijn als je feedback geeft.
banter | de plagerijen; het gekscheren | Hun vriendschappelijke geplaag liet iedereen lachen.
rapport | de verstandhouding | We bouwden snel een goede verstandhouding op.
camaraderie | de kameraadschap | De kameraadschap tussen de teamgenoten was sterk.
companionship | het gezelschap | Ouderen hebben vaak behoefte aan gezelschap.
kindred spirit | de verwante ziel; de zielsverwant | Ik wist meteen dat zij een verwante ziel was.
frenemy | de valse vriend | Ze is meer een valse vriendin dan een echte vriendin.
falling-out | de onenigheid; de breuk | Ze kregen onenigheid over geld.
ghost | ghosten | Hij ghostte me na onze tweede date.
boundaries | de grenzen | Gezonde vriendschappen hebben duidelijke grenzen nodig.
vulnerable | kwetsbaar | Het is moeilijk om je kwetsbaar op te stellen bij nieuwe vrienden.
empathy | de empathie | Ze luistert met echte empathie.
sarcastic | sarcastisch | Was die opmerking sarcastisch?
witty | gevat | Hij is gevat en heeft altijd snel een antwoord klaar.
genuine | oprecht; echt | Haar vriendelijkheid is oprecht.
superficial | oppervlakkig | Online vriendschappen kunnen oppervlakkig aanvoelen.
toxic | toxisch | Het is tijd om die toxische vriendschap te beëindigen.
reciprocate | beantwoorden | Vriendschap werkt als beide kanten iets teruggeven.
solidarity | de solidariteit | We toonden solidariteit met onze vriend.
peer pressure | de groepsdruk | Tieners geven vaak toe aan groepsdruk.
inside joke | het binnenpretje | Het is een binnenpretje. Je had erbij moeten zijn.
heart-to-heart | het openhartige gesprek | We hadden gisteravond een lang openhartig gesprek.
socialize | sociale contacten onderhouden | Tijdens de examenperiode zie ik weinig mensen.
introvert | de introvert | Als introvert heb ik tijd alleen nodig om op te laden.
extrovert | de extravert | Extraverten krijgen energie van andere mensen.
mingle | zich onder de mensen begeven | Laten we ons onder de mensen begeven en nieuwe mensen ontmoeten.
icebreaker | de ijsbreker | We begonnen met een leuke ijsbreker.
bond | een band opbouwen | Samen reizen hielp ons een band op te bouwen.
confidant | de vertrouweling | Ze is sinds de middelbare school mijn vertrouwelinge.
platonic | platonisch | Hun relatie is puur platonisch.
fair-weather friend | de vriend in goede tijden | Een vriend in goede tijden verdwijnt als het moeilijk wordt.
ride or die | de vriend door dik en dun | Zij staat door dik en dun achter me.
wingman | de wingman | Wil jij vanavond mijn wingman zijn?
third wheel | het vijfde wiel aan de wagen | Ik voelde me het vijfde wiel aan de wagen op hun date.
FOMO | de FOMO; de angst om iets te missen | Door FOMO zeg ik ja tegen elk feest.
social battery | de sociale batterij | Mijn sociale batterij is leeg.
people-pleaser | de pleaser | Als pleaser kan ik geen nee zeggen.
passive-aggressive | passief-agressief | Haar passief-agressieve opmerkingen deden pijn.
gaslight | gaslighten | Hij probeerde me te gaslighten zodat ik aan mezelf ging twijfelen.
manipulative | manipulatief | Een manipulatieve vriend verdraait je woorden.
envious | afgunstig | Ik ben een beetje afgunstig op haar succes.
resentment | de wrok | Onuitgesproken wrok kan een vriendschap beëindigen.
grudge | de wrok | Hij koestert er nog steeds wrok over.
olive branch | de olijftak; het verzoeningsgebaar | Ze maakte na de ruzie een verzoeningsgebaar.
bury the hatchet | de strijdbijl begraven | Het is tijd om de strijdbijl te begraven.
clear the air | de lucht klaren; het uitpraten | We moeten praten en het uitpraten.
mutual respect | het wederzijds respect | Vriendschap is gebouwd op wederzijds respect.
emotional support | de emotionele steun | Goede vrienden bieden emotionele steun.
active listening | het actief luisteren | Door actief luisteren voelen mensen zich gehoord.
open up | zich openstellen | Het duurde maanden voordat hij zich openstelde.
put up with | verdragen; pikken | Ik pik zijn leugens niet langer.
look up to | opkijken naar | Ik kijk echt naar haar op.
see eye to eye | het met elkaar eens zijn | We zijn het niet altijd met elkaar eens.
on the same wavelength | op dezelfde golflengte | We zitten altijd op dezelfde golflengte.
loner | de eenling | Hij is een beetje een eenling.
social circle | de vriendenkring | Mijn vriendenkring werd kleiner na mijn verhuizing.
clique | de kliek | Kliekjes op de middelbare school kunnen wreed zijn.
affinity | de verwantschap; de klik | Ik voelde meteen een klik met haar.
long-distance friendship | de vriendschap op afstand | Videobellen houdt onze vriendschap op afstand levend.
loyalty | de trouw; de loyaliteit | Loyaliteit is belangrijker dan populariteit.
betray | verraden | Ik had nooit gedacht dat hij me zou verraden.
trustworthy | betrouwbaar | Zij is de betrouwbaarste persoon die ik ken.
social isolation | het sociaal isolement | Sociaal isolement is slecht voor je gezondheid.
loneliness | de eenzaamheid | Eenzaamheid treft mensen van alle leeftijden.
belonging | het erbij horen | Vrienden geven ons het gevoel erbij te horen.
reciprocity | de wederkerigheid | Vriendschap hangt af van wederkerigheid.
vulnerability | de kwetsbaarheid | Kwetsbaarheid tonen bouwt vertrouwen op.
self-disclosure | de zelfonthulling | Iets over jezelf vertellen verdiept relaties.
people skills | de sociale vaardigheden | Ze heeft uitstekende sociale vaardigheden.
charisma | het charisma | Zijn charisma trekt mensen aan.
social anxiety | de sociale angst | Door sociale angst zijn feestjes stressvol voor hem.
rejection | de afwijzing | Angst voor afwijzing weerhoudt veel mensen ervan contact te zoeken.
exclusion | de uitsluiting | Uitsluiting uit de groep kwetste haar diep.
cyberbullying | het cyberpesten | Cyberpesten kan meedogenloos zijn.
catfish | de catfish; het nepprofiel | Hij besefte dat hij met een nepprofiel had gepraat.
parasocial relationship | de parasociale relatie | Fans kunnen een parasociale relatie met streamers opbouwen.
situationship | de situationship | Ze hebben een situationship, geen relatie.
breadcrumbing | het breadcrumbing | Met breadcrumbing houd je iemand aan het lijntje zonder je te binden.
love bombing | het love bombing | Love bombing is een veelgebruikte manipulatietactiek.
red flag | de rode vlag; het alarmsignaal | Jaloezie in het begin is een alarmsignaal.
green flag | het groene licht; het goede teken | Respect voor je grenzen is een goed teken.
emotional availability | de emotionele beschikbaarheid | Emotionele beschikbaarheid is essentieel in hechte vriendschappen.
codependent | codependent; afhankelijk | Hun vriendschap was ongezond afhankelijk geworden.
enabler | degene die slecht gedrag in stand houdt | Houd slechte gewoontes van anderen niet in stand.
backhanded compliment | het dubbelzinnige compliment | "Je ziet er goed uit voor je leeftijd" is een dubbelzinnig compliment.
white lie | het leugentje om bestwil | Ik vertelde een leugentje om bestwil om haar te sparen.
diplomacy | de diplomatie | Er was wat diplomatie nodig om de ruzie bij te leggen.
discretion | de discretie | Ik vertrouw volledig op haar discretie.
benefit of the doubt | het voordeel van de twijfel | Geef hem het voordeel van de twijfel.
common ground | de gemeenschappelijke basis | Ondanks onze verschillen vonden we een gemeenschappelijke basis.
shared values | de gedeelde waarden | Blijvende vriendschappen zijn gebouwd op gedeelde waarden.
networking event | het netwerkevenement | Ik heb haar op een netwerkevenement ontmoet.
mentor | de mentor | Mijn mentor werd een goede vriend.
accountability partner | de stok achter de deur | Mijn sportmaatje is de stok achter de deur om naar de sportschool te gaan.
cheerleader | de grootste supporter | Zij is altijd mijn grootste supporter geweest.
sounding board | het klankbord | Hij is een prima klankbord voor mijn ideeën.
thick as thieves | dikke maatjes | Die twee zijn dikke maatjes.
go back a long way | elkaar al heel lang kennen | We kennen elkaar al heel lang.
through thick and thin | door dik en dun | Ze stond door dik en dun achter me.
a shoulder to cry on | een schouder om op uit te huilen | Bedankt dat je een schouder was om op uit te huilen.
fall out | ruzie krijgen | Krijg geen ruzie over geld.
stab someone in the back | iemand een mes in de rug steken | Een echte vriend zou iemand nooit een mes in de rug steken.
lie to my face | recht in mijn gezicht liegen | Hoe kon je zo recht in mijn gezicht liegen?
bend over backwards | zich in allerlei bochten wringen | Ze zou zich in allerlei bochten wringen om me te helpen.
give someone the cold shoulder | iemand negeren; iemand de rug toekeren | Het is onbeleefd om iemand te negeren.
a friend of a friend | een vriend van een vriend | Ik heb hem via een vriend van een vriend leren kennen.
mend fences | de banden herstellen | Het is tijd om de banden te herstellen.
read me like a book | me lezen als een open boek | Mijn beste vriendin leest me als een open boek.
let the cat out of the bag | de kat uit de zak laten; verklappen | Wie heeft het verklapt?
come clean | opbiechten | Ik moet iets opbiechten: ik heb je koptelefoon kapotgemaakt.
old friends are the best friends | oude vrienden zijn de beste vrienden | Oude vrienden zijn de beste vrienden.
bros before hoes | vrienden gaan voor | Hij zegde zijn date af om me te helpen verhuizen. "Vrienden gaan voor," zei hij.
leave it at that | het erbij laten | We zijn het niet eens, dus laten we het erbij laten.
kiss of death | de doodsteek | Die baan aannemen was de doodsteek voor zijn carrière.
dog days | de hondsdagen | De hondsdagen zijn de warmste tijd van het jaar.
hot air | de loze praat | Zijn beloftes zijn gewoon loze praat.
an air of | een air van | Hij kwam binnen met een air van zelfvertrouwen.
`,
  phrases: `
I didn't mean to step on your toes. | Het was niet mijn bedoeling je op je tenen te trappen.
Let's agree to disagree. | Laten we het erover eens zijn dat we het oneens zijn.
You can count on me. | Je kunt op me rekenen.
Making friends as an adult is surprisingly hard. | Als volwassene vrienden maken is verrassend moeilijk.
Friendships need time and effort to maintain. | Vriendschappen vragen tijd en moeite om te onderhouden.
Some friendships naturally run their course. | Sommige vriendschappen lopen vanzelf af.
It's okay to outgrow certain friendships. | Het is oké om uit bepaalde vriendschappen te groeien.
We've drifted apart, but there's no bad blood. | We zijn uit elkaar gegroeid, maar er is geen kwaad bloed.
I can pick up where I left off with my oldest friends. | Met mijn oudste vrienden pak ik de draad zo weer op.
True friends tell you what you need to hear, not what you want to hear. | Echte vrienden vertellen je wat je moet horen, niet wat je wilt horen.
I value honesty above all in a friendship. | In een vriendschap waardeer ik eerlijkheid boven alles.
Trust takes years to build and seconds to break. | Vertrouwen kost jaren om op te bouwen en seconden om te breken.
I felt betrayed when she shared my secret. | Ik voelde me verraden toen ze mijn geheim doorvertelde.
It took a long time to rebuild our friendship. | Het duurde lang om onze vriendschap weer op te bouwen.
Holding a grudge only hurts you in the end. | Wrok koesteren doet uiteindelijk alleen jezelf pijn.
I've learned to let go of friendships that drain me. | Ik heb geleerd vriendschappen los te laten die me leegzuigen.
A toxic friend can do real damage to your self-esteem. | Een toxische vriend kan je zelfvertrouwen echt beschadigen.
Reciprocity is the backbone of any friendship. | Wederkerigheid is de ruggengraat van elke vriendschap.
I always feel like I'm the one reaching out. | Ik heb altijd het gevoel dat ik degene ben die contact zoekt.
Quality matters far more than the number of friends you have. | Kwaliteit is veel belangrijker dan het aantal vrienden dat je hebt.
Online connections can't fully replace face-to-face contact. | Online contacten kunnen persoonlijk contact niet volledig vervangen.
Loneliness has been described as an epidemic. | Eenzaamheid is wel een epidemie genoemd.
Social isolation is as harmful as smoking. | Sociaal isolement is net zo schadelijk als roken.
Strong social ties are linked to longer, healthier lives. | Sterke sociale banden hangen samen met een langer, gezonder leven.
Men often find it harder to open up to friends. | Mannen vinden het vaak moeilijker om zich open te stellen voor vrienden.
Vulnerability is what deepens a friendship. | Kwetsbaarheid is wat een vriendschap verdiept.
Small talk serves a social purpose, even if it feels trivial. | Smalltalk heeft een sociale functie, ook al voelt het onbelangrijk.
I find large gatherings draining as an introvert. | Als introvert vind ik grote bijeenkomsten uitputtend.
I need time alone to recharge after socializing. | Na sociale contacten heb ik tijd alleen nodig om op te laden.
Extroverts tend to get energy from being around people. | Extraverten krijgen meestal energie van andere mensen.
I'd rather have a deep conversation with one person than chat with ten. | Ik heb liever een diep gesprek met één persoon dan dat ik met tien mensen klets.
She has a knack for putting people at ease. | Ze heeft er een talent voor om mensen op hun gemak te stellen.
He's the glue that holds our group together. | Hij is de lijm die onze groep bij elkaar houdt.
Every friend group has its own inside jokes. | Elke vriendengroep heeft zijn eigen binnenpretjes.
I felt left out when they made plans without me. | Ik voelde me buitengesloten toen ze plannen maakten zonder mij.
Group chats can create unspoken pressure to respond. | Groepschats kunnen een onuitgesproken druk geven om te reageren.
Leaving someone on read can feel like a snub. | Iemand op gelezen laten staan kan als een belediging voelen.
Tone is easily misread in text messages. | In tekstberichten wordt de toon makkelijk verkeerd begrepen.
It's better to have difficult conversations in person. | Moeilijke gesprekken kun je beter persoonlijk voeren.
I tried to give constructive feedback without sounding critical. | Ik probeerde opbouwende feedback te geven zonder kritisch te klinken.
I bit my tongue to avoid an argument. | Ik beet op mijn tong om ruzie te voorkomen.
We agreed to disagree. | We zijn het erover eens geworden dat we het oneens zijn.
Politics is best avoided at the dinner table. | Politiek kun je aan tafel beter vermijden.
Friends with different views can broaden your perspective. | Vrienden met andere opvattingen kunnen je blik verruimen.
It's hard to stay friends when your values diverge. | Het is moeilijk om vrienden te blijven als je waarden uiteenlopen.
Mixing money and friendship is risky. | Geld en vriendschap mengen is riskant.
Never lend more than you can afford to lose. | Leen nooit meer uit dan je kunt missen.
Going into business with friends can strain the relationship. | Met vrienden een bedrijf beginnen kan de relatie onder druk zetten.
Workplace friendships can blur professional boundaries. | Vriendschappen op het werk kunnen professionele grenzen vervagen.
Friendships often change after people have children. | Vriendschappen veranderen vaak als mensen kinderen krijgen.
Life stages shape who we spend our time with. | Levensfasen bepalen met wie we onze tijd doorbrengen.
Long-distance friendships take extra effort. | Vriendschappen op afstand vragen extra moeite.
We make a point of meeting up once a year. | We zorgen ervoor dat we elkaar één keer per jaar zien.
Reunions bring back a flood of memories. | Reünies brengen een stroom herinneringen terug.
Nostalgia can make old friendships seem better than they were. | Door nostalgie lijken oude vriendschappen beter dan ze waren.
Friendships formed in adversity tend to last. | Vriendschappen die in moeilijke tijden ontstaan, zijn vaak blijvend.
Shared experiences create lasting bonds. | Gedeelde ervaringen scheppen blijvende banden.
I met some of my closest friends while traveling. | Ik heb een paar van mijn beste vrienden tijdens het reizen ontmoet.
Joining a club is a great way to meet like-minded people. | Lid worden van een club is een prima manier om gelijkgestemden te ontmoeten.
Volunteering connects you with people who share your values. | Vrijwilligerswerk brengt je in contact met mensen die je waarden delen.
Apps for making friends are becoming more popular. | Apps om vrienden te maken worden steeds populairder.
It takes about fifty hours to go from acquaintance to friend. | Het kost ongeveer vijftig uur om van kennis vriend te worden.
Friendship is one of the most underrated sources of happiness. | Vriendschap is een van de meest onderschatte bronnen van geluk.
Romantic relationships often get more attention than friendships. | Liefdesrelaties krijgen vaak meer aandacht dan vriendschappen.
Good friends celebrate your successes without envy. | Goede vrienden vieren je successen zonder afgunst.
Jealousy can quietly poison a friendship. | Jaloezie kan een vriendschap ongemerkt vergiftigen.
Social media makes it easy to compare ourselves to others. | Sociale media maken het makkelijk om ons met anderen te vergelijken.
Everyone's highlight reel looks better than your daily life. | De hoogtepunten van anderen zien er altijd beter uit dan je dagelijks leven.
I've muted a few people for my own peace of mind. | Ik heb een paar mensen gedempt voor mijn eigen gemoedsrust.
Ghosting is a cowardly way to end a relationship. | Ghosten is een laffe manier om een relatie te beëindigen.
I'd rather someone be upfront with me. | Ik heb liever dat iemand eerlijk tegen me is.
I tend to people-please, which isn't always healthy. | Ik heb de neiging iedereen te pleasen, en dat is niet altijd gezond.
Saying no is a skill worth learning. | Nee zeggen is een vaardigheid die het leren waard is.
Good boundaries make for better friendships. | Goede grenzen zorgen voor betere vriendschappen.
Active listening shows people you genuinely care. | Actief luisteren laat mensen zien dat je echt om ze geeft.
Sometimes people just need to vent, not get advice. | Soms willen mensen gewoon hun hart luchten, geen advies krijgen.
Offering unsolicited advice can come across as condescending. | Ongevraagd advies geven kan neerbuigend overkomen.
A heartfelt apology can repair a lot of damage. | Een gemeende verontschuldiging kan veel schade herstellen.
I owe her an apology for what I said. | Ik ben haar excuses verschuldigd voor wat ik zei.
It takes courage to admit you were wrong. | Er is moed voor nodig om toe te geven dat je ongelijk had.
Forgiveness doesn't mean forgetting. | Vergeven betekent niet vergeten.
I gave him the benefit of the doubt. | Ik gaf hem het voordeel van de twijfel.
First impressions can be misleading. | Eerste indrukken kunnen misleidend zijn.
I misjudged her at first, but she turned out to be great. | Eerst schatte ik haar verkeerd in, maar ze bleek geweldig te zijn.
We bonded over our shared love of old films. | We vonden elkaar in onze gedeelde liefde voor oude films.
Banter is how we show affection. | Elkaar plagen is onze manier om genegenheid te tonen.
Teasing can cross the line if you're not careful. | Plagen kan over de grens gaan als je niet oppast.
Read the room before you make a joke. | Peil de sfeer voordat je een grap maakt.
Humor is a great way to defuse tension. | Humor is een prima manier om spanning te verminderen.
Cultural differences can lead to awkward misunderstandings. | Culturele verschillen kunnen tot ongemakkelijke misverstanden leiden.
Directness is valued in some cultures and seen as rude in others. | Directheid wordt in sommige culturen gewaardeerd en in andere als onbeleefd gezien.
I've had to learn the unwritten rules of socializing here. | Ik heb de ongeschreven regels van sociale omgang hier moeten leren.
Making friends in a new country can be isolating at first. | Vrienden maken in een nieuw land kan in het begin eenzaam zijn.
Expat friendships form quickly but can be fleeting. | Expatvriendschappen ontstaan snel, maar kunnen vluchtig zijn.
Language barriers make it hard to connect on a deeper level. | Taalbarrières maken het moeilijk om op een dieper niveau contact te maken.
Friends become our family when we're far from home. | Vrienden worden onze familie als we ver van huis zijn.
A good friend is someone you can be silent with. | Een goede vriend is iemand met wie je samen kunt zwijgen.
Friendship doesn't need constant contact to stay strong. | Vriendschap heeft geen constant contact nodig om sterk te blijven.
Show up for people when it matters most. | Wees er voor mensen wanneer het er het meest toe doet.
In the end, it's the people that make life meaningful. | Uiteindelijk zijn het de mensen die het leven zinvol maken.
Let's just leave it at that. | Laten we het daar maar bij laten.
I'd rather not talk about it. Let's leave it at that. | Ik praat er liever niet over. Laten we het erbij laten.
Accepting that job offer was the kiss of death for his career. | Die baan aannemen was de doodsteek voor zijn carrière.
The dog days of summer are the hottest time of the year. | De hondsdagen zijn de warmste tijd van het jaar.
Don't listen to him. It's all hot air. | Luister niet naar hem. Het is allemaal loze praat.
She has an air of elegance. | Ze heeft iets elegants over zich.
There's an air of mystery about him. | Er hangt een waas van mysterie om hem heen.
`,
});

addDutch("friends", {
  words: `
karma is real | karma bestaat echt | Hij drong voor en miste toen zijn bus. Karma bestaat echt.
what goes around comes around | wie kaatst, moet de bal verwachten | Hij loog tegen iedereen en nu vertrouwt niemand hem meer. Wie kaatst, moet de bal verwachten.
money is no object | geld speelt geen rol | Kies maar een restaurant. Geld speelt vanavond geen rol.
I'll get out of your hair | ik laat je met rust | Ik weet dat je het druk hebt, dus ik laat je met rust.
I'll let you go | ik zal je niet langer ophouden | Ik zal je niet langer ophouden. Ik hang op.
I'll leave you to it | ik laat je verder je gang gaan | Je hebt nog veel te doen, zie ik. Ik laat je verder je gang gaan.
don't be a stranger | laat nog eens van je horen | Leuk je weer te zien. Laat nog eens van je horen!
I've gotta bounce | ik moet ervandoor | Het wordt laat. Ik moet ervandoor.
let's call it a night | laten we er voor vandaag een punt achter zetten | Het was een lange dag. Laten we er voor vandaag een punt achter zetten.
we'll pick this up later | we gaan hier later mee verder | We hebben bijna geen tijd meer. We gaan hier later mee verder.
don't get up | blijf maar zitten | Bedankt voor de gastvrijheid. Blijf maar zitten, ik laat mezelf wel uit.
keep me posted | hou me op de hoogte | Laat me weten hoe het afloopt. Hou me op de hoogte!
duty calls | de plicht roept | Ik zou graag blijven, maar de plicht roept.
give me a shout | laat het me even weten | Als je iets nodig hebt, laat het me even weten.
that's a wrap | dat zit erop | We zijn helemaal klaar. Dat zit erop!
I'd better get going | ik moest maar eens gaan | Leuk om bij te praten, maar ik moest maar eens gaan.
take it easy | doe rustig aan | Tot volgende week. Doe rustig aan!
catch you on the flip side | tot de volgende keer | Ik moet nu gaan. Tot de volgende keer!
you're making me blush | je laat me blozen | "Wat ben je lief!" "Je laat me blozen!"
you're not so bad yourself | jij mag er zelf ook zijn | "Je bent zo'n geweldig mens." "Jij mag er zelf ook zijn."
I know, right | ja toch | "Wat ben je lief!" "Ja toch? Grapje!"
right back at you | insgelijks | "Je bent zo attent." "Insgelijks!"
flattery will get you everywhere | met vleien kom je overal | "Je ziet er geweldig uit vandaag!" "Met vleien kom je overal!"
`,
  phrases: `
I helped a stranger yesterday, and today I found twenty dollars. Karma is real! | Gisteren hielp ik een onbekende en vandaag vond ik twintig dollar. Karma bestaat echt!
He was rude to the waiter, and then he spilled coffee on his shirt. Karma is real. | Hij was onbeleefd tegen de ober en toen morste hij koffie op zijn shirt. Karma bestaat echt.
Be nice to people. Karma is real. | Wees aardig voor mensen. Karma bestaat echt.
She took credit for my work, and now her boss found out. What goes around comes around. | Ze ging met de eer van mijn werk strijken en nu weet haar baas het. Wie kaatst, moet de bal verwachten.
Don't worry about him. What goes around comes around. | Maak je om hem geen zorgen. Het komt vanzelf bij hem terug.
You were always there for your friends, and now they're there for you. What goes around comes around. | Jij stond altijd klaar voor je vrienden en nu staan zij voor jou klaar. Goed doen komt bij je terug.
If money were no object, I'd travel around the world. | Als geld geen rol speelde, zou ik de wereld rondreizen.
For his daughter's wedding, money is no object. | Voor de bruiloft van zijn dochter speelt geld geen rol.
Money is no object when it comes to her health. | Als het om haar gezondheid gaat, speelt geld geen rol.
They live as if money is no object. | Ze leven alsof geld geen rol speelt.
I know you're busy, so I'll get out of your hair. | Ik weet dat je het druk hebt, dus ik laat je met rust.
I won't keep you any longer. I'll let you go. | Ik zal je niet langer ophouden. Ik laat je gaan.
Looks like you have a lot to do. I'll leave you to it. | Je hebt nog veel te doen, zie ik. Ik laat je verder je gang gaan.
It was great seeing you again. Don't be a stranger! | Leuk je weer te zien. Laat nog eens van je horen!
It's getting late. I've gotta bounce. | Het wordt laat. Ik moet ervandoor.
We've had a long day. Let's call it a night. | Het was een lange dag. Laten we er voor vandaag een punt achter zetten.
We're running out of time. We'll pick this up later. | We hebben bijna geen tijd meer. We gaan hier later mee verder.
We can talk about this another time. | We kunnen het hier een andere keer over hebben.
Thanks for having me. Don't get up. I can see myself out. | Bedankt voor de gastvrijheid. Blijf maar zitten, ik laat mezelf wel uit.
Let me know what happens. Keep me posted! | Laat me weten hoe het afloopt. Hou me op de hoogte!
I'd love to stay, but duty calls. | Ik zou graag blijven, maar de plicht roept.
If you need anything, give me a shout. | Als je iets nodig hebt, laat het me even weten.
We've finished everything. That's a wrap! | We zijn helemaal klaar. Dat zit erop!
It's been great catching up, but I'd better get going. | Leuk om bij te praten, maar ik moest maar eens gaan.
See you next week. Take it easy! | Tot volgende week. Doe rustig aan!
I've gotta go now. Catch you on the flip side! | Ik moet nu gaan. Tot de volgende keer!
Stop it, you're making me blush! | Hou op, je laat me blozen!
Thanks! You're not so bad yourself. | Bedankt! Jij mag er zelf ook zijn.
I know, right? Just kidding! | Ja toch? Grapje!
"You're so thoughtful." "Right back at you!" | "Je bent zo attent." "Insgelijks!"
Flattery will get you everywhere! | Met vleien kom je overal!
`,
});

addDutch("friends", {
  words: `
give someone a hand | iemand een handje helpen | Kun je me even een handje helpen met deze dozen?
top-notch | eersteklas | Het eten hier is eersteklas.
go figure | snap jij het nog | Ze zegt dat ze een hekel heeft aan winkelen, maar ze is elk weekend in het winkelcentrum. Snap jij het nog?
chill out | rustig aan doen | Doe even rustig. Het is niet erg.
catch you later | tot later | Ik moet gaan. Tot later!
`,
  phrases: `
The interview is over. I think I'm home free now. | Het sollicitatiegesprek is voorbij. Ik denk dat het ergste achter de rug is.
You practiced so much. You're going to ace it! | Je hebt zo veel geoefend. Je gaat het fantastisch doen!
Could you give me a hand setting up the computer? | Kun je me een handje helpen met het instellen van de computer?
With your experience, the job is practically in the bag. | Met jouw ervaring is de baan zo goed als binnen.
We don't have much time, so let's cut to the chase. | We hebben niet veel tijd, dus laten we meteen ter zake komen.
Hang tight. Your order will be ready soon. | Even geduld. Uw bestelling is zo klaar.
The service at this hotel is top-notch. | De service in dit hotel is eersteklas.
He bought an expensive gym membership but never goes there. Go figure! | Hij nam een duur sportschoolabonnement, maar hij gaat er nooit heen. Snap jij het nog?
Chill out. We can figure this out together. | Doe even rustig. We lossen dit samen op.
I'm heading to lunch. Catch you later! | Ik ga lunchen. Tot later!
Stop beating around the bush and tell me what happened. | Draai er niet omheen en vertel me wat er is gebeurd.
Don't worry about the test. It's easy peasy! | Maak je geen zorgen over de toets. Het is een eitje!
`,
});

addDutch("friends", {
  words: `
get cold feet | koudwatervrees krijgen | We hadden kaartjes voor de bungeejump gekocht, maar Tom kreeg koudwatervrees.
`,
  phrases: `
I'm starting to get cold feet about moving abroad. | Ik begin koudwatervrees te krijgen over de verhuizing naar het buitenland.
Don't get cold feet now. You've wanted this for years! | Krijg nu geen koudwatervrees. Je wilt dit al jaren!
He got cold feet and didn't show up to the audition. | Hij kreeg koudwatervrees en kwam niet opdagen bij de auditie.
It's normal to get cold feet before a big change. | Het is normaal om koudwatervrees te krijgen voor een grote verandering.
`,
});

addDutch("friends", {
  words: `
feel blue | zich somber voelen | Op regenachtige zondagen voel ik me altijd somber.
once in a blue moon | zelden of nooit | Mijn oom komt zelden of nooit bij ons langs.
blue blood | het blauwe bloed | Haar familie heeft al eeuwen blauw bloed.
in the red | rood staan | Mijn bankrekening staat weer rood.
in the black | winst maken | Na twee zware jaren maakt het café eindelijk winst.
see red | rood zien van woede | Ik zie rood van woede als mensen voordringen.
green | groen, onervaren | De nieuwe stagiair is nog een beetje groen.
green with envy | groen van jaloezie | Door je foto's uit Japan werd ik groen van jaloezie.
green-eyed monster | de jaloezie | Laat jaloezie jullie vriendschap niet kapotmaken.
`,
  phrases: `
I tend to feel blue when the weather is gloomy. | Als het somber weer is, voel ik me vaak neerslachtig.
We eat out once in a blue moon. | We gaan zelden uit eten.
He called me out of the blue after ten years. | Na tien jaar belde hij me ineens op.
She comes from a blue-blooded family. | Ze komt uit een adellijke familie.
The restaurant has been in the red for months. | Het restaurant draait al maanden verlies.
She saw red when she discovered the truth. | Ze zag rood van woede toen ze de waarheid ontdekte.
We had to deal with a lot of red tape to get the permit. | We kregen te maken met veel bureaucratie om de vergunning te krijgen.
He's still green when it comes to managing a team. | Als het om leidinggeven gaat, is hij nog groen.
He was green with envy when he heard about their vacation. | Hij werd groen van jaloezie toen hij over hun vakantie hoorde.
She got a little jealous when she saw her friend's new car. | Ze werd een beetje jaloers toen ze de nieuwe auto van haar vriendin zag.
`,
});

addDutch("friends", {
  words: `
holy moly | jeetje | Jeetje, kijk eens hoe groot die pizza is!
you do you | doe wat jij wilt | Ananas op pizza? Nou ja, doe wat jij wilt.
willy-nilly | lukraak | Je kunt niet zomaar lukraak geld uitgeven.
get off my back | laat me met rust | Ik zei dat ik het later doe. Laat me met rust!
you're in for a treat | je gaat genieten | Wacht maar tot je de dumplings van mijn moeder proeft. Je gaat genieten.
face the music | de gevolgen onder ogen zien | Hij heeft de hele week gespijbeld en nu moet hij de gevolgen onder ogen zien.
long time no see | lang niet gezien | Lang niet gezien! Je ziet er goed uit.
I'm in | ik doe mee | "Pizza vanavond?" "Ik doe mee!"
`,
  phrases: `
Holy moly! I can't believe you won the lottery! | Jeetje! Ik kan niet geloven dat je de loterij hebt gewonnen!
This math problem is easy peasy. | Deze rekensom is een eitje.
I'm always on the go. I barely have time to relax. | Ik ben altijd in de weer. Ik heb nauwelijks tijd om te ontspannen.
If that makes you happy, you do you. | Als je daar blij van wordt, doe vooral wat jij wilt.
Don't make decisions willy-nilly. | Neem niet zomaar lukraak beslissingen.
"Can you hear me clearly?" "Five by five!" | "Kun je me goed horen?" "Luid en duidelijk!"
I'm busy right now. Get off my back and let me focus! | Ik heb het nu druk. Laat me met rust, dan kan ik me concentreren!
This restaurant's dessert is amazing. You're in for a treat! | Het dessert hier is geweldig. Je gaat genieten!
You made the mistake, so it's time to face the music. | Jij hebt de fout gemaakt, dus nu moet je de gevolgen dragen.
No matter what happens, I want you to be happy. | Wat er ook gebeurt, ik wil dat je gelukkig bent.
Long time no see! How have you been? | Lang niet gezien! Hoe gaat het met je?
"We're going hiking this weekend. Are you coming?" "I'm in!" | "We gaan dit weekend wandelen. Ga je mee?" "Ik doe mee!"
`,
});
