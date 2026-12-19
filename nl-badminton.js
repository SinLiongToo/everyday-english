// 荷蘭文對照（Nederlands）：羽球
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
addDutch("badminton", {
  words: `
badminton | het badminton | Ik badminton met mijn zus.
racket | het racket | Ik heb een nieuw racket.
shuttlecock | de shuttle | Raap de shuttle op.
birdie | de shuttle | Sla de shuttle over het net.
net | het net | De shuttle raakte het net.
court | de baan | Laten we een baan reserveren.
line | de lijn | Was hij op de lijn?
in | in | Hij is in!
out | uit | Hij is uit.
serve | de service | Jij moet serveren.
hit | slaan | Sla hem hoog!
miss | missen | Ik heb hem gemist.
point | het punt | Dat is mijn punt.
score | de stand | Wat is de stand?
game | de game | Ik heb de eerste game gewonnen.
match | de wedstrijd | De wedstrijd was spannend.
win | winnen | Jij wint!
lose | verliezen | Ik wil niet verliezen.
player | de speler | Ze is een geweldige speelster.
partner | de partner | Jij bent mijn partner.
team | het team | Ons team heeft gewonnen.
coach | de trainer | Mijn trainer is streng.
gym | de sporthal | We spelen in de sporthal.
shoes | de schoenen | Draag zaalschoenen.
grip | de grip | Houd de grip losjes vast.
string | de snaar | Er is één snaar geknapt.
wind | de wind | Het waait te hard om buiten te spelen.
fast | snel | Dat was een snelle slag!
high | hoog | Sla hem hoog.
low | laag | Houd hem laag.
front | voor | Ren naar voren.
back | achter | Ga naar achteren.
left | links | Sla hem naar links.
right | rechts | Let op de rechterkant.
jump | springen | Spring en sla!
run | rennen | Rennen, rennen!
ready | klaar | Klaar?
again | nog een keer | Laten we nog een keer spelen.
good shot | goede slag | Goede slag!
nice try | goed geprobeerd | Goed geprobeerd!
my turn | mijn beurt | Ik mag serveren.
your turn | jouw beurt | Jouw beurt!
sweat | het zweet | Ik zit onder het zweet.
water | het water | Laten we wat water halen.
tired | moe | Ik ben zo moe.
fun | leuk | Badminton is leuk.
park | het park | We speelden in het park.
school | de school | We spelen op school.
friend | de vriend | Ik speel met mijn vriend.
family | het gezin; de familie | Mijn gezin speelt samen.
weekend | het weekend | We spelen in het weekend.
evening | de avond | Laten we vanavond spelen.
light | licht | Dit racket is licht.
heavy | zwaar | Dat racket is zwaar.
feather | de veer | De shuttle heeft veren.
plastic | plastic | Plastic shuttles gaan langer mee.
broken | kapot | Mijn racket is kapot.
new | nieuw | Gebruik een nieuwe shuttle.
buy | kopen | Ik wil een racket kopen.
bag | de tas | Doe je racket in je tas.
towel | de handdoek | Neem een handdoek mee.
wristband | het zweetbandje | Ik draag een zweetbandje.
singles | het enkelspel | Laten we enkel spelen.
doubles | het dubbelspel | Laten we dubbel spelen.
mixed doubles | het gemengd dubbel | We spelen gemengd dubbel.
fault | de fout | Dat is een fout.
let | de let | Het is een let. Serveer opnieuw.
deuce | de verlenging | Het is 20-20, verlenging!
champion | de kampioen | Zij is de kampioen.
medal | de medaille | Ze won een gouden medaille.
Olympics | de Olympische Spelen | Badminton staat op de Olympische Spelen.
fan | de fan | Ik ben een badmintonfan.
TV | de tv | We keken de finale op tv.
practice | trainen | We trainen twee keer per week.
lesson | de les | Ik neem badmintonles.
club | de club | Ik ben lid geworden van een badmintonclub.
rent | huren | Laten we een baan huren.
hour | het uur | We hebben de baan voor twee uur gereserveerd.
lights | de verlichting | Doe de baanverlichting aan.
ceiling | het plafond | De shuttle raakte het plafond.
watch | kijken naar | Kijk naar de shuttle.
catch | vangen | Vang de shuttle.
pick up | oprapen | Raap de shuttle op.
throw | gooien | Gooi hem naar mij.
warm up | opwarmen | Laten we opwarmen.
stretch | rekken | Rek je armen.
arm | de arm | Mijn arm doet pijn.
wrist | de pols | Gebruik je pols.
knee | de knie | Buig je knieën.
foot | de voet | Zet je voet bij de lijn.
strong | sterk | Je hebt sterke benen nodig.
quick | snel | Ze is heel snel.
smile | glimlachen | Ze glimlacht altijd als ze speelt.
high five | de high five | High five!
thank you | dank je | Bedankt voor het potje.
racket bag | de rackettas | In mijn rackettas passen drie rackets.
backyard | de achtertuin | We speelden in de achtertuin.
beginner | de beginner | Ik ben een beginner.
rules | de regels | Ken je de regels?
count | tellen | Tel de punten hardop.
`,
  phrases: `
Do you play badminton? | Speel jij badminton?
Let's play badminton. | Laten we badmintonnen.
I have two rackets. | Ik heb twee rackets.
Do you have a shuttlecock? | Heb je een shuttle?
Let's play in the park. | Laten we in het park spelen.
It's too windy outside. | Het waait te hard buiten.
Let's play in the gym. | Laten we in de sporthal spelen.
Can we book a court? | Kunnen we een baan reserveren?
Who serves first? | Wie serveert eerst?
You serve first. | Jij serveert eerst.
My serve! | Mijn service!
Ready? | Klaar?
Go! | Af!
Hit it over the net. | Sla hem over het net.
Hit it high. | Sla hem hoog.
Good shot! | Goede slag!
Nice try! | Goed geprobeerd!
I missed. | Ik miste.
Sorry! | Sorry!
That's okay. | Geeft niet.
Was it in or out? | Was hij in of uit?
It's in. | Hij is in.
It's out. | Hij is uit.
It touched the line. | Hij raakte de lijn.
The line is in. | De lijn is in.
It hit the net. | Hij raakte het net.
Let's play it again. | Laten we hem overspelen.
What's the score? | Wat is de stand?
Five to three. | Vijf-drie.
It's my point. | Mijn punt.
It's your point. | Jouw punt.
Game point! | Gamepunt!
I win! | Ik win!
You win! | Jij wint!
Good game! | Goed gespeeld!
Let's play one more game. | Laten we nog één game spelen.
I'm tired. | Ik ben moe.
Let's take a break. | Laten we even pauzeren.
I need some water. | Ik heb wat water nodig.
I'm sweating a lot. | Ik zweet heel erg.
Pick up the shuttlecock, please. | Raap de shuttle even op, alsjeblieft.
The shuttlecock is broken. | De shuttle is kapot.
Use a new one. | Pak een nieuwe.
My racket string broke. | Er is een snaar van mijn racket geknapt.
Can I borrow your racket? | Mag ik je racket lenen?
This racket is very light. | Dit racket is heel licht.
Hold the racket like this. | Houd het racket zo vast.
Don't hold it too tight. | Houd het niet te stevig vast.
Watch the shuttlecock. | Kijk naar de shuttle.
Move your feet. | Beweeg je voeten.
Run to the front! | Ren naar voren!
Go back! | Ga terug!
Bend your knees. | Buig je knieën.
Get ready. | Maak je klaar.
It's your turn. | Jij bent aan de beurt.
Let's play doubles. | Laten we dubbel spelen.
You can be my partner. | Jij mag mijn partner zijn.
I'll take the front. You take the back. | Ik neem voorin. Jij neemt achterin.
Mine! | Mijn bal!
Yours! | Jouw bal!
Leave it! | Laten gaan!
Great teamwork! | Geweldig samengewerkt!
I'm a beginner. | Ik ben een beginner.
Can you teach me? | Kun je het me leren?
Sure, it's easy. | Natuurlijk, het is makkelijk.
I play badminton every week. | Ik badminton elke week.
I take badminton lessons. | Ik neem badmintonles.
I joined a badminton club. | Ik ben lid geworden van een badmintonclub.
Our school has a badminton team. | Onze school heeft een badmintonteam.
Badminton is very popular in Taiwan. | Badminton is heel populair in Taiwan.
I watched the Olympics on TV. | Ik heb de Olympische Spelen op tv gekeken.
Taiwan won a gold medal! | Taiwan heeft een gouden medaille gewonnen!
They're my favorite players. | Zij zijn mijn favoriete spelers.
I want to play like them. | Ik wil spelen zoals zij.
Let's practice serving. | Laten we serveren oefenen.
Serve low. | Serveer laag.
Serve high and deep. | Serveer hoog en diep.
Hit it to the corner. | Sla hem in de hoek.
Jump and hit! | Spring en sla!
That was fast! | Dat was snel!
You're really good. | Je bent echt goed.
You're getting better. | Je wordt beter.
Thanks for playing with me. | Bedankt dat je met me speelde.
Same time next week? | Volgende week zelfde tijd?
Bring your own shuttlecocks. | Neem je eigen shuttles mee.
Wear court shoes. | Draag zaalschoenen.
Don't wear black soles on the court. | Draag geen zwarte zolen op de baan.
Turn on the lights. | Doe het licht aan.
The court is free now. | De baan is nu vrij.
We have the court until nine. | We hebben de baan tot negen uur.
Can we join you? | Mogen we meedoen?
Let's rotate. Winners stay on. | Laten we rouleren. De winnaars blijven staan.
Who's next? | Wie is er hierna?
My arm hurts. | Mijn arm doet pijn.
I hurt my ankle. | Ik heb mijn enkel bezeerd.
Let's stretch first. | Laten we eerst rekken.
Warm up before you play. | Warm op voordat je gaat spelen.
Badminton is great exercise. | Badminton is een geweldige work-out.
I love badminton! | Ik ben gek op badminton!
Nice rally! | Mooie rally!
`,
});

