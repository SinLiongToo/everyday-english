// 荷蘭文對照（Nederlands）：居家水電故障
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
addDutch("repairs", {
  words: `
light | het licht | Het licht gaat niet aan.
light bulb | de gloeilamp | Vervang de gloeilamp.
switch | de schakelaar | Waar is de lichtschakelaar?
outlet | het stopcontact | Dit stopcontact doet het niet.
plug | de stekker | Trek de stekker eruit.
power | de stroom | De stroom is uitgevallen.
power outage | de stroomstoring | Er is een stroomstoring.
electricity | de elektriciteit | We hebben geen elektriciteit.
wire | de draad | Raak die draad niet aan.
cord | het snoer | Het snoer is kapot.
extension cord | het verlengsnoer | Sluit niet te veel aan op één verlengsnoer.
battery | de batterij | De afstandsbediening heeft een nieuwe batterij nodig.
fuse | de zekering | Er is een zekering doorgeslagen.
breaker | de stroomonderbreker | Controleer de stroomonderbreker.
water | het water | Er is geen water.
tap | de kraan | De kraan druppelt.
faucet | de kraan | De kraan gaat niet meer dicht.
drip | druppelen | Ik hoor de hele nacht water druppelen.
leak | het lek | Er zit een lek onder de gootsteen.
sink | de gootsteen | De gootsteen is verstopt.
toilet | de wc | De wc spoelt niet door.
flush | doorspoelen | Spoel de wc door.
clogged | verstopt | De afvoer is verstopt.
drain | de afvoer | Er zit haar vast in de afvoer.
pipe | de leiding | Er is een leiding gesprongen.
shower | de douche | De douche is koud.
hot water | het warme water | Er is geen warm water.
cold water | het koude water | Er komt alleen koud water uit.
water heater | de boiler | De boiler is kapot.
gas | het gas | Ik ruik gas!
smell | de geur; de lucht | Wat is dat voor lucht?
smoke | de rook | Er komt rook uit het stopcontact!
spark | de vonk | Ik zag een vonk.
fire | de brand | Bel 119 als er brand is.
dangerous | gevaarlijk | Dat is gevaarlijk.
broken | kapot | De ventilator is kapot.
fix | maken; repareren | Kun je het maken?
repair | de reparatie | Hoeveel kost de reparatie?
plumber | de loodgieter | Bel een loodgieter.
electrician | de elektricien | We hebben een elektricien nodig.
landlord | de verhuurder | Zeg het tegen de verhuurder.
tool | het gereedschap | Heb je het juiste gereedschap?
toolbox | de gereedschapskist | Pak de gereedschapskist.
screwdriver | de schroevendraaier | Geef me de schroevendraaier aan.
hammer | de hamer | Waar is de hamer?
wrench | de moersleutel | Ik heb een moersleutel nodig.
plunger | de ontstopper | Gebruik een ontstopper.
tape | de tape | Wikkel er tape omheen.
glue | de lijm | Maak het met lijm.
ladder | de ladder | Houd de ladder voor me vast.
flashlight | de zaklamp | Pak een zaklamp.
dark | donker | Het is zo donker hier.
turn on | aandoen | Doe het licht aan.
turn off | dichtdraaien; uitdoen | Draai het water dicht.
unplug | de stekker eruit trekken | Trek eerst de stekker eruit.
wet | nat | De vloer is nat.
mop | de dweil | Pak een dweil!
bucket | de emmer | Zet een emmer onder het lek.
towel | de handdoek | Gebruik een handdoek.
ceiling | het plafond | Het plafond lekt.
wall | de muur | De muur is nat.
floor | de vloer | Er ligt overal water op de vloer.
door | de deur | De deur gaat niet dicht.
lock | het slot | Het slot is kapot.
key | de sleutel | Ik ben mijn sleutel kwijt.
locked out | buitengesloten | Ik ben buitengesloten!
window | het raam | Het raam zit vast.
stuck | vast | De la zit vast.
noise | het geluid | De ventilator maakt een raar geluid.
fan | de ventilator | De ventilator doet het niet meer.
air conditioner | de airco | De airco lekt water.
fridge | de koelkast | De koelkast koelt niet.
washing machine | de wasmachine | De wasmachine pompt niet af.
remote | de afstandsbediening | Waar is de afstandsbediening?
doorbell | de deurbel | De deurbel gaat niet.
smoke alarm | de rookmelder | De rookmelder blijft piepen.
beep | piepen | Waarom piept het?
old | oud | Het huis is heel oud.
new | nieuw | Koop een nieuwe.
cost | kosten | Hoeveel gaat het kosten?
cheap | goedkoop | Is er een goedkope manier om het te maken?
call | bellen | Bel de monteur.
repairman | de monteur | De monteur komt om drie uur.
wait | wachten | We moeten wachten.
today | vandaag | Kunt u vandaag komen?
tomorrow | morgen | Hij komt morgen.
emergency | het noodgeval | Dit is een noodgeval!
help | helpen | Kun je me helpen?
careful | voorzichtig | Wees voorzichtig!
safe | veilig | Is het veilig?
check | controleren | Controleer de leidingen.
mold | de schimmel | Er zit schimmel op de muur.
bug | het beestje; het insect | Er zitten beestjes in de keuken.
cockroach | de kakkerlak | Ik zag een kakkerlak!
rat | de rat | We hebben last van ratten.
smell bad | stinken | Stinkt de afvoer?
water bill | de waterrekening | De waterrekening is hoog.
electric bill | de stroomrekening | De stroomrekening is verdubbeld.
noisy | lawaaierig | De leidingen maken 's nachts lawaai.
hot | heet | Niet aanraken, het is heet.
shut off | afsluiten | Ze hebben het water afgesloten om de leiding te repareren.
water supply | de watervoorziening | De watervoorziening is weer normaal.
back on | weer terug | Na twee uur is de stroom weer terug.
unclog | ontstoppen | Gebruik een ontstopper om de wc te ontstoppen.
`,
  phrases: `
Something's wrong with the light. | Er is iets mis met het licht.
The light won't turn on. | Het licht gaat niet aan.
The bulb burned out. | De lamp is doorgebrand.
Do we have a spare bulb? | Hebben we een reservelamp?
The power just went out. | De stroom is net uitgevallen.
Is it just us, or the whole building? | Zijn wij het alleen, of het hele gebouw?
The neighbors have power. | De buren hebben wel stroom.
Check the breaker box. | Kijk in de meterkast.
The breaker tripped. | De stroomonderbreker is gesprongen.
Flip the switch back up. | Zet de schakelaar weer omhoog.
It works again! | Het doet het weer!
This outlet is dead. | Dit stopcontact doet het niet.
Don't touch the wires. | Raak de draden niet aan.
Unplug it first. | Trek eerst de stekker eruit.
I smell something burning. | Ik ruik een brandlucht.
There's smoke! | Er is rook!
I saw sparks from the outlet. | Ik zag vonken uit het stopcontact komen.
Turn off the power now! | Zet de stroom nu uit!
Call 119! | Bel 119!
I smell gas. | Ik ruik gas.
Don't turn on any lights. | Doe geen lichten aan.
Open all the windows. | Doe alle ramen open.
Get out of the house. | Ga het huis uit.
There's no water. | Er is geen water.
There's no hot water. | Er is geen warm water.
The water is cold. | Het water is koud.
The water heater isn't working. | De boiler doet het niet.
The tap won't stop dripping. | De kraan blijft druppelen.
There's a leak under the sink. | Er zit een lek onder de gootsteen.
Water is coming from the ceiling! | Er komt water uit het plafond!
Get a bucket! | Pak een emmer!
The floor is all wet. | De vloer is helemaal nat.
Turn off the water. | Draai het water dicht.
Where's the main water valve? | Waar is de hoofdkraan?
The toilet is clogged. | De wc is verstopt.
The toilet won't flush. | De wc spoelt niet door.
Don't flush it again! | Spoel niet nog een keer door!
Use the plunger. | Gebruik de ontstopper.
The toilet keeps running. | De wc blijft doorlopen.
The sink is blocked. | De gootsteen is verstopt.
The water won't go down. | Het water loopt niet weg.
The drain smells bad. | De afvoer stinkt.
Don't pour oil down the sink. | Giet geen olie door de gootsteen.
The shower is too weak. | De douche heeft te weinig druk.
The air conditioner is leaking. | De airco lekt.
The air conditioner isn't cold. | De airco koelt niet.
The fridge stopped working. | De koelkast doet het niet meer.
The washing machine is making a loud noise. | De wasmachine maakt veel lawaai.
The fan is broken. | De ventilator is kapot.
The door won't lock. | De deur gaat niet op slot.
I'm locked out. | Ik ben buitengesloten.
I lost my keys. | Ik ben mijn sleutels kwijt.
Can you call a locksmith? | Kun je een slotenmaker bellen?
The window won't close. | Het raam gaat niet dicht.
The smoke alarm keeps beeping. | De rookmelder blijft piepen.
It needs a new battery. | Er moet een nieuwe batterij in.
Can you fix it? | Kun je het repareren?
I can fix it myself. | Ik kan het zelf repareren.
I don't know how to fix it. | Ik weet niet hoe ik het moet repareren.
Let's call a plumber. | Laten we een loodgieter bellen.
We need an electrician. | We hebben een elektricien nodig.
I'll call the landlord. | Ik bel de verhuurder.
Tell the building manager. | Zeg het tegen de beheerder.
Can someone come today? | Kan er vandaag iemand komen?
When can you come? | Wanneer kunt u komen?
It's an emergency. | Het is een noodgeval.
How much will it cost? | Hoeveel gaat het kosten?
Is that expensive? | Is dat duur?
Hand me the screwdriver. | Geef me de schroevendraaier aan.
Hold the ladder, please. | Houd de ladder vast, alsjeblieft.
Bring a flashlight. | Neem een zaklamp mee.
It's too dark to see. | Het is te donker om iets te zien.
Be careful on the ladder. | Wees voorzichtig op de ladder.
Wear gloves. | Draag handschoenen.
Is it safe now? | Is het nu veilig?
Let me check. | Ik kijk even.
It's fixed! | Het is gemaakt!
Thank you so much. | Heel erg bedankt.
That was fast. | Dat was snel.
It's working fine now. | Het werkt nu prima.
It broke again. | Het is weer kapot.
This happens every summer. | Dit gebeurt elke zomer.
There's mold on the wall. | Er zit schimmel op de muur.
The wall is wet. | De muur is nat.
The paint is peeling. | De verf bladdert af.
I saw a cockroach in the kitchen! | Ik zag een kakkerlak in de keuken!
There's a strange smell. | Er hangt een vreemde lucht.
The electric bill is so high. | De stroomrekening is zo hoog.
The water bill went up. | De waterrekening is gestegen.
Turn off the lights when you leave. | Doe de lichten uit als je weggaat.
Don't leave the water running. | Laat de kraan niet lopen.
There's a water outage tomorrow. | Morgen is het water afgesloten.
Fill some buckets tonight. | Vul vanavond een paar emmers.
There's a power outage this afternoon. | Vanmiddag is er een stroomonderbreking.
Charge your phone now. | Laad je telefoon nu op.
Where's the toolbox? | Waar is de gereedschapskist?
I need a bigger wrench. | Ik heb een grotere moersleutel nodig.
Tighten the screw. | Draai de schroef vast.
Old houses always need repairs. | Oude huizen hebben altijd reparaties nodig.
Thanks for coming so quickly. | Bedankt dat u zo snel gekomen bent.
The fridge isn't cooling. | De koelkast koelt niet.
The key won't turn. | De sleutel draait niet om.
The ceiling is leaking. | Het plafond lekt.
The water is off. I can't take a shower. | Het water is afgesloten. Ik kan niet douchen.
There's no water coming out of the tap. | Er komt geen water uit de kraan.
The water has been shut off for repairs. | Het water is afgesloten voor reparaties.
There's a water outage in our neighborhood. | Er is een wateronderbreking in onze buurt.
The water supply will be interrupted tomorrow. | De watervoorziening wordt morgen onderbroken.
Do you know why the water is off? | Weet je waarom het water is afgesloten?
We don't have any water right now. | We hebben op dit moment geen water.
The water will be shut off tomorrow. | Morgen wordt het water afgesloten.
They shut off the water for maintenance. | Ze hebben het water afgesloten voor onderhoud.
The water just came back on! | Het water is net weer terug!
The water is back on. | Het water is weer terug.
The power is back on. | De stroom is weer terug.
The pipe is leaking. | De leiding lekt.
Fix the pipes. | Repareer de leidingen.
The toilet is clogged. Can you help me? | De wc is verstopt. Kun je me helpen?
The toilet won't flush. What should I do? | De wc spoelt niet door. Wat moet ik doen?
I tried flushing it, but it won't flush. | Ik heb geprobeerd door te spoelen, maar het lukt niet.
The bathroom sink is clogged. | De wastafel in de badkamer is verstopt.
The drain is clogged. | De afvoer is verstopt.
The kitchen sink is clogged again. | De gootsteen in de keuken is weer verstopt.
Don't flush paper towels down the toilet. | Spoel geen keukenpapier door de wc.
The water is rising. Don't flush again! | Het water stijgt. Niet nog een keer doorspoelen!
`,
});

