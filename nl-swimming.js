// 荷蘭文對照（Nederlands）：游泳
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
addDutch("swimming", {
  words: `
swim | zwemmen | Ik kan zwemmen.
pool | het zwembad | Laten we naar het zwembad gaan.
water | het water | Het water is koud.
swimsuit | het badpak | Neem je badpak mee.
swim trunks | de zwembroek | Hij is zijn zwembroek vergeten.
goggles | de zwembril | Zet je zwembril op.
swim cap | de badmuts | Je moet een badmuts dragen.
towel | de handdoek | Droog je af met een handdoek.
locker | het kluisje | Doe je tas in een kluisje.
locker room | de kleedkamer | De kleedkamer is daar.
shower | de douche | Douche voordat je gaat zwemmen.
deep | diep | Het water is hier diep.
shallow | ondiep | Blijf in het ondiepe gedeelte.
shallow end | het ondiepe gedeelte | Kinderen spelen in het ondiepe gedeelte.
deep end | het diepe gedeelte | Ga niet naar het diepe.
lifeguard | de badmeester | De badmeester let op.
kick | trappen | Trap met je benen.
float | drijven | Kun je op je rug drijven?
breathe | ademen | Adem uit onder water.
dive | duiken | Duik niet in het ondiepe gedeelte.
jump in | erin springen | Spring erin!
splash | spetteren | Spetter me niet nat!
wet | nat | Mijn haar is nat.
cold | koud | Het zwembad is koud vandaag.
warm | warm | Het water is warm.
lane | de baan | Zwem in deze baan.
lap | de baan; de lengte | Ik heb tien banen gezwommen.
wall | de kant; de wand | Houd je vast aan de kant.
ladder | het trapje | Klim eruit via het trapje.
kickboard | de zwemplank | Gebruik een zwemplank.
float ring | de zwemband | De baby heeft een zwemband.
armbands | de zwembandjes | Kinderen dragen zwembandjes.
beach | het strand | Laten we aan het strand zwemmen.
sea | de zee | De zee is rustig vandaag.
wave | de golf | De golven zijn hoog.
sand | het zand | Het zand is heet.
sunscreen | de zonnebrandcrème | Smeer zonnebrandcrème op.
sun | de zon | De zon is fel.
river | de rivier | Zwem niet in de rivier.
lake | het meer | We zwommen in het meer.
safe | veilig | Is het veilig om hier te zwemmen?
danger | het gevaar | Gevaar! Verboden te zwemmen.
no swimming | verboden te zwemmen | Op het bord staat "Verboden te zwemmen".
whistle | het fluitje | De badmeester blies op zijn fluitje.
help | help | Help!
lesson | de les | Ik zit op zwemles.
teacher | de leraar | Mijn zwemleraar is geduldig.
learn | leren | Ik leer zwemmen.
practice | oefenen | Oefen elke week.
fast | snel | Ze zwemt snel.
slow | langzaam | Ik zwem langzaam.
far | ver | Zwem niet te ver.
under water | onder water | Kun je je ogen onder water openen?
head | het hoofd | Doe je hoofd onder water.
arms | de armen | Beweeg je armen.
legs | de benen | Trap met gestrekte benen.
feet | de voeten | Strek je voeten.
hands | de handen | Maak een kommetje van je handen.
nose | de neus | Blaas bellen met je neus.
mouth | de mond | Houd je mond dicht onder water.
ears | de oren | Ik heb water in mijn oren.
eyes | de ogen | Mijn ogen prikken van het chloor.
bubbles | de bellen | Blaas bellen.
scared | bang | Ik ben bang voor diep water.
brave | dapper | Wees dapper!
tired | moe | Ik ben moe na het zwemmen.
hungry | hongerig | Van zwemmen krijg ik honger.
fun | leuk | Zwemmen is leuk.
summer | de zomer | Ik zwem elke zomer.
weekend | het weekend | Laten we dit weekend gaan zwemmen.
morning | de ochtend | 's Ochtends is het rustig in het zwembad.
open | open | Het zwembad is open tot negen uur.
closed | gesloten | Het zwembad is op maandag gesloten.
ticket | het kaartje | Koop een kaartje bij de balie.
slide | de glijbaan | Laten we van de glijbaan gaan!
water park | het waterpark | We gingen naar een waterpark.
hot tub | het bubbelbad | Ontspan in het bubbelbad.
sauna | de sauna | Na het zwemmen zit ik in de sauna.
fish | de vis | Ik zag een vis!
boat | de boot | Zwem weg van de boot.
snorkel | snorkelen | Ik wil snorkelen.
diving | het duiken | Duiken is spannend.
race | de wedstrijd | Laten we een wedstrijdje naar de kant doen!
win | winnen | Ik wil de wedstrijd winnen.
medal | de medaille | Ze won een medaille.
champion | de kampioen | Hij is zwemkampioen.
Olympics | de Olympische Spelen | Ik kijk naar het zwemmen op de Olympische Spelen.
freestyle | de vrije slag | Ik hou van de vrije slag.
backstroke | de rugslag | Rugslag is makkelijk voor mij.
breaststroke | de schoolslag | Mijn moeder zwemt schoolslag.
butterfly | de vlinderslag | Vlinderslag is heel moeilijk.
dog paddle | de hondjesslag | Mijn zoon kan de hondjesslag.
swimmer | de zwemmer | Ze is een sterke zwemster.
cramp | de kramp | Ik kreeg kramp in mijn been.
rest | rusten | Rust uit aan de kant.
dry | droog | Droog je af en kleed je aan.
hair dryer | de föhn | Gebruik de föhn.
flip-flops | de slippers | Draag slippers in de kleedkamer.
pool deck | de badrand | Niet rennen op de badrand.
noodle | de zwemslang | Kinderen spelen met een zwemslang.
`,
  phrases: `
Can you swim? | Kun jij zwemmen?
I can swim a little. | Ik kan een beetje zwemmen.
I can't swim yet. | Ik kan nog niet zwemmen.
I'm learning to swim. | Ik leer zwemmen.
Let's go swimming. | Laten we gaan zwemmen.
Let's go to the pool. | Laten we naar het zwembad gaan.
What time does the pool open? | Hoe laat gaat het zwembad open?
The pool opens at six. | Het zwembad gaat om zes uur open.
How much is a ticket? | Hoeveel kost een kaartje?
Where is the locker room? | Waar is de kleedkamer?
Where are the showers? | Waar zijn de douches?
Take a shower before you swim. | Douche voordat je gaat zwemmen.
Put on your swim cap. | Zet je badmuts op.
You must wear a swim cap. | Je moet een badmuts dragen.
I forgot my goggles. | Ik ben mijn zwembril vergeten.
Can I borrow your goggles? | Mag ik je zwembril lenen?
My goggles are leaking. | Mijn zwembril lekt.
The water is cold! | Het water is koud!
The water is warm. | Het water is warm.
Is the water deep? | Is het water diep?
Stay in the shallow end. | Blijf in het ondiepe gedeelte.
Don't go to the deep end. | Ga niet naar het diepe.
How deep is it here? | Hoe diep is het hier?
It's 1.2 meters deep. | Het is 1,2 meter diep.
I can touch the bottom. | Ik kan staan.
I can't touch the bottom. | Ik kan niet staan.
Hold on to the wall. | Houd je vast aan de kant.
Kick your legs. | Trap met je benen.
Move your arms. | Beweeg je armen.
Put your face in the water. | Doe je gezicht in het water.
Blow bubbles. | Blaas bellen.
Breathe out under water. | Adem uit onder water.
Turn your head to breathe. | Draai je hoofd om adem te halen.
Float on your back. | Drijf op je rug.
Relax. Don't panic. | Ontspan. Geen paniek.
I'm scared of the water. | Ik ben bang voor het water.
Don't worry. I'm here. | Maak je geen zorgen. Ik ben hier.
You're doing great! | Je doet het geweldig!
Use the kickboard. | Gebruik de zwemplank.
Swim to me! | Zwem naar mij!
You did it! | Het is je gelukt!
I swam across the pool! | Ik ben het zwembad overgezwommen!
No running! | Niet rennen!
Walk, don't run. The floor is wet. | Lopen, niet rennen. De vloer is nat.
No diving in the shallow end. | Niet duiken in het ondiepe gedeelte.
Don't push people into the pool. | Duw geen mensen in het zwembad.
Listen to the lifeguard. | Luister naar de badmeester.
The lifeguard blew the whistle. | De badmeester blies op zijn fluitje.
Everyone out of the pool! | Iedereen uit het water!
It's time to get out. | Het is tijd om eruit te gaan.
I swam ten laps today. | Ik heb vandaag tien banen gezwommen.
Which stroke do you like? | Welke zwemslag vind je leuk?
I like freestyle. | Ik hou van de vrije slag.
Breaststroke is easy for me. | Schoolslag is makkelijk voor mij.
Butterfly is very hard. | Vlinderslag is heel moeilijk.
Can you swim backstroke? | Kun jij rugslag zwemmen?
Let's race to the other side! | Laten we een wedstrijdje naar de overkant doen!
I won! | Ik heb gewonnen!
You're a fast swimmer. | Je bent een snelle zwemmer.
I'm slow, but I don't give up. | Ik ben langzaam, maar ik geef niet op.
I got water in my ears. | Ik heb water in mijn oren.
My eyes are red. | Mijn ogen zijn rood.
I swallowed some water. | Ik heb water binnengekregen.
I have a cramp! | Ik heb kramp!
Help! | Help!
Are you okay? | Gaat het?
Let's rest for a minute. | Laten we even een minuutje rusten.
I'm so hungry after swimming. | Ik heb zo'n honger na het zwemmen.
Dry yourself with a towel. | Droog je af met een handdoek.
Don't forget your flip-flops. | Vergeet je slippers niet.
Put your things in the locker. | Doe je spullen in het kluisje.
I lost my locker key. | Ik ben mijn kluissleutel kwijt.
Let's go to the beach. | Laten we naar het strand gaan.
Put on sunscreen. | Smeer zonnebrandcrème op.
The waves are big today. | De golven zijn hoog vandaag.
Don't swim too far out. | Zwem niet te ver de zee in.
Swim between the flags. | Zwem tussen de vlaggen.
The red flag means no swimming. | De rode vlag betekent: verboden te zwemmen.
Don't swim in the river. | Zwem niet in de rivier.
It's dangerous. | Het is gevaarlijk.
Always swim with a friend. | Zwem altijd met een vriend.
Wear a life jacket on the boat. | Draag een reddingsvest op de boot.
Let's go to the water park! | Laten we naar het waterpark gaan!
Let's go down the slide! | Laten we van de glijbaan gaan!
I want to try snorkeling. | Ik wil snorkelen proberen.
I saw lots of fish! | Ik zag heel veel vissen!
I take swimming lessons on Saturday. | Ik heb zwemles op zaterdag.
My swimming teacher is very kind. | Mijn zwemleraar is heel aardig.
Swimming is good exercise. | Zwemmen is goede lichaamsbeweging.
Swimming makes me feel relaxed. | Van zwemmen word ik ontspannen.
I swim every morning before work. | Ik zwem elke ochtend voor het werk.
I love swimming in summer. | Ik zwem heel graag in de zomer.
The pool is closed today. | Het zwembad is vandaag gesloten.
The pool is very crowded. | Het is heel druk in het zwembad.
Let's come early tomorrow. | Laten we morgen vroeg komen.
My hair is still wet. | Mijn haar is nog nat.
Where's the hair dryer? | Waar is de föhn?
That was fun! | Dat was leuk!
Let's swim again next week. | Laten we volgende week weer zwemmen.
I'm getting better at swimming. | Ik word beter in zwemmen.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("swimming", {
  words: `
stroke | de zwemslag | Welke zwemslag vind je het leukst?
front crawl | de borstcrawl | De borstcrawl is de snelste zwemslag.
individual medley | de wisselslag | Bij de wisselslag zwem je alle vier de slagen.
relay | de estafette | Ons team won de estafette.
flip turn | het salto-keerpunt | Oefen je salto-keerpunt.
open turn | het open keerpunt | Bij schoolslag gebruik je een open keerpunt.
push off | afzetten | Zet hard af tegen de kant.
streamline | de gestrekte houding | Houd een strakke gestrekte houding aan.
glide | glijden | Glijd na elke beenslag.
flutter kick | de crawlbeenslag | De vrije slag gebruikt een crawlbeenslag.
dolphin kick | de dolfijnslag | De dolfijnslag is krachtig.
frog kick | de schoolslagbeenslag | Schoolslag gebruikt een kikkerbeenslag.
bilateral breathing | de tweezijdige ademhaling | Tweezijdige ademhaling brengt je slag in balans.
body position | de lighouding | Een goede lighouding vermindert de weerstand.
rotation | de rotatie | Rotatie van het lichaam vergroot je reikwijdte.
pull buoy | de pullbuoy | Gebruik een pullbuoy voor armoefeningen.
fins | de zwemvliezen | Met zwemvliezen trap je sneller.
paddles | de handpeddels | Handpeddels bouwen kracht op.
center snorkel | de frontsnorkel | Met een frontsnorkel kun je je op je slag concentreren.
anti-fog | anticondens | Mijn zwembril heeft anticondensglazen.
nose clip | de neusklem | Gebruik een neusklem bij rugslag.
earplugs | de oordopjes | Oordopjes houden water buiten.
chlorine | het chloor | De chloorlucht is sterk.
lane rope | de baanlijn | Trek niet aan de baanlijn.
lane etiquette | de baanregels | Houd je aan de baanregels en zwem in een rondje.
fast lane | de snelle baan | De snelle baan is voor sterke zwemmers.
slow lane | de langzame baan | Ik zwem in de langzame baan.
circle swim | rondjes zwemmen | Zwem rondjes als je met z'n drieën een baan deelt.
set | de serie | De hoofdserie van vandaag is tien keer 100 meter.
interval | het interval | Zwem elke 100 meter op een interval van twee minuten.
pace clock | de tempoklok | Let op de tempoklok.
warm-up | de warming-up | Begin met een warming-up van 400 meter.
cool-down | de cooling-down | Eindig met een rustige cooling-down.
drill | de oefening | Deze oefening verbetert je catch.
technique | de techniek | Techniek is belangrijker dan kracht.
endurance | het uithoudingsvermogen | Zwemmen bouwt uithoudingsvermogen op.
lung capacity | de longinhoud | Zwemmen vergroot de longinhoud.
low-impact | gewrichtsvriendelijk | Zwemmen is een gewrichtsvriendelijke sport.
swim team | het zwemteam | Ik ben bij het zwemteam gegaan.
swim meet | de zwemwedstrijd | We hebben zaterdag een zwemwedstrijd.
heat | de serie | Ze won haar serie.
starting block | het startblok | Stap op het startblok.
false start | de valse start | Hij werd gediskwalificeerd voor een valse start.
disqualified | gediskwalificeerd | Ze werd gediskwalificeerd voor een ongeldig keerpunt.
touchpad | de aantikplaat | Tik bij de finish hard aan op de aantikplaat.
personal best | het persoonlijk record | Ik zwom een persoonlijk record.
50-meter pool | het 50 meterbad | Olympische nummers worden in een 50 meterbad gezwommen.
25-meter pool | het 25 meterbad | De meeste openbare zwembaden zijn 25 meterbaden.
open water | het open water | Zwemmen in open water is een heel andere uitdaging.
wetsuit | het wetsuit | Draag een wetsuit in koud water.
buoy | de boei | Zwem om de gele boei heen.
sighting | het oriënteren | Oefen het oriënteren in open water.
current | de stroming | De stroming is sterk vandaag.
rip current | de muistroom | Een muistroom kan je de zee in trekken.
jellyfish | de kwal | Pas op voor kwallen.
sunburn | de zonnebrand; de verbranding | Ik ben verbrand op het strand.
drowning | de verdrinking | Verdrinking kan binnen enkele seconden gebeuren.
CPR | de reanimatie | Alle badmeesters kunnen reanimeren.
life jacket | het reddingsvest | Draag een reddingsvest op de boot.
water safety | de waterveiligheid | Waterveiligheid moet vroeg worden aangeleerd.
swim test | de zwemtest | Slaag voor een zwemtest om in het diepe te mogen.
swimmer's ear | de zwemmersoor | Droog je oren goed af om zwemmersoor te voorkomen.
red eyes | de rode ogen | Van chloor krijg ik rode ogen.
dry skin | de droge huid | Door elke dag te zwemmen krijg ik een droge huid.
membership | het abonnement | Ik heb een zwemabonnement gekocht.
indoor pool | het binnenbad | Het binnenbad is verwarmd.
outdoor pool | het buitenbad | Het buitenbad sluit in de winter.
heated pool | het verwarmde zwembad | Een verwarmd zwembad is heerlijk in de winter.
lap swimming | het baantjeszwemmen | Baantjeszwemmen is van zes tot acht.
aqua aerobics | de aquarobics | Mijn oma doet aan aquarobics.
synchronized swimming | het synchroonzwemmen | Synchroonzwemmen heet nu artistiek zwemmen.
water polo | het waterpolo | Waterpolo is heel vermoeiend.
diving board | de duikplank | Spring van de duikplank.
platform | de toren | De 10 metertoren is eng.
triathlon | de triatlon | Een triatlon begint met zwemmen.
Sun Moon Lake swim | de overtocht van het Zon-Maanmeer | Elk jaar doen duizenden mensen mee aan de overtocht van het Zon-Maanmeer.
long distance | de lange afstand | Ik zwem liever lange afstanden.
sprint | de sprint | De 50 meter vrije slag is een sprint.
coach | de trainer | Mijn trainer heeft mijn slag verbeterd.
swim club | de zwemclub | Ik zwem bij een zwemclub in de buurt.
goggle tan | de zwembrilafdruk | Ik heb een bruine zwembrilafdruk.
swim bag | de zwemtas | Pak je zwemtas in.
chamois towel | de zeemdoek | Een zeemdoek droogt snel.
lifeguard chair | de badmeestersstoel | De badmeester zit in een hoge stoel.
no diving | niet duiken | Op het bord staat "Niet duiken".
rinse off | afspoelen | Spoel je af na het zwemmen.
tread water | watertrappelen | Kun je een minuut watertrappelen?
backfloat | op je rug drijven | Drijf op je rug als je moe wordt.
cannonball | het bommetje | Geen bommetjes in het zwembad!
stroke count | het aantal slagen | Tel het aantal slagen per baan.
length | de baan | Eén baan is 25 meter.
drag suit | het remzwempak | Sommige zwemmers trainen in een remzwempak.
kick set | de beenslagserie | We deden een lange beenslagserie.
pull set | de armslagserie | Bij de armslagserie gebruik je peddels.
catch-up drill | de inhaaloefening | De inhaaloefening verbetert de timing.
sculling | het wrikken | Door te wrikken voel je het water.
underwater | onder water | Houd je adem in onder water.
lifesaving | het reddend zwemmen | Ik heb een cursus reddend zwemmen gedaan.
pool rules | het zwembadreglement | Lees het zwembadreglement.
swim lesson | de zwemles | Mijn zwemles is op dinsdag.
sink or swim | zwemmen of verzuipen | Bij de nieuwe baan is het zwemmen of verzuipen.
dive in | erin duiken | Laten we erin duiken.
test the waters | het terrein verkennen | Verken het terrein voordat je je vastlegt.
in deep water | in de problemen | Hij zit in de problemen met de bank.
go with the flow | met de stroom meegaan | Ga gewoon met de stroom mee.
keep your head above water | het hoofd boven water houden | Het is moeilijk om het hoofd boven water te houden.
like a fish to water | als een vis in het water | Ze voelde zich meteen als een vis in het water.
make waves | ophef maken | Maak geen ophef op het werk.
dip your toe in | een teen in het water steken | Steek eerst even een teen in het water.
swim against the tide | tegen de stroom in zwemmen | Hij zwemt graag tegen de stroom in.
in the swim | op de hoogte | Ze is helemaal op de hoogte.
just keep swimming | gewoon doorzwemmen | Gewoon blijven zwemmen.
a big fish in a small pond | een grote vis in een kleine vijver | Hij is een grote vis in een kleine vijver.
fish out of water | een vis op het droge | Ik voelde me als een vis op het droge.
make a splash | furore maken | De nieuwe show gaat furore maken.
`,
  phrases: `
How many laps do you usually swim? | Hoeveel banen zwem je meestal?
I swim about two kilometers a session. | Ik zwem ongeveer twee kilometer per keer.
I'm working on my freestyle technique. | Ik werk aan mijn techniek op de vrije slag.
I can breathe on both sides now. | Ik kan nu aan beide kanten ademen.
Bilateral breathing keeps your stroke balanced. | Tweezijdig ademen houdt je slag in balans.
Keep your head down and your hips up. | Houd je hoofd omlaag en je heupen omhoog.
Your legs are sinking. | Je benen zakken weg.
Kick from your hips, not your knees. | Trap vanuit je heupen, niet vanuit je knieën.
Reach forward and glide. | Reik naar voren en glijd.
Rotate your body with each stroke. | Draai je lichaam mee bij elke slag.
Push off the wall in a streamline. | Zet af tegen de kant in een gestrekte houding.
I'm learning to do flip turns. | Ik leer salto-keerpunten maken.
Breaststroke needs a two-hand touch at the wall. | Bij schoolslag moet je met twee handen aantikken.
Which lane should I use? | Welke baan moet ik nemen?
This is the fast lane. | Dit is de snelle baan.
I'll swim in the slow lane. | Ik zwem in de langzame baan.
We're circle swimming in this lane. | In deze baan zwemmen we rondjes.
Keep to the right. | Houd rechts aan.
Can I share your lane? | Mag ik je baan delen?
Tap their feet if you want to pass. | Tik iemand op de voeten als je wilt inhalen.
Rest at the end of the lane, not in the middle. | Rust aan het einde van de baan, niet in het midden.
Today's main set is ten 100s. | De hoofdserie van vandaag is tien keer 100 meter.
Swim each one on a two-minute interval. | Zwem elke 100 meter op een interval van twee minuten.
Watch the pace clock. | Let op de tempoklok.
Start with a 400 warm-up. | Begin met een warming-up van 400 meter.
Finish with an easy cool-down. | Eindig met een rustige cooling-down.
Let's do a kick set with fins. | Laten we een beenslagserie met zwemvliezen doen.
Use a pull buoy to focus on your arms. | Gebruik een pullbuoy om je op je armen te concentreren.
Paddles build strength, but don't overuse them. | Peddels bouwen kracht op, maar gebruik ze niet te vaak.
This drill improves your catch. | Deze oefening verbetert je catch.
I joined a masters swim club. | Ik ben lid geworden van een mastersclub.
We train three mornings a week. | We trainen drie ochtenden per week.
The coach filmed my stroke underwater. | De trainer filmde mijn slag onder water.
I'm swimming in a meet next month. | Volgende maand zwem ik een wedstrijd.
Which events are you entered in? | Voor welke nummers ben je ingeschreven?
I'm swimming the 100 free and the 200 IM. | Ik zwem de 100 meter vrij en de 200 meter wisselslag.
I'm in heat three, lane five. | Ik zit in serie drie, baan vijf.
Step up onto the blocks. | Stap op de startblokken.
Take your mark. | Op uw plaatsen.
He was disqualified for a false start. | Hij werd gediskwalificeerd voor een valse start.
She was disqualified for an illegal turn. | Ze werd gediskwalificeerd voor een ongeldig keerpunt.
I swam a personal best! | Ik zwom een persoonlijk record!
I dropped two seconds. | Ik ben twee seconden sneller geworden.
Our relay team finished third. | Ons estafetteteam werd derde.
I swam the anchor leg. | Ik zwom de slotafstand.
Is this a 25-meter or a 50-meter pool? | Is dit een 25 meter- of een 50 meterbad?
The heated pool is open all year. | Het verwarmde zwembad is het hele jaar open.
The outdoor pool is closed in winter. | Het buitenbad is in de winter gesloten.
I bought a monthly pass. | Ik heb een maandabonnement gekocht.
The chlorine is really strong today. | Het chloor is vandaag echt sterk.
My skin gets dry from the chlorine. | Mijn huid wordt droog van het chloor.
Rinse off and use lotion after swimming. | Spoel je af en smeer je in na het zwemmen.
I think I have swimmer's ear. | Ik denk dat ik een zwemmersoor heb.
Dry your ears carefully after swimming. | Droog je oren zorgvuldig af na het zwemmen.
Anti-fog goggles make a big difference. | Een zwembril met anticondens maakt een groot verschil.
I'm training for the Sun Moon Lake swim. | Ik train voor de overtocht van het Zon-Maanmeer.
Open water is very different from the pool. | Open water is heel anders dan het zwembad.
There's no wall to rest on. | Er is geen kant om op uit te rusten.
Practice sighting every few strokes. | Oefen om de paar slagen het oriënteren.
Swim toward the yellow buoy. | Zwem naar de gele boei.
Stay close to the group. | Blijf dicht bij de groep.
Wear a bright swim cap so people can see you. | Draag een felgekleurde badmuts zodat mensen je kunnen zien.
Do I need a wetsuit? | Heb ik een wetsuit nodig?
The water temperature is 24 degrees. | De watertemperatuur is 24 graden.
Watch out for jellyfish. | Pas op voor kwallen.
The current is strong near the rocks. | Bij de rotsen is de stroming sterk.
If you get caught in a rip current, swim parallel to the shore. | Als je in een muistroom terechtkomt, zwem dan evenwijdig aan de kust.
Don't fight the current. | Vecht niet tegen de stroming.
Float and wave for help. | Blijf drijven en zwaai om hulp.
I'm doing my first triathlon this year. | Dit jaar doe ik mijn eerste triatlon.
The swim is the part I worry about most. | Over het zwemgedeelte maak ik me de meeste zorgen.
I took a lifesaving course. | Ik heb een cursus reddend zwemmen gedaan.
Lifeguards need to pass a strict test. | Badmeesters moeten voor een strenge test slagen.
Every child should learn to swim. | Elk kind zou moeten leren zwemmen.
Swimming is part of the school curriculum in Taiwan. | Zwemmen hoort in Taiwan bij het lesprogramma op school.
Can you tread water for two minutes? | Kun je twee minuten watertrappelen?
Swimming is easy on the joints. | Zwemmen is niet zwaar voor de gewrichten.
It's a great sport for people with back problems. | Het is een geweldige sport voor mensen met rugklachten.
My grandmother does aqua aerobics. | Mijn oma doet aan aquarobics.
I swim to clear my head. | Ik zwem om mijn hoofd leeg te maken.
Swimming burns a lot of calories. | Zwemmen verbrandt veel calorieën.
I'm always starving after practice. | Na de training heb ik altijd razende honger.
The pool is quieter early in the morning. | 's Ochtends vroeg is het rustiger in het zwembad.
Lap swimming is from six to eight. | Baantjeszwemmen is van zes tot acht.
Kids' lessons take up half the pool on weekends. | In het weekend nemen de kinderlessen het halve zwembad in beslag.
The pool is closed for maintenance. | Het zwembad is gesloten voor onderhoud.
Can I bring my own kickboard? | Mag ik mijn eigen zwemplank meenemen?
Please don't hang on the lane ropes. | Hang alsjeblieft niet aan de baanlijnen.
Swimmers need to keep their nails short. | Zwemmers moeten hun nagels kort houden.
I have a goggle tan from the summer. | Ik heb van de zomer een bruine zwembrilafdruk.
I can hold my breath for a whole length. | Ik kan een hele baan mijn adem inhouden.
Don't hold your breath too long. It's dangerous. | Houd je adem niet te lang in. Dat is gevaarlijk.
Swim at your own pace. | Zwem in je eigen tempo.
Consistency is the key to improving. | Regelmaat is de sleutel tot vooruitgang.
Technique matters more than strength. | Techniek is belangrijker dan kracht.
Good swimmers make it look effortless. | Goede zwemmers laten het moeiteloos lijken.
I've been swimming since I was five. | Ik zwem al sinds mijn vijfde.
Swimming is a skill for life. | Zwemmen is een vaardigheid voor het leven.
Could you check my stroke? | Kun je naar mijn slag kijken?
I'd like to join the intermediate group. | Ik wil graag bij de gevorderde groep.
`,
});

// ---------- 高級 Advanced ----------
addDutch("swimming", {
  words: `
catch | de catch; het aangrijpen | Met een sterke catch verplaats je meer water.
early vertical forearm | de vroege verticale onderarm | Een vroege verticale onderarm verbetert de catch.
high elbow | de hoge elleboog | Houd tijdens de trekfase een hoge elleboog.
pull phase | de trekfase | De trekfase levert de voortstuwing.
recovery phase | de herstelfase | Ontspan tijdens de herstelfase.
propulsion | de voortstuwing | Je beenslag zorgt voor extra voortstuwing.
drag | de weerstand | Een slechte lighouding vergroot de weerstand.
frontal drag | de frontale weerstand | Houd je hoofd omlaag om de frontale weerstand te verminderen.
hydrodynamics | de hydrodynamica | De hydrodynamica verklaart waarom een gestrekte houding belangrijk is.
buoyancy | het drijfvermogen | Lichaamsvet vergroot het drijfvermogen.
stroke rate | de slagfrequentie | Topsprinters hebben een hoge slagfrequentie.
distance per stroke | de afstand per slag | De afstand per slag toont de efficiëntie.
SWOLF | de SWOLF-score | Mijn SWOLF-score is deze maand verbeterd.
critical swim speed | de kritische zwemsnelheid | De kritische zwemsnelheid bepaalt je trainingstempo.
threshold pace | het drempeltempo | Houd het drempeltempo vast tijdens de hoofdserie.
aerobic capacity | het aerobe vermogen | Lange series bouwen aerobe capaciteit op.
lactate tolerance | de lactaattolerantie | Series voor lactaattolerantie bereiden je voor op de 200 meter.
taper | afbouwen | Zwemmers bouwen af voor grote wedstrijden.
shave down | onthalen | Zwemmers ontharen zich voor kampioenschappen.
tech suit | het wedstrijdpak | Een wedstrijdpak drukt je lichaam samen.
polyurethane suit | het polyurethaanpak | Polyurethaanpakken werden in 2010 verboden.
underwater dolphin kick | de onderwaterdolfijnslag | De onderwaterdolfijnslag wordt de vijfde zwemslag genoemd.
15-meter mark | de 15 metergrens | Je moet voor de 15 metergrens bovenkomen.
breakout | het bovenkomen | Hij komt heel snel boven.
reaction time | de reactietijd | Haar reactietijd op het startblok was 0,6 seconde.
relay exchange | de estafettewissel | Een snelle estafettewissel kan de race beslissen.
negative split | de negatieve split | Ze zwom een negatieve split op de 400 meter.
splits | de tussentijden | Zijn tussentijden waren heel gelijkmatig.
world record | het wereldrecord | Het wereldrecord sneuvelde vanavond.
Olympic trials | de olympische selectiewedstrijden | Ze kwalificeerde zich bij de olympische selectiewedstrijden.
qualifying standard | de limiet | Hij zwom binnen de limiet.
heats, semis and finals | series, halve finales en finales | De 100 meter heeft series, halve finales en finales.
lane assignment | de baanindeling | De baanindeling is gebaseerd op inschrijftijden.
anchor leg | de slotafstand | Ze zwom de slotafstand.
dryland training | de droogtraining | Droogtraining versterkt de romp.
core stability | de rompstabiliteit | Rompstabiliteit houdt je heupen omhoog.
shoulder mobility | de schoudermobiliteit | Zwemmers hebben een goede schoudermobiliteit nodig.
swimmer's shoulder | de zwemmersschouder | Overtraining kan een zwemmersschouder veroorzaken.
impingement | de inklemming | Schouderinklemming komt veel voor bij zwemmers.
overuse injury | de overbelastingsblessure | Een overbelastingsblessure komt door te veel kilometers.
yardage | het aantal kilometers | Topzwemmers maken enorm veel kilometers.
periodization | de periodisering | Periodisering bouwt toe naar het belangrijkste toernooi.
hypoxic training | de hypoxische training | Hypoxische training moet voorzichtig gebeuren.
shallow water blackout | de black-out onder water | Adem inhouden kan een black-out onder water veroorzaken.
hyperventilation | de hyperventilatie | Hyperventileer nooit voor het onderwaterzwemmen; hyperventilatie is gevaarlijk.
cold water shock | de koudeschok | Een koudeschok kan paniek veroorzaken.
hypothermia | de onderkoeling | Onderkoeling is een risico in open water.
acclimatize | wennen; acclimatiseren | Wen langzaam aan koud water.
marathon swimming | het marathonzwemmen | Marathonzwemmen gaat over 10 kilometer.
channel swim | de Kanaaloversteek | De oversteek van het Kanaal is legendarisch.
escort boat | de begeleidingsboot | Een begeleidingsboot volgt de zwemmer.
feeding stick | de voedingsstok | De trainer gebruikte een voedingsstok.
drafting | uit de luwte zwemmen | Achter anderen zwemmen bespaart energie.
navigation | de navigatie | Goede navigatie maakt je zwemafstand korter.
water temperature | de watertemperatuur | De watertemperatuur is 19 graden.
water quality | de waterkwaliteit | Wedstrijden kunnen worden afgelast door slechte waterkwaliteit.
E. coli | de E. coli | Door hoge E. coli-waarden ging het strand dicht.
drowning prevention | de verdrinkingspreventie | Verdrinkingspreventie redt jonge levens.
swim curriculum | het zwemonderwijs | Taiwanese scholen hebben zwemonderwijs.
self-rescue | de zelfredzaamheid | Kinderen leren zelfredzaamheid in het water.
float to live | drijven om te overleven | "Drijven om te overleven" leert mensen kalm te blijven.
rescue tube | de reddingsboei | De badmeester greep een reddingsboei.
spinal injury | het ruggenmergletsel | Je kunt ruggenmergletsel oplopen als je in ondiep water duikt.
anti-doping | de dopingbestrijding | Dopingcontroles zijn frequent in het zwemmen.
contamination | de besmetting | Ze gaven besmet voedsel de schuld van de positieve test.
biological passport | het biologisch paspoort | Het biologisch paspoort volgt de bloedwaarden.
federation | de bond | De bond selecteert het nationale team.
World Aquatics | World Aquatics | World Aquatics bepaalt de regels.
short course | de korte baan | Records op de korte baan zijn sneller.
long course | de lange baan | Olympische nummers worden op de lange baan gezwommen.
touch out | net eerder aantikken | Ze tikte 0,01 seconde eerder aan dan haar rivale.
dead heat | de dead heat | De race eindigde in een dead heat.
false start rule | de valse-startregel | De regel van één valse start is streng.
disqualification | de diskwalificatie | Een diskwalificatie maakte een einde aan zijn Olympische Spelen.
stroke judge | de slagrechter | De slagrechter lette op de keerpunten.
turn judge | de keerpuntrechter | De keerpuntrechter meldde een ongeldig keerpunt.
illegal kick | de ongeldige beenslag | Een ongeldige beenslag leidde tot diskwalificatie.
para swimming | het parazwemmen | Klassen in het parazwemmen zijn gebaseerd op de beperking.
classification | de classificatie | Classificatie zorgt voor eerlijke competitie.
inclusive | inclusief | Het zwembad organiseert inclusieve zwemuren.
aquatic therapy | de aquatherapie | Aquatherapie helpt bij revalidatie.
hydrotherapy | de hydrotherapie | Hydrotherapie verlicht gewrichtspijn.
masters swimming | het masterszwemmen | Masterszwemmen is voor volwassenen van alle leeftijden.
lifelong sport | de sport voor het leven | Zwemmen is een sport voor het leven.
pool maintenance | het zwembadonderhoud | Door onderhoud is het zwembad een week dicht.
water chemistry | de waterbehandeling | De waterbehandeling houdt het zwembad veilig.
public pool | het openbare zwembad | Het openbare zwembad is goedkoop.
accessibility | de toegankelijkheid | Het zwembad heeft een tillift voor de toegankelijkheid.
carbon footprint | de CO2-voetafdruk | Verwarmde zwembaden hebben een grote CO2-voetafdruk.
energy cost | de energiekosten | Door stijgende energiekosten gingen sommige zwembaden dicht.
kick tempo | het beenslagtempo | Het beenslagtempo verandert met de wedstrijdafstand.
six-beat kick | de zesslagsbeenslag | Sprinters gebruiken zes beenslagen per armcyclus.
two-beat kick | de tweeslagsbeenslag | Langeafstandszwemmers gebruiken twee beenslagen per armcyclus.
glide phase | de glijfase | Maak de glijfase korter bij sprints.
hip rotation | de heuprotatie | Heuprotatie stuwt de slag aan.
head position | de hoofdpositie | De hoofdpositie beïnvloedt je heupen.
pacing | de tempoverdeling | De tempoverdeling op de 400 meter is een kunst.
start reaction | de startreactie | Haar startreactie is de snelste van het veld.
track start | de trackstart | De meeste zwemmers gebruiken een trackstart.
backstroke ledge | de rugslagsteun | De rugslagsteun voorkomt uitglijden.
jump in at the deep end | in het diepe springen | Soms moet je in het diepe springen.
out of your depth | boven je macht | Maak je geen zorgen als het boven je macht voelt.
go off the deep end | door het lint gaan | Ga niet door het lint om een kleine fout.
thrown in at the deep end | in het diepe gegooid | Nieuwe leraren worden vaak in het diepe gegooid.
come up for air | op adem komen | Ik ben de hele week niet op adem gekomen.
the tide is turning | het tij keert | Het tij keert in ons voordeel.
a sea change | een ommekeer | Er is een ommekeer in de houding gekomen.
smooth sailing | een makkie | Vanaf hier is het een makkie.
plenty of fish in the sea | genoeg andere vissen in de zee | Er zijn genoeg andere vissen in de zee.
the tip of the iceberg | het topje van de ijsberg | Dit is het topje van de ijsberg.
make a clean sweep | alles winnen | Ze hoopt alle gouden medailles te winnen.
like water off a duck's back | het glijdt van je af | Kritiek glijdt van haar af.
swim with the sharks | met de haaien zwemmen | In het bedrijfsleven zwem je met de haaien.
a drop in the ocean | een druppel op een gloeiende plaat | Het is een druppel op een gloeiende plaat.
`,
  phrases: `
A strong catch is the foundation of an efficient stroke. | Een sterke catch is de basis van een efficiënte slag.
Focus on an early vertical forearm during the catch. | Concentreer je op een vroege verticale onderarm tijdens de catch.
Keep a high elbow so you push water backward, not downward. | Houd een hoge elleboog zodat je het water naar achteren duwt, niet naar beneden.
Most of your propulsion comes from the pull. | De meeste voortstuwing komt uit de armslag.
Drag increases with the square of your speed. | De weerstand neemt toe met het kwadraat van je snelheid.
Reducing drag is often easier than adding power. | De weerstand verminderen is vaak makkelijker dan meer kracht zetten.
Lifting your head to breathe drops your hips. | Als je je hoofd optilt om te ademen, zakken je heupen.
A neutral head position keeps your body aligned. | Een neutrale hoofdpositie houdt je lichaam op één lijn.
Hip-driven rotation is more efficient than shoulder-driven rotation. | Rotatie vanuit de heupen is efficiënter dan rotatie vanuit de schouders.
Distance swimmers often use a two-beat kick to save energy. | Langeafstandszwemmers gebruiken vaak twee beenslagen per cyclus om energie te sparen.
Sprinters rely on a six-beat kick for maximum speed. | Sprinters vertrouwen op zes beenslagen per cyclus voor maximale snelheid.
Stroke rate and distance per stroke must be balanced. | Slagfrequentie en afstand per slag moeten in balans zijn.
Spinning your arms without a good catch wastes energy. | Met je armen draaien zonder goede catch kost onnodig energie.
Track your SWOLF to measure efficiency. | Houd je SWOLF-score bij om je efficiëntie te meten.
Critical swim speed helps you set training paces. | De kritische zwemsnelheid helpt je trainingstempo's te bepalen.
Threshold sets build the engine for the 400 and 1500. | Drempelseries bouwen de motor voor de 400 en 1500 meter.
Lactate tolerance work prepares you for the pain of the 200. | Training op lactaattolerantie bereidt je voor op de pijn van de 200 meter.
Underwater dolphin kicks are often called the fifth stroke. | De onderwaterdolfijnslag wordt vaak de vijfde zwemslag genoemd.
You must surface before the 15-meter mark. | Je moet voor de 15 metergrens bovenkomen.
A fast breakout carries your speed into the stroke. | Door snel boven te komen neem je je snelheid mee in de slag.
Races are often won on the starts and turns. | Races worden vaak gewonnen bij de starts en keerpunten.
A great relay exchange can be worth half a second. | Een geweldige estafettewissel kan een halve seconde opleveren.
She swam a perfectly judged negative split. | Ze zwom een perfect ingedeelde negatieve split.
Going out too fast in the 200 is a classic mistake. | Te snel van start gaan op de 200 meter is een klassieke fout.
Swimmers taper for two or three weeks before championships. | Zwemmers bouwen twee of drie weken voor kampioenschappen af.
Shaving down reduces drag and sharpens your feel for the water. | Ontharen vermindert de weerstand en verscherpt je watergevoel.
Tech suits compress the body and improve body position. | Wedstrijdpakken drukken het lichaam samen en verbeteren de lighouding.
The polyurethane suits of 2009 rewrote the record books. | De polyurethaanpakken van 2009 herschreven de recordboeken.
Those suits were banned because they distorted competition. | Die pakken werden verboden omdat ze de competitie vertekenden.
Dryland training builds the core strength swimmers need. | Droogtraining bouwt de rompkracht op die zwemmers nodig hebben.
Shoulder mobility is essential for a long swimming career. | Schoudermobiliteit is essentieel voor een lange zwemcarrière.
Swimmer's shoulder comes from overuse and poor technique. | Een zwemmersschouder ontstaat door overbelasting en een slechte techniek.
Huge yardage was once the only path to success. | Enorm veel kilometers maken was ooit de enige weg naar succes.
Today coaches balance volume with quality and recovery. | Tegenwoordig zoeken trainers een balans tussen volume, kwaliteit en herstel.
Hypoxic training must always be supervised. | Hypoxische training moet altijd onder toezicht gebeuren.
Breath-holding games can lead to shallow water blackout. | Spelletjes met adem inhouden kunnen leiden tot een black-out onder water.
Never hyperventilate before swimming underwater. | Hyperventileer nooit voordat je onder water zwemt.
Cold water shock can cause involuntary gasping. | Een koudeschok kan onwillekeurig naar adem happen veroorzaken.
Acclimatize gradually before cold open water swims. | Wen geleidelijk aan het water voor koude zwemtochten in open water.
Hypothermia can set in faster than people expect. | Onderkoeling kan sneller intreden dan mensen verwachten.
Marathon swimming is as much mental as physical. | Marathonzwemmen is net zo goed mentaal als fysiek.
Channel swimmers are fed from an escort boat. | Kanaalzwemmers krijgen eten vanaf een begeleidingsboot.
Navigation can add hundreds of meters to an open water swim. | Slechte navigatie kan honderden meters toevoegen aan een zwemtocht in open water.
Drafting in open water can save significant energy. | In open water achter anderen zwemmen kan veel energie besparen.
Water quality concerns have disrupted open water events. | Zorgen over de waterkwaliteit hebben wedstrijden in open water verstoord.
High bacteria levels forced organizers to cancel training sessions. | Door hoge bacteriewaarden moesten organisatoren trainingen afgelasten.
Drowning is a leading cause of death for young children. | Verdrinking is een belangrijke doodsoorzaak bij jonge kinderen.
Most drownings are silent; there's rarely splashing or shouting. | De meeste verdrinkingen gaan geruisloos; er wordt zelden gespetterd of geroepen.
Drowning prevention starts with teaching children to swim. | Verdrinkingspreventie begint met kinderen leren zwemmen.
Self-rescue skills are as important as stroke technique. | Zelfredzaamheid in het water is net zo belangrijk als zwemtechniek.
"Float to live" teaches people to stay calm and breathe. | "Drijven om te overleven" leert mensen kalm te blijven en te ademen.
Never jump in to save someone unless you're trained. | Spring nooit in het water om iemand te redden als je daar niet voor getraind bent.
Reach or throw, don't go. | Reik of gooi, maar ga niet zelf.
Diving into shallow water is a major cause of spinal injuries. | Duiken in ondiep water is een belangrijke oorzaak van ruggenmergletsel.
Anti-doping rules in swimming are among the strictest in sport. | De antidopingregels in het zwemmen behoren tot de strengste in de sport.
Contamination cases have caused heated debate. | Zaken over besmetting hebben tot verhitte discussies geleid.
The biological passport detects suspicious changes in blood values. | Het biologisch paspoort spoort verdachte veranderingen in bloedwaarden op.
Short course and long course records are kept separately. | Records op de korte en de lange baan worden apart bijgehouden.
Races can be decided by a hundredth of a second. | Races kunnen beslist worden door een honderdste van een seconde.
A touchpad measures the finish to the hundredth. | Een aantikplaat meet de finish tot op een honderdste.
Dead heats are rare but do happen. | Een dead heat is zeldzaam, maar komt voor.
The one-start rule leaves no room for error. | De regel van één start laat geen ruimte voor fouten.
Stroke judges watch every kick and every turn. | Slagrechters letten op elke beenslag en elk keerpunt.
Para swimmers are grouped by classification to ensure fair competition. | Parazwemmers worden op classificatie ingedeeld om de competitie eerlijk te houden.
Aquatic therapy helps patients recover from injury. | Aquatherapie helpt patiënten herstellen van blessures.
Hydrotherapy eases arthritis pain. | Hydrotherapie verlicht artritispijn.
Masters swimmers prove that it's never too late. | Masterszwemmers bewijzen dat het nooit te laat is.
Swimming is one of the few sports you can do for a lifetime. | Zwemmen is een van de weinige sporten die je je hele leven kunt doen.
Heated pools have a large energy footprint. | Verwarmde zwembaden hebben een grote energievoetafdruk.
Rising energy costs have forced some public pools to close. | Door stijgende energiekosten moesten sommige openbare zwembaden sluiten.
Access to pools is unequal across neighborhoods. | De toegang tot zwembaden is ongelijk verdeeld over wijken.
Public pools are vital community spaces. | Openbare zwembaden zijn belangrijke ontmoetingsplekken.
Good water chemistry protects both swimmers and the pool. | Een goede waterbehandeling beschermt zowel de zwemmers als het zwembad.
Many swimmers develop asthma-like symptoms from chlorine by-products. | Veel zwemmers krijgen astma-achtige klachten van chloorbijproducten.
Ventilation in indoor pools affects air quality. | De ventilatie in binnenbaden beïnvloedt de luchtkwaliteit.
The best swimmers have an almost unteachable feel for the water. | De beste zwemmers hebben een bijna onaanleerbaar watergevoel.
Feel for the water comes from thousands of hours in the pool. | Watergevoel krijg je door duizenden uren in het zwembad.
Elite swimming is a lonely sport: hours staring at a black line. | Topzwemmen is een eenzame sport: urenlang naar een zwarte lijn staren.
Mental health struggles among elite swimmers have been widely discussed. | Psychische problemen bij topzwemmers zijn breed besproken.
Burnout is common among young swimmers who specialize too early. | Burn-out komt veel voor bij jonge zwemmers die zich te vroeg specialiseren.
Early specialization can shorten a swimmer's career. | Vroege specialisatie kan de carrière van een zwemmer verkorten.
Talent identification in swimming starts very young. | Talentherkenning in het zwemmen begint al heel jong.
Asian swimmers have made huge progress in recent years. | Aziatische zwemmers hebben de afgelopen jaren grote vooruitgang geboekt.
Swimming in Taiwan has a growing following thanks to open water events. | Zwemmen krijgt in Taiwan steeds meer aanhang dankzij evenementen in open water.
The Sun Moon Lake swim attracts tens of thousands each year. | De overtocht van het Zon-Maanmeer trekt elk jaar tienduizenden deelnemers.
Mass participation events make swimming social. | Evenementen met massadeelname maken zwemmen sociaal.
Triathlon has introduced many adults to serious swim training. | Door triatlon zijn veel volwassenen serieus gaan zwemtrainen.
Adult-onset swimmers often struggle with breathing technique. | Mensen die als volwassene leren zwemmen, worstelen vaak met de ademhalingstechniek.
Fear of water is common and can be overcome with patience. | Angst voor water komt veel voor en is met geduld te overwinnen.
Good coaching makes the difference between struggling and gliding. | Goede begeleiding maakt het verschil tussen ploeteren en glijden.
Video analysis has transformed how coaches teach technique. | Videoanalyse heeft de manier waarop trainers techniek aanleren veranderd.
Wearables now track stroke count, distance and rest. | Wearables registreren nu het aantal slagen, de afstand en de rust.
Data is useful, but feel in the water matters most. | Data zijn nuttig, maar watergevoel is het belangrijkst.
Every great swim is the product of many unseen mornings. | Elke geweldige zwemprestatie is het resultaat van vele ongeziene ochtenden.
The water doesn't care how strong you are; it rewards technique. | Het water maakt het niet uit hoe sterk je bent; het beloont techniek.
Efficiency is speed. | Efficiëntie is snelheid.
Swim smarter, not just harder. | Zwem slimmer, niet alleen harder.
A relaxed recovery saves energy for the next pull. | Een ontspannen herstelfase spaart energie voor de volgende armslag.
The best open water swimmers navigate as well as they swim. | De beste openwaterzwemmers navigeren net zo goed als ze zwemmen.
Learning to swim can save your life. | Leren zwemmen kan je leven redden.
`,
});
