// 荷蘭文對照（Nederlands）：統計與工程估算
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
addDutch("stats", {
  words: `
number | het getal | Schrijf hier het getal.
about | ongeveer | Het is ongeveer tien meter lang.
around | rond; ongeveer | Het kost rond de 500 dollar.
roughly | grofweg | Grofweg de helft van ons is het ermee eens.
almost | bijna | We zitten bijna op 100.
exactly | precies | Het is precies twee meter.
total | het totaal | Wat is het totaal?
average | het gemiddelde | Het gemiddelde is 75.
half | de helft | De helft van de leerlingen is geslaagd.
quarter | het kwart | Een kwart van het geld is weg.
percent | het procent | Tien procent van de mensen zei nee.
double | verdubbelen | De verkoop is dit jaar verdubbeld.
triple | verdrievoudigen | De prijs is verdrievoudigd.
increase | stijgen | De prijzen zijn vorig jaar gestegen.
decrease | dalen | Het aantal is gedaald.
go up | omhooggaan | De prijzen gaan elk jaar omhoog.
go down | dalen | De temperatuur daalt vannacht.
more than | meer dan | Er kwamen meer dan 100 mensen.
less than | minder dan | Het is minder dan vijf kilo.
count | tellen | Laten we de dozen tellen.
measure | meten | Meet de tafel.
weight | het gewicht | Wat is het gewicht van de doos?
length | de lengte | Controleer de lengte.
width | de breedte | Wat is de breedte van de deur?
height | de hoogte | De hoogte is drie meter.
size | de grootte; de maat | Hoe groot is het?
meter | de meter | De kamer is vier meter breed.
centimeter | de centimeter | Het is 30 centimeter lang.
kilogram | de kilogram | Het weegt twee kilo.
liter | de liter | De tank kan 50 liter bevatten.
chart | de grafiek | Kijk naar deze grafiek.
graph | de grafiek | De grafiek gaat omhoog.
table | de tabel | De gegevens staan in de tabel.
data | de gegevens; de data | We hebben meer gegevens nodig.
result | het resultaat | Hier zijn de resultaten.
survey | de enquête | We hebben een enquête gehouden.
guess | de gok | Het is maar een gok.
estimate | schatten | Kun je de kosten schatten?
rough | ruw; grof | Het is een ruw getal.
close | dichtbij | Dat komt dicht genoeg in de buurt.
add | optellen | Tel deze getallen op.
subtract | aftrekken | Trek 20 af van 100.
multiply | vermenigvuldigen | Vermenigvuldig het met drie.
divide | delen | Deel het door vier.
plus | plus | Twee plus twee is vier.
minus | min | Tien min drie is zeven.
times | keer | Drie keer vier is twaalf.
equal | is gelijk aan | Vijf plus vijf is tien.
calculator | de rekenmachine | Gebruik een rekenmachine.
math | de wiskunde | Ik ben niet goed in wiskunde.
cost | de kosten | Wat zijn de kosten?
price | de prijs | De prijs is gestegen.
budget | het budget | We hebben een klein budget.
hour | het uur | Het duurt ongeveer twee uur.
week | de week | We hebben ongeveer een week nodig.
fast | snel | Deze machine is snel.
slow | traag | De computer is traag.
big | groot | Dat is een groot getal.
small | klein | Het verschil is klein.
high | hoog | De temperatuur is hoog.
low | laag | De score is laag.
top | de top | Ons team staat bovenaan.
most | de meeste | De meeste mensen zeiden ja.
least | het minst | Wie heeft het minst uitgegeven?
same | hetzelfde | De getallen zijn hetzelfde.
different | verschillend | De resultaten zijn verschillend.
change | de verandering | Er is een grote verandering.
line | de lijn | Trek een lijn.
point | het punt | Elk punt is één persoon.
bar | de staaf | De blauwe staaf is dit jaar.
pie chart | het cirkeldiagram | Kijk naar het cirkeldiagram.
score | de score | Mijn score was 85.
test | testen | Laten we het testen.
check | controleren | Controleer de getallen nog eens.
mistake | de fout | Hier zit een fout.
correct | juist | Klopt dit?
wrong | fout | Dit getal klopt niet.
machine | de machine | De machine is kapot.
engine | de motor | De motor is te heet.
engineer | de ingenieur | Mijn zus is ingenieur.
build | bouwen | Ze bouwen bruggen.
bridge | de brug | De brug is 500 meter lang.
design | het ontwerp | Ik vind dit ontwerp mooi.
drawing | de tekening | Kijk naar de tekening.
model | het model; de maquette | We hebben een kleine maquette gemaakt.
part | het onderdeel | Dit onderdeel is kapot.
tool | het gereedschap | Gebruik het juiste gereedschap.
power | het vermogen; de stroom | De machine verbruikt veel stroom.
heat | de warmte | De motor produceert veel warmte.
speed | de snelheid | Wat is de snelheid?
strong | sterk | Dit staal is erg sterk.
material | het materiaal | Van welk materiaal is het?
steel | het staal | Het frame is van staal.
temperature | de temperatuur | Controleer de temperatuur.
fix | repareren | Kun je het repareren?
record | noteren | Noteer de getallen.
plan | het plan | Wat is het plan?
safe | veilig | Is het veilig?
minute | de minuut | Het duurt tien minuten.
million | het miljoen | Hier wonen vijf miljoen mensen.
`,
  phrases: `
How much is it, roughly? | Hoeveel is het ongeveer?
About how long will it take? | Hoe lang duurt het ongeveer?
It's about two hours. | Het is ongeveer twee uur.
It's around 500 dollars. | Het is rond de 500 dollar.
It's more or less the same. | Het is min of meer hetzelfde.
That's close enough. | Dat is dicht genoeg.
I'm not sure. It's just a guess. | Ik weet het niet zeker. Het is maar een gok.
Can you guess the number? | Kun je het getal raden?
What's the total? | Wat is het totaal?
Let's add it up. | Laten we het optellen.
Can you check my math? | Kun je mijn berekening controleren?
I think there's a mistake. | Ik denk dat er een fout in zit.
Let me count again. | Ik tel het nog eens.
Is that number correct? | Klopt dat getal?
The numbers are the same. | De getallen zijn hetzelfde.
The numbers are very different. | De getallen verschillen sterk.
What's the average? | Wat is het gemiddelde?
Half of the people said yes. | De helft van de mensen zei ja.
Most people like it. | De meeste mensen vinden het leuk.
Only a few people said no. | Maar een paar mensen zeiden nee.
Ten percent of the students are absent. | Tien procent van de leerlingen is afwezig.
Sales went up this month. | De verkoop is deze maand gestegen.
The price went down. | De prijs is gedaald.
It doubled in one year. | Het is in één jaar verdubbeld.
It's twice as big. | Het is twee keer zo groot.
It's half the size. | Het is half zo groot.
Look at this chart. | Kijk naar deze grafiek.
The blue line is this year. | De blauwe lijn is dit jaar.
The red bar is the highest. | De rode staaf is het hoogst.
This number is too high. | Dit getal is te hoog.
This number is too low. | Dit getal is te laag.
Write it down in the table. | Schrijf het op in de tabel.
Let's do a short survey. | Laten we een korte enquête houden.
How many people answered? | Hoeveel mensen hebben geantwoord?
More than 200 people answered. | Meer dan 200 mensen hebben geantwoord.
Can you measure it? | Kun je het meten?
How long is it? | Hoe lang is het?
How wide is the door? | Hoe breed is de deur?
How tall is the building? | Hoe hoog is het gebouw?
How heavy is the box? | Hoe zwaar is de doos?
It's about ten kilos. | Het is ongeveer tien kilo.
It's three meters long. | Het is drie meter lang.
It's 30 centimeters wide. | Het is 30 centimeter breed.
Use a ruler. | Gebruik een liniaal.
Use a tape measure. | Gebruik een rolmaat.
Use a calculator. | Gebruik een rekenmachine.
Two plus three is five. | Twee plus drie is vijf.
Ten minus four is six. | Tien min vier is zes.
Three times five is fifteen. | Drie keer vijf is vijftien.
Twelve divided by four is three. | Twaalf gedeeld door vier is drie.
Round it to the nearest ten. | Rond het af op het dichtstbijzijnde tiental.
It's almost 100. | Het is bijna 100.
It's exactly 50. | Het is precies 50.
It's a little more than that. | Het is iets meer dan dat.
It's a little less than that. | Het is iets minder dan dat.
How much does it cost? | Hoeveel kost het?
Is it in our budget? | Past het binnen ons budget?
It's too expensive. | Het is te duur.
We need more data. | We hebben meer gegevens nodig.
Here are the results. | Hier zijn de resultaten.
What does this number mean? | Wat betekent dit getal?
I'm an engineer. | Ik ben ingenieur.
I work in a factory. | Ik werk in een fabriek.
I design machines. | Ik ontwerp machines.
I build bridges. | Ik bouw bruggen.
Look at the drawing. | Kijk naar de tekening.
This part is broken. | Dit onderdeel is kapot.
Can you fix the machine? | Kun je de machine repareren?
The machine is too hot. | De machine is te heet.
Turn off the power. | Zet de stroom uit.
Check the temperature. | Controleer de temperatuur.
It's running too fast. | Hij draait te snel.
It's running too slow. | Hij draait te langzaam.
Is it safe to use? | Is het veilig om te gebruiken?
Let's test it first. | Laten we het eerst testen.
It works! | Het werkt!
It doesn't work. | Het werkt niet.
Let's try again. | Laten we het opnieuw proberen.
What material is this? | Wat voor materiaal is dit?
It's made of steel. | Het is gemaakt van staal.
It's very strong. | Het is erg sterk.
We made a small model. | We hebben een kleine maquette gemaakt.
Use the right tool. | Gebruik het juiste gereedschap.
Record the numbers every hour. | Noteer de getallen elk uur.
Let's make a plan. | Laten we een plan maken.
How many do we need? | Hoeveel hebben we nodig?
We need about fifty. | We hebben er ongeveer vijftig nodig.
That's a big number! | Dat is een groot getal!
That's not much. | Dat is niet veel.
Give me a rough number. | Geef me een ruw getal.
Just give me a ballpark. | Geef me gewoon een schatting.
I don't need the exact number. | Ik heb het exacte getal niet nodig.
About how many people will come? | Hoeveel mensen komen er ongeveer?
Maybe 30 or 40. | Misschien 30 of 40.
It's between 10 and 20. | Het ligt tussen de 10 en 20.
That sounds about right. | Dat klinkt ongeveer goed.
That seems too high. | Dat lijkt te hoog.
Let's check it again. | Laten we het nog eens controleren.
Numbers don't lie. | Cijfers liegen niet.
Let's look at the data. | Laten we naar de gegevens kijken.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("stats", {
  words: `
ballpark figure | de grove schatting | Kun je een grove schatting geven van de totale kosten?
in the ballpark | in de buurt | Je gok zit in de buurt.
rough estimate | de ruwe schatting | Dit is maar een ruwe schatting.
back-of-the-envelope | snel uit het hoofd | Laten we een snelle berekening op een bierviltje maken.
round up | naar boven afronden | Rond naar boven af op het dichtstbijzijnde honderdtal.
round down | naar beneden afronden | Rond naar beneden af op het dichtstbijzijnde tiental.
approximately | ongeveer | Het is ongeveer 3,5 meter.
give or take | plus of min | Het is 50 kilo, plus of min.
order of magnitude | de orde van grootte | Dat is een orde van grootte groter.
range | het bereik | Het bereik is 10 tot 20.
mean | het gemiddelde | Het gemiddelde is 42.
median | de mediaan | Het mediane inkomen is lager dan het gemiddelde.
mode | de modus | De modus is de meest voorkomende waarde.
percentage | het percentage | Welk percentage van de gebruikers is nieuw?
percentage point | het procentpunt | Het steeg met twee procentpunten.
ratio | de verhouding | De verhouding is drie op één.
proportion | het aandeel | Een groot deel van het budget gaat naar personeel.
rate | het percentage; de mate | Het uitvalpercentage is laag.
trend | de trend | De trend gaat omhoog.
peak | een piek bereiken | De verkoop piekt in december.
fluctuate | schommelen | Prijzen schommelen sterk.
steady | gestaag | De groei is gestaag geweest.
sharp | scherp | Er was een scherpe daling.
gradual | geleidelijk | We zagen een geleidelijke stijging.
significant | significant | Het verschil is significant.
sample | de steekproef | We hebben een grotere steekproef nodig.
sample size | de steekproefgrootte | De steekproefgrootte is te klein.
population | de populatie | De steekproef moet de populatie vertegenwoordigen.
random | willekeurig | Kies mensen willekeurig.
respondent | de respondent | De meeste respondenten waren het ermee eens.
questionnaire | de vragenlijst | Vul alstublieft de vragenlijst in.
dataset | de dataset | De dataset heeft 10.000 rijen.
spreadsheet | de spreadsheet | Zet de gegevens in een spreadsheet.
column | de kolom | Voeg een nieuwe kolom toe.
row | de rij | Elke rij is één klant.
outlier | de uitschieter | Dat punt is een uitschieter.
accurate | nauwkeurig; juist | Zijn de gegevens juist?
precise | precies | We hebben een precieze meting nodig.
error | de fout | Er zit een kleine fout in.
margin of error | de foutmarge | De foutmarge is 3%.
tolerance | de tolerantie | De tolerantie is plus of min 0,1 millimeter.
specification | de specificatie | Controleer de specificatie.
spec | de spec | Het voldoet aan de spec.
dimension | de afmeting | Zet de afmetingen op de tekening.
diameter | de diameter | De buis heeft een diameter van 5 centimeter.
radius | de straal | De straal is de helft van de diameter.
volume | het volume | Wat is het volume van de tank?
area | de oppervlakte | De oppervlakte is 30 vierkante meter.
square meter | de vierkante meter | Het kantoor is 200 vierkante meter.
capacity | de capaciteit | De fabriek draait op volle capaciteit.
load | de belasting | De brug kan een zware belasting aan.
pressure | de druk | De druk is te hoog.
voltage | de spanning | Controleer de spanning.
current | de stroom | De stroom is 2 ampère.
resistance | de weerstand | Meet de weerstand.
power consumption | het stroomverbruik | Het stroomverbruik is te hoog.
efficiency | de efficiëntie | We hebben de efficiëntie verbeterd.
output | de productie; de output | De productie is 500 stuks per dag.
input | de invoer | Voer de invoerwaarden in.
prototype | het prototype | We hebben een prototype gebouwd.
test run | de proefdraai | Laten we een proefdraai doen.
trial and error | met vallen en opstaan | We hebben het met vallen en opstaan gevonden.
troubleshoot | storingen opsporen | Kun je me helpen de storing op te sporen?
root cause | de grondoorzaak | We moeten de grondoorzaak vinden.
defect | het defect | Het percentage defecten is te hoog.
quality control | de kwaliteitscontrole | Bij de kwaliteitscontrole wordt elk onderdeel gecontroleerd.
yield | de opbrengst; de yield | De opbrengst is 95%.
throughput | de doorvoer | We hebben een hogere doorvoer nodig.
bottleneck | het knelpunt | Het testen is het knelpunt.
lead time | de levertijd | De levertijd is zes weken.
milestone | de mijlpaal | We hebben de eerste mijlpaal gehaald.
feasible | haalbaar | Is dit plan haalbaar?
feasibility study | de haalbaarheidsstudie | We hebben een haalbaarheidsstudie gedaan.
assumption | de aanname | Wat zijn je aannames?
parameter | de parameter | Verander deze parameter.
variable | de variabele | Er zijn te veel variabelen.
constant | constant | Houd de temperatuur constant.
formula | de formule | Gebruik deze formule.
calculate | berekenen | Bereken de totale belasting.
convert | omrekenen | Reken inches om naar centimeters.
unit | de eenheid | In welke eenheid is dit?
metric | metrisch | We gebruiken metrische eenheden.
imperial | Brits; imperiaal | De tekening is in Britse eenheden.
safety factor | de veiligheidsfactor | Gebruik een veiligheidsfactor van twee.
overestimate | overschatten | Overschat de vraag niet.
underestimate | onderschatten | We hebben de kosten onderschat.
on average | gemiddeld | Gemiddeld duurt het drie dagen.
per | per | Het kost 20 dollar per stuk.
annual | jaarlijks | De jaarlijkse groei was 5%.
monthly | maandelijks | Hier zijn de maandcijfers.
figure | het cijfer | De cijfers zien er goed uit.
digit | het cijfer | Het is een getal van zes cijfers.
decimal point | de decimale komma | Verschuif de komma één plaats.
fraction | de breuk | Schrijf het als een breuk.
axis | de as | De tijd staat op de x-as.
label | het label | Geef elke lijn een label.
legend | de legenda | Kijk naar de legenda.
scale | de schaal | De schaal begint bij nul.
breakdown | de uitsplitsing | Mag ik de uitsplitsing van de kosten zien?
estimation | het schatten | Snel kunnen schatten is een nuttige vaardigheid voor ingenieurs.
directly proportional to | recht evenredig met | De totale kosten zijn recht evenredig met het aantal gekochte artikelen.
inversely proportional to | omgekeerd evenredig met | De tijd die nodig is om het werk af te maken, is omgekeerd evenredig met het aantal werknemers.
the more | hoe meer | Hoe meer je leest, hoe sneller je wordt.
`,
  phrases: `
Can you give me a ballpark figure for the total cost? | Kun je een grove schatting geven van de totale kosten?
I just need a ballpark for now. | Voorlopig heb ik alleen een grove schatting nodig.
Your estimate is in the ballpark. | Je schatting zit in de buurt.
That's not even in the ballpark. | Dat zit er niet eens in de buurt.
Off the top of my head, it's about 10,000. | Uit mijn hoofd is het ongeveer 10.000.
It's just a rough estimate. | Het is maar een ruwe schatting.
Let's do a back-of-the-envelope calculation. | Laten we een snelle berekening op een bierviltje maken.
It's 50 kilos, give or take. | Het is 50 kilo, plus of min.
It's somewhere between 3 and 5 million. | Het ligt ergens tussen 3 en 5 miljoen.
Let's round it up to 100. | Laten we het naar boven afronden op 100.
I rounded it down to keep it simple. | Ik heb het naar beneden afgerond om het simpel te houden.
We're talking about an order of magnitude difference. | We hebben het over een verschil van een orde van grootte.
The mean is higher than the median because of a few big values. | Het gemiddelde is hoger dan de mediaan door een paar grote waarden.
The median is a better measure here. | De mediaan is hier een betere maatstaf.
What percentage of customers came back? | Welk percentage van de klanten kwam terug?
It went up by two percentage points, not two percent. | Het steeg met twee procentpunten, niet met twee procent.
The ratio of men to women is about one to one. | De verhouding mannen tot vrouwen is ongeveer één op één.
The failure rate is under one percent. | Het uitvalpercentage is minder dan één procent.
Sales peaked in December and dropped in January. | De verkoop piekte in december en daalde in januari.
Prices have fluctuated a lot this year. | De prijzen zijn dit jaar sterk geschommeld.
There was a sharp increase in March. | In maart was er een scherpe stijging.
We've seen steady growth for five years. | We zien al vijf jaar gestage groei.
The overall trend is going down. | De algemene trend is dalend.
Is the difference significant? | Is het verschil significant?
The sample size is too small to say. | De steekproef is te klein om dat te zeggen.
We surveyed 500 respondents. | We hebben 500 respondenten ondervraagd.
Choose the participants at random. | Kies de deelnemers willekeurig.
Put the raw data in a spreadsheet. | Zet de ruwe gegevens in een spreadsheet.
Each row is one customer, and each column is one question. | Elke rij is één klant en elke kolom is één vraag.
That point looks like an outlier. | Dat punt lijkt een uitschieter.
Should we remove the outliers? | Moeten we de uitschieters verwijderen?
The margin of error is plus or minus three percent. | De foutmarge is plus of min drie procent.
How accurate is this measurement? | Hoe nauwkeurig is deze meting?
We need a more precise number. | We hebben een preciezer getal nodig.
What's the tolerance on this part? | Wat is de tolerantie van dit onderdeel?
It's within tolerance. | Het valt binnen de tolerantie.
It's out of spec. | Het valt buiten de specificatie.
Does it meet the specification? | Voldoet het aan de specificatie?
Please check the dimensions on the drawing. | Controleer alstublieft de afmetingen op de tekening.
What's the diameter of the pipe? | Wat is de diameter van de buis?
What's the volume of the tank? | Wat is het volume van de tank?
The factory is running at full capacity. | De fabriek draait op volle capaciteit.
What's the maximum load? | Wat is de maximale belasting?
The pressure is above the limit. | De druk ligt boven de grens.
Check the voltage and the current. | Controleer de spanning en de stroom.
Power consumption went down by 10%. | Het stroomverbruik daalde met 10%.
We improved the efficiency of the motor. | We hebben het rendement van de motor verbeterd.
The daily output is about 500 units. | De dagproductie is ongeveer 500 stuks.
We're building a prototype. | We bouwen een prototype.
Let's do a test run before launch. | Laten we vóór de lancering een proefdraai doen.
We solved it by trial and error. | We hebben het met vallen en opstaan opgelost.
Can you help me troubleshoot this machine? | Kun je me helpen de storing in deze machine op te sporen?
We need to find the root cause, not just fix the symptoms. | We moeten de grondoorzaak vinden, niet alleen de symptomen bestrijden.
The defect rate is too high. | Het percentage defecten is te hoog.
Quality control found three bad parts. | De kwaliteitscontrole vond drie slechte onderdelen.
Our yield improved to 95%. | Onze opbrengst is verbeterd tot 95%.
Testing is our bottleneck. | Het testen is ons knelpunt.
The lead time is about six weeks. | De levertijd is ongeveer zes weken.
We hit our first milestone. | We hebben onze eerste mijlpaal gehaald.
Is this plan technically feasible? | Is dit plan technisch haalbaar?
What assumptions did you make? | Welke aannames heb je gedaan?
If we change this parameter, what happens? | Wat gebeurt er als we deze parameter veranderen?
There are too many variables. | Er zijn te veel variabelen.
Keep the temperature constant during the test. | Houd de temperatuur tijdens de test constant.
Which formula did you use? | Welke formule heb je gebruikt?
Can you convert this to metric? | Kun je dit omrekenen naar metrische eenheden?
What units are these in? | In welke eenheden is dit?
Don't mix metric and imperial units. | Haal metrische en Britse eenheden niet door elkaar.
We added a safety factor of two. | We hebben een veiligheidsfactor van twee toegevoegd.
We underestimated the cost. | We hebben de kosten onderschat.
Don't overestimate how fast we can finish. | Overschat niet hoe snel we klaar kunnen zijn.
On average, each repair takes three hours. | Gemiddeld duurt elke reparatie drie uur.
It costs about 20 dollars per unit. | Het kost ongeveer 20 dollar per stuk.
Annual growth was around 5%. | De jaarlijkse groei was ongeveer 5%.
The monthly figures look good. | De maandcijfers zien er goed uit.
Watch the decimal point! | Let op de komma!
Time is on the x-axis, and sales are on the y-axis. | De tijd staat op de x-as en de verkoop op de y-as.
Add a label to each axis. | Zet een label bij elke as.
The scale doesn't start at zero, so it looks bigger than it is. | De schaal begint niet bij nul, dus het lijkt groter dan het is.
Can I see the cost breakdown? | Mag ik de uitsplitsing van de kosten zien?
Let's look at the numbers before we decide. | Laten we naar de cijfers kijken voordat we beslissen.
Where did this number come from? | Waar komt dit getal vandaan?
What's the source of this data? | Wat is de bron van deze gegevens?
I'll double-check the calculation. | Ik controleer de berekening nog een keer.
Let's compare it with last year's numbers. | Laten we het vergelijken met de cijfers van vorig jaar.
That's a big jump from last month. | Dat is een grote sprong ten opzichte van vorige maand.
It's roughly in line with what we expected. | Het ligt ongeveer in lijn met wat we verwachtten.
I'd say it's about 70% done. | Ik zou zeggen dat het voor ongeveer 70% klaar is.
That's a conservative estimate. | Dat is een voorzichtige schatting.
That's an optimistic estimate. | Dat is een optimistische schatting.
Can we get a range instead of one number? | Kunnen we een bandbreedte krijgen in plaats van één getal?
How confident are you in that number? | Hoe zeker ben je van dat getal?
Let's add some buffer to the schedule. | Laten we wat speling in de planning inbouwen.
These two numbers don't match. | Deze twee getallen komen niet overeen.
The units are wrong. | De eenheden kloppen niet.
Is that per day or per month? | Is dat per dag of per maand?
Is that in millimeters or centimeters? | Is dat in millimeters of centimeters?
Let's measure it twice before we cut. | Laten we het twee keer meten voordat we zagen.
Engineers like to say, "Measure twice, cut once." | Ingenieurs zeggen graag: "Twee keer meten, één keer zagen."
Let's not guess. Let's test it. | Laten we niet gokken. Laten we het testen.
The total cost is directly proportional to the number of items purchased. | De totale kosten zijn recht evenredig met het aantal gekochte artikelen.
The time needed to finish the job is inversely proportional to the number of workers. | De tijd die nodig is om het werk af te maken, is omgekeerd evenredig met het aantal werknemers.
The more you read, the faster you become. | Hoe meer je leest, hoe sneller je wordt.
The more time I spend on my phone, the less time I have for exercise. | Hoe meer tijd ik op mijn telefoon doorbreng, hoe minder tijd ik heb om te sporten.
The more carefully you plan, the fewer problems you encounter. | Hoe zorgvuldiger je plant, hoe minder problemen je tegenkomt.
`,
});

// ---------- 高級 Advanced ----------
addDutch("stats", {
  words: `
standard deviation | de standaardafwijking | De standaardafwijking is klein.
variance | de variantie | Een hoge variantie betekent minder consistente resultaten.
distribution | de verdeling | Kijk naar de verdeling van de gegevens.
normal distribution | de normale verdeling | Lichaamslengtes volgen ongeveer een normale verdeling.
skewed | scheef | Inkomensgegevens zijn scheef naar rechts.
correlation | de correlatie | Er is een sterke correlatie.
causation | de causaliteit | Correlatie is geen causaliteit.
regression | de regressie | We hebben een regressieanalyse uitgevoerd.
confidence interval | het betrouwbaarheidsinterval | Het 95%-betrouwbaarheidsinterval is 10 tot 14.
statistically significant | statistisch significant | Het resultaat is statistisch significant.
p-value | de p-waarde | De p-waarde is lager dan 0,05.
null hypothesis | de nulhypothese | We hebben de nulhypothese verworpen.
hypothesis | de hypothese | Laten we de hypothese toetsen.
sampling bias | de steekproefvertekening | Online enquêtes kunnen steekproefvertekening hebben.
selection bias | de selectiebias | Selectiebias kan een onderzoek verpesten.
confounding variable | de verstorende variabele | Leeftijd is hier een verstorende variabele.
control group | de controlegroep | Vergelijk de resultaten met de controlegroep.
A/B test | de A/B-test | We hebben een A/B-test gedaan op de nieuwe pagina.
statistical power | het statistisch onderscheidingsvermogen | Het onderzoek heeft te weinig onderscheidingsvermogen.
percentile | het percentiel | Hij zit in het 90e percentiel.
quartile | het kwartiel | Het bovenste kwartiel verdient het meest.
interquartile range | de interkwartielafstand | De interkwartielafstand negeert de uitschieters.
extrapolate | extrapoleren | Extrapoleer niet te ver buiten de gegevens.
interpolate | interpoleren | We kunnen tussen de twee punten interpoleren.
forecast | de prognose | De prognose laat gestage groei zien.
projection | de projectie | Deze projectie gaat uit van een ongewijzigde vraag.
compound annual growth rate | het samengestelde jaarlijkse groeipercentage | Het samengestelde jaarlijkse groeipercentage is 8%.
CAGR | de CAGR | Wat is de CAGR over vijf jaar?
year-over-year | op jaarbasis | De omzet groeide op jaarbasis met 12%.
moving average | het voortschrijdend gemiddelde | Gebruik een voortschrijdend gemiddelde over zeven dagen.
seasonally adjusted | voor seizoensinvloeden gecorrigeerd | Deze cijfers zijn gecorrigeerd voor seizoensinvloeden.
weighted average | het gewogen gemiddelde | Bereken het gewogen gemiddelde.
Fermi estimate | de Fermi-schatting | Met een Fermi-schatting kom je op de juiste orde van grootte.
sanity check | de plausibiliteitscontrole | Doe een snelle plausibiliteitscontrole op de cijfers.
rule of thumb | de vuistregel | Als vuistregel tel je er 20% bij op voor verrassingen.
sensitivity analysis | de gevoeligheidsanalyse | Voer een gevoeligheidsanalyse uit op de belangrijkste invoer.
Monte Carlo simulation | de Monte-Carlosimulatie | Een Monte-Carlosimulatie modelleert de onzekerheid.
uncertainty | de onzekerheid | Er zit veel onzekerheid in deze schatting.
significant figures | de significante cijfers | Geef het resultaat in drie significante cijfers.
precision | de precisie | Hoge precisie betekent niet altijd hoge nauwkeurigheid.
accuracy | de nauwkeurigheid | Kalibratie verbetert de nauwkeurigheid.
calibrate | kalibreren | Kalibreer de sensor elke maand.
measurement uncertainty | de meetonzekerheid | Vermeld altijd de meetonzekerheid.
repeatability | de herhaalbaarheid | De test heeft een goede herhaalbaarheid.
reproducibility | de reproduceerbaarheid | Reproduceerbaarheid tussen labs is essentieel.
statistical process control | de statistische procesbeheersing | We gebruiken statistische procesbeheersing op de productielijn.
control chart | de regelkaart | De regelkaart laat een verschuiving in het proces zien.
upper control limit | de bovenste regelgrens | Dat punt ligt boven de bovenste regelgrens.
process capability | de procescapabiliteit | De procescapabiliteit laat zien of het proces aan de specificatie kan voldoen.
Cpk | de Cpk | Onze Cpk is 1,33.
Six Sigma | Six Sigma | De fabriek gebruikt Six Sigma-methoden.
defects per million | de defecten per miljoen | We zitten nu op 50 defecten per miljoen.
mean time between failures | de gemiddelde tijd tussen storingen | De gemiddelde tijd tussen storingen is 10.000 uur.
MTBF | de MTBF | Wat is de MTBF van deze pomp?
reliability | de betrouwbaarheid | Betrouwbaarheidstests duren maanden.
failure mode | de faalwijze | We hebben elke mogelijke faalwijze opgesomd.
FMEA | de FMEA | We hebben vóór de lancering een FMEA gedaan.
design of experiments | de proefopzet | Een goede proefopzet bespaart testtijd.
iteration | de iteratie | Dit is de derde iteratie van het ontwerp.
trade-off | de afweging | Er is een afweging tussen kosten en gewicht.
optimization | de optimalisatie | Optimalisatie verlaagde het energieverbruik met 15%.
constraint | de beperking | Ruimte is onze belangrijkste beperking.
first principles | de grondbeginselen | Laten we vanuit de grondbeginselen redeneren.
scalability | de schaalbaarheid | Schaalbaarheid is een grote zorg.
redundancy | de redundantie | Redundantie verbetert de betrouwbaarheid.
fail-safe | faalveilig | De klep is faalveilig.
stress | de spanning | De spanning is het hoogst bij de verbinding.
strain | de rek | Meet de rek in de balk.
fatigue | de vermoeiing | Metaalvermoeiing veroorzaakte de scheur.
yield strength | de vloeigrens | Dit staal heeft een hoge vloeigrens.
load-bearing | dragend | Haal geen dragende muur weg.
thermal expansion | de thermische uitzetting | Thermische uitzetting kan de rails verbuigen.
heat dissipation | de warmteafvoer | Warmteafvoer beperkt het vermogen van de chip.
signal-to-noise ratio | de signaal-ruisverhouding | We hebben een betere signaal-ruisverhouding nodig.
bandwidth | de bandbreedte | De bandbreedte is 100 MHz.
latency | de latentie | De latentie is minder dan 10 milliseconden.
nominal | nominaal | De nominale spanning is 12 volt.
rated | met een nominaal vermogen van | De motor heeft een nominaal vermogen van 2 kilowatt.
peak load | de piekbelasting | Het systeem moet de piekbelasting aankunnen.
worst-case scenario | het slechtste scenario | Ontwerp voor het slechtste scenario.
best-case scenario | het beste scenario | In het beste scenario zijn we in mei klaar.
contingency | de onvoorziene kosten | Neem 10% voor onvoorziene kosten op in het budget.
cost overrun | de kostenoverschrijding | Het project had een grote kostenoverschrijding.
bill of materials | de stuklijst | Controleer de stuklijst.
unit cost | de kostprijs per stuk | De kostprijs per stuk daalt bij grotere aantallen.
economies of scale | de schaalvoordelen | Schaalvoordelen verlagen de prijs.
break-even point | het break-evenpunt | We bereiken volgend jaar het break-evenpunt.
quantify | kwantificeren | Kun je het risico kwantificeren?
benchmark | de maatstaf; de benchmark | We gebruikten de resultaten van vorig jaar als maatstaf.
baseline | de nulmeting | Doe eerst een nulmeting.
granularity | de granulariteit; het detailniveau | We hebben meer detail in de gegevens nodig.
cherry-pick | selectief kiezen | Kies de gegevens niet selectief uit.
lies, damned lies and statistics | leugens, grove leugens en statistiek | Zoals ze zeggen: er zijn leugens, grove leugens en statistiek.
the numbers don't add up | de cijfers kloppen niet | Er is iets mis. De cijfers kloppen niet.
crunch the numbers | de cijfers doorrekenen | Ik reken de cijfers door en laat het je weten.
garbage in, garbage out | rommel erin, rommel eruit | Rommel erin, rommel eruit.
ballpark it | grofweg schatten | Kun je het voorlopig grofweg schatten?
napkin math | de berekening op een bierviltje | Een snelle berekening op een bierviltje zegt dat het kan.
Pareto principle | het paretoprincipe | Volgens het paretoprincipe komen de meeste problemen voort uit een paar oorzaken.
survivorship bias | de overlevingsbias | Overlevingsbias verbergt alle mislukkingen.
`,
  phrases: `
Ballpark it for me. I don't need the exact figure yet. | Schat het grofweg voor me. Ik heb het exacte getal nog niet nodig.
A Fermi estimate will tell us if this is even worth pursuing. | Een Fermi-schatting vertelt ons of dit überhaupt de moeite waard is.
Let's do some napkin math before we build a model. | Laten we eerst wat rekenen op een bierviltje voordat we een model bouwen.
Let's sanity-check that number. It seems way too high. | Laten we dat getal even controleren. Het lijkt veel te hoog.
Get the order of magnitude right first, then refine it. | Zorg eerst dat de orde van grootte klopt en verfijn het daarna.
As a rule of thumb, add 20% to any software estimate. | Als vuistregel tel je 20% op bij elke softwareschatting.
I'd rather be roughly right than precisely wrong. | Ik heb liever ongeveer gelijk dan precies ongelijk.
Give me a range with a confidence level, not a single number. | Geef me een bandbreedte met een betrouwbaarheidsniveau, geen enkel getal.
The 95% confidence interval is quite wide. | Het 95%-betrouwbaarheidsinterval is vrij breed.
The result is statistically significant, but is it practically significant? | Het resultaat is statistisch significant, maar is het ook praktisch relevant?
A p-value below 0.05 doesn't prove the hypothesis is true. | Een p-waarde onder 0,05 bewijst niet dat de hypothese waar is.
We failed to reject the null hypothesis. | We konden de nulhypothese niet verwerpen.
Correlation does not imply causation. | Correlatie impliceert geen causaliteit.
There may be a confounding variable we haven't considered. | Er is misschien een verstorende variabele waar we geen rekening mee hebben gehouden.
Ice cream sales and drownings both rise in summer, but one doesn't cause the other. | De ijsverkoop en het aantal verdrinkingen stijgen allebei in de zomer, maar het een veroorzaakt het ander niet.
Online polls suffer from selection bias. | Online peilingen hebben last van selectiebias.
Without a control group, we can't draw any conclusions. | Zonder controlegroep kunnen we geen conclusies trekken.
The study doesn't have enough statistical power to detect a small effect. | Het onderzoek heeft onvoldoende onderscheidingsvermogen om een klein effect te ontdekken.
Income is skewed, so the mean is misleading. | Inkomen is scheef verdeeld, dus het gemiddelde is misleidend.
Report the median and the interquartile range instead. | Vermeld in plaats daarvan de mediaan en de interkwartielafstand.
A small standard deviation means the results are consistent. | Een kleine standaardafwijking betekent dat de resultaten consistent zijn.
Be careful when you extrapolate beyond your data. | Wees voorzichtig als je buiten je gegevens extrapoleert.
This forecast assumes current trends will continue. | Deze prognose gaat ervan uit dat de huidige trends doorzetten.
Revenue grew 12% year-over-year. | De omzet groeide op jaarbasis met 12%.
The compound annual growth rate over five years was 8%. | Het samengestelde jaarlijkse groeipercentage over vijf jaar was 8%.
A seven-day moving average smooths out the noise. | Een voortschrijdend gemiddelde over zeven dagen strijkt de ruis glad.
Are these figures seasonally adjusted? | Zijn deze cijfers gecorrigeerd voor seizoensinvloeden?
We used a weighted average because the groups are different sizes. | We gebruikten een gewogen gemiddelde omdat de groepen verschillend van grootte zijn.
A sensitivity analysis shows which assumptions matter most. | Een gevoeligheidsanalyse laat zien welke aannames het belangrijkst zijn.
We ran a Monte Carlo simulation with 10,000 scenarios. | We hebben een Monte-Carlosimulatie met 10.000 scenario's gedraaid.
Don't report more significant figures than your instrument can measure. | Vermeld niet meer significante cijfers dan je instrument kan meten.
Precision and accuracy are not the same thing. | Precisie en nauwkeurigheid zijn niet hetzelfde.
The gauge needs to be calibrated. | De meter moet worden gekalibreerd.
What's the measurement uncertainty of this instrument? | Wat is de meetonzekerheid van dit instrument?
The control chart shows the process has drifted. | De regelkaart laat zien dat het proces is verschoven.
Two points are outside the upper control limit. | Twee punten liggen boven de bovenste regelgrens.
A Cpk of 1.33 or higher is a common target. | Een Cpk van 1,33 of hoger is een gangbaar doel.
Six Sigma aims for about 3.4 defects per million opportunities. | Six Sigma streeft naar ongeveer 3,4 defecten per miljoen kansen.
The MTBF tells us how often to schedule maintenance. | De MTBF vertelt ons hoe vaak we onderhoud moeten plannen.
We did an FMEA to rank the failure modes by risk. | We hebben een FMEA gedaan om de faalwijzen op risico te rangschikken.
Design of experiments lets us test several factors at once. | Met een goede proefopzet kunnen we meerdere factoren tegelijk testen.
Every design is a trade-off between cost, weight and performance. | Elk ontwerp is een afweging tussen kosten, gewicht en prestaties.
Let's go back to first principles. | Laten we teruggaan naar de grondbeginselen.
What's the binding constraint here? | Wat is hier de beperkende factor?
We optimized the layout and cut energy use by 15%. | We hebben de indeling geoptimaliseerd en het energieverbruik met 15% verlaagd.
Build in redundancy for anything safety-critical. | Bouw redundantie in voor alles wat veiligheidskritisch is.
The system must fail safe if power is lost. | Het systeem moet veilig uitvallen als de stroom wegvalt.
Stress concentrates at sharp corners. | Spanning concentreert zich bij scherpe hoeken.
Metal fatigue can cause failure well below the yield strength. | Metaalvermoeiing kan breuk veroorzaken ruim onder de vloeigrens.
Allow for thermal expansion in long steel structures. | Houd rekening met thermische uitzetting in lange stalen constructies.
Heat dissipation is the main limit on performance. | Warmteafvoer is de belangrijkste beperking voor de prestaties.
We need to improve the signal-to-noise ratio. | We moeten de signaal-ruisverhouding verbeteren.
The motor is rated at 2 kilowatts, but it peaks higher at startup. | De motor heeft een nominaal vermogen van 2 kilowatt, maar piekt hoger bij het opstarten.
Design for peak load, not average load. | Ontwerp voor de piekbelasting, niet voor de gemiddelde belasting.
What does the worst-case scenario look like? | Hoe ziet het slechtste scenario eruit?
In the best-case scenario, we break even next year. | In het beste scenario draaien we volgend jaar quitte.
Include a contingency of at least 10%. | Neem minstens 10% op voor onvoorziene kosten.
Large projects almost always have cost overruns. | Grote projecten hebben bijna altijd kostenoverschrijdingen.
Check the bill of materials against the drawing. | Vergelijk de stuklijst met de tekening.
Economies of scale bring the unit cost down. | Schaalvoordelen verlagen de kostprijs per stuk.
Can we quantify that risk? | Kunnen we dat risico kwantificeren?
Let's establish a baseline before we change anything. | Laten we een nulmeting doen voordat we iets veranderen.
We benchmarked our product against three competitors. | We hebben ons product vergeleken met drie concurrenten.
We need data at a finer granularity. | We hebben gedetailleerdere gegevens nodig.
Don't cherry-pick the data that supports your view. | Kies niet selectief de gegevens die jouw standpunt ondersteunen.
The numbers don't add up. Something is missing. | De cijfers kloppen niet. Er ontbreekt iets.
Let me crunch the numbers and get back to you this afternoon. | Ik reken de cijfers door en laat het je vanmiddag weten.
Garbage in, garbage out: the model is only as good as the data. | Rommel erin, rommel eruit: het model is maar zo goed als de gegevens.
All models are wrong, but some are useful. | Alle modellen zijn fout, maar sommige zijn nuttig.
There are lies, damned lies and statistics. | Er zijn leugens, grove leugens en statistiek.
A chart with a truncated axis can be very misleading. | Een grafiek met een afgekapte as kan erg misleidend zijn.
Always ask what the denominator is. | Vraag altijd wat de noemer is.
A 50% increase from a tiny base is still tiny. | Een stijging van 50% vanaf een heel kleine basis is nog steeds klein.
Relative risk sounds scarier than absolute risk. | Relatief risico klinkt enger dan absoluut risico.
Survivorship bias makes success look easier than it is. | Door overlevingsbias lijkt succes makkelijker dan het is.
We only see the planes that made it back. | We zien alleen de vliegtuigen die zijn teruggekeerd.
Averages can hide huge differences between groups. | Gemiddelden kunnen enorme verschillen tussen groepen verbergen.
Show the distribution, not just the average. | Laat de verdeling zien, niet alleen het gemiddelde.
What's the uncertainty on that estimate? | Hoe groot is de onzekerheid van die schatting?
I'm about 80% confident in that figure. | Ik ben voor ongeveer 80% zeker van dat cijfer.
These are preliminary numbers and may change. | Dit zijn voorlopige cijfers die nog kunnen veranderen.
Let's validate the model against real data. | Laten we het model valideren met echte gegevens.
The simulation matches the test results within 5%. | De simulatie komt binnen 5% overeen met de testresultaten.
We need to iterate on the design a few more times. | We moeten het ontwerp nog een paar keer herzien.
Scalability will become an issue at ten times the volume. | Bij tien keer het volume wordt schaalbaarheid een probleem.
Latency spikes when the load exceeds 80%. | De latentie schiet omhoog als de belasting boven 80% komt.
The nominal value is 12 volts, but the actual reading is 11.6. | De nominale waarde is 12 volt, maar de werkelijke meting is 11,6.
Engineering is the art of making good decisions with incomplete data. | Techniek is de kunst van goede beslissingen nemen met onvolledige gegevens.
An approximate answer to the right question beats an exact answer to the wrong one. | Een benaderend antwoord op de juiste vraag is beter dan een exact antwoord op de verkeerde.
Start with a ballpark, then narrow it down as you learn more. | Begin met een grove schatting en verfijn die naarmate je meer leert.
If you can't measure it, you can't improve it. | Wat je niet kunt meten, kun je niet verbeteren.
In God we trust; all others must bring data. | Op God vertrouwen we; alle anderen moeten gegevens meebrengen.
Let the data speak for itself. | Laat de gegevens voor zich spreken.
Numbers tell you what happened, not always why. | Cijfers vertellen je wat er gebeurde, niet altijd waarom.
Good engineers question their own assumptions. | Goede ingenieurs stellen hun eigen aannames ter discussie.
Document your assumptions so others can check them. | Leg je aannames vast zodat anderen ze kunnen controleren.
The devil is in the details, and so are the errors. | De duivel zit in de details, en de fouten ook.
A second pair of eyes catches most calculation errors. | Een tweede paar ogen vangt de meeste rekenfouten op.
Peer review is part of good engineering. | Collegiale toetsing hoort bij goede techniek.
Better a rough answer today than a perfect one next month. | Liever vandaag een ruw antwoord dan volgende maand een perfect antwoord.
`,
});
