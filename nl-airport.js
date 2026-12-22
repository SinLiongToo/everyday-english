// 荷蘭文對照（Nederlands）：機場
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
addDutch("airport", {
  words: `
airport | het vliegveld | We kwamen vroeg aan op het vliegveld.
airplane | het vliegtuig | Het vliegtuig is heel groot.
flight | de vlucht | Mijn vlucht is om negen uur.
passport | het paspoort | Uw paspoort, alstublieft.
ticket | het ticket | Ik heb mijn ticket online gekocht.
boarding pass | de instapkaart | Hier is uw instapkaart.
gate | de gate | Ga naar gate 5.
seat | de stoel; de plaats | Mijn plaats is 23A.
window | het raam | Ik wil een plaats bij het raam.
aisle | het gangpad | Mag ik aan het gangpad zitten?
bag | de tas | Is dit uw tas?
suitcase | de koffer | Mijn koffer is blauw.
luggage | de bagage | Ik heb twee stuks bagage.
trolley | het bagagekarretje | Zet je tassen op het bagagekarretje.
pilot | de piloot | De piloot zei hallo.
flight attendant | de steward / de stewardess | De stewardess bracht me water.
passenger | de passagier | Er zitten 300 passagiers in dit vliegtuig.
take off | opstijgen | Het vliegtuig stijgt zo op.
land | landen | We landen om twaalf uur in Tokio.
fly | vliegen | We vliegen morgen naar Bangkok.
sky | de lucht | De lucht is helder vandaag.
cloud | de wolk | We vliegen boven de wolken.
wing | de vleugel | Ik kan de vleugel zien vanaf mijn plaats.
seat belt | de veiligheidsgordel | Doe uw veiligheidsgordel om.
meal | de maaltijd | De maaltijd is kip of vis.
water | het water | Mag ik wat water, alstublieft?
blanket | de deken | Mag ik een deken? Ik heb het koud.
toilet | het toilet | Waar is het toilet?
line | de rij | Wacht alstublieft in de rij.
wait | wachten | We wachten bij de gate.
early | vroeg | Kom alstublieft twee uur van tevoren.
late | vertraagd; te laat | Onze vlucht is vertraagd.
time | de tijd | Hoe laat is het instappen?
sign | het bord | Volg de borden naar gate 10.
map | de plattegrond | Kijk op de plattegrond van het vliegveld.
money | het geld | Ik moet geld wisselen.
shop | de winkel | Er zijn veel winkels op het vliegveld.
restaurant | het restaurant | Laten we in het restaurant op het vliegveld eten.
coffee | de koffie | Ik haal een koffie voordat we instappen.
bathroom | het toilet | Het toilet is naast gate 3.
elevator | de lift | Neem de lift naar de derde verdieping.
escalator | de roltrap | Neem de roltrap naar beneden.
bus | de bus | Neem de vliegveldbus naar de stad.
taxi | de taxi | Laten we een taxi nemen vanaf het vliegveld.
train | de trein | De trein gaat naar het vliegveld.
country | het land | Uit welk land komt u?
trip | de reis | Goede reis!
holiday | de vakantie | We gaan op vakantie.
hello | hallo | Hallo! Welkom aan boord.
goodbye | tot ziens; afscheid | Neem afscheid bij de gate.
hug | de knuffel | Geef me een knuffel voordat je gaat.
welcome | welkom | Welkom in Taiwan!
heavy | zwaar | Mijn tas is te zwaar.
light | licht | Reis met lichte bagage.
big | groot | Deze tas is te groot voor de cabine.
small | klein | Een kleine tas is oké.
phone | de telefoon | Zet alstublieft uw telefoon uit.
headphones | de koptelefoon | Zet je koptelefoon op.
movie | de film | Ik heb in het vliegtuig twee films gekeken.
sleep | slapen | Ik slaap altijd in het vliegtuig.
window shade | het raamluikje | Doe alstublieft het raamluikje open.
tray table | het tafeltje | Klap alstublieft uw tafeltje in.
lost | kwijt | Ik ben mijn paspoort kwijt!
help | helpen | Kunt u me helpen?
police | de politie | Vraag het aan de luchthavenpolitie.
tourist | de toerist | In de zomer komen er veel toeristen.
visit | bezoeken | Ik bezoek mijn tante in Canada elk jaar.
home | naar huis | Ik vlieg vandaag naar huis.
camera | de camera | Ik heb een nieuwe camera gekocht voor mijn reis.
pillow | het kussen | Mag ik een kussen, alstublieft?
snack | de snack | We kregen een snack in het vliegtuig.
juice | het sap | Ik wil graag sinaasappelsap.
tea | de thee | Wilt u wat thee?
drink | het drankje | Mag ik iets te drinken?
chair | de stoel | Daar is een vrije stoel.
trash can | de prullenbak | Gooi het in de prullenbak.
toy | het speelgoed | Het kind heeft een speelgoedvliegtuig.
bag tag | het bagagelabel | Schrijf je naam op het bagagelabel.
name | de naam | Hoe heet u?
family | het gezin; de familie | Ik reis met mijn gezin.
friend | de vriend / de vriendin | Mijn vriend haalt me hier op.
gift | het cadeau | Ik heb een cadeau voor mijn moeder gekocht.
chocolate | de chocolade | Laten we chocolade kopen in de winkel.
pen | de pen | Heeft u een pen?
form | het formulier | Vul alstublieft dit formulier in.
card | de kaart; de pinpas | Kan ik met de kaart betalen?
cash | het contant geld | Ik heb niet veel contant geld.
credit card | de creditcard | Ik heb met mijn creditcard betaald.
wallet | de portemonnee | Ik kan mijn portemonnee niet vinden!
key | de sleutel | Vergeet je huissleutel niet.
jacket | de jas | Het is koud in het vliegtuig. Neem een jas mee.
hat | de hoed; de pet | Ik heb mijn pet in het vliegtuig laten liggen.
glasses | de bril | Waar is mijn bril?
charger | de oplader | Mijn oplader zit in mijn tas.
Wi-Fi | de wifi | Is er hier gratis wifi?
open | open | Is de winkel open?
close | sluiten | De gate gaat zo dicht.
fast | snel | Deze rij gaat snel.
slow | langzaam | De rij bij de beveiliging gaat vandaag langzaam.
tired | moe | Ik ben moe na de lange vlucht.
key card | de sleutelkaart | Mag ik nog een sleutelkaart, alstublieft?
room key | de kamersleutel | Ik heb mijn kamersleutel in de kamer laten liggen.
front desk | de receptie | Vraag bij de receptie om een plattegrond.
under the name | op naam van | Ik heb een reservering op naam van James Smith.
single bed | het eenpersoonsbed | De kamer heeft twee eenpersoonsbedden.
double bed | het tweepersoonsbed | We vroegen om een tweepersoonsbed.
twin room | de kamer met twee aparte bedden | Een kamer met twee aparte bedden is beter als je met een vriend reist.
sea view | het uitzicht op zee | Onze kamer heeft uitzicht op zee.
luggage storage | de bagageopslag | Heeft het hotel bagageopslag?
housekeeping | de huishoudelijke dienst | De huishoudelijke dienst komt 's ochtends.
make up the room | de kamer opruimen | Wilt u de kamer opruimen terwijl wij ontbijten?
fresh towels | de schone handdoeken | Mag ik wat schone handdoeken, alstublieft?
extra towels | de extra handdoeken | We hebben extra handdoeken nodig voor de kinderen.
late check-out | het late uitchecken | Is laat uitchecken mogelijk?
do not disturb | niet storen | Hang het bordje "niet storen" aan de deur.
room service | de roomservice | We bestelden roomservice voor het avondeten.
`,
  phrases: `
Where is the check-in counter? | Waar is de incheckbalie?
Window or aisle? | Raam of gangpad?
Have a nice flight! | Prettige vlucht!
Here is my passport. | Hier is mijn paspoort.
Can I see your ticket? | Mag ik uw ticket zien?
How many bags do you have? | Hoeveel tassen heeft u?
I have one bag. | Ik heb één tas.
I have one carry-on bag. | Ik heb één stuk handbagage.
Please put your bag on the scale. | Zet uw tas alstublieft op de weegschaal.
Can I have a window seat? | Mag ik een plaats bij het raam?
Can I have an aisle seat? | Mag ik een plaats aan het gangpad?
Here is your boarding pass. | Hier is uw instapkaart.
Boarding starts at ten. | Het instappen begint om tien uur.
Which gate is it? | Welke gate is het?
Go to Gate 12. | Ga naar gate 12.
Where is Gate 12? | Waar is gate 12?
My flight is at three. | Mijn vlucht is om drie uur.
Is the flight on time? | Is de vlucht op tijd?
The flight is delayed. | De vlucht heeft vertraging.
The flight is cancelled. | De vlucht is geannuleerd.
Where is security? | Waar is de beveiliging?
Put your phone in the tray. | Leg uw telefoon in de bak.
Take off your jacket. | Doe uw jas uit.
Take your laptop out of the bag. | Haal uw laptop uit de tas.
No liquids, please. | Geen vloeistoffen, alstublieft.
Please walk through. | Loop maar door.
Please wait here. | Wacht hier, alstublieft.
Where is the restroom? | Waar is het toilet?
Where can I get some water? | Waar kan ik wat water krijgen?
Where are the shops? | Waar zijn de winkels?
I want to buy a gift. | Ik wil een cadeau kopen.
Is there free Wi-Fi? | Is er gratis wifi?
Where can I charge my phone? | Waar kan ik mijn telefoon opladen?
We are boarding now. | We gaan nu aan boord.
Please line up here. | Ga hier in de rij staan, alstublieft.
Have your boarding pass ready. | Houd uw instapkaart klaar.
What's your seat number? | Wat is uw stoelnummer?
My seat is 23A. | Mijn plaats is 23A.
Excuse me, this is my seat. | Pardon, dit is mijn plaats.
Can I put my bag here? | Mag ik mijn tas hier neerzetten?
Please fasten your seat belt. | Doe alstublieft uw gordel om.
Please turn off your phone. | Zet alstublieft uw telefoon uit.
Can I have a blanket? | Mag ik een deken?
Can I have some water? | Mag ik wat water?
Chicken or fish? | Kip of vis?
Chicken, please. | Kip, alstublieft.
Coffee or tea? | Koffie of thee?
Can I go to the toilet now? | Mag ik nu naar het toilet?
How long is the flight? | Hoe lang duurt de vlucht?
It's a three-hour flight. | Het is een vlucht van drie uur.
What time do we land? | Hoe laat landen we?
We will land soon. | We landen zo.
Welcome to Taipei. | Welkom in Taipei.
Where is baggage claim? | Waar is de bagageband?
I can't find my bag. | Ik kan mijn tas niet vinden.
My bag is lost. | Mijn tas is zoekgeraakt.
This is my bag. | Dit is mijn tas.
Where is the exit? | Waar is de uitgang?
Where can I get a taxi? | Waar kan ik een taxi nemen?
Where is the airport bus? | Waar is de vliegveldbus?
Is there a train to the city? | Gaat er een trein naar de stad?
Where can I change money? | Waar kan ik geld wisselen?
What is the purpose of your visit? | Wat is het doel van uw bezoek?
I'm here on vacation. | Ik ben hier op vakantie.
I'm here on business. | Ik ben hier voor zaken.
I'm visiting my family. | Ik bezoek mijn familie.
How long will you stay? | Hoe lang blijft u?
I'll stay for one week. | Ik blijf een week.
Where will you stay? | Waar verblijft u?
I'm staying at a hotel. | Ik verblijf in een hotel.
Do you have anything to declare? | Heeft u iets aan te geven?
No, nothing. | Nee, niets.
Please open your bag. | Maak uw tas alstublieft open.
Please look at the camera. | Kijk alstublieft in de camera.
Put your finger here. | Leg uw vinger hier.
Enjoy your stay. | Een fijn verblijf.
I'm meeting my friend at arrivals. | Ik zie mijn vriend bij de aankomsthal.
My friend is picking me up. | Mijn vriend haalt me op.
I'm tired after the long flight. | Ik ben moe na de lange vlucht.
I have jet lag. | Ik heb een jetlag.
Have a good flight! | Goede vlucht!
Call me when you land. | Bel me als je geland bent.
Don't forget your passport. | Vergeet je paspoort niet.
Let's get to the airport early. | Laten we vroeg naar het vliegveld gaan.
We need to leave now. | We moeten nu vertrekken.
Where is Terminal 2? | Waar is Terminal 2?
Take the train to Terminal 2. | Neem de trein naar Terminal 2.
Is this the line for check-in? | Is dit de rij voor het inchecken?
Can I take this on the plane? | Mag ik dit mee in het vliegtuig nemen?
My bag is too heavy. | Mijn tas is te zwaar.
Is there a cart? | Is er een karretje?
I need a luggage cart. | Ik heb een bagagekarretje nodig.
Where is the information desk? | Waar is de informatiebalie?
I missed my flight. | Ik heb mijn vlucht gemist.
What should I do? | Wat moet ik doen?
Is this the right gate? | Is dit de goede gate?
The plane is big. | Het vliegtuig is groot.
Look at the planes! | Kijk eens naar de vliegtuigen!
My ears hurt on the plane. | Mijn oren doen pijn in het vliegtuig.
I need a pen to fill in this card. | Ik heb een pen nodig om deze kaart in te vullen.
I'd like to check in, please. | Ik wil graag inchecken.
I have a reservation for two nights. | Ik heb een reservering voor twee nachten.
Can I leave my luggage here before check-in? | Mag ik mijn bagage hier laten voor het inchecken?
Could we have two key cards, please? | Mogen we twee sleutelkaarten, alstublieft?
Could we have a room facing the garden? | Mogen we een kamer aan de tuinkant?
Could we have two single beds instead of a double bed? | Mogen we twee eenpersoonsbedden in plaats van een tweepersoonsbed?
What time is breakfast served? | Hoe laat wordt het ontbijt geserveerd?
Where is breakfast served? | Waar wordt het ontbijt geserveerd?
Could I have my room made up, please? | Kan mijn kamer opgeruimd worden, alstublieft?
Could I have some extra towels, please? | Mag ik wat extra handdoeken, alstublieft?
Is smoking allowed on the balcony? | Mag je op het balkon roken?
Is eating allowed here? | Mag je hier eten?
Can I have my key card, please? | Mag ik mijn sleutelkaart, alstublieft?
I lost my key card. | Ik ben mijn sleutelkaart kwijt.
What time is check-out? | Hoe laat moet ik uitchecken?
My key card isn't working. | Mijn sleutelkaart werkt niet.
I'm locked out of my room. | Ik heb mezelf buitengesloten.
Could I get a wake-up call at six? | Kunt u me om zes uur wekken?
The air conditioner in my room isn't working. | De airco in mijn kamer werkt niet.
Could I change rooms? It's too noisy. | Kan ik van kamer wisselen? Het is te lawaaiig.
Can you keep my bags after check-out? | Kunt u mijn tassen na het uitchecken bewaren?
The toilet in my room is clogged. | Het toilet in mijn kamer is verstopt.
The toilet in my room won't flush. Could you send someone up? | Het toilet in mijn kamer spoelt niet door. Kunt u iemand naar boven sturen?
`,
});

