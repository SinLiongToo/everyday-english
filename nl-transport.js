// 荷蘭文對照（Nederlands）：行・交通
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
addDutch("transport", {
  words: `
bus | de bus | Ik ga met de bus naar school.
train | de trein | De trein vertrekt om negen uur.
ticket | het kaartje | Ik heb een kaartje naar Taichung nodig.
station | het station | Waar is het treinstation?
left | links | Ga op de hoek linksaf.
walk | lopen | Ik loop elke dag naar mijn werk.
car | de auto | Mijn vader rijdt in een rode auto.
taxi | de taxi | Laten we een taxi nemen.
bike | de fiets | Ik fiets naar school.
MRT | de metro | De metro is snel en schoon.
airport | het vliegveld | Hoe kom ik bij het vliegveld?
plane | het vliegtuig | Het vliegtuig landt om drie uur.
boat | de boot | We namen een boot naar het eiland.
map | de kaart | Kun je het me op de kaart laten zien?
road | de weg | Deze weg is erg druk.
street | de straat | De bank is in deze straat.
bridge | de brug | Loop over de brug.
corner | de hoek | De winkel is op de hoek.
stop | de halte | Stap uit bij de volgende halte.
fast | snel | Deze trein is erg snel.
slow | langzaam | De bus is langzaam vandaag.
near | dichtbij | Is het station hier dichtbij?
far | ver | Is het ver van hier?
right | rechts | Ga bij het stoplicht rechtsaf.
straight | rechtdoor | Ga twee straten rechtdoor.
drive | rijden; autorijden | Kun je autorijden?
ride | rijden (op) | Ik rijd op een scooter naar mijn werk.
get on | instappen | Stap voorin de bus in.
get off | uitstappen | Waar moet ik uitstappen?
wait | wachten | Wacht alsjeblieft op het groene licht.
late | te laat | De bus is weer te laat.
early | vroeg | Laten we vroeg vertrekken om de drukte te vermijden.
seat | de stoel; de plaats | Is deze plaats bezet?
scooter | de scooter | Veel mensen in Taiwan rijden op een scooter.
truck | de vrachtwagen | Een grote vrachtwagen blokkeert de weg.
ship | het schip | Het schip is erg groot.
helicopter | de helikopter | Er vliegt een helikopter boven de stad.
subway | de metro | Neem de metro naar het centrum.
motorcycle | de motor | Mijn oom rijdt op een motor.
ambulance | de ambulance | Bel een ambulance!
police car | de politieauto | Er staat een politieauto buiten.
fire truck | de brandweerauto | De brandweerauto is rood.
wheel | het wiel | Een auto heeft vier wielen.
helmet | de helm | Draag altijd een helm.
seat belt | de veiligheidsgordel | Doe je veiligheidsgordel om.
traffic | het verkeer | Er is veel verkeer vandaag.
red light | het rode licht | Stop bij het rode licht.
green light | het groene licht | Rijd door bij groen licht.
go | gaan | Laten we gaan!
come back | terugkomen | Kom snel terug!
turn | afslaan | Sla de volgende straat in.
cross | oversteken | Steek de straat voorzichtig over.
park | parkeren | Je mag hier niet parkeren.
fly | vliegen | We vliegen morgen naar Tokio.
sail | varen | We voeren rond het eiland.
lost | verdwaald | Ik ben verdwaald. Kunt u me helpen?
bus stop | de bushalte | De bushalte is daar.
next | volgende | Stap uit bij het volgende station.
first | eerste | Neem de eerste links.
behind | achter | Het station is achter het winkelcentrum.
in front of | voor | We spreken af voor het station.
next to | naast | De bank is naast het postkantoor.
across from | tegenover | Het park is tegenover de school.
between | tussen | Het café zit tussen de bank en de boekwinkel.
block | het blok; de straat | Loop twee straten door en ga dan rechtsaf.
minute | de minuut | De bus komt elke tien minuten.
hour | het uur | De reis duurt een uur.
gas | de benzine | We hebben benzine nodig.
van | het busje | We huurden een busje voor de reis.
tram | de tram | Je kunt de tram naar de oude stad nemen.
cable car | de kabelbaan | Laten we met de kabelbaan de berg op gaan.
wheelchair | de rolstoel | De bus heeft plaats voor een rolstoel.
sidewalk | de stoep | Loop op de stoep, niet op de weg.
road sign | het verkeersbord | Kijk naar het verkeersbord.
tire | de band | De auto heeft een lekke band.
engine | de motor | De motor maakt veel lawaai.
driver | de chauffeur | De buschauffeur is vriendelijk.
horn | de claxon | Gebruik 's nachts de claxon niet.
brake | de rem | Trap op de rem om te stoppen.
steering wheel | het stuur | Houd het stuur met beide handen vast.
ticket machine | de kaartjesautomaat | Koop een kaartje bij de kaartjesautomaat.
stairs | de trap | Neem de trap naar het perron.
east | het oosten | De zon komt op in het oosten.
west | het westen | Rijd tien minuten naar het westen.
north | het noorden | Het station ligt ten noorden van het park.
south | het zuiden | We gaan naar het zuiden, naar Kaohsiung.
speed | de snelheid | Let op je snelheid.
road trip | de autoreis | We maakten vorige zomer een autoreis.
rain | de regen | Rijd langzaam in de regen.
dangerous | gevaarlijk | Deze weg is 's nachts gevaarlijk.
safe | veilig | Is het veilig om hier over te steken?
careful | voorzichtig | Wees voorzichtig op de trap.
busy | druk | Het station is erg druk.
full | vol | De bus is vol.
empty | leeg | De trein is bijna leeg.
hurry | opschieten | Schiet op, de bus komt eraan!
arrive | aankomen | De trein komt om vijf uur aan.
leave | vertrekken | Wanneer vertrekt de bus?
trip | de reis | Hoe was je reis?
sign | het bord | Op het bord staat "Verboden te parkeren".
drop me off | me afzetten | Kunt u me hier afzetten?
get out | uitstappen | Ik stap hier uit. Bedankt!
miss my stop | mijn halte missen | Ik mis altijd mijn halte als ik op mijn telefoon zit.
mechanic | de monteur | De monteur maakte mijn scooter in tien minuten.
repair shop | de garage | Ik bracht mijn auto naar de garage.
won't start | wil niet starten | Mijn scooter wil niet starten.
dead battery | de lege accu | Ik liet de lichten aan en nu is mijn accu leeg.
jump-start | starten met startkabels | Kun je me helpen mijn auto met startkabels te starten?
oil change | de olieverversing | Mijn scooter heeft elke 1.000 kilometer een olieverversing nodig.
engine oil | de motorolie | Controleer de motorolie één keer per maand.
warning light | het waarschuwingslampje | Er ging een waarschuwingslampje branden.
wiper | de ruitenwisser | De ruitenwissers doen het niet.
brake light | het remlicht | Je remlicht is kapot.
leak | lekken | Mijn auto lekt olie.
noise | het geluid | Mijn scooter maakt een vreemd geluid.
squeak | piepen | De remmen piepen als ik stop.
pump up | oppompen | Kunt u mijn banden oppompen?
fix | maken; repareren | Kunt u het vandaag maken?
break down | pech krijgen | Oude auto's krijgen vaak pech in de zomer.
side mirror | de zijspiegel | Iemand heeft mijn zijspiegel gebroken.
service | de onderhoudsbeurt | Mijn auto moet een onderhoudsbeurt krijgen.
`,
  phrases: `
How do I get to the MRT station? | Hoe kom ik bij het metrostation?
Go straight and turn right. | Ga rechtdoor en dan rechtsaf.
How long does it take? | Hoe lang duurt het?
Where is the bus stop? | Waar is de bushalte?
Where is the train station? | Waar is het treinstation?
How do I get to the station? | Hoe kom ik bij het station?
Is it far from here? | Is het ver van hier?
It's near here. | Het is hier dichtbij.
Go straight. | Ga rechtdoor.
Turn left. | Ga linksaf.
Turn right. | Ga rechtsaf.
It's on your left. | Het is aan je linkerhand.
It's on the corner. | Het is op de hoek.
Cross the street. | Steek de straat over.
Wait for the green light. | Wacht op het groene licht.
Which bus goes to the airport? | Welke bus gaat naar het vliegveld?
Does this bus go downtown? | Gaat deze bus naar het centrum?
When is the next bus? | Wanneer gaat de volgende bus?
The bus is late. | De bus is te laat.
I missed the bus. | Ik heb de bus gemist.
How much is the ticket? | Hoeveel kost het kaartje?
One ticket, please. | Eén kaartje, alstublieft.
A return ticket, please. | Een retourtje, alstublieft.
Where do I get off? | Waar moet ik uitstappen?
Please tell me when to get off. | Wilt u me zeggen wanneer ik moet uitstappen?
I get off at the next stop. | Ik stap uit bij de volgende halte.
Press the button to stop. | Druk op de knop om te stoppen.
Let's take a taxi. | Laten we een taxi nemen.
Please take me to this address. | Breng me naar dit adres, alstublieft.
Stop here, please. | Stop hier, alstublieft.
How much do I owe you? | Hoeveel ben ik u schuldig?
Keep the change. | Laat maar zitten.
I take the MRT to work. | Ik ga met de metro naar mijn werk.
I walk to school. | Ik loop naar school.
I ride my bike every day. | Ik fiets elke dag.
I drive to work. | Ik rijd met de auto naar mijn werk.
Can you give me a ride? | Kun je me een lift geven?
I'll pick you up at seven. | Ik haal je om zeven uur op.
I'll drop you off at the station. | Ik zet je af bij het station.
Fasten your seat belt. | Doe je gordel om.
Wear your helmet. | Zet je helm op.
Slow down! | Rustig aan!
Be careful on the road. | Wees voorzichtig op de weg.
The traffic is bad today. | Het verkeer is slecht vandaag.
We're stuck in traffic. | We staan vast in het verkeer.
There's a traffic jam. | Er is een file.
I'm running late. | Ik ben aan de late kant.
I'm on my way. | Ik ben onderweg.
I'll be there in ten minutes. | Ik ben er over tien minuten.
Where can I park? | Waar kan ik parkeren?
Is there a parking lot near here? | Is er hier een parkeerplaats in de buurt?
You can't park here. | Je mag hier niet parkeren.
We need gas. | We moeten tanken.
Let's stop at the gas station. | Laten we bij het tankstation stoppen.
The train is coming. | De trein komt eraan.
Stand behind the yellow line. | Blijf achter de gele lijn staan.
Let people get off first. | Laat eerst mensen uitstappen.
Is this seat taken? | Is deze plaats bezet?
Please give this seat to someone who needs it. | Geef deze plaats alstublieft aan iemand die hem nodig heeft.
Hold on to the handrail. | Houd de leuning vast.
Which platform is it? | Welk perron is het?
The train leaves at nine. | De trein vertrekt om negen uur.
It takes about an hour. | Het duurt ongeveer een uur.
Change trains at Taipei Main Station. | Stap over op Taipei Main Station.
Where's the exit? | Waar is de uitgang?
Take Exit 2. | Neem uitgang 2.
I'm lost. | Ik ben verdwaald.
Can you show me on the map? | Kunt u het me op de kaart laten zien?
Is there a bus to the zoo? | Gaat er een bus naar de dierentuin?
The bus is full. | De bus is vol.
Get on the bus. | Stap in de bus.
Get off the train. | Stap uit de trein.
I use my card for the bus. | Ik betaal de bus met mijn kaart.
Tap your card here. | Houd je kaart hier tegen de lezer.
My card doesn't have enough money. | Er staat niet genoeg saldo op mijn kaart.
Where can I top up my card? | Waar kan ik mijn kaart opwaarderen?
Let's walk. It's not far. | Laten we lopen. Het is niet ver.
It's a five-minute walk. | Het is vijf minuten lopen.
The road is closed. | De weg is afgesloten.
Look both ways. | Kijk naar links en naar rechts.
Don't cross on a red light. | Steek niet over bij rood licht.
Use the crosswalk. | Gebruik het zebrapad.
The bridge is over there. | De brug is daar.
I'm afraid of flying. | Ik heb vliegangst.
I like taking the train. | Ik reis graag met de trein.
The train is fast. | De trein is snel.
The bus is cheap. | De bus is goedkoop.
Taxis are expensive here. | Taxi's zijn hier duur.
I rent a scooter on weekends. | In het weekend huur ik een scooter.
Can I bring my bike on the train? | Mag ik mijn fiets meenemen in de trein?
Have a safe trip! | Goede reis!
Text me when you get home. | Stuur me een berichtje als je thuis bent.
Let's meet at the station. | Laten we bij het station afspreken.
Which way is north? | Waar is het noorden?
Go up the stairs. | Ga de trap op.
The escalator is broken. | De roltrap is kapot.
Where's the ticket machine? | Waar is de kaartjesautomaat?
Where's the taxi stand? | Waar is de taxistandplaats?
Call me a taxi, please. | Bel een taxi voor me, alstublieft.
Is this the right train? | Is dit de goede trein?
My car got towed. | Mijn auto is weggesleept.
I got a parking ticket. | Ik heb een parkeerbon gekregen.
Could you drop me off here? | Kunt u me hier afzetten?
Could you drop me off in front of the hotel? | Kunt u me voor het hotel afzetten?
Could you drop me off near the station? | Kunt u me bij het station afzetten?
I'll get out here. Thanks! | Ik stap hier uit. Bedankt!
I'm getting off here. | Ik stap hier uit.
I'm getting off at the next stop. | Ik stap bij de volgende halte uit.
This is my stop. I'm getting off. | Dit is mijn halte. Ik stap uit.
I missed my stop. | Ik heb mijn halte gemist.
Sorry, I missed my stop. | Sorry, ik heb mijn halte gemist.
I fell asleep and missed my stop. | Ik viel in slaap en miste mijn halte.
I went two stops past my stop. | Ik ben twee haltes te ver doorgereden.
Can you tell me when we get to the next stop? | Kunt u me zeggen wanneer we bij de volgende halte zijn?
The train passed the station without stopping. | De trein reed het station voorbij zonder te stoppen.
My car won't start. | Mijn auto wil niet starten.
My scooter has a flat tire. | Mijn scooter heeft een lekke band.
Is there a repair shop near here? | Is er hier een garage in de buurt?
How much will it cost to fix? | Hoeveel kost het om het te repareren?
Can you take a look at my brakes? | Kunt u even naar mijn remmen kijken?
The brakes are making a squeaking noise. | De remmen maken een piepend geluid.
I need an oil change. | Ik moet de olie laten verversen.
Can you check the tire pressure? | Kunt u de bandenspanning controleren?
Can I leave it here and pick it up tomorrow? | Kan ik hem hier laten en morgen ophalen?
It's ready. You can pick it up now. | Hij is klaar. U kunt hem nu ophalen.
My headlight is out. | Mijn koplamp doet het niet.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("transport", {
  words: `
commute | het woon-werkverkeer; de reistijd | Mijn reistijd naar het werk is ongeveer veertig minuten.
transfer | overstappen | Je moet overstappen op Taipei Main Station.
delay | de vertraging | Er is vertraging door de zware regen.
rush hour | het spitsuur | De metro is druk tijdens het spitsuur.
fare | de ritprijs | De ritprijs is dertig dollar.
traffic jam | de file | Sorry dat ik te laat ben. Ik stond in de file.
platform | het perron | De trein vertrekt van perron drie.
departure | het vertrek | De vertrektijd is 8.15 uur.
arrival | de aankomst | Kijk op het aankomstbord of er vertragingen zijn.
one-way | enkele reis | Een enkele reis naar Tainan, alstublieft.
round-trip | retour | Een retourkaartje is goedkoper.
timetable | de dienstregeling | Bekijk de dienstregeling van de bus online.
passenger | de passagier | Alle passagiers moeten hun gordel dragen.
luggage | de bagage | Hoeveel bagage mag ik meenemen?
gate | de gate | Onze vlucht vertrekt van gate twaalf.
boarding pass | de instapkaart | Laat uw instapkaart zien, alstublieft.
check in | inchecken | U kunt online inchecken.
aisle seat | de plaats aan het gangpad | Ik heb liever een plaats aan het gangpad.
route | de route | Wat is de snelste route naar het vliegveld?
detour | de omleiding | We moesten omrijden vanwege werkzaamheden.
intersection | het kruispunt | Ga bij het volgende kruispunt linksaf.
crosswalk | het zebrapad | Gebruik altijd het zebrapad.
traffic light | het stoplicht | Stop bij het stoplicht.
speed limit | de maximumsnelheid | De maximumsnelheid is hier vijftig.
parking lot | de parkeerplaats | De parkeerplaats is vol.
gas station | het tankstation | We moeten bij een tankstation stoppen.
license | het rijbewijs | Ik heb net mijn rijbewijs gehaald.
accident | het ongeluk | Er was een ongeluk op de snelweg.
fine | de boete | Ik kreeg een boete voor fout parkeren.
pedestrian | de voetganger | Bestuurders moeten voetgangers voorrang geven.
carpool | carpoolen | We carpoolen naar ons werk om geld te besparen.
high-speed rail | de hogesnelheidstrein | Met de hogesnelheidstrein ben je in negentig minuten in Kaohsiung.
shuttle | de pendelbus | Neem de gratis pendelbus naar het hotel.
reserved seat | de gereserveerde plaats | Ik heb een gereserveerde plaats in de trein geboekt.
non-reserved | zonder reservering | De rijtuigen zonder reservering zitten vooraan.
express | de sneltrein | Neem de sneltrein; die slaat kleine stations over.
local train | de stoptrein | De stoptrein stopt op elk station.
terminal | de terminal | Onze vlucht vertrekt vanaf Terminal 2.
security check | de veiligheidscontrole | De veiligheidscontrole duurde dertig minuten.
carry-on | de handbagage | Je mag één stuk handbagage meenemen.
baggage claim | de bagageband | Zie je bij de bagageband.
window seat | de plaats bij het raam | Ik vraag altijd om een plaats bij het raam.
canceled | geannuleerd | Onze vlucht is geannuleerd.
on time | op tijd | De trein kwam op tijd aan.
breakdown | de storing | Er was een storing op de blauwe lijn.
flat tire | de lekke band | Ik kreeg een lekke band op de snelweg.
tow | wegslepen | Mijn auto is weggesleept wegens fout parkeren.
parking ticket | de parkeerbon | Ik kreeg een parkeerbon in het centrum.
navigation | de navigatie | Gebruik de navigatie-app om de weg te vinden.
GPS | de gps | De gps stuurde ons de verkeerde kant op.
U-turn | de U-bocht | Je mag hier niet keren.
lane | de rijstrook | Blijf op de rechterrijstrook.
overtake | inhalen | Haal niet in in een bocht.
honk | toeteren | Toeter niet voor het ziekenhuis.
roundabout | de rotonde | Neem de tweede afslag op de rotonde.
highway | de snelweg | De snelweg is druk tijdens feestdagen.
tunnel | de tunnel | De Hsuehshan-tunnel is erg lang.
ferry | de veerboot | We namen een veerboot naar Penghu.
cruise | de cruise | Ze maakten een cruise naar Okinawa.
rental car | de huurauto | We haalden een huurauto op op het vliegveld.
test drive | de proefrit | Mag ik een proefrit maken?
transit card | de ov-kaart | Houd je ov-kaart tegen de lezer bij het poortje.
top up | opwaarderen | Ik moet mijn kaart opwaarderen.
exit | de uitgang | Neem uitgang 3 voor de avondmarkt.
entrance | de ingang | De ingang is aan de linkerkant.
handrail | de leuning | Houd de leuning van de roltrap vast.
refuel | tanken | We moeten tanken voordat we de snelweg op gaan.
diesel | de diesel | Vrachtwagens rijden meestal op diesel.
gasoline | de benzine | De benzineprijzen zijn weer gestegen.
mileage | de kilometerstand | De tweedehands auto heeft een lage kilometerstand.
driving test | het rijexamen | Ik ben in één keer geslaagd voor mijn rijexamen.
learner driver | de leerling-bestuurder | Wees geduldig met de leerling-bestuurder.
rear-view mirror | de binnenspiegel | Kijk in je binnenspiegel voordat je afslaat.
windshield | de voorruit | Een steentje heeft een barst in de voorruit gemaakt.
headlights | de koplampen | Doe je koplampen aan in de tunnel.
turn signal | de richtingaanwijzer | Gebruik je richtingaanwijzer voordat je van rijstrook wisselt.
hazard lights | de alarmlichten | Hij zette zijn alarmlichten aan en stopte langs de kant.
spare tire | het reservewiel | Ligt er een reservewiel in de kofferbak?
jumper cables | de startkabels | Heb je startkabels?
tow truck | de takelwagen | We moesten een takelwagen bellen.
speeding | het te hard rijden | Hij kreeg een bon voor te hard rijden.
speed camera | de flitspaal | Er staat een flitspaal op deze weg.
breathalyzer | de blaastest | De politie liet hem een blaastest doen.
parking meter | de parkeermeter | Gooi munten in de parkeermeter.
valet | de valetparking | Het hotel biedt valetparking aan.
monthly pass | het maandabonnement | Een maandabonnement scheelt geld als je forenst.
turnstile | het toegangspoortje | Houd je kaart tegen het toegangspoortje.
conductor | de conducteur | De conducteur controleerde onze kaartjes.
sleeper train | de nachttrein | We namen een nachttrein naar Hanoi.
dining car | de restauratiewagen | In de restauratiewagen worden warme maaltijden geserveerd.
luggage rack | het bagagerek | Leg je tas in het bagagerek.
standing room | de staanplaats | Er waren alleen nog staanplaatsen.
priority seat | de voorrangsplaats | Geef de voorrangsplaats alstublieft aan een oudere.
bike-sharing | het deelfietsen | Ik gebruik een deelfiets om naar het station te gaan.
dock | het fietsstation | Zet de fiets terug in een willekeurig fietsstation.
two-stage left turn | indirect linksaf | Scooters moeten hier indirect linksaf slaan.
motorway | de autosnelweg | De autosnelweg was afgesloten na de botsing.
overpass | de voetgangersbrug | Gebruik de voetgangersbrug om de weg over te steken.
underpass | de onderdoorgang | De onderdoorgang loopt onder als het regent.
junction | de kruising | Ga bij de volgende kruising rechtsaf.
in the same boat | in hetzelfde schuitje zitten | We zitten allemaal in hetzelfde schuitje.
hit the road | de weg op gaan; vertrekken | Het is laat. Laten we gaan.
miss the boat | de boot missen | Koop nu kaartjes, anders mis je de boot.
the end of the line | het eindstation | Dit is voor mij het eindstation.
in the driver's seat | aan het stuur zitten | Nu zit jij aan het stuur.
backseat driver | de betweter op de achterbank | Hou op met commentaar geven vanaf de achterbank!
on the right track | op de goede weg | Je bent op de goede weg.
off track | van het onderwerp afdwalen | Laten we niet van het onderwerp afdwalen.
fast lane | de snelle baan | Hij houdt van een leven op de snelle baan.
get the show on the road | aan de slag gaan | Laten we aan de slag gaan.
run out of gas | zonder energie zitten | Na het werk zit ik altijd zonder energie.
take a back seat | op de tweede plaats komen | Mijn hobby's komen op de tweede plaats na mijn werk.
jump on the bandwagon | met de massa meelopen | Loop niet zomaar met de massa mee.
a long haul | een lange adem | Engels leren vraagt een lange adem.
stuck in traffic | vaststaan in het verkeer | Ik sta vast in het verkeer. Ik ben er over 20 minuten.
backed up | stilstaan; file | Het verkeer staat vast tot aan de brug.
crawl | stapvoets rijden | Het verkeer rijdt stapvoets door de werkzaamheden.
bumper-to-bumper | bumper aan bumper | Het staat bumper aan bumper op de snelweg.
check engine light | het motorstoringslampje | Het motorstoringslampje brandt.
overheat | oververhit raken | De motor raakte oververhit op de snelweg.
radiator | de radiateur | De radiateur lekt.
coolant | de koelvloeistof | Vul de koelvloeistof bij als de motor koud is.
spark plug | de bougie | Door een slechte bougie kan een scooter moeilijk starten.
air filter | het luchtfilter | Vervang het luchtfilter elk jaar.
brake pad | het remblok | De remblokken zijn versleten.
brake fluid | de remvloeistof | De remvloeistof is laag.
worn out | versleten | De banden zijn versleten.
tread | het profiel | Er zit bijna geen profiel meer op de voorband.
patch | plakken | Ze kunnen de band plakken voor 100 dollar.
drive belt | de aandrijfriem | De aandrijfriem van mijn scooter is geknapt.
carburetor | de carburateur | Oude scooters hebben een carburateur.
fuel injection | de brandstofinjectie | Nieuwe scooters gebruiken brandstofinjectie.
starter motor | de startmotor | De startmotor klikt, maar de motor slaat niet aan.
kick-start | aantrappen | Als de accu leeg is, trap de scooter dan aan.
rattle | rammelen | Er rammelt iets als ik over drempels rijd.
stall | afslaan | De auto sloeg af bij het stoplicht.
quote | de prijsopgave | Kan ik een prijsopgave krijgen voordat u begint?
spare part | het onderdeel | Ze moeten het onderdeel bestellen.
labor | het arbeidsloon | Onderdelen kosten 2.000 en het arbeidsloon 800.
`,
  phrases: `
Which platform does the train leave from? | Van welk perron vertrekt de trein?
I missed my stop. | Ik heb mijn halte gemist.
Could you give me a ride? | Kun je me een lift geven?
What's the quickest way to get downtown? | Wat is de snelste manier om in het centrum te komen?
Is it quicker to take the bus or the MRT? | Is de bus of de metro sneller?
You'll need to transfer at the next station. | Je moet bij het volgende station overstappen.
The trains run every five minutes during rush hour. | Tijdens de spits rijden de treinen elke vijf minuten.
The last train leaves at midnight. | De laatste trein vertrekt om middernacht.
I missed my connection. | Ik heb mijn aansluiting gemist.
The train has been delayed due to a signal problem. | De trein heeft vertraging door een seinstoring.
Service is suspended between these two stations. | Er rijden geen treinen tussen deze twee stations.
There's a shuttle bus replacing the train. | Er rijdt een vervangende bus in plaats van de trein.
Do I need to book a seat in advance? | Moet ik vooraf een plaats reserveren?
The high-speed rail is sold out for Friday. | De hogesnelheidstrein is voor vrijdag uitverkocht.
Is there a discount for students? | Is er korting voor studenten?
Can I change my ticket to a later train? | Kan ik mijn kaartje omzetten naar een latere trein?
I'd like a window seat, please. | Ik wil graag een plaats bij het raam.
Is there a non-reserved car? | Is er een rijtuig zonder reservering?
My commute takes about an hour each way. | Mijn reis naar het werk duurt ongeveer een uur enkele reis.
I spend way too much time commuting. | Ik ben veel te veel tijd kwijt aan forenzen.
I try to avoid rush hour. | Ik probeer de spits te vermijden.
The MRT is packed in the morning. | De metro zit 's ochtends propvol.
I usually listen to podcasts on my commute. | Onderweg naar mijn werk luister ik meestal naar podcasts.
I got a parking ticket. | Ik heb een parkeerbon gekregen.
I got pulled over for speeding. | Ik werd aangehouden voor te hard rijden.
The speed limit here is 50. | De maximumsnelheid is hier 50.
Watch out for speed cameras. | Let op voor flitspalen.
Could you slow down a bit? | Kun je wat langzamer rijden?
Let's take the highway. | Laten we de snelweg nemen.
There's a toll on this road. | Op deze weg moet je tol betalen.
The GPS says to take the next exit. | De gps zegt dat we de volgende afslag moeten nemen.
I think we took a wrong turn. | Ik denk dat we verkeerd zijn afgeslagen.
We should have turned left back there. | We hadden daar links moeten afslaan.
Let's pull over and check the map. | Laten we even stoppen en op de kaart kijken.
I'm not used to driving on the left. | Ik ben niet gewend om links te rijden.
Do I need an international driving permit? | Heb ik een internationaal rijbewijs nodig?
How much does it cost to rent a car for a week? | Hoeveel kost het om een week een auto te huren?
Does the price include insurance? | Is de verzekering bij de prijs inbegrepen?
Return the car with a full tank. | Lever de auto in met een volle tank.
There's a scratch on the bumper already. | Er zit al een kras op de bumper.
The car broke down on the way. | De auto kreeg onderweg pech.
I have a flat tire. | Ik heb een lekke band.
The battery is dead. Can you give me a jump? | De accu is leeg. Kun je me helpen starten met startkabels?
We need to call roadside assistance. | We moeten de wegenwacht bellen.
There was an accident on the freeway. | Er was een ongeluk op de snelweg.
Nobody was hurt, luckily. | Gelukkig raakte niemand gewond.
I'll call the police and report it. | Ik bel de politie en doe aangifte.
Let's exchange insurance details. | Laten we verzekeringsgegevens uitwisselen.
Scooters are everywhere in Taiwan. | In Taiwan zijn overal scooters.
Riding a scooter in the rain is miserable. | Op een scooter rijden in de regen is ellendig.
Make a two-stage left turn here. | Sla hier indirect linksaf.
Bike lanes make cycling much safer. | Fietspaden maken fietsen veel veiliger.
I use the public bikes to get to the station. | Ik neem een deelfiets naar het station.
Where can I return the bike? | Waar kan ik de fiets terugzetten?
The dock is full, so I can't return my bike. | Het fietsstation is vol, dus ik kan mijn fiets niet terugzetten.
Ride-sharing apps are really convenient. | Taxi-apps zijn echt handig.
The driver is two minutes away. | De chauffeur is er over twee minuten.
The fare went up because of high demand. | De ritprijs is gestegen door de grote vraag.
Could you turn on the meter, please? | Wilt u de meter aanzetten, alstublieft?
Is there an extra charge for luggage? | Moet ik extra betalen voor bagage?
The taxi driver took the long way around. | De taxichauffeur reed om.
How long does it take by car? | Hoe lang duurt het met de auto?
It's about a forty-minute drive. | Het is ongeveer veertig minuten rijden.
It depends on the traffic. | Het hangt af van het verkeer.
Traffic is bumper to bumper. | Het staat bumper aan bumper.
There are roadworks on the main road. | Er zijn wegwerkzaamheden op de hoofdweg.
Take a detour through the side streets. | Rijd om via de zijstraten.
The road is closed for the marathon. | De weg is afgesloten vanwege de marathon.
Parking is a nightmare downtown. | Parkeren in het centrum is een nachtmerrie.
It's cheaper to park on the outskirts and take the train. | Het is goedkoper om aan de rand van de stad te parkeren en de trein te nemen.
The ferry runs every hour. | De veerboot vaart elk uur.
Is the ferry affected by the typhoon? | Heeft de veerboot last van de tyfoon?
I get carsick on winding roads. | Ik word wagenziek op bochtige wegen.
I get seasick on boats. | Ik word zeeziek op boten.
Let's take the scenic route. | Laten we de mooie route nemen.
We can stop for a break halfway. | We kunnen halverwege pauze houden.
Is there a rest stop ahead? | Is er verderop een parkeerplaats met voorzieningen?
Let's share the driving. | Laten we om de beurt rijden.
You're driving too close to the car in front. | Je rijdt te dicht op je voorganger.
Don't use your phone while driving. | Gebruik je telefoon niet tijdens het rijden.
Drinking and driving is never okay. | Rijden onder invloed is nooit oké.
Pedestrians have the right of way. | Voetgangers hebben voorrang.
The traffic lights are out at this junction. | De verkeerslichten op dit kruispunt zijn uitgevallen.
The bus driver didn't stop. | De buschauffeur stopte niet.
You have to wave to stop the bus here. | Je moet hier zwaaien om de bus te laten stoppen.
The bus route has changed. | De busroute is veranderd.
Check the app for live arrival times. | Kijk in de app voor actuele aankomsttijden.
The next train is in three minutes. | De volgende trein komt over drie minuten.
I'll get a monthly pass. | Ik neem een maandabonnement.
The monthly pass saves me a lot of money. | Het maandabonnement scheelt me veel geld.
Please mind the gap. | Let op de ruimte tussen trein en perron.
Give up your seat for elderly passengers. | Sta je plaats af aan oudere reizigers.
No eating or drinking on the MRT. | Niet eten of drinken in de metro.
I left my umbrella on the train. | Ik heb mijn paraplu in de trein laten liggen.
Where's the lost and found? | Waar is de afdeling gevonden voorwerpen?
I'd like to report a lost wallet. | Ik wil een verloren portemonnee melden.
We're going on a road trip next week. | We gaan volgende week op autoreis.
Public transport here is excellent. | Het openbaar vervoer hier is uitstekend.
I don't really need a car in the city. | In de stad heb ik niet echt een auto nodig.
Which exit is closest to the museum? | Welke uitgang is het dichtst bij het museum?
I'm stuck in traffic. I'll be there in 20 minutes. | Ik sta vast in het verkeer. Ik ben er over 20 minuten.
The traffic jam is getting worse. | De file wordt steeds langer.
Traffic is backed up all the way to the bridge. | Het verkeer staat vast tot aan de brug.
Traffic is crawling because of the construction. | Het verkeer rijdt stapvoets door de werkzaamheden.
It's bumper-to-bumper traffic on the highway. | Het staat bumper aan bumper op de snelweg.
The check engine light came on this morning. | Vanochtend ging het motorstoringslampje branden.
There's a strange noise when I turn. | Er is een vreemd geluid als ik een bocht neem.
It's leaking oil. | Hij lekt olie.
The engine is overheating. | De motor raakt oververhit.
The steering wheel shakes at high speed. | Het stuur trilt bij hoge snelheid.
The car pulls to one side. | De auto trekt naar één kant.
Please call me before you do any extra work. | Bel me alstublieft voordat u extra werk doet.
Can you patch it, or do I need a new tire? | Kunt u hem plakken, of heb ik een nieuwe band nodig?
The scooter stalls when I stop at red lights. | De scooter slaat af als ik bij rood licht stop.
My scooter is hard to start in the morning. | Mijn scooter start 's ochtends moeilijk.
Your brake pads are almost worn out. | Uw remblokken zijn bijna versleten.
We need to order the part. It'll take three days. | We moeten het onderdeel bestellen. Dat duurt drie dagen.
`,
});

// ---------- 高級 Advanced ----------
addDutch("transport", {
  words: `
infrastructure | de infrastructuur | De overheid investeert in spoorinfrastructuur.
congestion | de congestie; de verkeersdrukte | Rekeningrijden zou de drukte in het centrum kunnen verminderen.
emissions | de uitstoot | Elektrische bussen verminderen de CO2-uitstoot.
autonomous | autonoom; zelfrijdend | Zelfrijdende voertuigen worden nog getest.
itinerary | het reisschema | Ik stuur je ons reisschema.
layover | de tussenstop | We hebben een tussenstop van vijf uur in Tokio.
mobility | de mobiliteit | Deelfietsen verbeteren de mobiliteit in de stad.
commuter | de forens | Duizenden forensen gebruiken deze lijn dagelijks.
logistics | de logistiek | Het bedrijf verzorgt de logistiek voor webwinkels.
freight | de vracht | De meeste vracht gaat nog steeds over zee.
ridesharing | het ritten delen | Taxi-apps hebben de taxibranche veranderd.
toll | de tol | Op de snelweg is er elektronische tolheffing.
bottleneck | het knelpunt | De brug is in de spits een groot knelpunt.
gridlock | het verkeersinfarct | Na de parade was er een totaal verkeersinfarct in de stad.
carbon footprint | de CO2-voetafdruk | Vliegen vergroot je CO2-voetafdruk.
electric vehicle | de elektrische auto | De verkoop van elektrische auto's stijgt snel.
charging station | het laadstation | Er is een laadstation in de parkeergarage.
subsidy | de subsidie | De overheid geeft subsidie voor elektrische scooters.
jet lag | de jetlag | Ik ben nog aan het herstellen van mijn jetlag.
turbulence | de turbulentie | Doe uw gordel om. We verwachten turbulentie.
customs | de douane | Het duurde een uur om door de douane te komen.
red-eye flight | de nachtvlucht | Ik nam een nachtvlucht om een dag te winnen.
overbooked | overboekt | De vlucht was overboekt, dus ze boden waardebonnen aan.
stranded | gestrand | Honderden reizigers strandden door de tyfoon.
punctual | stipt; punctueel | Japanse treinen zijn beroemd om hun stiptheid.
walkability | de beloopbaarheid | De beloopbaarheid van de wijk trekt jonge gezinnen.
bike lane | het fietspad | De stad heeft afgeschermde fietspaden in het centrum aangelegd.
urban planning | de stedenbouw | Goede stedenbouw vermindert de behoefte aan auto's.
road rage | de verkeersagressie | Incidenten met verkeersagressie nemen toe.
fuel efficiency | het brandstofverbruik; de zuinigheid | Hybrides zijn zuiniger met brandstof.
scenic route | de toeristische route | Laten we de mooie route langs de kust nemen.
last mile | de laatste kilometer | Deelscooters lossen het probleem van de laatste kilometer op.
expressway | de autoweg | De autoweg was afgesloten voor reparaties.
public transit | het openbaar vervoer | Het openbaar vervoer moet voor iedereen betaalbaar zijn.
transit-oriented | ov-gericht | Ov-gerichte ontwikkeling vermindert autogebruik.
modal shift | de modal shift | Beleid stimuleert een verschuiving van de auto naar de trein.
micromobility | de micromobiliteit | Micromobiliteit omvat e-bikes en steps.
e-scooter | de elektrische step | Elektrische steps zijn verboden op de stoep.
ride-hailing | de taxi-app; het ritten bestellen | Chauffeurs van taxi-apps willen betere bescherming.
self-driving | zelfrijdend | Zelfrijdende taxi's worden in sommige steden getest.
hydrogen | de waterstof | Waterstofbussen stoten alleen water uit.
battery swap | het accuwisselen | Gogoro was een pionier met accuwisselstations.
range anxiety | de actieradiusangst | Actieradiusangst weerhoudt sommige mensen ervan een elektrische auto te kopen.
car-free | autovrij | Het stadscentrum is op zondag autovrij.
pedestrianize | autovrij maken | Ze willen de oude straat autovrij maken.
traffic calming | de verkeersremming | Verkeersdrempels zijn een verkeersremmende maatregel.
road safety | de verkeersveiligheid | Campagnes voor verkeersveiligheid richten zich op jonge rijders.
fatality | het dodelijk slachtoffer | Bij de botsing viel één dodelijk slachtoffer.
hit-and-run | het doorrijden na een ongeval | De politie onderzoekt een geval van doorrijden na een ongeval.
DUI | het rijden onder invloed | Hij raakte zijn rijbewijs kwijt wegens rijden onder invloed.
ridership | het aantal reizigers | Het aantal metroreizigers bereikte een record.
capacity | de capaciteit | De lijn draait op volle capaciteit.
frequency | de frequentie | Een hogere frequentie betekent kortere wachttijden.
headway | de opvolgtijd | In de spits rijden de treinen met een opvolgtijd van drie minuten.
interchange | het overstapstation | Taipei Main Station is een belangrijk overstapstation.
hub | het knooppunt | Singapore is een regionaal luchtvaartknooppunt.
aviation | de luchtvaart | De luchtvaart is verantwoordelijk voor een deel van de wereldwijde uitstoot.
low-cost carrier | de prijsvechter | Prijsvechters rekenen extra voor bagage.
connecting flight | de aansluitende vlucht | Ik heb mijn aansluitende vlucht gemist.
shipping | de verzending; de scheepvaart | De verzendkosten verdubbelden tijdens de pandemie.
container | de container | Kaohsiung is een belangrijke containerhaven.
port | de haven | De haven verwerkt miljoenen containers per jaar.
rail network | het spoorwegnet | Japan heeft een uitgebreid spoorwegnet.
maglev | de magneetzweeftrein | De magneetzweeftrein van Shanghai haalt 430 km/u.
telecommuting | het thuiswerken | Thuiswerken vermindert het spitsverkeer.
accessibility | de toegankelijkheid | Stations moeten de toegankelijkheid voor rolstoelgebruikers verbeteren.
congestion charge | de congestieheffing | De stad heeft een congestieheffing voor het centrum ingevoerd.
induced demand | de aanzuigende werking | Bredere wegen hebben een aanzuigende werking op verkeer.
light rail | de sneltram | De sneltram verbindt de haven met de stad.
bus rapid transit | de HOV-bus; de snelbus | Snelbussen gebruiken eigen busbanen.
platform screen doors | de perrondeuren | Perrondeuren voorkomen dat mensen op het spoor vallen.
derailment | de ontsporing | De ontsporing werd veroorzaakt door een aardverschuiving.
collision | de botsing | De botsing blokkeerde twee rijstroken.
level crossing | de spoorwegovergang | Stop nooit op een spoorwegovergang.
signal failure | de seinstoring | Een seinstoring vertraagde alle treinen.
contingency plan | het noodplan | De spoorwegen hebben een noodplan voor tyfoons.
rolling stock | het rollend materieel | De vervoerder vervangt zijn oude rollend materieel.
electrification | de elektrificatie | Elektrificatie van het spoor vermindert de uitstoot.
intermodal | intermodaal | Intermodaal vrachtvervoer combineert spoor en weg.
supply chain | de toeleveringsketen | Vertragingen in de haven verstoorden de toeleveringsketen.
warehouse | het magazijn | Goederen worden opgeslagen in een magazijn bij de haven.
fleet | het wagenpark | Het bedrijf elektrificeert zijn wagenpark.
dispatch | de meldkamer | De meldkamer stuurde de dichtstbijzijnde ambulance.
car ownership | het autobezit | Het autobezit onder jongeren daalt.
car sharing | het autodelen | Autodelen vermindert de noodzaak om een auto te bezitten.
parking minimum | de parkeernorm | Parkeernormen maken woningen duurder.
road pricing | de kilometerheffing | Bij kilometerheffing betalen bestuurders per afstand.
fuel tax | de brandstofaccijns | De brandstofaccijns financiert het wegenonderhoud.
emission standard | de emissienorm | Oudere scooters voldoen niet aan de emissienorm.
hybrid | de hybride | Mijn nieuwe auto is een hybride.
plug-in | de plug-in | Een plug-inhybride kan korte ritten elektrisch rijden.
regenerative braking | het regeneratief remmen | Regeneratief remmen laadt de accu op.
lidar | de lidar | Zelfrijdende auto's gebruiken lidar om hun omgeving in kaart te brengen.
driver assistance | de rijhulpsystemen | Rijhulpsystemen kunnen botsingen voorkomen.
liability | de aansprakelijkheid | De aansprakelijkheid bij ongelukken met zelfrijdende auto's is nog onduidelijk.
fare cap | het dagplafond | Het dagplafond beperkt hoeveel je per dag betaalt.
concession fare | het reductietarief | Studenten en ouderen betalen een reductietarief.
paratransit | het doelgroepenvervoer | Doelgroepenvervoer is er voor mensen die de gewone bus niet kunnen nemen.
wayfinding | de bewegwijzering | Goede bewegwijzering maakt stations makkelijk te doorgronden.
noise barrier | het geluidsscherm | Langs de snelweg staat een geluidsscherm.
fall off the wagon | terugvallen | Probeer niet terug te vallen nadat je bent gestopt met roken.
asleep at the wheel | niet opletten; slapen | De manager zat te slapen.
put the brakes on | op de rem trappen | De overheid trapte op de rem bij het project.
step on it | plankgas geven | Geef gas, we zijn te laat!
drive a hard bargain | hard onderhandelen | Jij onderhandelt hard.
the wheels came off | het ging mis | In de tweede helft ging het helemaal mis.
a fork in the road | een tweesprong | Ik sta op een tweesprong.
burn your bridges | je schepen achter je verbranden | Verbrand je schepen niet achter je bij je oude baas.
cross that bridge when we come to it | dat zien we dan wel weer | Dat zien we dan wel weer als het zover is.
off the rails | ontsporen | Het project is ontspoord.
in the pipeline | in de maak | Er is een nieuwe metrolijn in de maak.
pedal to the metal | vol gas | Het is vol gas tot de deadline.
gravy train | de melkkoe; het makkelijke geld | Die baan was makkelijk geld verdienen.
light at the end of the tunnel | licht aan het einde van de tunnel | Er is licht aan het einde van de tunnel.
all aboard | instappen allemaal | Instappen allemaal! De trein vertrekt.
transmission | de versnellingsbak | De versnellingsbak repareren kost een fortuin.
clutch | de koppeling | De koppeling slipt als ik bergop rijd.
alternator | de dynamo | Als de dynamo het begeeft, laadt de accu niet op.
timing belt | de distributieriem | Vervang de distributieriem voordat hij knapt.
shock absorber | de schokdemper | De schokdempers lekken.
wheel alignment | het uitlijnen | De auto trekt naar links, dus hij moet uitgelijnd worden.
tire rotation | het wisselen van banden | Laat de banden elke 10.000 kilometer wisselen.
muffler | de uitlaatdemper | Een luide uitlaatdemper kan je een bon opleveren.
exhaust pipe | de uitlaat | Raak de uitlaat niet aan; die is heet.
diagnostic | de diagnose; het uitlezen | Ze lieten een diagnose draaien om de storing te vinden.
error code | de foutcode | De scanner toonde een foutcode.
recall | de terugroepactie | De autofabrikant startte een terugroepactie voor defecte airbags.
warranty | de garantie | Valt de reparatie onder de garantie?
aftermarket part | het imitatieonderdeel | Imitatieonderdelen zijn goedkoper maar niet altijd even goed.
genuine part | het origineel onderdeel | Sta op originele onderdelen.
vehicle inspection | de APK; de keuring | Mijn auto moet binnenkort gekeurd worden.
emissions test | de emissietest | Scooters in Taiwan moeten regelmatig een emissietest ondergaan.
rip-off | de afzetterij | Die reparatierekening was pure afzetterij.
bodywork | het plaatwerk; het carrosseriewerk | Het carrosseriewerk duurt een week.
`,
  phrases: `
Public transit should be the backbone of urban mobility. | Het openbaar vervoer zou de ruggengraat van stedelijke mobiliteit moeten zijn.
Our flight was rerouted due to bad weather. | Onze vlucht werd omgeleid vanwege slecht weer.
It's not worth the hassle of driving downtown. | Met de auto naar het centrum is het gedoe niet waard.
Public transport is the backbone of any livable city. | Het openbaar vervoer is de ruggengraat van elke leefbare stad.
Investment in rail has lagged behind road building. | Investeringen in het spoor zijn achtergebleven bij de wegenbouw.
The new line will cut journey times in half. | De nieuwe lijn halveert de reistijden.
The project is years behind schedule and over budget. | Het project loopt jaren achter op schema en gaat over het budget.
Congestion costs the economy billions every year. | Files kosten de economie elk jaar miljarden.
A congestion charge could reduce traffic in the city center. | Een congestieheffing kan het verkeer in het centrum verminderen.
Building more roads tends to generate more traffic. | Meer wegen bouwen leidt meestal tot meer verkeer.
This phenomenon is known as induced demand. | Dit verschijnsel heet aanzuigende werking.
Cities are reclaiming streets for pedestrians. | Steden heroveren straten voor voetgangers.
Car-free zones have revitalized the old town. | Autovrije zones hebben de oude binnenstad nieuw leven ingeblazen.
Cycling infrastructure is still patchy at best. | De fietsinfrastructuur is op zijn best nog versnipperd.
Last-mile connectivity remains a challenge. | De laatste kilometer blijft een uitdaging.
Micromobility options like e-scooters are reshaping urban travel. | Micromobiliteit zoals elektrische steps verandert het reizen in de stad.
E-scooters cluttering the sidewalk have become a nuisance. | Elektrische steps die de stoep versperren zijn een plaag geworden.
Electric vehicles are only as clean as the grid that charges them. | Elektrische auto's zijn maar zo schoon als het stroomnet dat ze oplaadt.
Charging infrastructure needs to expand rapidly. | De laadinfrastructuur moet snel worden uitgebreid.
Range anxiety is still putting people off electric cars. | Actieradiusangst schrikt mensen nog steeds af van elektrische auto's.
Battery costs have fallen dramatically. | De kosten van accu's zijn enorm gedaald.
Subsidies have accelerated the shift to electric scooters. | Subsidies hebben de overstap naar elektrische scooters versneld.
Self-driving cars still struggle in unpredictable conditions. | Zelfrijdende auto's hebben nog moeite met onvoorspelbare omstandigheden.
Who is liable when an autonomous vehicle crashes? | Wie is aansprakelijk als een zelfrijdende auto een ongeluk krijgt?
Road safety here leaves a lot to be desired. | De verkeersveiligheid laat hier veel te wensen over.
The streets were designed for cars, not people. | De straten zijn ontworpen voor auto's, niet voor mensen.
Pedestrian deaths have prompted calls for reform. | Dodelijke ongevallen met voetgangers hebben geleid tot de roep om hervorming.
Traffic calming measures slow cars down in residential areas. | Verkeersremmende maatregelen laten auto's in woonwijken langzamer rijden.
Stricter enforcement has reduced drunk driving. | Strengere handhaving heeft rijden onder invloed verminderd.
Penalties for traffic violations have been raised. | De boetes voor verkeersovertredingen zijn verhoogd.
The license test is notoriously easy here. | Het rijexamen is hier berucht makkelijk.
Older drivers may need to be retested. | Oudere bestuurders moeten misschien opnieuw getest worden.
Rural areas are poorly served by public transport. | Landelijke gebieden worden slecht bediend door het openbaar vervoer.
Many villages rely on a single bus a day. | Veel dorpen zijn afhankelijk van één bus per dag.
Without a car, you're cut off from basic services. | Zonder auto ben je afgesloten van basisvoorzieningen.
Fare subsidies make public transport accessible to everyone. | Subsidie op ritprijzen maakt het openbaar vervoer toegankelijk voor iedereen.
Free public transport has been tried in several cities. | Gratis openbaar vervoer is in verschillende steden uitgeprobeerd.
The fare increase sparked public anger. | De tariefverhoging wekte publieke woede.
Ridership has yet to recover from the pandemic. | Het aantal reizigers heeft zich nog niet hersteld van de pandemie.
Remote work has reshaped commuting patterns. | Thuiswerken heeft de forenzenpatronen veranderd.
The high-speed rail has effectively shrunk the island. | De hogesnelheidstrein heeft het eiland in feite kleiner gemaakt.
Day trips across the country are now feasible. | Dagtochten door het hele land zijn nu haalbaar.
Short-haul flights are being replaced by trains in Europe. | In Europa worden korte vluchten vervangen door treinen.
Night trains are making a comeback. | Nachttreinen maken een comeback.
Aviation is notoriously hard to decarbonize. | De luchtvaart is berucht moeilijk koolstofvrij te maken.
Shipping accounts for a significant share of global emissions. | De scheepvaart is verantwoordelijk voor een aanzienlijk deel van de wereldwijde uitstoot.
Freight is shifting from road to rail. | Vrachtvervoer verschuift van de weg naar het spoor.
Logistics bottlenecks disrupted global supply chains. | Logistieke knelpunten verstoorden wereldwijde toeleveringsketens.
Port congestion caused weeks of delays. | Drukte in de havens veroorzaakte weken vertraging.
Delivery vans now make up a large share of city traffic. | Bestelbusjes vormen nu een groot deel van het stadsverkeer.
Toll roads are funded by the people who use them. | Tolwegen worden betaald door de mensen die ze gebruiken.
Road pricing is fairer than a flat fuel tax. | Kilometerheffing is eerlijker dan een vaste brandstofaccijns.
Fuel prices have a ripple effect on the whole economy. | Brandstofprijzen hebben een kettingreactie op de hele economie.
The trains are punctual to the minute. | De treinen rijden op de minuut stipt.
Delays are compensated with a partial refund. | Vertragingen worden gecompenseerd met een gedeeltelijke terugbetaling.
The network is remarkably well integrated. | Het netwerk is opmerkelijk goed op elkaar afgestemd.
A single card works on buses, trains and ferries. | Eén kaart werkt in bussen, treinen en veerboten.
Contactless payment has made ticketing seamless. | Contactloos betalen heeft het kopen van kaartjes moeiteloos gemaakt.
Real-time data has transformed how people plan trips. | Realtimedata hebben veranderd hoe mensen hun reizen plannen.
Navigation apps sometimes route traffic through quiet neighborhoods. | Navigatie-apps sturen verkeer soms door rustige woonwijken.
Transit-oriented development concentrates housing near stations. | Ov-gerichte ontwikkeling concentreert woningen bij stations.
Property values rise near new MRT stations. | Bij nieuwe metrostations stijgen de woningprijzen.
Accessibility upgrades are long overdue at older stations. | Toegankelijkheidsverbeteringen bij oudere stations zijn al lang nodig.
Not every station has an elevator, which excludes wheelchair users. | Niet elk station heeft een lift, waardoor rolstoelgebruikers worden uitgesloten.
Women-only carriages are controversial. | Rijtuigen alleen voor vrouwen zijn omstreden.
Platform screen doors have improved safety. | Perrondeuren hebben de veiligheid verbeterd.
The derailment raised serious questions about maintenance. | De ontsporing riep ernstige vragen op over het onderhoud.
An investigation is under way into the cause of the crash. | Er loopt een onderzoek naar de oorzaak van het ongeluk.
Driver fatigue is a factor in many accidents. | Vermoeidheid van bestuurders speelt bij veel ongelukken een rol.
Bus drivers often work punishing hours. | Buschauffeurs werken vaak slopende uren.
The transport workers' union has threatened to strike. | De vakbond van vervoersmedewerkers heeft met een staking gedreigd.
The strike brought the city to a standstill. | De staking legde de stad plat.
Commuters were left stranded for hours. | Forensen zaten urenlang vast.
Contingency plans were put in place to minimize disruption. | Er werden noodplannen ingezet om de hinder te beperken.
The typhoon grounded all flights and suspended rail services. | Door de tyfoon bleven alle vliegtuigen aan de grond en lag het treinverkeer stil.
The bridge was closed as a precaution. | De brug werd uit voorzorg gesloten.
Aging infrastructure needs urgent investment. | Verouderde infrastructuur heeft dringend investeringen nodig.
Maintenance is less glamorous than new projects, but more important. | Onderhoud is minder glamoureus dan nieuwe projecten, maar belangrijker.
Megaprojects are prone to cost overruns. | Megaprojecten hebben vaak last van kostenoverschrijdingen.
The route was chosen for political rather than practical reasons. | De route is gekozen om politieke in plaats van praktische redenen.
Local opposition delayed the project for a decade. | Lokaal verzet vertraagde het project tien jaar.
Environmental impact assessments are often rushed. | Milieueffectrapportages worden vaak afgeraffeld.
Tunneling under the city is enormously expensive. | Tunnels graven onder de stad is enorm duur.
Elevated lines are cheaper but blight the streets below. | Verhoogde lijnen zijn goedkoper, maar ontsieren de straten eronder.
Bus rapid transit offers metro-like service at a fraction of the cost. | Snelbussen bieden metro-achtige dienstverlening voor een fractie van de kosten.
Dedicated bus lanes are only effective if they're enforced. | Vrije busbanen werken alleen als erop gehandhaafd wordt.
Car ownership is a status symbol for many people. | Een auto bezitten is voor veel mensen een statussymbool.
Young people in cities are less interested in owning cars. | Jongeren in steden zijn minder geïnteresseerd in een eigen auto.
Car sharing reduces the number of vehicles on the road. | Autodelen vermindert het aantal voertuigen op de weg.
Parking minimums encourage people to drive. | Parkeernormen moedigen mensen aan om de auto te nemen.
Free parking is never really free. | Gratis parkeren is nooit echt gratis.
Walkability is a key measure of urban quality. | Beloopbaarheid is een belangrijke maatstaf voor stedelijke kwaliteit.
Good transport links can revive a declining town. | Goede verbindingen kunnen een kwijnende stad nieuw leven inblazen.
Mobility is closely tied to economic opportunity. | Mobiliteit hangt nauw samen met economische kansen.
Transport policy shapes how cities grow. | Vervoersbeleid bepaalt hoe steden groeien.
I'd happily give up my car if the buses were reliable. | Ik zou graag mijn auto opgeven als de bussen betrouwbaar waren.
Getting around without a car takes some planning. | Je verplaatsen zonder auto vraagt wat planning.
I've come to enjoy the train journey as time to myself. | Ik ben de treinreis gaan waarderen als tijd voor mezelf.
The journey is half the fun. | De reis is de helft van het plezier.
Fare evasion costs transit systems millions each year. | Zwartrijden kost vervoerders elk jaar miljoenen.
Is this repair covered by the warranty? | Valt deze reparatie onder de garantie?
Can I see the old parts you replaced? | Mag ik de oude onderdelen zien die u hebt vervangen?
Are these genuine parts or aftermarket? | Zijn dit originele onderdelen of imitatieonderdelen?
Can you break down the bill into parts and labor? | Kunt u de rekening uitsplitsen in onderdelen en arbeidsloon?
I'd like a second opinion before I agree to this. | Ik wil graag een second opinion voordat ik hiermee instem.
That's way more than the quote you gave me. | Dat is veel meer dan de prijsopgave die u me gaf.
The clutch is slipping, and it smells like something is burning. | De koppeling slipt en het ruikt alsof er iets brandt.
If you keep driving with that noise, you could damage the transmission. | Als u met dat geluid blijft doorrijden, kunt u de versnellingsbak beschadigen.
It's not worth fixing; the repair costs more than the car. | Repareren loont niet; de reparatie kost meer dan de auto.
My car failed the inspection because of its emissions. | Mijn auto is afgekeurd vanwege de uitstoot.
`,
});