// ---------- 中級 Intermediate ----------
addDutch("badminton", {
  words: `
smash | de smash | Zijn smash is heel krachtig.
clear | de clear | Sla een clear naar achteren.
drop shot | de dropshot | Ze won het punt met een dropshot.
drive | de drive | Ze wisselden snelle drives uit.
net shot | de netbal | Haar netbal was strak.
lift | de lift | Lift de shuttle naar achteren.
push | de push | Push hem naar het middenveld.
kill | afmaken | Hij maakte hem af aan het net.
block | blokken | Blok de smash.
lob | de lob | Een lob geeft je tijd.
short serve | de korte service | Dubbelspelers gebruiken een korte service.
long serve | de lange service | Een lange service drijft ze naar achteren.
forehand | de forehand | Gebruik je forehand.
backhand | de backhand | Mijn backhand is zwak.
footwork | het voetenwerk | Goed voetenwerk is alles.
split step | de splitstep | Maak voor elke slag een splitstep.
lunge | de uitval | Maak een uitval om de netbal te halen.
rally | de rally | Die rally duurde veertig slagen.
service line | de servicelijn | Ga achter de servicelijn staan.
baseline | de achterlijn | De shuttle landde op de achterlijn.
sideline | de zijlijn | Bij het enkelspel geldt de binnenste zijlijn.
mid-court | het middenveld | Hij dekt het middenveld goed af.
front court | het voorveld | Ze is sterk in het voorveld.
rear court | het achterveld | Hij speelt achterin bij het dubbelspel.
attacking formation | de aanvallende opstelling | Schakel over naar de aanvallende opstelling.
defensive formation | de verdedigende opstelling | Ga naast elkaar staan in de verdedigende opstelling.
rotation | de rotatie | Hun rotatie loopt soepel.
string tension | de snaarspanning | Mijn snaarspanning is 26 pond.
restring | opnieuw besnaren | Ik moet mijn racket opnieuw laten besnaren.
overgrip | de overgrip | Vervang je overgrip vaak.
feather shuttlecock | de veren shuttle | Op toernooien worden veren shuttles gebruikt.
shuttle speed | de shuttlesnelheid | Kies de shuttlesnelheid op basis van de temperatuur.
racket head | de racketkop | Houd de racketkop omhoog.
head-heavy | kopzwaar | Een kopzwaar racket geeft meer kracht.
head-light | koplicht | Een koplicht racket is snel aan het net.
stiff shaft | de stijve steel | Een stijve steel past bij sterke spelers.
flexible shaft | de flexibele steel | Beginners hebben liever een flexibele steel.
court shoes | de zaalschoenen | Zaalschoenen beschermen je enkels.
non-marking soles | de niet-afgevende zolen | Draag zolen die niet afgeven op de baan.
rubber floor | de rubbervloer | De hal heeft een rubbervloer.
service fault | de servicefout | Dat was een servicefout: te hoog.
service height | de servicehoogte | De maximale servicehoogte is 1,15 meter.
rally point | het rallypoint-systeem | Badminton gebruikt het rallypoint-systeem.
21 points | de 21 punten | Een game gaat tot 21 punten.
best of three | het beste van drie | De wedstrijd gaat over het beste van drie games.
change ends | van kant wisselen | Spelers wisselen na elke game van kant.
interval | de pauze | Bij 11 punten is er een pauze.
umpire | de scheidsrechter | De scheidsrechter floot een fout.
line judge | de lijnrechter | De lijnrechter gaf hem uit.
challenge | de challenge | Ze gebruikte haar challenge.
Hawk-Eye | het Hawk-Eye | Hawk-Eye liet zien dat hij in was.
seed | het reekshoofd | Zij is het eerste reekshoofd.
ranking | de ranking | Hij staat op nummer één van de ranking.
BWF | de BWF | De BWF organiseert de World Tour.
World Tour | de World Tour | Ze won drie World Tour-titels.
Super 1000 | de Super 1000 | De Super 1000-toernooien hebben het meeste prijzengeld.
Thomas Cup | de Thomas Cup | De Thomas Cup is het landentoernooi voor mannen.
Uber Cup | de Uber Cup | De Uber Cup is het landentoernooi voor vrouwen.
Sudirman Cup | de Sudirman Cup | De Sudirman Cup is het gemengde landentoernooi.
All England | de All England | Ze won de All England-titel.
qualifier | de kwalificatie | Hij kwam door de kwalificatie.
quarterfinal | de kwartfinale | Ze verloren in de kwartfinale.
semifinal | de halve finale | Ze bereikte de halve finale.
final | de finale | De finale is op zondag.
upset | de stunt | Het was een enorme stunt.
comeback | de comeback | Wat een comeback van 15-20!
match point | het matchpunt | Het is matchpunt.
game point | het gamepunt | Ze wist drie gamepunten weg te werken.
retire | opgeven | Hij moest geblesseerd opgeven.
walkover | de walk-over | Ze ging door via een walk-over.
cramp | de kramp | Hij kreeg kramp in de derde game.
ankle sprain | de enkelverstuiking | Enkelverstuikingen komen veel voor bij badminton.
shoulder pain | de schouderpijn | Te veel smashes veroorzaakten schouderpijn.
tennis elbow | de tenniselleboog | Ook badmintonners kunnen een tenniselleboog krijgen.
stamina | het uithoudingsvermogen | Voor een wedstrijd van 90 minuten heb je uithoudingsvermogen nodig.
agility | de wendbaarheid | Wendbaarheidsoefeningen verbeteren het voetenwerk.
reaction time | de reactietijd | Voor dubbelspel heb je een snelle reactietijd nodig.
shadow footwork | het schaduwvoetenwerk | Oefen elke dag je voetenwerk zonder shuttle.
multi-shuttle drill | de multishuttle-oefening | De trainer deed een multishuttle-oefening.
sparring partner | de sparringpartner | Ik heb een sparringpartner nodig.
club night | de clubavond | De clubavond is op donderdag.
court booking | de baanreservering | Baanreserveringen openen om middernacht.
sports center | het sportcentrum | Het sportcentrum heeft acht banen.
sweet spot | de sweet spot | Raak hem met de sweet spot.
follow-through | de uitzwaai | Maak je uitzwaai af.
wrist snap | de polsslag | Gebruik een polsslag voor kracht.
deception | de misleiding | Met haar misleiding fopt ze iedereen.
placement | de plaatsing | Plaatsing wint van kracht.
tempo | het tempo | Verander het tempo van de rally.
pressure | de druk | Houd de druk erop.
cross-court | cross; diagonaal | Ze sloeg een diagonale smash.
straight | recht | Speel een rechte dropshot.
body smash | de smash op het lichaam | Een smash op het lichaam is moeilijk terug te slaan.
jump smash | de sprongsmash | Zijn sprongsmash is dodelijk.
tight net shot | de strakke netbal | Een strakke netbal dwingt een lift af.
flick serve | de flick-service | Een flick-service verraste hem.
around-the-head shot | de slag om het hoofd | Hij speelde een slag om het hoofd heen.
crossover step | de kruispas | Gebruik een kruispas om de hoek te halen.
chasse step | de chassépas | Met de chassépas beweeg je zijwaarts.
net cord | de netrand | Hij raakte de netrand en viel erover.
keep your eye on the shuttle | de shuttle in de gaten houden | Houd de shuttle in de gaten.
back and forth | heen en weer | We speelden een uur lang heen en weer.
on your toes | alert; op je tenen | Blijf alert.
quick on your feet | snel ter been | Je moet snel ter been zijn.
a close game | een spannende game | Het was een spannende game.
smash it | het geweldig doen | Ga erheen en doe het geweldig!
the upper hand | de overhand | Zij heeft nu de overhand.
in your court | aan jou | Nu is het aan jou.
level the score | gelijkmaken | Hij heeft nog één punt nodig om gelijk te maken.
a fair game | een eerlijke wedstrijd | Het was een eerlijke wedstrijd.
practice makes perfect | oefening baart kunst | Oefening baart kunst.
a rally | een rally | Dat was een rally van vijftig slagen.
`,
  phrases: `
Can you book a court for tonight? | Kun je een baan voor vanavond reserveren?
Court booking opens at midnight. | Baanreserveringen openen om middernacht.
Let's play singles first, then doubles. | Laten we eerst enkel spelen en dan dubbel.
We play to 21 points, best of three. | We spelen tot 21 punten, het beste van drie.
We'll change ends after each game. | Na elke game wisselen we van kant.
There's a short break at 11 points. | Bij 11 punten is er een korte pauze.
It's 20-all. You need two clear points. | Het is 20-20. Je hebt twee punten verschil nodig.
The serve has to be below the waist. | De service moet onder de taille geslagen worden.
That was a service fault. | Dat was een servicefout.
You stepped on the line when you served. | Je stond op de lijn toen je serveerde.
Your serve was too high. | Je service was te hoog.
In doubles, the short service line matters. | Bij het dubbelspel is de korte servicelijn belangrijk.
The long service line is different in doubles. | De lange servicelijn is anders bij het dubbelspel.
It's a let. Play it again. | Het is een let. Speel hem opnieuw.
Your smash is really powerful. | Je smash is echt krachtig.
Try a drop shot instead. | Probeer liever een dropshot.
Hit a deep clear to push them back. | Sla een diepe clear om ze naar achteren te drijven.
Use more net shots. | Speel meer netballen.
Your net play is very tight. | Je netspel is heel strak.
Don't lift so much. | Lift niet zo veel.
Keep the shuttle down. | Houd de shuttle laag.
Push it to the mid-court. | Push hem naar het middenveld.
Drive it flat and fast. | Speel hem vlak en snel.
Attack the body. | Val het lichaam aan.
Smash cross-court. | Smash diagonaal.
Play it straight. | Speel hem recht.
Mix up your shots. | Wissel je slagen af.
Watch her deception. | Let op haar misleiding.
Your backhand is getting better. | Je backhand wordt beter.
Use your wrist, not your whole arm. | Gebruik je pols, niet je hele arm.
Change your grip for backhand shots. | Verander je grip voor backhandslagen.
Split step before each shot. | Maak voor elke slag een splitstep.
Get back to the center after every shot. | Ga na elke slag terug naar het midden.
Lunge forward with your racket foot. | Maak een uitval naar voren met je racketvoet.
Good footwork makes everything easier. | Goed voetenwerk maakt alles makkelijker.
When we attack, you go to the back. | Als we aanvallen, ga jij naar achteren.
When we defend, stand side by side. | Als we verdedigen, staan we naast elkaar.
I'll take the net. | Ik neem het net.
Cover the middle! | Dek het midden af!
Call it! | Roepen!
Sorry, that was mine. | Sorry, die was voor mij.
Our rotation needs work. | Onze rotatie moet beter.
Their smash is strong, so lift high and deep. | Hun smash is sterk, dus lift hoog en diep.
Target the weaker player. | Speel op de zwakkere speler.
Don't give them easy lifts. | Geef ze geen makkelijke lifts.
That rally was amazing! | Die rally was geweldig!
That went on for forty shots! | Die duurde veertig slagen!
I need to restring my racket. | Ik moet mijn racket opnieuw laten besnaren.
What tension do you use? | Welke spanning gebruik jij?
I string at 26 pounds. | Ik besnaar op 26 pond.
Higher tension gives more control. | Een hogere spanning geeft meer controle.
Lower tension gives more power. | Een lagere spanning geeft meer kracht.
I need a new overgrip. | Ik heb een nieuwe overgrip nodig.
Feather shuttles fly better than plastic ones. | Veren shuttles vliegen beter dan plastic.
These shuttles are too fast for this hall. | Deze shuttles zijn te snel voor deze hal.
The air conditioning is causing drift. | Door de airco drijft de shuttle af.
Which racket do you recommend? | Welk racket raad je aan?
A head-heavy racket is good for smashing. | Een kopzwaar racket is goed om te smashen.
A head-light racket is quicker at the net. | Een koplicht racket is sneller aan het net.
A flexible shaft is easier for beginners. | Een flexibele steel is makkelijker voor beginners.
Court shoes help prevent ankle injuries. | Zaalschoenen helpen enkelblessures te voorkomen.
I sprained my ankle last week. | Ik heb vorige week mijn enkel verstuikt.
My shoulder hurts from too many smashes. | Mijn schouder doet pijn van te veel smashes.
Ice it and rest for a few days. | Koel het met ijs en rust een paar dagen.
Do your stretches after you play. | Doe je rekoefeningen na het spelen.
I'm working on my stamina. | Ik werk aan mijn uithoudingsvermogen.
I do footwork drills every morning. | Ik doe elke ochtend voetenwerkoefeningen.
The coach fed us multi-shuttle drills. | De trainer liet ons multishuttle-oefeningen doen.
Our club meets on Tuesday and Thursday nights. | Onze club speelt op dinsdag- en donderdagavond.
Club night is a great way to meet people. | Een clubavond is een geweldige manier om mensen te leren kennen.
Can I join your group? | Mag ik bij jullie groep?
What level do you play at? | Op welk niveau speel je?
I'm an intermediate player. | Ik ben een gemiddelde speler.
Let's play mixed doubles. | Laten we gemengd dubbel spelen.
Did you watch the final last night? | Heb je gisteravond de finale gezien?
It went to three games. | Het werden drie games.
She saved four match points! | Ze wist vier matchpunten weg te werken!
He used his challenge, and Hawk-Eye showed it was in. | Hij gebruikte zijn challenge en Hawk-Eye liet zien dat hij in was.
The line judge called it out. | De lijnrechter gaf hem uit.
The umpire overruled the call. | De scheidsrechter draaide de beslissing terug.
They're the top seeds. | Zij zijn het eerste reekshoofd.
It was a huge upset. | Het was een enorme stunt.
She's ranked number one in the world. | Ze staat op nummer één van de wereld.
Taiwan's men's doubles are world champions. | Het Taiwanese herendubbel is wereldkampioen.
Everyone in Taiwan was watching the Olympic final. | Heel Taiwan keek naar de olympische finale.
The Thomas Cup is the most prestigious team event. | De Thomas Cup is het meest prestigieuze landentoernooi.
The All England is the oldest tournament. | De All England is het oudste toernooi.
Badminton is the fastest racket sport. | Badminton is de snelste racketsport.
A smash can be over 400 kilometers an hour. | Een smash kan meer dan 400 kilometer per uur halen.
You need quick reactions for doubles. | Voor dubbelspel heb je snelle reacties nodig.
Placement beats power. | Plaatsing wint van kracht.
Stay patient in long rallies. | Blijf geduldig in lange rally's.
Don't rush the kill. | Haast je niet om af te maken.
Wait for the right shuttle to attack. | Wacht op de juiste shuttle om aan te vallen.
Play to your strengths. | Speel op je sterke punten.
Keep your racket up. | Houd je racket omhoog.
Good game! Let's shake hands. | Goed gespeeld! Laten we elkaar de hand schudden.
Same time next week? | Volgende week zelfde tijd?
Let's split the court fee. | Laten we de baanhuur delen.
I'll bring the shuttles next time. | Volgende keer neem ik de shuttles mee.
`,
});