// ---------- 中級 Intermediate ----------
addDutch("repairs", {
  words: `
circuit breaker | de stroomonderbreker | De stroomonderbreker is gesprongen.
trip | springen (stroomonderbreker) | De stroomonderbreker springt eruit als ik de magnetron gebruik.
breaker box | de meterkast | De meterkast zit bij de voordeur.
main switch | de hoofdschakelaar | Zet de hoofdschakelaar uit.
overload | overbelasten | Te veel apparaten overbelasten de groep.
short circuit | de kortsluiting | Kortsluiting veroorzaakte de brand.
power strip | de stekkerdoos | Koop een stekkerdoos met schakelaar.
surge protector | de overspanningsbeveiliging | Sluit de computer aan op een overspanningsbeveiliging.
voltage | de spanning | De netspanning in Taiwan is 110 volt.
adapter | de verloopstekker | Je hebt een verloopstekker nodig voor die stekker.
grounded | geaard | Is het stopcontact geaard?
light fixture | de lamparmatuur | Het armatuur zit los.
LED | de ledlamp | Stap over op ledlampen.
flicker | flikkeren | De lampen flikkeren 's avonds.
dim | zwak; schemerig | Het licht is te zwak.
blown fuse | de doorgeslagen zekering | Het is gewoon een doorgeslagen zekering.
water pressure | de waterdruk | De waterdruk is laag.
booster pump | de drukverhogingspomp | De drukverhogingspomp maakt lawaai.
water tower | de watertank (op het dak) | Maak de watertank op het dak één keer per jaar schoon.
water outage | de wateronderbreking | Morgen is er een wateronderbreking.
shut-off valve | de afsluiter | Draai de afsluiter dicht.
valve | de klep; de kraan | De kraan zit vast.
burst pipe | de gesprongen leiding | Een gesprongen leiding zette de keuken onder water.
leaky faucet | de lekkende kraan | Repareer die lekkende kraan.
washer | het kraanleertje | Vervang het kraanleertje.
clog | de verstopping | Haar veroorzaakte de verstopping.
drain cleaner | de ontstopper (middel) | Giet er wat ontstoppingsmiddel in.
plumbing snake | de ontstoppingsveer | Gebruik een ontstoppingsveer.
sewer | het riool | Het ruikt naar het riool.
backflow | de terugstroming | Terugstromend rioolwater is walgelijk.
overflow | overlopen | De wc staat op het punt over te lopen.
toilet tank | het stortreservoir | Het stortreservoir blijft bijvullen.
running toilet | de doorlopende wc | Een doorlopende wc verspilt veel water.
flapper | de spoelklep | Vervang de spoelklep.
seal | de afdichting | De afdichting is versleten.
caulk | kitten; de kit | Kit het bad opnieuw af.
grout | de voegen | De voegen zijn beschimmeld.
tile | de tegel | Er is een tegel gebarsten.
waterproofing | de waterdichting | De badkamer heeft een nieuwe waterdichte laag nodig.
leak detection | de lekdetectie | We hebben een bedrijf ingehuurd voor lekdetectie.
water stain | de watervlek | Er zit een watervlek op het plafond.
damp | vochtig | De muur voelt vochtig.
humidity | de luchtvochtigheid | De luchtvochtigheid is hoog in Taiwan.
dehumidifier | de luchtontvochtiger | Zet de luchtontvochtiger aan.
efflorescence | de zoutuitbloei | Zoutuitbloei komt veel voor in oude gebouwen.
peeling paint | de afbladderende verf | Overal zit afbladderende verf.
crack | de scheur | Er zit een scheur in de muur.
gas water heater | de gasgeiser | De gasgeiser slaat niet aan.
electric water heater | de elektrische boiler | Een elektrische boiler heeft tijd nodig om op te warmen.
igniter | de ontsteker | De ontsteker klikt maar ontsteekt niet.
gas leak | het gaslek | Als je een gaslek ruikt, doe dan de ramen open.
carbon monoxide | de koolmonoxide | Koolmonoxide is reukloos.
ventilation | de ventilatie | Goede ventilatie redt levens.
exhaust fan | de afzuigventilator | De afzuigventilator is kapot.
range hood | de afzuigkap | Maak het filter van de afzuigkap schoon.
gas stove | het gasfornuis | Het gasfornuis ontsteekt niet.
gas cylinder | de gasfles | De gasfles is leeg.
natural gas | het aardgas | Ons gebouw gebruikt aardgas.
meter | de meter | Lees de meter af.
Taipower | Taipower (Taiwanese elektriciteitsmaatschappij) | Bel Taipower over de storing.
water company | het waterbedrijf | Het waterbedrijf sluit morgen het water af.
building manager | de beheerder | Vraag het aan de beheerder.
management committee | het beheerscomité; de VvE | Het beheerscomité heeft de reparatie goedgekeurd.
upstairs neighbor | de bovenbuur | Het lek komt van de bovenburen.
common area | de gemeenschappelijke ruimte | De lampen in de gemeenschappelijke ruimte zijn uit.
quote | de offerte | Vraag eerst een offerte aan.
estimate | de schatting; de begroting | Kunt u me een schatting geven?
call-out fee | de voorrijkosten | De voorrijkosten zijn 500 dollar.
labor cost | de arbeidskosten | Arbeidskosten komen erbij.
parts | de onderdelen | De onderdelen kosten 300 dollar.
warranty | de garantie | Valt het nog onder de garantie?
replace | vervangen | We moeten de leiding vervangen.
install | installeren | Ze installeren een nieuwe boiler.
appointment | de afspraak | Maak een afspraak met de loodgieter.
DIY | de doe-het-zelfklus | Het is een makkelijke doe-het-zelfklus.
handyman | de klusjesman | Een klusjesman kan kleine klussen doen.
drill | de boormachine | Gebruik een boormachine om een gat te maken.
screw | de schroef | Draai de schroef vast.
nail | de spijker | Sla de spijker erin.
pliers | de tang | Pak de tang.
multimeter | de multimeter | Test het met een multimeter.
insulation tape | de isolatietape | Wikkel isolatietape om de draad.
rubber gloves | de rubberen handschoenen | Draag rubberen handschoenen.
tenant | de huurder | Huurders moeten schade snel melden.
lease | het huurcontract | Kijk in het huurcontract wat er over reparaties staat.
responsible | verantwoordelijk | Wie is verantwoordelijk voor de reparatie?
wear and tear | de normale slijtage | Normale slijtage is de taak van de verhuurder.
damage | de schade | Huurders betalen voor schade die ze zelf veroorzaken.
deposit | de borg | Ze hebben het van mijn borg afgehaald.
insurance claim | de schadeclaim | Dien een schadeclaim in voor de waterschade.
water damage | de waterschade | Waterschade heeft de vloer verpest.
fuse box | de stoppenkast | De oude stoppenkast is vervangen.
water meter | de watermeter | De watermeter blijft draaien.
electric meter | de elektriciteitsmeter | Lees de elektriciteitsmeter af.
drip tray | de lekbak | Leeg de lekbak.
showerhead | de douchekop | De douchekop is verstopt met kalk.
hose | de slang | De slang van de wasmachine lekt.
access panel | het inspectieluik | Open het inspectieluik in het plafond.
socket | de fitting | De fitting van de lamp zit los.
rust | de roest | De leiding zit onder de roest.
handy | handig | Mijn vader is erg handig in huis.
jack of all trades | de manusje-van-alles | Hij is een manusje-van-alles: loodgieter, schilder en elektricien.
do-it-yourself | doe-het-zelf | Doe-het-zelfreparaties kunnen geld besparen.
quick fix | de noodoplossing | Tape is maar een noodoplossing.
a stitch in time saves nine | beter voorkomen dan genezen | Repareer het lek nu. Beter voorkomen dan genezen.
if it ain't broke, don't fix it | wat niet kapot is, hoef je niet te maken | Wat niet kapot is, hoef je niet te maken.
on the blink | het niet goed doen | De tv doet het weer niet goed.
up and running | weer draaien; in bedrijf | De boiler draait weer.
out of order | buiten gebruik | De lift is buiten gebruik.
nuts and bolts | de fijne kneepjes | Hij kent de fijne kneepjes van het loodgieterswerk.
blow a fuse | uit je vel springen | Mama springt uit haar vel als ze de gesprongen leiding ziet.
run out of steam | de puf kwijtraken | Tegen het einde raak ik altijd mijn puf kwijt.
throw a wrench in the works | roet in het eten gooien | De regen kan roet in het eten gooien.
hit the nail on the head | de spijker op de kop slaan | Je slaat de spijker op de kop.
on the fritz | kapot; het niet doen | De airco doet het niet.
`,
  phrases: `
The breaker trips every time I use the microwave. | De stroomonderbreker springt elke keer als ik de magnetron gebruik.
Don't run the AC and the heater at the same time. | Zet de airco en de verwarming niet tegelijk aan.
You're overloading the circuit. | Je overbelast de groep.
Don't plug too many things into one power strip. | Sluit niet te veel apparaten aan op één stekkerdoos.
Get a power strip with an overload switch. | Koop een stekkerdoos met overbelastingsbeveiliging.
The extension cord is hot to the touch. | Het verlengsnoer voelt heet aan.
Replace it right away. | Vervang het meteen.
The lights keep flickering. | De lampen blijven flikkeren.
It might be a loose connection. | Het kan een losse verbinding zijn.
Turn off the main switch before you start. | Zet de hoofdschakelaar uit voordat je begint.
Test it with a multimeter. | Test het met een multimeter.
Is this outlet grounded? | Is dit stopcontact geaard?
The AC needs a 220-volt outlet. | De airco heeft een stopcontact van 220 volt nodig.
The water pressure is really low. | De waterdruk is echt laag.
The booster pump might be broken. | De drukverhogingspomp is misschien kapot.
When was the water tower last cleaned? | Wanneer is de watertank voor het laatst schoongemaakt?
The water looks a bit yellow. | Het water ziet er wat geel uit.
Let it run for a minute. | Laat het even een minuut lopen.
Close the shut-off valve under the sink. | Draai de afsluiter onder de gootsteen dicht.
The washer in the faucet is worn out. | Het leertje in de kraan is versleten.
It's an easy fix. | Het is makkelijk te repareren.
Hair is clogging the shower drain. | Haar verstopt de doucheafvoer.
Try some drain cleaner first. | Probeer eerst wat ontstoppingsmiddel.
If that doesn't work, use a plumbing snake. | Als dat niet werkt, gebruik dan een ontstoppingsveer.
Don't mix different drain cleaners. | Meng geen verschillende ontstoppingsmiddelen.
The toilet tank keeps refilling. | Het stortreservoir blijft bijvullen.
The flapper needs to be replaced. | De spoelklep moet vervangen worden.
The silicone around the tub is moldy. | De kit rond het bad is beschimmeld.
Let's re-caulk the bathtub. | Laten we het bad opnieuw afkitten.
There's a water stain on the ceiling. | Er zit een watervlek op het plafond.
It's coming from upstairs. | Het komt van boven.
Can you check your bathroom? | Kunt u uw badkamer even controleren?
I think your pipe is leaking into my unit. | Ik denk dat uw leiding lekt in mijn woning.
Let's ask the management committee to help. | Laten we het beheerscomité om hulp vragen.
We need professional leak detection. | We hebben professionele lekdetectie nodig.
Who's going to pay for this? | Wie gaat dit betalen?
Normally, the owner of the leaking pipe pays. | Normaal betaalt de eigenaar van de lekkende leiding.
Please take photos before the repair. | Maak alsjeblieft foto's vóór de reparatie.
Keep all the receipts. | Bewaar alle bonnetjes.
The wall has efflorescence. | Er zit zoutuitbloei op de muur.
Scraping it off won't fix it. | Eraf schrapen lost het niet op.
You need to stop the water at the source. | Je moet het water bij de bron stoppen.
Run the dehumidifier during the rainy season. | Laat in het regenseizoen de luchtontvochtiger draaien.
The gas water heater won't light. | De gasgeiser slaat niet aan.
Is the gas valve open? | Staat de gaskraan open?
The gas cylinder might be empty. | De gasfles is misschien leeg.
Call the gas company for a refill. | Bel het gasbedrijf voor een nieuwe vulling.
Maybe the batteries in the igniter are dead. | Misschien zijn de batterijen van de ontsteker leeg.
Keep the window open when you shower. | Houd het raam open als je doucht.
Never install a gas heater in a closed space. | Installeer nooit een gasgeiser in een afgesloten ruimte.
Carbon monoxide has no color or smell. | Koolmonoxide is kleurloos en reukloos.
The range hood is really loud. | De afzuigkap maakt echt veel lawaai.
The filter needs cleaning. | Het filter moet schoongemaakt worden.
The exhaust fan in the bathroom stopped working. | De afzuigventilator in de badkamer doet het niet meer.
Is it still under warranty? | Valt het nog onder de garantie?
Do you have the receipt? | Heeft u de bon?
The repairman can come on Thursday. | De monteur kan donderdag komen.
Is there a call-out fee? | Zijn er voorrijkosten?
How much is labor? | Hoeveel zijn de arbeidskosten?
Can you give me a quote first? | Kunt u me eerst een offerte geven?
That's more than I expected. | Dat is meer dan ik had verwacht.
Let me get another quote. | Ik vraag nog een andere offerte aan.
Is it cheaper to repair or replace? | Is repareren of vervangen goedkoper?
It's not worth repairing. | Repareren loont niet.
Buy an energy-efficient model. | Koop een energiezuinig model.
It's the landlord's responsibility. | Dat is de verantwoordelijkheid van de verhuurder.
Check your lease. | Kijk in je huurcontract.
Report it to the landlord in writing. | Meld het schriftelijk aan de verhuurder.
Send a message so there's a record. | Stuur een bericht, zodat het vastligt.
The landlord said he'd send someone. | De verhuurder zei dat hij iemand zou sturen.
It's been a week and no one has come. | Het is al een week en er is niemand gekomen.
Can I deduct the repair from the rent? | Mag ik de reparatie van de huur aftrekken?
Ask the landlord before you do that. | Vraag het de verhuurder voordat je dat doet.
I don't want to lose my deposit. | Ik wil mijn borg niet kwijtraken.
Normal wear and tear isn't the tenant's fault. | Normale slijtage is niet de schuld van de huurder.
Taipower says the outage will last two hours. | Taipower zegt dat de storing twee uur duurt.
The water company posted a notice downstairs. | Het waterbedrijf heeft beneden een mededeling opgehangen.
Call 1999 to report the problem. | Bel 1999 om het probleem te melden.
The streetlight outside is broken. | De straatlantaarn buiten is kapot.
The common area lights are out. | De lampen in de gemeenschappelijke ruimte zijn uit.
The elevator is out of order. | De lift is buiten gebruik.
I'll do it myself. It's just a DIY job. | Ik doe het zelf. Het is maar een klusje.
Watch a video first. | Kijk eerst een filmpje.
Measure twice, cut once. | Twee keer meten, één keer zagen.
Use the right size screw. | Gebruik een schroef van de juiste maat.
Don't strip the screw. | Draai de schroef niet dol.
You'll need a drill for that. | Daarvoor heb je een boormachine nodig.
Wrap the connection with insulation tape. | Wikkel isolatietape om de verbinding.
Wear rubber gloves for electrical work. | Draag rubberen handschoenen bij elektrisch werk.
Make sure the power is off. | Zorg dat de stroom eraf is.
Double-check before you touch anything. | Controleer het nog een keer voordat je iets aanraakt.
If you're not sure, call a professional. | Als je het niet zeker weet, bel dan een vakman.
The pipes make a banging noise. | De leidingen maken een bonkend geluid.
The ceiling fan wobbles. | De plafondventilator wiebelt.
The doorbell needs new batteries. | De deurbel heeft nieuwe batterijen nodig.
The tiles are coming loose. | De tegels laten los.
The floor is uneven. | De vloer is ongelijk.
The windows rattle in the wind. | De ramen rammelen in de wind.
We should fix this before typhoon season. | We moeten dit vóór het tyfoonseizoen repareren.
Small problems become big problems. | Kleine problemen worden grote problemen.
`,
});

