// 荷蘭文對照（Nederlands）：自行車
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
addDutch("cycling", {
  words: `
bike | de fiets | Ik fiets naar school.
bicycle | de fiets | Mijn fiets is blauw.
ride | fietsen; rijden | Laten we samen fietsen.
helmet | de helm | Draag altijd een helm.
wheel | het wiel | Het voorwiel is lek.
tire | de band | Mijn band is lek.
seat | het zadel | Zet het zadel iets hoger.
handlebars | het stuur | Houd het stuur vast.
pedal | trappen | Trap sneller!
chain | de ketting | De ketting is eraf gelopen.
brake | de rem | Gebruik je remmen.
bell | de bel | Bel even.
light | het licht; de lamp | Doe 's avonds je licht aan.
lock | het slot | Zet je fiets op slot.
basket | het mandje | Doe je tas in het mandje.
pump | de pomp | Ik heb een pomp nodig.
air | de lucht | De band moet opgepompt worden.
flat tire | de lekke band | Ik heb een lekke band.
fix | maken; repareren | Kun je mijn fiets maken?
bike shop | de fietsenwinkel | Breng hem naar de fietsenwinkel.
bike path | het fietspad | Fiets op het fietspad.
road | de weg | Deze weg is druk.
river | de rivier | We fietsten langs de rivier.
park | het park | Laten we in het park fietsen.
hill | de heuvel | De heuvel is steil.
uphill | bergop | Bergop fietsen is zwaar.
downhill | bergaf | Rem af als je bergaf fietst.
fast | snel | Fiets niet te snel.
slow | langzaam | Fiets hier langzaam.
stop | stoppen | Stop bij het rode licht.
go | gaan | Groen betekent rijden.
turn | afslaan | Sla hier af naar links.
left | links | Sla op de hoek linksaf.
right | rechts | Sla rechtsaf.
careful | voorzichtig | Wees voorzichtig!
safe | veilig | Is deze weg veilig?
car | de auto | Pas op voor auto's.
scooter | de scooter | Er zijn veel scooters.
traffic light | het verkeerslicht | Stop bij het verkeerslicht.
sign | het bord | Kijk naar het bord.
map | de kaart | Kijk op de kaart.
far | ver | Is het ver?
kilometer | de kilometer | We hebben 30 kilometer gefietst.
hour | het uur | We hebben twee uur gefietst.
break | de pauze | Laten we even pauzeren.
water | het water | Drink wat water.
water bottle | de bidon | Zet je bidon in de houder.
snack | de snack | Ik heb iets te eten meegenomen.
tired | moe | Mijn benen zijn moe.
legs | de benen | Mijn benen doen pijn.
sweat | zweten | Ik zweet.
sun | de zon | De zon is heet.
rain | de regen | Het begon te regenen.
wind | de wind | De wind is sterk.
fun | leuk | Fietsen is leuk.
friend | de vriend | Ik fiets met mijn vriend.
family | het gezin | We fietsen met het hele gezin.
child seat | het kinderzitje | Mijn zoon zit in het kinderzitje.
training wheels | de zijwieltjes | Haal de zijwieltjes eraf.
fall | vallen | Val niet van je fiets.
knee | de knie | Ik heb mijn knie bezeerd.
bandage | de pleister; het verband | Doe er een pleister op.
rent | huren | Laten we fietsen huren.
YouBike | de YouBike | Ik heb een YouBike gehuurd.
station | het station | Lever de fiets in bij het station.
card | de kaart | Houd je kaart ertegen om te ontgrendelen.
park the bike | de fiets parkeren | Zet de fiets hier neer.
sidewalk | de stoep | Fiets niet op de stoep.
walk your bike | je fiets aan de hand meenemen | Loop met je fiets aan de hand over de straat.
bridge | de brug | Fiets over de brug.
tunnel | de tunnel | Doe je licht aan in de tunnel.
view | het uitzicht | Wat een prachtig uitzicht!
photo | de foto | Laten we een foto maken.
ice cream | het ijsje | Laten we stoppen voor een ijsje.
morning | de ochtend | We fietsen 's ochtends.
evening | de avond | 's Avonds is het koel.
weekend | het weekend | We fietsen in het weekend.
bike race | de wielerwedstrijd | Ik heb een wielerwedstrijd gezien.
cyclist | de fietser; de wielrenner | De wielrenner is heel snel.
gloves | de handschoenen | Draag handschoenen.
glasses | de bril | Draag een bril om je ogen te beschermen.
shorts | de fietsbroek | Ik draag een fietsbroek.
bright clothes | de felle kleren | Draag felgekleurde kleren.
mountain | de berg | We fietsten de berg op.
beach | het strand | We fietsten naar het strand.
around | rond | We fietsten rond het meer.
straight | rechtdoor | Ga rechtdoor.
back | terug | Laten we nu terugfietsen.
home | naar huis | Laten we naar huis fietsen.
ready | klaar | Klaar om te gaan?
again | weer | Laten we morgen weer fietsen.
happy | blij | Ik ben blij als ik fiets.
strong | sterk | Fietsen maakt je benen sterk.
healthy | gezond | Fietsen is gezond.
gear | de versnelling | Schakel op de heuvel naar een andere versnelling.
kickstand | de standaard | Zet de standaard neer.
bike bag | de fietstas | Doe je telefoon in de fietstas.
tricycle | de driewieler | Mijn zusje rijdt op een driewieler.
balance | het evenwicht | Houd je evenwicht.
push | duwen | Duw je fiets de heuvel op.
`,
  phrases: `
Can you ride a bike? | Kun jij fietsen?
I learned to ride a bike when I was six. | Ik leerde fietsen toen ik zes was.
Let's ride bikes. | Laten we gaan fietsen.
Let's go cycling this weekend. | Laten we dit weekend gaan fietsen.
Where do you want to ride? | Waar wil je fietsen?
Let's ride along the river. | Laten we langs de rivier fietsen.
Is there a bike path? | Is er een fietspad?
Let's rent bikes. | Laten we fietsen huren.
How do I rent a YouBike? | Hoe huur ik een YouBike?
Tap your card here. | Houd je kaart hier tegenaan.
Where can I return the bike? | Waar kan ik de fiets inleveren?
Put on your helmet. | Zet je helm op.
Is your helmet on tight? | Zit je helm goed vast?
Adjust your seat. | Stel je zadel bij.
The seat is too high. | Het zadel is te hoog.
The seat is too low. | Het zadel is te laag.
Hold the handlebars with both hands. | Houd het stuur met twee handen vast.
Ride slowly. | Fiets langzaam.
Slow down! | Langzamer!
Stop! | Stop!
Use your brakes. | Gebruik je remmen.
Ring your bell. | Bel even.
Watch out for people walking. | Pas op voor voetgangers.
Watch out for cars! | Pas op voor auto's!
Ride on the right side. | Fiets aan de rechterkant.
Stop at the red light. | Stop bij het rode licht.
Turn left at the next corner. | Sla bij de volgende hoek linksaf.
Follow me. | Volg mij.
Wait for me! | Wacht op mij!
You're too fast! | Je gaat te snel!
This hill is hard. | Deze heuvel is zwaar.
Change to an easier gear. | Schakel naar een lichtere versnelling.
I have to get off and walk. | Ik moet afstappen en lopen.
Going downhill is fun! | Bergaf gaan is leuk!
Be careful going downhill. | Wees voorzichtig als je bergaf gaat.
I have a flat tire. | Ik heb een lekke band.
Do you have a pump? | Heb je een pomp?
My chain came off. | Mijn ketting is eraf gelopen.
Can you help me fix it? | Kun je me helpen het te maken?
Let's find a bike shop. | Laten we een fietsenwinkel zoeken.
Let's take a break. | Laten we even pauzeren.
I need some water. | Ik heb wat water nodig.
My legs are tired. | Mijn benen zijn moe.
I'm sweating a lot. | Ik zweet heel erg.
It's so hot today. | Het is zo warm vandaag.
The wind is really strong. | De wind is echt sterk.
It's starting to rain. | Het begint te regenen.
Let's wait under the bridge. | Laten we onder de brug wachten.
What a beautiful view! | Wat een prachtig uitzicht!
Let's take a photo here. | Laten we hier een foto maken.
How far did we ride? | Hoe ver hebben we gefietst?
We rode twenty kilometers. | We hebben twintig kilometer gefietst.
Let's stop for ice cream. | Laten we stoppen voor een ijsje.
Lock your bike. | Zet je fiets op slot.
Where can I park my bike? | Waar kan ik mijn fiets neerzetten?
Don't ride on the sidewalk. | Fiets niet op de stoep.
Walk your bike across the street. | Loop met je fiets aan de hand over de straat.
Turn on your light. It's getting dark. | Doe je licht aan. Het wordt donker.
Wear bright clothes at night. | Draag 's avonds felgekleurde kleren.
I ride my bike to school. | Ik fiets naar school.
I ride to work every day. | Ik fiets elke dag naar mijn werk.
Cycling is good for your health. | Fietsen is goed voor je gezondheid.
It's better for the environment. | Het is beter voor het milieu.
My dad is teaching me to ride. | Mijn vader leert me fietsen.
Hold on! Don't let go! | Vasthouden! Niet loslaten!
I can do it by myself now! | Ik kan het nu zelf!
Take off the training wheels. | Haal de zijwieltjes eraf.
I fell off my bike. | Ik ben van mijn fiets gevallen.
Are you hurt? | Heb je je pijn gedaan?
I scraped my knee. | Ik heb mijn knie geschaafd.
I'm okay. Let's keep going. | Het gaat wel. Laten we doorgaan.
Let's ride home now. | Laten we nu naar huis fietsen.
Thanks for riding with me. | Bedankt dat je met me meefietste.
That was so much fun! | Dat was zo leuk!
Let's ride again next weekend. | Laten we volgend weekend weer fietsen.
My bike is new. | Mijn fiets is nieuw.
I want a new bike for my birthday. | Ik wil een nieuwe fiets voor mijn verjaardag.
Which bike is yours? | Welke fiets is van jou?
The red one is mine. | De rode is van mij.
My tire needs air. | Mijn band moet opgepompt worden.
Pump up the tires before you ride. | Pomp de banden op voordat je gaat fietsen.
Check your brakes. | Controleer je remmen.
My bell is broken. | Mijn bel is kapot.
Put your bag in the basket. | Doe je tas in het mandje.
Can my little brother sit on the back? | Mag mijn broertje achterop?
No, it's not safe. | Nee, dat is niet veilig.
Taiwan has great bike paths. | Taiwan heeft geweldige fietspaden.
Many people ride around Taiwan. | Veel mensen fietsen rond Taiwan.
I want to cycle around Taiwan someday. | Ik wil ooit rond Taiwan fietsen.
Let's ride to the beach. | Laten we naar het strand fietsen.
The bike path goes along the coast. | Het fietspad loopt langs de kust.
I love riding in the morning. | Ik fiets heel graag 's ochtends.
The air is fresh and cool. | De lucht is fris en koel.
Ready? Let's go! | Klaar? We gaan!
Keep pedaling! | Blijf trappen!
Almost there! | Bijna daar!
We made it! | We hebben het gehaald!
I'm proud of you! | Ik ben trots op je!
Let's ride to the park. | Laten we naar het park fietsen.
My bike is too small for me now. | Mijn fiets is nu te klein voor me.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("cycling", {
  words: `
road bike | de racefiets | Een racefiets is licht en snel.
mountain bike | de mountainbike | Ik rijd op trails met een mountainbike.
folding bike | de vouwfiets | Een vouwfiets past in de metro.
e-bike | de e-bike | Een e-bike helpt op heuvels.
gravel bike | de gravelbike | Een gravelbike kan goed overweg met onverharde wegen.
frame | het frame | Het frame is van aluminium.
fork | de voorvork | De voorvork vangt hobbels op.
derailleur | de derailleur | De achterderailleur moet afgesteld worden.
cassette | de cassette | Ik heb mijn cassette vervangen.
crankset | het crankstel | Het crankstel heeft twee kettingbladen.
chainring | het kettingblad | Schakel naar het kleine kettingblad.
shifter | de schakelaar | Mijn schakelaar zit stroef.
gear ratio | de overbrengingsverhouding | Een lichte overbrenging helpt bij beklimmingen.
inner tube | de binnenband | Neem een reservebinnenband mee.
puncture | de lekke band | Ik kreeg een lekke band door glas.
tire levers | de bandenlichters | Gebruik bandenlichters om de band eraf te halen.
mini pump | het minipompje | Houd een minipompje op je fiets.
multi-tool | de multitool | Met een multitool los je de meeste problemen op.
tire pressure | de bandenspanning | Controleer je bandenspanning.
saddle | het zadel | Een goed zadel voorkomt pijn.
saddle height | de zadelhoogte | Stel je zadelhoogte bij.
bike fit | de fietsafstelling | Een goede fietsafstelling kan kniepijn voorkomen.
clipless pedals | de klikpedalen | Klikpedalen verhogen de efficiëntie.
cleats | de schoenplaatjes | Mijn schoenplaatjes klikken in de pedalen.
cycling shoes | de fietsschoenen | Fietsschoenen hebben stijve zolen.
jersey | het fietsshirt | Mijn fietsshirt heeft zakken op de rug.
bib shorts | de koersbroek met bretels | Een koersbroek met bretels zit comfortabeler.
chamois | de zeem | De zeem vermindert wrijving.
chamois cream | de zeemcrème | Gebruik zeemcrème bij lange ritten.
cycling computer | de fietscomputer | Mijn fietscomputer toont de snelheid.
cadence | de trapfrequentie | Houd je trapfrequentie rond de 90.
average speed | de gemiddelde snelheid | Mijn gemiddelde snelheid was 25 km/u.
climb | de beklimming | De beklimming is tien kilometer lang.
descent | de afdaling | Neem de afdaling rustig.
switchback | de haarspeldbocht | De weg heeft veel haarspeldbochten.
gradient | het stijgingspercentage | Het stijgingspercentage is 10 procent.
headwind | de tegenwind | We fietsten tegen de wind in.
tailwind | de rugwind | De rugwind hielp ons.
crosswind | de zijwind | Zijwind is gevaarlijk op bruggen.
group ride | de groepsrit | Op zondag rijd ik mee met een groepsrit.
paceline | het treintje | Rij in een treintje om energie te sparen.
drafting | in het wiel rijden | In het wiel rijden bespaart tot 30 procent energie.
hand signals | de handsignalen | Gebruik handsignalen in een groep.
point out | aanwijzen | Wijs gaten in de weg aan voor de renners achter je.
pothole | het gat in de weg | Pas op voor dat gat!
gravel | het grind | Rij langzamer op grind.
bike lane | de fietsstrook | Gebruik de fietsstrook.
round-the-island | rond het eiland | Ik heb een rit rond het eiland gemaakt.
cycling route | de fietsroute | Route 1 is de belangrijkste fietsroute van Taiwan.
rest stop | de rustplaats | Supermarktjes zijn geweldige rustplaatsen.
convenience store | de buurtsuper; de supermarkt | We vulden ons water bij in een supermarktje.
support van | het volgbusje | Een volgbusje vervoerde onze bagage.
tour group | de fietsreisgroep | We sloten ons aan bij een fietsreisgroep.
bike rental | de fietsverhuur | Bij het station is fietsverhuur.
bike rack | het fietsenrek | Zet je fiets vast aan het fietsenrek.
U-lock | het beugelslot | Een beugelslot is sterker dan een kabelslot.
theft | de diefstal | Fietsdiefstal komt veel voor.
reflector | de reflector | Zet een reflector op je wiel.
front light | het voorlicht | Mijn voorlicht is heel fel.
tail light | het achterlicht | Doe je achterlicht aan.
visibility | de zichtbaarheid | Felle kleren verbeteren de zichtbaarheid.
crash | de valpartij | Hij kwam ten val in de afdaling.
road rash | de schaafwonden | Ik heb schaafwonden op mijn arm.
collarbone | het sleutelbeen | Hij brak zijn sleutelbeen bij een val.
saddle sore | de zadelpijn | Van lange ritten krijg ik zadelpijn.
numb hands | de gevoelloze handen | Verander je handpositie om gevoelloze handen te voorkomen.
bonk | de hongerklop | Eet voordat je een hongerklop krijgt.
energy bar | de energiereep | Ik eet elk uur een energiereep.
hydration | het drinken | Genoeg drinken is belangrijk in de hitte.
electrolytes | de elektrolyten | Voeg elektrolyten toe aan je water.
Strava | de Strava | Ik zet mijn ritten op Strava.
segment | het segment | Ik haalde een top tien op het segment.
KOM | de KOM; de bergkoning | Hij is de KOM op die klim.
century ride | de rit van 100 mijl | Een century ride is 100 mijl.
Gran Fondo | de Gran Fondo | Ik heb me ingeschreven voor een Gran Fondo.
time trial | de tijdrit | De tijdrit was 40 kilometer.
peloton | het peloton | Het peloton haalde de kopgroep in.
breakaway | de ontsnapping; de kopgroep | Drie renners vormden een kopgroep.
sprint finish | de sprint | Het kwam aan op een sprint.
yellow jersey | de gele trui | Hij draagt de gele trui.
Tour de France | de Tour de France | Ik kijk elke juli naar de Tour de France.
Tour de Taiwan | de Tour de Taiwan | De Tour de Taiwan trekt profploegen aan.
Wuling | de Wuling | De Wuling beklimmen is de droom van elke wielrenner.
indoor trainer | de fietstrainer | Als het regent, rijd ik op een fietstrainer.
Zwift | de Zwift | In de winter race ik op Zwift.
spin class | de spinningles | Ik ga twee keer per week naar spinning.
commute by bike | met de fiets naar het werk gaan | Ik ga elke dag met de fiets naar mijn werk.
bike-friendly | fietsvriendelijk | Taipei wordt steeds fietsvriendelijker.
bike maintenance | het fietsonderhoud | Leer de basis van fietsonderhoud.
lube | smeren | Smeer je ketting elke week.
clean the chain | de ketting schoonmaken | Maak de ketting schoon na regen.
true a wheel | een wiel richten | De monteur kan een wiel in een paar minuten richten.
spoke | de spaak | Er is een spaak gebroken.
chain drop | de afgelopen ketting | Door een afgelopen ketting stond ik stil op de klim.
brake pads | de remblokjes | Vervang je remblokjes.
quick release | de snelspanner | Open de snelspanner om het wiel eruit te halen.
thru-axle | de steekas | Fietsen met schijfremmen hebben een steekas.
cable | de kabel | De remkabel zit los.
bottle cage | de bidonhouder | Mijn bidonhouder is kapot.
saddle bag | het zadeltasje | Bewaar je gereedschap in een zadeltasje.
like riding a bike | zoals fietsen, dat verleer je niet | Geen zorgen, dat verleer je niet.
back in the saddle | weer in het zadel | Het is fijn om weer in het zadel te zitten.
on a roll | op dreef | We zijn goed op dreef!
uphill battle | een zware strijd | Het is een zware strijd.
downhill from here | vanaf hier gaat het vanzelf | Vanaf hier gaat het vanzelf.
spin your wheels | je tijd verdoen | Verdoe je tijd niet met kleine klusjes.
the wheels came off | alles liep in het honderd | Aan het einde liep alles in het honderd.
get in gear | in actie komen | Kom in actie, we zijn laat!
shift gears | overschakelen | Laten we overschakelen en het over geld hebben.
put the brakes on | op de rem trappen | Trap op de rem bij de uitgaven.
on two wheels | op twee wielen | Ik verken de stad op twee wielen.
pedal power | trapkracht | Het is allemaal trapkracht!
a bumpy ride | een hobbelige rit | Het was een hobbelige rit.
take a spin | een rondje maken | Laten we een rondje rond het meer maken.
reinvent the wheel | het wiel opnieuw uitvinden | Je hoeft het wiel niet opnieuw uit te vinden.
`,
  phrases: `
I'm planning to cycle around Taiwan next month. | Ik ben van plan volgende maand rond Taiwan te fietsen.
It usually takes about nine days. | Het duurt meestal ongeveer negen dagen.
I'll ride around 100 kilometers a day. | Ik fiets ongeveer 100 kilometer per dag.
Most people ride counterclockwise. | De meeste mensen fietsen tegen de klok in.
The east coast is the most beautiful part. | De oostkust is het mooiste deel.
The South Link Highway has some tough climbs. | De South Link Highway heeft een paar zware beklimmingen.
Convenience stores make great rest stops. | Supermarktjes zijn geweldige rustplaatsen.
Some stores have bike repair kits and pumps. | Sommige winkels hebben reparatiesets en pompen voor fietsen.
Many police stations offer water and rest for cyclists. | Veel politiebureaus bieden water en rust aan fietsers.
I joined a cycling tour with a support van. | Ik deed mee aan een fietstocht met een volgbusje.
The support van carries our luggage. | Het volgbusje vervoert onze bagage.
I'm riding a road bike this time. | Deze keer rijd ik op een racefiets.
A road bike is fast on smooth roads. | Een racefiets is snel op gladde wegen.
A mountain bike is better for trails. | Een mountainbike is beter voor trails.
I'm thinking about getting an e-bike. | Ik overweeg een e-bike te kopen.
E-bikes make hills much easier. | Met een e-bike zijn heuvels veel makkelijker.
A folding bike is easy to take on the train. | Een vouwfiets neem je makkelijk mee in de trein.
I need to get a proper bike fit. | Ik moet mijn fiets goed laten afstellen.
My knees hurt after long rides. | Mijn knieën doen pijn na lange ritten.
Your saddle might be too low. | Misschien staat je zadel te laag.
I'm using clipless pedals now. | Ik gebruik nu klikpedalen.
It took a while to get used to clipping in. | Het duurde even voordat ik gewend was aan het inklikken.
I fell over at a red light because I couldn't unclip. | Ik viel om bij een rood licht omdat ik niet kon uitklikken.
Everyone falls over once with clipless pedals. | Iedereen valt een keer om met klikpedalen.
Keep your cadence around ninety. | Houd je trapfrequentie rond de negentig.
Shift to a lower gear before the climb. | Schakel voor de beklimming naar een lichtere versnelling.
Don't shift under heavy load. | Schakel niet als je hard trapt.
Stay seated on long climbs. | Blijf zitten bij lange beklimmingen.
Stand up on the steep parts. | Ga op de steile stukken op de pedalen staan.
Brake before the corner, not in it. | Rem voor de bocht, niet erin.
Look where you want to go. | Kijk waar je heen wilt.
Watch out for gravel on the descent. | Pas op voor grind in de afdaling.
Point out potholes to the riders behind you. | Wijs gaten in de weg aan voor de renners achter je.
Use hand signals when you turn. | Geef richting aan met je hand als je afslaat.
Ride single file on busy roads. | Rij achter elkaar op drukke wegen.
I joined a group ride on Sunday. | Ik reed zondag mee met een groepsrit.
We rode in a paceline. | We reden in een treintje.
Take your turn at the front. | Neem je beurt op kop.
Drafting saves a lot of energy. | In het wiel rijden bespaart veel energie.
Don't overlap wheels. | Laat je voorwiel niet naast het achterwiel van je voorganger komen.
We rode into a headwind all the way back. | We hadden de hele terugweg tegenwind.
The tailwind was amazing. | De rugwind was geweldig.
I got a puncture from a piece of glass. | Ik kreeg een lekke band door een stuk glas.
Do you know how to change an inner tube? | Weet je hoe je een binnenband vervangt?
Always carry a spare tube and tire levers. | Neem altijd een reservebinnenband en bandenlichters mee.
I use tubeless tires now. | Ik gebruik nu tubeless banden.
Check your tire pressure before every ride. | Controleer voor elke rit je bandenspanning.
My chain needs lubing. | Mijn ketting moet gesmeerd worden.
Clean your chain after riding in the rain. | Maak je ketting schoon na een rit in de regen.
My gears keep slipping. | Mijn versnellingen blijven overslaan.
The derailleur needs adjusting. | De derailleur moet afgesteld worden.
My brake pads are worn out. | Mijn remblokjes zijn versleten.
The bike shop is very busy on weekends. | In het weekend is het erg druk in de fietsenwinkel.
How much is a basic service? | Hoeveel kost een basisonderhoud?
I upload all my rides to Strava. | Ik zet al mijn ritten op Strava.
I got a personal record on that climb. | Ik heb een persoonlijk record gereden op die klim.
What's your average speed? | Wat is je gemiddelde snelheid?
I averaged 25 kilometers an hour. | Ik reed gemiddeld 25 kilometer per uur.
I ride an indoor trainer when it rains. | Als het regent, rijd ik op een fietstrainer.
I race on Zwift in the winter. | In de winter race ik op Zwift.
I go to spin class twice a week. | Ik ga twee keer per week naar spinning.
I'm training for a Gran Fondo. | Ik train voor een Gran Fondo.
My goal is to climb Wuling. | Mijn doel is de Wuling te beklimmen.
It's the highest road in Taiwan. | Het is de hoogste weg van Taiwan.
The climb is over fifty kilometers long. | De beklimming is meer dan vijftig kilometer lang.
Eat before you're hungry. | Eet voordat je honger hebt.
Drink before you're thirsty. | Drink voordat je dorst hebt.
I bonked halfway up the mountain. | Halverwege de berg kreeg ik een hongerklop.
Bring energy bars and gels. | Neem energierepen en gels mee.
Add electrolytes to your water bottle. | Doe elektrolyten in je bidon.
Padded shorts make long rides comfortable. | Met een gevoerde fietsbroek zijn lange ritten comfortabel.
Use chamois cream to prevent saddle sores. | Gebruik zeemcrème om zadelpijn te voorkomen.
My hands go numb on long rides. | Mijn handen worden gevoelloos bij lange ritten.
Change your hand position often. | Verander vaak je handpositie.
I commute by bike every day. | Ik ga elke dag met de fiets naar mijn werk.
There's a shower at my office. | Er is een douche op mijn kantoor.
Taipei has a lot of riverside bike paths. | Taipei heeft veel fietspaden langs de rivier.
The bike lanes in the city are getting better. | De fietsstroken in de stad worden beter.
Some drivers don't respect cyclists. | Sommige automobilisten hebben geen respect voor fietsers.
Stay out of the truck's blind spot. | Blijf uit de dode hoek van de vrachtwagen.
Watch out for car doors opening. | Pas op voor openzwaaiende autodeuren.
Use a front and rear light, even in the day. | Gebruik voor- en achterlicht, zelfs overdag.
A U-lock is safer than a cable lock. | Een beugelslot is veiliger dan een kabelslot.
My bike was stolen last year. | Mijn fiets is vorig jaar gestolen.
Register your bike so it can be found. | Registreer je fiets zodat hij teruggevonden kan worden.
Did you watch the Tour de France? | Heb je de Tour de France gezien?
He's wearing the yellow jersey. | Hij draagt de gele trui.
The breakaway was caught near the finish. | De kopgroep werd vlak voor de finish ingehaald.
It came down to a sprint finish. | Het kwam aan op een sprint.
The peloton is moving very fast. | Het peloton rijdt heel snel.
The Tour de Taiwan brings pro teams here every year. | De Tour de Taiwan brengt elk jaar profploegen hierheen.
Many famous bike brands are made in Taiwan. | Veel bekende fietsmerken worden in Taiwan gemaakt.
Taichung is the center of Taiwan's bike industry. | Taichung is het centrum van de Taiwanese fietsindustrie.
Cycling is a great way to see the countryside. | Fietsen is een geweldige manier om het platteland te zien.
The mountains in Taiwan are a cyclist's paradise. | De bergen van Taiwan zijn een paradijs voor wielrenners.
I'll send you photos from the east coast. | Ik stuur je foto's van de oostkust.
Enjoy the ride! | Geniet van de rit!
Safe riding! | Fiets veilig!
What size frame do you ride? | Welke framemaat heb jij?
Let's meet at the bike shop at seven. | Laten we om zeven uur afspreken bij de fietsenwinkel.
`,
});

// ---------- 高級 Advanced ----------
addDutch("cycling", {
  words: `
FTP | de FTP | Mijn FTP is 250 watt.
power meter | de vermogensmeter | Een vermogensmeter meet je vermogen.
watts | de watt | Hij reed gemiddeld 300 watt.
watts per kilo | het vermogen per kilo | Klimmen hangt af van watt per kilo.
normalized power | het genormaliseerd vermogen | Genormaliseerd vermogen weerspiegelt wisselende inspanningen.
training stress score | de trainingsbelastingsscore | De trainingsbelasting van vandaag was 120.
power zones | de vermogenszones | Train in specifieke vermogenszones.
sweet spot | de sweet spot | Sweetspot-intervallen bouwen efficiënt uithoudingsvermogen op.
VO2 max intervals | de VO2max-intervallen | VO2max-intervallen zijn ontzettend zwaar.
threshold intervals | de drempelintervallen | Drempelintervallen verhogen je FTP.
base miles | de basiskilometers | De winter is voor basiskilometers.
structured training | de gestructureerde training | Gestructureerd trainen werkt beter dan zomaar rondrijden.
aerodynamics | de aerodynamica | Aerodynamica telt het meest bij hoge snelheid.
CdA | de CdA | Door je CdA te verlagen bespaar je watt.
aero position | de aerohouding | Houd op vlakke wegen een aerohouding aan.
wind tunnel | de windtunnel | Profs testen hun houding in een windtunnel.
aero helmet | de aerohelm | Een aerohelm bespaart tijd in tijdritten.
deep-section wheels | de hoge velgen | Wielen met hoge velgen zijn snel maar zwaar.
disc brakes | de schijfremmen | Schijfremmen werken beter in de regen.
rim brakes | de velgremmen | Velgremmen zijn lichter.
tubeless tires | de tubeless banden | Tubeless banden dichten kleine lekken.
rolling resistance | de rolweerstand | Bredere banden kunnen een lagere rolweerstand hebben.
carbon frame | het carbon frame | Een carbon frame is licht en stijf.
stiffness | de stijfheid | De stijfheid van het frame verbetert de krachtoverbrenging.
compliance | het comfort; de vering | Comfort maakt lange ritten aangenaam.
geometry | de geometrie | Een racegeometrie is agressief.
stack and reach | stack en reach | Stack en reach bepalen de framemaat.
electronic shifting | het elektronisch schakelen | Elektronisch schakelen is nauwkeurig.
groupset | de groep | Hij heeft zijn groep geüpgraded.
compact crankset | het compact crankstel | Een compact crankstel helpt bij beklimmingen.
climbing gear | het klimverzet | Gebruik je klimverzet op tijd.
pacing strategy | de tempostrategie | Een goede tempostrategie voorkomt dat je opblaast.
going into the red | in het rood gaan | Als je op een klim in het rood gaat, betaal je dat later.
recovery ride | de herstelrit | Vandaag is een rustige herstelrit.
carbohydrate intake | de koolhydraatinname | Profs streven naar 90 gram koolhydraten per uur.
glycogen | het glycogeen | Lange ritten putten het glycogeen uit.
heat adaptation | de hitte-aanpassing | Wennen aan de hitte helpt in de Taiwanese zomer.
altitude | de hoogte | De Wuling ligt op meer dan 3.000 meter hoogte.
hors catégorie | buiten categorie | Het is een beklimming buiten categorie.
King of the Mountains | de bergkoning | Hij won de bolletjestrui.
general classification | het algemeen klassement | Ze leidt het algemeen klassement.
stage race | de etappekoers | Een etappekoers duurt meerdere dagen.
domestique | de knecht | Een knecht offert zich op voor de kopman.
team leader | de kopman | De kopman spaart energie voor de beklimmingen.
lead-out train | de sprinttrein | De sprinttrein zette de sprint op.
echelon | de waaier | Door zijwind brak het peloton in waaiers.
attack | aanvallen | Hij viel aan op de laatste klim.
bridge across | de oversteek maken | Ze probeerde de oversteek naar de kopgroep te maken.
neutral service | de neutrale wagen | De neutrale wagen gaf hem een nieuw wiel.
team car | de ploegleiderswagen | De ploegleiderswagen volgde de renners.
UCI | de UCI | De UCI bepaalt de materiaalregels.
WorldTour | de WorldTour | Hij rijdt voor een WorldTour-ploeg.
doping | de doping | Dopingschandalen achtervolgden het wielrennen jarenlang.
EPO | de epo | Epo verhoogt het aantal rode bloedcellen.
mechanical doping | de motorfraude | Fietsen worden gescand op motorfraude.
whereabouts | de verblijfsgegevens | Renners moeten hun verblijfsgegevens doorgeven voor controles.
infrastructure | de infrastructuur | Betere infrastructuur zet meer mensen op de fiets.
protected bike lane | het vrijliggende fietspad | Vrijliggende fietspaden verminderen het aantal gewonden.
road sharing | het delen van de weg | De weg delen vraagt wederzijds respect.
vulnerable road users | de kwetsbare verkeersdeelnemers | Fietsers zijn kwetsbare verkeersdeelnemers.
dooring | het dooring-ongeval | Openzwaaiende autodeuren veroorzaken veel verwondingen in de stad.
blind spot | de dode hoek | Blijf uit de dode hoek van een vrachtwagen.
right hook | de rechtsafslaande auto | Een ongeval met een rechtsafslaande auto gebeurt als een auto je pad kruist.
helmet law | de helmplicht | Over de helmplicht wordt in veel landen gediscussieerd.
micromobility | de micromobiliteit | Micromobiliteit verandert het stadsvervoer.
bike-sharing | het deelfietsen | Deelfietsen breidde zich snel uit.
last mile | de laatste kilometer | Fietsen lossen het probleem van de laatste kilometer op.
modal shift | de verschuiving naar andere vervoerswijzen | Een verschuiving naar de fiets vermindert de uitstoot.
active transport | het actief vervoer | Actief vervoer verbetert de volksgezondheid.
cycling tourism | het fietstoerisme | Fietstoerisme brengt inkomsten naar dorpen op het platteland.
bike industry | de fietsindustrie | De Taiwanese fietsindustrie is wereldberoemd.
OEM | de OEM-productie | Veel wereldmerken laten produceren in Taiwanese OEM-fabrieken.
supply chain | de toeleveringsketen | De toeleveringsketen voor fietsen raakte verstoord tijdens de pandemie.
Giant | Giant | Giant is een Taiwanees fietsmerk.
Merida | Merida | Merida maakt ook fietsen in Taiwan.
Taichung | Taichung | Taichung is het centrum van de fietsindustrie.
e-bike market | de e-bikemarkt | De e-bikemarkt groeit hard.
battery range | het accubereik | Het accubereik beperkt lange ritten met de e-bike.
pedal assist | de trapondersteuning | Met trapondersteuning zijn heuvels makkelijk.
throttle | de gashendel | Sommige e-bikes hebben een gashendel.
regulation | de regelgeving | De regelgeving voor e-bikes verschilt per land.
cycling culture | de fietscultuur | De fietscultuur is sterk in Nederland.
gravel racing | het gravelracen | Gravelracen is enorm populair geworden.
bikepacking | het bikepacken | Bikepacken combineert kamperen en fietsen.
ultra-distance | de ultra-afstand | Ultra-afstandsraces doorkruisen hele landen.
self-supported | zonder externe hulp | De race is volledig zonder externe hulp.
brevet | de brevet | Een brevet van 600 kilometer duurt tot 40 uur.
randonneuring | het randonneuren | Randonneuren is geen race; het draait om uitrijden.
bike fitter | de fietsafsteller | Een fietsafsteller loste mijn kniepijn op.
overuse injury | de overbelastingsblessure | Een overbelastingsblessure begint vaak in de knie.
lower back pain | de lage rugpijn | Lage rugpijn kan komen door een slecht afgestelde fiets.
core strength | de rompkracht | Rompkracht helpt je stabiel te blijven.
off-season | het tussenseizoen | Gebruik het tussenseizoen voor krachttraining.
lactate threshold | de lactaatdrempel | Je FTP ligt dicht bij je lactaatdrempel.
fatigue resistance | de vermoeidheidsbestendigheid | Bestand zijn tegen vermoeidheid beslist grote rondes.
durability | de duurzaamheid; het volhoudvermogen | Volhoudvermogen betekent laat in een koers nog vermogen leveren.
marginal gains | de marginale winsten | Marginale winsten tellen op tot de overwinning.
aero socks | de aerosokken | Zelfs aerosokken besparen watt.
crit | het criterium | Een criterium is een korte, snelle wedstrijd op een afgesloten parcours.
cobbles | de kasseien | De kasseien in Roubaix zijn meedogenloos.
a fifth wheel | het vijfde wiel aan de wagen | Ik voelde me het vijfde wiel aan de wagen.
the squeaky wheel gets the grease | wie het hardst schreeuwt, krijgt het meest | Wie het hardst schreeuwt, krijgt het meest.
wheels within wheels | een ingewikkeld web | Het is een ingewikkeld web van belangen.
in the slipstream | in het kielzog | Kleine bedrijven varen in het kielzog van grote.
coast along | op de automatische piloot | Ga op school niet op de automatische piloot.
gear up | zich klaarmaken | Laten we ons klaarmaken voor de wedstrijd.
grease the wheels | de boel smeren | Een klein cadeautje kan de boel smeren.
hit a speed bump | tegen een hobbel aanlopen | We liepen tegen een hobbel aan.
the uphill climb | de zware klim | De zware klim is de moeite waard.
a vicious cycle | een vicieuze cirkel | Het is een vicieuze cirkel.
full circle | rond | De cirkel is rond.
pedal to the metal | vol gas | Het is nu vol gas.
lose your balance | je evenwicht verliezen | Verlies je evenwicht niet.
in the fast lane | op de snelweg van het leven | Het leven op hoge snelheid is vermoeiend.
the wheel of fortune | het rad van fortuin | Het rad van fortuin blijft draaien.
`,
  phrases: `
I train by power, not by heart rate. | Ik train op vermogen, niet op hartslag.
My FTP has gone up twenty watts this season. | Mijn FTP is dit seizoen twintig watt gestegen.
On long climbs, watts per kilo is everything. | Op lange beklimmingen draait alles om watt per kilo.
Normalized power reflects how hard a variable ride really was. | Genormaliseerd vermogen laat zien hoe zwaar een wisselende rit echt was.
Training stress score helps me manage fatigue. | De trainingsbelastingsscore helpt me mijn vermoeidheid te beheersen.
Most of my training is in zone 2. | Het meeste van mijn training is in zone 2.
Sweet spot intervals give a lot of benefit for the time. | Sweetspot-intervallen leveren veel op voor de tijd die je erin steekt.
VO2 max intervals are short but brutal. | VO2max-intervallen zijn kort maar meedogenloos.
Structured training beats junk miles. | Gestructureerd trainen werkt beter dan zinloze kilometers.
Base miles in the winter pay off in the summer. | Basiskilometers in de winter betalen zich uit in de zomer.
Fatigue resistance decides who wins a long race. | Bestand zijn tegen vermoeidheid beslist wie een lange koers wint.
Durability means producing the same power after five hours. | Volhoudvermogen betekent na vijf uur nog hetzelfde vermogen leveren.
Fueling at 90 grams of carbs an hour is now normal for pros. | Voor profs is 90 gram koolhydraten per uur nu normaal.
Gut training lets you absorb more carbohydrate. | Met darmtraining kun je meer koolhydraten opnemen.
Heat adaptation is essential for summer riding in Taiwan. | Wennen aan de hitte is essentieel om in de Taiwanese zomer te fietsen.
Pace the climb; don't go into the red early. | Verdeel je krachten op de klim; ga niet te vroeg in het rood.
Riding just below threshold is sustainable for about an hour. | Net onder je drempel rijden hou je ongeveer een uur vol.
Aerodynamics matter more than weight on flat roads. | Op vlakke wegen is aerodynamica belangrijker dan gewicht.
Your body creates most of the drag, not the bike. | Je lichaam veroorzaakt de meeste weerstand, niet de fiets.
Lowering your CdA can save more watts than a new frame. | Je CdA verlagen kan meer watt besparen dan een nieuw frame.
Pros test their positions in wind tunnels. | Profs testen hun houding in windtunnels.
Deep-section wheels are fast but tricky in crosswinds. | Wielen met hoge velgen zijn snel maar lastig bij zijwind.
Disc brakes give better control in wet conditions. | Schijfremmen geven meer controle bij nat weer.
Wider tires often have lower rolling resistance. | Bredere banden hebben vaak een lagere rolweerstand.
Tubeless tires can run at lower pressure for comfort and grip. | Tubeless banden kunnen met een lagere druk rijden voor comfort en grip.
Frame stiffness improves power transfer, but compliance improves comfort. | Een stijf frame verbetert de krachtoverbrenging, maar vering verbetert het comfort.
Stack and reach tell you more than frame size. | Stack en reach zeggen meer dan de framemaat.
Electronic shifting is precise and almost maintenance-free. | Elektronisch schakelen is nauwkeurig en bijna onderhoudsvrij.
A compact crankset is the sensible choice for mountains. | Een compact crankstel is de verstandige keuze voor de bergen.
Marginal gains add up to big advantages. | Marginale winsten tellen op tot grote voordelen.
In a stage race, the general classification rewards consistency. | In een etappekoers beloont het algemeen klassement constantheid.
Domestiques sacrifice their own chances for the leader. | Knechten offeren hun eigen kansen op voor de kopman.
A good lead-out train delivers the sprinter at full speed. | Een goede sprinttrein zet de sprinter op volle snelheid af.
Crosswinds split the peloton into echelons. | Zijwind breekt het peloton in waaiers.
Positioning before a climb is half the battle. | Een goede positie voor een klim is het halve werk.
Attacks on the steepest section do the most damage. | Aanvallen op het steilste stuk richten de meeste schade aan.
She bridged across to the breakaway alone. | Ze maakte in haar eentje de oversteek naar de kopgroep.
The cobbles of Paris-Roubaix destroy bikes and riders alike. | De kasseien van Parijs-Roubaix slopen zowel fietsen als renners.
Doping scandals nearly destroyed professional cycling. | Dopingschandalen hebben het profwielrennen bijna kapotgemaakt.
The biological passport changed the culture of the sport. | Het biologisch paspoort veranderde de cultuur van de sport.
Riders must report their whereabouts for out-of-competition tests. | Renners moeten hun verblijfsgegevens doorgeven voor controles buiten wedstrijden.
Officials now scan bikes for hidden motors. | Officials scannen fietsen nu op verborgen motortjes.
Cycling infrastructure determines how many people ride. | De fietsinfrastructuur bepaalt hoeveel mensen fietsen.
Protected bike lanes make cycling feel safe for everyone. | Vrijliggende fietspaden geven iedereen een veilig gevoel op de fiets.
Painted lanes alone don't stop cars from cutting in. | Alleen geschilderde strepen houden auto's niet tegen.
Cyclists are vulnerable road users and need legal protection. | Fietsers zijn kwetsbare verkeersdeelnemers en hebben wettelijke bescherming nodig.
Dooring is one of the most common urban cycling injuries. | Openzwaaiende autodeuren zijn een van de meest voorkomende oorzaken van fietsongelukken in de stad.
Large trucks have deadly blind spots. | Grote vrachtwagens hebben dodelijke dode hoeken.
Mandatory helmet laws may discourage casual cycling. | Een helmplicht kan mensen ontmoedigen om gewoon even te fietsen.
Bike-sharing systems have transformed urban mobility. | Deelfietssystemen hebben de mobiliteit in de stad veranderd.
Bikes are an ideal solution for the last mile. | Fietsen zijn een ideale oplossing voor de laatste kilometer.
A modal shift from cars to bikes cuts emissions and congestion. | Een verschuiving van auto naar fiets vermindert uitstoot en files.
Active transport brings major public health benefits. | Actief vervoer levert grote voordelen op voor de volksgezondheid.
Cycling tourism brings money into rural communities. | Fietstoerisme brengt geld naar plattelandsgemeenschappen.
Taiwan's government has promoted round-the-island cycling as a rite of passage. | De Taiwanese overheid promoot het fietsen rond het eiland als een overgangsritueel.
Taiwan is a powerhouse of the global bike industry. | Taiwan is een grootmacht in de wereldwijde fietsindustrie.
Many top brands rely on Taiwanese factories for their frames. | Veel topmerken laten hun frames maken in Taiwanese fabrieken.
The pandemic created a bike boom and then a glut of stock. | De pandemie zorgde voor een fietshausse en daarna voor overvolle voorraden.
Supply chain disruptions left shops with no bikes to sell. | Door verstoringen in de toeleveringsketen hadden winkels geen fietsen meer te koop.
The e-bike market is growing faster than any other segment. | De e-bikemarkt groeit sneller dan elk ander segment.
E-bike regulations limit motor power and top speed. | De regels voor e-bikes beperken het motorvermogen en de topsnelheid.
Battery fires have raised safety concerns about cheap e-bikes. | Accubranden hebben zorgen opgeroepen over de veiligheid van goedkope e-bikes.
Gravel racing has exploded in popularity. | Gravelracen is explosief populair geworden.
Bikepacking combines adventure, camping and cycling. | Bikepacken combineert avontuur, kamperen en fietsen.
Ultra-distance races push riders to the limits of sleep deprivation. | Ultra-afstandsraces drijven renners tot de grens van slaapgebrek.
Self-supported racing means no outside help at all. | Racen zonder externe hulp betekent helemaal geen hulp van buitenaf.
Randonneuring is about endurance, not speed. | Bij randonneuren draait het om uithoudingsvermogen, niet om snelheid.
A professional bike fit can prevent years of pain. | Een professionele fietsafstelling kan jarenlange pijn voorkomen.
Knee pain usually points to saddle height or cleat position. | Kniepijn wijst meestal op de zadelhoogte of de stand van de schoenplaatjes.
Lower back pain often comes from weak core muscles. | Lage rugpijn komt vaak door zwakke rompspieren.
Strength training in the off-season prevents injuries. | Krachttraining in het tussenseizoen voorkomt blessures.
Older cyclists benefit greatly from strength work. | Oudere fietsers hebben veel baat bij krachttraining.
Cycling is easy on the joints but hard on the bones if it's all you do. | Fietsen spaart de gewrichten, maar is slecht voor de botten als je niets anders doet.
Weight-bearing exercise helps maintain bone density. | Gewichtdragende oefeningen helpen de botdichtheid te behouden.
Group rides have their own etiquette. | Groepsritten hebben hun eigen omgangsregels.
Never brake suddenly in a paceline. | Rem nooit plotseling in een treintje.
Half-wheeling the rider next to you is considered rude. | Steeds een half wiel voor je buurman rijden wordt als onbeleefd gezien.
Crashes in a group often come from a moment's inattention. | Valpartijen in een groep komen vaak door een moment van onoplettendheid.
Road rash heals, but a concussion needs proper rest. | Schaafwonden genezen, maar een hersenschudding vraagt echte rust.
Always replace your helmet after a crash. | Vervang je helm altijd na een val.
Climbing Wuling is a pilgrimage for Taiwanese cyclists. | De Wuling beklimmen is een bedevaart voor Taiwanese wielrenners.
The altitude makes the final kilometers feel twice as hard. | Door de hoogte voelen de laatste kilometers twee keer zo zwaar.
The KOM on that climb is held by a former pro. | Het KOM op die klim staat op naam van een oud-prof.
Strava segments have turned every road into a race. | Door Strava-segmenten is elke weg een wedstrijd geworden.
Chasing segments on public roads can be dangerous. | Op de openbare weg op segmenten jagen kan gevaarlijk zijn.
Indoor training platforms have changed how people train in winter. | Platforms voor binnentraining hebben veranderd hoe mensen in de winter trainen.
Virtual racing has its own world championships now. | Virtueel racen heeft nu zijn eigen wereldkampioenschappen.
Data helps, but the best rides are often the unplanned ones. | Data helpen, maar de mooiste ritten zijn vaak niet gepland.
Cycling culture is about more than racing. | De fietscultuur draait om meer dan wedstrijden.
The Netherlands shows what a cycling-first city can look like. | Nederland laat zien hoe een stad eruitziet waar de fiets op de eerste plaats komt.
Cities designed for bikes are quieter and healthier. | Steden die voor fietsen zijn ontworpen, zijn stiller en gezonder.
Every new bike lane faces opposition before it becomes popular. | Elk nieuw fietspad stuit op verzet voordat het populair wordt.
Once people feel safe, they start riding. | Zodra mensen zich veilig voelen, gaan ze fietsen.
A bike gives you freedom at the speed of curiosity. | Een fiets geeft je vrijheid op het tempo van je nieuwsgierigheid.
The climb hurts, but the view from the top is worth it. | De klim doet pijn, maar het uitzicht vanaf de top is het waard.
Cycling teaches you to suffer patiently. | Fietsen leert je geduldig te lijden.
It never gets easier; you just go faster. | Het wordt nooit makkelijker; je gaat alleen sneller.
Cycling connects people across generations and borders. | Fietsen verbindt mensen over generaties en grenzen heen.
A well-planned route makes all the difference. | Een goed geplande route maakt het verschil.
Respect the mountain, and the mountain will respect you. | Respecteer de berg, en de berg respecteert jou.
`,
});
