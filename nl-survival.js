// 荷蘭文對照（Nederlands）：野外求生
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
addDutch("survival", {
  words: `
survive | overleven | We kunnen het overleven als we kalm blijven.
survival | het overleven | Water is essentieel om te overleven.
lost | verdwaald | We zijn verdwaald.
help | de hulp | Help! Kan iemand me horen?
call for help | hulp inroepen | Roep meteen hulp in.
stay | blijven | Blijf waar je bent.
calm | kalm | Blijf kalm en denk na.
panic | in paniek raken | Raak niet in paniek.
whistle | het fluitje | Blaas drie keer op je fluitje.
phone | de telefoon | Spaar de batterij van je telefoon.
battery | de batterij | Mijn batterij is bijna leeg.
signal | het bereik | Er is hier geen bereik.
map | de kaart | Kijk op de kaart.
compass | het kompas | Het kompas wijst naar het noorden.
north | het noorden | Het pad gaat naar het noorden.
south | het zuiden | Het dorp ligt in het zuiden.
east | het oosten | De zon komt op in het oosten.
west | het westen | De zon gaat onder in het westen.
sun | de zon | De zon gaat onder.
dark | donker | In de bergen wordt het vroeg donker.
night | de nacht | We moeten hier de nacht doorbrengen.
cold | koud | Het is 's nachts erg koud.
warm | warm | Houd je lichaam warm.
wet | nat | Mijn kleren zijn nat.
dry | droog | Trek droge kleren aan.
water | het water | We hebben water nodig.
drink | drinken | Drink steeds een beetje.
thirsty | dorstig | Ik heb zo'n dorst.
hungry | hongerig | Ik heb honger, maar het gaat.
food | het eten | Verdeel het eten zorgvuldig.
fire | het vuur | Laten we een vuur maken.
smoke | de rook | Rook is van ver te zien.
wood | het hout | Zoek droog hout.
stick | de tak; het stokje | Raap wat droge takjes op.
leaf | het blad | Gebruik een groot blad als beker.
rock | de rots; de steen | Ga op een droge steen zitten.
tree | de boom | Wacht onder een grote boom.
cave | de grot | We schuilden in een kleine grot.
shelter | de schuilplaats | We hebben een schuilplaats tegen de regen nodig.
rain | de regen | De regen wordt heviger.
wind | de wind | Ga uit de wind.
fog | de mist | De mist is erg dik.
river | de rivier | Steek de rivier niet over.
stream | de beek | We vonden een beekje.
cliff | de klif; de rotswand | Blijf uit de buurt van de rand.
path | het pad | Blijf op het pad.
trail | het pad; de route | We zijn het pad kwijtgeraakt.
mountain | de berg | De berg is 's nachts gevaarlijk.
forest | het bos | Het bos is erg dicht.
valley | het dal | Ga niet naar beneden het dal in.
top | de top | Klim naar de top voor bereik.
hurt | pijn doen | Mijn been doet pijn.
injured | gewond | Is er iemand gewond?
bleeding | bloeden | Hij bloedt.
bandage | het verband | Leg een verband aan.
pain | de pijn | Ik heb veel pijn.
tired | moe | Ik ben te moe om te lopen.
rest | rusten | Laten we tien minuten rusten.
walk | lopen | Kun je lopen?
carry | dragen | Ik draag je tas wel.
snake | de slang | Er ligt een slang op het pad!
bee | de bij | Rennen! Bijen!
bite | de beet | Een slangenbeet is een noodgeval.
sting | de steek | De bijensteek is opgezwollen.
bear | de beer | Er leven beren in deze bergen.
monkey | de aap | Voer de apen niet.
mushroom | de paddenstoel | Eet geen wilde paddenstoelen.
berry | de bes | Die rode bes kan giftig zijn.
poison | het gif | Sommige planten bevatten gif.
safe | veilig | Is dit water veilig om te drinken?
danger | het gevaar | Er is gevaar verderop.
careful | voorzichtig | Wees voorzichtig op de rotsen.
slow | langzaam | Doe het langzaam.
slip | uitglijden | Glij niet uit op de natte rotsen.
fall | vallen | Hij zou kunnen vallen.
climb | klimmen | Klim langzaam omhoog.
rope | het touw | Houd het touw vast.
knife | het mes | Een mes is erg handig.
lighter | de aansteker | Houd de aansteker droog.
flashlight | de zaklamp | Doe de zaklamp uit om stroom te sparen.
jacket | de jas | Trek je jas aan.
hat | de hoed; de muts | Draag een hoed.
bag | de tas | Wat zit er in je tas?
plastic bag | de plastic zak | Een plastic zak kan dingen droog houden.
bright | fel | Draag iets fels.
color | de kleur | Oranje is een kleur die goed opvalt.
wave | zwaaien | Zwaai met je armen naar de helikopter.
shout | roepen | Roep om hulp.
listen | luisteren | Luister! Er roept iemand.
hear | horen | Kun je me horen?
see | zien | Ik zie een weg.
rescue | de redding | Het reddingsteam komt eraan.
helicopter | de helikopter | Er vliegt een helikopter boven ons.
police | de politie | Bel de politie.
together | samen | Blijf bij elkaar.
alone | alleen | Ga niet alleen.
plan | het plan | We hebben een plan nodig.
hope | de hoop | Verlies de hoop niet.
alive | levend | We leven nog!
home | het huis; naar huis | We gaan naar huis.
clean water | het schone water | We hebben schoon water nodig.
dirty | vuil | Dit water ziet er vuil uit.
clear | helder | Ook helder water kan je ziek maken.
cloudy | troebel | Het water is troebel na de regen.
bottle | de fles | Vul je fles hier.
pot | de pan | Kook het water in een pan.
bubble | borrelen | Wacht tot het water borrelt.
cool | afkoelen | Laat het water afkoelen.
cloth | de doek | Giet het water door een doek.
sick | ziek | Slecht water kan je ziek maken.
stomachache | de buikpijn | Ik heb buikpijn.
fill | vullen | Vul alle flessen.
flowing | stromend | Neem water uit stromende beken.
dog | de hond | Er loopt een hond op het pad.
stray dog | de zwerfhond | Pas op voor zwerfhonden.
bark | blaffen | De hond blaft naar ons.
growl | grommen | De hond gromt.
wild boar | het wilde zwijn | Een wild zwijn rende over het pad.
animal | het dier | Ga niet dicht bij wilde dieren.
wild | wild | Deze dieren zijn wild.
attack | aanvallen | De aap probeerde me aan te vallen.
scared | bang | Ik ben bang voor honden.
run away | wegrennen | Ren niet weg voor een hond.
stand still | stilstaan | Sta stil en blijf kalm.
back away | achteruit weglopen | Loop langzaam achteruit weg.
loud | hard; luid | Maak een hard geluid.
noise | het geluid; het lawaai | Maak wat geluid terwijl je loopt.
food bag | de voedselzak | Houd je voedselzak dicht.
wash | wassen | Was de beet met water en zeep.
soap | de zeep | Gebruik zeep en veel water.
doctor | de dokter | Ga na elke dierenbeet naar een dokter.
scratch | de kras | Een kras van een aap kan ontsteken.
claw | de klauw | Beren hebben lange klauwen.
teeth | de tanden | De hond liet zijn tanden zien.
`,
  phrases: `
I think we're lost. | Ik denk dat we verdwaald zijn.
Don't panic. | Raak niet in paniek.
Stop and think. | Stop en denk na.
Stay where you are. | Blijf waar je bent.
Don't walk around in the dark. | Loop niet rond in het donker.
Let's stay together. | Laten we bij elkaar blijven.
Don't go alone. | Ga niet alleen.
Can you hear me? | Kun je me horen?
Help! Over here! | Help! Hier!
Blow the whistle. | Blaas op het fluitje.
Three blasts mean help. | Drie keer fluiten betekent hulp.
Is there any signal? | Is er bereik?
I have one bar. | Ik heb één streepje.
Call 119 now. | Bel nu 119.
Save your phone battery. | Spaar de batterij van je telefoon.
Turn off the apps you don't need. | Sluit de apps die je niet nodig hebt.
Send our location. | Stuur onze locatie.
Where's the map? | Waar is de kaart?
Which way is north? | Waar is het noorden?
The sun rises in the east. | De zon komt op in het oosten.
We came from that way. | We kwamen uit die richting.
Let's go back the way we came. | Laten we teruggaan langs de weg die we gekomen zijn.
Look for the trail ribbons. | Zoek naar de lintjes langs het pad.
I can't see the trail. | Ik zie het pad niet.
The fog is too thick. | De mist is te dik.
It's getting dark. | Het wordt donker.
We have to stay here tonight. | We moeten hier vannacht blijven.
We need shelter. | We hebben een schuilplaats nodig.
Get out of the wind. | Ga uit de wind.
Sit on your backpack, not the ground. | Ga op je rugzak zitten, niet op de grond.
Put on all your clothes. | Trek al je kleren aan.
Change into dry socks. | Trek droge sokken aan.
I'm so cold. | Ik heb het zo koud.
Come closer. Let's keep warm together. | Kom dichterbij. Laten we elkaar warm houden.
How much water do we have? | Hoeveel water hebben we?
Drink a little, but don't wait until you're thirsty. | Drink een beetje, maar wacht niet tot je dorst hebt.
Don't drink from the river. | Drink niet uit de rivier.
Boil the water first. | Kook het water eerst.
Let's share the food. | Laten we het eten delen.
Don't eat wild plants. | Eet geen wilde planten.
Don't eat that mushroom! | Eet die paddenstoel niet!
Let's make a fire. | Laten we een vuur maken.
Find dry wood. | Zoek droog hout.
Keep the lighter dry. | Houd de aansteker droog.
Be careful with the fire. | Wees voorzichtig met het vuur.
Are you hurt? | Ben je gewond?
My ankle hurts. | Mijn enkel doet pijn.
I can't walk. | Ik kan niet lopen.
Can you move your fingers? | Kun je je vingers bewegen?
Press here to stop the bleeding. | Druk hier om het bloeden te stoppen.
Don't move him. | Verplaats hem niet.
I'll stay with you. | Ik blijf bij je.
Someone will find us. | Iemand zal ons vinden.
Don't give up. | Geef niet op.
We're going to be okay. | Het komt goed met ons.
Watch out! A snake! | Pas op! Een slang!
Step back slowly. | Stap langzaam achteruit.
Don't touch it. | Raak het niet aan.
Run! Bees! | Rennen! Bijen!
Cover your head. | Bedek je hoofd.
I got stung. | Ik ben gestoken.
Don't feed the monkeys. | Voer de apen niet.
Is it safe to cross? | Is het veilig om over te steken?
The water is too fast. | Het water stroomt te snel.
Don't cross the river. | Steek de rivier niet over.
Wait for the water to go down. | Wacht tot het water zakt.
Stay away from the edge. | Blijf uit de buurt van de rand.
The rocks are slippery. | De rotsen zijn glad.
Watch your step. | Kijk uit waar je loopt.
Hold on to the rope. | Houd het touw vast.
Go slowly. | Ga langzaam.
I need to rest. | Ik moet rusten.
Let's rest for five minutes. | Laten we vijf minuten rusten.
Eat something sweet. | Eet iets zoets.
Wear something bright. | Draag iets fels.
Wave your jacket. | Zwaai met je jas.
I hear a helicopter! | Ik hoor een helikopter!
Go to the open area. | Ga naar het open terrein.
Wave both arms. | Zwaai met beide armen.
They see us! | Ze zien ons!
We're over here! | We zijn hier!
Thank you for finding us. | Bedankt dat jullie ons gevonden hebben.
Is everyone here? | Is iedereen er?
Count everyone. | Tel iedereen.
Who has the first aid kit? | Wie heeft de EHBO-doos?
Tell someone where you're going. | Vertel iemand waar je heen gaat.
Check the weather before you go. | Bekijk het weer voordat je gaat.
Start early. | Vertrek vroeg.
Turn back if the weather gets bad. | Keer om als het weer slecht wordt.
Always bring a headlamp. | Neem altijd een hoofdlamp mee.
Bring more water than you need. | Neem meer water mee dan je nodig hebt.
Pack a raincoat, even if it's sunny. | Pak een regenjas in, ook als de zon schijnt.
Never hike alone. | Ga nooit alleen wandelen.
Stay on the marked trail. | Blijf op het gemarkeerde pad.
Don't take shortcuts. | Neem geen binnenwegen.
Listen to the leader. | Luister naar de leider.
Walk at the slowest person's speed. | Loop in het tempo van de langzaamste.
It's okay to turn back. | Het is oké om om te keren.
The mountain will still be here. | De berg is er later ook nog.
Safety comes first. | Veiligheid gaat voor.
Is this water safe to drink? | Is dit water veilig om te drinken?
Clear water isn't always clean. | Helder water is niet altijd schoon.
The water is too dirty. | Het water is te vuil.
Let's find another stream. | Laten we een andere beek zoeken.
Take water from where it's flowing. | Neem water waar het stroomt.
Fill the pot with water. | Vul de pan met water.
Wait until it bubbles. | Wacht tot het borrelt.
Let it cool before you drink. | Laat het afkoelen voordat je drinkt.
Pour it through a cloth first. | Giet het eerst door een doek.
Did you bring the water tablets? | Heb je de waterzuiveringstabletten meegenomen?
Put one tablet in your bottle. | Doe één tablet in je fles.
Wait before you drink it. | Wacht even voordat je het drinkt.
Don't drink it yet. | Drink het nog niet.
It tastes funny. | Het smaakt raar.
I feel sick. | Ik voel me misselijk.
My stomach hurts. | Ik heb buikpijn.
Don't wash your feet in the drinking water. | Was je voeten niet in het drinkwater.
There's a dog. Don't run. | Daar is een hond. Niet rennen.
Stand still. | Sta stil.
Don't look it in the eye. | Kijk hem niet in de ogen.
Walk away slowly. | Loop langzaam weg.
The dog is barking. Stay calm. | De hond blaft. Blijf kalm.
Keep your backpack between you and the dog. | Houd je rugzak tussen jou en de hond.
There's a wild boar! | Daar is een wild zwijn!
Get behind a tree. | Ga achter een boom staan.
The monkey wants our food. | De aap wil ons eten.
Hide your food. | Verstop je eten.
Don't eat in front of the monkeys. | Eet niet waar de apen bij zijn.
Let go of the bag. | Laat de tas los.
Make a loud noise. | Maak een hard geluid.
I got bitten by a dog. | Ik ben door een hond gebeten.
Wash it with soap and water. | Was het met water en zeep.
We need to see a doctor. | We moeten naar een dokter.
Don't touch wild animals. | Raak geen wilde dieren aan.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("survival", {
  words: `
rule of threes | de regel van drie | De regel van drie helpt je prioriteiten te stellen.
priority | de prioriteit | Bij koude regen heeft een schuilplaats de hoogste prioriteit.
STOP | STOP (stop, denk, observeer, plan) | Onthoud STOP: stop, denk na, kijk om je heen, maak een plan.
stay put | blijven waar je bent | Als je verdwaald bent, blijf dan waar je bent.
retrace your steps | op je schreden terugkeren | Probeer terug te lopen naar de laatste routemarkering.
trail marker | de routemarkering | Zoek de volgende routemarkering.
ribbon | het lintje | Volg de lintjes aan de bomen.
landmark | het herkenningspunt | Gebruik de top als herkenningspunt.
bearing | de koers; de peiling | Neem een peiling met je kompas.
GPS coordinates | de gps-coördinaten | Stuur je gps-coördinaten naar de redders.
location sharing | het delen van je locatie | Zet het delen van je locatie aan.
emergency call | de noodoproep | Een noodoproep kan werken zonder simkaart.
dial 112 | 112 bellen | Bel 112 als je eigen provider geen bereik heeft.
battery saver | de batterijbesparing | Zet de batterijbesparingsmodus aan.
airplane mode | de vliegtuigmodus | Gebruik de vliegtuigmodus om batterij te sparen.
distress signal | het noodsignaal | Drie keer fluiten is een noodsignaal.
signal mirror | de signaalspiegel | Laat een signaalspiegel flitsen naar het vliegtuig.
signal fire | het signaalvuur | Maak drie signaalvuren in een driehoek.
SOS | SOS | Leg met stenen SOS op de grond.
open area | het open terrein | Wacht op open terrein, zodat de helikopter je kan zien.
visible | zichtbaar | Maak jezelf zichtbaar.
ridge | de bergkam | Klim omhoog naar de bergkam, niet omlaag naar de beek.
gully | de geul; het ravijn | Een geul eindigt vaak bij een waterval.
waterfall | de waterval | We konden niet langs de waterval.
dead end | de doodlopende weg | Deze route loopt dood.
steep | steil | De helling is te steil.
loose rock | het losse gesteente | Pas op voor losse stenen.
river crossing | de rivieroversteek | De rivieroversteek is het gevaarlijkste deel.
current | de stroming | De stroming is te sterk.
rising water | het stijgende water | Stijgend water sloot de wandelaars in.
hypothermia | de onderkoeling | Onderkoeling kan zelfs in de zomer dodelijk zijn.
shivering | het rillen | Rillen is een vroeg teken van onderkoeling.
heatstroke | de zonnesteek; de hitteberoerte | Een hitteberoerte is een medisch noodgeval.
dehydrated | uitgedroogd | Ik raak uitgedroogd.
ration | rantsoeneren | Rantsoeneer het eten, niet het water.
purify | zuiveren | Zuiver het water voordat je het drinkt.
boil | koken | Kook het water minstens één minuut.
filter | filteren | Filter het water eerst door een doek.
rainwater | het regenwater | Vang regenwater op met een zeil.
insulation | de isolatie | Bladeren isoleren tegen de koude grond.
windbreak | het windscherm | Maak een windscherm van takken.
lean-to | het afdak | We bouwden een afdak tegen een omgevallen boom.
tarp | het zeil | Met een zeil maak je snel een schuilplaats.
emergency blanket | de reddingsdeken | Wikkel jezelf in een reddingsdeken.
bivy bag | de bivakzak | Een bivakzak kan je leven redden.
tinder | het tondel | Droog gras is goed tondel.
kindling | het aanmaakhout | Leg langzaam aanmaakhout erbij.
fire starter | de vuurstarter | Een vuurstarter werkt zelfs als hij nat is.
waterproof matches | de waterdichte lucifers | Neem waterdichte lucifers mee.
fire steel | het vuurstaal | Sla hard met het vuurstaal.
edible | eetbaar | Is deze plant eetbaar?
poisonous | giftig | Veel paddenstoelen zijn giftig.
venomous snake | de gifslang | Taiwan heeft zes veelvoorkomende gifslangen.
bamboo viper | de bamboeadder | Een bamboeadder is groen en moeilijk te zien.
hundred-pacer | de honderdpasslang | De honderdpasslang is zeer giftig.
banded krait | de gestreepte krait | De gestreepte krait heeft zwart-witte banden.
cobra | de cobra | Een cobra heft zijn kop als hij boos is.
hornet | de hoornaar | Hoornaars zijn in de herfst het actiefst.
hornet nest | het hoornaarsnest | Blijf uit de buurt van het hoornaarsnest.
Formosan black bear | de Formosaanse zwarte beer | We zagen sporen van een Formosaanse zwarte beer.
bear bell | de berenbel | Hang een berenbel aan je rugzak.
tick | de teek | Controleer je lichaam op teken.
leech | de bloedzuiger | Trek de bloedzuiger er niet hard af.
splint | de spalk | Maak een spalk met twee stokken.
sprain | de verstuiking | Het is een verstuiking, geen breuk.
fracture | de breuk | Hij heeft misschien een breuk.
pressure | de druk | Oefen druk uit op de wond.
wound | de wond | Maak de wond schoon met water.
infection | de infectie | Houd de wond schoon om infectie te voorkomen.
blister | de blaar | Plak tape over de blaar.
unconscious | bewusteloos | Hij is bewusteloos maar ademt.
recovery position | de stabiele zijligging | Leg hem in stabiele zijligging.
mountain rescue | de bergredding | Bergreddingsteams trainen jarenlang.
search party | de zoekploeg | Een zoekploeg is naar hen op zoek.
missing | vermist | Twee wandelaars worden vermist.
overdue | te laat; over tijd | Meld het als je vriend te laat is.
itinerary | het reisschema | Laat je reisschema achter bij een vriend.
headcount | de telling | Tel de groep bij elke rustplaats.
sweep | de bezemwagen; de achterste begeleider | De achterste begeleider loopt achteraan de groep.
pace | het tempo | Loop in het tempo van de langzaamste.
turn back | omkeren | Het is laat. Laten we omkeren.
daylight | het daglicht | We hebben nog twee uur daglicht.
nightfall | het vallen van de avond | Zoek een schuilplaats voordat de avond valt.
layers | de lagen | Draag laagjes die je aan en uit kunt trekken.
cotton | het katoen | Katoen blijft nat en koud.
wool | de wol | Wol blijft warm als het nat is.
rain gear | de regenkleding | Neem altijd regenkleding mee.
headlamp | de hoofdlamp | Pak een hoofdlamp met reservebatterijen in.
whistle blast | het fluitsignaal | Drie fluitsignalen betekenen "help".
footprints | de voetsporen | Redders volgden onze voetsporen.
energy | de energie | Spaar je energie.
morale | het moreel | Houd het moreel hoog door te praten.
willpower | de wilskracht | Wilskracht houdt je op de been.
survival kit | de overlevingsset | Mijn overlevingsset past in een blikje.
first aid kit | de EHBO-doos | Open de EHBO-doos.
trekking pole | de wandelstok | Gebruik een wandelstok op steile hellingen.
paracord | het paracord | Paracord heeft honderd toepassingen.
duct tape | de ducttape | Met ducttape kun je een gescheurde jas repareren.
high ground | de hoger gelegen grond | Ga naar hoger gelegen grond als het water stijgt.
trail map | de wandelkaart | Download de wandelkaart voor de tocht.
water source | de waterbron | Zoek een waterbron voordat het donker wordt.
upstream | stroomopwaarts | Haal water stroomopwaarts van de kampeerplaats.
downstream | stroomafwaarts | Haal geen water stroomafwaarts van een dorp.
stagnant | stilstaand | Vermijd stilstaand water.
rolling boil | flink aan de kook | Breng het flink aan de kook.
purification tablets | de zuiveringstabletten | Doe er zuiveringstabletten in en wacht.
chlorine dioxide | het chloordioxide | Tabletten met chloordioxide doden de meeste ziektekiemen.
iodine | het jodium | Jodium geeft het water een vieze smaak.
waiting time | de wachttijd | Kijk op de verpakking hoe lang de wachttijd is.
dose | de dosis | Gebruik de juiste dosis voor de hoeveelheid water.
liter | de liter | Lees hoeveel liter één tablet zuivert.
taste | smaken | Het water smaakt naar een zwembad.
squeeze filter | het knijpfilter | Een knijpfilter is licht en snel.
gravity filter | het zwaartekrachtfilter | Een zwaartekrachtfilter werkt terwijl je je kamp opzet.
UV purifier | de uv-zuiveraar | Een uv-zuiveraar heeft batterijen en helder water nodig.
sediment | het bezinksel | Laat het bezinksel eerst zakken.
settle | bezinken | Laat het water een uur bezinken.
prefilter | voorfilteren | Filter troebel water eerst door een bandana.
bacteria | de bacteriën | Koken doodt bacteriën.
virus | het virus | De meeste draagbare filters verwijderen geen virussen.
diarrhea | de diarree | Vuil water kan diarree veroorzaken.
vomit | overgeven | Hij begon over te geven.
Formosan rock macaque | de Formosaanse makaak | Formosaanse makaken stelen vaak eten.
charge | aanvallen; stormen op | Het zwijn stormde op ons af.
pack | de roedel | Een roedel honden volgde ons.
territorial | territoriaal | Honden kunnen bij boerderijen territoriaal zijn.
aggressive | agressief | Die hond ziet er agressief uit.
eye contact | het oogcontact | Maak geen oogcontact met de aap.
make yourself big | jezelf groot maken | Steek je armen omhoog en maak jezelf groot.
centipede | de duizendpoot | Een beet van een duizendpoot is erg pijnlijk.
wasp | de wesp | Wespen hebben een nest gebouwd bij het pad.
nest | het nest | Blijf uit de buurt van het nest.
rabies | de hondsdolheid | Fretdassen in Taiwan kunnen hondsdolheid dragen.
ferret-badger | de fretdas | Raak geen zieke fretdas aan.
bite wound | de bijtwond | Maak de bijtwond meteen schoon.
tetanus shot | de tetanusprik | Misschien heb je een tetanusprik nodig.
hang your food | je eten ophangen | Hang je eten op, uit de buurt van de tent.
scent | de geur | Dieren volgen de geur van eten.
survival of the fittest | het recht van de sterkste | Hier geldt het recht van de sterkste.
keep your head | het hoofd koel houden | Houd in een noodgeval het hoofd koel.
lose your head | je hoofd verliezen | Verlies je hoofd niet.
a matter of life and death | een kwestie van leven of dood | Water is een kwestie van leven of dood.
fend for yourself | voor jezelf zorgen | In het wild moet je voor jezelf zorgen.
live off the land | leven van wat het land oplevert | In de zomer leven ze van wat de natuur biedt.
safe and sound | gezond en wel | Ze werden gezond en wel gevonden.
in the middle of nowhere | in de middle of nowhere; in een uithoek | We verdwaalden in een verlaten uithoek.
by the skin of your teeth | op het nippertje | Je bent op het nippertje ontsnapt.
hang on for dear life | je uit alle macht vastklampen | Klamp je uit alle macht vast aan de rotswand!
on your last legs | op je laatste benen lopen | Je ziet eruit alsof je op je laatste benen loopt.
against the clock | in een race tegen de klok | Redders werken in een race tegen de klok.
save your breath | spaar je adem | Spaar je adem; niemand kan ons horen.
cut your losses | je verlies nemen | Keer om en neem je verlies.
the coast is clear | de kust is veilig | De beer is weg. De kust is veilig.
`,
  phrases: `
Remember the rule of threes. | Onthoud de regel van drie.
You can survive about three minutes without air, three hours in harsh weather without shelter, three days without water and three weeks without food. | Je overleeft ongeveer drie minuten zonder lucht, drie uur bij guur weer zonder beschutting, drie dagen zonder water en drie weken zonder eten.
Use STOP: stop, think, observe and plan. | Gebruik STOP: stop, denk na, kijk om je heen en maak een plan.
Most lost people walk farther and make things worse. | De meeste verdwaalde mensen lopen verder en maken het erger.
If you're lost, stay put and let rescuers come to you. | Als je verdwaald bent, blijf waar je bent en laat de redders naar je toe komen.
Try to retrace your steps to the last trail marker. | Probeer terug te lopen naar de laatste routemarkering.
In Taiwan's mountains, go up to the ridge, not down to the stream. | Ga in de Taiwanese bergen omhoog naar de bergkam, niet omlaag naar de beek.
Streams often lead to waterfalls and cliffs. | Beken leiden vaak naar watervallen en steile rotswanden.
Gullies look easy at first, then turn into dead ends. | Geulen lijken eerst makkelijk, maar lopen dan dood.
Climb to an open spot where you can get a signal and be seen. | Klim naar een open plek waar je bereik hebt en gezien kunt worden.
If your carrier has no signal, try dialing 112. | Probeer 112 te bellen als je provider geen bereik heeft.
Send a text with your GPS coordinates. | Stuur een sms met je gps-coördinaten.
Texts often get through when calls don't. | Sms'jes komen vaak aan als bellen niet lukt.
Switch to airplane mode between check-ins to save battery. | Zet je telefoon tussen de contactmomenten in vliegtuigmodus om batterij te sparen.
Keep your phone warm inside your jacket. | Houd je telefoon warm in je jas.
Three of anything is a distress signal. | Alles in drievoud is een noodsignaal.
Three whistle blasts, three fires, or three flashes of light. | Drie fluitsignalen, drie vuren of drie lichtflitsen.
Flash the signal mirror at the helicopter. | Laat de signaalspiegel flitsen naar de helikopter.
Spread out something bright on the ground. | Leg iets fels uit op de grond.
Write SOS in large letters with rocks or branches. | Schrijf met stenen of takken SOS in grote letters.
Smoke is easier to see in the daytime, and fire at night. | Overdag is rook beter te zien, 's nachts vuur.
Get off the cold ground. Insulation is everything. | Ga van de koude grond af. Isolatie is alles.
Pile up dry leaves to sleep on. | Maak een stapel droge bladeren om op te slapen.
Build a small shelter. Small spaces stay warmer. | Bouw een kleine schuilplaats. Kleine ruimtes blijven warmer.
Wrap yourself in the emergency blanket. | Wikkel jezelf in de reddingsdeken.
Wet clothes pull heat from your body fast. | Natte kleren onttrekken snel warmte aan je lichaam.
Cotton kills. Wear wool or synthetic layers. | Katoen is levensgevaarlijk. Draag lagen van wol of synthetisch materiaal.
If you're shivering hard, stop and warm up now. | Als je hevig rilt, stop dan en warm je nu op.
Hypothermia can happen even at ten degrees if you're wet and windy. | Onderkoeling kan zelfs bij tien graden optreden als je nat bent en het waait.
Ration your food, not your water. | Rantsoeneer je eten, niet je water.
Collect rainwater with the tarp. | Vang regenwater op met het zeil.
Filter the water through a cloth, then boil it. | Filter het water door een doek en kook het daarna.
Bring the water to a rolling boil for at least one minute. | Laat het water minstens één minuut flink koken.
Don't eat snow. It lowers your body temperature. | Eet geen sneeuw. Dat verlaagt je lichaamstemperatuur.
Start with tinder, add kindling, then bigger wood. | Begin met tondel, voeg aanmaakhout toe en dan groter hout.
Build the fire out of the wind. | Maak het vuur uit de wind.
A fire starter works even when it's wet. | Een vuurstarter werkt zelfs als hij nat is.
Never eat a wild mushroom you can't identify. | Eet nooit een wilde paddenstoel die je niet kunt determineren.
You won't starve in a few days. Water and warmth come first. | Je verhongert niet in een paar dagen. Water en warmte komen eerst.
Taiwan has six common venomous snakes. | Taiwan heeft zes veelvoorkomende gifslangen.
Most snakes will leave if you give them space. | De meeste slangen gaan weg als je ze ruimte geeft.
Use a trekking pole to check the grass ahead. | Gebruik een wandelstok om het gras voor je te controleren.
If you're bitten, stay calm and keep the limb still. | Als je gebeten bent, blijf kalm en houd de ledemaat stil.
Don't cut the wound or suck out the venom. | Snijd niet in de wond en zuig het gif er niet uit.
Take a photo of the snake if it's safe. | Maak een foto van de slang als dat veilig kan.
If hornets attack, run at least fifty meters away. | Als hoornaars aanvallen, ren dan minstens vijftig meter weg.
Protect your head and neck while you run. | Bescherm je hoofd en nek terwijl je rent.
Don't lie down or swing at them. | Ga niet liggen en sla niet naar ze.
Hornets are most aggressive in autumn. | Hoornaars zijn in de herfst het agressiefst.
Don't wear black or strong perfume on the trail. | Draag onderweg geen zwart en geen sterke parfum.
If you see a bear, don't run. | Als je een beer ziet, ren dan niet.
Stay calm and back away slowly. | Blijf kalm en loop langzaam achteruit weg.
Make noise so bears know you're coming. | Maak geluid, zodat beren weten dat je eraan komt.
Check your body for ticks after the hike. | Controleer je lichaam na de wandeling op teken.
Put pressure on the wound and keep it there. | Druk op de wond en blijf drukken.
Make a splint with two sticks and some tape. | Maak een spalk met twee stokken en wat tape.
Don't move him if you think his back is hurt. | Verplaats hem niet als je denkt dat zijn rug geblesseerd is.
Put him in the recovery position. | Leg hem in stabiele zijligging.
Keep him warm and talk to him. | Houd hem warm en praat met hem.
One person stays with the injured, and two go for help. | Eén persoon blijft bij de gewonde en twee gaan hulp halen.
Never send one person alone for help. | Stuur nooit één persoon alleen op pad om hulp te halen.
Mark the spot on the map before you leave. | Markeer de plek op de kaart voordat je vertrekt.
Leave a note saying which way you went. | Laat een briefje achter met de richting die je bent opgegaan.
Rescuers start searching when you're overdue. | Redders gaan zoeken als je niet op tijd terug bent.
That's why your itinerary matters. | Daarom is je reisschema belangrijk.
Agree on a turnaround time before you start. | Spreek voor vertrek een omkeertijdstip af.
We have two hours of daylight left. | We hebben nog twee uur daglicht.
Let's find a place to stay before nightfall. | Laten we een plek zoeken om te blijven voordat de avond valt.
Never cross a river after heavy rain. | Steek nooit een rivier over na zware regen.
Unbuckle your backpack's hip belt before crossing. | Maak de heupband van je rugzak los voordat je oversteekt.
Face upstream and move one step at a time. | Kijk stroomopwaarts en zet stap voor stap.
If the water is above your knees, don't cross. | Als het water boven je knieën komt, steek dan niet over.
Get away from the riverbed if the water turns muddy. | Ga weg uit de rivierbedding als het water troebel wordt.
In a thunderstorm, get off the ridge immediately. | Ga bij onweer meteen van de bergkam af.
Don't shelter under a lone tree. | Schuil niet onder een alleenstaande boom.
Spread out so lightning can't hit everyone. | Ga uit elkaar staan, zodat de bliksem niet iedereen kan raken.
Keep up morale. Talk, joke and make a plan. | Houd het moreel hoog. Praat, maak grapjes en maak een plan.
Give everyone a job. It helps with fear. | Geef iedereen een taak. Dat helpt tegen angst.
Save your energy. Don't shout all the time. | Spaar je energie. Roep niet de hele tijd.
Use the whistle instead. It carries farther. | Gebruik in plaats daarvan het fluitje. Dat draagt verder.
Wear a bright jacket so rescuers can spot you. | Draag een felgekleurde jas, zodat redders je kunnen zien.
Stay in one place, and make that place visible. | Blijf op één plek en maak die plek zichtbaar.
My survival kit has a whistle, a lighter, a blanket and a knife. | In mijn overlevingsset zitten een fluitje, een aansteker, een deken en een mes.
Always pack for an unplanned night out. | Pak altijd in voor een onverwachte nacht buiten.
A headlamp is more useful than a flashlight. | Een hoofdlamp is handiger dan een zaklamp.
Bring spare batteries for the headlamp. | Neem reservebatterijen mee voor de hoofdlamp.
Carry a power bank and a charging cable. | Neem een powerbank en een oplaadkabel mee.
Download the trail map before you lose signal. | Download de wandelkaart voordat je geen bereik meer hebt.
Learn to use a compass, not just your phone. | Leer een kompas gebruiken, niet alleen je telefoon.
Take a first aid course before your next big trip. | Volg een EHBO-cursus voor je volgende grote tocht.
Even short day hikes can go wrong. | Zelfs korte dagwandelingen kunnen misgaan.
Most rescues are of hikers on easy, popular trails. | De meeste reddingen betreffen wandelaars op makkelijke, populaire paden.
Fill out your mountain climbing registration. | Vul je registratie voor de bergtocht in.
Hike with a group, and never leave anyone behind. | Wandel in een groep en laat nooit iemand achter.
The leader walks in front, and the sweep walks at the back. | De leider loopt voorop en de achterste begeleider loopt achteraan.
Do a headcount at every junction. | Tel de groep bij elke splitsing.
If you get separated, stop and wait. | Als je van de groep raakt, stop dan en wacht.
Turning back is a smart decision, not a failure. | Omkeren is een slimme beslissing, geen mislukking.
Bring a warm hat and gloves, even in summer. | Neem een warme muts en handschoenen mee, zelfs in de zomer.
Mountain weather changes fast. | Het weer in de bergen verandert snel.
Always treat water from streams, even in the mountains. | Behandel water uit beken altijd, zelfs in de bergen.
Collect water upstream of the campsite. | Haal water stroomopwaarts van de kampeerplaats.
Avoid stagnant water. | Vermijd stilstaand water.
Look for a water source before it gets dark. | Zoek een waterbron voordat het donker wordt.
Let the cloudy water settle, then pour off the top. | Laat het troebele water bezinken en giet dan het bovenste deel af.
Prefilter it through a bandana. | Filter het eerst door een bandana.
Bring the water to a rolling boil for one minute. | Laat het water één minuut flink koken.
Above two thousand meters, boil it for three minutes. | Kook het boven de tweeduizend meter drie minuten.
Read the instructions on the purification tablets. | Lees de gebruiksaanwijzing van de zuiveringstabletten.
How many liters does one tablet treat? | Hoeveel liter zuivert één tablet?
Wait the full time before you drink. | Wacht de volledige tijd voordat je drinkt.
Cold water needs a longer waiting time. | Koud water heeft een langere wachttijd nodig.
Don't forget to treat the bottle cap and threads. | Vergeet de dop en de schroefdraad van de fles niet te behandelen.
Iodine tablets aren't for pregnant women. | Jodiumtabletten zijn niet geschikt voor zwangere vrouwen.
The water tastes like chlorine, but it's safe. | Het water smaakt naar chloor, maar het is veilig.
My squeeze filter is getting slow. | Mijn knijpfilter wordt traag.
Most portable filters don't remove viruses. | De meeste draagbare filters verwijderen geen virussen.
A UV purifier doesn't work well in cloudy water. | Een uv-zuiveraar werkt niet goed in troebel water.
Carry a backup, like tablets or a stove. | Neem een reserve mee, zoals tabletten of een brander.
He's got diarrhea. Make sure he drinks enough. | Hij heeft diarree. Zorg dat hij genoeg drinkt.
If a dog growls, stop and stand side-on. | Als een hond gromt, stop dan en ga zijwaarts staan.
Don't turn your back and run. | Draai je niet om en ren niet weg.
Use your trekking pole to keep the dog away. | Gebruik je wandelstok om de hond op afstand te houden.
A pack of dogs is more dangerous than one dog. | Een roedel honden is gevaarlijker dan één hond.
Stray dogs are often territorial near farms and temples. | Zwerfhonden zijn vaak territoriaal bij boerderijen en tempels.
If a boar charges, get behind a tree or climb onto a rock. | Als een zwijn aanvalt, ga dan achter een boom staan of klim op een rots.
Give a mother boar and her piglets plenty of space. | Geef een zeug met biggen veel ruimte.
Formosan rock macaques can grab bags and food. | Formosaanse makaken kunnen tassen en eten grijpen.
Don't show your teeth or smile at a monkey. | Laat je tanden niet zien en glimlach niet naar een aap.
Showing teeth is a threat to them. | Voor hen is tanden laten zien een bedreiging.
Stay away from wasp nests. | Blijf uit de buurt van wespennesten.
Shake out your boots. Centipedes like to hide inside. | Schud je schoenen uit. Duizendpoten verstoppen zich er graag in.
Hang your food bag away from the tent. | Hang je voedselzak op, uit de buurt van de tent.
Clean any bite wound for at least fifteen minutes. | Spoel elke bijtwond minstens vijftien minuten schoon.
Any mammal bite could carry rabies. | Elke beet van een zoogdier kan hondsdolheid overbrengen.
Ask the doctor about a tetanus shot. | Vraag de dokter naar een tetanusprik.
`,
});

// ---------- 高級 Advanced ----------
addDutch("survival", {
  words: `
survival mindset | de overlevingsmentaliteit | Een overlevingsmentaliteit is belangrijker dan uitrusting.
risk assessment | de risicobeoordeling | Maak een snelle risicobeoordeling voordat je verdergaat.
decision fatigue | de beslissingsmoeheid | Beslissingsmoeheid leidt tot slechte keuzes.
summit fever | de topkoorts | Topkoorts heeft al veel klimmers het leven gekost.
normalcy bias | de normaliteitsbias | Door de normaliteitsbias negeren mensen waarschuwingen.
overconfidence | de overmoed | Overmoed is een veelvoorkomende oorzaak van ongelukken.
complacency | de zelfgenoegzaamheid | Op bekende paden sluipt zelfgenoegzaamheid erin.
contingency | het noodscenario | Zorg altijd voor een noodscenario bij slecht weer.
escape route | de uitwijkroute | Ken je uitwijkroute voordat je vertrekt.
point of no return | het punt waarop je niet meer terug kunt | Keer om voordat je het punt bereikt waarop je niet meer terug kunt.
disorientation | de desoriëntatie | Mist veroorzaakt desoriëntatie.
whiteout | de whiteout | Bij een whiteout zie je de grond niet meer.
dead reckoning | het gegist bestek | Navigeer op gegist bestek als je geen herkenningspunten ziet.
triangulation | de kruispeiling | Met een kruispeiling zie je je positie op de kaart.
magnetic declination | de magnetische declinatie | Stel je kompas bij voor de magnetische declinatie.
topographic map | de topografische kaart | Leer een topografische kaart lezen.
contour interval | de hoogtelijnequidistantie | Het hoogteverschil tussen de hoogtelijnen is 20 meter.
handrail | de geleidelijn | Gebruik de rivier als geleidelijn bij het navigeren.
catching feature | de opvanglijn | De weg is onze opvanglijn.
collecting feature | het controlepunt | De beek is een goed controlepunt.
ground-to-air signal | het grond-luchtsignaal | Een grote X is een grond-luchtsignaal voor "medische hulp nodig".
personal locator beacon | het persoonlijk noodbaken (PLB) | Een persoonlijk noodbaken verstuurt je locatie via de satelliet.
satellite messenger | de satellietcommunicator | Met mijn satellietcommunicator kan ik berichten sturen zonder bereik.
emergency SOS via satellite | het nood-SOS via satelliet | Sommige telefoons ondersteunen nood-SOS via satelliet.
thermal imaging | de warmtebeeldcamera | Helikopters gebruiken warmtebeeldcamera's om 's nachts mensen te vinden.
search grid | het zoekraster | Redders verdeelden het bos in een zoekraster.
probability of detection | de opsporingskans | Felle kleuren vergroten de opsporingskans.
lost person behavior | het gedrag van vermiste personen | Kennis van het gedrag van vermiste personen helpt redders voorspellen waar mensen heen gaan.
core temperature | de kerntemperatuur | Zijn kerntemperatuur zakte onder de 35 °C.
afterdrop | de afterdrop; het nazakken van de temperatuur | Warm langzaam op om nazakken van de kerntemperatuur te voorkomen.
conduction | de geleiding | Via geleiding verlies je warmte aan de koude grond.
convection | de convectie | Wind onttrekt warmte door convectie.
evaporation | de verdamping | Zweet koelt je af door verdamping.
radiation | de straling | Je lichaam verliest warmte door straling.
vasoconstriction | de vaatvernauwing | Door vaatvernauwing blijft het warme bloed in je romp.
frostbite | de bevriezing | Boven de 3.000 meter kun je in de winter bevriezingsletsel oplopen.
hyponatremia | de hyponatriëmie | Te veel puur water drinken kan hyponatriëmie veroorzaken.
electrolytes | de elektrolyten | Voeg elektrolyten toe aan je water.
waterborne disease | de door water overgedragen ziekte | Een door water overgedragen ziekte kan je wekenlang ziek maken.
giardia | de giardia | Giardia leeft in onbehandeld beekwater.
leptospirosis | de leptospirose; de ziekte van Weil | Leptospirose verspreidt zich na overstromingen via water.
pathogen | de ziekteverwekker | Koken doodt de meeste ziekteverwekkers.
solar still | de zonnedistilleerder | Een zonnedistilleerder levert heel weinig water op.
transpiration bag | de transpiratiezak | Bind een transpiratiezak om bebladerde takken.
foraging | het foerageren | Voedsel zoeken kost meer energie dan het oplevert.
universal edibility test | de universele eetbaarheidstest | De universele eetbaarheidstest is traag en riskant.
toxic look-alike | de giftige dubbelganger | Veel eetbare planten hebben een giftige dubbelganger.
caloric deficit | het calorietekort | Een calorietekort is normaal in een overlevingssituatie.
neurotoxic | neurotoxisch | Het gif van de gestreepte krait is neurotoxisch.
hemotoxic | hemotoxisch | Het gif van de honderdpasslang is hemotoxisch.
immobilize | immobiliseren | Immobiliseer de gebeten ledemaat.
antivenom | het tegengif | Ga naar een ziekenhuis dat tegengif heeft.
anaphylactic shock | de anafylactische shock | Meerdere hoornaarsteken kunnen een anafylactische shock veroorzaken.
epinephrine auto-injector | de adrenalinepen | Zet de adrenalinepen in de buitenkant van het dijbeen.
improvised | geïmproviseerd | We maakten een geïmproviseerde brancard.
stretcher | de brancard | Draag hem op een brancard.
evacuation | de evacuatie | De evacuatie per helikopter duurde een uur.
hoist | de lier | De helikopter tilde hem op met een lier.
triage | de triage | Triage bepaalt wie het eerst geholpen wordt.
spinal injury | het ruggengraatletsel | Verplaats iemand met ruggengraatletsel niet.
head injury | het hoofdletsel | Let op verwardheid na hoofdletsel.
concussion | de hersenschudding | Hij heeft misschien een hersenschudding.
compartment syndrome | het compartimentsyndroom | Verpletteringsletsel kan een compartimentsyndroom veroorzaken.
shock | de shock | Houd de patiënt warm om shock te voorkomen.
vital signs | de vitale functies | Controleer elke tien minuten de vitale functies.
flash flood | de plotselinge overstroming | Een plotselinge overstroming kan onder een blauwe lucht komen.
debris flow | de modderstroom | De modderstroom begroef het pad.
rockfall | de steenslag | Steenslag komt vaak voor na aardbevingen.
lightning position | de bliksemhouding | Hurk in de bliksemhouding met je voeten tegen elkaar.
afternoon thunderstorm | het middagonweer | Wees van de bergkam af voor het middagonweer.
microburst | de valwind | Een valwind kan tenten platleggen.
exposure | de blootstelling aan de elementen | Blootstelling aan de elementen doodt meer wandelaars dan dieren.
mountain climbing registration | de bergbeklimmingsregistratie | Dien je registratie voor de bergtocht in voor de reis.
search and rescue costs | de kosten van opsporing en redding | Wandelaars die de regels overtreden, moeten soms de reddingskosten betalen.
restricted area | het verboden gebied | Een verboden gebied betreden zonder vergunning is illegaal.
liability | de aansprakelijkheid | De organisator kan aansprakelijk worden gesteld voor het ongeluk.
group dynamics | de groepsdynamiek | Een slechte groepsdynamiek kan tot slechte beslissingen leiden.
leadership | het leiderschap | Duidelijk leiderschap is belangrijk in een noodsituatie.
split up | uit elkaar gaan | Ga bij slecht weer nooit als groep uit elkaar.
self-rescue | de zelfredding | Bij lichte verwondingen is zelfredding mogelijk.
assisted rescue | de redding met hulp van buitenaf | Een gebroken been vereist redding van buitenaf.
bivouac | bivakkeren | We moesten op de bergkam bivakkeren.
unplanned night out | de onverwachte nacht buiten | Bereid je voor op een onverwachte nacht buiten.
ten essentials | de tien essentiële spullen | Neem altijd de tien essentiële spullen mee.
redundancy | de redundantie; de reserve | Een reserve is belangrijk voor licht en vuur.
resourcefulness | de vindingrijkheid | Vindingrijkheid maakt van afval gereedschap.
resilience | de veerkracht | Mentale veerkracht houdt mensen in leven.
situational awareness | het situationeel bewustzijn | Situationeel bewustzijn voorkomt de meeste ongelukken.
tunnel vision | de tunnelvisie | Paniek veroorzaakt tunnelvisie.
psychological first aid | de psychologische eerste hulp | Psychologische eerste hulp helpt overlevenden het te verwerken.
post-traumatic stress | de posttraumatische stress | Sommige overlevenden lijden aan posttraumatische stress.
hindsight | de wijsheid achteraf | Achteraf is het makkelijk praten.
lessons learned | de geleerde lessen | Elk reddingsrapport bevat geleerde lessen.
complacent | zelfgenoegzaam | Zelfs experts worden zelfgenoegzaam.
humility | de nederigheid | De bergen belonen nederigheid.
shelter site | de schuilplek | Kies een schuilplek uit de buurt van dode bomen.
widowmaker | de losse dode tak | Kijk omhoog naar losse dode takken.
body heat | de lichaamswarmte | Deel lichaamswarmte om warm te blijven.
calorie-dense | calorierijk | Neem calorierijk eten mee, zoals noten.
signaling device | het signaalmiddel | Een fluitje is het goedkoopste signaalmiddel.
microfilter | het microfilter | Een microfilter verwijdert bacteriën en protozoa.
hollow-fiber membrane | het holvezelmembraan | De meeste knijpfilters gebruiken een holvezelmembraan.
pore size | de poriegrootte | Een poriegrootte van 0,1 micron houdt bacteriën tegen.
micron | de micron | Eén micron is een duizendste millimeter.
protozoa | de protozoa | Protozoa zoals giardia veroorzaken maagproblemen.
Cryptosporidium | de cryptosporidium | Cryptosporidium is bestand tegen gewoon chloor.
contact time | de inwerktijd | Chloordioxide heeft in koud water een langere inwerktijd nodig.
turbidity | de troebelheid | Sterke troebelheid maakt chemische behandeling minder effectief.
activated carbon | de actieve kool | Actieve kool verbetert de smaak en verwijdert sommige chemicaliën.
chemical contamination | de chemische verontreiniging | Koken verwijdert geen chemische verontreiniging.
agricultural runoff | de afspoeling uit de landbouw | Beken onder boerderijen kunnen landbouwafspoeling bevatten.
cross-contamination | de kruisbesmetting | Houd vuile en schone flessen gescheiden om kruisbesmetting te voorkomen.
backflush | terugspoelen | Spoel het filter terug als de doorstroming afneemt.
clog | verstoppen | Slibrijk water verstopt je filter.
freeze | bevriezen | Laat een holvezelfilter niet bevriezen.
boiling point | het kookpunt | Op grote hoogte ligt het kookpunt van water lager.
disinfect | desinfecteren | Desinfecteer het water voordat je het drinkt.
potable | drinkbaar | Is dit water drinkbaar?
provoke | uitdagen; provoceren | Daag het dier niet uit.
predatory | roofzuchtig | De meeste aanvallen zijn niet uit jacht.
defensive | defensief | Een zeug met biggen kan erg defensief zijn.
habituated | gewend aan mensen | Apen die aan mensen gewend zijn, hebben hun angst verloren.
food-conditioned | aan voedsel van mensen gewend | Dieren die aan menselijk voedsel gewend zijn, worden gevaarlijk.
bluff charge | de schijnaanval | Beren doen soms een schijnaanval.
bear spray | de berenspray | Houd de berenspray binnen handbereik.
deterrent | het afschrikmiddel | Een hard fluitje kan een goed afschrikmiddel zijn.
fight back | terugvechten | Vecht terug als een zwarte beer je aanvalt.
protect your neck | je nek beschermen | Rol je op en bescherm je nek.
post-exposure prophylaxis | de postexpositieprofylaxe | Postexpositieprofylaxe tegen hondsdolheid moet zo snel mogelijk beginnen.
rabies vaccine | het rabiësvaccin | Je hebt een reeks rabiësvaccinaties nodig.
zoonotic disease | de zoönose | Hondsdolheid is een zoönose.
tusk | de slagtand | De slagtanden van een zwijn kunnen diepe wonden veroorzaken.
envenomation | de vergiftiging | Meerdere steken kunnen een ernstige vergiftiging veroorzaken.
apex predator | het toproofdier | De Formosaanse zwarte beer is het toproofdier van Taiwan.
batten down the hatches | alles potdicht maken | Er komt een tyfoon; maak alles potdicht.
hope for the best, prepare for the worst | hoop op het beste, bereid je voor op het ergste | Hoop op het beste, bereid je voor op het ergste.
a race against time | een race tegen de klok | Water vinden was een race tegen de klok.
weather the storm | de storm doorstaan | Samen kunnen we de storm doorstaan.
go to ground | zich schuilhouden | Bij slecht weer moeten wandelaars zich tot de dageraad schuilhouden.
dig in your heels | je hakken in het zand zetten | Zet je hakken in het zand en geef niet op.
live to fight another day | een andere keer opnieuw proberen | Keer nu om, dan kun je het een andere keer opnieuw proberen.
at the eleventh hour | op het allerlaatste moment | De redding kwam op het allerlaatste moment.
lose your bearings | de weg kwijtraken | In de mist raak je makkelijk de weg kwijt.
a blessing in disguise | een geluk bij een ongeluk | De regen was een geluk bij een ongeluk.
a fighting chance | een redelijke kans | Met water maken we een redelijke kans.
in dire straits | in grote nood | Zonder eten zaten we in grote nood.
come what may | wat er ook gebeurt | Wat er ook gebeurt, we blijven bij elkaar.
a last resort | het laatste redmiddel | Insecten eten is een laatste redmiddel.
on a wing and a prayer | met veel geluk | We kwamen met veel geluk beneden.
`,
  phrases: `
A survival mindset matters more than any piece of gear. | Een overlevingsmentaliteit is belangrijker dan welk stuk uitrusting ook.
Panic causes tunnel vision and bad decisions. | Paniek veroorzaakt tunnelvisie en slechte beslissingen.
Most survival situations begin with a small mistake that snowballs. | De meeste overlevingssituaties beginnen met een kleine fout die uit de hand loopt.
Summit fever has killed more climbers than storms. | Topkoorts heeft meer klimmers gedood dan stormen.
Normalcy bias makes people ignore early warning signs. | Door de normaliteitsbias negeren mensen vroege waarschuwingssignalen.
Complacency is most dangerous on familiar trails. | Zelfgenoegzaamheid is het gevaarlijkst op bekende paden.
Decide on a turnaround time and treat it as non-negotiable. | Bepaal een omkeertijdstip en beschouw het als onaantastbaar.
Know your escape route before you need it. | Ken je uitwijkroute voordat je die nodig hebt.
In fog or a whiteout, disorientation sets in within minutes. | In mist of een whiteout raak je binnen enkele minuten gedesoriënteerd.
Use dead reckoning: direction, distance and time. | Navigeer op gegist bestek: richting, afstand en tijd.
Triangulate your position from two known landmarks. | Bepaal je positie met een kruispeiling op twee bekende herkenningspunten.
Remember to adjust for magnetic declination. | Vergeet niet te corrigeren voor de magnetische declinatie.
Use the river as a handrail and the road as a catching feature. | Gebruik de rivier als geleidelijn en de weg als opvanglijn.
Close contour lines mean steep ground. Avoid them in the dark. | Dicht op elkaar liggende hoogtelijnen betekenen steil terrein. Vermijd dat in het donker.
Lost person behavior shows that people tend to walk downhill. | Onderzoek naar vermiste personen laat zien dat mensen meestal bergafwaarts lopen.
Rescuers use that data to plan their search grid. | Redders gebruiken die gegevens om hun zoekraster te plannen.
Bright colors greatly raise the probability of detection. | Felle kleuren vergroten de opsporingskans aanzienlijk.
A large X on the ground means you need medical help. | Een grote X op de grond betekent dat je medische hulp nodig hebt.
A personal locator beacon sends your position by satellite. | Een persoonlijk noodbaken verstuurt je positie via de satelliet.
Some phones now offer emergency SOS via satellite. | Sommige telefoons bieden nu nood-SOS via satelliet.
Only activate a beacon in a real emergency. | Activeer een noodbaken alleen in een echte noodsituatie.
Rescue helicopters may use thermal imaging at night. | Reddingshelikopters gebruiken 's nachts soms warmtebeeldcamera's.
Clear a landing area and stay away from the rotor wash. | Maak een landingsplek vrij en blijf uit de buurt van de rotorwind.
The body loses heat through conduction, convection, evaporation and radiation. | Het lichaam verliest warmte door geleiding, convectie, verdamping en straling.
Lying on cold ground causes rapid heat loss by conduction. | Liggen op koude grond veroorzaakt snel warmteverlies door geleiding.
Once shivering stops, hypothermia has become severe. | Zodra het rillen stopt, is de onderkoeling ernstig geworden.
Handle a hypothermic person gently and keep them horizontal. | Behandel een onderkoeld persoon voorzichtig en houd hem horizontaal.
Rewarm the core first to avoid afterdrop. | Warm eerst de romp op om nazakken van de kerntemperatuur te voorkomen.
Don't rub frostbitten skin. | Wrijf niet over bevroren huid.
Drinking huge amounts of plain water can cause hyponatremia. | Enorme hoeveelheden puur water drinken kan hyponatriëmie veroorzaken.
Add electrolytes on long, hot days. | Voeg op lange, warme dagen elektrolyten toe.
Untreated water can carry giardia and other pathogens. | Onbehandeld water kan giardia en andere ziekteverwekkers bevatten.
Floodwater may carry leptospirosis. | Overstromingswater kan leptospirose overbrengen.
A solar still produces far less water than most people think. | Een zonnedistilleerder levert veel minder water op dan de meeste mensen denken.
Foraging usually burns more calories than it provides. | Voedsel zoeken kost meestal meer calorieën dan het oplevert.
Many edible plants have a deadly toxic look-alike. | Veel eetbare planten hebben een dodelijk giftige dubbelganger.
The universal edibility test is a last resort, not a plan. | De universele eetbaarheidstest is een laatste redmiddel, geen plan.
A caloric deficit is uncomfortable but rarely fatal in the short term. | Een calorietekort is onaangenaam, maar op korte termijn zelden dodelijk.
Krait and cobra venoms are mostly neurotoxic. | Het gif van kraits en cobra's is grotendeels neurotoxisch.
Viper venoms, like the hundred-pacer's, are mostly hemotoxic. | Addergif, zoals dat van de honderdpasslang, is grotendeels hemotoxisch.
Immobilize the limb and keep it at heart level. | Immobiliseer de ledemaat en houd hem op harthoogte.
Don't use a tight tourniquet for snakebites. | Gebruik bij slangenbeten geen strakke tourniquet.
Tell the hospital what the snake looked like so they can choose the right antivenom. | Vertel het ziekenhuis hoe de slang eruitzag, zodat ze het juiste tegengif kunnen kiezen.
Multiple hornet stings can cause anaphylactic shock or kidney failure. | Meerdere hoornaarsteken kunnen een anafylactische shock of nierfalen veroorzaken.
Use an epinephrine auto-injector at the first sign of anaphylaxis. | Gebruik bij het eerste teken van anafylaxie een adrenalinepen.
Suspect a spinal injury after any serious fall. | Houd na elke ernstige val rekening met ruggengraatletsel.
Watch for confusion or vomiting after a head injury. | Let op verwardheid of braken na hoofdletsel.
Check vital signs regularly and write them down. | Controleer regelmatig de vitale functies en schrijf ze op.
Treat for shock: keep the patient warm, flat and calm. | Behandel tegen shock: houd de patiënt warm, plat en rustig.
We improvised a stretcher from two poles and a jacket. | We improviseerden een brancard van twee stokken en een jas.
Carrying an injured person over rough ground takes many people. | Om een gewonde over ruw terrein te dragen zijn veel mensen nodig.
The helicopter used a hoist because there was nowhere to land. | De helikopter gebruikte een lier omdat er nergens geland kon worden.
Flash floods can arrive under clear blue skies. | Plotselinge overstromingen kunnen onder een strakblauwe lucht komen.
Debris flows are common after typhoons and earthquakes. | Modderstromen komen vaak voor na tyfoons en aardbevingen.
Earthquakes loosen rocks for months afterward. | Aardbevingen maken nog maandenlang stenen los.
Be off exposed ridges before the afternoon thunderstorms build. | Wees van blootgestelde bergkammen af voordat het middagonweer opkomt.
If you're caught in lightning, crouch with your feet together. | Als je door onweer wordt overvallen, hurk dan met je voeten tegen elkaar.
Exposure kills far more hikers than wild animals do. | Blootstelling aan de elementen doodt veel meer wandelaars dan wilde dieren.
Hikers who enter restricted areas may be charged search and rescue costs. | Wandelaars die verboden gebieden betreden, kunnen de kosten van opsporing en redding opgelegd krijgen.
Every rescue puts the rescuers at risk too. | Elke redding brengt ook de redders in gevaar.
Bad group dynamics lead to poor decisions. | Een slechte groepsdynamiek leidt tot slechte beslissingen.
Nobody wants to be the one who says, "Let's turn back." | Niemand wil degene zijn die zegt: "Laten we omkeren."
Clear leadership saves time in an emergency. | Duidelijk leiderschap bespaart tijd in een noodsituatie.
Never split up the group in bad weather. | Splits de groep nooit op bij slecht weer.
Self-rescue is possible for minor injuries, but a fracture needs assisted rescue. | Bij lichte verwondingen is zelfredding mogelijk, maar een breuk vereist hulp van buitenaf.
An unplanned bivouac is survivable if you're prepared. | Een onverwacht bivak is te overleven als je voorbereid bent.
Carry the ten essentials, even on a short hike. | Neem de tien essentiële spullen mee, zelfs op een korte wandeling.
Build redundancy into your light, fire and communication. | Zorg voor reserves voor licht, vuur en communicatie.
Resourcefulness turns everyday items into survival tools. | Vindingrijkheid maakt van alledaagse spullen overlevingsgereedschap.
Trash bags make excellent rain ponchos and ground sheets. | Vuilniszakken zijn uitstekende regenponcho's en grondzeilen.
Mental resilience is what keeps people alive for days. | Mentale veerkracht is wat mensen dagenlang in leven houdt.
Set small goals: make it through the next hour. | Stel kleine doelen: kom het volgende uur door.
Survivors often say they kept going for their families. | Overlevenden zeggen vaak dat ze doorgingen voor hun familie.
Psychological first aid helps survivors process what happened. | Psychologische eerste hulp helpt overlevenden te verwerken wat er gebeurd is.
Some survivors deal with post-traumatic stress for years. | Sommige overlevenden kampen jarenlang met posttraumatische stress.
Read accident reports. They're full of lessons learned. | Lees ongevalsrapporten. Ze staan vol geleerde lessen.
In hindsight, most accidents were preventable. | Achteraf gezien waren de meeste ongelukken te voorkomen.
The most dangerous phrase is "It'll be fine." | De gevaarlijkste zin is "Het komt wel goed."
Experience teaches you when to say no. | Ervaring leert je wanneer je nee moet zeggen.
Even experts get complacent. | Zelfs experts worden zelfgenoegzaam.
The mountains reward humility and punish arrogance. | De bergen belonen nederigheid en straffen arrogantie.
Preparation turns an emergency into an inconvenience. | Voorbereiding maakt van een noodgeval een ongemak.
Assume the weather will be worse than forecast. | Ga ervan uit dat het weer slechter wordt dan voorspeld.
Plan for the worst, hope for the best. | Bereid je voor op het ergste en hoop op het beste.
Tell someone your plan, and stick to it. | Vertel iemand je plan en houd je eraan.
Changing routes without telling anyone confuses rescuers. | Van route veranderen zonder iemand in te lichten brengt redders in verwarring.
Rescuers search where you said you would be. | Redders zoeken waar jij zei dat je zou zijn.
Don't let pride stop you from asking for help. | Laat trots je niet weerhouden om hulp te vragen.
Calling for help early is better than calling too late. | Vroeg hulp inroepen is beter dan te laat.
The goal is not the summit. The goal is to come home. | Het doel is niet de top. Het doel is thuiskomen.
Survival is about decisions, not about heroics. | Overleven draait om beslissingen, niet om heldendaden.
Stay curious, stay humble and stay alive. | Blijf nieuwsgierig, blijf bescheiden en blijf in leven.
Respect nature, and it will usually let you go home. | Respecteer de natuur, dan laat ze je meestal weer naar huis gaan.
A good trip is one where everyone comes back. | Een goede tocht is er een waarvan iedereen terugkomt.
The best survival story is the one that never needs to be told. | Het beste overlevingsverhaal is het verhaal dat nooit verteld hoeft te worden.
Fatigue and dehydration affect judgment long before you notice. | Vermoeidheid en uitdroging tasten je oordeel aan lang voordat je het merkt.
Eat and drink regularly to keep your thinking clear. | Eet en drink regelmatig om helder te blijven denken.
Altitude sickness can affect fit, young people too. | Hoogteziekte kan ook fitte, jonge mensen treffen.
If symptoms get worse, descending is the best treatment. | Als de klachten erger worden, is afdalen de beste behandeling.
A wet sleeping bag loses most of its warmth. | Een natte slaapzak verliest het grootste deel van zijn warmte.
Boiling is the most reliable way to disinfect water. | Koken is de betrouwbaarste manier om water te desinfecteren.
At high altitude, water boils at a lower temperature. | Op grote hoogte kookt water bij een lagere temperatuur.
A microfilter removes bacteria and protozoa, but not viruses. | Een microfilter verwijdert bacteriën en protozoa, maar geen virussen.
Chlorine dioxide also works against Cryptosporidium, given enough time. | Chloordioxide werkt ook tegen cryptosporidium, mits het lang genoeg inwerkt.
High turbidity shields germs from chemicals and UV light. | Sterke troebelheid beschermt ziektekiemen tegen chemicaliën en uv-licht.
Prefiltering extends the life of your filter. | Voorfilteren verlengt de levensduur van je filter.
Backflush the filter whenever the flow slows down. | Spoel het filter terug zodra de doorstroming afneemt.
A frozen hollow-fiber filter may be damaged, and you can't tell by looking. | Een bevroren holvezelfilter kan beschadigd zijn zonder dat je het kunt zien.
Sleep with your filter in your sleeping bag on cold nights. | Neem je filter op koude nachten mee in je slaapzak.
Never let dirty water touch the clean side of the filter. | Laat vuil water nooit de schone kant van het filter raken.
Use separate bottles for dirty and clean water. | Gebruik aparte flessen voor vuil en schoon water.
Filters and boiling don't remove pesticides or heavy metals. | Filters en koken verwijderen geen bestrijdingsmiddelen of zware metalen.
Avoid water below farms, mines or roads. | Vermijd water stroomafwaarts van boerderijen, mijnen of wegen.
Activated carbon can improve taste and remove some chemicals. | Actieve kool kan de smaak verbeteren en sommige chemicaliën verwijderen.
Combine methods: filter for protozoa, then use tablets for viruses. | Combineer methoden: filter tegen protozoa en gebruik daarna tabletten tegen virussen.
Is this water potable, or only for washing? | Is dit water drinkbaar, of alleen om je te wassen?
Most animal attacks are defensive, not predatory. | De meeste aanvallen van dieren zijn defensief, niet uit jacht.
Animals usually attack when they feel cornered or surprised. | Dieren vallen meestal aan als ze zich in het nauw gedreven of overvallen voelen.
Never get between a mother and her young. | Kom nooit tussen een moeder en haar jongen.
Feeding wildlife creates food-conditioned animals. | Wilde dieren voeren maakt ze afhankelijk van menselijk voedsel.
Habituated macaques may bite if you refuse to hand over food. | Makaken die aan mensen gewend zijn, kunnen bijten als je weigert eten af te geven.
A boar's tusks can cause deep wounds to the legs. | De slagtanden van een zwijn kunnen diepe wonden in de benen veroorzaken.
If a dog attacks, protect your face and neck. | Als een hond aanvalt, bescherm dan je gezicht en nek.
If you're knocked down, curl up and protect your neck with your hands. | Als je omver wordt gegooid, rol je dan op en bescherm je nek met je handen.
A bear will usually avoid you if it hears you coming. | Een beer gaat je meestal uit de weg als hij je hoort aankomen.
Many charges are bluff charges. Stand your ground and back away slowly. | Veel aanvallen zijn schijnaanvallen. Blijf staan en loop langzaam achteruit weg.
If a black bear makes contact, fight back with everything you have. | Als een zwarte beer je aanraakt, vecht dan terug met alles wat je hebt.
Report any bear sighting to the park rangers. | Meld elke berenwaarneming bij de parkwachters.
Rabies has been found in Taiwan's ferret-badgers since 2013. | Sinds 2013 is hondsdolheid aangetroffen bij fretdassen in Taiwan.
Rabies is almost always fatal once symptoms appear. | Hondsdolheid is bijna altijd dodelijk zodra er symptomen optreden.
Post-exposure prophylaxis is very effective if started early. | Postexpositieprofylaxe is zeer effectief als ermee op tijd wordt begonnen.
Wash the wound with soap and running water for fifteen minutes. | Was de wond vijftien minuten met zeep en stromend water.
Note what the animal looked like and where it happened. | Noteer hoe het dier eruitzag en waar het gebeurde.
Don't try to catch or kill the animal yourself. | Probeer het dier niet zelf te vangen of te doden.
Multiple wasp stings can cause serious envenomation. | Meerdere wespensteken kunnen een ernstige vergiftiging veroorzaken.
Wild animals are not pets, however cute they look. | Wilde dieren zijn geen huisdieren, hoe schattig ze er ook uitzien.
`,
});
