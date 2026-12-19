// 荷蘭文對照（Nederlands）：棒球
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
addDutch("baseball", {
  words: `
baseball | het honkbal | Ik ben gek op honkbal.
ball | de bal | Gooi me de bal.
bat | de knuppel | Hij zwaaide met de knuppel.
glove | de handschoen | Doe je handschoen aan.
helmet | de helm | Draag een helm als je slaat.
cap | de pet | Ik heb een pet van het team.
uniform | het tenue | Ons tenue is wit.
throw | gooien | Gooi de bal naar het eerste honk.
catch | vangen | Vang de bal!
hit | slaan | Sla hard tegen de bal!
run | rennen | Ren naar het eerste honk!
slide | sliden; glijden | Slide naar het tweede honk!
swing | zwaaien | Zwaai met de knuppel!
miss | missen | Ik miste de bal.
pitcher | de werper | De werper gooit de bal.
catcher | de achtervanger | De achtervanger draagt een masker.
batter | de slagman | De slagman is klaar.
player | de speler | Hij is mijn favoriete speler.
team | het team | Voor welk team ben jij?
coach | de coach | De coach gaf ons een teken.
umpire | de scheidsrechter | De scheidsrechter riep "Strike!"
fan | de fan | Ik ben een grote honkbalfan.
game | de wedstrijd | De wedstrijd begint om half zeven.
inning | de inning | Het is de negende inning.
base | het honk | Hij staat op het tweede honk.
first base | het eerste honk | Ren naar het eerste honk.
second base | het tweede honk | De bal ging naar het tweede honk.
third base | het derde honk | Hij stal het derde honk.
home plate | de thuisplaat | Hij rende naar de thuisplaat.
out | uit | Hij is uit!
safe | safe; veilig | Hij is safe!
strike | de slag; de strike | Strike één!
ball four | wijd vier | Wijd vier! Ga naar je honk.
home run | de homerun | Hij sloeg een homerun!
score | de stand | Wat is de stand?
score a run | een punt scoren | Laten we een punt scoren!
win | winnen | Ik hoop dat we vanavond winnen.
lose | verliezen | Misschien verliezen we deze wedstrijd.
field | het veld | Het veld is heel groen.
stadium | het stadion | Het stadion zit vol.
ticket | het kaartje | Ik heb twee kaartjes gekocht.
seat | de plaats; de stoel | Onze plaatsen zijn achter de thuisplaat.
cheer | aanmoedigen | Laten we ons team aanmoedigen!
drum | de trommel | Fans spelen op trommels op de tribune.
song | het lied | Elke speler heeft een eigen lied.
cheerleader | de cheerleader | De cheerleaders dansen.
hot dog | de hotdog | Laten we een hotdog halen.
popcorn | de popcorn | Ik wil popcorn.
beer | het bier | Mijn vader dronk een biertje bij de wedstrijd.
TV | de tv | Ik kijk honkbal op tv.
radio | de radio | Opa luistert naar de wedstrijd op de radio.
fast | snel | Die worp was snel!
slow | langzaam | Hij gooide een langzame bal.
high | hoog | De bal ging heel hoog.
low | laag | De worp was laag.
far | ver | Hij sloeg hem echt ver.
foul ball | de foutbal | Ik heb een foutbal gevangen!
play catch | overgooien | Laten we in het park overgooien.
practice | trainen | We trainen elke zaterdag.
little league | de jeugdcompetitie | Mijn zoon speelt in de jeugdcompetitie.
park | het park | Laten we in het park spelen.
dirt | het zand; het vuil | Zijn tenue zit onder het zand.
grass | het gras | Het gras is nat.
bench | de bank | Hij zit op de bank.
number | het nummer | Zijn nummer is 52.
name | de naam | Zijn naam staat op zijn shirt.
star | de ster | Hij is een honkbalster.
favorite | favoriet | Wat is je favoriete team?
night game | de avondwedstrijd | We gingen naar een avondwedstrijd.
day game | de middagwedstrijd | Middagwedstrijden zijn heet in de zomer.
rain delay | de regenonderbreking | Er is een regenonderbreking.
scoreboard | het scorebord | Kijk naar het scorebord.
win streak | de zegereeks | Ze hebben een zegereeks van vijf wedstrijden.
champion | de kampioen | Zij zijn de kampioenen!
trophy | de beker | Het team hief de beker.
Taiwan | Taiwan | Taiwan heeft de wedstrijd gewonnen!
national team | het nationale team | Het nationale team speelde tegen Japan.
strong arm | de sterke arm | Hij heeft een sterke arm.
good eye | het goede oog | Ze heeft een goed oog aan slag.
sign | het teken | De achtervanger gaf een teken.
nice catch | mooie vangbal | Mooie vangbal!
nice hit | mooie slag | Mooie slag!
throw hard | hard gooien | Gooi niet hard naar beginners.
hold the bat | de knuppel vasthouden | Houd de knuppel met twee handen vast.
watch the ball | de bal volgen | Volg de bal helemaal.
tired arm | de vermoeide arm | Na de training is mijn arm moe.
wave | de wave | De fans deden de wave.
souvenir | het souvenir | Ik heb een souvenirbal gekocht.
autograph | de handtekening | Ik heb zijn handtekening!
mascot | de mascotte | De mascotte is een aap.
season | het seizoen | Het seizoen begint in maart.
schedule | het speelschema | Bekijk het speelschema online.
weekend | het weekend | In het weekend gaan we naar wedstrijden.
sunny | zonnig | Het is zonnig. Neem een hoed mee.
team bus | de spelersbus | De spelersbus is aangekomen.
dugout | de dug-out | De spelers zitten in de dug-out.
batting cage | de slagkooi | Laten we naar de slagkooi gaan.
glove oil | de handschoenolie | Gebruik handschoenolie om je handschoen zachter te maken.
baseball card | de honkbalkaart | Ik verzamel honkbalkaarten.
cleats | de spikes | Draag spikes op het veld.
`,
  phrases: `
Do you like baseball? | Hou je van honkbal?
Let's play catch. | Laten we overgooien.
Throw me the ball. | Gooi me de bal.
Catch! | Vangen!
Nice catch! | Mooie vangbal!
Nice throw! | Mooie worp!
Here comes the ball! | Daar komt de bal!
Hold the bat like this. | Houd de knuppel zo vast.
Keep your eye on the ball. | Houd de bal in de gaten.
Swing! | Zwaaien!
You hit it! | Je hebt hem geraakt!
Run! Run to first base! | Rennen! Ren naar het eerste honk!
Keep running! | Blijf rennen!
Slide! | Sliden!
He's safe! | Hij is safe!
He's out! | Hij is uit!
Strike one! | Strike één!
Strike three, you're out! | Strike drie, je bent uit!
Ball four! | Wijd vier!
It's a home run! | Het is een homerun!
What a hit! | Wat een slag!
Who's pitching today? | Wie werpt er vandaag?
Who's your favorite player? | Wie is je favoriete speler?
Which team do you support? | Voor welk team ben jij?
I'm a big fan. | Ik ben een grote fan.
Let's go to a baseball game. | Laten we naar een honkbalwedstrijd gaan.
I bought two tickets. | Ik heb twee kaartjes gekocht.
Where are our seats? | Waar zijn onze plaatsen?
Our seats are behind home plate. | Onze plaatsen zijn achter de thuisplaat.
The game starts at six thirty. | De wedstrijd begint om half zeven.
What's the score? | Wat is de stand?
We're winning three to one. | We staan met drie-één voor.
We're losing. | We staan achter.
It's a tie game. | Het staat gelijk.
What inning is it? | Welke inning is het?
It's the seventh inning. | Het is de zevende inning.
Let's cheer! | Laten we juichen!
Go, go, let's go! | Hup, hup, kom op!
The cheerleaders are great. | De cheerleaders zijn geweldig.
Everyone is singing. | Iedereen zingt.
Let's get some food. | Laten we iets te eten halen.
I want a hot dog. | Ik wil een hotdog.
Watch out! Foul ball! | Pas op! Foutbal!
I caught a foul ball! | Ik heb een foutbal gevangen!
Can I have your autograph? | Mag ik je handtekening?
Let's take a picture with the mascot. | Laten we een foto maken met de mascotte.
It's raining. The game is delayed. | Het regent. De wedstrijd is uitgesteld.
The game was cancelled. | De wedstrijd is afgelast.
We won! | We hebben gewonnen!
We lost. Maybe next time. | We hebben verloren. Volgende keer misschien.
What a great game! | Wat een geweldige wedstrijd!
I watch baseball on TV. | Ik kijk honkbal op tv.
My dad loves baseball. | Mijn vader is gek op honkbal.
I play on a little league team. | Ik speel in een jeugdteam.
I'm the pitcher. | Ik ben de werper.
I'm the catcher. | Ik ben de achtervanger.
I play first base. | Ik speel op het eerste honk.
I want to be a baseball player. | Ik wil honkballer worden.
We have practice on Saturday. | We hebben zaterdag training.
Don't forget your glove. | Vergeet je handschoen niet.
Wear your helmet. | Zet je helm op.
Put on your cap. | Zet je pet op.
My glove is new. | Mijn handschoen is nieuw.
This bat is too heavy. | Deze knuppel is te zwaar.
The ball is hard. Be careful. | De bal is hard. Wees voorzichtig.
Throw it slowly, please. | Gooi alsjeblieft langzaam.
Throw it to second base! | Gooi hem naar het tweede honk!
Get the ball! | Pak de bal!
Good job, everyone! | Goed gedaan, allemaal!
High five! | High five!
The pitcher throws very fast. | De werper gooit heel snel.
That was a strike. | Dat was een slag.
That was a ball. | Dat was wijd.
He hit it really far! | Hij sloeg hem echt ver!
It's going, going, gone! | Hij gaat, hij gaat, weg is hij!
The bases are full. | De honken zijn vol.
Two outs! | Twee uit!
One more out! | Nog één uit!
Last inning! | Laatste inning!
Taiwan is playing Japan tonight. | Taiwan speelt vanavond tegen Japan.
Let's watch the game together. | Laten we samen de wedstrijd kijken.
I'm so excited! | Ik heb er zo'n zin in!
I'm so nervous! | Ik ben zo zenuwachtig!
Come on, you can do it! | Kom op, je kunt het!
That was close! | Dat was op het nippertje!
The umpire made a bad call. | De scheidsrechter nam een slechte beslissing.
Baseball is Taiwan's favorite sport. | Honkbal is de favoriete sport van Taiwan.
Many fans come to every game. | Veel fans komen naar elke wedstrijd.
The stadium is so loud. | Het stadion is zo luidruchtig.
Let's do the wave! | Laten we de wave doen!
I love the cheer songs. | Ik hou van de aanmoedigingsliedjes.
I collect baseball cards. | Ik verzamel honkbalkaarten.
Let's go to the batting cage. | Laten we naar de slagkooi gaan.
I hit ten balls today. | Ik heb vandaag tien ballen geslagen.
My arm is tired. | Mijn arm is moe.
Let's play again tomorrow. | Laten we morgen weer spelen.
Thanks for the game! | Bedankt voor het potje!
See you at the stadium! | Tot in het stadion!
Baseball season starts in March. | Het honkbalseizoen begint in maart.
I can't wait for the next game. | Ik kan niet wachten op de volgende wedstrijd.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("baseball", {
  words: `
count | de telling | Wat is de telling?
top of the inning | de eerste helft van de inning | De bezoekers slaan in de eerste helft van de inning.
bottom of the inning | de tweede helft van de inning | De thuisploeg slaat in de tweede helft van de inning.
strikeout | de strike-out | Hij had tien strike-outs.
walk | de vier wijd | De werper gaf vier wijd weg.
single | de honkslag | Hij sloeg een honkslag naar het midden.
double | de tweehonkslag | Ze sloeg een tweehonkslag langs de lijn.
triple | de driehonkslag | Een driehonkslag is zeldzaam.
grand slam | de grand slam | Hij sloeg een grand slam!
RBI | de binnengeslagen punten | Hij sloeg drie punten binnen.
batting average | het slaggemiddelde | Zijn slaggemiddelde is .320.
ERA | het ERA | Haar ERA is onder de 2,00.
starting pitcher | de startende werper | Wie is vanavond de startende werper?
relief pitcher | de reliever; de invalwerper | Er kwam een invalwerper in.
closer | de closer | De closer redde de wedstrijd.
bullpen | de bullpen | De bullpen was moe.
shortstop | de korte stop | De korte stop maakte een geweldige actie.
infield | het binnenveld | Het binnenveld staat ingetrokken.
outfield | het buitenveld | Hij speelt in het buitenveld.
left field | het linksveld | Het is een vlieger naar het linksveld.
center field | het midveld | Ze speelt midveld.
right field | het rechtsveld | Hij heeft een sterke arm in het rechtsveld.
fly ball | de vlieger; de vliegbal | Hij sloeg een vlieger.
ground ball | de grondbal | Een grondbal naar het tweede honk.
line drive | de lijnstoot | Een lijnstoot door het midden!
pop-up | de pop-up; de hoge bal | Hij sloeg een hoge bal naar de achtervanger.
bunt | de stootslag | Hij legde een stootslag neer.
sacrifice fly | de opofferingsvlieger | Een opofferingsvlieger bracht de loper binnen.
stolen base | het gestolen honk | Ze heeft de meeste gestolen honken van de competitie.
double play | het dubbelspel | Ze maakten een dubbelspel.
error | de fout | Door een fout kon het punt binnenkomen.
fastball | de fastball | Zijn fastball haalt 150 kilometer per uur.
curveball | de curveball | Hij gooide hem uit met een curveball.
slider | de slider | Haar slider is gemeen.
changeup | de changeup | Een goede changeup misleidt slagmensen.
forkball | de forkball | Japanse werpers zijn dol op de forkball.
pitch count | het aantal worpen | Hij zit al op 100 worpen.
strike zone | de slagzone | Die worp was buiten de slagzone.
full count | de volle telling | Het is een volle telling: drie wijd, twee slag.
hit by pitch | geraakt door de worp | Hij werd geraakt door de worp.
wild pitch | de wilde worp | Door een wilde worp schoof de loper op.
balk | de balk | De scheidsrechter floot een balk.
foul line | de foutlijn | De bal landde precies op de foutlijn.
warning track | de waarschuwingsstrook | Hij ving hem op de waarschuwingsstrook.
on-deck circle | de wachtcirkel | Hij wacht in de wachtcirkel.
lineup | de slagvolgorde; de opstelling | Hier is de opstelling van vanavond.
cleanup hitter | de vierde slagman | De vierde slagman heeft veel kracht.
leadoff hitter | de eerste slagman | De eerste slagman kwam op honk.
designated hitter | de aangewezen slagman | Hij is vandaag de aangewezen slagman.
pinch hitter | de pinchhitter | Ze brachten een pinchhitter in.
pinch runner | de pinchrunner | Een pinchrunner verving hem op het eerste honk.
manager | de manager | De manager maakte ruzie met de scheidsrechter.
extra innings | de extra innings | De wedstrijd ging naar extra innings.
walk-off | de walk-off | Hij sloeg een walk-off homerun!
no-hitter | de no-hitter | Ze gooide een no-hitter.
perfect game | de perfecte wedstrijd | Een perfecte wedstrijd is heel zeldzaam.
shutout | de shutout | Hij gooide een shutout.
save | de save | De closer verdiende een save.
CPBL | de CPBL | Het CPBL-seizoen begint in maart.
World Baseball Classic | de World Baseball Classic | Taiwan versloeg Korea in de World Baseball Classic.
Premier12 | de Premier12 | Taiwan won de Premier12.
MLB | de MLB | Hij tekende bij een MLB-team.
NPB | de NPB | Ze volgt NPB-wedstrijden.
home team | de thuisploeg | De thuisploeg slaat als laatste.
visiting team | de bezoekende ploeg | De bezoekende ploeg scoorde als eerste.
standings | de stand | Bekijk de stand.
playoffs | de play-offs | Ze haalden de play-offs.
Taiwan Series | de Taiwan Series | De Taiwan Series begint volgende week.
rookie | de rookie | De rookie sloeg een homerun.
veteran | de veteraan | De veteraan kent het spel.
ace | de topwerper | Hij is de topwerper van het team.
slugger | de slugger; de krachtslagman | De krachtslagman sloeg 40 homeruns.
contact hitter | de contactslagman | Een contactslagman gaat zelden strike-out.
cheering section | het supportersvak | We zaten in het supportersvak.
cheer song | het aanmoedigingslied | Iedereen kent zijn aanmoedigingslied.
signal | het teken | De coach gaf het teken voor een stootslag.
tag | uittikken | De achtervanger tikte hem uit.
force out | de gedwongen uit | Het is een gedwongen uit op het tweede honk.
steal | stelen | Hij probeerde het tweede honk te stelen.
pickoff | de pickoff | De werper gooide een pickoff.
earned run | het verdiende punt | Hij gaf één verdiend punt weg.
base hit | de honkslag | Hij sloeg een honkslag naar rechts.
foul tip | de foutslag | De achtervanger hield de foutslag vast.
check swing | de half ingehouden zwaai | Was dat een ingehouden zwaai?
called strike | de geroepen slag | Dat was een geroepen derde slag.
swinging strike | de gemiste slag | Het is een gemiste slag!
breaking ball | de effectbal | Hij kan geen effectbal raken.
velocity | de snelheid | Zijn snelheid is vanavond lager.
mound | de heuvel | De werper liep terug naar de heuvel.
rubber | de werpplaat | Houd je voet op de werpplaat.
batter's box | het slagperk | Stap in het slagperk.
seventh-inning stretch | de pauze in de zevende inning | We zongen tijdens de pauze in de zevende inning.
box score | de wedstrijdstatistieken | Bekijk de wedstrijdstatistieken.
bases loaded | de honken vol | Met de honken vol sloeg hij een tweehonkslag.
relief | de aflossing | Hij kwam in als aflossing.
sinker | de sinker | Zijn sinker levert grondballen op.
knuckleball | de knuckleball | De knuckleball draait nauwelijks.
two outs | twee uit | Er zijn twee uit.
caught stealing | betrapt bij het stelen | Hij werd uitgegooid bij het stelen.
infield fly | de binnenveldvlieger | De scheidsrechter riep een binnenveldvlieger.
hit a home run | een homerun slaan; een schot in de roos | Met die toespraak was je helemaal raak.
out of left field | uit het niets | Die vraag kwam uit het niets.
touch base | contact opnemen | Laten we morgen even contact hebben.
cover all the bases | alles afdekken | We moeten alles afdekken.
step up to the plate | de verantwoordelijkheid nemen | Het is tijd om de verantwoordelijkheid te nemen.
a ballpark figure | een ruwe schatting | Kun je me een ruwe schatting geven?
in the ballpark | in de buurt | Je schatting zit in de buurt.
right off the bat | meteen | Ik mocht haar meteen.
three strikes and you're out | drie fouten en je ligt eruit | Drie fouten en je ligt eruit.
throw a curveball | iemand verrassen | Interviewers verrassen je graag met een lastige vraag.
strike out | bot vangen | Ik vang altijd bot bij haar.
play hardball | keihard spelen | Nu zijn ze klaar om keihard te spelen.
off base | ernaast | Je antwoord zit er helemaal naast.
a whole new ball game | een heel ander verhaal | Het is nu een heel ander verhaal.
rain out | wegregenen | Door onweer kan de wedstrijd wegregenen.
`,
  phrases: `
Who's the starting pitcher tonight? | Wie is vanavond de startende werper?
He's been pitching really well lately. | Hij werpt de laatste tijd heel goed.
His fastball reaches 150 kilometers an hour. | Zijn fastball haalt 150 kilometer per uur.
He struck out the side. | Hij gooide alle drie de slagmensen strike-out.
He's got ten strikeouts already. | Hij heeft al tien strike-outs.
His pitch count is getting high. | Zijn aantal worpen loopt op.
They're warming up a reliever in the bullpen. | Er warmt een invalwerper op in de bullpen.
The manager is going to the mound. | De manager loopt naar de heuvel.
Here comes the closer. | Daar komt de closer.
He picked up the save. | Hij pakte de save.
It's a full count. | Het is een volle telling.
He took a called third strike. | Hij liet de derde slag passeren.
He swung at a ball in the dirt. | Hij zwaaide naar een bal in het zand.
That pitch was outside the strike zone. | Die worp was buiten de slagzone.
He drew a walk. | Hij kreeg vier wijd.
He was hit by a pitch. | Hij werd geraakt door een worp.
Line drive to center field! | Lijnstoot naar het midveld!
It's a ground ball to the shortstop. | Het is een grondbal naar de korte stop.
It's a routine fly ball. | Het is een makkelijke vlieger.
He hit a double down the left-field line. | Hij sloeg een tweehonkslag langs de linkerlijn.
That's a stand-up triple! | Dat is een driehonkslag zonder te sliden!
He hit a grand slam! | Hij sloeg een grand slam!
It's a walk-off home run! | Het is een walk-off homerun!
They turned a double play. | Ze maakten een dubbelspel.
What a diving catch! | Wat een duikende vangbal!
The shortstop made a great play. | De korte stop maakte een geweldige actie.
The runner is stealing second! | De loper steelt het tweede honk!
He was caught stealing. | Hij werd uitgegooid bij het stelen.
The runner tagged up and scored. | De loper wachtte de vangbal af en scoorde.
He laid down a perfect bunt. | Hij legde een perfecte stootslag neer.
That's a sacrifice fly. | Dat is een opofferingsvlieger.
He drove in two runs. | Hij sloeg twee punten binnen.
The error let two runs score. | Door de fout kwamen er twee punten binnen.
Runners on first and third. | Lopers op het eerste en derde honk.
There's one out in the top of the eighth. | Er is één uit in de eerste helft van de achtste.
We need a hit with runners in scoring position. | We hebben een honkslag nodig met lopers in scoringspositie.
The game is going to extra innings. | De wedstrijd gaat naar extra innings.
He's batting .320 this season. | Hij slaat dit seizoen .320.
His ERA is under two. | Zijn ERA is onder de twee.
He leads the league in home runs. | Hij heeft de meeste homeruns van de competitie.
He's our cleanup hitter. | Hij is onze vierde slagman.
They sent in a pinch hitter. | Ze brachten een pinchhitter in.
The manager argued with the umpire. | De manager maakte ruzie met de scheidsrechter.
They challenged the call. | Ze vroegen een videocontrole aan.
The call was overturned. | De beslissing werd teruggedraaid.
He pitched a complete game shutout. | Hij gooide een volledige wedstrijd zonder tegenpunt.
She threw a no-hitter! | Ze gooide een no-hitter!
This is the Taiwan Series. | Dit is de Taiwan Series.
They clinched a playoff spot. | Ze hebben een plek in de play-offs veiliggesteld.
They're on a five-game winning streak. | Ze hebben vijf wedstrijden op rij gewonnen.
They've lost four in a row. | Ze hebben vier keer op rij verloren.
Our team is in first place. | Ons team staat op de eerste plaats.
The standings are very close this year. | De stand is dit jaar erg spannend.
Who do you think will win the championship? | Wie denk jij dat er kampioen wordt?
Taiwan beat Japan in the World Baseball Classic. | Taiwan versloeg Japan in de World Baseball Classic.
The whole country was watching. | Het hele land keek mee.
The atmosphere in the dome was electric. | De sfeer in de koepel was elektrisch.
Taiwanese fans are famous for their cheering. | Taiwanese fans staan bekend om hun aanmoedigingen.
The cheer squad led the whole stadium. | De cheerleaders leidden het hele stadion.
Every player has his own cheer song. | Elke speler heeft zijn eigen aanmoedigingslied.
We sat in the home team's cheering section. | We zaten in het supportersvak van de thuisploeg.
I'm going to the CPBL opening game. | Ik ga naar de openingswedstrijd van de CPBL.
He signed with an MLB team. | Hij tekende bij een MLB-team.
He's playing in Japan now. | Hij speelt nu in Japan.
He's the team's ace. | Hij is de topwerper van het team.
He's a rookie, but he's very calm on the mound. | Hij is een rookie, maar hij is heel rustig op de heuvel.
He's coming back from an injury. | Hij komt terug van een blessure.
He's on the injured list. | Hij staat op de blessurelijst.
His curveball is unhittable tonight. | Zijn curveball is vanavond onraakbaar.
He's mixing his pitches well. | Hij wisselt zijn worpen goed af.
The batter fouled off five pitches. | De slagman sloeg vijf worpen fout.
He worked a long at-bat. | Hij had een lange slagbeurt.
He's a contact hitter, not a power hitter. | Hij is een contactslagman, geen krachtslagman.
He hit it right on the sweet spot. | Hij raakte hem precies op de sweet spot.
That ball is out of here! | Die bal is weg!
It's off the wall! | Hij raakt de muur!
He made the catch at the warning track. | Hij ving hem op de waarschuwingsstrook.
The infield is playing in. | Het binnenveld staat ingetrokken.
They intentionally walked him. | Ze gaven hem opzettelijk vier wijd.
It's the seventh-inning stretch. | Het is de pauze in de zevende inning.
The crowd sang along. | Het publiek zong mee.
That was a great comeback. | Dat was een geweldige comeback.
They blew a five-run lead. | Ze verspeelden een voorsprong van vijf punten.
That's baseball. Anything can happen. | Zo is honkbal. Alles kan gebeuren.
It's not over till it's over. | Het is pas voorbij als het voorbij is.
I'm going to the batting cage to practice. | Ik ga naar de slagkooi om te oefenen.
Choke up on the bat. | Pak de knuppel korter vast.
Keep your weight back. | Houd je gewicht achter.
Step into the pitch. | Stap in de worp.
Follow through on your throw. | Maak je worp af.
Get in front of the ground ball. | Ga voor de grondbal staan.
Call for the fly ball! | Roep om de vlieger!
I got it! | Ik heb hem!
Back up the throw! | Dek de worp af!
Cover second base! | Dek het tweede honk!
Watch the runner at first. | Let op de loper op het eerste honk.
Good eye! | Goed gezien!
Way to battle! | Goed gevochten!
Let's get some insurance runs. | Laten we wat extra punten pakken.
Great game, team. Let's bring it in. | Geweldige wedstrijd, team. Allemaal hier komen.
`,
});

// ---------- 高級 Advanced ----------
addDutch("baseball", {
  words: `
sabermetrics | de sabermetrics | Sabermetrics veranderde de manier waarop teams spelers beoordelen.
on-base percentage | het on-basepercentage | Het on-basepercentage is belangrijker dan het slaggemiddelde.
slugging percentage | het sluggingpercentage | Zijn sluggingpercentage is hoger dan .600.
OPS | de OPS | Een OPS boven de .900 is topniveau.
WAR | de WAR | Hij had de hoogste WAR van de competitie.
WHIP | de WHIP | Een lage WHIP wijst op goede controle.
FIP | de FIP | FIP filtert het effect van het veldwerk weg.
spin rate | de spinsnelheid | Een hoge spinsnelheid laat fastballs stijgen.
exit velocity | de uitgangssnelheid | Zijn uitgangssnelheid was 180 kilometer per uur.
launch angle | de lanceerhoek | De revolutie rond de lanceerhoek leverde meer homeruns op.
barrel | vol raken | Hij raakte een fastball vol.
pitch tunneling | het pitch tunneling | Door pitch tunneling lijken verschillende worpen hetzelfde.
pitch design | het worpontwerp | Labs voor worpontwerp vormen het repertoire van werpers om.
arsenal | het repertoire | Hij heeft een repertoire van vijf worpen.
command | de beheersing | Hij beheerst zijn fastball uitstekend.
control | de controle | Zijn controle is dit jaar verbeterd.
times through the order | de keren door de slagvolgorde | Slagmensen worden beter na twee keer door de slagvolgorde.
opener | de opener | Het team zette een opener in voor één inning.
bullpen game | de bullpenwedstrijd | Het is vanavond een bullpenwedstrijd.
high-leverage | beslissend; met hoge inzet | Hij is hun beste reliever voor beslissende momenten.
pitch clock | de werpklok | De werpklok heeft de wedstrijden korter gemaakt.
shift ban | het verbod op de shift | Het verbod op de shift hielp linkshandige slagmensen.
defensive shift | de verdedigende shift | De verdedigende shift nam honkslagen weg.
platoon | het pelotonsysteem | Ze zetten hem alleen in tegen linkshandigen.
matchup | het duel | De manager koos op basis van het duel.
small ball | het small ball | Aziatisch honkbal leunt meer op small ball.
moneyball | de moneyball | Moneyball liet zien hoe data grotere budgetten kunnen verslaan.
front office | de clubleiding | De clubleiding investeerde in data-analyse.
farm system | het opleidingssysteem | Ze hebben het beste opleidingssysteem van het honkbal.
minor leagues | de minor leagues | Hij speelde vijf jaar in de minor leagues.
prospect | het talent | Hij is het grootste talent in de organisatie.
call-up | de opgeroepen speler | De opgeroepen speler maakte vanavond zijn debuut.
posting system | het postingsysteem | Hij ging via het postingsysteem naar de MLB.
free agent | de transfervrije speler | Hij werd transfervrij.
arbitration | de arbitrage | Hij won zijn arbitragezaak.
no-trade clause | de no-tradeclausule | Zijn contract heeft een no-tradeclausule.
Tommy John surgery | de Tommy John-operatie | Hij herstelt van een Tommy John-operatie.
UCL | de binnenste elleboogband | Hij scheurde de binnenste band van zijn elleboog.
innings limit | het inningslimiet | Jonge werpers hebben een limiet op het aantal innings.
pitch smart | de Pitch Smart-richtlijnen | Jeugdcompetities volgen de Pitch Smart-richtlijnen.
overuse | de overbelasting | Overbelastingsblessures teisteren jeugdwerpers.
velocity drop | de snelheidsdaling | Een snelheidsdaling kan op een blessure wijzen.
mechanics | de werptechniek | Zijn werptechniek belast zijn elleboog.
release point | het loslaatpunt | Een constant loslaatpunt verbetert de beheersing.
extension | de extensie | Door zijn grote extensie lijkt zijn fastball sneller.
induced vertical break | de geïnduceerde verticale break | Zijn fastball heeft een uitzonderlijke verticale break.
sweeper | de sweeper | De sweeper is de populairste worp van het moment.
splitter | de splitter | Zijn splitter duikt op het laatste moment.
two-seam fastball | de two-seam fastball | Een two-seam fastball loopt naar rechtshandigen toe.
cutter | de cutter | Zijn cutter breekt knuppels.
framing | het framing | Door het framing van de achtervanger worden extra slagen gegeven.
automated strike zone | de geautomatiseerde slagzone | Er wordt getest met een geautomatiseerde slagzone.
challenge system | het challengesysteem | Het challengesysteem draaide de beslissing terug.
replay review | de videobeoordeling | De actie wordt op video beoordeeld.
sign stealing | het tekens stelen | Het schandaal rond het stelen van tekens schokte de fans.
foreign substance | de verboden substantie | Werpers worden gecontroleerd op verboden substanties.
PED | de prestatieverhogende middelen | Hij werd geschorst wegens prestatieverhogende middelen.
match-fixing | de matchfixing | Schandalen over matchfixing hebben de CPBL ooit bijna kapotgemaakt.
reserve clause | de reserveclausule | De reserveclausule bond spelers aan één team.
luxury tax | de luxebelasting | Ze overschreden de grens voor de luxebelasting.
revenue sharing | de inkomstenverdeling | Inkomstenverdeling helpt teams uit kleine markten.
small-market team | het team uit een kleine markt | Teams uit kleine markten leunen op jong talent.
expansion team | het uitbreidingsteam | De competitie voegde een uitbreidingsteam toe.
attendance | het toeschouwersaantal | Het toeschouwersaantal bereikte dit jaar een record.
broadcasting deal | het uitzendcontract | Het nieuwe uitzendcontract is miljarden waard.
naming rights | de naamrechten | Een bank kocht de naamrechten van het stadion.
dome | de koepel | De Taipei Dome ontvangt internationale wedstrijden.
retractable roof | het schuifdak | Het stadion heeft een schuifdak.
fan culture | de fancultuur | De Taiwanese fancultuur is luid en vrolijk.
cheer squad | de cheerleadergroep | De cheerleadergroep is beroemd in heel Azië.
national pride | de nationale trots | De overwinning wakkerde de nationale trots aan.
Little League World Series | de Little League World Series | Taiwan domineerde ooit de Little League World Series.
golden age | de gouden eeuw | De jaren zeventig waren een gouden tijd voor het Taiwanese honkbal.
legacy | de erfenis | Honkbal heeft een diepe erfenis in Taiwan.
two-way player | de tweerichtingsspeler | Hij is een zeldzame speler die zowel werpt als slaat.
Hall of Fame | de Hall of Fame | Hij werd verkozen tot de Hall of Fame.
milestone | de mijlpaal | Hij bereikte de mijlpaal van 300 overwinningen.
career high | het persoonlijk record | Ze vestigde een persoonlijk record met 15 strike-outs.
slump | de dip | Hij zit in een diepe dip.
hot streak | de goede reeks | Hij zit in een goede reeks.
clubhouse | de kleedkamer | De sfeer in de kleedkamer is geweldig.
chemistry | de teamgeest | Teamgeest bezorgde hen de titel.
rebuild | de wederopbouw | Het team zit in een wederopbouw.
contender | de titelkandidaat | Ze zijn dit jaar een titelkandidaat.
dynasty | de dynastie | Dat team was een dynastie.
pennant | de pennant; de kampioenstitel van de league | Ze wonnen de pennant.
wild card | de wildcard | Ze kwamen erin via een wildcard.
magic number | het magische getal | Hun magische getal is drie.
tiebreaker | de beslissingswedstrijd | Ze verloren de beslissingswedstrijd.
rotation | de rotatie | Hij is de vijfde man in de rotatie.
depth chart | de dieptekaart; de rangorde | Hij steeg in de rangorde.
utility player | de allround speler | Een allround speler kan overal spelen.
five-tool player | de complete speler | Hij is een echte complete speler.
scouting report | het scoutingrapport | Volgens het scoutingrapport kan hij geen sliders raken.
spring training | de voorjaarstraining | De voorjaarstraining begint in februari.
winter league | de wintercompetitie | Jonge spelers ontwikkelen zich in de wintercompetitie.
hard-hit rate | het percentage hard geslagen ballen | Zijn percentage hard geslagen ballen is het hoogste van de competitie.
expected batting average | het verwachte slaggemiddelde | Zijn verwachte slaggemiddelde wijst op pech.
BABIP | de BABIP | Een hoge BABIP zakt vaak terug naar normaal.
strikeout rate | het strike-outpercentage | Zijn strike-outpercentage blijft stijgen.
knock it out of the park | het geweldig doen | Je gaat het geweldig doen.
get to first base | de eerste stap zetten | We kwamen niet eens van de grond.
a big hitter | een zwaargewicht | Hij is een zwaargewicht in de techsector.
pinch-hit | invallen | Kun je voor me invallen bij de vergadering?
batting a thousand | alles goed doen | Tot nu toe doe je alles goed.
the bottom of the ninth | het allerlaatste moment | Het is het allerlaatste moment voor dit plan.
a swing and a miss | een misser | Dat idee was een misser.
lead off | beginnen; de spits afbijten | Wie bijt de spits af?
throw someone a curve | iemand verrassen | Toetsen kunnen je verrassen.
play ball | meewerken | Als je meewerkt, helpen we je.
major league | groot; van formaat | Dat is een fout van formaat.
bush league | amateuristisch | Dat was een amateuristische zet.
a grand slam | een daverend succes | Het nieuwe product was een daverend succes.
go to bat for | het opnemen voor | Mijn baas neemt het voor me op.
rookie mistake | de beginnersfout | Dat was een beginnersfout.
`,
  phrases: `
Analytics have transformed how teams evaluate players. | Data-analyse heeft de manier waarop teams spelers beoordelen ingrijpend veranderd.
On-base percentage is a better measure than batting average. | Het on-basepercentage is een betere maatstaf dan het slaggemiddelde.
His OPS is among the best in the league. | Zijn OPS behoort tot de beste van de competitie.
WAR tries to capture a player's total value. | WAR probeert de totale waarde van een speler te meten.
His FIP suggests he's been unlucky. | Zijn FIP wijst erop dat hij pech heeft gehad.
A high BABIP usually comes back down to earth. | Een hoge BABIP zakt meestal weer terug.
His exit velocity is elite, even when the results aren't. | Zijn uitgangssnelheid is van topniveau, ook als de resultaten dat niet zijn.
The launch angle revolution led to more home runs and more strikeouts. | De revolutie rond de lanceerhoek leidde tot meer homeruns en meer strike-outs.
Teams now chase spin rate as much as velocity. | Teams jagen nu net zo hard op spinsnelheid als op snelheid.
His fastball plays up because of its induced vertical break. | Zijn fastball is effectiever door de verticale break.
Pitch tunneling makes his slider look like a fastball. | Door pitch tunneling lijkt zijn slider op een fastball.
He added a sweeper in the off-season. | Hij voegde in de winterstop een sweeper toe.
Pitch design labs have changed player development. | Labs voor worpontwerp hebben de spelersontwikkeling veranderd.
Hitters do better the third time through the order. | Slagmensen doen het beter bij hun derde slagbeurt tegen dezelfde werper.
That's why managers pull starters earlier than ever. | Daarom halen managers startende werpers eerder dan ooit naar de kant.
The bullpen has become more important than ever. | De bullpen is belangrijker dan ooit geworden.
They used an opener and then a bulk reliever. | Ze zetten een opener in en daarna een reliever voor de lange innings.
Their best reliever is used in the highest-leverage spot, not just the ninth. | Hun beste reliever wordt ingezet op het meest beslissende moment, niet alleen in de negende.
Old-school fans miss the complete game. | Ouderwetse fans missen de volledige wedstrijd van één werper.
The pitch clock has made games much shorter. | Door de werpklok zijn wedstrijden veel korter geworden.
The shift ban was meant to bring back more balls in play. | Het verbod op de shift moest weer meer ballen in het spel brengen.
An automated strike zone could end arguments over calls. | Een geautomatiseerde slagzone kan een einde maken aan discussies over beslissingen.
Pitch framing used to be a hidden skill for catchers. | Framing was vroeger een verborgen vaardigheid van achtervangers.
Tommy John surgery has become almost routine. | De Tommy John-operatie is bijna routine geworden.
Youth pitchers are throwing too hard, too young. | Jeugdwerpers gooien te hard op te jonge leeftijd.
Pitch counts protect young arms from overuse. | Limieten op het aantal worpen beschermen jonge armen tegen overbelasting.
Velocity gains often come at the cost of injury risk. | Meer snelheid gaat vaak ten koste van een hoger blessurerisico.
His mechanics put a lot of stress on his elbow. | Zijn werptechniek belast zijn elleboog zwaar.
A two-way player like him is incredibly rare. | Een speler die zoals hij zowel werpt als slaat, is ongelooflijk zeldzaam.
The posting system allows NPB players to move to MLB. | Via het postingsysteem kunnen NPB-spelers naar de MLB.
Many Taiwanese players dream of playing in MLB. | Veel Taiwanese spelers dromen ervan in de MLB te spelen.
The farm system is the lifeblood of a small-market team. | Het opleidingssysteem is de levensader van een team uit een kleine markt.
He spent years in the minor leagues before his call-up. | Hij speelde jaren in de minor leagues voordat hij werd opgeroepen.
Arbitration hearings can strain relationships with the front office. | Arbitragezaken kunnen de relatie met de clubleiding onder druk zetten.
The luxury tax limits how much big-market teams spend. | De luxebelasting beperkt hoeveel teams uit grote markten uitgeven.
Revenue sharing keeps smaller clubs competitive. | Inkomstenverdeling houdt kleinere clubs concurrerend.
Moneyball showed how data could compete with big budgets. | Moneyball liet zien hoe data kan concurreren met grote budgetten.
Every team now has an analytics department. | Elk team heeft nu een afdeling data-analyse.
The sign-stealing scandal damaged the sport's credibility. | Het schandaal rond het stelen van tekens schaadde de geloofwaardigheid van de sport.
Pitchers are checked for foreign substances between innings. | Werpers worden tussen de innings gecontroleerd op verboden substanties.
Match-fixing scandals nearly destroyed professional baseball in Taiwan. | Schandalen over matchfixing hebben het profhonkbal in Taiwan bijna kapotgemaakt.
Fans gradually returned after the league cleaned up. | De fans kwamen geleidelijk terug nadat de competitie was opgeschoond.
The new dome has made Taipei a hub for international baseball. | Door de nieuwe koepel is Taipei een centrum voor internationaal honkbal geworden.
Baseball is deeply tied to Taiwan's national identity. | Honkbal is diep verbonden met de nationale identiteit van Taiwan.
The Little League triumphs of the seventies united the nation. | De Little League-triomfen van de jaren zeventig verenigden het land.
The Premier12 title sparked celebrations across Taiwan. | De Premier12-titel leidde tot feesten in heel Taiwan.
Baseball has its roots in Taiwan's colonial history. | Honkbal heeft zijn wortels in de koloniale geschiedenis van Taiwan.
Indigenous players have played a huge role in Taiwanese baseball. | Inheemse spelers hebben een enorme rol gespeeld in het Taiwanese honkbal.
Cheerleading culture in Taiwan has become an attraction in itself. | De cheerleadercultuur in Taiwan is een attractie op zich geworden.
Some cheerleaders have more followers than the players. | Sommige cheerleaders hebben meer volgers dan de spelers.
Attendance has hit record highs in recent seasons. | De toeschouwersaantallen bereikten de afgelopen seizoenen recordhoogten.
Broadcasting deals now drive the league's finances. | Uitzendcontracten bepalen nu de financiën van de competitie.
Expansion teams have made the league more competitive. | Uitbreidingsteams hebben de competitie spannender gemaakt.
Small ball is still central to Asian baseball strategy. | Small ball staat nog steeds centraal in de Aziatische honkbalstrategie.
MLB has moved away from the sacrifice bunt. | De MLB is afgestapt van de opofferingsstootslag.
The data says bunting usually lowers your chances of scoring. | Volgens de data verkleint een stootslag meestal je kans om te scoren.
Context still matters: late and close games are different. | De context blijft belangrijk: late, spannende wedstrijden zijn anders.
Platoon advantages explain many lineup decisions. | Het voordeel van links tegen rechts verklaart veel opstellingskeuzes.
The manager played the matchup and brought in a lefty. | De manager koos voor het duel en bracht een linkshandige werper in.
Clubhouse chemistry is hard to measure but easy to feel. | Teamgeest in de kleedkamer is moeilijk te meten maar makkelijk te voelen.
Veterans help young players handle pressure. | Veteranen helpen jonge spelers met druk om te gaan.
A slump is as much mental as physical. | Een dip is net zo goed mentaal als fysiek.
Baseball is a game of failure: the best hitters fail seven times out of ten. | Honkbal is een spel van falen: de beste slagmensen falen zeven van de tien keer.
The season is a marathon, not a sprint. | Het seizoen is een marathon, geen sprint.
One bad inning can undo eight good ones. | Eén slechte inning kan acht goede tenietdoen.
Defense up the middle wins championships. | Een sterke verdediging door het midden wint kampioenschappen.
Their magic number is down to two. | Hun magische getal is gedaald tot twee.
They backed into the playoffs as a wild card. | Ze glipten als wildcard de play-offs in.
October baseball is a different game. | Honkbal in oktober is een heel ander spel.
Short series reward hot pitching more than depth. | Korte series belonen werpers in vorm meer dan een brede selectie.
The rebuild is finally paying off. | De wederopbouw werpt eindelijk vruchten af.
They traded their best prospect for a pennant run. | Ze ruilden hun grootste talent om voor de titel te kunnen gaan.
Trading the future for the present is always a gamble. | De toekomst inruilen voor het heden is altijd een gok.
A five-tool player can change a franchise. | Een complete speler kan een hele club veranderen.
Utility players are the unsung heroes of a long season. | Allround spelers zijn de onbezongen helden van een lang seizoen.
His Hall of Fame case is built on longevity. | Zijn kandidatuur voor de Hall of Fame steunt op zijn lange carrière.
Steroid-era records remain controversial. | Records uit het steroïdentijdperk blijven omstreden.
Baseball fans love arguing about statistics. | Honkbalfans discussiëren graag over statistieken.
The best part of baseball is that every game tells a story. | Het mooiste aan honkbal is dat elke wedstrijd een verhaal vertelt.
Scouts still matter, even in the age of data. | Scouts blijven belangrijk, zelfs in het datatijdperk.
The eye test and the data don't always agree. | Wat je ziet en wat de data zeggen, komt niet altijd overeen.
Front offices now blend scouting with analytics. | Clubleidingen combineren nu scouting met data-analyse.
Young fans follow highlights more than full games. | Jonge fans volgen eerder samenvattingen dan hele wedstrijden.
Shorter games are helping baseball win back younger audiences. | Kortere wedstrijden helpen honkbal een jonger publiek terug te winnen.
The international game is growing thanks to the WBC. | Het internationale honkbal groeit dankzij de WBC.
Asian baseball has caught up with the American game. | Het Aziatische honkbal heeft het Amerikaanse ingehaald.
Japan's development system is the envy of the world. | Het Japanse opleidingssysteem wordt door de hele wereld benijd.
High school baseball in Japan is a national obsession. | Middelbareschoolhonkbal is in Japan een nationale obsessie.
Taiwan's youth baseball has a proud tradition. | Het Taiwanese jeugdhonkbal heeft een trotse traditie.
Overtraining young players is a long-standing concern. | Overtraining van jonge spelers is al lang een zorg.
Coaches are rethinking how much young pitchers throw. | Coaches heroverwegen hoeveel jonge werpers gooien.
A strong farm system means you don't have to buy stars. | Met een sterk opleidingssysteem hoef je geen sterren te kopen.
The draft is more of an art than a science. | De draft is meer kunst dan wetenschap.
Spring training is where position battles are decided. | Tijdens de voorjaarstraining wordt de strijd om posities beslist.
Winter leagues give young players valuable at-bats. | Wintercompetities geven jonge spelers waardevolle slagbeurten.
A pennant race in September is pure drama. | De titelstrijd in september is puur drama.
Baseball rewards patience, both on the field and in the stands. | Honkbal beloont geduld, zowel op het veld als op de tribune.
Every pitch is a small chess match. | Elke worp is een klein schaakspel.
The game keeps evolving, but the joy of a home run never changes. | Het spel blijft veranderen, maar de vreugde van een homerun blijft hetzelfde.
Win or lose, the fans will be back tomorrow. | Winst of verlies, de fans zijn er morgen weer.
`,
});