// ---------- 高級 Advanced ----------
addDutch("badminton", {
  words: `
shuttle trajectory | de baan van de shuttle | Door de veren is de baan van de shuttle uniek.
aerodynamics | de aerodynamica | De aerodynamica van de shuttle zorgt voor snelle afremming.
deceleration | de afremming | De afremming van de shuttle is extreem.
initial velocity | de beginsnelheid | De beginsnelheid van een smash kan meer dan 400 km/u zijn.
world record smash | de wereldrecordsmash | De wereldrecordsmash werd gemeten op meer dan 500 km/u.
biomechanics | de biomechanica | Biomechanica verklaart een krachtige smash.
kinetic chain | de kinetische keten | De kinetische keten loopt van de benen naar de pols.
forearm rotation | de onderarmrotatie | Onderarmrotatie zorgt voor racketsnelheid.
pronation | de pronatie | Pronatie geeft de smash extra kracht.
supination | de supinatie | Backhandclears steunen op supinatie.
finger power | de vingerkracht | Door vingerkracht worden korte drives scherp.
grip change | de gripwissel | Snelle gripwissels zijn essentieel aan het net.
panhandle grip | de pannenkoekgreep | Een pannenkoekgreep helpt aan het net.
bevel grip | de bevelgreep | Gebruik de bevelgreep voor backhandclears.
spinning net shot | de netbal met spin | Een netbal met spin tuimelt over de netrand.
tumbling net shot | de tuimelende netbal | Tuimelende netballen zijn moeilijk te liften.
hairpin | de haarspeld | Zijn haarspeld aan het net is perfect.
reverse slice | de omgekeerde slice | Haar dropshot met omgekeerde slice is misleidend.
stick smash | de korte smash | Een korte smash gebruikt een korte zwaai.
half-smash | de halve smash | Een halve smash houdt de rally onder controle.
flat game | het vlakke spel | Het dubbelspel wordt gedomineerd door vlak spel.
interception | de onderschepping | Vroeg onderscheppen wint punten in het dubbelspel.
third shot | de derde slag | De derde slag zet de aanval op.
serve return | de serviceretour | Een sterke serviceretour pakt het initiatief.
initiative | het initiatief | Houd het initiatief met snelle drives.
transition | de omschakeling | De omschakeling van verdediging naar aanval is cruciaal.
court coverage | de veldbezetting | Haar veldbezetting is buitengewoon.
anticipation | de anticipatie | Anticipatie is belangrijker dan snelheid.
shot selection | de slagkeuze | De slagkeuze onder druk beslist wedstrijden.
pattern of play | het spelpatroon | Elk koppel heeft een spelpatroon.
tactical awareness | het tactisch inzicht | Tactisch inzicht onderscheidt goed van geweldig.
game plan | het wedstrijdplan | Hun wedstrijdplan was gericht op haar backhand.
match fitness | de wedstrijdfitheid | Wedstrijdfitheid krijg je door wedstrijden te spelen.
anaerobic capacity | het anaerobe vermogen | Rally's testen het anaerobe vermogen.
interval training | de intervaltraining | Intervaltraining bootst de wedstrijdintensiteit na.
plyometric training | de plyometrische training | Plyometrische training bouwt explosieve sprongen op.
periodization | de periodisering | Periodisering bereidt spelers voor op grote toernooien.
peaking | het pieken | Pieken voor de Olympische Spelen kost jaren.
injury prevention | de blessurepreventie | Blessurepreventie begint met goed voetenwerk.
patellar tendinitis | de patellapeesontsteking | Springen veroorzaakt patellapeesontsteking.
Achilles rupture | de achillespeesscheur | Een achillespeesscheur kan een carrière beëindigen.
rotator cuff | de rotatorcuff | Versterk je rotatorcuff.
load management | het belastingsmanagement | Belastingsmanagement houdt sterren gezond.
sports psychology | de sportpsychologie | Sportpsychologie helpt bij matchpunt.
composure | de kalmte | Ze bewaarde haar kalmte bij 19-20.
momentum shift | de kentering | Eén rally zorgde voor een kentering.
crowd pressure | de druk van het publiek | De druk van het publiek werd de thuisspeler te veel.
drift | de drift | De drift in deze hal beïnvloedt de clears.
air conditioning | de airco | De airco veroorzaakt drift.
venue conditions | de omstandigheden in de hal | Spelers klaagden over de omstandigheden in de hal.
lighting | de verlichting | Door slechte verlichting is de shuttle moeilijk te zien.
synthetic shuttle | de synthetische shuttle | Synthetische shuttles vliegen anders.
goose feathers | de ganzenveren | Topshuttles worden gemaakt van ganzenveren.
feather shortage | het verentekort | Door een verentekort stegen de prijzen van shuttles.
sustainability | de duurzaamheid | Synthetische shuttles kunnen de duurzaamheid verbeteren.
equipment sponsor | de materiaalsponsor | Zijn materiaalsponsor ontwierp een nieuw racket.
prize money | het prijzengeld | Het prijzengeld is sterk gestegen.
appearance fee | het startgeld | Sterren krijgen startgeld.
tournament schedule | de toernooikalender | De toernooikalender is uitputtend.
world ranking points | de wereldranglijstpunten | Spelers jagen op punten voor de wereldranglijst.
Olympic qualification | de olympische kwalificatie | De olympische kwalificatie hangt af van de ranking.
national squad | de nationale selectie | Hij werd geselecteerd voor de nationale selectie.
training camp | het trainingskamp | Het trainingskamp duurde een maand.
independent player | de onafhankelijke speler | Sommige sterren trainen als onafhankelijke speler.
federation | de bond | De bond selecteert het olympische team.
sports funding | de sportfinanciering | De sportfinanciering steeg na het olympisch goud.
talent pipeline | de talentenstroom | Taiwan heeft een sterke talentenstroom.
grassroots program | het breedtesportprogramma | Breedtesportprogramma's beginnen vanaf zeven jaar.
sports school | de sportschool; de topsportschool | Ze trainde op een topsportschool.
national hero | de nationale held | Het dubbelkoppel werd een nationale held.
parade | de huldiging; de parade | De stad hield een parade voor de medaillewinnaars.
golden era | de gouden tijd | Dit is een gouden tijd voor het Taiwanese badminton.
Asian dominance | de Aziatische dominantie | De Aziatische dominantie in het badminton is overweldigend.
European tradition | de Europese traditie | Denemarken leidt de Europese badmintontraditie.
Indonesian flair | de Indonesische flair | De Indonesische flair aan het net is beroemd.
Chinese system | het Chinese systeem | Het Chinese systeem levert veel kampioenen af.
rivalry | de rivaliteit | Hun rivaliteit duurt al tien jaar.
head-to-head | de onderlinge balans | Hun onderlinge balans is 10-9.
three-game thriller | de thriller in drie games | De finale was een thriller in drie games.
marathon match | de marathonwedstrijd | Het was een marathonwedstrijd van 120 minuten.
retirement | het afscheid | Ze kondigde na de Olympische Spelen haar afscheid aan.
comeback trail | de weg terug | Hij is na zijn operatie op weg terug.
legacy | de nalatenschap | Haar nalatenschap staat vast.
role model | het rolmodel | Ze is een rolmodel voor jonge spelers.
mental toughness | de mentale weerbaarheid | Mentale weerbaarheid wint lange rally's.
nerves | de zenuwen | Bij matchpunt kreeg hij last van zijn zenuwen.
choke | het laten afweten | Hij liet het afweten met een grote voorsprong.
clutch | sterk onder druk | Ze is sterk onder druk in beslissende games.
stamina management | het verdelen van je krachten | Je krachten goed verdelen is belangrijk bij wedstrijden over drie games.
recovery between rounds | het herstel tussen de rondes | Het herstel tussen de rondes is cruciaal.
ice bath | het ijsbad | Spelers nemen na wedstrijden een ijsbad.
physiotherapist | de fysiotherapeut | De fysiotherapeut van het team reist met hen mee.
video analysis | de videoanalyse | Videoanalyse bracht haar zwakke punten aan het licht.
data analytics | de data-analyse | Data-analyse brengt slagpatronen in kaart.
wearable sensor | de draagbare sensor | Een draagbare sensor meet de spronghoogte.
racket technology | de rackettechnologie | De rackettechnologie blijft zich ontwikkelen.
carbon fiber | de koolstofvezel | Rackets zijn gemaakt van koolstofvezel.
doubles chemistry | de klik in het dubbelspel | Hun klik in het dubbelspel is ongeëvenaard.
front-and-back | voor-achter | Ze schakelen over naar voor-achter om aan te vallen.
side-by-side | naast elkaar | Ze verdedigen naast elkaar.
caught off guard | overrompeld | Ik werd overrompeld door de dropshot.
a game of cat and mouse | een kat-en-muisspel | De wedstrijd was een kat-en-muisspel.
on the back foot | in het defensief | Hij zat de hele wedstrijd in het defensief.
turn the tables | de rollen omdraaien | Ze kan in de tweede game de rollen omdraaien.
seize the initiative | het initiatief nemen | Neem vroeg het initiatief.
see it coming | het zien aankomen | Ik zag het niet aankomen.
a war of attrition | een uitputtingsslag | Het werd een uitputtingsslag.
lose your touch | je gevoel kwijtraken | Geen zorgen, je raakt je gevoel niet kwijt.
a split-second decision | een beslissing in een fractie van een seconde | Het was een beslissing in een fractie van een seconde.
find your rhythm | je ritme vinden | Als je je ritme vindt, ontspan je.
mix it up | afwisselen | Wissel af met clears en dropshots.
in the thick of it | er middenin | We zitten er nu middenin.
neck and neck | nek aan nek | Bij twintig lagen ze nek aan nek.
the comeback kid | de comebackspecialist | Zij is de koningin van de comeback.
too close to call | te spannend om te voorspellen | De wedstrijd was te spannend om te voorspellen.
`,
  phrases: `
Badminton demands an extraordinary mix of speed, power and touch. | Badminton vraagt een buitengewone mix van snelheid, kracht en gevoel.
The shuttle decelerates faster than any other projectile in sport. | De shuttle remt sneller af dan welk ander projectiel in de sport ook.
That's why a smash can be blistering but a clear still lands short. | Daarom kan een smash razendsnel zijn terwijl een clear toch kort valt.
Shuttle aerodynamics make every hall play differently. | Door de aerodynamica van de shuttle speelt elke hal anders.
Drift in the hall can decide a close match. | De drift in de hal kan een spannende wedstrijd beslissen.
Players choose ends strategically because of the drift. | Spelers kiezen hun speelhelft strategisch vanwege de drift.
Power comes from the kinetic chain, not just the arm. | Kracht komt uit de kinetische keten, niet alleen uit de arm.
Forearm pronation is the secret of a fast smash. | Pronatie van de onderarm is het geheim van een snelle smash.
Finger power makes short, sharp drives possible. | Vingerkracht maakt korte, scherpe drives mogelijk.
Fast grip changes separate good players from great ones. | Snelle gripwissels onderscheiden goede spelers van grote spelers.
A spinning net shot forces the opponent to lift. | Een netbal met spin dwingt de tegenstander te liften.
Deception at the net buys you precious time. | Misleiding aan het net levert je kostbare tijd op.
A well-disguised drop is more effective than a full smash. | Een goed verhulde dropshot is effectiever dan een volle smash.
The half-smash keeps the pressure on without leaving you exposed. | De halve smash houdt de druk erop zonder dat je jezelf blootgeeft.
Modern doubles is dominated by the flat, fast game. | Het moderne dubbelspel wordt gedomineerd door vlak, snel spel.
Seizing the initiative early is everything in doubles. | Vroeg het initiatief nemen is alles in het dubbelspel.
The third shot often determines who controls the rally. | De derde slag bepaalt vaak wie de rally controleert.
A strong serve return can neutralize a good server. | Een sterke serviceretour kan een goede serveerder neutraliseren.
Rotation should be seamless, with no gaps on court. | De rotatie moet naadloos zijn, zonder gaten in het veld.
The transition from defense to attack is where points are won. | In de omschakeling van verdediging naar aanval worden punten gewonnen.
Anticipation matters more than raw speed. | Anticipatie is belangrijker dan pure snelheid.
Reading your opponent's body language is a skill you develop over years. | De lichaamstaal van je tegenstander lezen is een vaardigheid die je in jaren ontwikkelt.
Shot selection under pressure decides tight matches. | De slagkeuze onder druk beslist spannende wedstrijden.
Every elite pair has a recognizable pattern of play. | Elk topkoppel heeft een herkenbaar spelpatroon.
Video analysis reveals patterns the naked eye misses. | Videoanalyse onthult patronen die het blote oog mist.
Data analytics now track every shot's placement and speed. | Data-analyse registreert nu de plaatsing en snelheid van elke slag.
Badminton is one of the most physically demanding sports. | Badminton is een van de fysiek zwaarste sporten.
Players change direction hundreds of times in a match. | Spelers veranderen honderden keren van richting in een wedstrijd.
Rallies stress both aerobic and anaerobic systems. | Rally's belasten zowel het aerobe als het anaerobe systeem.
Interval training mimics the stop-start nature of rallies. | Intervaltraining bootst het stop-en-start-karakter van rally's na.
Plyometric work builds explosive movement. | Plyometrische oefeningen bouwen explosieve bewegingen op.
Periodization helps players peak for the major events. | Periodisering helpt spelers te pieken voor de grote toernooien.
The tour schedule leaves little time for recovery. | De toernooikalender laat weinig tijd voor herstel.
Load management has become essential for top players. | Belastingsmanagement is essentieel geworden voor topspelers.
Achilles ruptures and knee injuries are the sport's most feared injuries. | Achillespeesscheuren en knieblessures zijn de meest gevreesde blessures in de sport.
Repetitive smashing puts enormous strain on the shoulder. | Herhaaldelijk smashen belast de schouder enorm.
Rotator cuff strength is key to a long career. | Een sterke rotatorcuff is de sleutel tot een lange carrière.
Mental toughness matters most at 19-all in the third game. | Mentale weerbaarheid telt het meest bij 19-19 in de derde game.
She kept her composure while her opponent unraveled. | Ze bleef kalm terwijl haar tegenstander instortte.
One long rally can cause a complete momentum shift. | Eén lange rally kan een volledige kentering veroorzaken.
The home crowd lifted them through the final game. | Het thuispubliek droeg hen door de laatste game.
Crowd pressure can work against home players too. | De druk van het publiek kan ook tegen thuisspelers werken.
Feather shuttles are expensive and environmentally costly. | Veren shuttles zijn duur en belastend voor het milieu.
A feather shortage once drove up shuttle prices worldwide. | Een verentekort dreef ooit de prijzen van shuttles wereldwijd op.
Synthetic shuttles may be the more sustainable future. | Synthetische shuttles zijn misschien de duurzamere toekomst.
Racket technology has made the game even faster. | De rackettechnologie heeft het spel nog sneller gemaakt.
Asian countries have dominated badminton for decades. | Aziatische landen domineren het badminton al tientallen jaren.
Denmark is the strongest European nation in badminton. | Denemarken is het sterkste Europese badmintonland.
Indonesian players are famous for their flair at the net. | Indonesische spelers staan bekend om hun flair aan het net.
China's state system has produced generations of champions. | Het Chinese staatssysteem heeft generaties kampioenen voortgebracht.
Taiwan's success shows what a strong talent pipeline can achieve. | Het succes van Taiwan laat zien wat een sterke talentenstroom kan bereiken.
Sports schools identify talent at a young age. | Topsportscholen ontdekken talent op jonge leeftijd.
Grassroots programs keep the pipeline flowing. | Breedtesportprogramma's houden de talentenstroom op gang.
Olympic gold changed the funding landscape overnight. | Olympisch goud veranderde de financiering van de ene op de andere dag.
Sports funding often follows medals rather than participation. | Sportgeld volgt vaak medailles in plaats van deelname.
Some top players train independently rather than with the national squad. | Sommige topspelers trainen zelfstandig in plaats van met de nationale selectie.
Disputes between players and the federation have made headlines. | Conflicten tussen spelers en de bond haalden het nieuws.
Selection for the Olympics is based on world ranking points. | De selectie voor de Olympische Spelen is gebaseerd op wereldranglijstpunten.
Chasing ranking points means playing tournaments back to back. | Op rankingpunten jagen betekent toernooien vlak na elkaar spelen.
Prize money has grown, but it still lags behind tennis. | Het prijzengeld is gegroeid, maar blijft achter bij tennis.
Equipment sponsors play a big role in players' finances. | Materiaalsponsors spelen een grote rol in de financiën van spelers.
The medalists became national heroes overnight. | De medaillewinnaars werden van de ene op de andere dag nationale helden.
Thousands lined the streets for the victory parade. | Duizenden mensen stonden langs de straten voor de huldiging.
Their success inspired a boom in junior badminton. | Hun succes leidde tot een hausse in jeugdbadminton.
Court bookings in Taipei are almost impossible to get after the Olympics. | Na de Olympische Spelen is in Taipei bijna geen baan meer te reserveren.
A golden era rarely lasts forever. | Een gouden tijd duurt zelden eeuwig.
The question now is who will carry the torch. | De vraag is nu wie de fakkel overneemt.
Their head-to-head record shows how close the rivalry is. | Hun onderlinge balans laat zien hoe gelijkwaardig de rivaliteit is.
Great rivalries make the sport more watchable. | Grote rivaliteiten maken de sport aantrekkelijker om naar te kijken.
A three-game thriller can last well over an hour. | Een thriller over drie games kan ruim een uur duren.
Marathon matches test fitness as much as skill. | Marathonwedstrijden testen de conditie net zo goed als de techniek.
Recovery between rounds is critical in a week-long tournament. | Herstel tussen de rondes is cruciaal in een toernooi van een week.
Ice baths, massage and sleep are part of the routine. | IJsbaden, massage en slaap horen bij de routine.
Physiotherapists travel with the team to every event. | Fysiotherapeuten reizen met het team mee naar elk toernooi.
Wearable sensors measure jump height and workload. | Draagbare sensoren meten de spronghoogte en de belasting.
Coaches use technology, but feel still matters. | Trainers gebruiken technologie, maar gevoel blijft belangrijk.
Doubles chemistry takes years to build. | Een klik in het dubbelspel kost jaren om op te bouwen.
Communication between partners must be instant and wordless. | De communicatie tussen partners moet direct en zonder woorden gaan.
Trust lets partners cover each other's weaknesses. | Door vertrouwen kunnen partners elkaars zwakke punten opvangen.
Partnerships break up for many reasons, not just results. | Koppels gaan om veel redenen uit elkaar, niet alleen door resultaten.
A comeback from serious injury requires great patience. | Een comeback na een zware blessure vraagt veel geduld.
Retirement is the hardest decision an athlete makes. | Stoppen is de moeilijkste beslissing die een sporter neemt.
Her legacy goes beyond medals; she changed how the sport is seen. | Haar nalatenschap gaat verder dan medailles; ze veranderde hoe er naar de sport gekeken wordt.
Role models matter for young players, especially girls. | Rolmodellen zijn belangrijk voor jonge spelers, vooral voor meisjes.
Badminton is played by hundreds of millions of people worldwide. | Badminton wordt wereldwijd door honderden miljoenen mensen gespeeld.
It's one of the few sports that families can play together in the park. | Het is een van de weinige sporten die gezinnen samen in het park kunnen spelen.
The backyard game and the Olympic sport feel like two different worlds. | Het spelletje in de achtertuin en de olympische sport voelen als twee verschillende werelden.
Elite badminton looks effortless only because of thousands of hours of training. | Topbadminton lijkt alleen moeiteloos dankzij duizenden uren training.
The best players make difficult shots look simple. | De beste spelers laten moeilijke slagen eenvoudig lijken.
Touch is something you can't fully coach. | Gevoel kun je niet volledig aanleren.
Badminton rewards both brains and brawn. | Badminton beloont zowel verstand als spierkracht.
The sport's speed makes it thrilling to watch live. | Door de snelheid is de sport spannend om live te zien.
Television often fails to capture just how fast it is. | Op televisie zie je vaak niet hoe snel het echt is.
Slow-motion replays reveal the incredible skill involved. | Herhalingen in slow motion laten zien hoeveel vakmanschap erbij komt kijken.
Every rally is a battle of patience and nerve. | Elke rally is een strijd van geduld en zenuwen.
In badminton, the next point is always the most important. | Bij badminton is het volgende punt altijd het belangrijkste.
Win or lose, shake hands under the net. | Winst of verlies, geef elkaar onder het net een hand.
Respect for opponents is part of the game's tradition. | Respect voor tegenstanders hoort bij de traditie van het spel.
The fastest recorded smash topped 500 kilometers an hour. | De snelst gemeten smash ging boven de 500 kilometer per uur.
Badminton's popularity in Taiwan has never been higher. | Badminton is in Taiwan nog nooit zo populair geweest.
`,
});
