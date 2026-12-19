// 荷蘭文對照（Nederlands）：籃球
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
addDutch("basketball", {
  words: `
basketball | het basketbal | Ik basketbal elke dag.
ball | de bal | Geef me de bal.
hoop | de ring | De ring hangt heel hoog.
basket | de basket; de korf | Hij scoorde!
net | het netje | De bal ging door het netje.
court | het veld | Laten we afspreken bij het veld.
team | het team | In welk team zit jij?
player | de speler | Hij is een goede speler.
coach | de trainer | Luister naar de trainer.
referee | de scheidsrechter | De scheidsrechter floot.
game | de wedstrijd | De wedstrijd begint om zeven uur.
play | spelen | Speel jij basketbal?
shoot | schieten | Schiet!
pass | passen; overspelen | Speel hem naar mij!
dribble | dribbelen | Dribbel met je linkerhand.
catch | vangen | Vang de bal!
jump | springen | Hij kan heel hoog springen.
run | rennen | Terug rennen naar de verdediging!
score | de stand; scoren | Wat is de stand?
point | het punt | Een basket is twee punten.
win | winnen | We winnen als we de bal rondspelen.
lose | verliezen | Wees niet verdrietig als je verliest.
tie | het gelijkspel | Het is gelijkspel!
tall | lang | Basketbalspelers zijn lang.
short | klein | Hij is klein, maar hij is snel.
fast | snel | Ze is heel snel.
strong | sterk | Je hebt sterke benen nodig.
basketball shoes | de basketbalschoenen | Ik heb nieuwe basketbalschoenen gekocht.
jersey | het shirt | Mijn rugnummer is 23.
number | het nummer | Wat is je nummer?
shorts | de korte broek | Draag een korte broek om te spelen.
whistle | het fluitje | De trainer blies op zijn fluitje.
foul | de fout; de overtreding | Dat was een fout!
timeout | de time-out | De trainer vroeg een time-out aan.
half | de helft; de rust | Bij de rust stonden we voor.
quarter | het kwart | Een wedstrijd heeft vier kwarten.
scoreboard | het scorebord | Kijk naar het scorebord.
fan | de fan | Ik ben een grote basketbalfan.
cheer | juichen | De fans juichten luid.
home team | de thuisploeg | De thuisploeg won.
away team | de uitploeg | De uitploeg speelde goed.
practice | de training | We hebben na school training.
gym | de gymzaal; de sporthal | We spelen in de gymzaal van school.
bench | de bank | Hij zat op de bank.
captain | de aanvoerder | Zij is de aanvoerder van het team.
miss | missen | Ik miste het schot.
good shot | goed schot | Goed schot!
nice pass | mooie pass | Mooie pass!
my ball | mijn bal | Mijn bal!
out | uit | De bal is uit.
in | in | De bal was in!
left | links | Naar links!
right | rechts | Speel naar rechts.
defense | de verdediging | Verdedig goed.
guard | dekken | Dek je man.
open | vrij | Ik sta vrij!
throw | gooien | Gooi hem naar mij.
bounce | stuiteren | Laat de bal stuiteren.
hands up | handen omhoog | Handen omhoog in de verdediging!
ready | klaar | Ben je klaar?
again | weer; nog een keer | Laten we nog een keer spelen.
water | het water | Laten we een drinkpauze nemen.
tired | moe | Ik ben moe.
sweat | het zweet | Ik zit onder het zweet.
fun | leuk | Basketbal is leuk.
friend | de vriend | Ik speel met mijn vrienden.
park | het park | Er is een veld in het park.
outdoor | buiten | Ik hou van buitenvelden.
indoor | binnen | Het binnenveld is lekker koel.
afternoon | de middag | We spelen 's middags.
weekend | het weekend | We hebben dit weekend een wedstrijd.
ticket | het kaartje | Ik heb twee kaartjes voor de wedstrijd.
stadium | het stadion | Het stadion zat vol.
TV | de tv | Ik kijk basketbal op tv.
star | de ster | Hij is de ster van het team.
favorite | favoriet | Wie is je favoriete speler?
poster | de poster | Ik heb een poster van mijn favoriete speler.
height | de lengte | Lengte helpt bij basketbal.
hand | de hand | Gebruik je vingers, niet je hele hand.
eye | het oog | Houd de bal in de gaten.
knee | de knie | Buig je knieën als je schiet.
ankle | de enkel | Ik heb mijn enkel bezeerd.
fall | vallen | Pas op dat je niet valt.
help | helpen | Help in de verdediging!
team player | de teamspeler | Ze is een geweldige teamspeler.
first half | de eerste helft | We scoorden 40 punten in de eerste helft.
second half | de tweede helft | Ze kwamen terug in de tweede helft.
winner | de winnaar | De winnaar krijgt een beker.
trophy | de beker; de trofee | We hebben de beker gewonnen!
champion | de kampioen | Ze zijn dit jaar kampioen.
school team | het schoolteam | Ik zit in het schoolteam.
try out | auditie doen; meedoen aan de selectie | Ik doe mee aan de selectie voor het team.
long shot | het afstandsschot | Hij scoorde een afstandsschot.
high five | de high five | High five!
shot | het schot | Mooi schot!
ball boy | de ballenjongen | De ballenjongen haalde de bal.
uniform | het tenue | Ons tenue is rood.
game day | de wedstrijddag | Het is wedstrijddag!
snack | de snack | We aten snacks bij de wedstrijd.
sneakers | de sportschoenen | Mijn sportschoenen zijn nieuw.
`,
  phrases: `
Do you play basketball? | Speel jij basketbal?
Let's play basketball. | Laten we basketballen.
Do you want to play with us? | Wil je met ons meespelen?
Can I play too? | Mag ik ook meedoen?
We need one more player. | We hebben nog één speler nodig.
Let's pick teams. | Laten we teams kiezen.
You're on my team. | Jij zit in mijn team.
Shirts against skins? | Met shirt tegen zonder shirt?
Who has the ball? | Wie heeft de bal?
Pass me the ball! | Speel de bal naar mij!
I'm open! | Ik sta vrij!
Shoot! | Schieten!
Nice shot! | Mooi schot!
It went in! | Hij is erin!
I missed. | Ik miste.
So close! | Zo dichtbij!
Good try! | Goed geprobeerd!
Rebound! | Rebound!
Get the ball! | Pak de bal!
Run back on defense! | Terug naar de verdediging!
Hands up! | Handen omhoog!
Guard him! | Dek hem!
Don't let him shoot! | Laat hem niet schieten!
Watch out! | Kijk uit!
That's a foul! | Dat is een fout!
Sorry, my bad. | Sorry, mijn fout.
It's our ball. | Het is onze bal.
Whose ball is it? | Wiens bal is het?
The ball is out. | De bal is uit.
Check ball. | Bal checken.
What's the score? | Wat is de stand?
It's ten to eight. | Het is tien-acht.
We're winning! | We staan voor!
We're losing. | We staan achter.
It's tied. | Het staat gelijk.
Next basket wins. | De volgende basket wint.
We won! | We hebben gewonnen!
Good game! | Goed gespeeld!
Let's play again. | Laten we nog een keer spelen.
Let's take a break. | Laten we even pauzeren.
I need some water. | Ik heb wat water nodig.
I'm so tired. | Ik ben zo moe.
I'm sweating a lot. | Ik zweet heel erg.
Can you dribble with your left hand? | Kun je met je linkerhand dribbelen?
Bend your knees when you shoot. | Buig je knieën als je schiet.
Keep your eyes on the basket. | Houd je ogen op de ring.
Follow through with your wrist. | Maak de beweging af met je pols.
Use your fingers, not your palm. | Gebruik je vingers, niet je handpalm.
Practice your free throws. | Oefen je vrije worpen.
Jump higher! | Spring hoger!
Run faster! | Ren sneller!
Help me on defense! | Help me in de verdediging!
Great pass! | Geweldige pass!
Thanks for the pass. | Bedankt voor de pass.
Who's your favorite player? | Wie is je favoriete speler?
I like Stephen Curry. | Ik vind Stephen Curry goed.
He's really tall. | Hij is echt lang.
How tall are you? | Hoe lang ben jij?
Are you on the school team? | Zit jij in het schoolteam?
I want to join the basketball team. | Ik wil bij het basketbalteam.
We have practice after school. | We hebben na school training.
The coach is very strict. | De trainer is heel streng.
Our team has a game on Saturday. | Ons team heeft zaterdag een wedstrijd.
Come and watch our game! | Kom naar onze wedstrijd kijken!
Let's cheer for our team! | Laten we ons team aanmoedigen!
Defense! Defense! | Verdedigen! Verdedigen!
The crowd is so loud. | Het publiek is zo luidruchtig.
Did you watch the game last night? | Heb je gisteravond de wedstrijd gezien?
Who won the game? | Wie heeft de wedstrijd gewonnen?
It was a great game. | Het was een geweldige wedstrijd.
He scored thirty points. | Hij scoorde dertig punten.
I want to watch an NBA game. | Ik wil een NBA-wedstrijd zien.
Do you have tickets? | Heb je kaartjes?
Let's buy jerseys. | Laten we shirts kopen.
My jersey number is 23. | Mijn rugnummer is 23.
These are my new basketball shoes. | Dit zijn mijn nieuwe basketbalschoenen.
Where is the court? | Waar is het veld?
The court is in the park. | Het veld is in het park.
The court is full. Let's wait. | Het veld is bezet. Laten we wachten.
Can we play next? | Mogen wij hierna?
Let's play three-on-three. | Laten we drie tegen drie spelen.
First to 21 wins. | Wie het eerst 21 heeft, wint.
I'm on the bench. | Ik zit op de bank.
Put me in, coach! | Zet me erin, coach!
I hurt my ankle. | Ik heb mijn enkel bezeerd.
Are you okay? Can you walk? | Gaat het? Kun je lopen?
Put some ice on it. | Leg er wat ijs op.
I love basketball. | Ik ben gek op basketbal.
Basketball is my favorite sport. | Basketbal is mijn favoriete sport.
I play every weekend. | Ik speel elk weekend.
Let's shoot some hoops. | Laten we wat op de ring schieten.
Let's practice layups. | Laten we lay-ups oefenen.
Can you dunk? | Kun jij dunken?
I can't dunk yet. | Ik kan nog niet dunken.
Good job, team! | Goed gedaan, team!
High five! | High five!
Same time next week? | Volgende week zelfde tijd?
See you at the court! | Tot op het veld!
I'm getting better at basketball. | Ik word beter in basketbal.
Let's warm up first. | Laten we eerst opwarmen.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("basketball", {
  words: `
layup | de lay-up | Hij rondde af met een makkelijke lay-up.
jump shot | het sprongschot | Ze heeft een soepel sprongschot.
free throw | de vrije worp | Hij scoorde beide vrije worpen.
three-pointer | het driepuntsschot | Ze scoorde een driepunter op de zoemer.
slam dunk | de slam dunk | Het publiek genoot van zijn slam dunk.
rebound | de rebound | Hij pakte tien rebounds.
assist | de assist | Ze had acht assists.
steal | de steal; de onderschepping | Hij onderschepte de bal en scoorde.
block | het blok | Wat een blok!
turnover | het balverlies | Te veel balverlies kostte ons de wedstrijd.
fast break | de snelle aanval; de fastbreak | Ze scoorden uit een snelle aanval.
pick and roll | de pick-and-roll | Ze speelden steeds opnieuw de pick-and-roll.
screen | het scherm; de screen | Zet een scherm voor de schutter.
double-team | dubbel dekken | Ze dekten hun beste speler dubbel.
zone defense | de zoneverdediging | Ze schakelden over op een zoneverdediging.
man-to-man | de mandekking | Wij spelen mandekking.
full-court press | de full-court press | De full-court press dwong balverlies af.
shot clock | de schotklok | De schotklok is 24 seconden.
backcourt | de achterhoede; de guards | Hun guards zijn erg snel.
frontcourt | de voorhoede; de bigs | Ze hebben lange binnenspelers.
paint | de bucket; de zone onder de ring | Hij scoort de meeste punten onder de ring.
three-point line | de driepuntslijn | Ga achter de driepuntslijn staan.
free-throw line | de vrijeworplijn | Ga naar de vrijeworplijn.
baseline | de achterlijn | Hij dreef langs de achterlijn.
sideline | de zijlijn | De trainer schreeuwde vanaf de zijlijn.
half-court | de middenlijn | Hij scoorde vanaf de middenlijn!
point guard | de spelverdeler | De spelverdeler leidt de aanval.
shooting guard | de shooting guard | Onze shooting guard kan echt scoren.
small forward | de small forward | Hij speelt small forward.
power forward | de power forward | De power forward is sterk onder de ring.
center | de center; de pivot | De center is ruim twee meter lang.
sixth man | de zesde man | Hij is de zesde man van het team.
starting lineup | de basisopstelling | Hij staat vanavond in de basisopstelling.
substitute | de invaller | De trainer bracht een invaller in.
foul out | uitgefould worden | Zorg dat je niet vroeg in de wedstrijd uitgefould wordt.
technical foul | de technische fout | Hij kreeg een technische fout voor zijn protest.
flagrant foul | de flagrante fout | Dat was een flagrante fout.
traveling | de loopfout | De scheidsrechter floot voor een loopfout.
double dribble | de dubbele dribbel | Dat is een dubbele dribbel!
goaltending | het goaltending | Het blok werd afgekeurd als goaltending.
charging | de aanvallende fout | Hij kreeg een aanvallende fout.
and-one | de and-one | Hij scoorde en kreeg er een vrije worp bij.
buzzer-beater | het schot op de zoemer | Ze won de wedstrijd met een schot op de zoemer.
overtime | de verlenging | De wedstrijd ging naar de verlenging.
playoffs | de play-offs | Ze haalden de play-offs.
finals | de finale | De finale begint volgende week.
NBA | de NBA | Hij werd gedraft door een NBA-team.
MVP | de MVP | Ze werd uitgeroepen tot MVP.
rookie | de rookie; de nieuweling | De rookie scoorde 20 punten.
all-star | de all-star | Hij werd drie keer geselecteerd voor het All-Star-team.
highlight | de hoogtepunten | Bekijk de hoogtepunten online.
box score | de statistieken | Bekijk de statistieken voor zijn cijfers.
triple-double | de triple-double | Hij noteerde een triple-double.
double-double | de double-double | Ze had een double-double: 20 punten en 12 rebounds.
crossover | de crossover | Met zijn crossover liet hij de verdediger struikelen.
fadeaway | de fadeaway | Hij scoorde een fadeaway.
hook shot | het haakschot | De center scoorde met een haakschot.
alley-oop | de alley-oop | Wat een alley-oop!
bank shot | het bordschot | Hij scoorde via het bord.
airball | de airball | Het publiek scandeerde na de airball.
swish | swish | Swish! Alleen maar netje.
inbound | ingooien | Gooi de bal snel in.
possession | het balbezit | Wij hebben balbezit.
three-on-three | het drie-tegen-drie | Laten we drie tegen drie spelen.
streetball | het streetball | Bij streetball draait alles om stijl.
pickup game | het potje | Ik deed mee met een potje in het park.
shoot hoops | op de ring schieten | Laten we wat op de ring gaan schieten.
defender | de verdediger | Hij passeerde zijn verdediger.
offense | de aanval | Onze aanval was vanavond geweldig.
drive | doorbreken; drijven | Breek door naar de ring!
post up | in de post spelen | Ga in de post staan vlak bij de ring.
box out | uitboxen | Box uit voor de rebound!
backboard | het bord | De bal raakte het bord.
rim | de ring | Het schot stuiterde van de ring.
tip-off | de sprongbal; de aftrap | De sprongbal is om half acht.
jump ball | de sprongbal | De scheidsrechter floot voor een sprongbal.
stats | de statistieken | Bekijk zijn statistieken van dit seizoen.
season | het seizoen | Het seizoen begint in oktober.
league | de competitie | Hij speelt in de Japanse competitie.
draft | de draft | Hij was de eerste keuze in de draft.
contract | het contract | Hij tekende een contract voor vier jaar.
trade | de ruil | Het team deed een grote ruil.
injury report | de blessurelijst | Hij staat op de blessurelijst.
sprained ankle | de verstuikte enkel | Hij ligt eruit met een verstuikte enkel.
comeback | de comeback | Wat een comeback in het vierde kwart!
lead | de voorsprong | We hadden een voorsprong van tien punten.
blowout | de afstraffing | Het werd een afstraffing met 30 punten verschil.
close game | de spannende wedstrijd | Het was tot het einde een spannende wedstrijd.
home court | de thuisvloer | Op hun thuisvloer zijn ze sterk.
road game | de uitwedstrijd | Ze verloren drie uitwedstrijden op rij.
jumper | het sprongschot | Hij scoorde een sprongschot vanaf de elleboog.
elbow | de elleboog | Hij schiet graag vanaf de elleboog.
wing | de vleugel | Ga klaarstaan op de vleugel.
corner | de hoek | Wacht in de hoek op een pass.
pull-up | het pull-upschot | Hij scoorde een pull-up driepunter.
step-back | de step-back | Zijn step-back is moeilijk te verdedigen.
euro step | de eurostep | Ze gebruikte een eurostep om langs hem te komen.
behind-the-back | achter de rug | Hij gaf een pass achter zijn rug langs.
no-look pass | de blinde pass | Wat een blinde pass!
putback | de tip-in; de putback | Hij scoorde uit een putback.
drop the ball | steken laten vallen | Laat bij dit project geen steken vallen.
on the rebound | net na een breuk | Hij gaat met haar uit net na zijn breuk.
a shot in the dark | een slag in de lucht | Mijn antwoord was een slag in de lucht.
take your best shot | je best doen | Ga je gang, doe je best.
nothing but net | raak; precies goed | Haar antwoord was precies raak.
the ball is in your court | de bal ligt bij jou | De bal ligt nu bij jou.
game time | tijd voor de wedstrijd | Het is tijd voor de wedstrijd, allemaal!
ball hog | de egoïstische speler | Wees geen egoïst; speel hem over!
a team effort | een teamprestatie | De overwinning was een teamprestatie.
call a timeout | een time-out nemen | Laten we een time-out nemen en nadenken.
keep your head in the game | bij de les blijven | Blijf bij de les.
from downtown | van ver | Hij scoorde van ver.
in the zone | in de flow | Ze zit vanavond helemaal in de flow.
`,
  phrases: `
Set a screen for me! | Zet een scherm voor me!
Switch! | Wissel!
Box out! | Uitboxen!
Get back in transition! | Terug in de omschakeling!
Push the ball! | Breng de bal snel op!
Run the play! | Speel de aanval!
Swing the ball! | Laat de bal rondgaan!
Look for the open man. | Zoek de vrije man.
Attack the basket. | Val de ring aan.
Don't force the shot. | Forceer het schot niet.
Take the open shot. | Neem het vrije schot.
That's a great look. | Dat is een mooie kans.
He's hot tonight. Keep feeding him. | Hij is vanavond on fire. Blijf hem aanspelen.
Double-team the big man. | Dek de grote man dubbel.
Play zone this possession. | Speel deze aanval zone.
Watch the backdoor cut! | Pas op voor de backdoor!
Who's got number 7? | Wie heeft nummer 7?
I've got him. | Ik heb hem.
Help side! | Helpkant!
Close out on the shooter! | Sluit de schutter af!
Don't foul him on the three. | Fout hem niet bij een driepunter.
Foul him! We need to stop the clock. | Fout hem! We moeten de klok stilzetten.
That was a clean block! | Dat was een zuiver blok!
That's goaltending! | Dat is goaltending!
He traveled! | Hij liep!
That's a charge, not a block! | Dat is een aanvallende fout, geen verdedigende!
He flopped. | Hij liet zich vallen.
The referee missed that call. | De scheidsrechter heeft dat gemist.
He fouled out with three minutes left. | Hij werd drie minuten voor tijd uitgefould.
The coach got a technical foul. | De trainer kreeg een technische fout.
Call a timeout! | Vraag een time-out aan!
We're in the bonus. | We zitten in de bonus.
He hit both free throws. | Hij scoorde beide vrije worpen.
And one! | And one!
What a buzzer-beater! | Wat een schot op de zoemer!
The game is going to overtime. | De wedstrijd gaat naar de verlenging.
They're up by twelve at halftime. | Bij de rust staan ze twaalf punten voor.
We cut the lead to four. | We brachten de achterstand terug tot vier.
They went on a 15-0 run. | Ze maakten een run van 15-0.
It's a one-possession game. | Het verschil is één aanval.
Ice it! | Maak het af!
That was a statement win. | Dat was een overwinning met een statement.
They blew a twenty-point lead. | Ze verspeelden een voorsprong van twintig punten.
What a comeback! | Wat een comeback!
He had a triple-double. | Hij had een triple-double.
She had 30 points and 12 rebounds. | Ze had 30 punten en 12 rebounds.
He's shooting 50 percent from three. | Hij schiet 50 procent achter de driepuntslijn.
He's struggling with his shot. | Zijn schot wil niet vallen.
He's in a slump. | Hij zit in een dip.
He's the best point guard in the league. | Hij is de beste spelverdeler van de competitie.
She runs the offense beautifully. | Ze leidt de aanval prachtig.
He's a great passer. | Hij is een geweldige passer.
He's a lockdown defender. | Hij is een ijzersterke verdediger.
He can play three positions. | Hij kan op drie posities spelen.
He's coming off the bench tonight. | Hij komt vanavond van de bank.
He's in the starting lineup. | Hij staat in de basisopstelling.
He's out with a sprained ankle. | Hij ligt eruit met een verstuikte enkel.
He's questionable for tonight. | Het is onzeker of hij vanavond speelt.
He's a rookie, but he plays like a veteran. | Hij is een rookie, maar hij speelt als een veteraan.
He was the first pick in the draft. | Hij was de eerste keuze in de draft.
They traded him at the deadline. | Ze ruilden hem vlak voor de deadline.
He signed a five-year contract. | Hij tekende een contract voor vijf jaar.
Who do you think will win the title? | Wie denk jij dat de titel wint?
They're the favorites this year. | Zij zijn dit jaar de favorieten.
They'll make the playoffs for sure. | Ze halen zeker de play-offs.
They need home-court advantage. | Ze hebben het thuisvoordeel nodig.
The series is tied 2–2. | De serie staat gelijk op 2-2.
Game 7 is on Sunday. | Wedstrijd 7 is op zondag.
He won Finals MVP. | Hij werd MVP van de finale.
Did you see the highlights? | Heb je de hoogtepunten gezien?
That dunk went viral. | Die dunk ging viraal.
I'm watching the game at a sports bar. | Ik kijk de wedstrijd in een sportcafé.
Let's get tickets for the P. LEAGUE+ game. | Laten we kaartjes halen voor de P. LEAGUE+-wedstrijd.
The atmosphere in the arena was incredible. | De sfeer in de arena was ongelooflijk.
We had courtside seats! | We zaten pal langs het veld!
I've been playing pickup games every Saturday. | Ik speel elke zaterdag potjes.
Winners stay on. | De winnaars blijven staan.
We've got next. | Wij zijn hierna.
Call your own fouls. | Fluit je eigen fouten.
Let's play to 15, win by two. | Laten we tot 15 spelen, met twee punten verschil.
Make it, take it. | Wie scoort, houdt de bal.
I need to work on my left hand. | Ik moet aan mijn linkerhand werken.
My jump shot is getting better. | Mijn sprongschot wordt beter.
Work on your footwork. | Werk aan je voetenwerk.
Don't telegraph your passes. | Verraad je passes niet.
Keep your dribble low. | Dribbel laag.
Protect the ball. | Bescherm de bal.
Communicate on defense. | Communiceer in de verdediging.
Talk on every screen. | Praat bij elk scherm.
Sprint back after a turnover. | Sprint terug na balverlies.
Rebounding is about effort. | Rebounden draait om inzet.
Defense wins championships. | Verdediging wint kampioenschappen.
Play hard on both ends. | Speel hard aan beide kanten.
Leave it all on the court. | Geef alles op het veld.
Keep your head up after a mistake. | Laat je hoofd niet hangen na een fout.
Next play! | Volgende actie!
Great hustle! | Geweldige inzet!
We play as a team. | We spelen als een team.
Ball is life. | Basketbal is mijn leven.
Good game, everyone. Shake hands. | Goed gespeeld, allemaal. Geef elkaar een hand.
`,
});

// ---------- 高級 Advanced ----------
addDutch("basketball", {
  words: `
analytics | de data-analyse | Data-analyse veranderde de manier waarop teams schieten.
true shooting percentage | het true shooting-percentage | Zijn true shooting-percentage is van topniveau.
efficiency rating | de efficiëntiescore | Ze heeft de hoogste efficiëntiescore van de competitie.
plus-minus | de plus-min | Zijn plus-min was vanavond +18.
usage rate | het gebruikspercentage | Een hoog gebruikspercentage betekent dat hij veel schoten neemt.
pace | het tempo | Ze spelen in een hoog tempo.
spacing | de spreiding | Goede spreiding opent ruimte om door te breken.
ball movement | de balcirculatie | Hun balcirculatie zorgt voor vrije schoten.
isolation | de isolatie | Ze leunen te veel op isolaties.
post-up | het postspel | Postspel is zeldzamer in het moderne basketbal.
switch | wisselen | Ze wisselen bij elk scherm.
drop coverage | de drop coverage | Drop coverage geeft pull-upschoten weg.
help defense | de helpverdediging | Hun helpverdediging is altijd op tijd.
closeout | de closeout | Een harde closeout voorkomt de vrije driepunter.
transition defense | de omschakelingsverdediging | Slechte omschakelingsverdediging leverde makkelijke punten op.
load management | het belastingsmanagement | Belastingsmanagement houdt sterren fris voor de play-offs.
salary cap | het salarisplafond | Het salarisplafond beperkt de uitgaven.
luxury tax | de luxebelasting | Het team betaalde een enorme luxebelasting.
max contract | het maximumcontract | Hij tekende een maximumcontract.
rookie scale | de rookieschaal | Contracten volgens de rookieschaal zijn goedkoop voor teams.
draft lottery | de draftloterij | De draftloterij bepaalt de hoogste keuzes.
tanking | het tanken | De competitie wil het tanken stoppen.
free agency | de vrije spelersmarkt | De vrije spelersmarkt opent in juli.
trade deadline | de ruildeadline | Ze sloegen toe voor de ruildeadline.
sign-and-trade | de sign-and-trade | Hij vertrok via een sign-and-trade.
two-way contract | het two-waycontract | Hij heeft een two-waycontract.
G League | de G League | Hij ontwikkelde zich in de G League.
scouting report | het scoutingrapport | Volgens het scoutingrapport kan hij niet naar links.
game plan | het wedstrijdplan | Ons wedstrijdplan was het tempo omlaag te brengen.
adjustments | de aanpassingen | Aanpassingen in de rust wonnen de wedstrijd.
momentum | het momentum | Een grote dunk kan het momentum doen kantelen.
clutch | beslissend onder druk | Hij is beslissend in de slotminuten.
hot hand | de hete hand | Ze had de hete hand in het derde kwart.
home-court advantage | het thuisvoordeel | Thuisvoordeel telt in de play-offs.
dynasty | de dynastie | Dat team was een dynastie.
superteam | het superteam | Drie sterren vormden een superteam.
franchise player | de franchisespeler | Hij is hun franchisespeler.
role player | de rolspeler | Rolspelers winnen kampioenschappen.
glue guy | de verbindende speler | Elk team heeft een verbindende speler nodig.
three-and-D | de three-and-D-speler | Teams waarderen three-and-D-vleugelspelers.
stretch big | de stretch big | Een stretch big trekt de center naar buiten.
positionless basketball | het positieloos basketbal | Positieloos basketbal waardeert veelzijdigheid.
small ball | het small ball | Ze speelden small ball in het vierde kwart.
mid-range | de middellange afstand | Het schot van middellange afstand maakt een comeback.
corner three | de driepunter uit de hoek | De driepunter uit de hoek is de kortste driepunter.
shot selection | de schotkeuze | Een betere schotkeuze zou helpen.
rim protection | de ringbescherming | Hun center biedt ringbescherming van topniveau.
flopping | het schwalbes maken | Op schwalbes staat nu een boete.
officiating | de arbitrage | Fans klaagden over de arbitrage.
coach's challenge | de coach's challenge | Hij gebruikte zijn coach's challenge voor de fout.
ACL tear | de kruisbandscheur | Een kruisbandscheur maakte een einde aan zijn seizoen.
Achilles rupture | de achillespeesscheur | Een achillespeesscheur kan een carrière veranderen.
rotation | de rotatie | Hij valt buiten de play-offrotatie.
minutes restriction | de minutenbeperking | Na zijn blessure heeft hij een minutenbeperking.
player empowerment | de spelersmacht | Spelersmacht verschoof de macht weg van de eigenaren.
trade request | het ruilverzoek | De ster diende een ruilverzoek in.
front office | de clubleiding | De clubleiding bouwde de selectie opnieuw op.
general manager | de general manager | De general manager deed een gedurfde ruil.
roster | de selectie | De selectie telt vijftien spelers.
rebuild | de wederopbouw | Het team zit in een wederopbouw.
cap space | de salarisruimte | Ze hebben salarisruimte voor een ster.
draft pick | de draftkeuze | Ze ruilden twee eersteronde-keuzes voor hem, en elke draftkeuze telt.
lottery pick | de loterijkeuze | Hij was een loterijkeuze.
undrafted | ongedraft | Hij werd niet gedraft maar werd toch een all-star.
international player | de internationale speler | Internationale spelers winnen nu MVP-titels.
naturalized player | de genaturaliseerde speler | Veel Aziatische competities zetten een genaturaliseerde speler in.
import player | de buitenlandse speler | Elk team mag twee buitenlandse spelers opstellen.
P. LEAGUE+ | de P. LEAGUE+ | Wedstrijden van de P. LEAGUE+ zijn populair in Taiwan.
FIBA | de FIBA | De FIBA-regels verschillen iets van de NBA-regels.
Olympic qualifier | het olympisch kwalificatietoernooi | Taiwan speelde in een olympisch kwalificatietoernooi.
national team | het nationale team | Hij werd opgeroepen voor het nationale team.
zone offense | de aanval tegen de zone | Hun aanval tegen de zone liet de bal goed rondgaan.
motion offense | de motion offense | Een motion offense houdt iedereen betrokken.
triangle offense | de triangle offense | De triangle offense won veel titels.
hack-a-Shaq | de hack-a-Shaq | Hack-a-Shaq richt zich op slechte vrijeworpschutters.
intentional foul | de opzettelijke fout | Ze maakten een opzettelijke fout om de klok stil te zetten.
free-throw percentage | het vrijeworppercentage | Zijn vrijeworppercentage is maar 55.
effective field goal percentage | het effectieve velddoelpercentage | Het effectieve velddoelpercentage weegt driepunters zwaarder.
net rating | de netto rating | Hun netto rating is de beste van de competitie.
defensive rating | de verdedigende rating | Ze hebben de beste verdedigende rating van de competitie.
win shares | de win shares | Win shares schatten de waarde van een speler.
tracking data | de trackingdata | Trackingdata meten snelheid en afstand.
player development | de spelersontwikkeling | Hun programma voor spelersontwikkeling is uitstekend.
skills coach | de skillstrainer | Hij nam in de zomer een skillstrainer in dienst.
sports science | de sportwetenschap | Sportwetenschap vermindert blessures.
recovery protocol | het herstelprotocol | Het herstelprotocol omvat koude baden.
back-to-back | de back-to-back | Sterren rusten vaak bij een back-to-back.
road trip | de uitreeks | Een lange uitreeks put teams uit.
sellout | de uitverkochte zaal | De arena was uitverkocht.
broadcast rights | de uitzendrechten | Uitzendrechten financieren de competitie.
sneaker deal | het schoenencontract | Hij tekende een enorm schoenencontract.
legacy | de nalatenschap | Een titel zou zijn nalatenschap bezegelen.
GOAT debate | de discussie over de beste aller tijden | De discussie over de beste aller tijden houdt nooit op.
pick-and-pop | de pick-and-pop | De pick-and-pop zet de grote man vrij.
horns set | de horns-opstelling | Ze openden met een horns-opstelling.
dribble handoff | de dribble-handoff | De dribble-handoff zette de schutter vrij.
weak side | de zwakke kant | Hulp komt van de zwakke kant.
strong side | de sterke kant | Overbelast de sterke kant.
hedge | hedgen | De grote man hedgede bij het scherm.
ICE | de ICE-verdediging | Ze spelen ICE bij elke pick-and-roll aan de zijkant.
a game changer | een gamechanger | Die ruil was een gamechanger.
bring your A game | je beste spel laten zien | Laat vanavond je beste spel zien.
take it to the hoop | doorbreken naar de ring | Aarzel niet; breek door naar de ring.
on fire | on fire; heet | Hij is on fire achter de driepuntslijn.
set the tone | de toon zetten | Onze verdediging zette de toon.
throw up a brick | een baksteen gooien | Gooi aan het einde geen baksteen.
a whole new ball game | een heel ander verhaal | De play-offs zijn een heel ander verhaal.
fake out | op het verkeerde been zetten | Probeer de verdediger op het verkeerde been te zetten.
dish out | uitdelen | Hij kan tien assists per wedstrijd uitdelen.
crunch time | de beslissende fase | Nu is het de beslissende fase.
step up | opstaan; verantwoordelijkheid nemen | Iemand moet opstaan.
run and gun | de run-and-gun | Ze spelen een run-and-gun-stijl.
leave it all on the court | alles geven op het veld | Geef vanavond alles op het veld.
`,
  phrases: `
Analytics pushed teams toward threes and shots at the rim. | Data-analyse duwde teams richting driepunters en schoten bij de ring.
The mid-range jumper has become the least efficient shot. | Het sprongschot van middellange afstand is het minst efficiënte schot geworden.
Spacing is the foundation of the modern offense. | Spreiding is de basis van de moderne aanval.
Ball movement creates better shots than isolation. | Balcirculatie levert betere schoten op dan isolatie.
They rely too heavily on isolation in crunch time. | In de beslissende fase leunen ze te veel op isolaties.
Their offense stagnates when the star sits. | Hun aanval stokt als de ster op de bank zit.
The pick-and-roll is the most common action in basketball. | De pick-and-roll is de meest gebruikte actie in het basketbal.
They switch everything, which kills ball-screen actions. | Ze wisselen alles, waardoor balschermen niets opleveren.
Drop coverage invites pull-up threes. | Drop coverage nodigt uit tot pull-up driepunters.
Their help defense rotates on a string. | Hun helpverdediging draait als één geheel.
The weak-side defender was late to rotate. | De verdediger aan de zwakke kant draaide te laat door.
Transition defense was the difference tonight. | De omschakelingsverdediging maakte vanavond het verschil.
They got killed on the offensive glass. | Ze werden afgemaakt op de aanvallende rebounds.
Turnovers led to easy points the other way. | Balverlies leverde aan de andere kant makkelijke punten op.
Their net rating is the best in the league. | Hun netto rating is de beste van de competitie.
His true shooting percentage is elite for a guard. | Zijn true shooting-percentage is van topniveau voor een guard.
Plus-minus can be misleading over small samples. | Plus-min kan bij kleine steekproeven misleidend zijn.
Usage rate shows how much of the offense runs through him. | Het gebruikspercentage laat zien hoeveel van de aanval via hem loopt.
Tracking data measures distance run and speed. | Trackingdata meten de gelopen afstand en de snelheid.
Positionless basketball values versatility over size. | Positieloos basketbal waardeert veelzijdigheid boven lengte.
Three-and-D wings are among the most valuable role players. | Three-and-D-vleugelspelers behoren tot de waardevolste rolspelers.
A stretch big pulls the opposing center away from the rim. | Een stretch big trekt de tegenstander z'n center weg van de ring.
Rim protection is still essential, even in a small-ball era. | Ringbescherming blijft essentieel, zelfs in het tijdperk van small ball.
They went small to speed up the pace. | Ze speelden met een kleine opstelling om het tempo op te voeren.
The coach made great halftime adjustments. | De trainer deed in de rust uitstekende aanpassingen.
The game plan was to make him a passer. | Het wedstrijdplan was hem te dwingen te passen.
They used a hack-a-Shaq strategy late in the game. | Ze gebruikten laat in de wedstrijd een hack-a-Shaq-strategie.
Load management keeps stars healthy for the playoffs. | Belastingsmanagement houdt sterren gezond voor de play-offs.
Fans hate it when stars rest on national TV. | Fans haten het als sterren rusten tijdens een landelijke uitzending.
The league introduced a minimum games rule for awards. | De competitie voerde een minimumaantal wedstrijden in voor prijzen.
Back-to-backs are brutal on older players. | Back-to-backs zijn slopend voor oudere spelers.
An ACL tear can cost a player a full season. | Een kruisbandscheur kan een speler een heel seizoen kosten.
Sports science has extended careers well into the late thirties. | De sportwetenschap heeft carrières verlengd tot ver in de dertig.
The salary cap is meant to keep the league competitive. | Het salarisplafond moet de competitie spannend houden.
Paying the luxury tax shows the owner is committed to winning. | Luxebelasting betalen laat zien dat de eigenaar wil winnen.
The new collective bargaining agreement punishes high spenders. | De nieuwe cao straft teams die veel uitgeven.
They have the cap space to sign a max player. | Ze hebben de salarisruimte om een speler met een maximumcontract te halen.
He turned down a max extension to test free agency. | Hij sloeg een maximale verlenging af om de vrije markt te verkennen.
The trade sent three first-round picks for one star. | Bij de ruil gingen drie eersteronde-keuzes weg voor één ster.
The front office is committed to a full rebuild. | De clubleiding kiest voor een volledige wederopbouw.
Tanking for the top pick hurts the league's integrity. | Tanken voor de hoogste keuze schaadt de integriteit van de competitie.
The draft lottery was reformed to discourage tanking. | De draftloterij werd hervormd om tanken te ontmoedigen.
He went undrafted and worked his way up through the G League. | Hij werd niet gedraft en werkte zich op via de G League.
Player development is a competitive advantage. | Spelersontwikkeling is een concurrentievoordeel.
Scouting has gone global. | Scouting is wereldwijd geworden.
International players now dominate the MVP voting. | Internationale spelers domineren nu de MVP-verkiezing.
FIBA basketball is more physical and team-oriented. | FIBA-basketbal is fysieker en meer teamgericht.
Taiwan's league uses naturalized and import players. | De Taiwanese competitie zet genaturaliseerde en buitenlandse spelers in.
Professional basketball in Taiwan has gone through several reorganizations. | Het profbasketbal in Taiwan heeft meerdere reorganisaties doorgemaakt.
Many Taiwanese fans follow both local leagues and the NBA. | Veel Taiwanese fans volgen zowel de lokale competities als de NBA.
The national team struggles against taller opponents. | Het nationale team heeft het moeilijk tegen langere tegenstanders.
Height isn't everything, but it's hard to coach. | Lengte is niet alles, maar het is moeilijk aan te leren.
The hot-hand debate pits statisticians against players. | De discussie over de hete hand zet statistici tegenover spelers.
Momentum is real, at least in the players' minds. | Momentum bestaat echt, in elk geval in het hoofd van de spelers.
Clutch performances define a player's legacy. | Prestaties onder druk bepalen de nalatenschap van een speler.
Championships are the currency of greatness. | Kampioenschappen zijn de maatstaf voor grootheid.
Superteams have made the league less competitive. | Superteams hebben de competitie minder spannend gemaakt.
Player empowerment shifted power away from owners. | Spelersmacht verschoof de macht weg van de eigenaren.
Trade requests have become a negotiating tactic. | Ruilverzoeken zijn een onderhandelingstactiek geworden.
Role players often decide playoff series. | Rolspelers beslissen vaak play-offseries.
Every contender needs a reliable glue guy. | Elke titelkandidaat heeft een betrouwbare verbindende speler nodig.
His defensive versatility doesn't show up in the box score. | Zijn verdedigende veelzijdigheid zie je niet terug in de statistieken.
Advanced stats can't fully capture leadership. | Geavanceerde statistieken kunnen leiderschap niet volledig vangen.
Officiating has become a constant source of controversy. | De arbitrage is een constante bron van controverse geworden.
The coach's challenge overturned a crucial call. | De coach's challenge draaide een cruciale beslissing terug.
Replay reviews slow the game down. | Videobeoordelingen vertragen het spel.
Flopping penalties haven't stopped players from embellishing contact. | Straffen voor schwalbes hebben spelers niet weerhouden contact te overdrijven.
The rules increasingly favor the offense. | De regels bevoordelen steeds meer de aanval.
The three-point revolution changed how kids learn the game. | De driepuntsrevolutie veranderde hoe kinderen het spel leren.
Youth coaches worry that fundamentals are being neglected. | Jeugdtrainers vrezen dat de basisvaardigheden verwaarloosd worden.
AAU basketball is criticized for prioritizing games over practice. | AAU-basketbal krijgt kritiek omdat wedstrijden voorrang krijgen op training.
Streetball culture shaped the game's style and fashion. | De streetballcultuur vormde de stijl en de mode van het spel.
Sneaker deals can be worth more than playing contracts. | Schoenencontracten kunnen meer waard zijn dan spelerscontracten.
Broadcast rights deals fund the league's growth. | Deals over uitzendrechten financieren de groei van de competitie.
Streaming is changing how fans watch games. | Streaming verandert hoe fans wedstrijden kijken.
Highlights on social media have replaced full games for many fans. | Voor veel fans hebben samenvattingen op sociale media hele wedstrijden vervangen.
The GOAT debate says more about fans than players. | De discussie over de beste aller tijden zegt meer over de fans dan over de spelers.
Comparing eras is almost impossible. | Tijdperken vergelijken is bijna onmogelijk.
The pace of play is far faster than in the nineties. | Het speeltempo ligt veel hoger dan in de jaren negentig.
Teams now take more threes in a game than whole teams did in a season decades ago. | Teams nemen nu in één wedstrijd meer driepunters dan hele teams decennia geleden in een seizoen.
Women's basketball is attracting record audiences. | Vrouwenbasketbal trekt recordaantallen kijkers.
The WNBA's growth has been driven by star rookies. | De groei van de WNBA wordt aangedreven door sterke rookies.
Pay equity in basketball is still a long way off. | Gelijke beloning in het basketbal is nog ver weg.
Mental health is now openly discussed by star players. | Sterspelers praten nu openlijk over mentale gezondheid.
The pressure of being a franchise player is enormous. | De druk om franchisespeler te zijn is enorm.
Chemistry can't be bought in free agency. | Teamgeest kun je niet kopen op de transfermarkt.
Continuity is underrated in team building. | Continuïteit wordt onderschat bij het bouwen van een team.
Good organizations build a culture that outlasts any one player. | Goede organisaties bouwen een cultuur die langer meegaat dan welke speler ook.
Coaching is as much about managing egos as drawing up plays. | Coachen draait net zo goed om ego's managen als om spelsystemen tekenen.
The best teams share the ball and defend as a unit. | De beste teams delen de bal en verdedigen als één geheel.
Basketball is a game of runs. | Basketbal is een spel van runs.
The game is won in the margins: rebounds, turnovers and free throws. | De wedstrijd wordt gewonnen in de details: rebounds, balverlies en vrije worpen.
Stars win games, but teams win championships. | Sterren winnen wedstrijden, maar teams winnen kampioenschappen.
The ball doesn't lie. | De bal liegt niet.
Basketball is the ultimate team sport. | Basketbal is de ultieme teamsport.
At its best, basketball looks like jazz. | Op zijn best lijkt basketbal op jazz.
The pick-and-pop punishes teams that drop their big man. | De pick-and-pop straft teams die hun grote man laten zakken.
A horns set gives the ball handler options on both sides. | Een horns-opstelling geeft de balbezitter opties aan beide kanten.
They ICE side pick-and-rolls to keep the ball out of the middle. | Ze spelen ICE bij pick-and-rolls aan de zijkant om de bal uit het midden te houden.
The weak side has to be ready to help at all times. | De zwakke kant moet altijd klaarstaan om te helpen.
`,
});