// ---------- 中級 Intermediate ----------
addDutch("airport", {
  words: `
check-in counter | de incheckbalie | De incheckbalie gaat drie uur voor de vlucht open.
check in | inchecken | U kunt online inchecken.
boarding time | de instaptijd | De instaptijd is 8.20 uur.
departure | het vertrek | De vertrekhal is op de derde verdieping.
arrival | de aankomst | De aankomsthal is op de eerste verdieping.
terminal | de terminal | Onze vlucht vertrekt vanaf Terminal 2.
domestic | binnenlands | Binnenlandse vluchten vertrekken vanaf deze terminal.
international | internationaal | Ga naar de internationale vertrekhal.
nonstop | rechtstreeks | Is er een rechtstreekse vlucht naar Parijs?
connecting flight | de aansluitende vlucht | Mijn aansluitende vlucht vertrekt over een uur.
layover | de tussenstop | We hebben een tussenstop van vier uur in Seoul.
transit | de transfer | Volg de borden voor transfer.
delay | de vertraging | Er is twee uur vertraging.
cancel | annuleren | De luchtvaartmaatschappij heeft onze vlucht geannuleerd.
on time | op tijd | De vlucht is op tijd.
board | aan boord gaan | Over tien minuten gaan we aan boord.
final call | de laatste oproep | Dit is de laatste oproep voor vlucht CI 100.
announcement | de omroep | Luister naar de omroep.
carry-on | de handbagage | Je mag één stuk handbagage meenemen.
checked baggage | de ruimbagage | Ruimbagage moet onder de 23 kilo zijn.
baggage allowance | de toegestane bagage | Hoeveel bagage mag ik meenemen?
overweight | te zwaar | Uw tas is te zwaar.
excess baggage fee | de toeslag voor overbagage | Ik heb een toeslag voor overbagage betaald.
baggage claim | de bagageband | Haal je tassen op bij de bagageband.
carousel | de bagageband | Onze tassen komen op bagageband 7.
security check | de veiligheidscontrole | Haal je laptop eruit bij de veiligheidscontrole.
metal detector | de metaaldetector | Loop door de metaaldetector.
liquids | de vloeistoffen | Vloeistoffen moeten onder de 100 ml zijn.
immigration | de paspoortcontrole | De rij bij de paspoortcontrole was lang.
customs | de douane | Heeft u iets aan te geven bij de douane?
declare | aangeven | Ik heb niets aan te geven.
duty-free | belastingvrij | Ik heb parfum gekocht in de taxfreewinkel.
currency exchange | het wisselkantoor | Het wisselkantoor is naast de uitgang.
lost and found | de afdeling gevonden voorwerpen | Vraag het bij de afdeling gevonden voorwerpen.
information desk | de informatiebalie | Vraag het bij de informatiebalie.
airline | de luchtvaartmaatschappij | Met welke luchtvaartmaatschappij vlieg je?
economy class | de economyclass | Ik vlieg altijd economyclass.
business class | de businessclass | In de businessclass kun je de stoelen plat leggen.
first class | de eerste klas | De eerste klas heeft privésuites.
upgrade | de upgrade | Ik kreeg een gratis upgrade!
frequent flyer | de frequent flyer | Word lid van het frequentflyerprogramma.
mileage | de spaarmijlen | Ik heb mijn spaarmijlen gebruikt voor een gratis ticket.
itinerary | het reisschema | Print alstublieft uw reisschema.
e-ticket | het e-ticket | Laat uw e-ticket op uw telefoon zien.
round-trip | retour | Een retourticket is goedkoper.
one-way | enkele reis | Ik heb een ticket voor een enkele reis gekocht.
jet lag | de jetlag | Ik heb last van een flinke jetlag.
turbulence | de turbulentie | We kwamen in wat turbulentie terecht.
runway | de landingsbaan; de startbaan | Het vliegtuig staat op de startbaan.
cabin | de cabine | Het is koud in de cabine.
cabin crew | het cabinepersoneel | Het cabinepersoneel was heel vriendelijk.
overhead bin | het bagagevak | Leg je tas in het bagagevak.
life jacket | het reddingsvest | Uw reddingsvest zit onder uw stoel.
emergency exit | de nooduitgang | Er zijn nooduitgangen voorin en achterin.
oxygen mask | het zuurstofmasker | Zet eerst uw eigen zuurstofmasker op.
airsick | luchtziek | Ik voel me luchtziek.
window seat | de plaats bij het raam | Ik heb een plaats bij het raam geboekt.
aisle seat | de plaats aan het gangpad | Ik heb liever een plaats aan het gangpad.
shuttle bus | de pendelbus | Neem de pendelbus naar Terminal 1.
airport express | de luchthavenexpress | De luchthavenexpress doet er 35 minuten over.
pick up | ophalen | Kun je mijn ouders van het vliegveld ophalen?
see off | uitzwaaien | We gingen naar het vliegveld om onze vriend uit te zwaaien.
souvenir | het souvenir | Ik heb souvenirs gekocht voor mijn collega's.
travel insurance | de reisverzekering | Heb je een reisverzekering afgesloten?
visa | het visum | Heb ik een visum nodig?
arrival card | de aankomstkaart | Vul de aankomstkaart in het vliegtuig in.
check-in kiosk | de incheckzuil | Gebruik de incheckzuil om je instapkaart te printen.
bag drop | de bagagedrop | De bagagedrop is bij balie 12.
power bank | de powerbank | Een powerbank moet in je handbagage.
scale | de weegschaal | Zet je koffer op de weegschaal.
boarding gate | de gate | Ga alstublieft naar gate C3.
gate change | de gatewijziging | Er is een gatewijziging voor onze vlucht.
departure board | het vertrekbord | Kijk op het vertrekbord voor je gate.
arrival hall | de aankomsthal | Ik wacht op je in de aankomsthal.
departure hall | de vertrekhal | De vertrekhal is op de derde verdieping.
transfer desk | de transferbalie | Vraag bij de transferbalie naar je aansluiting.
boarding group | de instapgroep | We zitten in instapgroep 3.
middle seat | de middelste stoel | Niemand wil de middelste stoel.
legroom | de beenruimte | Deze stoel heeft extra beenruimte.
recline | naar achteren zetten | Mag ik mijn stoel naar achteren zetten?
headrest | de hoofdsteun | Stel de hoofdsteun in voor meer comfort.
seatback screen | het scherm in de rugleuning | Het scherm in de rugleuning werkt niet.
in-flight meal | de maaltijd aan boord | De maaltijd aan boord was verrassend lekker.
in-flight entertainment | het entertainment aan boord | Het entertainment aan boord heeft veel films.
passport control | de paspoortcontrole | Er was een lange rij bij de paspoortcontrole.
fingerprint | de vingerafdruk | Leg uw vinger op de scanner voor een vingerafdruk.
porter | de kruier | Een kruier hielp ons met onze tassen.
luggage cart | het bagagekarretje | Pak een bagagekarretje bij de uitgang.
SIM card | de simkaart | Ik heb op het vliegveld een simkaart gekocht.
meeting point | het ontmoetingspunt | Laten we bij het ontmoetingspunt in de aankomsthal afspreken.
taxi rank | de taxistandplaats | De taxistandplaats is buiten bij deur 3.
car rental | de autoverhuur | De balies voor autoverhuur zijn op de begane grond.
airport hotel | het luchthavenhotel | We sliepen in een luchthavenhotel voor onze vroege vlucht.
tax refund | de belastingteruggave | Je kunt vóór de beveiliging belastingteruggave aanvragen.
prayer room | de gebedsruimte | De gebedsruimte is bij gate 20.
nursing room | de voedingsruimte | Naast de toiletten is een voedingsruimte.
smoking area | de rookruimte | Is er een rookruimte in de terminal?
charging station | het oplaadpunt | Laad je telefoon op bij het oplaadpunt.
lost luggage | de verloren bagage | Meld verloren bagage bij de balie van de luchtvaartmaatschappij.
rebook | omboeken | De luchtvaartmaatschappij boekte ons om naar de volgende vlucht.
fly by the seat of your pants | op goed geluk improviseren | Ga op een lange reis niet op goed geluk improviseren.
up in the air | nog onzeker | Onze reisplannen zijn nog onzeker.
on cloud nine | in de zevende hemel | Ze was in de zevende hemel na de reis.
travel light | met weinig bagage reizen | Ik reis altijd met weinig bagage.
time flies | de tijd vliegt | De tijd vliegt als je op reis bent.
touch base | contact opnemen | Laten we contact opnemen als je geland bent.
on autopilot | op de automatische piloot | Na de lange vlucht liep ik op de automatische piloot.
in the same boat | in hetzelfde schuitje | Alle passagiers zaten in hetzelfde schuitje.
grounded | aan de grond gehouden | De vliegtuigen werden door de tyfoon aan de grond gehouden.
fly the nest | het nest uitvliegen | Onze zoon vliegt volgend jaar het nest uit.
off the beaten path | buiten de gebaande paden | We houden van plekken buiten de gebaande paden.
connection | de aansluiting | Ik ben bang dat ik mijn aansluiting in Tokio mis.
`,
  phrases: `
I'd like to check in for my flight to Tokyo. | Ik wil graag inchecken voor mijn vlucht naar Tokio.
How many bags can I check? | Hoeveel tassen mag ik inchecken?
My luggage didn't arrive. | Mijn bagage is niet aangekomen.
Did you pack your bags yourself? | Heeft u uw tassen zelf ingepakt?
Are there any batteries in your checked luggage? | Zitten er batterijen in uw ruimbagage?
Power banks must go in your carry-on. | Powerbanks moeten in je handbagage.
Your bag is two kilos overweight. | Uw tas is twee kilo te zwaar.
Is there a fee for excess baggage? | Moet ik bijbetalen voor overbagage?
I'll move some things to my carry-on. | Ik doe wat spullen in mijn handbagage.
Can I check this bag all the way through to London? | Kan ik deze tas helemaal doorlabelen naar Londen?
You'll need to collect your bags and check them in again. | U moet uw tassen ophalen en opnieuw inchecken.
I'd like to upgrade to business class. | Ik wil graag upgraden naar businessclass.
Is it possible to get an exit row seat? | Is het mogelijk een plaats bij de nooduitgang te krijgen?
Could we sit together? | Kunnen we naast elkaar zitten?
I checked in online last night. | Ik heb gisteravond online ingecheckt.
The bag drop counter is over there. | De bagagedrop is daar.
How early should I get to the airport? | Hoe vroeg moet ik op het vliegveld zijn?
Arrive at least two hours before an international flight. | Kom minstens twee uur voor een internationale vlucht.
The security line is really long today. | De rij bij de beveiliging is vandaag echt lang.
Liquids must be in containers of 100 milliliters or less. | Vloeistoffen moeten in verpakkingen van maximaal 100 milliliter.
Please put your liquids in a clear plastic bag. | Doe uw vloeistoffen in een doorzichtig plastic zakje.
Empty your pockets, please. | Maak uw zakken leeg, alstublieft.
Your bag needs to go through again. | Uw tas moet er nog een keer door.
I'm afraid you can't take this through security. | Dit mag helaas niet door de beveiliging.
The gate has changed to B6. | De gate is gewijzigd in B6.
Final call for passengers on flight CI100. | Laatste oproep voor passagiers van vlucht CI100.
We're now boarding passengers in rows 30 to 45. | We laten nu passagiers in rij 30 tot en met 45 instappen.
Passengers with small children may board first. | Passagiers met kleine kinderen mogen als eerste instappen.
The flight has been delayed by two hours. | De vlucht heeft twee uur vertraging.
Due to bad weather, all flights are on hold. | Door slecht weer liggen alle vluchten stil.
Will I make my connecting flight? | Haal ik mijn aansluitende vlucht?
I only have a 50-minute layover. | Ik heb maar 50 minuten overstaptijd.
Where's the transfer desk? | Waar is de transferbalie?
Do I need to go through immigration to transfer? | Moet ik door de paspoortcontrole om over te stappen?
My connecting flight leaves from another terminal. | Mijn aansluitende vlucht vertrekt vanaf een andere terminal.
Can you rebook me on the next flight? | Kunt u me omboeken naar de volgende vlucht?
Will the airline provide a hotel? | Regelt de luchtvaartmaatschappij een hotel?
Here's a meal voucher for the delay. | Hier is een maaltijdbon vanwege de vertraging.
Could you help me put my bag in the overhead bin? | Kunt u me helpen mijn tas in het bagagevak te leggen?
Would you mind switching seats with me? | Zou u met mij van plaats willen ruilen?
Could you put your seat up during the meal? | Wilt u uw stoel rechtop zetten tijdens de maaltijd?
Can I recline my seat? | Mag ik mijn stoel naar achteren zetten?
I'd like a vegetarian meal. | Ik wil graag een vegetarische maaltijd.
I pre-ordered a special meal. | Ik heb vooraf een speciale maaltijd besteld.
Could I have a glass of water, please? | Mag ik een glas water, alstublieft?
We're experiencing some turbulence. | We hebben wat turbulentie.
Please return to your seat and fasten your seat belt. | Ga alstublieft terug naar uw plaats en doe uw gordel om.
Could you fill in this arrival card? | Wilt u deze aankomstkaart invullen?
Do I need to fill in a customs form? | Moet ik een douaneformulier invullen?
We'll be landing in about thirty minutes. | We landen over ongeveer dertig minuten.
Please remain seated until the seat belt sign is off. | Blijf alstublieft zitten tot het gordellampje uit is.
Is this the line for foreign passports? | Is dit de rij voor buitenlandse paspoorten?
How long are you planning to stay? | Hoe lang bent u van plan te blijven?
Do you have a return ticket? | Heeft u een retourticket?
Can you show me your hotel booking? | Kunt u me uw hotelreservering laten zien?
I'm here for a conference. | Ik ben hier voor een congres.
I'm transiting through to Singapore. | Ik reis door naar Singapore.
My bag didn't come out on the carousel. | Mijn tas kwam niet op de bagageband.
I'd like to report a missing bag. | Ik wil een vermiste tas melden.
Here's my baggage tag. | Hier is mijn bagagelabel.
My suitcase was damaged. | Mijn koffer is beschadigd.
Can you deliver the bag to my hotel? | Kunt u de tas naar mijn hotel brengen?
Do I have to declare these items? | Moet ik deze spullen aangeven?
Go through the green channel if you have nothing to declare. | Loop door de groene doorgang als u niets aan te geven heeft.
Fresh fruit and meat are not allowed in. | Vers fruit en vlees mogen niet worden ingevoerd.
Where can I buy a local SIM card? | Waar kan ik een lokale simkaart kopen?
Is the exchange rate better in the city? | Is de wisselkoers in de stad beter?
How do I get to the city center from here? | Hoe kom ik van hier naar het stadscentrum?
The airport express takes about 35 minutes. | De luchthavenexpress doet er ongeveer 35 minuten over.
I'll be waiting for you at arrivals. | Ik wacht op je in de aankomsthal.
I'll hold a sign with your name. | Ik houd een bordje met je naam omhoog.
Let me help you with your luggage. | Laat me je helpen met je bagage.
How was your flight? | Hoe was je vlucht?
The flight was bumpy. | De vlucht was hobbelig.
I didn't sleep at all on the plane. | Ik heb in het vliegtuig helemaal niet geslapen.
The food on the plane was pretty good. | Het eten in het vliegtuig was best lekker.
I'll see you off at the airport. | Ik zwaai je uit op het vliegveld.
Can I claim a tax refund here? | Kan ik hier belastingteruggave aanvragen?
Duty-free has some good deals. | De taxfreewinkel heeft goede aanbiedingen.
Is there a lounge I can use? | Is er een lounge die ik kan gebruiken?
I have lounge access with my credit card. | Met mijn creditcard heb ik toegang tot de lounge.
Where's the prayer room? | Waar is de gebedsruimte?
Is there a smoking area? | Is er een rookruimte?
I need to print my boarding pass. | Ik moet mijn instapkaart printen.
The self-service kiosk isn't working. | De selfservicezuil werkt niet.
I'm traveling with a pet. | Ik reis met een huisdier.
I'll need wheelchair assistance. | Ik heb rolstoelassistentie nodig.
Are there any seats with extra legroom? | Zijn er stoelen met extra beenruimte?
How many miles will I earn on this flight? | Hoeveel mijlen spaar ik met deze vlucht?
I'd like to use my miles for an upgrade. | Ik wil mijn mijlen gebruiken voor een upgrade.
My name is misspelled on the ticket. | Mijn naam is verkeerd gespeld op het ticket.
The airline overbooked the flight. | De luchtvaartmaatschappij heeft de vlucht overboekt.
I'd like to file a complaint. | Ik wil een klacht indienen.
I'm entitled to compensation for the delay. | Ik heb recht op compensatie voor de vertraging.
Please keep your belongings with you at all times. | Houd uw bezittingen altijd bij u.
Unattended bags will be removed. | Onbeheerde tassen worden verwijderd.
Thank you for flying with us. | Bedankt dat u met ons gevlogen heeft.
Is there a direct flight, or do I have to change planes? | Is er een rechtstreekse vlucht, of moet ik overstappen?
What's the baggage allowance for this ticket? | Hoeveel bagage mag ik meenemen met dit ticket?
Could I get a blanket and a pillow? | Mag ik een deken en een kussen?
Our departure was delayed by two hours because of the storm. | Ons vertrek had twee uur vertraging door de storm.
Please arrive at the gate 30 minutes before departure. | Wees alstublieft 30 minuten voor vertrek bij de gate.
Our estimated arrival time is 6:45 p.m. | Onze verwachte aankomsttijd is 18.45 uur.
I'll text you as soon as I land. Check the arrival board for updates. | Ik stuur je een bericht zodra ik geland ben. Kijk op het aankomstbord voor updates.
We have a three-hour layover in Hong Kong, so let's grab something to eat. | We hebben drie uur overstaptijd in Hongkong, dus laten we iets gaan eten.
Do I need a visa for a short layover? | Heb ik een visum nodig voor een korte overstap?
We're doing a two-night stopover in Singapore on our way to Australia. | Op weg naar Australië maken we een tussenstop van twee nachten in Singapore.
A layover is a few hours at the airport; a stopover means you leave the airport and stay a while. | Een overstap is een paar uur op het vliegveld; bij een stopover verlaat je het vliegveld en blijf je een tijdje.
My first flight was late, and I missed my connection. | Mijn eerste vlucht was te laat en ik heb mijn aansluiting gemist.
Is there enough time to make my connection? | Heb ik genoeg tijd om mijn aansluiting te halen?
The airline rebooked me on the next connection. | De luchtvaartmaatschappij heeft me omgeboekt naar de volgende aansluiting.
`,
});

