// 荷蘭文對照（Nederlands）：消防安全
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
addDutch("fire", {
  words: `
fire | de brand; het vuur | De brand verspreidde zich snel.
smoke | de rook | Ik ruik rook.
flame | de vlam | De vlammen waren erg hoog.
firefighter | de brandweerman / de brandweervrouw | De brandweerman redde de kat.
fire truck | de brandweerauto | Er komt een brandweerauto aan.
fire station | de brandweerkazerne | De brandweerkazerne is vlak bij mijn school.
call 119 | 119 bellen | Bel nu meteen 119!
alarm | het alarm | Het alarm gaat af.
smoke alarm | de rookmelder | Test je rookmelder elke maand.
fire extinguisher | de brandblusser | Waar is de brandblusser?
exit | de uitgang | Zoek de dichtstbijzijnde uitgang.
emergency exit | de nooduitgang | Blokkeer de nooduitgang niet.
stairs | de trap | Neem de trap, niet de lift.
elevator | de lift | Gebruik bij brand nooit de lift.
escape | vluchten; ontsnappen | We moeten nu vluchten.
hot | heet | De deur is heet. Doe hem niet open.
burn | branden; verbranden | Pas op, anders verbrand je je hand.
match | de lucifer | Houd lucifers uit de buurt van kinderen.
lighter | de aansteker | Kinderen mogen niet met een aansteker spelen.
candle | de kaars | Laat nooit een kaars onbeheerd branden.
stove | het fornuis | Zet het fornuis uit.
gas | het gas | Ik ruik gas!
cigarette | de sigaret | Maak je sigaret uit.
ash | de as | Het huis werd tot as.
water | het water | Giet geen water op een oliebrand.
hose | de slang | De brandweerlieden rolden een slang uit.
ladder | de ladder | De brandweerauto heeft een lange ladder.
helmet | de helm | Brandweerlieden dragen een helm.
siren | de sirene | Ik hoorde buiten een sirene.
danger | het gevaar | Gevaar! Niet betreden.
dangerous | gevaarlijk | Rook is heel gevaarlijk.
safe | veilig | We zijn nu veilig.
safety | de veiligheid | Brandveiligheid is belangrijk.
help | de hulp | Help! Brand!
shout | roepen | Roep "Brand!" om anderen te waarschuwen.
crawl | kruipen | Kruip laag onder de rook door.
stay low | laag blijven | Blijf laag en blijf bewegen.
towel | de handdoek | Leg een natte handdoek onder de deur.
door | de deur | Doe de deur achter je dicht.
window | het raam | Zwaai vanuit het raam.
balcony | het balkon | Ga naar het balkon en wacht op hulp.
outside | buiten | Ga snel naar buiten.
meeting point | het verzamelpunt | Ons verzamelpunt is het park.
fire drill | de brandoefening | De school had een brandoefening.
ambulance | de ambulance | Een ambulance bracht hem naar het ziekenhuis.
injured | gewond | Is er iemand gewond?
trapped | ingesloten | Er zit een man binnen ingesloten.
rescue | de redding | De redding duurde twee uur.
save | redden | De brandweer heeft het gezin gered.
cough | hoesten | Door de rook moest ik hoesten.
breathe | ademen | Het is moeilijk om hier te ademen.
mask | het masker | Brandweerlieden dragen een masker.
plug | de stekker | Trek de stekker eruit.
socket | het stopcontact | Steek niet te veel stekkers in één stopcontact.
cord | het snoer | Het snoer is beschadigd.
heater | de kachel | Houd de kachel uit de buurt van de gordijnen.
curtain | het gordijn | Het gordijn vatte vlam.
kitchen | de keuken | Veel woningbranden beginnen in de keuken.
cooking | het koken | Laat het koken nooit onbeheerd.
oil | de olie | De olie in de pan is te heet.
pan | de pan | De pan vatte vlam.
lid | het deksel | Doe het deksel op de pan.
blanket | de deken | Gebruik een blusdeken.
sand | het zand | Gooi zand op het vuur.
bucket | de emmer | Vul de emmer met water.
spark | de vonk | Een vonk veroorzaakte de brand.
firework | het vuurwerk | Vuurwerk kan brand veroorzaken.
incense | de wierook | Houd de wierook goed in de gaten.
paper money | het offergeld | Verbrand offergeld in een metalen blik.
battery | de batterij; de accu | De batterij werd heet en vatte vlam.
phone charger | de telefoonoplader | Trek 's nachts de telefoonoplader uit het stopcontact.
scooter | de scooter | Een elektrische scooter vatte vlam.
garbage | het afval | Stapel geen afval op in het trappenhuis.
hallway | de gang | Houd de gang vrij.
neighbor | de buurman / de buurvrouw | Klop aan bij je buren.
floor | de verdieping | De brand is op de vijfde verdieping.
building | het gebouw | Iedereen verliet het gebouw.
apartment | het appartement | Mijn appartement heeft een rookmelder.
fire hydrant | de brandkraan | Parkeer niet naast een brandkraan.
sprinkler | de sprinkler | De sprinkler ging aan.
fire door | de branddeur | Houd de branddeur dicht.
exit sign | het nooduitgangsbord | Volg het groene nooduitgangsbord.
flashlight | de zaklamp | Leg een zaklamp naast je bed.
calm | kalm | Blijf kalm.
emergency | het noodgeval | Dit is een noodgeval!
wait | wachten | Wacht op de brandweer.
address | het adres | Geef ze je adres.
smell | ruiken | Ruik je iets branden?
put out | blussen | Blus het vuur.
on fire | in brand | De auto staat in brand!
catch fire | vlam vatten | Papier vat makkelijk vlam.
smoky | rokerig | De kamer is erg rokerig.
dark | donker | Binnen is het donker en rokerig.
gloves | de handschoenen | Draag dikke handschoenen.
boots | de laarzen | Brandweerlieden dragen zware laarzen.
uniform | het uniform | Het uniform beschermt tegen hitte.
brave | dapper | Brandweerlieden zijn dapper.
hero | de held | Hij is een echte held.
practice | oefenen | Oefen je vluchtplan.
plan | het plan | Elk gezin heeft een vluchtplan nodig.
`,
  phrases: `
Fire! Fire! | Brand! Brand!
Call 119! | Bel 119!
Get out now! | Nu naar buiten!
Everybody out! | Iedereen naar buiten!
Don't use the elevator. | Gebruik de lift niet.
Use the stairs. | Neem de trap.
Stay low. | Blijf laag.
Crawl under the smoke. | Kruip onder de rook door.
Cover your nose and mouth. | Bedek je neus en mond.
Don't go back inside. | Ga niet terug naar binnen.
Where is the nearest exit? | Waar is de dichtstbijzijnde uitgang?
Follow the exit signs. | Volg de bordjes naar de uitgang.
Is anyone still inside? | Is er nog iemand binnen?
My son is still inside! | Mijn zoon is nog binnen!
Help! I'm trapped! | Help! Ik zit opgesloten!
I'm on the fifth floor. | Ik ben op de vijfde verdieping.
Please hurry! | Schiet alstublieft op!
Stay calm. | Blijf kalm.
Don't panic. | Geen paniek.
I smell smoke. | Ik ruik rook.
Something is burning. | Er brandt iets.
I smell gas. | Ik ruik gas.
Don't turn on the lights. | Doe de lichten niet aan.
Open the windows. | Doe de ramen open.
Turn off the stove. | Zet het fornuis uit.
Turn off the gas. | Draai het gas dicht.
The pan is on fire! | De pan staat in brand!
Put the lid on it! | Doe het deksel erop!
Don't use water! | Gebruik geen water!
Where's the fire extinguisher? | Waar is de brandblusser?
Pull the pin. | Trek de pen eruit.
Aim at the base of the fire. | Richt op de basis van het vuur.
Squeeze the handle. | Knijp in de hendel.
The smoke alarm is beeping. | De rookmelder piept.
The battery is low. | De batterij is bijna leeg.
Change the battery. | Vervang de batterij.
Test it once a month. | Test hem één keer per maand.
Is the fire alarm real? | Is het brandalarm echt?
It's just a drill. | Het is maar een oefening.
This is not a drill! | Dit is geen oefening!
Line up, please. | Ga in de rij staan, alsjeblieft.
Walk, don't run. | Lopen, niet rennen.
Don't push. | Niet duwen.
Meet at the park. | Verzamelen in het park.
Is everyone here? | Is iedereen er?
Let's count heads. | Laten we tellen.
Someone is missing. | Er ontbreekt iemand.
The firefighters are here. | De brandweer is er.
I hear sirens. | Ik hoor sirenes.
The fire truck is here. | De brandweerauto is er.
Please move your car. | Zet uw auto alstublieft weg.
Don't block the fire hydrant. | Blokkeer de brandkraan niet.
Keep the stairs clear. | Houd de trap vrij.
Don't park scooters in the hallway. | Parkeer geen scooters in de gang.
Close the door behind you. | Doe de deur achter je dicht.
The door is hot. | De deur is heet.
Don't open it! | Niet opendoen!
Stay in the room. | Blijf in de kamer.
Put a wet towel under the door. | Leg een natte handdoek onder de deur.
Wave something bright from the window. | Zwaai met iets felgekleurds uit het raam.
Shout for help. | Roep om hulp.
I can't breathe. | Ik kan niet ademen.
He's coughing a lot. | Hij hoest erg.
Are you hurt? | Ben je gewond?
My hand is burned. | Mijn hand is verbrand.
Run it under cold water. | Houd het onder koud stromend water.
Don't put ice on it. | Leg er geen ijs op.
Call an ambulance. | Bel een ambulance.
Thank you for saving us. | Bedankt dat jullie ons hebben gered.
The fire is out. | Het vuur is uit.
The house is badly damaged. | Het huis is zwaar beschadigd.
Where will we sleep tonight? | Waar slapen we vannacht?
Don't smoke in bed. | Rook niet in bed.
Put out your cigarette. | Maak je sigaret uit.
Don't leave candles burning. | Laat geen kaarsen branden.
Blow out the candle. | Blaas de kaars uit.
Keep matches away from children. | Houd lucifers uit de buurt van kinderen.
Don't play with fire. | Speel niet met vuur.
Unplug it before you go out. | Trek de stekker eruit voordat je weggaat.
Don't charge your phone on the bed. | Laad je telefoon niet op bed op.
The charger is very hot. | De oplader is erg heet.
Don't plug in too many things. | Sluit niet te veel apparaten aan.
This cord is broken. | Dit snoer is kapot.
Keep the heater away from the curtains. | Houd de kachel uit de buurt van de gordijnen.
Never leave the stove on. | Laat het fornuis nooit aan staan.
Stay in the kitchen when you cook. | Blijf in de keuken als je kookt.
Watch the incense. | Let op de wierook.
Burn paper money in a metal bucket. | Verbrand offergeld in een metalen emmer.
Be careful with fireworks. | Wees voorzichtig met vuurwerk.
Do you have a smoke alarm at home? | Heb je thuis een rookmelder?
Where do we meet if there's a fire? | Waar verzamelen we als er brand is?
Let's practice our escape plan. | Laten we ons vluchtplan oefenen.
Know two ways out. | Ken twee vluchtwegen.
Keep a flashlight by your bed. | Leg een zaklamp naast je bed.
Firefighters are heroes. | Brandweerlieden zijn helden.
Thank you for your hard work. | Bedankt voor jullie harde werk.
Is it safe to go back in? | Is het veilig om weer naar binnen te gaan?
Not yet. Please wait here. | Nog niet. Wacht hier, alstublieft.
What's your address? | Wat is uw adres?
The fire is in my kitchen. | De brand is in mijn keuken.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("fire", {
  words: `
evacuate | evacueren | Evacueer alstublieft het gebouw.
evacuation route | de vluchtroute | Bekijk de vluchtroute op de plattegrond.
escape plan | het vluchtplan | Maak een vluchtplan voor thuis.
smoke inhalation | de rookvergiftiging | Veel slachtoffers van brand overlijden aan rookvergiftiging.
carbon monoxide | de koolmonoxide | Koolmonoxide is reukloos.
toxic fumes | de giftige dampen | Brandend plastic geeft giftige dampen af.
heat detector | de hittemelder | In keukens hangt vaak een hittemelder.
smoke detector | de rookmelder | De rookmelder piept als de batterij bijna leeg is.
fire alarm system | het brandmeldsysteem | Het brandmeldsysteem ging om drie uur 's nachts af.
false alarm | het loos alarm | Maak je geen zorgen, het is loos alarm.
dry powder extinguisher | de poederblusser | De meeste huizen hebben een poederblusser.
pressure gauge | de drukmeter | De naald van de drukmeter moet in het groene vak staan.
safety pin | de veiligheidspen | Trek eerst de veiligheidspen eruit.
nozzle | het spuitstuk | Richt het spuitstuk op de basis van de vlammen.
base of the fire | de basis van het vuur | Richt altijd op de basis van het vuur.
squeeze | knijpen | Knijp stevig in de hendel.
sweep | heen en weer bewegen | Beweeg heen en weer.
expiry date | de vervaldatum | Controleer de vervaldatum op je brandblusser.
grease fire | de vetbrand | Gebruik nooit water bij een vetbrand.
electrical fire | de elektrische brand | Schakel de stroom uit voordat je een elektrische brand blust.
short circuit | de kortsluiting | Kortsluiting veroorzaakte de brand.
overloaded | overbelast | De stekkerdoos was overbelast.
power strip | de stekkerdoos | Vervang oude stekkerdozen.
lithium battery | de lithiumbatterij | Een opgezwollen lithiumbatterij is een brandrisico.
swollen | opgezwollen | De telefoonbatterij is opgezwollen.
overheating | oververhit raken | De oplader raakt oververhit.
flammable | brandbaar; ontvlambaar | Bewaar ontvlambare vloeistoffen buiten.
combustible | brandbaar | Hout is brandbaar.
gas leak | het gaslek | Als er een gaslek is, doe dan de ramen open.
gas valve | de gaskraan | Draai de gaskraan dicht.
light switch | de lichtschakelaar | Raak geen lichtschakelaar aan.
open flame | het open vuur | Geen open vuur in het magazijn.
stairwell | het trappenhuis | Het trappenhuis stond vol rook.
fire exit | de nooduitgang | De nooduitgang was op slot.
emergency lighting | de noodverlichting | De noodverlichting ging aan.
blocked | geblokkeerd | De trap was geblokkeerd door scooters.
clutter | de rommel | Haal de rommel uit de gang.
door handle | de deurklink | Voel aan de deurklink met de rug van je hand.
seal | afdichten | Dicht de kieren af met natte handdoeken.
gap | de kier | De rook kwam binnen door de kier onder de deur.
shelter in place | binnen blijven schuilen | Als de gang vol rook staat, blijf dan binnen schuilen.
close the door | de deur dichtdoen | Doe de deur dicht om de rook tegen te houden.
stop, drop and roll | stop, laat je vallen en rol | Als je kleren vlam vatten: stop, laat je vallen en rol.
first aid | de eerste hulp | Leer de basis van eerste hulp.
cool the burn | de brandwond koelen | Koel de brandwond vijftien minuten onder stromend water.
blister | de blaar | Prik de blaar niet door.
second-degree burn | de tweedegraads brandwond | Ze had een tweedegraads brandwond op haar arm.
rescue team | het reddingsteam | Het reddingsteam was er binnen vijf minuten.
volunteer firefighter | de vrijwillige brandweerman | Mijn oom is vrijwillige brandweerman.
paramedic | de ambulancemedewerker | Een ambulancemedewerker controleerde haar ademhaling.
dispatcher | de meldkamercentralist | De meldkamercentralist vroeg naar mijn adres.
arson | de brandstichting | De politie vermoedt brandstichting.
cause of the fire | de oorzaak van de brand | De oorzaak van de brand is nog onbekend.
investigate | onderzoeken | Ze gaan de brand onderzoeken.
spread | overslaan; zich verspreiden | Het vuur sloeg over naar het huis ernaast.
extinguish | blussen | Ze blusten de brand binnen een uur.
contain | onder controle brengen | Rond middernacht was de brand onder controle.
under control | onder controle | De brand is onder controle.
ember | de gloeiende sintel | Gloeiende sintels vlogen door de lucht.
fire hose | de brandslang | Ze sloten de brandslang aan op de brandkraan.
aerial ladder truck | de hoogwerker; de ladderwagen | De ladderwagen reikte tot de tiende verdieping.
fire lane | de brandweerstrook | Parkeer niet op de brandweerstrook.
red curb | de rode stoeprand | Parkeren langs een rode stoeprand kan brandweerauto's blokkeren.
descent device | het reddingstoestel; de afdaalinrichting | Leer hoe je het reddingstoestel gebruikt.
escape ladder | de vluchtladder | Bewaar een vluchtladder op de bovenste verdieping.
rooftop | het dak | Ren niet naar het dak, tenzij de trap naar beneden geblokkeerd is.
iron bars | de tralies | Tralies voor de ramen kunnen mensen insluiten.
rooftop addition | de opbouw op het dak | De illegale opbouw op het dak is afgebrand.
fire-resistant | brandwerend | Gebruik brandwerende gordijnen.
fire safety inspection | de brandveiligheidsinspectie | Het restaurant zakte voor de brandveiligheidsinspectie.
fine | de boete | De eigenaar moest een boete betalen.
building manager | de beheerder | Meld het kapotte alarm bij de beheerder.
renovation | de verbouwing | Lassen tijdens een verbouwing kan brand veroorzaken.
welding | het lassen | Lasvonken raakten het schuim.
foam | het schuim | Schuim brandt heel snel.
mosquito coil | de muggenspiraal | Houd de muggenspiraal uit de buurt van papier.
space heater | het elektrisch kacheltje | Zet het kacheltje uit als je gaat slapen.
dryer | de droger | Maak het filter van de droger schoon.
lint | de pluizen | Pluizen zijn heel brandbaar.
unattended | onbeheerd | Laat een fornuis nooit onbeheerd.
fire risk | het brandrisico | Oude bedrading is een brandrisico.
fire hazard | het brandgevaar | Die stapel dozen is een brandgevaar.
wildfire | de natuurbrand | De natuurbrand verwoestte duizenden huizen.
forest fire | de bosbrand | Bosbranden komen veel voor in het droge seizoen.
burn mark | de schroeiplek | Er zitten schroeiplekken op de muur.
charred | verkoold | Het verkoolde gebouw is onveilig.
collapse | instorten | Het dak kan instorten.
victim | het slachtoffer | Er werden binnen geen slachtoffers gevonden.
casualties | de slachtoffers | Er waren geen slachtoffers.
oxygen | de zuurstof | Vuur heeft zuurstof nodig.
fire triangle | de branddriehoek | De branddriehoek bestaat uit hitte, brandstof en zuurstof.
fuel | de brandstof | Haal de brandstof weg en het vuur dooft.
smoke hood | de rookkap | Sommige hotels bieden een rookkap aan.
fire blanket | de blusdeken | Gooi een blusdeken over de pan.
emergency kit | het noodpakket | Zet een noodpakket bij de deur.
whistle | het fluitje | Blaas op een fluitje zodat redders je kunnen vinden.
wave | zwaaien | Zwaai met een felgekleurde doek uit het raam.
hotel room | de hotelkamer | Kijk waar de uitgangen zijn als je een hotelkamer binnenkomt.
temperature | de temperatuur | De temperatuur binnen kan honderden graden bereiken.
fire safety | de brandveiligheid | Brandveiligheid begint thuis.
where there's smoke, there's fire | waar rook is, is vuur | Waar rook is, is vuur.
play with fire | met vuur spelen | Speel niet met vuur.
fight fire with fire | vuur met vuur bestrijden | Soms moet je vuur met vuur bestrijden.
add fuel to the fire | olie op het vuur gooien | Gooi geen olie op het vuur.
go up in smoke | in rook opgaan | Onze plannen kunnen in rook opgaan.
under fire | onder vuur liggen | Het bedrijf ligt onder vuur vanwege veiligheidsproblemen.
hold your fire | je oordeel opschorten | Schort je oordeel op tot je de feiten kent.
fire away | brand maar los | Vragen? Brand maar los.
burn the midnight oil | tot diep in de nacht doorwerken | Studenten werken voor de tentamens tot diep in de nacht door.
smoke and mirrors | het gegoochel; de schijn | Het plan is allemaal schijn.
too hot to handle | te heet onder de voeten | Het onderwerp werd te heet onder de voeten.
fired up | opgezweept; vol vuur | De fans zijn helemaal opgezweept.
get burned | je vingers branden | Pas op, anders brand je je vingers.
light a fire under someone | iemand een schop onder de kont geven | Een deadline kan iemand een schop onder de kont geven.
`,
  phrases: `
Small fire? Get out fast. Thick smoke? Close the door. | Kleine brand? Snel naar buiten. Dikke rook? Doe de deur dicht.
Smoke kills more people than flames. | Rook doodt meer mensen dan vlammen.
You only have a few minutes to escape. | Je hebt maar een paar minuten om te vluchten.
Feel the door with the back of your hand. | Voel aan de deur met de rug van je hand.
If the door is hot, don't open it. | Als de deur heet is, doe hem dan niet open.
If the hallway is full of smoke, stay in your room. | Als de gang vol rook staat, blijf dan in je kamer.
Close the door and seal the gaps. | Doe de deur dicht en dicht de kieren af.
Go to a room with a window and call 119. | Ga naar een kamer met een raam en bel 119.
Tell them your address, floor and room. | Geef je adres, verdieping en kamer door.
Don't hide in the bathroom. | Verstop je niet in de badkamer.
Don't run up to the roof. | Ren niet naar het dak.
Smoke rises faster than you can climb. | Rook stijgt sneller dan jij kunt klimmen.
Always go down, not up, if you can. | Ga altijd naar beneden, niet naar boven, als het kan.
Hold the handrail and keep low. | Houd de leuning vast en blijf laag.
Don't stop to take your things. | Blijf niet staan om je spullen te pakken.
Never go back into a burning building. | Ga nooit terug een brandend gebouw in.
If your clothes catch fire, stop, drop and roll. | Als je kleren vlam vatten: stop, laat je vallen en rol.
Pull the pin, aim, squeeze and sweep. | Pen eruit, richten, knijpen en heen en weer bewegen.
Stand upwind, about two meters away. | Ga bovenwinds staan, ongeveer twee meter afstand.
Check the pressure gauge every month. | Controleer elke maand de drukmeter.
The needle should be in the green zone. | De naald moet in het groene vak staan.
Our extinguisher has expired. | Onze brandblusser is verlopen.
Fire extinguishers only work on small fires. | Brandblussers werken alleen bij kleine branden.
Keep a fire extinguisher in the kitchen. | Houd een brandblusser in de keuken.
If the fire is bigger than you, get out. | Als het vuur groter is dan jij, ga dan naar buiten.
Never pour water on a grease fire. | Giet nooit water op een vetbrand.
Turn off the heat and cover the pan. | Zet het vuur uit en dek de pan af.
Leave the lid on until it cools down. | Laat het deksel erop tot het afgekoeld is.
Cut the power before you fight an electrical fire. | Schakel de stroom uit voordat je een elektrische brand bestrijdt.
If you smell gas, don't touch any switches. | Als je gas ruikt, raak dan geen schakelaars aan.
Don't use your phone inside. Go out first. | Gebruik binnen je telefoon niet. Ga eerst naar buiten.
Turn off the gas valve and open the windows. | Draai de gaskraan dicht en doe de ramen open.
Never install an outdoor gas water heater indoors. | Installeer een buitengeiser nooit binnen.
Carbon monoxide has no color and no smell. | Koolmonoxide is kleurloos en reukloos.
Install a carbon monoxide alarm. | Hang een koolmonoxidemelder op.
Every bedroom should have a smoke alarm. | Elke slaapkamer moet een rookmelder hebben.
Don't take the battery out of the alarm. | Haal de batterij niet uit de melder.
The smoke detector keeps going off when I cook. | De rookmelder gaat steeds af als ik kook.
It was a false alarm. | Het was loos alarm.
Our building has a fire drill next week. | Ons gebouw heeft volgende week een brandoefening.
Where's the evacuation route? | Waar is de vluchtroute?
The fire exit is locked! | De nooduitgang is op slot!
The stairwell is full of junk. | Het trappenhuis staat vol rommel.
Fire doors must be kept closed. | Branddeuren moeten dicht blijven.
Please don't prop the fire door open. | Zet de branddeur alstublieft niet open.
Too many scooters are blocking the exit. | Te veel scooters blokkeren de uitgang.
The emergency lights aren't working. | De noodverlichting werkt niet.
Tell the building manager. | Zeg het tegen de beheerder.
Swollen batteries can catch fire. | Opgezwollen batterijen kunnen vlam vatten.
Don't charge an e-bike indoors overnight. | Laad een e-bike 's nachts niet binnen op.
Use the original charger. | Gebruik de originele oplader.
That power strip is overloaded. | Die stekkerdoos is overbelast.
Replace power strips that feel hot. | Vervang stekkerdozen die heet aanvoelen.
Old wiring is a fire risk. | Oude bedrading is een brandrisico.
Clean the dryer filter after every load. | Maak na elke was het filter van de droger schoon.
Don't dry clothes on the heater. | Droog geen kleren op de kachel.
Keep the mosquito coil away from paper. | Houd de muggenspiraal uit de buurt van papier.
Don't leave the cooking unattended. | Laat het koken niet onbeheerd.
Iron bars can trap you inside. | Door tralies kun je binnen opgesloten raken.
Make sure the iron bars can be opened from inside. | Zorg dat de tralies van binnenuit open kunnen.
Do you know how to use the descent device? | Weet je hoe je het reddingstoestel gebruikt?
Check the exits when you check into a hotel. | Kijk waar de uitgangen zijn als je in een hotel incheckt.
Count the doors to the nearest exit. | Tel de deuren tot de dichtstbijzijnde uitgang.
Keep your room key and phone by the bed. | Leg je kamersleutel en telefoon naast het bed.
Run cool water over the burn for 15 to 30 minutes. | Laat 15 tot 30 minuten koel water over de brandwond lopen.
Rinse, remove, soak, cover, then go to the hospital. | Spoelen, uittrekken, onderdompelen, afdekken en dan naar het ziekenhuis.
Don't pop the blisters. | Prik de blaren niet door.
Don't put toothpaste on a burn. | Smeer geen tandpasta op een brandwond.
He inhaled a lot of smoke. | Hij heeft veel rook ingeademd.
She's being treated for smoke inhalation. | Ze wordt behandeld voor rookvergiftiging.
The fire spread to the next building. | De brand sloeg over naar het gebouw ernaast.
The fire is under control. | De brand is onder controle.
It took three hours to put out the fire. | Het duurde drie uur om de brand te blussen.
Firefighters are checking for hot spots. | Brandweerlieden zoeken naar smeulende plekken.
The cause of the fire is under investigation. | De oorzaak van de brand wordt onderzocht.
Police suspect arson. | De politie vermoedt brandstichting.
Don't park in front of the fire lane. | Parkeer niet voor de brandweerstrook.
Parking on a red line can block fire trucks. | Parkeren op een rode streep kan brandweerauto's blokkeren.
The fire truck couldn't get down the lane. | De brandweerauto kon het steegje niet in.
My uncle is a volunteer firefighter. | Mijn oom is vrijwillige brandweerman.
The dispatcher stayed on the phone with me. | De meldkamer bleef met me aan de lijn.
Does our fire insurance cover this? | Dekt onze brandverzekering dit?
Take photos of the damage for the insurance claim. | Maak foto's van de schade voor de verzekeringsclaim.
Is the building safe to enter? | Is het veilig om het gebouw binnen te gaan?
The roof might collapse. | Het dak kan instorten.
Everything smells like smoke. | Alles ruikt naar rook.
We lost almost everything. | We zijn bijna alles kwijt.
At least everyone got out alive. | Gelukkig is iedereen er levend uitgekomen.
The Red Cross gave us a place to stay. | Het Rode Kruis gaf ons onderdak.
Fireworks caused the grass fire. | Vuurwerk veroorzaakte de grasbrand.
Forest fires are common in the dry season. | Bosbranden komen veel voor in het droge seizoen.
Don't throw cigarette butts out of the car. | Gooi geen peuken uit de auto.
Report the fire first, then try to put it out. | Meld eerst de brand en probeer hem daarna te blussen.
Shout "Fire!" to warn everyone. | Roep "Brand!" om iedereen te waarschuwen.
Pull the fire alarm on your way out. | Trek op weg naar buiten aan de brandmelder.
Help the elderly and children first. | Help eerst ouderen en kinderen.
Let's make a family escape plan. | Laten we een vluchtplan voor het gezin maken.
Agree on a meeting point outside. | Spreek buiten een verzamelpunt af.
Practice the plan twice a year. | Oefen het plan twee keer per jaar.
Fire safety starts at home. | Brandveiligheid begint thuis.
`,
});

// ---------- 高級 Advanced ----------
addDutch("fire", {
  words: `
dust explosion | de stofexplosie | Bij de stofexplosie in het waterpark in 2015 raakten honderden mensen gewond.
combustible dust | het brandbare stof | Gekleurd poeder kan brandbaar stof zijn.
flashover | de vlamoverslag | Een vlamoverslag kan binnen enkele seconden gebeuren.
backdraft | de backdraft | Door de deur open te doen ontstond een backdraft.
chimney effect | het schoorsteeneffect | De rook steeg snel door het schoorsteeneffect.
fire compartment | het brandcompartiment | Elke verdieping is een apart brandcompartiment.
fire-rated door | de brandwerende deur | Een brandwerende deur moet vanzelf dichtgaan.
self-closing | zelfsluitend | Branddeuren moeten zelfsluitend zijn.
smoke exhaust system | de rookafvoerinstallatie | De rookafvoerinstallatie faalde.
pressurized stairwell | het trappenhuis met overdruk | Een trappenhuis met overdruk houdt rook buiten.
automatic sprinkler system | de automatische sprinklerinstallatie | Het winkelcentrum heeft een automatische sprinklerinstallatie.
fire suppression | de blusinstallatie | De serverruimte gebruikt een gasblusinstallatie.
fire resistance rating | de brandwerendheid | De muur heeft een brandwerendheid van een uur.
fireproofing | de brandwerende bekleding | De stalen balken hebben brandwerende bekleding nodig.
flame retardant | het vlamvertragend middel | De gordijnen zijn behandeld met een vlamvertragend middel.
non-combustible material | het onbrandbare materiaal | Gebruik onbrandbare materialen voor het plafond.
occupancy load | de maximale bezetting | De bar overschreed de maximale bezetting.
fire safety manager | de brandveiligheidscoördinator | Elk groot gebouw heeft een brandveiligheidscoördinator nodig.
fire safety equipment inspection | de keuring van brandveiligheidsinstallaties | Het gebouw moet een rapport van de keuring van brandveiligheidsinstallaties indienen.
public safety inspection | de veiligheidsinspectie | De veiligheidsinspectie vond geblokkeerde uitgangen.
fire code | de brandveiligheidsvoorschriften | Het gebouw voldoet niet aan de brandveiligheidsvoorschriften.
code violation | de overtreding van de voorschriften | De eigenaar kreeg een boete voor een overtreding van de voorschriften.
negligence | de nalatigheid | De brand werd veroorzaakt door nalatigheid.
liability | de aansprakelijkheid | De verhuurder is aansprakelijk voor de brand.
fire insurance | de brandverzekering | De brandverzekering dekte de schade.
total loss | het totaalverlies | De fabriek was een totaalverlies.
structural integrity | de constructieve veiligheid | De brand tastte de constructieve veiligheid van het gebouw aan.
size-up | de verkenning | De bevelvoerder deed een snelle verkenning.
incident commander | de officier van dienst | De officier van dienst gaf iedereen opdracht naar buiten te gaan.
command post | de commandopost | Ze richtten aan de overkant een commandopost in.
search and rescue | het zoeken en redden | Zoek- en reddingsteams gingen het gebouw in.
primary search | de eerste doorzoeking | Bij de eerste doorzoeking werden twee slachtoffers gevonden.
self-contained breathing apparatus | het ademluchttoestel | Elke brandweerman draagt een ademluchttoestel.
thermal imaging camera | de warmtebeeldcamera | Een warmtebeeldcamera kan door rook heen kijken.
turnout gear | de uitrukkleding | Uitrukkleding is zwaar en warm.
mayday | de mayday; het noodsignaal | De brandweerman riep mayday.
ventilation | de ventilatie | Ventilatie voert hitte en rook af.
hazardous materials | de gevaarlijke stoffen | In de fabriek lagen gevaarlijke stoffen opgeslagen.
hazmat team | het team gevaarlijke stoffen | Het team gevaarlijke stoffen werd opgeroepen.
chemical fire | de chemische brand | Water kan een chemische brand erger maken.
reactive | reactief | Sommige chemicaliën reageren met water.
Class A fire | de brandklasse A | Brandend hout en papier vormen een brand van klasse A.
Class B fire | de brandklasse B | Brandende benzine is een brand van klasse B.
Class C fire | de brandklasse C (elektrisch, VS) | Een brand van klasse C betreft elektrische apparatuur onder spanning.
Class D fire | de brandklasse D | Brandend magnesium is een brand van klasse D.
thermal runaway | de thermische runaway | Door thermische runaway kan een batterij exploderen.
spontaneous combustion | de zelfontbranding | Olieachtige doeken kunnen zelfontbranding veroorzaken.
ignition source | de ontstekingsbron | Verwijder elke ontstekingsbron.
flash point | het vlampunt | Benzine heeft een heel laag vlampunt.
accelerant | de brandversneller | Onderzoekers vonden sporen van een brandversneller.
point of origin | de plaats van ontstaan | Ze vonden de plaats van ontstaan in de keuken.
fire investigation | het brandonderzoek | Het brandonderzoek duurde drie weken.
forensic | forensisch | Forensische deskundigen onderzochten de bedrading.
arcing | de vlamboogvorming | Vlamboogvorming in oude draden kan brand veroorzaken.
hydrogen cyanide | het waterstofcyanide | Brandend schuim kan waterstofcyanide vrijmaken.
asphyxiation | de verstikking | De meeste doden vielen door verstikking.
hypoxia | de hypoxie; het zuurstoftekort | Zuurstoftekort maakt slachtoffers verward.
burn unit | het brandwondencentrum | Ze lag een maand in het brandwondencentrum.
skin graft | de huidtransplantatie | Hij had meerdere huidtransplantaties nodig.
third-degree burn | de derdegraads brandwond | Een derdegraads brandwond doet in het begin misschien geen pijn.
rinse, remove, soak, cover, send | spoelen, uittrekken, onderdompelen, afdekken, naar het ziekenhuis | Onthoud: spoelen, uittrekken, onderdompelen, afdekken, naar het ziekenhuis.
mass casualty incident | het incident met veel slachtoffers | De explosie was een incident met veel slachtoffers.
triage | de triage | Ambulancemedewerkers begonnen ter plaatse met triage.
vulnerable | kwetsbaar | Oudere gebouwen brengen kwetsbare bewoners in gevaar.
long-term care facility | de zorginstelling | Een brand in een zorginstelling is extra dodelijk.
horizontal evacuation | de horizontale ontruiming | Ziekenhuizen gebruiken horizontale ontruiming naar een veilige zone.
refuge area | de veilige wachtruimte | Wacht in de veilige wachtruimte.
fire load | de vuurbelasting | Stapels goederen verhogen de vuurbelasting.
dilapidated | vervallen | Het vervallen gebouw had geen sprinklers.
mixed-use building | het gebouw met gemengde functies | De brand brak uit in een gebouw met gemengde functies.
illegal structure | het illegale bouwwerk | Het illegale bouwwerk blokkeerde de brandweerstrook.
factory fire | de fabrieksbrand | In 2023 kwamen meerdere brandweerlieden om bij een fabrieksbrand.
firefighter safety | de veiligheid van brandweerlieden | De fabrieksbrand riep zorgen op over de veiligheid van brandweerlieden.
understaffed | onderbezet | Veel brandweerkazernes zijn onderbezet.
chemical inventory | de lijst van chemicaliën | Brandweerlieden hebben de lijst van chemicaliën van de fabriek nodig.
risk assessment | de risico-inventarisatie | Maak elk jaar een risico-inventarisatie voor brand.
fire prevention | de brandpreventie | Brandpreventie begint thuis.
residential fire alarm | de rookmelder voor woningen | Elke slaapkamer zou een rookmelder moeten hebben.
retrofit | achteraf inbouwen | Oude gebouwen zouden achteraf sprinklers moeten inbouwen.
emergency response | de hulpverlening | De hulpverlening was snel.
response time | de aanrijtijd | Door het verkeer werd de aanrijtijd langer.
public awareness | het publieke bewustzijn | De campagne vergrootte het publieke bewustzijn.
wind-driven | door de wind aangewakkerd | Een door de wind aangewakkerde brand verspreidt zich snel.
firebreak | de brandgang | Ze kapten een brandgang door het bos.
controlled burn | het gecontroleerd branden | Gecontroleerd branden vermindert droog struikgewas.
smolder | smeulen | De matras smeulde urenlang.
reignite | opnieuw oplaaien | Het vuur kan 's nachts opnieuw oplaaien.
overhaul | het nablussen | Bij het nablussen zoeken brandweerlieden naar verborgen sintels.
pre-incident plan | het aanvalsplan; het bereikbaarheidsplan | De kazerne heeft een aanvalsplan voor de fabriek.
mutual aid | de bijstand | Drie steden stuurden bijstand.
National Fire Agency | de Nationale Brandweerdienst (Taiwan) | De Nationale Brandweerdienst geeft veiligheidsrichtlijnen uit.
compensation | de schadevergoeding | De families kregen schadevergoeding.
survivor | de overlevende | Een overlevende beschreef de dikke rook.
post-traumatic stress | de posttraumatische stress | Brandweerlieden kunnen last krijgen van posttraumatische stress.
line of duty | de plichtsvervulling | Hij kwam om tijdens de uitoefening van zijn plicht.
carcinogen | de kankerverwekkende stof | Rook bevat kankerverwekkende stoffen.
decontamination | de ontsmetting | Uitrusting moet na elke brand ontsmet worden.
egress | de vluchtweg | Elke verdieping heeft twee vluchtwegen nodig.
dead-end corridor | de doodlopende gang | Een doodlopende gang kan mensen insluiten.
panic bar | de panieksluiting | Nooduitgangen moeten een panieksluiting hebben.
out of the frying pan and into the fire | van de regen in de drup | Het was van de regen in de drup.
baptism of fire | de vuurdoop | Mijn eerste dag was een vuurdoop.
pour cold water on | een domper zetten op | Zet geen domper op mijn idee.
spread like wildfire | zich als een lopend vuurtje verspreiden | Het nieuws verspreidde zich als een lopend vuurtje.
fan the flames | het vuur aanwakkeren | Zijn woorden wakkeren het vuur alleen maar aan.
put out fires | brandjes blussen | Ik ben de hele dag bezig brandjes te blussen.
hold their feet to the fire | hen aan hun beloftes houden | Kiezers moeten hen aan hun beloftes houden.
crash and burn | jammerlijk mislukken | Nieuwe producten mislukken vaak jammerlijk.
a burning question | een brandende vraag | Hier is een brandende vraag: wie gaat er betalen?
set the world on fire | potten breken | Hij heeft geen potten gebroken, maar hij deed het goed.
fire in the belly | het vuur in je lijf | Zij heeft echt vuur in haar lijf.
keep the home fires burning | het thuisfront draaiende houden | Mama houdt het thuisfront draaiende.
burn the candle at both ends | de kaars aan twee kanten laten branden | Laat de kaars niet aan twee kanten branden.
no smoke without fire | waar rook is, is vuur | Waar rook is, is vuur.
trial by fire | de vuurproef | De eerste week was een vuurproef.
`,
  phrases: `
A flashover can turn a room into a fireball in seconds. | Een vlamoverslag kan een kamer binnen enkele seconden in een vuurbal veranderen.
Opening the door suddenly could cause a backdraft. | Door de deur plotseling te openen kan een backdraft ontstaan.
The stairwell acted like a chimney. | Het trappenhuis werkte als een schoorsteen.
Smoke spreads vertically through shafts and stairwells. | Rook verspreidt zich verticaal via schachten en trappenhuizen.
A closed door can buy you precious minutes. | Een gesloten deur kan je kostbare minuten opleveren.
Most fire deaths are caused by smoke, not flames. | De meeste brandslachtoffers sterven door rook, niet door vlammen.
Burning plastics release toxic gases such as hydrogen cyanide. | Brandend plastic geeft giftige gassen af zoals waterstofcyanide.
Victims often become confused before they lose consciousness. | Slachtoffers raken vaak verward voordat ze het bewustzijn verliezen.
The building had no working sprinklers. | Het gebouw had geen werkende sprinklers.
The fire doors had been propped open. | De branddeuren waren opengezet.
Illegal structures blocked the escape routes. | Illegale bouwwerken blokkeerden de vluchtwegen.
The building failed its public safety inspection. | Het gebouw is gezakt voor de veiligheidsinspectie.
Owners must file a fire safety equipment inspection report regularly. | Eigenaren moeten regelmatig een keuringsrapport van de brandveiligheidsinstallaties indienen.
The fire safety manager is responsible for evacuation plans. | De brandveiligheidscoördinator is verantwoordelijk voor de ontruimingsplannen.
The bar was well over its occupancy limit. | De bar zat ruim boven de maximale bezetting.
The renovation used flammable foam insulation. | Bij de verbouwing werd brandbaar isolatieschuim gebruikt.
Sparks from welding ignited the insulation. | Lasvonken staken de isolatie in brand.
Old mixed-use buildings are especially dangerous. | Oude gebouwen met gemengde functies zijn bijzonder gevaarlijk.
Many residents were elderly or had disabilities. | Veel bewoners waren ouderen of mensen met een beperking.
Long-term care facilities need horizontal evacuation plans. | Zorginstellingen hebben plannen voor horizontale ontruiming nodig.
Move patients to a safe zone on the same floor first. | Breng patiënten eerst naar een veilige zone op dezelfde verdieping.
The 2015 dust explosion at a water park shocked Taiwan. | De stofexplosie in een waterpark in 2015 schokte Taiwan.
Colored powder in the air can explode. | Gekleurd poeder in de lucht kan exploderen.
The 2021 Kaohsiung building fire killed 46 people. | Bij de gebouwbrand in Kaohsiung in 2021 kwamen 46 mensen om.
The 2023 factory fire in Pingtung killed several firefighters. | Bij de fabrieksbrand in Pingtung in 2023 kwamen meerdere brandweerlieden om.
Firefighters didn't know what chemicals were stored inside. | De brandweer wist niet welke chemicaliën er binnen lagen opgeslagen.
Companies must share their chemical inventory with the fire department. | Bedrijven moeten hun lijst van chemicaliën delen met de brandweer.
Water can make some chemical fires worse. | Water kan sommige chemische branden erger maken.
Use the right extinguisher for the class of fire. | Gebruik de juiste blusser voor de brandklasse.
Class C fires involve live electrical equipment. | Branden van klasse C betreffen elektrische apparatuur onder spanning.
Lithium batteries can go into thermal runaway. | Lithiumbatterijen kunnen in thermische runaway raken.
A battery fire can reignite hours later. | Een batterijbrand kan uren later opnieuw oplaaien.
Oily rags can catch fire by themselves. | Olieachtige doeken kunnen vanzelf vlam vatten.
The incident commander ordered a defensive attack. | De officier van dienst gaf opdracht tot een defensieve inzet.
It was too dangerous to send crews inside. | Het was te gevaarlijk om ploegen naar binnen te sturen.
They set up a command post across the street. | Ze richtten aan de overkant een commandopost in.
The thermal imaging camera found a victim behind the sofa. | De warmtebeeldcamera vond een slachtoffer achter de bank.
Each air tank lasts about thirty minutes. | Elke luchtcilinder gaat ongeveer dertig minuten mee.
A firefighter called a mayday. | Een brandweerman riep mayday.
Firefighters train for years to do this job. | Brandweerlieden trainen jarenlang voor dit werk.
Many fire stations are understaffed. | Veel brandweerkazernes zijn onderbezet.
Firefighters face a higher risk of cancer. | Brandweerlieden lopen een hoger risico op kanker.
Gear must be cleaned after every fire. | Uitrusting moet na elke brand worden schoongemaakt.
They died in the line of duty. | Ze kwamen om tijdens de uitoefening van hun plicht.
The families of fallen firefighters receive compensation. | De families van omgekomen brandweerlieden krijgen schadevergoeding.
Investigators traced the point of origin to the kitchen. | Onderzoekers herleidden de plaats van ontstaan tot de keuken.
They found traces of an accelerant. | Ze vonden sporen van een brandversneller.
The fire was ruled accidental. | De brand werd als een ongeluk aangemerkt.
The landlord may be liable for negligence. | De verhuurder kan aansprakelijk zijn wegens nalatigheid.
The owner was charged with negligent homicide. | De eigenaar werd aangeklaagd voor dood door schuld.
The factory was declared a total loss. | De fabriek werd total loss verklaard.
Engineers must check the structural integrity first. | Ingenieurs moeten eerst de constructieve veiligheid controleren.
The fire gutted the building. | De brand heeft het gebouw volledig uitgebrand.
Third-degree burns may not hurt at first. | Derdegraads brandwonden doen in het begin misschien geen pijn.
Severe burn patients are treated in a burn unit. | Patiënten met ernstige brandwonden worden behandeld in een brandwondencentrum.
He needed several skin grafts. | Hij had meerdere huidtransplantaties nodig.
Paramedics began triage at the scene. | Ambulancemedewerkers begonnen ter plaatse met triage.
It was declared a mass casualty incident. | Het werd uitgeroepen tot een incident met veel slachtoffers.
Nearby hospitals activated their emergency plans. | Ziekenhuizen in de buurt activeerden hun rampenplannen.
Survivors may suffer from post-traumatic stress. | Overlevenden kunnen last krijgen van posttraumatische stress.
Every home in Taiwan is required to have residential fire alarms. | Elke woning in Taiwan moet rookmelders hebben.
Local fire departments sometimes install them for free. | De lokale brandweer installeert ze soms gratis.
Older buildings should be retrofitted with sprinklers. | Oudere gebouwen moeten achteraf van sprinklers worden voorzien.
Fire-rated doors must be self-closing. | Brandwerende deuren moeten zelfsluitend zijn.
Pressurized stairwells keep smoke out. | Trappenhuizen met overdruk houden rook buiten.
Each floor is divided into fire compartments. | Elke verdieping is verdeeld in brandcompartimenten.
The wall has a one-hour fire resistance rating. | De muur heeft een brandwerendheid van een uur.
Curtains in public places must be flame-retardant. | Gordijnen in openbare ruimtes moeten vlamvertragend zijn.
Look for the flame-retardant label. | Let op het label voor vlamvertraging.
Piles of goods increase the fire load. | Stapels goederen verhogen de vuurbelasting.
Never lock fire exits during business hours. | Doe nooduitgangen tijdens openingstijden nooit op slot.
Exit doors should open outward with a panic bar. | Nooduitgangen moeten naar buiten opendraaien met een panieksluiting.
A dead-end corridor can become a death trap. | Een doodlopende gang kan een dodelijke val worden.
Every floor needs at least two ways out. | Elke verdieping heeft minstens twee vluchtwegen nodig.
Strong winds turned the brush fire into a disaster. | Harde wind maakte van de struikbrand een ramp.
Crews cut a firebreak to stop the wildfire. | Ploegen kapten een brandgang om de natuurbrand te stoppen.
Embers can travel a long way in strong winds. | Sintels kunnen bij harde wind ver worden meegevoerd.
Climate change is making wildfire seasons longer. | Klimaatverandering maakt het seizoen van natuurbranden langer.
Neighboring cities sent crews as mutual aid. | Naburige steden stuurden ploegen als bijstand.
Traffic jams delayed the fire trucks. | Files vertraagden de brandweerauto's.
Narrow lanes and illegal parking slow down rescues. | Smalle steegjes en fout geparkeerde voertuigen vertragen reddingsacties.
Firefighters do a size-up before they go in. | Brandweerlieden doen eerst een verkenning voordat ze naar binnen gaan.
The primary search found no one inside. | Bij de eerste doorzoeking werd niemand binnen gevonden.
During overhaul, they tear open walls to find hidden fire. | Bij het nablussen breken ze muren open om verborgen vuur te vinden.
The mattress smoldered for hours. | De matras smeulde urenlang.
Prevention saves more lives than rescue. | Preventie redt meer levens dan redding.
Fire safety rules are written in blood. | Brandveiligheidsregels zijn met bloed geschreven.
Every fire is a lesson. | Elke brand is een les.
Public awareness campaigns really do save lives. | Voorlichtingscampagnes redden echt levens.
Schools should hold realistic fire drills. | Scholen zouden realistische brandoefeningen moeten houden.
Know the fire safety rules before you rent an apartment. | Ken de brandveiligheidsregels voordat je een appartement huurt.
Ask the landlord whether there is a smoke alarm. | Vraag de verhuurder of er een rookmelder is.
Check that the descent device has been inspected. | Controleer of het reddingstoestel gekeurd is.
Hotels should explain evacuation routes in several languages. | Hotels zouden vluchtroutes in meerdere talen moeten uitleggen.
Factories need a pre-incident plan with the fire department. | Fabrieken hebben samen met de brandweer een aanvalsplan nodig.
The fire department inspects high-risk sites every year. | De brandweer inspecteert risicovolle locaties elk jaar.
Repeat violations can lead to heavy fines. | Herhaalde overtredingen kunnen tot hoge boetes leiden.
The business was ordered to suspend operations. | Het bedrijf moest zijn activiteiten stilleggen.
Illegal changes to a building can affect your insurance claim. | Illegale verbouwingen kunnen je verzekeringsclaim beïnvloeden.
In the end, the best fire is the one that never starts. | Uiteindelijk is de beste brand de brand die nooit begint.
`,
});
