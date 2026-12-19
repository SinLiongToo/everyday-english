// 荷蘭文對照（Nederlands）：運動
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
addDutch("sports", {
  words: `
soccer | het voetbal | Speel jij voetbal?
run | rennen; hardlopen | Ik loop elke ochtend hard in het park.
swim | zwemmen | Ik kan heel goed zwemmen.
team | het team | Ons team heeft de wedstrijd gewonnen.
ball | de bal | Gooi me de bal toe!
exercise | de lichaamsbeweging | Bewegen is goed voor je gezondheid.
basketball | het basketbal | We spelen elke vrijdag basketbal.
baseball | het honkbal | Honkbal is erg populair in Taiwan.
tennis | het tennis | Wil je tennissen?
badminton | het badminton | Ik speel badminton met mijn vader.
volleyball | het volleybal | Onze klas heeft een volleybalteam.
table tennis | het tafeltennis | Tafeltennis is leuk en snel.
jump | springen | Hoe hoog kun je springen?
throw | gooien | Gooi de bal naar mij.
catch | vangen | Kun je deze vangen?
kick | schoppen; trappen | Trap hard tegen de bal!
hit | slaan | Hij sloeg een homerun.
win | winnen | We willen winnen!
lose | verliezen | Wees niet verdrietig als je verliest.
player | de speler | Hij is de beste speler van ons team.
strong | sterk | Voor voetbal heb je sterke benen nodig.
healthy | gezond | Sporten houdt je gezond.
gym | de sportschool | Ik ga na het werk naar de sportschool.
pool | het zwembad | Het zwembad gaat om zes uur open.
yoga | de yoga | Mijn moeder doet elke ochtend yoga.
hike | wandelen; een bergwandeling maken | Laten we de Olifantsberg op wandelen.
climb | klimmen; beklimmen | We hebben vorig jaar de Jadeberg beklommen.
practice | oefenen; trainen | We trainen elke dinsdag.
race | de race; de wedstrijd | Zij heeft de race gewonnen!
speed | de snelheid | De auto remde af tot een veilige snelheid.
match | de wedstrijd | Hoe laat begint de wedstrijd?
goal | het doelpunt | Hij heeft gescoord!
cheer | aanmoedigen | Laten we ons team aanmoedigen!
rule | de regel | Ken jij de regels van honkbal?
golf | het golf | Mijn baas golft op zondag.
boxing | het boksen | Boksen is een zware sport.
skiing | het skiën | We zijn in Japan gaan skiën.
surfing | het surfen | Surfen in Taitung is geweldig.
skateboard | het skateboard | Hij gaat met zijn skateboard naar school.
rugby | het rugby | Rugby is populair in Nieuw-Zeeland.
hockey | het hockey | IJshockey is snel en spannend.
dodgeball | het trefbal | We speelden trefbal bij gym.
bat | de knuppel | Houd de knuppel met twee handen vast.
racket | het racket | Ik heb een nieuw tennisracket nodig.
net | het net | De bal raakte het net.
court | het veld | Laten we afspreken bij het basketbalveld.
field | het veld | Het voetbalveld is nat.
point | het punt | We hebben nog één punt nodig om te winnen.
fit | fit | Ik wil fit worden.
sport | de sport | Wat is je favoriete sport?
fan | de fan | Ik ben een grote honkbalfan.
watch | kijken | Laten we vanavond naar de wedstrijd kijken.
game | de wedstrijd; het spel | We hebben de wedstrijd gewonnen!
pass | passen; aanspelen | Speel de bal naar mij!
shoot | schieten | Schiet!
dive | duiken | Ze kan van de hoge plank duiken.
ride | rijden; fietsen | In het weekend fiets ik.
skate | schaatsen | Kun jij schaatsen?
lift | tillen | Hij kan 100 kilo tillen.
push-up | de opdrukoefening | Ik doe elke ochtend twintig keer opdrukken.
sit-up | de sit-up | Van sit-ups worden je buikspieren sterk.
prize | de prijs | De winnaar krijgt een prijs.
first place | de eerste plaats | Zij werd eerste.
second place | de tweede plaats | We eindigden op de tweede plaats.
quick | snel | Hij is heel snel op het veld.
Olympics | de Olympische Spelen | Taiwan won goud op de Olympische Spelen.
jump rope | het touwtjespringen | Touwtjespringen is een geweldige oefening.
whistle | het fluitje | De trainer blies op zijn fluitje.
walk | lopen; wandelen | Ik wandel elke dag in het park.
bike | de fiets | In het weekend fiets ik.
jog | joggen | Laten we langs de rivier joggen.
sneakers | de sportschoenen | Doe je sportschoenen aan.
helmet | de helm | Draag een helm als je fietst.
uniform | het tenue | Ons teamtenue is blauw.
winner | de winnaar | De winnaar krijgt een medaille.
loser | de verliezer | Wees geen slechte verliezer.
tired | moe | Ik ben moe na de wedstrijd.
fast | snel | Ze is een snelle loopster.
slow | langzaam | De schildpad is langzaam.
tall | lang | Basketbalspelers zijn lang.
water bottle | de waterfles | Neem een waterfles mee naar de training.
towel | de handdoek | Ik heb een handdoek nodig na het zwemmen.
cap | de pet | Hij draagt een honkbalpet.
shorts | de korte broek | Draag een korte broek in de sportschool.
jersey | het shirt | Ik heb het shirt van mijn favoriete speler gekocht.
ice rink | de ijsbaan | We zijn naar de ijsbaan geweest.
beach | het strand | We spelen volleybal op het strand.
mountain | de berg | We hebben een berg beklommen.
bicycle | de fiets | Hij gaat op de fiets naar school.
karate | het karate | Ze heeft een zwarte band in karate.
judo | het judo | Hij doet na school aan judo.
taekwondo | het taekwondo | Ik zit op taekwondoles.
kung fu | de kungfu | Mijn opa doet kungfu in het park.
dance | de dans | Dansen is een goede oefening.
bowling | het bowlen | Laten we vrijdag gaan bowlen.
frisbee | de frisbee | We frisbeeden in het park.
fishing | het vissen | Mijn vader vist graag.
sailing | het zeilen | Zeilen is populair aan zee.
horse riding | het paardrijden | Ik heb op de boerderij paardgereden.
archery | het boogschieten | Voor boogschieten heb je een vaste hand nodig.
`,
  phrases: `
Let's play basketball after school. | Laten we na school basketballen.
Who won the game? | Wie heeft de wedstrijd gewonnen?
I'm tired. Let's take a break. | Ik ben moe. Laten we even pauzeren.
Do you like sports? | Hou je van sport?
What sports do you play? | Welke sporten doe je?
I play basketball. | Ik basketbal.
I like soccer. | Ik hou van voetbal.
I can swim. | Ik kan zwemmen.
I can't swim. | Ik kan niet zwemmen.
I go running every morning. | Ik loop elke ochtend hard.
Let's play tennis. | Laten we tennissen.
Let's play badminton. | Laten we badmintonnen.
I play baseball with my friends. | Ik speel honkbal met mijn vrienden.
Who's your favorite player? | Wie is je favoriete speler?
Which team do you like? | Voor welk team ben jij?
Let's watch the game. | Laten we naar de wedstrijd kijken.
What's the score? | Wat is de stand?
It's two to one. | Het is twee-één.
We won! | We hebben gewonnen!
We lost. | We hebben verloren.
It's a tie. | Het is gelijkspel.
Good game! | Goed gespeeld!
Nice shot! | Mooi schot!
Pass the ball! | Speel de bal over!
Throw the ball. | Gooi de bal.
Catch! | Vangen!
Kick the ball. | Trap de bal.
Run faster! | Sneller rennen!
Go, go, go! | Hup, hup, hup!
Come on! | Kom op!
You can do it! | Je kunt het!
I'm tired. | Ik ben moe.
I need a break. | Ik heb even pauze nodig.
Drink some water. | Drink wat water.
I'm sweating. | Ik zweet.
Let's warm up first. | Laten we eerst opwarmen.
Stretch your legs. | Rek je benen.
I go to the gym. | Ik ga naar de sportschool.
I exercise three times a week. | Ik sport drie keer per week.
I want to get fit. | Ik wil fit worden.
I'm on the school team. | Ik zit in het schoolteam.
We have practice today. | We hebben vandaag training.
The game starts at three. | De wedstrijd begint om drie uur.
Where is the stadium? | Waar is het stadion?
I have two tickets. | Ik heb twee kaartjes.
Let's go to the baseball game. | Laten we naar de honkbalwedstrijd gaan.
The crowd is loud. | Het publiek is luidruchtig.
I like to ride my bike. | Ik fiets graag.
Let's go swimming. | Laten we gaan zwemmen.
The pool is cold. | Het zwembad is koud.
Can you play table tennis? | Kun jij tafeltennissen?
I'm good at running. | Ik ben goed in hardlopen.
I'm not good at sports. | Ik ben niet goed in sport.
Let's go for a jog. | Laten we gaan joggen.
I walk 10,000 steps a day. | Ik loop 10.000 stappen per dag.
I do yoga. | Ik doe yoga.
I like hiking. | Ik wandel graag in de bergen.
I hurt my leg. | Ik heb mijn been bezeerd.
My knee hurts. | Mijn knie doet pijn.
Be careful! | Pas op!
Are you okay? | Gaat het?
Wear your helmet. | Zet je helm op.
Put on your sneakers. | Doe je sportschoenen aan.
That was close! | Dat was op het nippertje!
It's your turn. | Jij bent aan de beurt.
Who's winning? | Wie staat er voor?
The game is over. | De wedstrijd is afgelopen.
What a great game! | Wat een geweldige wedstrijd!
He scored a goal. | Hij heeft gescoord.
She is very fast. | Ze is heel snel.
He is very tall. | Hij is heel lang.
Let's play again tomorrow. | Laten we morgen weer spelen.
I want to join the team. | Ik wil bij het team.
Our team is the best! | Ons team is het beste!
I'm a big fan. | Ik ben een grote fan.
I watch the games on TV. | Ik kijk de wedstrijden op tv.
The Olympics are on TV. | De Olympische Spelen zijn op tv.
I like watching the Olympics. | Ik kijk graag naar de Olympische Spelen.
She won a gold medal. | Ze heeft een gouden medaille gewonnen.
Taiwan won the game! | Taiwan heeft de wedstrijd gewonnen!
Let's cheer for our team. | Laten we ons team aanmoedigen.
Do you want to play with us? | Wil je met ons meespelen?
We need one more player. | We hebben nog één speler nodig.
I'll be the goalkeeper. | Ik ga op doel.
Hit the ball! | Sla de bal!
Out! | Uit!
That's a foul. | Dat is een overtreding.
Jump higher! | Spring hoger!
Let's race! | Laten we een wedstrijdje doen!
Ready, set, go! | Klaar voor de start, af!
I'm first! | Ik ben eerste!
I'm out of breath. | Ik ben buiten adem.
Sports are fun. | Sport is leuk.
Exercise is good for you. | Bewegen is goed voor je.
I feel great after exercise. | Na het sporten voel ik me geweldig.
Let's go to the park and play. | Laten we in het park gaan spelen.
I have a new ball. | Ik heb een nieuwe bal.
The weather is good for running. | Het is goed weer om hard te lopen.
Bounce the ball. | Laat de bal stuiteren.
Let's play volleyball on the beach. | Laten we op het strand volleyballen.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("sports", {
  words: `
work out | trainen; sporten | Ik train drie keer per week in de sportschool.
tournament | het toernooi | Onze school won het honkbaltoernooi.
coach | de trainer; de coach | Onze trainer is erg streng.
injury | de blessure | Hij miste het seizoen door een blessure.
score | de stand; de score | Wat is de stand?
stretch | rekken | Rek altijd voordat je gaat hardlopen.
athlete | de atleet; de sporter | Ze is een profsporter.
referee | de scheidsrechter | De scheidsrechter floot.
opponent | de tegenstander | Onderschat nooit je tegenstander.
championship | het kampioenschap | Ze werden vorig jaar kampioen.
league | de competitie | Hij speelt in de profcompetitie.
season | het seizoen | Het honkbalseizoen begint in maart.
fitness | de fitness; de conditie | Ik heb me aangemeld voor een fitnessles.
muscle | de spier | Gewichtheffen bouwt spieren op.
warm up | opwarmen | Warm altijd op voor een wedstrijd.
sweat | zweten | Ik zweet veel als ik ren.
cardio | de cardio | Ik doe elke dag dertig minuten cardio.
weightlifting | het gewichtheffen | Gewichtheffen maakt je sterker.
marathon | de marathon | Ik train voor mijn eerste marathon.
cycling | het fietsen; het wielrennen | Fietsen rond het Zon-Maanmeer is populair.
jogging | het joggen | Ik ga joggen langs de rivier.
personal trainer | de personal trainer | Mijn personal trainer is streng maar eerlijk.
spectator | de toeschouwer | Duizenden toeschouwers vulden het stadion.
stadium | het stadion | Het nieuwe stadion biedt plaats aan 40.000 mensen.
medal | de medaille | Ze won een gouden medaille.
record | het record | Hij brak het nationale record.
foul | de overtreding | Dat was duidelijk een overtreding!
penalty | de strafschop; de penalty | Ze scoorden uit een strafschop.
tie | het gelijkspel | De wedstrijd eindigde in een gelijkspel.
half-time | de rust | In de rust haalden we wat snacks.
defense | de verdediging | Onze verdediging was vanavond sterk.
offense | de aanval | Hun aanval scoorde veertig punten.
sprain | verstuiken | Ik heb mijn enkel verstuikt bij het basketballen.
pitcher | de werper | De werper gooide een perfecte wedstrijd.
batter | de slagman | De slagman sloeg een homerun.
home run | de homerun | Hij sloeg twee homeruns.
inning | de inning | Het is de tweede helft van de negende inning.
strikeout | de strike-out | De werper had tien strike-outs.
goalkeeper | de doelman; de keeper | De keeper maakte een geweldige redding.
striker | de spits | Onze spits scoorde twee keer.
captain | de aanvoerder | Zij is de aanvoerder van het team.
substitute | de wissel; de invaller | De trainer bracht een invaller in.
bench | de bank | Hij zat de hele wedstrijd op de bank.
timeout | de time-out | De trainer vroeg een time-out aan.
overtime | de verlenging | De wedstrijd ging naar de verlenging.
final | de finale | We hebben de finale gehaald!
semifinal | de halve finale | Ze verloren in de halve finale.
qualify | zich kwalificeren | Ze hopen zich te kwalificeren voor het WK.
knockout | de knock-outfase | De knock-outfase begint volgende week.
trophy | de trofee; de beker | De beker staat op school tentoongesteld.
podium | het podium | Drie Taiwanese atleten stonden op het podium.
lap | de baan; de ronde | Ik zwem elke ochtend veertig banen.
treadmill | de loopband | Als het regent, ren ik op de loopband.
dumbbell | de dumbbell; de halter | Til de halters langzaam op.
protein | de eiwitten | Na de training drink ik een eiwitshake.
hydrate | voldoende drinken | Vergeet niet te drinken tijdens de wedstrijd.
cramp | de kramp | Ik kreeg kramp in mijn been.
fracture | de breuk | Hij heeft een breuk in zijn pols.
physical therapy | de fysiotherapie | Ik ga naar de fysiotherapie voor mijn knie.
workout routine | het trainingsschema | Mijn trainingsschema duurt een uur.
rest day | de rustdag | Rustdagen helpen je spieren te herstellen.
rock climbing | het klimmen | Klimmen versterkt je grip.
triathlon | de triatlon | Ze maakte haar eerste triatlon af.
fan club | de fanclub | Ik ben lid geworden van de fanclub van het team.
cheerleader | de cheerleader | Taiwanese honkbalcheerleaders zijn beroemd.
broadcast | uitzenden | De wedstrijd wordt om zeven uur live uitgezonden.
squash | het squash | Ik squash tijdens de lunchpauze.
handball | het handbal | Handbal is populair in Europa.
softball | het softbal | Ze speelt in het softbalteam.
fencing | het schermen | Schermen is als een snel potje schaak.
wrestling | het worstelen | Hij deed op de middelbare school aan worstelen.
martial arts | de vechtsporten | Vechtsporten leren je discipline.
gymnastics | het turnen | Voor turnen heb je kracht en evenwicht nodig.
diving board | de duikplank | Ren niet bij de duikplank.
high jump | het hoogspringen | Zij won het hoogspringen.
long jump | het verspringen | Hij brak het schoolrecord verspringen.
relay | de estafette | Onze klas won de estafette.
hurdles | het hordelopen | Ze traint voor de 100 meter horden.
javelin | het speerwerpen | Taiwan heeft een sterke speerwerper.
starting line | de startlijn | Lopers, naar de startlijn.
finish line | de finish | Zij kwam als eerste over de finish.
personal best | het persoonlijk record | Ik heb vandaag een persoonlijk record gelopen.
world record | het wereldrecord | Hij vestigde een nieuw wereldrecord.
Asian Games | de Aziatische Spelen | Taiwan won goud op de Aziatische Spelen.
World Cup | het wereldkampioenschap; het WK | Miljoenen mensen keken naar de WK-finale.
World Baseball Classic | de World Baseball Classic | Fans vulden het stadion voor de World Baseball Classic.
fixture | het wedstrijdschema | Het competitieschema is vandaag bekendgemaakt.
kickoff | de aftrap | De aftrap is om acht uur.
extra time | de verlenging | De wedstrijd ging naar de verlenging.
penalty kick | de strafschop | Hij miste de strafschop.
red card | de rode kaart | De verdediger kreeg een rode kaart.
yellow card | de gele kaart | Hij kreeg een gele kaart voor een overtreding.
offside | buitenspel | Het doelpunt werd afgekeurd wegens buitenspel.
free throw | de vrije worp | Ze scoorde beide vrije worpen.
slam dunk | de slam dunk | Het publiek ging uit zijn dak na zijn slam dunk.
three-pointer | het driepuntsschot | Hij scoorde een driepunter op de zoemer.
serve | de opslag; de service | Ze heeft een krachtige opslag.
rally | de rally; de slagenwisseling | Dat was een lange slagenwisseling.
doubles | het dubbelspel | We wonnen de finale in het dubbelspel.
singles | het enkelspel | Hij speelt enkel- en dubbelspel.
the ball is in your court | de bal ligt bij jou | Ik heb mijn bod gedaan. De bal ligt nu bij jou.
level playing field | een gelijk speelveld | We willen een gelijk speelveld.
team player | de teamspeler | Wees een teamspeler.
a good sport | een sportieve persoon | Bedankt dat je zo sportief bent.
sore loser | de slechte verliezer | Wees geen slechte verliezer.
get the ball rolling | de bal aan het rollen brengen | Laten we de bal aan het rollen brengen.
call the shots | de lakens uitdelen | De trainer deelt de lakens uit.
on the ball | bij de les | Ze is echt bij de les.
out of your league | te hoog gegrepen | Zij is te hoog gegrepen voor jou.
jump the gun | te vroeg van start gaan | Ga bij de start niet te vroeg weg.
throw in the towel | de handdoek in de ring gooien | Gooi de handdoek nog niet in de ring.
keep your eye on the ball | de bal in de gaten houden | Houd de bal in de gaten.
a whole new ball game | een heel ander verhaal | Kinderen lesgeven is een heel ander verhaal.
blow the whistle | aan de bel trekken; klokkenluiden | Ze besloot aan de bel te trekken over het valsspelen.
first string | de basisploeg | Hij zit nu in de basisploeg.
win by a landslide | met grote overmacht winnen | We verwachten met grote overmacht te winnen.
blowout | de monsterzege; de afstraffing | De wedstrijd werd een afstraffing.
`,
  phrases: `
Who are you rooting for? | Voor wie ben jij?
It was a close game. | Het was een spannende wedstrijd.
I pulled a muscle. | Ik heb een spier verrekt.
I've been trying to work out more regularly. | Ik probeer vaker te sporten.
I'm training for a half marathon. | Ik train voor een halve marathon.
I ran my first 10K last month. | Vorige maand liep ik mijn eerste tien kilometer.
I beat my personal best! | Ik heb mijn persoonlijk record verbeterd!
I'm not in great shape at the moment. | Mijn conditie is op dit moment niet geweldig.
I'm trying to build up my stamina. | Ik probeer mijn uithoudingsvermogen op te bouwen.
I do weight training twice a week. | Ik doe twee keer per week krachttraining.
I've hired a personal trainer. | Ik heb een personal trainer genomen.
Don't forget to cool down after your workout. | Vergeet niet een cooling-down te doen na je training.
I pulled a muscle during training. | Ik heb tijdens de training een spier verrekt.
I sprained my ankle playing basketball. | Ik heb mijn enkel verstuikt bij het basketballen.
I'm out for a few weeks with an injury. | Ik lig er een paar weken uit met een blessure.
Listen to your body and don't overdo it. | Luister naar je lichaam en overdrijf niet.
I'm so sore from yesterday's workout. | Ik heb zo'n spierpijn van de training van gisteren.
I joined a local football club. | Ik ben lid geworden van een voetbalclub in de buurt.
We play every Sunday morning. | We spelen elke zondagochtend.
We need to work on our defense. | We moeten aan onze verdediging werken.
Our coach is really strict. | Onze trainer is echt streng.
The coach benched me for the first half. | De trainer zette me de eerste helft op de bank.
He was sent off for a bad tackle. | Hij werd van het veld gestuurd voor een gemene tackle.
The referee made a terrible call. | De scheidsrechter nam een vreselijke beslissing.
That should have been a penalty. | Dat had een penalty moeten zijn.
They scored in the last minute. | Ze scoorden in de laatste minuut.
The game went into overtime. | De wedstrijd ging naar de verlenging.
It was decided on penalties. | Het werd beslist met strafschoppen.
They came back from two goals down. | Ze kwamen terug van een 2-0-achterstand.
What a comeback! | Wat een comeback!
They're top of the league. | Ze staan bovenaan in de competitie.
They've been on a winning streak. | Ze zitten in een winnende reeks.
They're in a slump right now. | Ze zitten op dit moment in een dip.
They got knocked out in the semifinals. | Ze werden uitgeschakeld in de halve finale.
They made it to the final! | Ze hebben de finale gehaald!
Who do you think will win? | Wie denk jij dat er wint?
My money's on the home team. | Ik zet mijn geld op de thuisploeg.
They're the underdogs, but anything can happen. | Ze zijn de underdog, maar alles kan gebeuren.
The atmosphere in the stadium was electric. | De sfeer in het stadion was elektrisch.
We got seats right behind home plate. | We hadden plaatsen vlak achter de thuisplaat.
I'm watching the game at a sports bar. | Ik kijk de wedstrijd in een sportcafé.
I can't believe they lost again. | Niet te geloven dat ze weer verloren hebben.
He's in great form this season. | Hij is dit seizoen in topvorm.
She's one of the best players in the world. | Ze is een van de beste speelsters ter wereld.
He's been signed by a major league team. | Hij heeft getekend bij een team uit de Major League.
He's retiring at the end of the season. | Hij stopt aan het einde van het seizoen.
The Olympics are held every four years. | De Olympische Spelen worden om de vier jaar gehouden.
She broke the world record. | Ze verbrak het wereldrecord.
He's representing Taiwan at the Asian Games. | Hij vertegenwoordigt Taiwan op de Aziatische Spelen.
I go swimming to stay in shape. | Ik zwem om in vorm te blijven.
Swimming is easy on the joints. | Zwemmen is niet zwaar voor de gewrichten.
I prefer team sports to individual sports. | Ik heb liever teamsporten dan individuele sporten.
I'm more of a spectator than a player. | Ik ben meer toeschouwer dan speler.
I've taken up badminton again. | Ik ben weer gaan badmintonnen.
Let's book a court for Saturday. | Laten we een baan reserveren voor zaterdag.
Do you want to be on my team? | Wil je in mijn team?
Let's play doubles. | Laten we een dubbel spelen.
I'm a bit rusty. | Ik ben een beetje uit vorm.
I haven't played in years. | Ik heb in jaren niet gespeeld.
You've got a great serve. | Je hebt een geweldige opslag.
You need to follow through on your swing. | Je moet je slag goed uitzwaaien.
Keep your eye on the ball. | Houd de bal in de gaten.
I go cycling along the river on weekends. | In het weekend fiets ik langs de rivier.
Cycling around Taiwan is on my bucket list. | Rondom Taiwan fietsen staat op mijn bucketlist.
I'm learning to surf this summer. | Ik leer deze zomer surfen.
Rock climbing is a great full-body workout. | Klimmen is een geweldige training voor je hele lichaam.
I do yoga to stay flexible. | Ik doe yoga om soepel te blijven.
Pilates has really helped my back. | Pilates heeft mijn rug echt geholpen.
I go to a spin class after work. | Na het werk ga ik naar spinning.
The gym is packed after six. | Na zessen is de sportschool afgeladen.
How much is the gym membership? | Hoeveel kost een abonnement op de sportschool?
I signed up for a year but hardly ever go. | Ik heb me voor een jaar ingeschreven, maar ik ga bijna nooit.
Exercise is the best way to relieve stress. | Sporten is de beste manier om stress kwijt te raken.
I feel more energetic since I started exercising. | Sinds ik sport, heb ik meer energie.
I'm trying to lose a few kilos. | Ik probeer een paar kilo af te vallen.
Diet is just as important as exercise. | Voeding is net zo belangrijk als beweging.
Make sure you stay hydrated. | Zorg dat je genoeg drinkt.
It's too hot to run in the middle of the day. | Het is te warm om midden op de dag te rennen.
I prefer to exercise early in the morning. | Ik sport het liefst 's ochtends vroeg.
Let's go for a hike this weekend. | Laten we dit weekend een wandeling maken.
The trail was steeper than I expected. | Het pad was steiler dan ik had verwacht.
Are you watching the World Cup? | Kijk jij naar het WK?
Baseball is really popular in Taiwan. | Honkbal is echt populair in Taiwan.
The cheerleaders keep the crowd going. | De cheerleaders houden het publiek op dreef.
I can't believe the umpire called that a strike. | Niet te geloven dat de scheidsrechter dat een strike noemde.
It's the bottom of the ninth. | Het is de tweede helft van de negende inning.
He hit a home run! | Hij sloeg een homerun!
He's the team captain. | Hij is de aanvoerder.
She's a natural athlete. | Ze is een geboren sporter.
Practice is what makes the difference. | Oefening maakt het verschil.
No pain, no gain. | Zonder pijn geen winst.
It's not about winning; it's about having fun. | Het gaat niet om winnen; het gaat om plezier.
We'll get them next time. | Volgende keer pakken we ze.
Well played! | Goed gespeeld!
Let's shake hands. | Laten we elkaar de hand schudden.
Good sportsmanship matters. | Sportiviteit is belangrijk.
What time is kickoff? | Hoe laat is de aftrap?
Which channel is the game on? | Op welke zender is de wedstrijd?
I'm going to the gym after work. | Na het werk ga ik naar de sportschool.
I try to get at least 30 minutes of exercise a day. | Ik probeer elke dag minstens dertig minuten te bewegen.
Our team won by a landslide. | Ons team won met grote overmacht.
The game turned into a blowout. | De wedstrijd werd een afstraffing.
`,
});

// ---------- 高級 Advanced ----------
addDutch("sports", {
  words: `
endurance | het uithoudingsvermogen | Marathons testen je uithoudingsvermogen.
underdog | de underdog | Iedereen moedigt graag de underdog aan.
doping | de doping | De atleet werd geschorst wegens doping.
comeback | de comeback | Het team maakte een ongelooflijke comeback in de negende inning.
sportsmanship | de sportiviteit | Sportiviteit is belangrijker dan winnen.
dominate | domineren | Ze domineren elk jaar de competitie.
athleticism | het atletisch vermogen | Zijn atletisch vermogen is uitzonderlijk.
agility | de wendbaarheid | Badminton vraagt veel wendbaarheid.
stamina | het uithoudingsvermogen | Zwemmen bouwt uithoudingsvermogen op.
rehabilitation | de revalidatie | Hij revalideert na een knieoperatie.
sports science | de sportwetenschap | De sportwetenschap heeft de training ingrijpend veranderd.
analytics | de data-analyse | Honkbalteams leunen sterk op data-analyse.
scouting | de scouting | Scoutingrapporten hielpen hen de juiste speler te kiezen.
draft | de draft | Hij was de eerste keuze in de draft.
free agent | de transfervrije speler | De werper tekende als transfervrije speler.
endorsement | het sponsorcontract | Ze verdient miljoenen met sponsorcontracten.
salary cap | het salarisplafond | Het salarisplafond houdt de competitie spannend.
rivalry | de rivaliteit | De rivaliteit tussen de twee teams is fel.
home advantage | het thuisvoordeel | Het thuisvoordeel hielp hen winnen.
momentum | het momentum | Het doelpunt deed het momentum van de wedstrijd kantelen.
clutch | beslissend; onder druk | Hij scoorde een beslissend schot in de laatste seconde.
MVP | de MVP; de meest waardevolle speler | Ze werd uitgeroepen tot MVP van het toernooi.
playoffs | de play-offs | Ze haalden voor het eerst de play-offs.
esports | de e-sports | E-sports trekken nu een enorm publiek.
governing body | de sportbond | De sportbond verbood het middel.
hall of fame | de eregalerij; de hall of fame | Hij werd opgenomen in de Hall of Fame.
tactics | de tactiek | De trainer veranderde in de rust van tactiek.
physique | de lichaamsbouw | Zwemmers hebben een kenmerkende lichaamsbouw.
grueling | slopend | Het was een slopend trainingskamp.
veteran | de veteraan | De veteraan leidde het jonge team.
rookie | de nieuweling; de rookie | De nieuweling scoorde twintig punten in zijn debuut.
hat trick | de hattrick | Hij scoorde een hattrick in de finale.
fair play | het fair play | Fair play is de geest van de Olympische Spelen.
performance-enhancing | prestatieverhogend | Prestatieverhogende middelen zijn verboden.
anti-doping | anti-doping | Het antidopingbureau test atleten willekeurig.
match-fixing | de matchfixing | Schandalen over matchfixing schaden de competitie.
biomechanics | de biomechanica | Biomechanica helpt werpers blessures te voorkomen.
periodization | de periodisering | Periodisering plant de training in cycli.
overtraining | de overtraining | Overtraining leidt tot blessures.
VO2 max | de VO2max | Toplopers hebben een hoge VO2max.
lactic acid | het melkzuur | Bij sprints hoopt melkzuur zich op.
recovery | het herstel | Slaap is essentieel voor herstel.
concussion | de hersenschudding | Hij miste drie wedstrijden met een hersenschudding.
ACL | de voorste kruisband | Ze scheurde haar voorste kruisband in de finale.
mental toughness | de mentale weerbaarheid | Mentale weerbaarheid onderscheidt kampioenen van de rest.
in the zone | in de flow | Als ik in de flow zit, doet niets anders ertoe.
choke | het laten afweten onder druk | Hij liet het afweten in de laatste ronde.
upset | de verrassing; de stunt | Het was de grootste stunt in de geschiedenis van het toernooi.
dynasty | de dynastie | Het team bouwde in de jaren negentig een dynastie op.
juggernaut | de wals; de grootmacht | De titelverdediger is een ware grootmacht.
long shot | de outsider | Ze waren een outsider voor de titel.
odds | de kansen | De kansen zijn tegen ons.
sports betting | het sportgokken | Sportgokken is legaal in Taiwan.
broadcasting rights | de uitzendrechten | De competitie verkocht haar uitzendrechten voor miljarden.
sponsorship | de sponsoring | De sponsordeal is tien miljoen waard.
franchise | de franchise; de club | De franchise verhuisde naar een nieuwe stad.
transfer fee | de transfersom | De transfersom brak het wereldrecord.
trade deadline | de ruildeadline | Het team sloot een deal voor de ruildeadline.
retirement | het afscheid; het pensioen | Hij kondigde op zijn vijfendertigste zijn afscheid aan.
GOAT | de GOAT; de beste aller tijden | Veel fans noemen hem de beste aller tijden.
inclusivity | de inclusiviteit | Sportcompetities worden steeds inclusiever.
Paralympics | de Paralympische Spelen | Ze won twee medailles op de Paralympische Spelen.
youth development | de jeugdopleiding | Een goede jeugdopleiding is de sleutel tot succes op lange termijn.
spectator sport | de publiekssport | Honkbal is de grootste publiekssport van Taiwan.
home crowd | het thuispubliek | Het thuispubliek was oorverdovend.
photo finish | de fotofinish | De race eindigde in een fotofinish.
VAR | de VAR | De VAR draaide de beslissing van de scheidsrechter terug.
instant replay | de herhaling | De herhaling liet zien dat de bal uit was.
umpire | de scheidsrechter | De scheidsrechter verklaarde hem uit.
tiebreak | de tiebreak | De set ging naar een tiebreak.
sudden death | de sudden death | De wedstrijd werd beslist met sudden death.
aggregate | het totaal over twee wedstrijden | Ze wonnen met 4-3 over twee wedstrijden.
relegation | de degradatie | De club vecht tegen degradatie.
promotion | de promotie | Ze promoveerden naar de hoogste divisie.
transfer window | de transferperiode | De transferperiode sluit op vrijdag.
loan deal | de huurovereenkomst | Hij kwam voor een seizoen op huurbasis.
agent | de zaakwaarnemer | Zijn zaakwaarnemer onderhandelde over een nieuw contract.
contract extension | de contractverlenging | De ster tekende een contractverlenging.
release clause | de afkoopclausule | Zijn afkoopclausule is 100 miljoen euro.
Financial Fair Play | de Financial Fair Play | De club overtrad de Financial Fair Play-regels.
sportswashing | de sportswashing | Critici beschuldigden de eigenaren van sportswashing.
white elephant | de witte olifant | Het stadion werd een witte olifant.
host city | de gaststad | De gaststad legde een nieuwe metrolijn aan.
bid | de kandidatuur | De stad verloor haar kandidatuur voor de Olympische Spelen.
boycott | de boycot | Verschillende landen sloten zich aan bij de boycot.
gender verification | de geslachtsverificatie | De regels voor geslachtsverificatie blijven omstreden.
transgender athlete | de transgender atleet | Het beleid voor transgender atleten werd herzien.
pay equity | de gelijke beloning | De speelsters voerden campagne voor gelijke beloning.
grassroots sport | de breedtesport | De breedtesport heeft meer geld nodig.
physical literacy | de motorische vaardigheid | Motorische vaardigheid moet al in de kindertijd beginnen.
sedentary | zittend | Een zittende leefstijl schaadt je gezondheid.
wearable tech | de draagbare technologie | Draagbare technologie registreert elke training.
heat stress | de hittestress | Hittestress is een risico bij zomerspelen.
altitude training | de hoogtetraining | Hardlopers doen hoogtetraining in Kenia.
taper | afbouwen | Marathonlopers bouwen in de laatste weken af.
carb-loading | het koolhydraatstapelen | Koolhydraatstapelen voor een wedstrijd geeft extra energie.
electrolytes | de elektrolyten | Sportdrankjes vullen elektrolyten aan.
sports psychologist | de sportpsycholoog | Het team nam een sportpsycholoog in dienst.
visualization | de visualisatie | Visualisatie helpt sporters zich mentaal voor te bereiden.
ultramarathon | de ultramarathon | Ze liep een ultramarathon van 100 kilometer.
move the goalposts | de doelpalen verplaatsen | De baas verplaatst graag de doelpalen.
below the belt | onder de gordel | Die opmerking was onder de gordel.
saved by the bell | gered door de bel | Ik werd gered door de bel.
down to the wire | tot het laatste moment spannend | De wedstrijd bleef tot het laatste moment spannend.
neck and neck | nek aan nek | De teams liggen nek aan nek.
the home stretch | de laatste rechte lijn | We zitten in de laatste rechte lijn.
a level playing field | een gelijk speelveld | Regels zorgen voor een gelijk speelveld.
roll with the punches | met de klappen meebewegen | Je moet met de klappen meebewegen.
take one for the team | iets opofferen voor het team | Ik offer me op voor het team.
the gloves are off | de handschoenen gaan uit | Nu gaan de handschoenen uit.
par for the course | gebruikelijk; niet anders te verwachten | Vertragingen zijn heel gebruikelijk.
a curveball | een onverwachte wending | Het leven gaf me een onverwachte wending.
throw your hat in the ring | je kandidaat stellen | Waarom stel je je niet kandidaat?
no holds barred | zonder enige beperking | Het was een debat zonder enige terughoudendheid.
go the distance | het volhouden tot het einde | Kan hij het tot het einde volhouden?
`,
  phrases: `
They pulled off a stunning upset. | Ze zorgden voor een verbluffende stunt.
It's anyone's game at this point. | Op dit moment kan iedereen nog winnen.
She's at the top of her game. | Ze is op het hoogtepunt van haar kunnen.
Elite sport has become a multibillion-dollar industry. | Topsport is een industrie van miljarden geworden.
Broadcasting rights are the main source of revenue for top leagues. | Uitzendrechten zijn de belangrijkste inkomstenbron voor topcompetities.
Sportswashing uses big events to clean up a country's image. | Bij sportswashing worden grote evenementen gebruikt om het imago van een land op te poetsen.
Hosting the Olympics often leaves cities with huge debts. | Het organiseren van de Olympische Spelen laat steden vaak achter met enorme schulden.
Many Olympic venues become white elephants after the games. | Veel olympische accommodaties worden na de Spelen witte olifanten.
The economic benefits of mega-events are often overstated. | De economische voordelen van mega-evenementen worden vaak overschat.
Doping scandals have tarnished the sport's reputation. | Dopingschandalen hebben de reputatie van de sport besmeurd.
Anti-doping agencies are always a step behind the cheats. | Antidopingbureaus lopen altijd een stap achter op de valsspelers.
Match-fixing undermines the integrity of the game. | Matchfixing ondermijnt de integriteit van het spel.
Sports betting has exploded with online platforms. | Sportgokken is door online platforms explosief gegroeid.
Gambling sponsorship in sport is increasingly controversial. | Sponsoring door gokbedrijven in de sport is steeds omstredener.
Video technology has reduced refereeing errors. | Videotechnologie heeft het aantal scheidsrechterlijke fouten verminderd.
VAR has slowed down the game and frustrated fans. | De VAR heeft het spel vertraagd en fans gefrustreerd.
Data analytics has transformed how teams scout talent. | Data-analyse heeft de manier waarop teams talent scouten veranderd.
Wearable sensors track every movement in training. | Draagbare sensoren registreren elke beweging tijdens de training.
Sports science has extended athletes' careers. | De sportwetenschap heeft de carrières van sporters verlengd.
Recovery is now treated as seriously as training. | Herstel wordt nu net zo serieus genomen als training.
Overtraining can lead to burnout and injury. | Overtraining kan leiden tot burn-out en blessures.
Concussions in contact sports have long-term consequences. | Hersenschuddingen in contactsporten hebben langetermijngevolgen.
Youth sports have become overly competitive. | Jeugdsport is te competitief geworden.
Early specialization increases the risk of injury. | Vroege specialisatie verhoogt het blessurerisico.
Athletes are speaking out about mental health. | Sporters spreken zich uit over mentale gezondheid.
The pressure to perform can be crushing. | De prestatiedruk kan verpletterend zijn.
Social media abuse of athletes is rampant. | Online haat tegen sporters is wijdverbreid.
Many athletes struggle with life after retirement. | Veel sporters hebben moeite met het leven na hun carrière.
Women's sport is finally getting the attention it deserves. | Vrouwensport krijgt eindelijk de aandacht die het verdient.
The pay gap in professional sport remains vast. | De loonkloof in de profsport blijft enorm.
Media coverage of women's sport has lagged far behind. | De media-aandacht voor vrouwensport is ver achtergebleven.
Transgender inclusion in sport is a deeply divisive issue. | De deelname van transgenders aan sport is een zeer verdeeld onderwerp.
Governing bodies are struggling to balance fairness and inclusion. | Sportbonden worstelen met het evenwicht tussen eerlijkheid en inclusie.
Athletes increasingly use their platform for activism. | Sporters gebruiken hun platform steeds vaker voor activisme.
Should sport and politics be kept separate? | Moeten sport en politiek gescheiden blijven?
Boycotts have a long and contested history in sport. | Boycots hebben een lange en omstreden geschiedenis in de sport.
Taiwan competes as "Chinese Taipei" at the Olympics. | Taiwan neemt op de Olympische Spelen deel als "Chinese Taipei".
The name issue is a constant reminder of Taiwan's diplomatic situation. | De naamkwestie herinnert voortdurend aan de diplomatieke positie van Taiwan.
National pride runs high during international competitions. | Tijdens internationale wedstrijden is de nationale trots groot.
Sport has the power to unite a divided nation. | Sport heeft de kracht om een verdeeld land te verenigen.
The victory sparked celebrations across the country. | De overwinning leidde tot feesten in het hele land.
Grassroots sport is chronically underfunded. | De breedtesport is chronisch ondergefinancierd.
Investment in facilities has a lasting impact on participation. | Investeren in accommodaties heeft een blijvend effect op de sportdeelname.
Physical education is being squeezed out of the curriculum. | Gymles wordt uit het lesprogramma gedrukt.
Physical inactivity is a major public health problem. | Lichamelijke inactiviteit is een groot probleem voor de volksgezondheid.
Sedentary lifestyles are linked to a range of chronic diseases. | Een zittende leefstijl hangt samen met allerlei chronische ziekten.
Even moderate exercise has significant health benefits. | Zelfs matige lichaamsbeweging heeft aanzienlijke gezondheidsvoordelen.
Consistency matters far more than intensity. | Regelmaat is veel belangrijker dan intensiteit.
Strength training becomes more important as we age. | Krachttraining wordt belangrijker naarmate we ouder worden.
Fitness culture can promote unhealthy body image. | De fitnesscultuur kan een ongezond lichaamsbeeld bevorderen.
Supplements are a largely unregulated industry. | Supplementen vormen een grotendeels ongereguleerde industrie.
Fitness trackers can motivate, but they can also become an obsession. | Fitnesstrackers kunnen motiveren, maar ook een obsessie worden.
Esports are now recognized at major multi-sport events. | E-sports worden nu erkend op grote multisportevenementen.
Purists argue that esports aren't real sports. | Puristen vinden dat e-sports geen echte sport zijn.
Commercial interests now dictate scheduling. | Commerciële belangen bepalen nu het wedstrijdschema.
Fans complain that ticket prices have priced them out. | Fans klagen dat ze de kaartjes niet meer kunnen betalen.
Clubs are increasingly owned by foreign investors and states. | Clubs zijn steeds vaker in handen van buitenlandse investeerders en staten.
Fan ownership models give supporters a real voice. | Modellen waarin fans eigenaar zijn, geven supporters echt een stem.
The breakaway league proposal was met with fierce backlash. | Het voorstel voor een afgescheiden competitie stuitte op felle weerstand.
Financial fair play rules are meant to curb reckless spending. | Financial fair play-regels moeten roekeloze uitgaven aan banden leggen.
Transfer fees have reached astronomical levels. | Transfersommen hebben astronomische hoogten bereikt.
Player power has shifted the balance in contract negotiations. | De macht van spelers heeft de verhoudingen bij contractonderhandelingen verschoven.
Agents take a hefty cut of player earnings. | Zaakwaarnemers strijken een flink deel van de inkomsten van spelers op.
Rivalries are what make sport so compelling. | Rivaliteit maakt sport zo boeiend.
Home advantage is a well-documented phenomenon. | Thuisvoordeel is een goed gedocumenteerd verschijnsel.
Momentum can shift in an instant. | Het momentum kan in een oogwenk omslaan.
The mental game is just as important as physical ability. | Het mentale aspect is net zo belangrijk als fysiek vermogen.
Champions are made in the hours nobody sees. | Kampioenen worden gemaakt in de uren die niemand ziet.
Talent will only take you so far without discipline. | Zonder discipline kom je met talent maar tot een bepaald punt.
Resilience is what separates good athletes from great ones. | Veerkracht onderscheidt goede sporters van grote sporters.
Losing teaches you more than winning ever will. | Van verliezen leer je meer dan van winnen.
They showed tremendous grit to come back. | Ze toonden enorme veerkracht om terug te komen.
The team lacked cohesion despite its star players. | Het team miste samenhang, ondanks de sterspelers.
Chemistry matters more than individual brilliance. | Teamgeest is belangrijker dan individuele klasse.
The manager's tactics were exposed by a younger team. | De tactiek van de trainer werd blootgelegd door een jonger team.
They parked the bus and played for a draw. | Ze zetten de bus voor het doel en speelden op een gelijkspel.
The underdog story captured the public imagination. | Het verhaal van de underdog sprak tot de verbeelding van het publiek.
It was one of the greatest upsets in sporting history. | Het was een van de grootste stunts in de sportgeschiedenis.
The rules were changed to make the game more exciting. | De regels werden aangepast om het spel spannender te maken.
Shorter formats are attracting younger audiences. | Kortere formats trekken een jonger publiek.
Streaming is changing how fans consume sport. | Streaming verandert de manier waarop fans sport volgen.
Highlights on social media have replaced full matches for many fans. | Voor veel fans hebben samenvattingen op sociale media hele wedstrijden vervangen.
Athletes are now brands in their own right. | Sporters zijn nu zelf merken.
Endorsement deals can dwarf athletes' salaries. | Sponsorcontracten kunnen de salarissen van sporters ver overtreffen.
Climate change is threatening winter sports. | Klimaatverandering bedreigt de wintersport.
Extreme heat poses serious risks to athletes. | Extreme hitte vormt een ernstig risico voor sporters.
Major events are under pressure to cut their carbon footprint. | Grote evenementen staan onder druk om hun CO2-voetafdruk te verkleinen.
Accessibility at sports venues has improved, but there's a long way to go. | De toegankelijkheid van sportaccommodaties is verbeterd, maar er is nog een lange weg te gaan.
The Paralympics have transformed attitudes toward disability. | De Paralympische Spelen hebben de houding tegenover beperkingen veranderd.
Adaptive sports give everyone the chance to compete. | Aangepaste sporten geven iedereen de kans om mee te doen.
Sport teaches teamwork, discipline and respect. | Sport leert samenwerking, discipline en respect.
Sport can be a ladder out of poverty. | Sport kan een weg uit de armoede zijn.
Community sport programs keep young people out of trouble. | Buurtsportprogramma's houden jongeren van de straat.
The final whistle doesn't end the debate among fans. | Het eindsignaal maakt geen einde aan de discussie onder fans.
Every fan thinks they could manage the team better. | Elke fan denkt dat hij het team beter zou kunnen leiden.
Sport is the most important of the unimportant things. | Sport is de belangrijkste bijzaak van de wereld.
Salary caps are designed to keep competition balanced. | Salarisplafonds moeten de competitie in evenwicht houden.
Ticket touts exploit the demand for big games. | Zwarthandelaren buiten de vraag naar grote wedstrijden uit.
Instant replay has taken some of the drama out of close calls. | Herhalingen hebben wat van het drama uit spannende beslissingen gehaald.
Physical literacy should be developed from early childhood. | Motorische vaardigheid moet al vanaf jonge leeftijd ontwikkeld worden.
`,
});
