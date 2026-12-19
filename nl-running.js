// 荷蘭文對照（Nederlands）：跑步・馬拉松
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
addDutch("running", {
  words: `
run | rennen; hardlopen | Ik loop elke ochtend hard.
walk | wandelen; lopen | Als ik moe ben, ga ik wandelen.
jog | joggen | Laten we in het park joggen.
race | de wedstrijd; de loop | De wedstrijd begint om zeven uur.
runner | de loper | Ze is een snelle loopster.
fast | snel | Hij rent heel snel.
slow | langzaam | Begin langzaam.
start | de start | Wacht bij de start.
finish | uitlopen; finishen | Ik wil de wedstrijd uitlopen.
finish line | de finish | Ze kwam over de finish.
starting line | de startlijn | Stel je op bij de startlijn.
running shoes | de hardloopschoenen | Ik heb nieuwe hardloopschoenen nodig.
socks | de sokken | Draag goede sokken om hard te lopen.
shorts | de korte broek | Draag op warme dagen een korte broek.
T-shirt | het T-shirt | Iedereen kreeg een wedstrijd-T-shirt.
cap | de pet | Draag een pet in de zon.
water | het water | Drink water voordat je gaat hardlopen.
water bottle | de waterfles | Neem een waterfles mee.
drink | drinken | Drink steeds een beetje.
sweat | zweten | Ik zweet veel als ik hardloop.
tired | moe | Ik ben moe maar blij.
breathe | ademen | Adem langzaam en diep.
leg | het been | Mijn benen zijn moe.
foot | de voet | Mijn voet doet pijn.
knee | de knie | Door het hardlopen heb ik last van mijn knie.
heart | het hart | Mijn hart klopt snel.
road | de weg | We liepen over de weg langs de rivier.
park | het park | Laten we in het park hardlopen.
track | de atletiekbaan | Ik loop op de atletiekbaan van school.
lap | de ronde | Ik heb tien rondes gelopen.
kilometer | de kilometer | Ik heb vandaag vijf kilometer gelopen.
mile | de mijl | Een marathon is ongeveer 26 mijl.
minute | de minuut | Ik heb dertig minuten gelopen.
hour | het uur | Ik deed twee uur over de wedstrijd.
time | de tijd | Wat was je tijd?
watch | het horloge | Mijn horloge toont mijn snelheid.
medal | de medaille | Elke finisher krijgt een medaille.
winner | de winnaar | De winnaar liep heel snel.
first | eerste | Zij werd eerste.
last | laatste | Ik werd laatste, maar ik ben gefinisht!
cheer | aanmoedigen | Mensen moedigden de lopers aan.
crowd | het publiek | Het publiek was erg luidruchtig.
friend | de vriend | Ik loop hard met mijn vriend.
team | het team | Ons team won de estafette.
coach | de trainer | Mijn trainer zegt dat ik sneller word.
morning | de ochtend | Ik loop graag 's ochtends hard.
evening | de avond | 's Avonds is het koeler.
hot | warm; heet | Het is nu te warm om te lopen.
cold | koud | Het is koud vanochtend.
rain | de regen | We liepen in de regen.
sun | de zon | De zon is sterk vandaag.
wind | de wind | De wind was erg sterk.
hill | de heuvel | De heuvel op rennen is zwaar.
uphill | bergop | Het laatste stuk is bergop.
downhill | bergaf | Wees voorzichtig als je bergaf rent.
rest | rusten | Rust één minuut.
sleep | slapen | Slaap goed voor een wedstrijd.
banana | de banaan | Ik eet een banaan voordat ik ga lopen.
energy | de energie | Ik heb vandaag veel energie.
strong | sterk | Hardlopen maakt je benen sterk.
healthy | gezond | Hardlopen houdt me gezond.
fit | fit | Ik wil fit worden.
goal | het doel | Mijn doel is tien kilometer te lopen.
dream | de droom | Mijn droom is een marathon lopen.
try | proberen | Probeer elke dag een beetje te lopen.
far | ver | Hoe ver heb je gelopen?
long | lang | Dat was een lange loop.
short | kort | Vandaag is een korte loop.
easy | makkelijk; rustig | De loop van vandaag is rustig.
hard | zwaar; moeilijk | De wedstrijd was zwaar.
again | weer; opnieuw | Laten we morgen weer gaan lopen.
every day | elke dag | Ik loop elke dag hard.
weekend | het weekend | In het weekend lopen we lang.
alone | alleen | Ik loop graag alleen.
together | samen | Laten we samen lopen.
music | de muziek | Ik luister naar muziek als ik hardloop.
phone | de telefoon | Ik heb mijn telefoon in mijn zak.
map | de kaart; de plattegrond | Kijk naar de routekaart.
number | het startnummer | Mijn startnummer is 1024.
sign up | inschrijven | Schrijf je op tijd in; de loop zit snel vol.
ready | klaar | Klaar voor de start, af!
go | gaan | Af! Begin te rennen!
stop | stoppen | Stop als je je niet lekker voelt.
slow down | vertragen; afremmen | Ga langzamer op de heuvel.
speed up | versnellen | Versnel aan het einde.
pass | inhalen | Ik heb drie lopers ingehaald.
fall | vallen | Pas op dat je niet valt.
hurt | pijn doen | Mijn enkel doet pijn.
sore | pijnlijk; stijf | Ik heb vandaag spierpijn in mijn benen.
stretch | rekken | Rek je na het lopen.
shower | de douche | Neem een douche na het lopen.
towel | de handdoek | Neem een handdoek mee.
sunscreen | de zonnebrandcrème | Smeer zonnebrandcrème op.
sunglasses | de zonnebril | Ik loop met een zonnebril.
headband | de hoofdband | Een hoofdband houdt het zweet tegen.
proud | trots | Ik ben trots op mijn eerste wedstrijd.
happy | blij | Hardlopen maakt me blij.
fun | leuk | De funrun was geweldig.
fun run | de funrun | De hele familie liep de funrun.
step | de pas; de stap | Zet kleine passen bergop.
`,
  phrases: `
Do you like running? | Loop je graag hard?
I run every morning. | Ik loop elke ochtend hard.
Let's go for a run. | Laten we gaan hardlopen.
Do you want to run with me? | Wil je met me meelopen?
Where do you usually run? | Waar loop je meestal hard?
I run in the park near my home. | Ik loop in het park bij mij in de buurt.
How far did you run? | Hoe ver heb je gelopen?
I ran five kilometers. | Ik heb vijf kilometer gelopen.
How long did it take? | Hoe lang deed je erover?
It took me thirty minutes. | Ik deed er dertig minuten over.
I'm not very fast. | Ik ben niet zo snel.
Let's run slowly. | Laten we rustig lopen.
Wait for me! | Wacht op me!
You're too fast for me. | Je bent te snel voor mij.
I need to walk for a minute. | Ik moet even een minuutje wandelen.
I'm out of breath. | Ik ben buiten adem.
Breathe in through your nose. | Adem in door je neus.
Keep going! | Doorgaan!
You can do it! | Je kunt het!
Almost there! | Bijna daar!
Only one more kilometer! | Nog maar één kilometer!
Don't stop now! | Niet nu stoppen!
Good job! | Goed gedaan!
I did it! | Het is me gelukt!
I finished my first race! | Ik heb mijn eerste wedstrijd uitgelopen!
I got a medal! | Ik heb een medaille gekregen!
I'm so tired. | Ik ben zo moe.
My legs are sore. | Ik heb spierpijn in mijn benen.
My feet hurt. | Mijn voeten doen pijn.
I need some water. | Ik heb wat water nodig.
Drink some water. | Drink wat water.
Don't forget your water bottle. | Vergeet je waterfles niet.
It's too hot to run now. | Het is nu te warm om te lopen.
Let's run early in the morning. | Laten we 's ochtends vroeg lopen.
It's raining. Let's run tomorrow. | Het regent. Laten we morgen lopen.
Put on sunscreen before you run. | Smeer zonnebrandcrème op voordat je gaat lopen.
Wear a cap in the sun. | Draag een pet in de zon.
I need new running shoes. | Ik heb nieuwe hardloopschoenen nodig.
These shoes are very comfortable. | Deze schoenen zitten heel lekker.
Tie your shoelaces. | Strik je veters.
Warm up before you run. | Warm op voordat je gaat lopen.
Stretch after your run. | Rek je na het lopen.
I run three times a week. | Ik loop drie keer per week hard.
I want to run a 5K. | Ik wil vijf kilometer lopen.
I signed up for a race. | Ik heb me ingeschreven voor een loop.
The race is next Sunday. | De loop is volgende zondag.
What time does the race start? | Hoe laat begint de loop?
The race starts at six. | De loop begint om zes uur.
Where is the starting line? | Waar is de start?
Where is the finish line? | Waar is de finish?
Here's your race number. | Hier is je startnummer.
Good luck in your race! | Succes met je loop!
Have fun! | Veel plezier!
Look, there's the finish line! | Kijk, daar is de finish!
Everyone is cheering for you. | Iedereen moedigt je aan.
Go, go, go! | Hup, hup, hup!
I want to beat my time. | Ik wil mijn tijd verbeteren.
I want to get faster. | Ik wil sneller worden.
I want to lose weight. | Ik wil afvallen.
Running makes me feel good. | Van hardlopen voel ik me goed.
Running is good for your heart. | Hardlopen is goed voor je hart.
I listen to music when I run. | Ik luister naar muziek als ik hardloop.
I like to run with friends. | Ik loop graag met vrienden.
I like to run alone. | Ik loop graag alleen.
Let's run around the lake. | Laten we rond het meer lopen.
One lap is 400 meters. | Eén ronde is 400 meter.
I ran ten laps. | Ik heb tien rondes gelopen.
Let's take a break. | Laten we even pauzeren.
I'm ready. Let's go! | Ik ben klaar. Laten we gaan!
Slow down on the hill. | Ga langzamer op de heuvel.
Watch out for cars! | Pas op voor auto's!
Run on the left side. | Loop aan de linkerkant.
Be careful. The road is wet. | Voorzichtig. De weg is nat.
I fell down. | Ik ben gevallen.
Are you okay? | Gaat het?
My ankle hurts. | Mijn enkel doet pijn.
I need to stop. | Ik moet stoppen.
Let's walk back. | Laten we teruglopen.
Eat a banana before you run. | Eet een banaan voordat je gaat lopen.
Don't eat too much before running. | Eet niet te veel voor het hardlopen.
Sleep early tonight. | Ga vanavond vroeg slapen.
I have a race tomorrow. | Ik heb morgen een wedstrijd.
I'm a little nervous. | Ik ben een beetje zenuwachtig.
Don't worry. Just enjoy it. | Maak je geen zorgen. Geniet er gewoon van.
What was your time? | Wat was je tijd?
My time was 28 minutes. | Mijn tijd was 28 minuten.
That's a great time! | Dat is een geweldige tijd!
You're getting faster! | Je wordt sneller!
I run to stay healthy. | Ik loop hard om gezond te blijven.
My dream is to run a marathon. | Mijn droom is een marathon lopen.
A marathon is very long. | Een marathon is heel lang.
My dad runs marathons. | Mijn vader loopt marathons.
Let's run together next week. | Laten we volgende week samen lopen.
See you at the park! | Tot in het park!
I love running in the morning. | Ik loop heel graag 's ochtends.
The air is fresh in the morning. | 's Ochtends is de lucht fris.
I'm so happy I finished. | Ik ben zo blij dat ik het gehaald heb.
Thank you for running with me. | Bedankt dat je met me meeliep.
Same time tomorrow? | Morgen zelfde tijd?
I feel great after a run. | Na het lopen voel ik me geweldig.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("running", {
  words: `
marathon | de marathon | Een marathon is 42,195 kilometer.
half marathon | de halve marathon | Ik train voor een halve marathon.
5K | de 5 kilometer | Mijn eerste loop was een 5 kilometer.
10K | de 10 kilometer | Ze liep de 10 kilometer in minder dan een uur.
bib | het startnummer | Speld je startnummer op de voorkant van je shirt.
pace | het tempo | Wat is je marathontempo?
split | de tussentijd | Mijn eerste tussentijd was te snel.
personal best | het persoonlijk record | Ik heb vandaag een nieuw persoonlijk record gelopen.
training plan | het trainingsschema | Ik volg een trainingsschema van zestien weken.
long run | de duurloop | Mijn lange duurloop doe ik op zondag.
easy run | de rustige duurloop | De meeste van je lopen moeten rustig zijn.
tempo run | de tempoloop | Een tempoloop voelt comfortabel zwaar.
interval | de interval | We liepen acht intervallen van 400 meter.
hill repeats | de heuveltraining | Heuveltraining maakt je sterker.
warm-up | de warming-up | Doe een warming-up van tien minuten.
cool-down | de cooling-down | Sla de cooling-down niet over.
foam roller | de foamroller | Na lange lopen gebruik ik een foamroller.
cushioning | de demping | Deze schoenen hebben veel demping.
insoles | de inlegzolen | Speciale inlegzolen hielpen mijn voeten.
chafing | het schuren | Gebruik balsem om schuren te voorkomen.
blister | de blaar | Ik kreeg een blaar op mijn teen.
cramp | de kramp | Bij 35 kilometer kreeg ik kramp.
side stitch | de zijsteek | Door een zijsteek moest ik langzamer.
shin splints | de scheenbeenklachten | Te veel te snel lopen veroorzaakt scheenbeenklachten.
runner's knee | de lopersknie | Krachttraining helpt een lopersknie te voorkomen.
hydration | het drinken; de hydratatie | Genoeg drinken is cruciaal bij warm weer.
water station | de waterpost | Er is elke vijf kilometer een waterpost.
aid station | de verzorgingspost | De verzorgingspost heeft bananen en sportdrank.
energy gel | de energiegel | Neem elke 45 minuten een energiegel.
sports drink | de sportdrank | Sportdrank vult verloren zout aan.
carbohydrates | de koolhydraten | Eet veel koolhydraten voor de wedstrijd.
carb-loading | het koolhydraatstapelen | Het koolhydraatstapelen begint twee dagen voor de marathon.
rest day | de rustdag | Neem minstens één rustdag per week.
recovery | het herstel | Herstel hoort bij de training.
taper | afbouwen | Ik bouw twee weken voor een marathon af.
registration | de inschrijving | De inschrijving gaat in juni open.
entry fee | het inschrijfgeld | Het inschrijfgeld is 1.500 dollar.
starting gun | het startschot | Het startschot klinkt om zes uur 's ochtends.
starting corral | het startvak | Zoek je startvak op aan de hand van de kleur van je startnummer.
wave start | de golfstart | De loop heeft een golfstart om drukte te voorkomen.
chip timing | de chiptijdregistratie | Chiptijdregistratie meet je exacte tijd.
finish time | de eindtijd | Mijn eindtijd was 4:28.
finisher medal | de finishermedaille | De finishermedaille is dit jaar prachtig.
cutoff time | de sluitingstijd | De sluitingstijd is zes uur.
pacer | de pacer; de haas | Ik volgde de pacer van vier uur.
course | het parcours | Het parcours is vlak en snel.
route | de route | De route loopt langs de rivier.
elevation | het hoogteverschil | Het parcours heeft weinig hoogteverschil.
headwind | de tegenwind | We liepen tien kilometer tegen de wind in.
humidity | de luchtvochtigheid | Door de luchtvochtigheid was ademen moeilijk.
heatstroke | de zonnesteek; de oververhitting | Ga langzamer om oververhitting te voorkomen.
GPS watch | het gps-horloge | Mijn gps-horloge houdt mijn afstand bij.
heart rate monitor | de hartslagmeter | Een hartslagmeter houdt me in de juiste zone.
running app | de hardloopapp | Ik registreer elke loop in een hardloopapp.
running club | de hardloopclub; de loopgroep | Ik ben lid geworden van een loopgroep.
treadmill | de loopband | Als het regent, loop ik op de loopband.
trail running | het trailrunning | Trailrunning is geweldig voor je evenwicht.
mileage | de weekafstand | Mijn weekafstand is ongeveer 50 kilometer.
cadence | de pasfrequentie | Verhoog je pasfrequentie om de impact te verminderen.
stride | de pas | Maak je pas niet te lang.
running form | de looptechniek | Een goede looptechniek bespaart energie.
negative split | de negatieve split | Ik liep een negatieve split.
hit the wall | tegen de man met de hamer aanlopen | Bij 32 kilometer kwam ik de man met de hamer tegen.
second wind | de tweede adem | Na de heuvel kreeg ik mijn tweede adem.
DNF | de DNF; niet gefinisht | Door een kramp moest ik uitstappen.
age group | de leeftijdscategorie | Zij won haar leeftijdscategorie.
qualifying time | de kwalificatietijd | Voor Boston heb je een kwalificatietijd nodig.
relay | de estafette | Ons kantoor deed mee aan een marathonestafette.
sprint | sprinten | Sprint de laatste 200 meter.
reflective vest | het reflecterende hesje | Draag 's avonds een reflecterend hesje.
headlamp | de hoofdlamp | Een hoofdlamp is handig voor vroege lopen.
compression socks | de compressiesokken | Compressiesokken kunnen het herstel helpen.
sports bra | de sportbeha | Een goede sportbeha is essentieel.
anti-chafe balm | de anti-schuurbalsem | Smeer anti-schuurbalsem op je voeten.
motivation | de motivatie | Een wedstrijd geeft me motivatie om te trainen.
consistency | de regelmaat | Regelmaat is belangrijker dan snelheid.
injury | de blessure | Rust als je een blessure hebt.
physiotherapist | de fysiotherapeut | Mijn fysiotherapeut heeft mijn knie hersteld.
massage | de massage | Een massage helpt na een marathon.
ice bath | het ijsbad | Sommige lopers nemen na een wedstrijd een ijsbad.
electrolytes | de elektrolyten | Elektrolyten voorkomen kramp.
salt tablets | de zouttabletten | Zouttabletten helpen op warme wedstrijddagen.
night run | de avondloop | De stad organiseert 's zomers een avondloop.
virtual race | de virtuele loop | Ik liep een virtuele loop op mijn eigen route.
race day | de wedstrijddag | Probeer op de wedstrijddag niets nieuws.
race pack | het startpakket | Haal je startpakket op zaterdag op.
volunteer | de vrijwilliger | Bedank de vrijwilligers bij de waterposten.
spectator | de toeschouwer | Toeschouwers stonden langs het parcours.
cheer zone | de aanmoedigingszone | De aanmoedigingszone gaf me energie.
marathoner | de marathonloper | Hij is zijn hele leven al marathonloper.
running buddy | het loopmaatje | Mijn loopmaatje houdt me gemotiveerd.
streak | de reeks | Ik heb een reeks van 100 dagen achter elkaar gelopen.
pace chart | het temposchema | Ik schreef mijn temposchema op mijn arm.
race belt | de startnummerband | Een startnummerband houdt je startnummer vast.
hydration vest | het drinkvest | Op trails draag ik een drinkvest.
kilometer marker | het kilometerbord | Ik passeerde het bord van 30 kilometer.
porta-potty | de dixi | De rij voor de dixi was lang.
pacing band | het tempobandje | Mijn tempobandje toont elke tussentijd.
running belt | de hardloopriem | Mijn telefoon past in mijn hardloopriem.
sweat-wicking | vochtafvoerend | Draag vochtafvoerende kleding.
off to a running start | een vliegende start | We hebben een vliegende start gemaakt.
pace yourself | je krachten verdelen | Verdeel je krachten; het is een lange wedstrijd.
neck and neck | nek aan nek | Ze liepen nek aan nek.
the finish line | de finish | Ik zie de finish al!
in the running | nog in de race | Ze is nog in de race.
out of the running | uit de race | Hij is uit de race.
on the run | onderweg; in de haast | Ik at mijn ontbijt onderweg.
run circles around | iemand ver de baas zijn | Zij is me ver de baas.
off and running | goed op gang | Het project is goed op gang.
run for your life | rennen voor je leven | Ren voor je leven!
hit your stride | je ritme vinden | Na tien kilometer vind je je ritme.
run in the family | in de familie zitten | Snelheid lijkt in de familie te zitten.
quick off the mark | snel van start | Hij is snel van start.
`,
  phrases: `
I'm training for the Taipei Marathon. | Ik train voor de marathon van Taipei.
This will be my first full marathon. | Dit wordt mijn eerste hele marathon.
I've done a few half marathons before. | Ik heb al een paar halve marathons gelopen.
What's your goal time? | Wat is je streeftijd?
I'm aiming to finish under four hours. | Ik wil binnen vier uur finishen.
I just want to finish without walking. | Ik wil gewoon finishen zonder te wandelen.
What pace are you running? | Welk tempo loop je?
I'm running about six minutes per kilometer. | Ik loop ongeveer zes minuten per kilometer.
I set a new personal best today! | Ik heb vandaag een nieuw persoonlijk record gelopen!
I knocked two minutes off my time. | Ik ben twee minuten sneller geworden.
I'm following a sixteen-week training plan. | Ik volg een trainingsschema van zestien weken.
I run about forty kilometers a week. | Ik loop ongeveer veertig kilometer per week.
I do my long run on Sunday mornings. | Mijn lange duurloop doe ik op zondagochtend.
Most of my runs are easy runs. | De meeste van mijn lopen zijn rustige duurlopen.
Today is interval training on the track. | Vandaag is het intervaltraining op de baan.
We did eight 400-meter repeats. | We liepen acht keer 400 meter.
Tempo runs are tough but worth it. | Tempolopen zijn zwaar maar de moeite waard.
Hill repeats really build strength. | Heuveltraining maakt je echt sterker.
Don't skip your rest days. | Sla je rustdagen niet over.
I'm tapering this week. | Ik bouw deze week af.
I'm carb-loading for Sunday's race. | Ik stapel koolhydraten voor de wedstrijd van zondag.
Have you picked up your race pack? | Heb je je startpakket al opgehaald?
Pin your bib on the front of your shirt. | Speld je startnummer op de voorkant van je shirt.
Which starting corral are you in? | In welk startvak sta jij?
I'll follow the four-hour pacer. | Ik volg de pacer van vier uur.
Don't go out too fast. | Begin niet te snel.
Run your own race. | Loop je eigen wedstrijd.
Stay with the group as long as you can. | Blijf zo lang mogelijk bij de groep.
There's a water station every five kilometers. | Er is elke vijf kilometer een waterpost.
Grab a cup and keep moving. | Pak een beker en loop door.
Take an energy gel every forty-five minutes. | Neem elke vijfenveertig minuten een energiegel.
I hit the wall at 32 kilometers. | Bij 32 kilometer kwam ik de man met de hamer tegen.
I got a cramp in my calf. | Ik kreeg kramp in mijn kuit.
I had to walk the last few kilometers. | Ik moest de laatste paar kilometer wandelen.
I got my second wind after the bridge. | Na de brug kreeg ik mijn tweede adem.
The last ten kilometers were the hardest. | De laatste tien kilometer waren het zwaarst.
The crowd kept me going. | Het publiek hield me op de been.
I sprinted to the finish line. | Ik sprintte naar de finish.
I crossed the finish line in 3:58! | Ik kwam over de finish in 3:58!
I ran a negative split. | Ik liep een negatieve split.
I missed my goal by two minutes. | Ik miste mijn doel met twee minuten.
I had to DNF because of a knee injury. | Ik moest uitstappen door een knieblessure.
My GPS watch says I ran 42.6 kilometers. | Volgens mijn gps-horloge heb ik 42,6 kilometer gelopen.
The course was flat and fast. | Het parcours was vlak en snel.
The humidity made it really tough. | Door de luchtvochtigheid was het echt zwaar.
We ran into a headwind on the way back. | Op de terugweg hadden we tegenwind.
The cutoff time is six and a half hours. | De sluitingstijd is zes en een half uur.
Registration opens next month. | De inschrijving gaat volgende maand open.
The race sold out in ten minutes. | De loop was binnen tien minuten uitverkocht.
The entry fee is quite expensive. | Het inschrijfgeld is behoorlijk duur.
I joined a running club last year. | Vorig jaar ben ik lid geworden van een loopgroep.
We meet every Wednesday night at the track. | We komen elke woensdagavond samen op de baan.
My running buddy keeps me motivated. | Mijn loopmaatje houdt me gemotiveerd.
I log all my runs in an app. | Ik registreer al mijn lopen in een app.
I prefer running outdoors to the treadmill. | Ik loop liever buiten dan op de loopband.
I tried trail running for the first time. | Ik heb voor het eerst trailrunning geprobeerd.
Running downhill is hard on the knees. | Bergaf lopen is zwaar voor de knieën.
I'm working on my running form. | Ik werk aan mijn looptechniek.
Try to increase your cadence a little. | Probeer je pasfrequentie wat te verhogen.
Don't overstride. | Maak je passen niet te lang.
Relax your shoulders. | Ontspan je schouders.
Keep your arms at ninety degrees. | Houd je armen in een hoek van negentig graden.
I'm getting shin splints. | Ik krijg last van mijn scheenbenen.
I think I have runner's knee. | Ik denk dat ik een lopersknie heb.
I'm seeing a physiotherapist for my knee. | Ik ga naar een fysiotherapeut voor mijn knie.
Increase your mileage by no more than ten percent a week. | Verhoog je weekafstand met niet meer dan tien procent per week.
Listen to your body. | Luister naar je lichaam.
If it hurts, take a day off. | Als het pijn doet, neem dan een dag rust.
I use a foam roller after long runs. | Na lange lopen gebruik ik een foamroller.
An ice bath helps my legs recover. | Een ijsbad helpt mijn benen herstellen.
These shoes have great cushioning. | Deze schoenen hebben geweldige demping.
Replace your shoes every 600 to 800 kilometers. | Vervang je schoenen elke 600 tot 800 kilometer.
Don't wear new shoes on race day. | Draag op de wedstrijddag geen nieuwe schoenen.
Don't try anything new on race day. | Probeer op de wedstrijddag niets nieuws.
Use anti-chafe balm on your feet. | Gebruik anti-schuurbalsem op je voeten.
I got a blister on my toe. | Ik kreeg een blaar op mijn teen.
Wear a reflective vest when it's dark. | Draag een reflecterend hesje als het donker is.
I'm doing a night run this weekend. | Dit weekend loop ik een avondloop.
How do you stay motivated in winter? | Hoe blijf je in de winter gemotiveerd?
Consistency is more important than speed. | Regelmaat is belangrijker dan snelheid.
I'm running for charity this year. | Dit jaar loop ik voor het goede doel.
I raised 20,000 dollars for the children's hospital. | Ik heb 20.000 dollar opgehaald voor het kinderziekenhuis.
Thank you, volunteers! | Dank jullie wel, vrijwilligers!
I'll be cheering at the 30K mark. | Ik sta aan te moedigen bij kilometer 30.
Look for me at kilometer 35. | Zoek me bij kilometer 35.
I need to qualify for Boston. | Ik moet me kwalificeren voor Boston.
Tokyo uses a lottery, so it's hard to get in. | Tokio werkt met een loting, dus het is moeilijk om erin te komen.
My recovery took about a week. | Mijn herstel duurde ongeveer een week.
I'm taking it easy this week. | Ik doe het deze week rustig aan.
I'm already planning my next race. | Ik plan mijn volgende wedstrijd al.
Running clears my head. | Hardlopen maakt mijn hoofd leeg.
I do my best thinking when I run. | Tijdens het hardlopen denk ik het best na.
Running is cheaper than therapy. | Hardlopen is goedkoper dan therapie.
Every runner has bad days. | Elke loper heeft slechte dagen.
Respect the distance. | Heb respect voor de afstand.
See you at the start line! | Tot bij de start!
The marathon starts when you reach 30 kilometers. | De marathon begint pas bij 30 kilometer.
I'm proud of every kilometer. | Ik ben trots op elke kilometer.
Pain is temporary, but the medal is forever. | Pijn is tijdelijk, maar de medaille is voor altijd.
Which race are you doing next? | Welke loop doe je hierna?
`,
});

// ---------- 高級 Advanced ----------
addDutch("running", {
  words: `
VO2 max | de VO2max | Intervallen kunnen je VO2max verhogen.
lactate threshold | de lactaatdrempel | Tempolopen verbeteren je lactaatdrempel.
aerobic base | de aerobe basis | Rustige kilometers bouwen je aerobe basis op.
anaerobic | anaeroob | Sprints zijn anaerobe inspanningen.
heart rate zones | de hartslagzones | Train op hartslagzones, niet op ego.
zone 2 | de zone 2 | Het meeste van mijn lopen is in zone 2.
periodization | de periodisering | Periodisering verdeelt de training in fasen.
base building | de basisopbouw | De basisopbouw duurt ongeveer acht weken.
peak week | de piekweek | De piekweek was 90 kilometer.
overtraining syndrome | het overtrainingssyndroom | Constante vermoeidheid kan wijzen op het overtrainingssyndroom.
plantar fasciitis | de fasciitis plantaris | Door fasciitis plantaris deed elke stap pijn.
IT band syndrome | het ITB-syndroom; de lopersknie | Het ITB-syndroom geeft pijn aan de buitenkant van de knie.
stress fracture | de stressfractuur | Door een stressfractuur lag ze maanden uit.
Achilles tendinitis | de achillespeesontsteking | Door heuveltraining speelde mijn achillespeesontsteking op.
gait analysis | de loopanalyse | Uit een loopanalyse bleek dat ik te lange passen maak.
overpronation | de overpronatie | Stabiliteitsschoenen kunnen helpen bij overpronatie.
heel strike | de hiellanding | Een hiellanding is niet altijd slecht.
forefoot strike | de voorvoetlanding | Sprinters landen meestal op de voorvoet.
carbon-plated shoes | de schoenen met carbonplaat | Schoenen met een carbonplaat hebben de topsport veranderd.
super shoes | de superschoenen | Critici zeggen dat superschoenen records vertekenen.
running economy | de loopeconomie | Krachttraining verbetert de loopeconomie.
glycogen | het glycogeen | Je spieren slaan glycogeen op als brandstof.
bonk | instorten; leeglopen | Bij 35 kilometer stortte ik in omdat ik niet had gegeten.
hyponatremia | de hyponatriëmie | Te veel water drinken kan hyponatriëmie veroorzaken.
rhabdomyolysis | de rabdomyolyse | Extreme inspanning kan rabdomyolyse uitlokken.
heat acclimatization | de hitte-acclimatisatie | Wennen aan de hitte duurt ongeveer twee weken.
altitude training | de hoogtetraining | Keniaanse lopers profiteren van hoogtetraining.
even pacing | het gelijkmatige tempo | Een gelijkmatig tempo is de efficiëntste strategie.
race strategy | de wedstrijdstrategie | Mijn wedstrijdstrategie was me in te houden tot 30 kilometer.
drafting | uit de wind lopen | Uit de wind lopen achter anderen bespaart energie.
surge | de versnelling | Hij plaatste een versnelling op de laatste heuvel.
finishing kick | de eindsprint | Ze heeft een verwoestende eindsprint.
world record | het wereldrecord | Het wereldrecord is iets meer dan twee uur.
sub-two-hour | onder de twee uur | Een marathon onder de twee uur was ooit ondenkbaar.
doping | de doping | Dopingschandalen hebben de langeafstandsloop getroffen.
biological passport | het biologisch paspoort | Het biologisch paspoort volgt de bloedwaarden van atleten.
elite field | het elitedeelnemersveld | De elitelopers starten vijf minuten eerder.
pacemaker | de haas | De hazen stappen na 30 kilometer uit.
prize money | het prijzengeld | Het prijzengeld trekt toplopers aan.
appearance fee | het startgeld | Sterren krijgen startgeld.
mass participation | de massadeelname | Loopevenementen met massadeelname zijn enorm gegroeid.
charity runner | de goededoelenloper | Goededoelenlopers halen geld op voor goede doelen.
bib transfer | de overdracht van startnummers | Onofficiële overdracht van startnummers is verboden.
course record | het parcoursrecord | Het parcoursrecord sneuvelde dit jaar.
net time | de netto tijd | Je netto tijd begint als je over de mat loopt.
gun time | de bruto tijd | Officiële uitslagen gebruiken de bruto tijd.
World Marathon Majors | de World Marathon Majors | Ze heeft alle zes de World Marathon Majors gelopen.
ultramarathon | de ultramarathon | Een ultramarathon is langer dan 42 kilometer.
trail ultra | de trailultra | De trailultra had 3.000 hoogtemeters.
vertical gain | de hoogtemeters | Het parcours heeft enorm veel hoogtemeters.
runner's high | de runner's high | Na tien kilometer voelde ik een runner's high.
endorphins | de endorfines | Hardlopen maakt endorfines vrij.
mental toughness | de mentale weerbaarheid | De laatste tien kilometer testen je mentale weerbaarheid.
visualization | de visualisatie | Visualisatie helpt me rustig te blijven op de wedstrijddag.
mantra | de mantra | Mijn mantra is "nog één kilometer".
recovery run | de herstelloop | Een herstelloop moet heel rustig aanvoelen.
deload week | de herstelweek | Ik neem elke maand een herstelweek.
cross-training | de crosstraining | Fietsen is goede crosstraining.
strength training | de krachttraining | Krachttraining vermindert het blessurerisico.
plyometrics | de plyometrie | Plyometrie verbetert de explosiviteit.
mobility | de mobiliteit | Mobiliteitsoefeningen houden mijn heupen gezond.
sleep hygiene | de slaaphygiëne | Een goede slaaphygiëne versnelt het herstel.
fueling strategy | de voedingsstrategie | Test je voedingsstrategie tijdens lange lopen.
gut training | de darmtraining | Darmtraining helpt je meer koolhydraten op te nemen.
caffeine | de cafeïne | Cafeïne kan het uithoudingsvermogen verbeteren.
sweat rate | de zweetsnelheid | Weeg jezelf om je zweetverlies te schatten.
sodium loss | het natriumverlies | Mensen die veel zweten verliezen veel natrium.
cardiac arrest | de hartstilstand | Een hartstilstand tijdens een wedstrijd is zeldzaam, maar komt voor.
AED | de AED | Langs het parcours staan vrijwilligers met een AED.
medical tent | de medische post | Hij ging met kramp naar de medische post.
heat illness | de hitteziekte | Hitteklachten nemen sterk toe boven de 28 graden.
wet-bulb temperature | de natteboltemperatuur | Wedstrijden kunnen worden afgelast als de natteboltemperatuur te hoog is.
air quality | de luchtkwaliteit | Controleer de luchtkwaliteit voordat je buiten gaat lopen.
cup-free | bekervrij | Het is een bekervrije loop, dus neem je eigen beker mee.
sustainability | de duurzaamheid | De marathon heeft een duurzaamheidsplan.
road closure | de wegafsluiting | De marathon zorgt voor wegafsluitingen in het centrum.
lottery entry | de loting | Tokio werkt met een lotingsysteem.
good-for-age | de leeftijdsgebonden kwalificatietijd | Hij kwam erin met een leeftijdsgebonden kwalificatietijd.
race-day nerves | de wedstrijdzenuwen | Wedstrijdzenuwen zijn normaal.
dropout rate | het uitvalpercentage | Door de hitte steeg het uitvalpercentage.
taper madness | de afbouwonrust | Door de afbouwonrust worden lopers rusteloos.
progression run | de progressieve duurloop | Een progressieve duurloop eindigt sneller dan hij begint.
fartlek | de fartlek | Fartlek wisselt snel en rustig lopen af.
threshold run | de drempelloop | Een drempelloop is ongeveer je wedstrijdtempo voor één uur.
strides | de versnellingen | Doe na rustige lopen vier versnellingen.
form drills | de loopscholing | Loopscholing verbetert de coördinatie.
biomechanics | de biomechanica | Biomechanica verklaart hoe je beweegt.
ground contact time | de grondcontacttijd | Toplopers hebben een zeer korte grondcontacttijd.
vertical oscillation | de verticale oscillatie | Veel op en neer bewegen kost energie.
training load | de trainingsbelasting | Verhoog de trainingsbelasting geleidelijk.
acute-to-chronic ratio | de acute-chronische verhouding | Een hoge acute-chronische verhouding verhoogt het blessurerisico.
heart rate variability | de hartslagvariabiliteit | Een lage hartslagvariabiliteit kan wijzen op vermoeidheid.
resting heart rate | de rusthartslag | Mijn rusthartslag daalde tot 48.
polarized training | de gepolariseerde training | Gepolariseerde training combineert heel rustige en heel zware trainingen.
double threshold | de dubbele drempeltraining | Noorse lopers maakten dagen met dubbele drempeltraining populair.
lactate testing | de lactaattest | Een lactaattest bepaalt de trainingsintensiteit.
metabolic efficiency | de metabole efficiëntie | Lange rustige lopen verbeteren de metabole efficiëntie.
energy availability | de energiebeschikbaarheid | Een lage energiebeschikbaarheid schaadt de botgezondheid.
RED-S | de RED-S | RED-S kan stressfracturen veroorzaken.
stride length | de paslengte | De paslengte neemt toe naarmate je fitter wordt.
it's a marathon, not a sprint | het is een marathon, geen sprint | Onthoud: het is een marathon, geen sprint.
go the distance | het volhouden tot het einde | Ik weet dat je het tot het einde volhoudt.
the home stretch | de laatste rechte lijn | We zitten in de laatste rechte lijn!
run the gauntlet | door een spervuur heen moeten | Hij moest door een spervuur van journalisten heen.
run out of steam | de puf verliezen | Tegen het einde raak ik altijd de puf kwijt.
run rings around | iemand ver de baas zijn | Jonge lopers zijn ons ver de baas.
a head start | een voorsprong | Door vroeg te trainen had ik een voorsprong.
jump the gun | te vroeg van start gaan | Ga bij de start niet te vroeg weg.
the long haul | de lange termijn | Hardlopen is voor de lange termijn.
in it for the long haul | er voor de lange termijn in zitten | Ik ga ervoor op de lange termijn.
cross the finish line | over de finish komen | Ik huilde toen ik haar over de finish zag komen.
pass the baton | het stokje overdragen | Het is tijd om het stokje over te dragen.
keep pace | bijhouden | Het is moeilijk om hem bij te houden.
outrun | ontlopen | Een slecht dieet kun je niet ontlopen.
slow and steady wins the race | langzaam maar zeker wint de race | Langzaam maar zeker wint de race.
`,
  phrases: `
Most of my training is in zone 2 to build my aerobic base. | Ik train vooral in zone 2 om mijn aerobe basis op te bouwen.
I follow an 80/20 approach: mostly easy, some very hard. | Ik volg de 80/20-aanpak: vooral rustig, soms heel zwaar.
Threshold sessions raise the pace you can hold for an hour. | Drempeltrainingen verhogen het tempo dat je een uur kunt volhouden.
Intervals at VO2 max pace are brutal but effective. | Intervallen op VO2max-tempo zijn slopend maar effectief.
I've plateaued, so I'm changing my training stimulus. | Ik stagneer, dus ik verander mijn trainingsprikkel.
Periodization lets you peak at exactly the right time. | Met periodisering piek je precies op het juiste moment.
My coach adjusts the plan based on my heart rate variability. | Mijn trainer past het schema aan op basis van mijn hartslagvariabiliteit.
A rising resting heart rate is a warning sign of overtraining. | Een stijgende rusthartslag is een waarschuwingssignaal voor overtraining.
I'm managing my training load to avoid injury. | Ik bewaak mijn trainingsbelasting om blessures te voorkomen.
Injuries usually come from doing too much, too soon. | Blessures komen meestal door te veel, te snel.
Strength training has made me far more resilient. | Door krachttraining ben ik veel beter bestand tegen blessures.
I cross-train on the bike to reduce impact. | Ik doe crosstraining op de fiets om de belasting te verminderen.
A gait analysis showed I was overstriding. | Uit een loopanalyse bleek dat ik te lange passen maakte.
Changing your foot strike won't fix everything. | Je landing veranderen lost niet alles op.
Carbon-plated shoes improve running economy by a few percent. | Schoenen met een carbonplaat verbeteren de loopeconomie met een paar procent.
Super shoes have made it hard to compare records across eras. | Door superschoenen zijn records uit verschillende tijdperken moeilijk te vergelijken.
Governing bodies now limit the stack height of racing shoes. | Sportbonden beperken nu de zooldikte van wedstrijdschoenen.
Your muscles can only store about ninety minutes' worth of glycogen. | Je spieren kunnen maar voor ongeveer negentig minuten glycogeen opslaan.
Without fueling, almost everyone bonks in a marathon. | Zonder bijvoeding stort bijna iedereen in tijdens een marathon.
Elite runners now take in up to 120 grams of carbs an hour. | Toplopers nemen nu tot 120 gram koolhydraten per uur.
Gut training lets your stomach handle race-day fueling. | Met darmtraining kan je maag de voeding op de wedstrijddag aan.
Drinking to thirst is safer than forcing down water. | Drinken op dorst is veiliger dan water naar binnen werken.
Overdrinking can cause hyponatremia, which can be fatal. | Te veel drinken kan hyponatriëmie veroorzaken, en dat kan dodelijk zijn.
Heat acclimatization can take two weeks. | Wennen aan de hitte kan twee weken duren.
In hot, humid conditions, adjust your goal pace. | Pas bij warm, vochtig weer je streeftempo aan.
Races are increasingly cancelled because of extreme heat. | Wedstrijden worden steeds vaker afgelast door extreme hitte.
Wet-bulb temperature is a better guide than air temperature. | De natteboltemperatuur is een betere maatstaf dan de luchttemperatuur.
Even pacing is almost always the fastest strategy. | Een gelijkmatig tempo is bijna altijd de snelste strategie.
A slight negative split is the hallmark of a well-judged race. | Een licht negatieve split is het kenmerk van een goed ingedeelde wedstrijd.
Banking time early usually backfires. | Vroeg tijd sparen pakt meestal verkeerd uit.
Drafting behind a group saves a surprising amount of energy. | Uit de wind lopen achter een groep bespaart verrassend veel energie.
The race was decided by a surge at 35 kilometers. | De wedstrijd werd beslist door een versnelling bij 35 kilometer.
She has the best finishing kick in the field. | Ze heeft de beste eindsprint van het deelnemersveld.
The sub-two-hour marathon was achieved under special conditions. | De marathon onder de twee uur werd onder speciale omstandigheden gelopen.
Pacemakers and laser guides aren't allowed in record-eligible races. | Wisselende hazen en lasergeleiding zijn niet toegestaan in wedstrijden waar records gelden.
Doping has cast a shadow over distance running. | Doping werpt een schaduw over de langeafstandsloop.
The biological passport helps catch cheats indirectly. | Het biologisch paspoort helpt valsspelers indirect te betrappen.
Mass participation has turned marathons into festivals. | Door massadeelname zijn marathons feesten geworden.
The marathon boom has created a whole industry. | De marathonhype heeft een hele industrie doen ontstaan.
Lottery systems were introduced because demand far exceeds supply. | Lotingen werden ingevoerd omdat de vraag het aanbod ver overtreft.
Selling your bib is dangerous because medical records won't match. | Je startnummer verkopen is gevaarlijk omdat de medische gegevens dan niet kloppen.
Every major race has an AED team along the course. | Elke grote loop heeft een AED-team langs het parcours.
Cardiac arrest during marathons is rare, but quick CPR saves lives. | Een hartstilstand tijdens een marathon is zeldzaam, maar snelle reanimatie redt levens.
Get a health check before your first marathon. | Laat een gezondheidscheck doen voor je eerste marathon.
Low energy availability can lead to stress fractures. | Een lage energiebeschikbaarheid kan tot stressfracturen leiden.
RED-S affects both male and female athletes. | RED-S treft zowel mannelijke als vrouwelijke sporters.
Recovery is where the adaptation actually happens. | Tijdens het herstel vindt de aanpassing echt plaats.
Sleep is the most underrated performance enhancer. | Slaap is de meest onderschatte prestatieverbeteraar.
The mental side becomes everything in the final 10K. | In de laatste tien kilometer draait alles om de mentale kant.
I break the race into small chunks to stay focused. | Ik verdeel de wedstrijd in kleine stukken om gefocust te blijven.
Visualization helps me rehearse the hard moments. | Met visualisatie oefen ik de zware momenten.
I repeat a mantra when it gets tough. | Als het zwaar wordt, herhaal ik een mantra.
The runner's high is real, but it's not guaranteed. | De runner's high bestaat echt, maar is niet gegarandeerd.
Running is as much about patience as fitness. | Hardlopen draait net zo goed om geduld als om conditie.
Ultramarathons are as much about eating as running. | Bij ultramarathons draait het net zo goed om eten als om lopen.
Trail ultras demand a completely different skill set. | Trailultra's vragen heel andere vaardigheden.
Vertical gain matters more than distance on mountain courses. | Op bergparcoursen zijn hoogtemeters belangrijker dan afstand.
Age-graded results let older runners compare performances fairly. | Met leeftijdsgecorrigeerde uitslagen kunnen oudere lopers hun prestaties eerlijk vergelijken.
Masters runners are breaking records once thought impossible. | Veteranen breken records die ooit onmogelijk leken.
Women's marathon times have improved dramatically in recent decades. | De marathontijden van vrouwen zijn de afgelopen decennia enorm verbeterd.
Kenyan and Ethiopian runners dominate the sport for many reasons. | Keniaanse en Ethiopische lopers domineren de sport om veel redenen.
Altitude, culture and economics all play a part. | Hoogte, cultuur en economie spelen allemaal een rol.
Prize money is a lifeline for many professional runners. | Prijzengeld is voor veel profatleten een reddingslijn.
Running shoe brands shape the sport through sponsorship. | Hardloopschoenmerken bepalen de sport via sponsoring.
Race organizers face pressure to reduce plastic waste. | Organisatoren staan onder druk om plastic afval te verminderen.
Cup-free races ask runners to carry their own cups. | Bij bekervrije lopen moeten lopers hun eigen beker meenemen.
Road closures for marathons are often controversial with residents. | Wegafsluitingen voor marathons zijn vaak omstreden bij bewoners.
Data from wearables can be useful but also obsessive. | Gegevens van wearables kunnen nuttig zijn, maar ook obsessief maken.
Don't let your watch dictate how you feel. | Laat je horloge niet bepalen hoe je je voelt.
Run by feel on easy days. | Loop op rustige dagen op gevoel.
A rest week is part of the plan, not a failure. | Een rustweek hoort bij het schema en is geen mislukking.
Chasing a time can rob you of the joy of running. | Een tijd najagen kan je het plezier in het lopen ontnemen.
The best training plan is the one you can stick to. | Het beste trainingsschema is het schema dat je kunt volhouden.
Small gains add up over years, not weeks. | Kleine winsten tellen op over jaren, niet over weken.
Most runners peak in their late twenties to mid-thirties. | De meeste lopers pieken tussen eind twintig en midden dertig.
Running economy improves with years of consistent mileage. | De loopeconomie verbetert door jarenlang regelmatig kilometers te maken.
Ground contact time shortens as you get faster. | De grondcontacttijd wordt korter naarmate je sneller wordt.
Plyometrics improve the elastic return of your tendons. | Plyometrie verbetert de veerkracht van je pezen.
Hip strength is often the missing link in injury prevention. | Heupkracht is vaak de ontbrekende schakel bij blessurepreventie.
Plantar fasciitis can take months to resolve. | Het kan maanden duren voordat fasciitis plantaris over is.
An Achilles injury should never be run through. | Met een achillespeesblessure moet je nooit doorlopen.
Bone stress injuries need imaging to confirm. | Botstressletsels moeten met beeldvorming bevestigd worden.
A return-to-run program should be gradual. | Een terugkeer naar hardlopen moet geleidelijk gaan.
Taper madness is the restless feeling before a big race. | Afbouwonrust is het rusteloze gevoel voor een grote wedstrijd.
Race-day nerves are a sign that you care. | Wedstrijdzenuwen zijn een teken dat het je iets kan schelen.
Trust your training. | Vertrouw op je training.
The hay is in the barn. | Het werk is gedaan.
Start conservatively and finish strong. | Begin voorzichtig en eindig sterk.
Running a marathon teaches you what you're made of. | Een marathon lopen leert je wat je in je hebt.
Finishing is a victory in itself. | Finishen is op zich al een overwinning.
The community is the best part of running. | De gemeenschap is het mooiste aan hardlopen.
Running groups have become a way to make friends in big cities. | Loopgroepen zijn in grote steden een manier geworden om vrienden te maken.
Taiwan's race calendar is packed from autumn to spring. | De loopkalender in Taiwan staat van herfst tot lente vol.
Many Taiwanese runners travel abroad to run the Majors. | Veel Taiwanese lopers reizen naar het buitenland om de Majors te lopen.
Six-star finishers have completed all the World Marathon Majors. | Six Star Finishers hebben alle World Marathon Majors gelopen.
Running teaches you that discomfort is temporary. | Hardlopen leert je dat ongemak tijdelijk is.
The only bad run is the one you didn't do. | De enige slechte loop is de loop die je niet hebt gedaan.
Long-distance running rewards stubbornness. | Langeafstandslopen beloont koppigheid.
The finish line is just the beginning of the next goal. | De finish is pas het begin van het volgende doel.
The marathon humbles everyone sooner or later. | De marathon maakt iedereen vroeg of laat nederig.
`,
});
