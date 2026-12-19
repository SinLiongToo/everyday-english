// 荷蘭文對照（Nederlands）：緊急防災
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
addDutch("prepare", {
  words: `
emergency | het noodgeval | Blijf kalm bij een noodgeval.
disaster | de ramp | Bereid je voor op een ramp.
earthquake | de aardbeving | Ik werd wakker van de aardbeving.
typhoon | de tyfoon | Er komt een tyfoon aan.
flood | de overstroming | De overstroming kwam tot aan onze deur.
storm | de storm | De storm wordt sterker.
power outage | de stroomstoring | Er is een stroomstoring.
blackout | de stroomuitval | De stroomuitval duurde de hele nacht.
ready | klaar; voorbereid | Ben je voorbereid op de tyfoon?
prepare | voorbereiden; klaarmaken | Laten we een noodtas klaarmaken.
kit | het noodpakket | Ons noodpakket ligt onder het bed.
bag | de tas | Zet de tas bij de deur.
water | het water | Sla genoeg water in voor iedereen.
bottled water | het flessenwater | Koop wat flessenwater.
food | het eten | Houd thuis eten voor drie dagen.
can | het blik | Maak een blik bonen open.
canned food | het blikvoedsel | Blikvoedsel blijft lang goed.
can opener | de blikopener | Vergeet de blikopener niet.
rice | de rijst | We hebben een grote zak rijst.
instant noodles | de instantnoedels | Voor instantnoedels heb je heet water nodig.
crackers | de crackers | Crackers zijn makkelijk te bewaren.
snack | de snack | Neem wat snacks mee voor de kinderen.
chocolate | de chocolade | Chocolade geeft je snel energie.
peanut butter | de pindakaas | Pindakaas blijft lang goed.
milk powder | de melkpoeder | Neem melkpoeder mee voor de baby.
baby | de baby | Wat heeft de baby nodig?
pet | het huisdier | Vergeet je huisdier niet.
pet food | het dierenvoer | Neem wat dierenvoer mee.
flashlight | de zaklamp | Waar is de zaklamp?
battery | de batterij | Controleer de batterij van de zaklamp.
candle | de kaars | Kaarsen kunnen brand veroorzaken.
radio | de radio | Luister naar de radio voor nieuws.
charger | de oplader | Neem je telefoonoplader mee.
power bank | de powerbank | Houd de powerbank opgeladen.
whistle | het fluitje | Blaas op het fluitje als je vastzit.
first aid kit | de EHBO-doos | Waar is de EHBO-doos?
medicine | het medicijn | Neem je medicijnen mee.
mask | het mondkapje | Draag een mondkapje in het stof.
gloves | de handschoenen | Draag handschoenen als je glasscherven opraapt.
shoes | de schoenen | Zet schoenen naast je bed.
glass | het glas | Er ligt overal gebroken glas.
blanket | de deken | Neem een warme deken mee.
raincoat | de regenjas | Neem een regenjas mee.
clothes | de kleren | Neem schone kleren mee.
towel | de handdoek | Een handdoek is voor veel dingen handig.
toilet paper | het wc-papier | We hebben meer wc-papier nodig.
wet wipes | de vochtige doekjes | Vochtige doekjes helpen als er geen water is.
trash bag | de vuilniszak | Vuilniszakken zijn voor veel dingen handig.
cash | het contant geld | Geldautomaten werken misschien niet, dus houd wat contant geld bij de hand.
coins | de munten | Bewaar ook wat munten.
ID card | de identiteitskaart | Bewaar een kopie van je identiteitskaart.
copy | de kopie | Maak een kopie van je paspoort.
key | de sleutel | Stop reservesleutels in de tas.
family | het gezin; de familie | Maak een plan met je gezin.
plan | het plan | Heeft jullie gezin een noodplan?
meet | afspreken; elkaar ontmoeten | Laten we bij het park afspreken.
meeting place | het verzamelpunt | Ons verzamelpunt is de schoolpoort.
neighbor | de buren | Kijk hoe het met je buren gaat.
help | de hulp | Roep om hulp.
call | bellen | Bel 119.
safe | veilig | Ben je veilig?
danger | het gevaar | Blijf uit de buurt van gevaar.
shake | schudden | De grond begon te schudden.
table | de tafel | Kruip onder de tafel.
cover | bedekken; beschermen | Bescherm je hoofd en nek.
head | het hoofd | Bescherm je hoofd.
window | het raam | Blijf uit de buurt van het raam.
stairs | de trap | Neem de trap, niet de lift.
elevator | de lift | Gebruik de lift niet bij brand of een aardbeving.
outside | buiten | Wacht buiten.
inside | binnen | Blijf binnen tijdens de tyfoon.
leave | vertrekken; weggaan | We moeten nu weg.
shelter | de schuilplaats; de opvang | Ga naar de dichtstbijzijnde opvanglocatie.
open space | de open ruimte | Ga naar een open ruimte uit de buurt van gebouwen.
news | het nieuws | Kijk naar het nieuws.
alert | de waarschuwing; de melding | Heb je de melding op je telefoon gekregen?
warning | de waarschuwing | Er is een tyfoonwaarschuwing.
siren | de sirene | Ik hoor een sirene.
wind | de wind | De wind is erg sterk.
heavy rain | de zware regen | Er komt zware regen aan.
gas | het gas | Ik ruik gas!
turn off | dichtdraaien; uitzetten | Draai het gas dicht.
tape | de tape | Tape is voor veel dingen handig.
bucket | de emmer | Vul een emmer met water.
bathtub | het bad | Vul het bad voor de tyfoon.
flush | doorspoelen | Gebruik een emmer water om de wc door te spoelen.
cook | koken | Kunnen we zonder stroom koken?
camping stove | het kampeerstel | Gebruik het kampeerstel alleen buiten.
dark | donker | Het is zo donker zonder stroom.
hot | warm; heet | Drink meer water als het warm is.
calm | kalm | Blijf kalm.
together | samen | Laten we bij elkaar blijven.
list | de lijst | Maak een lijst van wat je nodig hebt.
check | controleren | Controleer je tas elke zes maanden.
old | oud | Help eerst oude mensen.
sick | ziek | Mijn moeder is ziek. Ze heeft haar medicijnen nodig.
hungry | hongerig; honger hebben | De kinderen hebben honger.
thirsty | dorstig; dorst hebben | Ik heb dorst.
store | bewaren | Bewaar water op een koele, donkere plek.
buy | kopen | Laten we water kopen voor de tyfoon.
`,
  phrases: `
Are we ready for a typhoon? | Zijn we voorbereid op een tyfoon?
Let's get ready now. | Laten we ons nu voorbereiden.
Do we have enough water? | Hebben we genoeg water?
Let's buy some bottled water. | Laten we wat flessenwater kopen.
Fill the bathtub with water. | Vul het bad met water.
Fill all the buckets too. | Vul ook alle emmers.
Do we have enough food? | Hebben we genoeg eten?
Buy food that doesn't need cooking. | Koop eten dat niet gekookt hoeft te worden.
Canned food is good. | Blikvoedsel is goed.
Don't forget the can opener. | Vergeet de blikopener niet.
We have rice and instant noodles. | We hebben rijst en instantnoedels.
Let's buy some crackers and peanut butter. | Laten we wat crackers en pindakaas kopen.
Get some snacks for the kids. | Haal wat snacks voor de kinderen.
Do we have milk powder for the baby? | Hebben we melkpoeder voor de baby?
Don't forget the cat food. | Vergeet het kattenvoer niet.
Where's the flashlight? | Waar is de zaklamp?
Do we have batteries? | Hebben we batterijen?
Charge your phone now. | Laad je telefoon nu op.
Charge the power bank too. | Laad ook de powerbank op.
Where's the first aid kit? | Waar is de EHBO-doos?
Pack your medicine. | Pak je medicijnen in.
Put a whistle in the bag. | Stop een fluitje in de tas.
Keep some cash in the bag. | Bewaar wat contant geld in de tas.
Make copies of our ID cards. | Maak kopieën van onze identiteitskaarten.
Put the bag by the door. | Zet de tas bij de deur.
Keep shoes by your bed. | Zet schoenen naast je bed.
Check the bag every six months. | Controleer de tas elke zes maanden.
Make a list. | Maak een lijst.
What else do we need? | Wat hebben we nog meer nodig?
Let's make a family plan. | Laten we een noodplan voor het gezin maken.
Where should we meet? | Waar spreken we af?
Let's meet at the park. | Laten we bij het park afspreken.
Everyone, learn this phone number. | Iedereen, leer dit telefoonnummer uit je hoofd.
Call me if you can. | Bel me als het kan.
Send me a message if you can't call. | Stuur me een bericht als je niet kunt bellen.
I'm safe. Don't worry. | Ik ben veilig. Maak je geen zorgen.
Are you okay? | Gaat het met je?
Is everyone here? | Is iedereen er?
It's an earthquake! | Het is een aardbeving!
Get under the table! | Kruip onder de tafel!
Cover your head! | Bescherm je hoofd!
Hold on to the table leg. | Houd de tafelpoot vast.
Stay away from the windows. | Blijf uit de buurt van de ramen.
Don't run outside. | Ren niet naar buiten.
Wait until the shaking stops. | Wacht tot het schudden stopt.
Turn off the gas. | Draai het gas dicht.
Watch out for broken glass. | Pas op voor gebroken glas.
Put on your shoes. | Doe je schoenen aan.
Use the stairs. | Neem de trap.
Don't use the elevator. | Gebruik de lift niet.
Go to an open space. | Ga naar een open ruimte.
Stay away from buildings. | Blijf uit de buurt van gebouwen.
There may be more shaking. | Er kunnen naschokken komen.
The typhoon is coming tonight. | De tyfoon komt vannacht.
Bring the plants inside. | Zet de planten binnen.
Close all the windows. | Doe alle ramen dicht.
Stay inside. | Blijf binnen.
Don't go to the beach. | Ga niet naar het strand.
Don't go near the river. | Ga niet in de buurt van de rivier.
The power is out. | De stroom is uitgevallen.
It's so dark. | Het is zo donker.
Use the flashlight, not candles. | Gebruik de zaklamp, geen kaarsen.
Keep the fridge closed. | Houd de koelkast dicht.
The water is off. | Het water is afgesloten.
Use the bathtub water to flush the toilet. | Gebruik het water uit het bad om de wc door te spoelen.
Don't drink the bathtub water. | Drink het water uit het bad niet.
Listen to the radio. | Luister naar de radio.
Did you get the alert? | Heb je de melding gekregen?
What does the news say? | Wat zegt het nieuws?
Is school closed tomorrow? | Is de school morgen dicht?
We have to leave now. | We moeten nu weg.
Take your bag and go. | Pak je tas en ga.
Leave everything else. | Laat al het andere achter.
Hold my hand. | Geef me je hand.
Stay close to me. | Blijf dicht bij me.
Go to the shelter. | Ga naar de opvanglocatie.
Where is the nearest shelter? | Waar is de dichtstbijzijnde opvanglocatie?
The school is a shelter. | De school is een opvanglocatie.
Help! I'm trapped! | Help! Ik zit vast!
Blow the whistle. | Blaas op het fluitje.
Call 119. | Bel 119.
Is anyone hurt? | Is er iemand gewond?
I smell gas! | Ik ruik gas!
Don't turn on the lights. | Doe de lichten niet aan.
Open the windows and get out. | Doe de ramen open en ga naar buiten.
Check on your neighbors. | Kijk hoe het met je buren gaat.
Can I help you? | Kan ik u helpen?
Help old people first. | Help eerst oude mensen.
Share your water. | Deel je water.
Stay calm. | Blijf kalm.
Don't panic. | Geen paniek.
We'll be okay. | Het komt goed met ons.
Drink some water. | Drink wat water.
Eat something. | Eet iets.
Try to get some sleep. | Probeer wat te slapen.
Let's wait for news. | Laten we op nieuws wachten.
It's over. We're safe now. | Het is voorbij. We zijn nu veilig.
Let's buy more water next time. | Laten we de volgende keer meer water kopen.
Being ready is the best way to stay safe. | Voorbereid zijn is de beste manier om veilig te blijven.
Keep the radio on. | Laat de radio aan staan.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("prepare", {
  words: `
emergency kit | het noodpakket | Elk gezin heeft een noodpakket nodig.
go-bag | de noodtas | Pak je noodtas en ga.
supplies | de voorraden | We hebben meer voorraden nodig.
stock up | inslaan | Mensen slaan voorraden in voor een tyfoon.
non-perishable | lang houdbaar | Sla lang houdbaar eten in.
shelf life | de houdbaarheid | Rijst is lang houdbaar.
expiration date | de houdbaarheidsdatum | Controleer de houdbaarheidsdatum.
rotate | rouleren; verversen | Ververs je opgeslagen eten elke zes maanden.
first in, first out | wat het eerst binnenkomt, gaat het eerst eruit | Gebruik de regel: wat het eerst binnenkomt, gaat het eerst eruit.
ready-to-eat | kant-en-klaar | Kant-en-klare maaltijden hoeven niet gekookt te worden.
dried fruit | het gedroogd fruit | Gedroogd fruit is licht en gezond.
energy bar | de energiereep | Neem een paar energierepen mee.
nuts | de noten | Noten zitten vol calorieën.
canned tuna | de tonijn in blik | Tonijn in blik is een goede bron van eiwit.
protein | het eiwit | Bonen geven je eiwitten.
calories | de calorieën | Je hebt genoeg calorieën nodig om door te gaan.
drinking water | het drinkwater | Bewaar drinkwater in schone bakken.
per person | per persoon | Sla minstens drie liter per persoon per dag op.
container | de bak; de jerrycan | Gebruik schone bakken met goed sluitende deksels.
tap water | het kraanwater | Kraanwater is na een aardbeving misschien niet veilig.
boil-water notice | het kookadvies | Er geldt een kookadvies in onze buurt.
water outage | de wateronderbreking | Er is een wateronderbreking tot morgen.
running water | het stromend water | We hebben geen stromend water.
ration | rantsoeneren | We moeten het water rantsoeneren.
hand-crank radio | de slingerradio | Een slingerradio heeft geen batterijen nodig.
solar charger | de zonnelader | Een zonnelader houdt je telefoon aan de praat.
headlamp | de hoofdlamp | Met een hoofdlamp heb je je handen vrij.
spare | reserve- | Stop een reservebril in je noodpakket.
prescription | de voorgeschreven medicijnen | Neem voor een week voorgeschreven medicijnen mee.
important documents | de belangrijke documenten | Bewaar belangrijke documenten in een waterdichte zak.
emergency contact | het noodcontact | Schrijf een noodcontact op.
contact list | de contactlijst | Bewaar een contactlijst op papier.
evacuate | evacueren | We moesten evacueren.
evacuation route | de evacuatieroute | Ken je evacuatieroute.
evacuation center | de opvanglocatie | De school is een opvanglocatie.
shelter in place | binnen blijven | We moesten binnen blijven.
drop, cover and hold on | bukken, dekken en vasthouden | Als het begint te schudden: bukken, dekken en vasthouden!
aftershock | de naschok | Wees voorbereid op naschokken.
magnitude | de kracht; de magnitude | Het was een aardbeving met een kracht van 6.
intensity | de intensiteit | In Taipei was de intensiteit niveau 5.
epicenter | het epicentrum | Het epicentrum lag voor de kust van Hualien.
tsunami | de tsunami | Ga naar hoger gelegen grond als er een tsunamiwaarschuwing is.
landslide | de aardverschuiving | Zware regen kan aardverschuivingen veroorzaken.
storm surge | de stormvloed | Een stormvloed kan kustgebieden overstromen.
land warning | de landwaarschuwing | Het weerinstituut gaf een landwaarschuwing uit.
typhoon day | de tyfoonvrije dag | Morgen is een tyfoonvrije dag.
sandbag | de zandzak | Leg zandzakken voor de deur.
board up | dichttimmeren | Timmer de ramen dicht.
secure | vastzetten | Zet alles vast wat kan wegwaaien.
loose objects | de losse voorwerpen | Haal losse voorwerpen naar binnen.
bookshelf | de boekenkast | Zet de boekenkast vast aan de muur.
anchor | verankeren | Veranker zware meubels aan de muur.
gas valve | de gaskraan | Weet je waar de gaskraan zit?
circuit breaker | de stroomonderbreker | Schakel de stroomonderbreker uit als er water binnenkomt.
main switch | de hoofdschakelaar | Zet de hoofdschakelaar uit voordat je weggaat.
fire extinguisher | de brandblusser | Houd een brandblusser in de keuken.
generator | de generator | Laat nooit een generator binnen draaien.
carbon monoxide | de koolmonoxide | Koolmonoxide is reukloos.
trapped | ingesloten | Er zitten mensen ingesloten in het gebouw.
rubble | het puin | Reddingswerkers doorzochten het puin.
injured | gewond | Is er iemand gewond?
missing | vermist | Twee mensen worden vermist.
volunteer | de vrijwilliger | Vrijwilligers deelden water uit.
donate | doneren | We hebben eten en dekens gedoneerd.
relief supplies | de hulpgoederen | Hulpgoederen kwamen per vrachtwagen aan.
cell broadcast | de cell broadcast; NL-Alert | De waarschuwing kwam via cell broadcast.
emergency alert | de noodwaarschuwing | Mijn telefoon gaf een luide noodwaarschuwing.
air raid | de luchtaanval | Ga tijdens een luchtaanval naar een schuilplaats.
air-raid shelter | de schuilkelder | Zoek de dichtstbijzijnde schuilkelder.
basement | de kelder | Veel schuilkelders zitten in kelders.
underground | ondergronds | Ondergrondse parkeergarages kunnen onderlopen.
high ground | de hoger gelegen grond | Ga naar hoger gelegen grond.
low-lying | laaggelegen | Laaggelegen gebieden kunnen overstromen.
mark yourself safe | laten weten dat je veilig bent | Laat op sociale media weten dat je veilig bent.
checklist | de checklist | Gebruik een checklist om je noodpakket in te pakken.
drill | de oefening | We hebben elk jaar een aardbevingsoefening.
first aid | de eerste hulp | Leer de basis van eerste hulp.
CPR | de reanimatie | Ik heb op het werk leren reanimeren.
AED | de AED | Er hangt een AED in de hal.
refrigerator | de koelkast | Houd de koelkast dicht tijdens een stroomuitval.
spoil | bederven | Het eten in de koelkast zal bederven.
thaw | ontdooien | Diepvrieseten gaat ontdooien.
hygiene | de hygiëne | Hygiëne is belangrijk na een overstroming.
hand sanitizer | de handgel | Neem handgel mee.
sanitary pads | het maandverband | Vergeet het maandverband niet.
diapers | de luiers | Neem genoeg luiers mee.
elderly | de ouderen | Kijk hoe het met oudere buren gaat.
disability | de beperking | Houd in je plan rekening met gezinsleden met een beperking.
power cut | de stroomonderbreking | We hadden zes uur geen stroom.
waterproof | waterdicht | Stop je telefoon in een waterdicht hoesje.
hazard | het gevaar | Zoek naar gevaren in en om je huis.
stay tuned | op de hoogte blijven | Blijf op de hoogte voor updates.
cancel | annuleren | Alle vluchten zijn geannuleerd.
closed | gesloten | De scholen zijn morgen gesloten.
fallen tree | de omgevallen boom | Een omgevallen boom blokkeert de weg.
power line | de hoogspanningskabel | Blijf uit de buurt van omgevallen hoogspanningskabels.
emergency number | het alarmnummer | Het alarmnummer voor brandweer en ambulance is 119.
pantry | de voorraadkast | Bewaar extra eten in de voorraadkast.
jerry can | de jerrycan | Vul de jerrycan met water.
flood barrier | de waterkering | Plaats de waterkering bij de deur.
`,
  phrases: `
Do you have an emergency kit at home? | Heb je thuis een noodpakket?
Every family member should have a go-bag. | Elk gezinslid zou een noodtas moeten hebben.
Store at least three liters of water per person per day. | Sla minstens drie liter water per persoon per dag op.
Don't forget water for cooking and washing. | Vergeet water om te koken en te wassen niet.
Pets need water too. | Huisdieren hebben ook water nodig.
Store water in a cool, dark place. | Bewaar water op een koele, donkere plek.
Replace stored tap water every six months. | Ververs opgeslagen kraanwater elke zes maanden.
Keep at least three days of non-perishable food. | Houd voor minstens drie dagen lang houdbaar eten in huis.
Two weeks of supplies is even better. | Voorraden voor twee weken is nog beter.
Choose food your family actually likes. | Kies eten dat je gezin echt lekker vindt.
Avoid salty food. It makes you thirsty. | Vermijd zout eten. Daar krijg je dorst van.
Check the expiration dates twice a year. | Controleer twee keer per jaar de houdbaarheidsdata.
Use the oldest food first: first in, first out. | Gebruik het oudste eten eerst: wat het eerst binnenkomt, gaat het eerst eruit.
Rotate your stock so nothing goes to waste. | Ververs je voorraad zodat er niets verloren gaat.
Ready-to-eat meals are perfect for emergencies. | Kant-en-klare maaltijden zijn perfect voor noodgevallen.
Canned tuna and beans are good sources of protein. | Tonijn en bonen uit blik zijn goede eiwitbronnen.
Pack energy bars, nuts and dried fruit. | Neem energierepen, noten en gedroogd fruit mee.
Keep a manual can opener in the kit. | Stop een handmatige blikopener in het noodpakket.
If there's no power, eat the food in the fridge first. | Als er geen stroom is, eet dan eerst het eten uit de koelkast.
Then eat food from the freezer, and save canned food for last. | Eet daarna het eten uit de vriezer en bewaar het blikvoedsel voor het laatst.
Keep the fridge door closed to keep food cold longer. | Houd de koelkastdeur dicht, dan blijft het eten langer koud.
A full freezer stays cold longer than a half-empty one. | Een volle vriezer blijft langer koud dan een halflege.
If food smells strange, throw it away. | Als eten vreemd ruikt, gooi het dan weg.
Is there a boil-water notice? | Geldt er een kookadvies?
After an earthquake, tap water may not be safe. | Na een aardbeving is kraanwater misschien niet veilig.
We need to ration the water until the supply is back. | We moeten het water rantsoeneren tot de watervoorziening terug is.
Fill bottles and the bathtub before the water goes off. | Vul flessen en het bad voordat het water wordt afgesloten.
Pack a week of prescription medicine. | Neem voor een week voorgeschreven medicijnen mee.
Keep spare glasses in your go-bag. | Stop een reservebril in je noodtas.
Put important documents in a waterproof bag. | Stop belangrijke documenten in een waterdichte zak.
Write your emergency contacts on paper. | Schrijf je noodcontacten op papier.
Your phone might be dead when you need it. | Je telefoon kan leeg zijn als je hem nodig hebt.
A hand-crank radio works without batteries. | Een slingerradio werkt zonder batterijen.
Know two ways out of your home. | Ken twee manieren om je huis uit te komen.
Do you know your evacuation route? | Ken je je evacuatieroute?
Find the nearest evacuation center on the map. | Zoek de dichtstbijzijnde opvanglocatie op de kaart.
Sometimes it's safer to shelter in place. | Soms is het veiliger om binnen te blijven.
When the shaking starts, drop, cover and hold on. | Als het begint te schudden: bukken, dekken en vasthouden.
If there's no table, protect your head with your arms. | Als er geen tafel is, bescherm je hoofd dan met je armen.
Don't run outside while the building is shaking. | Ren niet naar buiten terwijl het gebouw schudt.
Be ready for aftershocks. | Wees voorbereid op naschokken.
What was the magnitude? | Wat was de kracht?
The intensity was level 5 here. | Hier was de intensiteit niveau 5.
If you're near the coast and the shaking is strong, move to high ground. | Als je bij de kust bent en het hard schudt, ga dan naar hoger gelegen grond.
Don't wait for a tsunami warning. | Wacht niet op een tsunamiwaarschuwing.
A land warning has been issued. | Er is een landwaarschuwing afgegeven.
Is tomorrow a typhoon day? | Is morgen een tyfoonvrije dag?
Bring loose objects inside from the balcony. | Haal losse voorwerpen van het balkon naar binnen.
Put sandbags in front of the garage. | Leg zandzakken voor de garage.
Move your car out of the underground parking lot. | Haal je auto uit de ondergrondse parkeergarage.
Fix bookshelves and heavy furniture to the wall. | Zet boekenkasten en zware meubels vast aan de muur.
Don't put heavy things on high shelves. | Zet geen zware dingen op hoge planken.
Where's the gas valve? | Waar is de gaskraan?
If water comes in, turn off the circuit breaker. | Als er water binnenkomt, schakel dan de stroomonderbreker uit.
Never touch electrical switches with wet hands. | Raak nooit schakelaars aan met natte handen.
Never run a generator indoors. | Laat nooit een generator binnen draaien.
Carbon monoxide has no smell or color. | Koolmonoxide is reukloos en kleurloos.
Never use a charcoal stove inside. | Gebruik nooit een houtskoolbrander binnen.
Stay away from fallen power lines. | Blijf uit de buurt van omgevallen hoogspanningskabels.
Don't drive through flooded roads. | Rijd niet door ondergelopen wegen.
Just thirty centimeters of moving water can sweep a car away. | Slechts dertig centimeter stromend water kan een auto meesleuren.
Stay away from rivers and slopes in heavy rain. | Blijf bij zware regen uit de buurt van rivieren en hellingen.
I got an emergency alert on my phone. | Ik kreeg een noodwaarschuwing op mijn telefoon.
That's a cell broadcast. Everyone gets it. | Dat is een cell broadcast. Iedereen krijgt die.
Do you know where the nearest air-raid shelter is? | Weet je waar de dichtstbijzijnde schuilkelder is?
Look for the yellow air-raid shelter sign. | Let op het gele bord van de schuilkelder.
Many shelters are in basements and underground parking lots. | Veel schuilplaatsen zitten in kelders en ondergrondse parkeergarages.
Mark yourself safe so your family doesn't worry. | Laat weten dat je veilig bent, zodat je familie zich geen zorgen maakt.
Text instead of calling. The lines may be busy. | Stuur een bericht in plaats van te bellen. De lijnen kunnen overbelast zijn.
Pick one relative who lives far away as a contact. | Kies een familielid dat ver weg woont als contactpersoon.
Do an earthquake drill with your family. | Doe een aardbevingsoefening met je gezin.
Learn CPR and how to use an AED. | Leer reanimeren en een AED gebruiken.
Take a basic first aid course. | Volg een basiscursus eerste hulp.
Pack hand sanitizer and wet wipes. | Neem handgel en vochtige doekjes mee.
Don't forget sanitary pads and diapers. | Vergeet maandverband en luiers niet.
Check on elderly neighbors who live alone. | Kijk hoe het gaat met oudere buren die alleen wonen.
Plan for family members with a disability. | Houd rekening met gezinsleden met een beperking.
Take photos of your home and belongings now. | Maak nu foto's van je huis en spullen.
Volunteers are handing out water at the school. | Vrijwilligers delen water uit bij de school.
Where can we donate relief supplies? | Waar kunnen we hulpgoederen doneren?
Only donate what is needed. | Doneer alleen wat nodig is.
All flights have been canceled. | Alle vluchten zijn geannuleerd.
A fallen tree is blocking the road. | Een omgevallen boom blokkeert de weg.
The power should be back by tonight. | De stroom zou vanavond terug moeten zijn.
Stay tuned for updates. | Blijf op de hoogte voor updates.
Is anyone trapped or injured? | Zit er iemand vast of is er iemand gewond?
Two people are still missing. | Twee mensen worden nog vermist.
Rescuers are searching the rubble. | Reddingswerkers doorzoeken het puin.
Don't go back inside until it's checked. | Ga niet terug naar binnen voordat het gecontroleerd is.
There might be gas leaks. | Er kunnen gaslekken zijn.
Don't panic buy. There's enough for everyone. | Ga niet hamsteren. Er is genoeg voor iedereen.
Don't spread rumors online. | Verspreid geen geruchten online.
Check the official website for updates. | Kijk op de officiële website voor updates.
The government website has a preparedness guide. | De website van de overheid heeft een gids voor noodvoorbereiding.
Keep a little extra in the pantry all the time. | Houd altijd een beetje extra in de voorraadkast.
Make preparation a habit, not a panic. | Maak voorbereiding een gewoonte, geen paniek.
Teach your kids what to do in an emergency. | Leer je kinderen wat ze moeten doen in een noodgeval.
Practice your plan, don't just write it down. | Oefen je plan, schrijf het niet alleen op.
Being prepared means you can help others too. | Voorbereid zijn betekent dat je ook anderen kunt helpen.
Keep extra batteries for the flashlight and radio. | Bewaar extra batterijen voor de zaklamp en de radio.
`,
});

// ---------- 高級 Advanced ----------
addDutch("prepare", {
  words: `
preparedness | de paraatheid | Paraatheid redt levens.
resilience | de weerbaarheid | De weerbaarheid van de gemeenschap is belangrijk in een crisis.
whole-of-society resilience | de weerbaarheid van de hele samenleving | Taiwan bouwt aan de weerbaarheid van de hele samenleving.
civil defense | de civiele bescherming | Trainingen in civiele bescherming leren basisvaardigheden.
self-sufficiency | de zelfredzaamheid | Streef naar minstens een week zelfredzaamheid.
contingency plan | het noodplan | Elk gezin heeft een noodplan nodig.
redundancy | de redundantie; de reservevoorziening | Bouw reservevoorzieningen in je stroomvoorziening in.
critical infrastructure | de vitale infrastructuur | Aardbevingen kunnen vitale infrastructuur beschadigen.
supply chain disruption | de verstoring van de toeleveringsketen | Een verstoring van de toeleveringsketen kan schappen in de supermarkt leeg laten.
panic buying | het hamsteren | Door hamsteren blijven anderen met niets achter.
hoarding | het oppotten | Oppotten maakt tekorten erger.
shortage | het tekort | Er is een watertekort.
rationing | de rantsoenering | De stad voerde waterrantsoenering in.
potable water | het drinkbaar water | Drinkbaar water heeft de hoogste prioriteit.
water purification | de waterzuivering | Leer de basis van waterzuivering.
unscented bleach | het ongeparfumeerde bleekmiddel | Gebruik alleen gewoon, ongeparfumeerd bleekmiddel om water te ontsmetten.
food-grade | geschikt voor levensmiddelen | Bewaar water in bakken die geschikt zijn voor levensmiddelen.
airtight | luchtdicht | Bewaar rijst in een luchtdichte bak.
oxygen absorber | de zuurstofabsorbeerder | Zuurstofabsorbeerders helpen droog voedsel langer goed te houden.
vacuum-sealed | vacuüm verpakt | Vacuüm verpakt voedsel blijft langer goed.
freeze-dried | gevriesdroogd | Gevriesdroogde maaltijden zijn licht en blijven jaren goed.
caloric density | de calorische dichtheid | Noten hebben een hoge calorische dichtheid.
dietary needs | de voedingsbehoeften | Houd rekening met ieders voedingsbehoeften.
infant formula | de zuigelingenvoeding | Sla kant-en-klare zuigelingenvoeding op.
food poisoning | de voedselvergiftiging | Bedorven eten kan voedselvergiftiging veroorzaken.
when in doubt, throw it out | bij twijfel weggooien | Bij twijfel: weggooien.
temperature danger zone | de gevarenzone voor temperatuur | Bacteriën groeien snel in de gevarenzone voor temperatuur.
seismic | seismisch | Taiwan ligt in een seismisch gebied.
seismic retrofit | de aardbevingsbestendige versterking | Oudere gebouwen moeten aardbevingsbestendig worden versterkt.
fault line | de breuklijn | Onze stad ligt vlak bij een breuklijn.
liquefaction | de bodemverweking | Door bodemverweking kunnen gebouwen scheef gaan staan.
soft story | de zwakke verdieping | Gebouwen met een zwakke verdieping storten makkelijker in.
structural damage | de constructieve schade | Controleer op constructieve schade.
building inspection | de bouwkundige keuring | Wacht op een bouwkundige keuring voordat je teruggaat.
earthquake early warning | de aardbevingsvroegwaarschuwing | De aardbevingsvroegwaarschuwing gaf ons een paar seconden.
hazard map | de risicokaart | Bekijk de risicokaart voordat je een huis koopt.
inundation | de overstroming | De kaart toont het overstromingsrisico.
debris flow | de modderstroom | Er geldt een waarschuwing voor modderstromen voor het dorp.
red alert | het rode alarm; code rood | Er werd code rood afgegeven voor modderstromen.
mandatory evacuation | de verplichte evacuatie | Voor het dorp gold een verplichte evacuatie.
emergency operations center | het crisiscentrum | Het crisiscentrum is nu open.
first responders | de hulpverleners | De hulpverleners waren er snel.
search and rescue | het zoeken en redden | Zoek- en reddingsteams werkten de hele nacht door.
triage | de triage | Triage bepaalt wie het eerst behandeld wordt.
mass casualty | met veel slachtoffers | Ziekenhuizen bereidden zich voor op een ramp met veel slachtoffers.
crush injury | het crushletsel; het pletletsel | Een pletletsel moet in het ziekenhuis worden behandeld.
tourniquet | de tourniquet | Een tourniquet kan ernstig bloedverlies uit een ledemaat stoppen.
hemorrhage control | het stelpen van bloedingen | Het stelpen van bloedingen redt levens.
trauma kit | de traumakit | Houd een traumakit in de auto.
communication blackout | de communicatiestoring | Door een communicatiestoring was het moeilijk familie te bereiken.
out-of-area contact | de contactpersoon buiten de regio | Kies een contactpersoon buiten de regio voor het hele gezin.
reunification point | het herenigingspunt | Spreek een herenigingspunt af.
ham radio | de zendamateurradio | Zendamateurradio werkt als telefoons het niet doen.
walkie-talkie | de portofoon | Met portofoons houden gezinnen in de buurt contact.
satellite phone | de satelliettelefoon | Reddingswerkers gebruikten een satelliettelefoon.
uninterruptible power supply | de noodstroomvoorziening (UPS) | Een UPS houdt de router aan.
portable power station | het draagbare powerstation | Een draagbaar powerstation kan urenlang een ventilator laten draaien.
carbon monoxide poisoning | de koolmonoxidevergiftiging | Koolmonoxidevergiftiging komt vaak voor na stormen.
ventilation | de ventilatie | Zorg voor goede ventilatie.
heatstroke | de zonnesteek; de hitteberoerte | Een hitteberoerte is een risico bij stroomuitval in de zomer.
vulnerable groups | de kwetsbare groepen | Plan vooruit voor kwetsbare groepen.
medically dependent | afhankelijk van medische apparatuur | Mensen die afhankelijk zijn van medische apparatuur hebben noodstroom nodig.
dialysis | de dialyse | Dialysepatiënten hebben een noodplan nodig.
cold chain | de koelketen | Sommige medicijnen zijn afhankelijk van de koelketen.
insulin | de insuline | Houd insuline koel tijdens een stroomstoring.
mental health | de geestelijke gezondheid | Rampen hebben invloed op de geestelijke gezondheid.
psychological first aid | de psychologische eerste hulp | Vrijwilligers die zijn opgeleid in psychologische eerste hulp kunnen helpen.
trauma | het trauma | Kinderen kunnen na een aardbeving tekenen van trauma vertonen.
misinformation | de misinformatie | Misinformatie verspreidt zich snel tijdens rampen.
disinformation | de desinformatie | Desinformatie kan worden gebruikt om paniek te zaaien.
official sources | de officiële bronnen | Vertrouw op officiële bronnen.
verify | controleren; verifiëren | Controleer het voordat je het deelt.
rumor-mongering | het geruchten verspreiden | Geruchten verspreiden kan in een crisis echte schade aanrichten.
mutual aid | de onderlinge hulp | Netwerken van onderlinge hulp helpen buren overleven.
community response team | het buurtnoodteam | Sluit je aan bij een buurtnoodteam.
neighborhood chief | het wijkhoofd | Het wijkhoofd organiseerde vrijwilligers.
disaster relief | de noodhulp | Het leger hielp bij de noodhulp.
reconstruction | de wederopbouw | De wederopbouw duurde jaren.
insurance claim | de verzekeringsclaim | Maak foto's voor je verzekeringsclaim.
earthquake insurance | de aardbevingsverzekering | Heb je een aardbevingsverzekering?
inventory | de inventarislijst | Houd een inventarislijst van je bezittingen bij.
grab-and-go | grijpklaar | Houd een grijpklare map met documenten bij de hand.
cache | de voorraad | Houd op je werk een kleine voorraad noodspullen.
hunker down | je schuilhouden | Laten we binnen blijven tot de storm voorbij is.
rainy day fund | het appeltje voor de dorst | Houd een appeltje voor de dorst voor noodgevallen.
emergency fund | het noodfonds | Een noodfonds dekt onverwachte kosten.
tabletop exercise | de tafeloefening | Het kantoor hield een tafeloefening.
better safe than sorry | beter voorkomen dan genezen | Beter voorkomen dan genezen.
situational awareness | het situationeel bewustzijn | Situationeel bewustzijn helpt je sneller te reageren.
continuity plan | het continuïteitsplan | Ons bedrijf heeft een bedrijfscontinuïteitsplan.
backup | de back-up | Bewaar een back-up van je foto's in de cloud.
cascading failure | de cascade van storingen | Een stroomstoring kan een cascade van storingen in andere systemen veroorzaken.
grid | het stroomnet | De storm beschadigde het stroomnet.
rolling blackout | de rollende stroomafschakeling | Het energiebedrijf kondigde rollende stroomafschakelingen aan.
water pressure | de waterdruk | Bij stroomuitval daalt de waterdruk op hoge verdiepingen.
pump | de pomp | De meeste gebouwen hebben elektrische pompen nodig om water naar boven te krijgen.
gravity-fed | op zwaartekracht | Een tank op het dak werkt op zwaartekracht.
sheltering | het schuilen | Thuis schuilen is vaak veiliger dan vertrekken.
shelf-stable | lang houdbaar | Lang houdbare melk hoeft niet in de koelkast.
evacuation order | het evacuatiebevel | Er werd een evacuatiebevel uitgevaardigd voor de kust.
`,
  phrases: `
Preparedness turns a disaster into an inconvenience. | Paraatheid maakt van een ramp een ongemak.
Aim to be self-sufficient for at least a week. | Streef ernaar minstens een week zelfredzaam te zijn.
Many agencies now recommend supplies for longer than three days. | Veel instanties raden nu voorraden aan voor langer dan drie dagen.
In a major disaster, help may not reach you for days. | Bij een grote ramp kan het dagen duren voordat hulp je bereikt.
Whole-of-society resilience starts in every household. | De weerbaarheid van de hele samenleving begint in elk huishouden.
Civil defense isn't only the government's job. | Civiele bescherming is niet alleen de taak van de overheid.
Store water in food-grade containers with tight lids. | Bewaar water in bakken voor levensmiddelen met goed sluitende deksels.
Never reuse containers that held chemicals. | Hergebruik nooit bakken waarin chemicaliën hebben gezeten.
Plain, unscented bleach can disinfect water in an emergency. | Gewoon, ongeparfumeerd bleekmiddel kan in een noodgeval water ontsmetten.
Follow official instructions for the exact amount of bleach. | Volg de officiële instructies voor de precieze hoeveelheid bleekmiddel.
Boiling is still the most reliable method if you have fuel. | Koken is nog steeds de betrouwbaarste methode als je brandstof hebt.
Water left in the rooftop tank can still be used for flushing and washing. | Het water dat nog in de tank op het dak zit, kun je gebruiken om door te spoelen en te wassen.
High-rise buildings depend on electric pumps for water. | Hoge gebouwen zijn voor water afhankelijk van elektrische pompen.
When the power goes out, the water may stop too. | Als de stroom uitvalt, kan ook het water stoppen.
Choose food with a high caloric density and a long shelf life. | Kies voedsel met een hoge calorische dichtheid en een lange houdbaarheid.
Store food in airtight containers to keep out insects. | Bewaar eten in luchtdichte bakken om insecten buiten te houden.
Oxygen absorbers extend the shelf life of dry goods. | Zuurstofabsorbeerders verlengen de houdbaarheid van droge waren.
Freeze-dried meals are expensive, but they last for years. | Gevriesdroogde maaltijden zijn duur, maar blijven jaren goed.
Think about everyone's dietary needs, including allergies. | Denk aan ieders voedingsbehoeften, ook allergieën.
Ready-to-feed infant formula doesn't need clean water. | Voor kant-en-klare zuigelingenvoeding heb je geen schoon water nodig.
After four hours without power, check the food in your fridge carefully. | Controleer na vier uur zonder stroom het eten in je koelkast zorgvuldig.
Food left in the temperature danger zone can make you sick. | Eten dat te lang in de gevarenzone voor temperatuur ligt, kan je ziek maken.
When in doubt, throw it out. | Bij twijfel: weggooien.
Panic buying creates shortages that didn't need to happen. | Hamsteren veroorzaakt tekorten die niet nodig waren.
Build your stockpile slowly, a little each week. | Bouw je voorraad langzaam op, elke week een beetje.
Taiwan sits on a seismic zone where two plates meet. | Taiwan ligt in een seismisch gebied waar twee platen elkaar raken.
Check whether your building has had a seismic retrofit. | Controleer of je gebouw aardbevingsbestendig is versterkt.
Buildings with a soft story on the ground floor are more vulnerable. | Gebouwen met een zwakke begane grond zijn kwetsbaarder.
Look up your address on the government's hazard map. | Zoek je adres op de risicokaart van de overheid op.
Soil liquefaction is a risk in some coastal and riverside areas. | Bodemverweking is een risico in sommige gebieden aan de kust en langs rivieren.
The earthquake early warning may give you only a few seconds. | De aardbevingsvroegwaarschuwing geeft je misschien maar een paar seconden.
Use those seconds to get under cover, not to run. | Gebruik die seconden om dekking te zoeken, niet om te rennen.
Wait for a building inspection before you move back in. | Wacht op een bouwkundige keuring voordat je er weer intrekt.
Cracks in columns are a sign of serious structural damage. | Scheuren in kolommen wijzen op ernstige constructieve schade.
When a red alert is issued for debris flows, leave immediately. | Vertrek meteen als er code rood is voor modderstromen.
Mandatory evacuation orders are not suggestions. | Verplichte evacuatiebevelen zijn geen suggesties.
The emergency operations center coordinates the response. | Het crisiscentrum coördineert de hulpverlening.
First responders may be overwhelmed in the first few days. | Hulpverleners kunnen de eerste dagen overbelast zijn.
Triage means the most urgent cases are treated first. | Triage betekent dat de dringendste gevallen het eerst worden behandeld.
Learn how to stop severe bleeding with direct pressure or a tourniquet. | Leer hoe je ernstige bloedingen stopt met directe druk of een tourniquet.
Crush injuries need professional medical care. | Pletletsel vraagt om professionele medische zorg.
Keep a trauma kit in your car and at work. | Houd een traumakit in je auto en op je werk.
Communication networks often fail during major disasters. | Communicatienetwerken vallen bij grote rampen vaak uit.
An out-of-area contact is easier to reach than a local one. | Een contactpersoon buiten de regio is makkelijker te bereiken dan iemand in de buurt.
Agree on a reunification point in case phones don't work. | Spreek een herenigingspunt af voor het geval telefoons niet werken.
Ham radio operators often relay messages after disasters. | Zendamateurs geven na rampen vaak berichten door.
Walkie-talkies are useful for families in the same neighborhood. | Portofoons zijn handig voor gezinnen in dezelfde buurt.
A portable power station can keep medical devices running. | Een draagbaar powerstation kan medische apparaten draaiende houden.
An uninterruptible power supply keeps your internet on during short outages. | Een UPS houdt je internet aan tijdens korte storingen.
Generators must be used outdoors, far from windows. | Generatoren moeten buiten worden gebruikt, ver van ramen.
Carbon monoxide poisoning is a leading cause of death after storms. | Koolmonoxidevergiftiging is een belangrijke doodsoorzaak na stormen.
Summer blackouts can lead to heatstroke, especially in the elderly. | Stroomuitval in de zomer kan tot een hitteberoerte leiden, vooral bij ouderen.
Medically dependent people should register with their local authorities. | Mensen die afhankelijk zijn van medische apparatuur moeten zich bij de lokale overheid registreren.
Dialysis patients need a plan for where to get treatment. | Dialysepatiënten hebben een plan nodig voor waar ze behandeld kunnen worden.
Insulin and some other medicines depend on the cold chain. | Insuline en sommige andere medicijnen zijn afhankelijk van de koelketen.
Vulnerable groups should be part of every community plan. | Kwetsbare groepen horen in elk buurtplan thuis.
Disasters take a toll on mental health, even for those who weren't hurt. | Rampen eisen hun tol van de geestelijke gezondheid, ook bij mensen die niet gewond raakten.
Children may show trauma through nightmares or clinginess. | Kinderen kunnen trauma laten zien door nachtmerries of aanhankelijkheid.
Psychological first aid starts with listening, not advice. | Psychologische eerste hulp begint met luisteren, niet met advies.
Misinformation spreads faster than the facts in a crisis. | In een crisis verspreidt misinformatie zich sneller dan de feiten.
Disinformation may be used deliberately to cause panic. | Desinformatie kan bewust worden ingezet om paniek te zaaien.
Rely on official sources and verify before you share. | Vertrouw op officiële bronnen en controleer voordat je iets deelt.
Spreading false disaster rumors can be illegal. | Valse geruchten over rampen verspreiden kan strafbaar zijn.
Mutual aid between neighbors saves lives in the first hours. | Onderlinge hulp tussen buren redt in de eerste uren levens.
Get to know your neighborhood chief before a disaster. | Leer je wijkhoofd kennen voordat er een ramp gebeurt.
Join a community response team and learn basic skills. | Sluit je aan bij een buurtnoodteam en leer basisvaardigheden.
Disaster relief works best when it's coordinated. | Noodhulp werkt het best als ze gecoördineerd is.
Unrequested donations can clog relief efforts. | Ongevraagde donaties kunnen de hulpverlening verstoppen.
Cash donations are often more useful than goods. | Geld doneren is vaak nuttiger dan goederen.
Reconstruction can take years, long after the news moves on. | De wederopbouw kan jaren duren, lang nadat het nieuws verder is gegaan.
Keep an inventory of your belongings for insurance claims. | Houd een inventarislijst van je bezittingen bij voor verzekeringsclaims.
Basic earthquake insurance comes with most home fire insurance in Taiwan. | In Taiwan zit bij de meeste woningbrandverzekeringen een basisaardbevingsverzekering.
Back up important files and photos in the cloud. | Maak een back-up van belangrijke bestanden en foto's in de cloud.
Keep a grab-and-go folder with copies of key documents. | Houd een grijpklare map met kopieën van belangrijke documenten bij de hand.
An emergency fund helps when you can't work for weeks. | Een noodfonds helpt als je wekenlang niet kunt werken.
Keep a small cache of supplies at work and in the car. | Houd op je werk en in de auto een kleine voorraad noodspullen.
Companies need a business continuity plan, too. | Bedrijven hebben ook een bedrijfscontinuïteitsplan nodig.
Run a tabletop exercise to test your plan. | Houd een tafeloefening om je plan te testen.
A single failure in the grid can cause cascading failures. | Eén storing in het stroomnet kan een cascade van storingen veroorzaken.
Rolling blackouts are announced in advance when supply is short. | Rollende stroomafschakelingen worden vooraf aangekondigd als er te weinig aanbod is.
Redundancy means having a plan B for light, water and communication. | Redundantie betekent een plan B hebben voor licht, water en communicatie.
Situational awareness means noticing exits and hazards wherever you go. | Situationeel bewustzijn betekent dat je overal uitgangen en gevaren opmerkt.
If officials tell you to shelter in place, seal the room and wait. | Als de autoriteiten zeggen dat je binnen moet blijven, dicht de kamer dan af en wacht.
Hunker down, stay informed and check on others when it's safe. | Blijf binnen, blijf op de hoogte en kijk naar anderen om als het veilig is.
Supply chain disruption can last long after the disaster itself. | Verstoringen in de toeleveringsketen kunnen lang na de ramp zelf aanhouden.
In a long crisis, skills matter more than stuff. | In een lange crisis zijn vaardigheden belangrijker dan spullen.
Knowing your neighbors may be your best preparation. | Je buren kennen is misschien je beste voorbereiding.
Better safe than sorry. | Beter voorkomen dan genezen.
Prepare for the disasters that are most likely where you live. | Bereid je voor op de rampen die waar jij woont het waarschijnlijkst zijn.
Preparedness is not about fear; it's about confidence. | Paraatheid gaat niet over angst, maar over zelfvertrouwen.
The time to prepare is before you need it. | Je moet je voorbereiden voordat je het nodig hebt.
A plan that no one practices is just a piece of paper. | Een plan dat niemand oefent, is maar een stuk papier.
Review your plan every year and after every move. | Bekijk je plan elk jaar opnieuw en na elke verhuizing.
Update your kit as your family's needs change. | Pas je noodpakket aan als de behoeften van je gezin veranderen.
Resilience is built long before the disaster arrives. | Weerbaarheid bouw je lang voordat de ramp komt.
Store supplies in more than one place in your home. | Bewaar voorraden op meer dan één plek in huis.
Water and food are the foundation of any emergency plan. | Water en eten vormen de basis van elk noodplan.
Don't count on shops reopening right away. | Reken er niet op dat winkels meteen weer opengaan.
Know how to turn off your water, gas and electricity. | Weet hoe je water, gas en stroom afsluit.
Plan for your pets, because some shelters have rules about animals. | Denk aan je huisdieren, want sommige opvanglocaties hebben regels voor dieren.
`,
});