// ---------- 高級 Advanced ----------
addDutch("airport", {
  words: `
aviation | de luchtvaart | Ze werkt al twintig jaar in de luchtvaart.
air traffic control | de luchtverkeersleiding | De luchtverkeersleiding vertraagde onze start.
control tower | de verkeerstoren | De verkeerstoren begeleidt elke landing.
hub | het knooppunt; de hub | Taoyuan is een belangrijk knooppunt in Azië.
slot | het slot | Luchtvaartmaatschappijen concurreren om landingsslots.
apron | het platform | Vliegtuigen parkeren op het platform.
taxiway | de taxibaan | Het vliegtuig rijdt over de taxibaan.
jet bridge | de slurf; de vliegtuigbrug | We stapten in via de slurf.
ground crew | het grondpersoneel | Het grondpersoneel laadde de tassen in.
cargo hold | het vrachtruim | Huisdieren reizen in het vrachtruim.
cockpit | de cockpit | Bezoekers mogen de cockpit niet in.
altitude | de hoogte | We vliegen op een kruishoogte van 35.000 voet.
cruising speed | de kruissnelheid | De kruissnelheid is ongeveer 900 km/u.
headwind | de tegenwind | Een sterke tegenwind vertraagde ons.
tailwind | de rugwind | Door rugwind kwamen we vroeg aan.
diversion | de uitwijking | Door slecht weer moesten we uitwijken naar Osaka.
emergency landing | de noodlanding | Het vliegtuig maakte een noodlanding.
evacuation slide | de noodglijbaan | Passagiers verlieten het toestel via de noodglijbaan.
black box | de zwarte doos | Onderzoekers vonden de zwarte doos.
maintenance check | de onderhoudscontrole | De vertraging kwam door een onderhoudscontrole.
de-icing | het ijsvrij maken | Het ijsvrij maken voegde dertig minuten toe aan ons vertrek.
overbooking | de overboeking | Door overboeking hadden tien passagiers geen stoel.
bumped | van de vlucht gezet | Ik werd naar een latere vlucht verzet.
compensation | de compensatie | We kregen compensatie voor de vertraging.
voucher | de waardebon | De luchtvaartmaatschappij gaf ons een maaltijdbon.
standby | stand-by | Ik sta stand-by voor de volgende vlucht.
red-eye | de nachtvlucht | Ik nam de nachtvlucht om een hotelnacht te besparen.
codeshare | de codeshare | Dit is een codesharevlucht met Japan Airlines.
alliance | de alliantie | Beide maatschappijen zitten in dezelfde alliantie.
loyalty program | het loyaliteitsprogramma | Het loyaliteitsprogramma geeft toegang tot de lounge.
lounge | de lounge | We ontspanden in de lounge voor de vlucht.
priority boarding | het voorrangsinstappen | Gezinnen met kinderen mogen met voorrang instappen.
fast track | de fasttrack | Zakenreizigers gebruiken de fasttrack.
biometric | biometrisch | Biometrische poortjes scannen je gezicht.
e-gate | de e-gate | Gebruik de e-gate als je geregistreerd bent.
facial recognition | de gezichtsherkenning | Hier heeft gezichtsherkenning instapkaarten vervangen.
pre-clearance | de voorafgaande inklaring | Met voorafgaande inklaring hoef je bij aankomst niet door de douane.
contraband | de smokkelwaar | De douane nam smokkelwaar in beslag op het vliegveld.
quarantine | de quarantaine; de fytosanitaire controle | Fruit moet door de fytosanitaire controle.
sniffer dog | de speurhond | Een speurhond controleerde onze tassen.
prohibited items | de verboden voorwerpen | Aanstekers horen bij de verboden voorwerpen.
tamper-evident | verzegeld | Vloeistoffen uit de taxfreewinkel zitten in verzegelde zakken.
VAT refund | de btw-teruggave | Vraag je btw-teruggave aan voordat je incheckt.
stopover | de stopover | We maakten een stopover van twee dagen in Dubai.
open-jaw | open-jaw | Met een open-jawticket kun je vanuit een andere stad naar huis vliegen.
multi-city | met meerdere bestemmingen | Ik heb een reis met meerdere bestemmingen door Europa geboekt.
fare class | de tariefklasse | Je tariefklasse bepaalt hoeveel mijlen je spaart.
non-refundable | niet-restitueerbaar | De goedkoopste tickets zijn niet-restitueerbaar.
fuel surcharge | de brandstoftoeslag | De brandstoftoeslag is weer gestegen.
carbon offset | de CO2-compensatie | Je kunt CO2-compensatie kopen voor je vlucht.
sustainable aviation fuel | de duurzame vliegtuigbrandstof | Duurzame vliegtuigbrandstof vermindert de uitstoot.
noise pollution | de geluidsoverlast | Omwonenden klagen over geluidsoverlast bij het vliegveld.
curfew | het nachtvliegverbod | Het vliegveld heeft een nachtvliegverbod.
capacity | de capaciteit | De nieuwe terminal verdubbelt de capaciteit.
passenger traffic | het passagiersvervoer | Het passagiersvervoer herstelde zich na de pandemie.
deregulation | de deregulering | Deregulering leidde tot goedkopere vliegtickets.
open skies | open luchtruim | Een verdrag voor open luchtruim maakt meer routes mogelijk.
jet engine | de straalmotor | De straalmotor maakt veel lawaai.
wingspan | de spanwijdte | De A380 heeft een spanwijdte van 80 meter.
fuselage | de romp | Er werden scheuren in de romp gevonden.
landing gear | het landingsgestel | Het landingsgestel kwam soepel naar beneden.
cabin pressure | de cabinedruk | De cabinedruk kan pijn doen aan je oren.
deep vein thrombosis | de trombose | Loop wat rond om trombose te voorkomen.
frequent flyer status | de frequentflyerstatus | Door haar frequentflyerstatus krijgt ze gratis upgrades.
airside | aan de luchtzijde | Winkels na de beveiliging zijn duurder.
landside | aan de landzijde | Zie je aan de landzijde, bij de aankomsthal.
airspace | het luchtruim | Het luchtruim was gesloten door de storm.
flight path | de aanvliegroute | Ons huis ligt onder de aanvliegroute.
holding pattern | het wachtcircuit | We vlogen dertig minuten rondjes in een wachtcircuit.
go-around | de doorstart | De piloot maakte een doorstart door de harde wind.
crosswind | de zijwind | Een sterke zijwind maakte de landing hobbelig.
visibility | het zicht | Slecht zicht vertraagde alle vertrekken.
ground stop | de vertrekstop | Tijdens het onweer werd een vertrekstop afgekondigd.
air marshal | de luchtvaartbeveiliger | Er was een luchtvaartbeveiliger aan boord.
screening | de controle | De controle van passagiers duurt langer tijdens de feestdagen.
body scanner | de bodyscanner | Blijf alstublieft stilstaan in de bodyscanner.
secondary inspection | de nadere controle | Ik werd doorgestuurd voor een nadere controle.
watch list | de signaleringslijst | Zijn naam stond op een signaleringslijst.
trusted traveler | de vertrouwde reiziger | Programma's voor vertrouwde reizigers versnellen de paspoortcontrole.
visa waiver | de visumvrijstelling | Taiwan heeft met veel landen een visumvrijstelling.
electronic travel authorization | de elektronische reisvergunning | Je hebt een elektronische reisvergunning nodig voordat je vliegt.
entry ban | het inreisverbod | Het land stelde tijdens de uitbraak een inreisverbod in.
deportation | de uitzetting | Te lang blijven met een visum kan tot uitzetting leiden.
asylum | het asiel | Hij vroeg asiel aan op het vliegveld.
smuggling | de smokkel | Douaniers onderschepten een smokkelpoging.
airport tax | de luchthavenbelasting | De luchthavenbelasting zit bij de ticketprijs inbegrepen.
landing fee | het landingsgeld | Luchtvaartmaatschappijen betalen op elk vliegveld landingsgeld.
turnaround time | de omdraaitijd | Prijsvechters hebben een heel korte omdraaitijd.
on-time performance | de stiptheid | De stiptheid van de maatschappij is verbeterd.
load factor | de bezettingsgraad | Een hoge bezettingsgraad betekent vollere vliegtuigen.
yield management | het yieldmanagement | Yieldmanagement zet verschillende prijzen voor dezelfde stoel.
dynamic pricing | de dynamische prijsstelling | Door dynamische prijsstelling veranderen tarieven elk uur.
ancillary fees | de bijkomende kosten | Bijkomende kosten zijn onder meer bagage en stoelkeuze.
baggage handler | de bagageafhandelaar | Een bagageafhandelaar laadde de tassen in het vliegtuig.
mishandled baggage | de verkeerd afgehandelde bagage | In de zomer steeg het aandeel verkeerd afgehandelde bagage.
wide-body | het widebody-toestel | Widebody-toestellen hebben twee gangpaden.
narrow-body | het narrowbody-toestel | De meeste korte vluchten gebruiken narrowbody-toestellen.
long-haul | de langeafstandsvlucht | Langeafstandsvluchten kunnen meer dan twaalf uur duren.
short-haul | de korteafstandsvlucht | In Europa worden korteafstandsvluchten vervangen door treinen.
flight shame | de vliegschaamte | Door vliegschaamte kiezen sommige reizigers voor de trein.
wanderlust | de reislust | Mijn reislust begon na mijn studie.
itchy feet | kriebels om op reis te gaan | Elke zomer krijg ik kriebels om op reis te gaan.
a flying visit | een bliksembezoek | Het was maar een bliksembezoek.
come in for a landing | aanvliegen om te landen | Het vliegtuig vliegt zo aan om te landen.
cleared for takeoff | toestemming om op te stijgen | Vlucht 7, u heeft toestemming om op te stijgen.
when pigs fly | als de kalveren op het ijs dansen | Hij is op tijd als de kalveren op het ijs dansen.
high-flyer | de hoogvlieger | Ze is echt een hoogvlieger op haar werk.
the sky's the limit | alles is mogelijk | Met jouw vaardigheden is alles mogelijk.
miss the flight | de vlucht missen | Schiet op, anders missen we de vlucht.
globetrotter | de wereldreiziger | Mijn oom is een echte wereldreiziger.
hit the ground running | meteen vliegend van start gaan | Ik wil in mijn nieuwe baan meteen vliegend van start gaan.
get off the ground | van de grond komen | Het project komt eindelijk van de grond.
under the radar | onder de radar | Hij bleef jarenlang onder de radar.
running on fumes | op je laatste reserves draaien | Na de lange reis draai ik op mijn laatste reserves.
a whirlwind trip | een bliksemreis | We maakten een bliksemreis door Europa.
`,
  phrases: `
We've been rebooked on a later flight at no extra cost. | We zijn zonder extra kosten omgeboekt naar een latere vlucht.
Due to a ground stop, all departures are on hold. | Door een vertrekstop liggen alle vertrekken stil.
I'd like to file a claim for my damaged suitcase. | Ik wil een claim indienen voor mijn beschadigde koffer.
Airlines routinely overbook flights to offset no-shows. | Luchtvaartmaatschappijen overboeken vluchten standaard om no-shows op te vangen.
Passengers who are bumped are entitled to compensation. | Passagiers die van een vlucht worden gezet, hebben recht op compensatie.
Compensation rules vary significantly between jurisdictions. | Compensatieregels verschillen sterk per rechtsgebied.
Hidden fees have made comparing fares increasingly difficult. | Verborgen kosten maken het vergelijken van tarieven steeds moeilijker.
Budget carriers unbundle everything from seats to snacks. | Prijsvechters rekenen voor alles apart, van stoelen tot snacks.
Dynamic pricing means fares change by the hour. | Door dynamische prijsstelling veranderen tarieven per uur.
Loyalty programs have become hugely profitable for airlines. | Loyaliteitsprogramma's zijn enorm winstgevend geworden voor luchtvaartmaatschappijen.
Airport security is often criticized as security theater. | Luchthavenbeveiliging wordt vaak bekritiseerd als schijnveiligheid.
Biometric screening speeds things up but raises privacy concerns. | Biometrische controle versnelt het proces, maar roept privacyzorgen op.
Facial recognition is now used at many boarding gates. | Gezichtsherkenning wordt nu bij veel gates gebruikt.
Passenger data is shared between governments. | Passagiersgegevens worden tussen overheden gedeeld.
Trusted traveler programs let you skip the long lines. | Met programma's voor vertrouwde reizigers sla je de lange rijen over.
Automated e-gates have cut waiting times at immigration. | Automatische e-gates hebben de wachttijden bij de paspoortcontrole verkort.
Visa-free access depends on reciprocal agreements. | Visumvrije toegang hangt af van wederzijdse afspraken.
Some countries require electronic travel authorization in advance. | Sommige landen eisen vooraf een elektronische reisvergunning.
Make sure your passport is valid for at least six months. | Zorg dat je paspoort nog minstens zes maanden geldig is.
I was pulled aside for a random secondary inspection. | Ik werd apart genomen voor een willekeurige nadere controle.
The customs officer questioned me about the purpose of my trip. | De douanier ondervroeg me over het doel van mijn reis.
Undeclared goods can be confiscated. | Niet-aangegeven goederen kunnen in beslag worden genomen.
Biosecurity rules are particularly strict in some countries. | In sommige landen zijn de biosecurityregels bijzonder streng.
Hub airports compete fiercely for transfer passengers. | Hubluchthavens concurreren fel om transferpassagiers.
A missed connection can have a domino effect on your whole trip. | Een gemiste aansluiting kan een domino-effect hebben op je hele reis.
Booking everything on one ticket protects you if you miss a connection. | Alles op één ticket boeken beschermt je als je een aansluiting mist.
Self-transfer itineraries are cheaper but riskier. | Reizen met zelf overstappen zijn goedkoper, maar riskanter.
Air traffic control strikes can cripple an entire region. | Stakingen bij de luchtverkeersleiding kunnen een hele regio lamleggen.
The delay was caused by a knock-on effect from earlier flights. | De vertraging kwam door een kettingreactie van eerdere vluchten.
Airspace closures have forced longer routes. | Door gesloten luchtruim moeten vliegtuigen langere routes nemen.
Crew shortages led to a wave of cancellations. | Personeelstekorten leidden tot een golf van annuleringen.
Pilots are bound by strict rules on duty hours. | Piloten zijn gebonden aan strenge regels voor diensttijden.
Turbulence is uncomfortable but rarely dangerous. | Turbulentie is onaangenaam, maar zelden gevaarlijk.
Statistically, flying is far safer than driving. | Statistisch gezien is vliegen veel veiliger dan autorijden.
Every incident is investigated to prevent a recurrence. | Elk incident wordt onderzocht om herhaling te voorkomen.
The plane was diverted because of a medical emergency. | Het vliegtuig werd omgeleid vanwege een medisch noodgeval.
The flight was forced to turn back shortly after takeoff. | De vlucht moest kort na de start omkeren.
The aircraft was grounded pending a safety inspection. | Het toestel werd aan de grond gehouden in afwachting van een veiligheidsinspectie.
Aviation accounts for a growing share of carbon emissions. | De luchtvaart is verantwoordelijk voor een groeiend deel van de CO2-uitstoot.
Sustainable aviation fuel is still prohibitively expensive. | Duurzame vliegtuigbrandstof is nog onbetaalbaar duur.
Carbon offsets for flights are of questionable value. | CO2-compensatie voor vluchten is van twijfelachtige waarde.
Some travelers are choosing to fly less out of climate concerns. | Sommige reizigers vliegen minder uit zorg om het klimaat.
Flight shame has gained traction in Northern Europe. | Vliegschaamte wint terrein in Noord-Europa.
Airports are major employers in their regions. | Vliegvelden zijn grote werkgevers in hun regio.
Night flight restrictions protect nearby residents from noise. | Beperkingen op nachtvluchten beschermen omwonenden tegen lawaai.
The new runway has been fiercely opposed by local residents. | De nieuwe landingsbaan stuit op fel verzet van omwonenden.
Airport expansion often clashes with environmental goals. | Uitbreiding van vliegvelden botst vaak met milieudoelen.
Airports have become shopping malls with runways attached. | Vliegvelden zijn winkelcentra met landingsbanen geworden.
Retail revenue keeps many airports profitable. | Winkelinkomsten houden veel vliegvelden winstgevend.
Lounge access has become a key perk for frequent flyers. | Toegang tot de lounge is een belangrijk voordeel voor frequent flyers geworden.
Status matches let you transfer elite status between airlines. | Met een statusmatch kun je je elitestatus naar een andere maatschappij overzetten.
Award seats are notoriously hard to find. | Stoelen die je met mijlen kunt boeken zijn berucht moeilijk te vinden.
Points devaluations erode the value of your miles. | Devaluaties van punten tasten de waarde van je mijlen aan.
I always buy travel insurance for long-haul trips. | Voor verre reizen sluit ik altijd een reisverzekering af.
Read the policy carefully to see what's covered. | Lees de polis zorgvuldig om te zien wat er gedekt is.
Lost luggage claims can drag on for months. | Claims voor verloren bagage kunnen maanden aanslepen.
Tracking devices let you see exactly where your bag is. | Met trackers zie je precies waar je tas is.
Mishandled baggage rates have improved in recent years. | Het aandeel verkeerd afgehandelde bagage is de laatste jaren verbeterd.
Packing light saves you time and money. | Licht inpakken bespaart je tijd en geld.
I never check a bag on short trips. | Op korte reizen check ik nooit een tas in.
Long-haul flights take a real toll on the body. | Lange vluchten eisen echt hun tol van je lichaam.
Staying hydrated helps with jet lag. | Genoeg drinken helpt tegen jetlag.
Get some sunlight to reset your body clock. | Ga in het zonlicht om je biologische klok bij te stellen.
Deep vein thrombosis is a risk on very long flights. | Trombose is een risico op heel lange vluchten.
Cabin crew are trained first and foremost for safety, not service. | Cabinepersoneel is in de eerste plaats opgeleid voor veiligheid, niet voor service.
Passengers who become disruptive can face criminal charges. | Passagiers die zich misdragen kunnen strafrechtelijk worden vervolgd.
Air rage incidents have increased in recent years. | Incidenten met agressie aan boord zijn de laatste jaren toegenomen.
Reclining your seat remains a surprisingly divisive issue. | Je stoel naar achteren zetten blijft een verrassend omstreden kwestie.
Legroom has been steadily shrinking in economy. | De beenruimte in de economyclass wordt steeds kleiner.
Premium economy offers a middle ground at a reasonable price. | Premium economy biedt een middenweg voor een redelijke prijs.
Business class fares are often paid for by companies. | Tickets voor de businessclass worden vaak door bedrijven betaald.
Corporate travel has never fully recovered since the pandemic. | Zakenreizen hebben zich sinds de pandemie nooit volledig hersteld.
Video calls have replaced many business trips. | Videogesprekken hebben veel zakenreizen vervangen.
Wheelchair users still face too many barriers when flying. | Rolstoelgebruikers stuiten bij het vliegen nog op te veel obstakels.
Mobility aids are too often damaged in transit. | Mobiliteitshulpmiddelen raken onderweg te vaak beschadigd.
Airports are introducing quiet rooms for neurodivergent travelers. | Vliegvelden voeren stilteruimtes in voor neurodivergente reizigers.
Unaccompanied minors are escorted by airline staff. | Minderjarigen die alleen reizen worden begeleid door personeel van de maatschappij.
Smuggling is often detected through behavioral profiling. | Smokkel wordt vaak ontdekt door gedragsprofilering.
Sniffer dogs are trained to detect drugs and food. | Speurhonden zijn getraind om drugs en voedsel op te sporen.
Never agree to carry a bag for a stranger. | Neem nooit een tas mee voor een onbekende.
Travel scams often target tired passengers on arrival. | Reisoplichters richten zich vaak op vermoeide passagiers bij aankomst.
Use only licensed taxis from the official rank. | Neem alleen officiële taxi's van de officiële standplaats.
Airport transfers can be booked in advance for peace of mind. | Je kunt vervoer van het vliegveld vooraf boeken voor gemoedsrust.
The airport rail link has transformed access to the city. | De spoorverbinding met het vliegveld heeft de bereikbaarheid van de stad veranderd.
Airports are designed to keep you moving and spending. | Vliegvelden zijn ontworpen om je in beweging te houden en geld te laten uitgeven.
Wayfinding is surprisingly hard to get right in big terminals. | Goede bewegwijzering is in grote terminals verrassend moeilijk.
The terminal was designed with natural light and greenery. | De terminal is ontworpen met daglicht en groen.
Some airports are attractions in their own right. | Sommige vliegvelden zijn op zichzelf een bezienswaardigheid.
Airport hotels are a lifesaver on long layovers. | Luchthavenhotels zijn een uitkomst bij lange overstappen.
Some airports offer free city tours during long layovers. | Sommige vliegvelden bieden gratis stadstours aan tijdens lange overstappen.
Flying has been democratized over the past few decades. | Vliegen is de afgelopen decennia voor iedereen bereikbaar geworden.
Cheap flights have transformed tourism, for better and worse. | Goedkope vluchten hebben het toerisme veranderd, ten goede en ten kwade.
Overtourism is partly a side effect of low-cost air travel. | Overtoerisme is deels een bijwerking van goedkoop vliegen.
Regional airports depend heavily on government subsidies. | Regionale vliegvelden zijn sterk afhankelijk van overheidssubsidie.
The route was cut because it wasn't profitable. | De route werd geschrapt omdat hij niet winstgevend was.
Codeshare flights can be confusing for passengers. | Codesharevluchten kunnen verwarrend zijn voor passagiers.
Airline alliances offer smoother connections between partners. | Allianties bieden soepelere aansluitingen tussen partners.
Mergers have reduced competition and pushed up fares. | Fusies hebben de concurrentie verminderd en de tarieven opgedreven.
There's still something magical about watching a plane take off. | Er is nog steeds iets magisch aan een opstijgend vliegtuig.
Every departure lounge is full of stories. | Elke vertrekhal zit vol verhalen.
`,
});