// ---------- 高級 Advanced ----------
addDutch("repairs", {
  words: `
rewiring | het opnieuw bedraden | Oude gebouwen moeten vaak opnieuw bedraad worden.
dedicated circuit | de aparte groep | De airco heeft een aparte groep nodig.
220-volt | 220 volt | Grote airco's werken op een leiding van 220 volt.
amperage | de stroomsterkte | Controleer de stroomsterkte voordat je apparaten bijplaatst.
wattage | het wattage | Het wattage van de kachel is te hoog voor dat stopcontact.
load calculation | de belastingsberekening | De elektricien maakte een belastingsberekening.
residual current device | de aardlekschakelaar | Een aardlekschakelaar schakelt de stroom uit bij lekstroom.
ground fault | de aardfout | Een aardfout kan je een schok geven.
electric shock | de elektrische schok | Hij kreeg een elektrische schok.
electrocution | de elektrocutie | Water bij bedrading geeft kans op elektrocutie.
insulation | de isolatie | De isolatie van de oude draden scheurt.
aging wiring | de verouderde bedrading | Verouderde bedrading is een belangrijke oorzaak van woningbranden.
electrical fire | de elektrische brand | Er ontstond een elektrische brand achter de koelkast.
fire extinguisher | de brandblusser | Houd een brandblusser in de keuken.
conduit | de installatiebuis | Trek de draden door een installatiebuis.
junction box | de aansluitdoos; de lasdoos | De verbinding zit in een lasdoos.
three-prong plug | de stekker met aarding | Een stekker met drie pinnen is geaard.
polarity | de polariteit | De polariteit van het stopcontact is omgedraaid.
voltage drop | het spanningsverlies | Lange kabels veroorzaken spanningsverlies.
smart meter | de slimme meter | Een slimme meter houdt het verbruik per uur bij.
time-of-use rate | het dal- en piektarief | Door het daltarief is stroom 's nachts goedkoper.
tiered pricing | de staffelprijzen | Huishoudelijke stroom kent staffelprijzen.
energy efficiency label | het energielabel | Let op het energielabel.
inverter air conditioner | de inverter-airco | Een inverter-airco bespaart stroom.
refrigerant | het koelmiddel | De airco heeft te weinig koelmiddel.
condensate drain | de condensafvoer | De condensafvoer is verstopt.
compressor | de compressor | De compressor maakt lawaai.
forced-exhaust water heater | de geiser met geforceerde afvoer | Een geiser met geforceerde afvoer is veiliger.
enclosed balcony | het dichte balkon | Zet nooit een gasgeiser op een dicht balkon.
carbon monoxide poisoning | de koolmonoxidevergiftiging | Gevallen van koolmonoxidevergiftiging nemen in de winter toe.
CO detector | de CO-melder | Hang een CO-melder bij de geiser.
gas shut-off valve | de gasafsluiter | Draai de gasafsluiter dicht voordat je op reis gaat.
heat pump water heater | de warmtepompboiler | Een warmtepompboiler is erg efficiënt.
solar water heater | de zonneboiler | Zonneboilers zijn gebruikelijk in Zuid-Taiwan.
water hammer | de waterslag | Waterslag laat de leidingen bonken.
pipe corrosion | de leidingcorrosie | Leidingcorrosie maakt het water bruin.
galvanized pipe | de gegalvaniseerde leiding | Oude gegalvaniseerde leidingen roesten van binnenuit.
PVC pipe | de pvc-buis | De meeste afvoeren gebruiken pvc-buis.
stainless steel pipe | de roestvrijstalen leiding | Een roestvrijstalen leiding gaat langer mee.
P-trap | de sifon | Een droge sifon laat rioolgas binnen.
sewer gas | het rioolgas | Rioolgas ruikt naar rotte eieren.
vent stack | de ontluchtingspijp | De ontluchtingspijp is verstopt.
septic tank | de septic tank | De septic tank moet leeggezogen worden.
grease trap | de vetafscheider | Restaurants moeten een vetafscheider installeren.
water filter | het waterfilter | Vervang het waterfilter regelmatig.
water quality | de waterkwaliteit | De waterkwaliteit hangt ook af van de leidingen.
hard water | het harde water | Hard water laat witte kalk achter.
limescale | de kalkaanslag | Azijn verwijdert kalkaanslag.
seepage | het doorsijpelen | Doorsijpelend water uit het dak veroorzaakte de vlek.
waterproof membrane | de waterdichte laag | De waterdichte laag op het dak heeft het begeven.
roof leak | het daklek | Tyfoons leggen elk daklek bloot.
moisture meter | de vochtmeter | Een vochtmeter spoort verborgen lekken op.
thermal imaging | de warmtebeeldcamera | Met een warmtebeeldcamera vind je een lek zonder tegels te breken.
pressure test | de druktest | Een druktest toonde een lek in de warmwaterleiding.
spalling | het afspatten van beton | Door het afspatten van beton komt de wapening bloot.
rebar | de wapening | De wapening roest.
sea sand house | het huis met zeezandbeton | Een huis met zeezandbeton heeft te veel chloride in het beton.
structural engineer | de constructeur | Laat een constructeur de scheuren inspecteren.
load-bearing wall | de dragende muur | Haal nooit een dragende muur weg.
illegal addition | de illegale opbouw | De kamer op het dak is een illegale opbouw.
building permit | de bouwvergunning | Voor grote verbouwingen heb je een bouwvergunning nodig.
renovation | de verbouwing | De verbouwing duurde drie maanden.
interior renovation permit | de vergunning voor binnenverbouwing | Voor sommige werkzaamheden heb je een vergunning voor binnenverbouwing nodig.
contractor | de aannemer | Vraag offertes aan bij drie aannemers.
subcontractor | de onderaannemer | De aannemer huurde een onderaannemer in.
itemized quote | de gespecificeerde offerte | Vraag om een gespecificeerde offerte.
change order | het meerwerk | Elk meerwerk verhoogt de prijs.
progress payment | de termijnbetaling | Betaal in termijnen, niet alles in één keer.
final inspection | de eindoplevering | Doe een eindoplevering voordat je betaalt.
punch list | de opleverlijst | Geef de aannemer een opleverlijst.
workmanship | het vakmanschap; de uitvoering | Slechte uitvoering veroorzaakte het lek.
licensed electrician | de erkende elektricien | Huur een erkende elektricien in.
code | de voorschriften | De bedrading voldoet niet aan de voorschriften.
inspection report | het inspectierapport | Lees het inspectierapport.
liability | de aansprakelijkheid | Wie is aansprakelijk voor de schade?
negligence | de nalatigheid | Het lek kwam door nalatigheid.
compensation | de schadevergoeding | We vroegen om schadevergoeding.
mediation | de bemiddeling | Buren kunnen naar bemiddeling gaan.
fire insurance | de brandverzekering | De brandverzekering dekt brandschade.
earthquake insurance | de aardbevingsverzekering | In Taiwan zit een basisaardbevingsverzekering bij de brandverzekering van een woning.
preventive maintenance | het preventief onderhoud | Preventief onderhoud bespaart geld.
lifespan | de levensduur | De levensduur van een boiler is ongeveer tien jaar.
energy audit | de energiescan | Een energiescan bracht verspilde stroom aan het licht.
standby power | het sluipverbruik | Sluipverbruik loopt op.
phantom load | het sluipverbruik | Trek opladers uit het stopcontact om sluipverbruik te verminderen.
voltage stabilizer | de spanningsstabilisator | Een spanningsstabilisator beschermt gevoelige apparatuur.
uninterruptible power supply | de noodstroomvoorziening (UPS) | Een UPS houdt de router aan.
generator | de generator | Een generator is handig bij langdurige stroomuitval.
blackout | de grote stroomstoring | De grote stroomstoring van 2017 trof miljoenen huishoudens in Taiwan.
rolling blackout | de rollende stroomafschakeling | In 2021 had Taiwan te maken met rollende stroomafschakelingen.
grid | het stroomnet | Het stroomnet stond onder druk.
peak demand | de piekvraag | De piekvraag valt op zomermiddagen.
smart home | het slimme huis | Sensoren in een slim huis kunnen lekken opsporen.
leak sensor | de lekdetector | Een lekdetector stuurt een melding naar je telefoon.
fire escape | de brandtrap | Houd de brandtrap vrij.
evacuation ladder | de vluchtladder | Leer hoe je de vluchtladder gebruikt.
emergency lighting | de noodverlichting | Bij stroomuitval gaat de noodverlichting aan.
hazardous | gevaarlijk | Oude bedrading is gevaarlijk.
building code | het bouwbesluit | Het bouwbesluit eist nooduitgangen.
arc fault | de vonkoverslag | Een vonkoverslag kan binnen in de muren brand veroorzaken.
patch things up | het weer goedmaken | Het is tijd om het weer goed te maken met je buurman.
a bad workman blames his tools | een slechte werkman geeft zijn gereedschap de schuld | Een slechte werkman geeft zijn gereedschap de schuld.
a band-aid solution | een pleister op de wonde | Dat is maar een pleister op de wonde.
duct tape and a prayer | met kunst- en vliegwerk | De oude auto rijdt nog met kunst- en vliegwerk.
the writing is on the wall | het is een teken aan de wand | De leidingen zijn roestig; dat is een teken aan de wand.
come apart at the seams | uit elkaar vallen | De oude bank valt binnenkort uit elkaar.
all thumbs | twee linkerhanden hebben | Ik heb twee linkerhanden met gereedschap.
cut corners | de kantjes ervan aflopen | Laat de aannemer niet de kantjes ervan aflopen.
a can of worms | een beerput opentrekken | Die muur openmaken kan een beerput opentrekken.
pull the plug | de stekker eruit trekken | Ze besloten de stekker uit de verbouwing te trekken.
get to the bottom of | tot op de bodem uitzoeken | We moeten dit lek tot op de bodem uitzoeken.
a drop in the bucket | een druppel op een gloeiende plaat | Die reparatierekening is een druppel op een gloeiende plaat.
water under the bridge | zand erover | Onze ruzie is vergeten: zand erover.
leave no stone unturned | geen middel onbeproefd laten | We laten geen middel onbeproefd om het lek te vinden.
the whole nine yards | het hele pakket; alles erop en eraan | Ze hebben de keuken opnieuw gedaan, alles erop en eraan.
`,
  phrases: `
The wiring in this building is over forty years old. | De bedrading in dit gebouw is meer dan veertig jaar oud.
Aging wiring is a fire hazard. | Verouderde bedrading is een brandrisico.
The insulation is cracking. | De isolatie scheurt.
We should have the whole unit rewired. | We moeten de hele woning opnieuw laten bedraden.
The AC should be on a dedicated circuit. | De airco hoort op een aparte groep.
The electrician did a load calculation. | De elektricien maakte een belastingsberekening.
The main breaker is too small for modern appliances. | De hoofdschakelaar is te klein voor moderne apparaten.
We need to upgrade the electrical capacity. | We moeten de aansluitwaarde verhogen.
You'll have to apply to Taipower for that. | Daarvoor moet je een aanvraag indienen bij Taipower.
Install a residual current device in the bathroom. | Installeer een aardlekschakelaar in de badkamer.
It cuts the power if there's a ground fault. | Hij schakelt de stroom uit bij een aardfout.
Water and electricity don't mix. | Water en elektriciteit gaan niet samen.
The outlet near the sink should be on a GFCI. | Het stopcontact bij de gootsteen moet achter een aardlekschakelaar zitten.
Hire a licensed electrician. | Huur een erkende elektricien in.
The wiring isn't up to code. | De bedrading voldoet niet aan de voorschriften.
That could void your insurance. | Daardoor kan je verzekering vervallen.
An electrical fire can start inside the wall. | Een elektrische brand kan binnen in de muur beginnen.
Keep a fire extinguisher in the kitchen. | Houd een brandblusser in de keuken.
Do you know how to use it? | Weet je hoe je hem gebruikt?
Pull, aim, squeeze, sweep. | Pen eruit, richten, knijpen, zwaaien.
Install smoke detectors in every bedroom. | Hang in elke slaapkamer een rookmelder.
Carbon monoxide poisoning cases rise every winter. | Elke winter nemen de gevallen van koolmonoxidevergiftiging toe.
Many cases involve gas heaters on enclosed balconies. | Bij veel gevallen gaat het om gasgeisers op dichte balkons.
Switch to a forced-exhaust model. | Stap over op een model met geforceerde afvoer.
Or consider a heat pump water heater. | Of overweeg een warmtepompboiler.
It costs more upfront but saves energy. | Hij kost eerst meer, maar bespaart energie.
Install a CO detector near the heater. | Hang een CO-melder bij de geiser.
Close the gas valve before a long trip. | Draai de gaskraan dicht voor een lange reis.
Old galvanized pipes rust from the inside. | Oude gegalvaniseerde leidingen roesten van binnenuit.
That's why the water looks brown. | Daarom is het water bruin.
Replace them with stainless steel. | Vervang ze door roestvrij staal.
Water hammer can damage the pipes. | Waterslag kan de leidingen beschadigen.
A pressure test will show if there's a leak. | Een druktest laat zien of er een lek is.
Thermal imaging can find leaks without breaking tiles. | Met een warmtebeeldcamera vind je lekken zonder tegels te breken.
Leak detection isn't always accurate. | Lekdetectie is niet altijd nauwkeurig.
Ask what happens if they can't find the leak. | Vraag wat er gebeurt als ze het lek niet vinden.
Get a written guarantee. | Vraag een schriftelijke garantie.
The waterproof membrane on the roof has failed. | De waterdichte laag op het dak heeft het begeven.
Rooftop waterproofing is a shared cost. | De waterdichting van het dak is een gedeelde kostenpost.
The management committee has to approve it. | Het beheerscomité moet het goedkeuren.
Efflorescence means water is getting into the concrete. | Zoutuitbloei betekent dat er water in het beton komt.
Painting over it is only cosmetic. | Eroverheen schilderen is alleen cosmetisch.
The real fix is waterproofing from the wet side. | De echte oplossing is waterdichten aan de natte kant.
Spalling concrete is a structural warning sign. | Afspattend beton is een constructief waarschuwingssignaal.
You can see the rusted rebar. | Je kunt de geroeste wapening zien.
Have a structural engineer inspect it. | Laat een constructeur het inspecteren.
Test the concrete for chloride. | Laat het beton testen op chloride.
A sea sand house can lose a lot of value. | Een huis met zeezandbeton kan veel waarde verliezen.
Never remove a load-bearing wall. | Haal nooit een dragende muur weg.
Check whether that rooftop room is an illegal addition. | Controleer of die kamer op het dak een illegale opbouw is.
Get an itemized quote from three contractors. | Vraag drie aannemers om een gespecificeerde offerte.
Don't pay everything upfront. | Betaal niet alles vooraf.
Pay in stages as the work is completed. | Betaal in termijnen naarmate het werk klaar is.
Write the warranty terms into the contract. | Leg de garantievoorwaarden vast in het contract.
Every change order raises the price. | Elk meerwerk verhoogt de prijs.
Agree on changes in writing. | Spreek wijzigingen schriftelijk af.
Do a final inspection before the last payment. | Doe een eindoplevering vóór de laatste betaling.
Make a punch list of everything that's not right. | Maak een opleverlijst van alles wat niet in orde is.
Poor workmanship caused the leak. | Slechte uitvoering veroorzaakte het lek.
The contractor should fix it at his own cost. | De aannemer moet het op eigen kosten herstellen.
If he refuses, you can apply for mediation. | Als hij weigert, kun je bemiddeling aanvragen.
Water damage from a neighbor's pipe is their liability. | Waterschade door de leiding van de buren is hun aansprakelijkheid.
Check whether your fire insurance covers water damage. | Controleer of je brandverzekering waterschade dekt.
Basic fire insurance usually doesn't cover leaks. | Een basisbrandverzekering dekt meestal geen lekkages.
Earthquake coverage comes with home fire insurance. | Aardbevingsdekking zit bij de woningbrandverzekering.
Document everything for the claim. | Leg alles vast voor de claim.
Preventive maintenance is cheaper than emergency repairs. | Preventief onderhoud is goedkoper dan noodreparaties.
A water heater lasts about ten years. | Een boiler gaat ongeveer tien jaar mee.
Ours is fifteen years old. | De onze is vijftien jaar oud.
It's living on borrowed time. | Hij leeft op geleende tijd.
Inverter air conditioners use much less power. | Inverter-airco's verbruiken veel minder stroom.
Clean the filters every two weeks in summer. | Maak in de zomer om de twee weken de filters schoon.
Look for the energy efficiency label. | Let op het energielabel.
Summer electricity rates are higher. | De stroomtarieven zijn in de zomer hoger.
Household rates rise with usage. | Huishoudtarieven stijgen met het verbruik.
Standby power adds up over a year. | Sluipverbruik loopt over een jaar flink op.
Unplug chargers when you're not using them. | Trek opladers eruit als je ze niet gebruikt.
A smart meter shows when you use the most power. | Een slimme meter laat zien wanneer je de meeste stroom verbruikt.
Time-of-use rates reward night-time use. | Dal- en piektarieven belonen verbruik 's nachts.
Remember the 2017 blackout? | Weet je nog, de grote stroomstoring van 2017?
Rolling blackouts hit Taiwan in 2021. | In 2021 had Taiwan rollende stroomafschakelingen.
The grid is under stress on hot afternoons. | Op warme middagen staat het stroomnet onder druk.
Keep a flashlight and power bank ready. | Houd een zaklamp en een powerbank klaar.
An uninterruptible power supply protects your computer. | Een UPS beschermt je computer.
A leak sensor can send alerts to your phone. | Een lekdetector kan meldingen naar je telefoon sturen.
Smart home devices can shut off the water automatically. | Slimme apparaten in huis kunnen het water automatisch afsluiten.
After an earthquake, check for gas leaks. | Controleer na een aardbeving op gaslekken.
Know where your main switch and main valve are. | Weet waar je hoofdschakelaar en hoofdkraan zitten.
Show everyone in the family. | Laat het iedereen in het gezin zien.
Keep emergency numbers on the fridge. | Hang de alarmnummers op de koelkast.
Don't attempt electrical work you're not qualified for. | Begin niet aan elektrisch werk waarvoor je niet bevoegd bent.
Cutting corners can be deadly. | Beknibbelen kan dodelijk zijn.
Cheap repairs often cost more in the end. | Goedkope reparaties kosten uiteindelijk vaak meer.
Fix the cause, not just the symptom. | Pak de oorzaak aan, niet alleen het symptoom.
Older buildings need regular inspections. | Oudere gebouwen hebben regelmatige inspecties nodig.
Urban renewal may be the only real solution. | Stadsvernieuwing is misschien de enige echte oplossing.
A well-maintained home keeps its value. | Een goed onderhouden huis behoudt zijn waarde.
Safety is worth the cost. | Veiligheid is de kosten waard.
A home is only as safe as its wiring. | Een huis is maar zo veilig als zijn bedrading.
When in doubt, shut it off and call a pro. | Bij twijfel: zet het uit en bel een vakman.
`,
});