addDutch("airport", {
  words: `
room rate | de kamerprijs | Zit wifi bij de kamerprijs inbegrepen?
included | inbegrepen | Is het ontbijt bij de prijs inbegrepen?
check a bag | een tas inchecken | Kan ik deze tas inchecken?
store luggage | bagage laten bewaren | Kan ik mijn bagage hier een paar uur laten bewaren?
`,
  phrases: `
I have a reservation under the name Lin. | Ik heb een reservering op naam van Lin.
Is breakfast included in the price? | Is het ontbijt bij de prijs inbegrepen?
Is Wi-Fi included in the room rate? | Zit wifi bij de kamerprijs inbegrepen?
Where can I pick up my checked baggage? | Waar kan ik mijn ingecheckte bagage ophalen?
Can I check this bag? | Kan ik deze tas inchecken?
What time does the flight leave? | Hoe laat vertrekt de vlucht?
Could I store my luggage here for a few hours? | Kan ik mijn bagage hier een paar uur laten bewaren?
Could I leave my luggage here until 5 p.m.? | Kan ik mijn bagage hier tot vijf uur laten staan?
Could you hold my bags after I check out? | Kunt u mijn tassen bewaren nadat ik heb uitgecheckt?
I'd like to check two bags. | Ik wil graag twee tassen inchecken.
How many bags can I check for free? | Hoeveel tassen kan ik gratis inchecken?
What time does our flight take off tomorrow? | Hoe laat stijgt ons vliegtuig morgen op?
`,
});
