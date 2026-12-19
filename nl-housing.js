// 荷蘭文對照（Nederlands）：住・居住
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
addDutch("housing", {
  words: `
apartment | het appartement | Ik woon in een klein appartement.
kitchen | de keuken | Mijn moeder kookt in de keuken.
bedroom | de slaapkamer | Mijn slaapkamer is naast de badkamer.
rent | de huur | De huur is tienduizend dollar per maand.
neighbor | de buurman / de buurvrouw | Onze buurman is erg vriendelijk.
clean | schoonmaken | Ik maak elke zondag mijn kamer schoon.
house | het huis | Ze wonen in een groot huis.
home | het thuis; naar huis | Ik ga om zes uur naar huis.
room | de kamer | Mijn kamer is klein maar gezellig.
bathroom | de badkamer; de wc | Waar is de wc?
living room | de woonkamer | We kijken tv in de woonkamer.
door | de deur | Doe de deur dicht, alsjeblieft.
window | het raam | Kun je het raam opendoen?
bed | het bed | Ik ga om elf uur naar bed.
table | de tafel | Zet de borden op tafel.
chair | de stoel | Deze stoel zit heel lekker.
sofa | de bank | De kat slaapt op de bank.
lamp | de lamp | Doe de lamp aan, alsjeblieft.
floor | de verdieping; de vloer | Ik woon op de derde verdieping.
wall | de muur | Er hangt een klok aan de muur.
key | de sleutel | Ik ben mijn sleutel kwijt!
stairs | de trap | Neem de trap naar de tweede verdieping.
garden | de tuin | Mijn opa kweekt tomaten in de tuin.
roof | het dak | Het dak lekt.
toilet | de wc | De wc spoelt niet door.
shower | de douche | Ik neem elke ochtend een douche.
fridge | de koelkast | De melk staat in de koelkast.
sleep | slapen | Ik slaap acht uur per nacht.
wake up | wakker worden | Ik word om half zeven wakker.
wash | afwassen; wassen | Was de afwas, alsjeblieft.
quiet | rustig | Mijn straat is heel rustig.
noisy | luidruchtig | De buren zijn 's nachts luidruchtig.
dirty | vies | De vloer is vies.
messy | rommelig | De kamer van mijn broer is altijd rommelig.
light | het licht | Doe het licht uit, alsjeblieft.
fan | de ventilator | Zet de ventilator aan. Het is warm.
TV | de tv | De tv staat in de woonkamer.
clock | de klok | De klok hangt aan de muur.
mirror | de spiegel | Er hangt een spiegel in de badkamer.
bathtub | het bad | Onze badkamer heeft een bad.
sink | de wastafel; de gootsteen | Was je handen in de wastafel.
towel | de handdoek | Mag ik een schone handdoek?
soap | de zeep | Was je handen met zeep.
pillow | het kussen | Ik heb een zacht kussen nodig.
blanket | de deken | Deze deken is warm.
curtain | het gordijn | Doe de gordijnen dicht, alsjeblieft.
carpet | het tapijt | De kat slaapt op het tapijt.
shelf | de plank | De boeken staan op de plank.
box | de doos | Doe het speelgoed in de doos.
trash can | de vuilnisbak | Gooi het in de vuilnisbak.
broom | de bezem | Veeg de vloer met een bezem.
yard | de tuin; het erf | De kinderen spelen in de tuin.
gate | het hek | Doe het hek dicht, alsjeblieft.
mailbox | de brievenbus | Kijk of er brieven in de brievenbus zitten.
upstairs | boven | Mijn kamer is boven.
downstairs | beneden | Het ontbijt staat beneden klaar.
inside | binnen | Laten we vandaag binnen blijven.
outside | buiten | Het regent buiten.
open | openmaken | Kun je de doos openmaken?
close | dichtdoen | Doe de deur dicht als je weggaat.
turn on | aanzetten | Zet de tv aan.
turn off | uitdoen; uitzetten | Doe de lichten uit voor het slapengaan.
live | wonen | Ik woon in Taichung.
sweep | vegen | Ik veeg elke dag de vloer.
build | bouwen | Ze gaan hier een nieuw huis bouwen.
stove | het fornuis | De pan staat op het fornuis.
hot water | het warme water | Er is vandaag geen warm water.
paint | verven | We gaan de muur blauw verven.
ceiling | het plafond | Er hangt een lamp aan het plafond.
corner | de hoek | Zet de plant in de hoek.
garage | de garage | De auto staat in de garage.
fence | het hek; de schutting | We hebben een wit hek.
chimney | de schoorsteen | Er komt rook uit de schoorsteen.
front door | de voordeur | Er staat iemand aan de voordeur.
back door | de achterdeur | De kat ging door de achterdeur naar buiten.
bunk bed | het stapelbed | Mijn broer slaapt boven in het stapelbed.
desk | het bureau | Ik maak mijn huiswerk aan mijn bureau.
bookshelf | de boekenkast | De boekenkast staat vol boeken.
wardrobe | de kledingkast | Mijn kleren liggen in de kledingkast.
drawer | de la | De schaar ligt in de la.
pool | het zwembad | Het huis heeft een zwembad.
lawn | het gazon; het grasveld | Papa maait het gras.
tree | de boom | Er staat een grote boom in de tuin.
flower | de bloem | Mijn moeder kweekt bloemen in de tuin.
brick | de baksteen | Het huis is van baksteen gemaakt.
building | het gebouw | Mijn gebouw heeft twaalf verdiepingen.
first floor | de begane grond | De keuken is op de begane grond.
address | het adres | Wat is je adres?
move | verhuizen | We gaan volgende maand verhuizen.
visit | op bezoek komen | Kom op bezoek in mijn nieuwe huis.
guest | de gast | We hebben vanavond een gast.
village | het dorp | Mijn grootouders wonen in een klein dorp.
city | de stad | Ik woon in een grote stad.
farmhouse | de boerderij | Ze wonen in een oude boerderij.
cabin | de blokhut | We verbleven in een blokhut in de bergen.
hut | de hut | Er staat een kleine hut bij de rivier.
castle | het kasteel | De koning woonde in een kasteel.
doghouse | het hondenhok | Onze hond slaapt in een hondenhok.
light switch | de lichtschakelaar | De lichtschakelaar zit bij de deur.
flowerpot | de bloempot | Ik zet een bloempot op het balkon.
`,
  phrases: `
Where do you live? | Waar woon je?
I live with my parents. | Ik woon bij mijn ouders.
Make yourself at home. | Doe alsof je thuis bent.
I live in an apartment. | Ik woon in een appartement.
My house is near the station. | Mijn huis is vlak bij het station.
Come in, please. | Kom binnen, alsjeblieft.
Welcome to my home. | Welkom in mijn huis.
Please sit down. | Ga zitten, alsjeblieft.
This is my room. | Dit is mijn kamer.
The kitchen is over there. | De keuken is daar.
Where is the bathroom? | Waar is de wc?
The bathroom is upstairs. | De badkamer is boven.
My bedroom is small. | Mijn slaapkamer is klein.
The living room is big. | De woonkamer is groot.
We have two bedrooms. | We hebben twee slaapkamers.
I share a room with my brother. | Ik deel een kamer met mijn broer.
Close the door, please. | Doe de deur dicht, alsjeblieft.
Open the window. | Doe het raam open.
Turn on the light. | Doe het licht aan.
Turn off the light. | Doe het licht uit.
It's dark in here. | Het is donker hier.
It's hot in here. | Het is warm hier.
Can you turn on the air conditioner? | Kun je de airco aanzetten?
Lock the door when you go out. | Doe de deur op slot als je weggaat.
I forgot my key. | Ik ben mijn sleutel vergeten.
Who is at the door? | Wie staat er aan de deur?
Someone is knocking. | Er wordt geklopt.
Please ring the bell. | Bel even aan, alsjeblieft.
My apartment is on the fifth floor. | Mijn appartement is op de vijfde verdieping.
Is there an elevator? | Is er een lift?
Take the stairs. | Neem de trap.
I clean my room every Sunday. | Ik maak elke zondag mijn kamer schoon.
Make your bed. | Maak je bed op.
Your room is messy. | Je kamer is rommelig.
Clean up your room. | Ruim je kamer op.
Take out the trash. | Breng het vuilnis buiten.
Where do I put this? | Waar moet ik dit neerzetten?
Put it on the table. | Zet het op tafel.
The house is quiet. | Het is stil in huis.
My neighbors are nice. | Mijn buren zijn aardig.
The neighbors are noisy. | De buren maken veel lawaai.
I like my home. | Ik vind mijn huis fijn.
There is a garden behind the house. | Er is een tuin achter het huis.
We have a small balcony. | We hebben een klein balkon.
I hang my clothes on the balcony. | Ik hang mijn kleren op het balkon.
The rent is expensive. | De huur is duur.
How much is the rent? | Hoeveel is de huur?
I pay rent every month. | Ik betaal elke maand huur.
I want to move. | Ik wil verhuizen.
We moved last year. | We zijn vorig jaar verhuisd.
I'm looking for a new apartment. | Ik zoek een nieuw appartement.
Is the apartment big? | Is het appartement groot?
It has a nice view. | Het heeft een mooi uitzicht.
It's close to my office. | Het is dicht bij mijn kantoor.
It's far from the city. | Het is ver van de stad.
Is it furnished? | Is het gemeubileerd?
Can I see the room? | Mag ik de kamer zien?
When can I move in? | Wanneer kan ik erin?
The water is not hot. | Het water is niet warm.
The toilet is broken. | De wc is kapot.
The light doesn't work. | Het licht doet het niet.
The sink is leaking. | De gootsteen lekt.
Call the landlord. | Bel de verhuurder.
I need to fix the door. | Ik moet de deur repareren.
Watch your step. | Kijk uit waar je loopt.
Take off your shoes at the door. | Doe je schoenen uit bij de deur.
Here are some slippers. | Hier zijn pantoffels.
Would you like something to drink? | Wil je iets drinken?
Dinner is in the kitchen. | Het eten staat in de keuken.
I'm going to bed. | Ik ga naar bed.
Good night. Sleep well. | Welterusten. Slaap lekker.
I'm home! | Ik ben thuis!
Welcome back! | Welkom terug!
What time do you get home? | Hoe laat ben je thuis?
I'll be home late tonight. | Ik ben vanavond laat thuis.
Is anyone home? | Is er iemand thuis?
Nobody is home. | Er is niemand thuis.
I stay home on weekends. | In het weekend blijf ik thuis.
Our house has a red roof. | Ons huis heeft een rood dak.
The house is old. | Het huis is oud.
The building is new. | Het gebouw is nieuw.
My cat sleeps on the sofa. | Mijn kat slaapt op de bank.
Don't run in the house. | Niet rennen in huis.
Please be quiet. The baby is sleeping. | Stil alsjeblieft. De baby slaapt.
Can I use your bathroom? | Mag ik even van je wc gebruikmaken?
The towels are in the closet. | De handdoeken liggen in de kast.
Shut the window. It's raining. | Doe het raam dicht. Het regent.
The floor is wet. | De vloer is nat.
I'm painting my room blue. | Ik verf mijn kamer blauw.
I love my cozy room. | Ik ben dol op mijn gezellige kamer.
My house has a garage. | Mijn huis heeft een garage.
The mail is in the mailbox. | De post zit in de brievenbus.
Where's the light switch? | Waar is de lichtschakelaar?
The heater is on. | De verwarming staat aan.
My home is my favorite place. | Mijn huis is mijn favoriete plek.
See you at my place. | Tot bij mij thuis.
Do you live alone? | Woon je alleen?
How many rooms does your house have? | Hoeveel kamers heeft je huis?
My room has a big window. | Mijn kamer heeft een groot raam.
We have a small yard. | We hebben een kleine tuin.
They're renovating downstairs. | Ze zijn beneden aan het verbouwen.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("housing", {
  words: `
landlord | de verhuurder | Ik moet de verhuurder bellen over het lek.
lease | het huurcontract | Ik heb een huurcontract voor een jaar getekend.
utilities | de vaste lasten (gas, water, licht) | Zijn gas, water en licht bij de huur inbegrepen?
furnished | gemeubileerd | We zoeken een gemeubileerd appartement.
move in | erin trekken | Wanneer kan ik erin trekken?
deposit | de borg | De borg is twee maanden huur.
tenant | de huurder | De huurder betaalt elke eerste van de maand de huur.
roommate | de huisgenoot | Mijn huisgenoot komt uit Japan.
studio | de studio | Ik huur een studio dicht bij de campus.
balcony | het balkon | We drogen onze kleren op het balkon.
elevator | de lift | De lift is buiten gebruik.
basement | de kelder | We bewaren onze fietsen in de kelder.
storage | de bergruimte | Dit appartement heeft weinig bergruimte.
appliance | het huishoudelijk apparaat | De keuken heeft nieuwe apparaten.
air conditioner | de airco | De airco maakt een raar geluid.
heater | de verwarming | Zet de verwarming aan. Het vriest.
plumber | de loodgieter | We hebben een loodgieter gebeld om de leiding te repareren.
repair | repareren | De verhuurder repareert volgende week de deur.
maintenance | het onderhoud | Onderhoud van het gebouw is bij de kosten inbegrepen.
leak | het lek | Er zit een lek in het plafond.
cockroach | de kakkerlak | Ik zag een kakkerlak in de keuken!
garbage | het afval; het vuilnis | De vuilniswagen komt om acht uur.
recycling | het gescheiden afval | Gescheiden afval wordt op dinsdag en vrijdag opgehaald.
security guard | de bewaker | De bewaker neemt onze pakketjes aan.
neighborhood | de buurt | Het is een veilige buurt met veel parken.
convenient | handig; gunstig | De ligging is heel gunstig.
spacious | ruim | De woonkamer is licht en ruim.
cozy | gezellig | Het is een klein maar gezellig appartement.
decorate | inrichten; versieren | We hebben de kamer met planten ingericht.
move out | verhuizen; eruit gaan | Ik moet er eind van de maand uit.
real estate agent | de makelaar | De makelaar liet ons drie appartementen zien.
view | het uitzicht | Het appartement heeft een prachtig uitzicht op de rivier.
pest | het ongedierte | We hebben ongediertebestrijding nodig. Er zijn overal mieren.
internet | het internet | Is internet bij de huur inbegrepen?
rental | de huurwoning | We zoeken een huurwoning bij de metro.
utility bill | de energierekening | De energierekening is deze maand gestegen.
electricity | de elektriciteit | Elektriciteit is duur in de zomer.
gas | het gas | We koken op gas.
plumbing | het leidingwerk | Het leidingwerk in dit oude gebouw is slecht.
wiring | de bedrading | De bedrading moet vervangen worden.
mold | de schimmel | Er zit schimmel in de badkamer.
humid | vochtig | Taipei is erg vochtig in de zomer.
dehumidifier | de luchtontvochtiger | We laten elke dag de luchtontvochtiger draaien.
lock | het slot | Vervang het slot als je erin trekt.
doorbell | de deurbel | De deurbel is kapot.
intercom | de intercom | Druk op de intercom om de bewaker te roepen.
parking space | de parkeerplaats | Hoort er een parkeerplaats bij het appartement?
management fee | de servicekosten | De servicekosten zijn 2.000 dollar per maand.
renovation | de verbouwing | De verbouwing duurde drie maanden.
furniture | de meubels | We moeten meubels kopen.
layout | de indeling | Ik vind de indeling van dit appartement fijn.
square meters | de vierkante meter | Het appartement is zestig vierkante meter.
facing south | op het zuiden | De woonkamer ligt op het zuiden.
sunlight | het zonlicht | De slaapkamer krijgt veel zonlicht.
soundproof | geluiddicht | De muren zijn niet geluiddicht.
renew | verlengen | Ik wil mijn huurcontract verlengen.
notice | de opzegtermijn | Geef de verhuurder een maand opzegtermijn.
inspection | de inspectie | We hebben vóór het tekenen een inspectie gedaan.
share a flat | een appartement delen | Ik deel een appartement met twee vrienden.
hallway | de gang | Laat geen schoenen in de gang staan.
built-in | ingebouwd | De slaapkamer heeft ingebouwde kasten.
tidy | netjes | Houd je kamer netjes.
dust | het stof | Er ligt overal stof.
vacuum | stofzuigen | Ik zuig elk weekend het tapijt.
laundry room | de wasruimte | De wasruimte is op het dak.
wear and tear | de normale slijtage | Normale slijtage is niet de schuld van de huurder.
attic | de zolder | We bewaren oude dozen op zolder.
porch | de veranda | Ze zaten 's avonds op de veranda.
patio | het terras | We aten op het terras.
terrace | het terras | Het appartement heeft een groot terras.
rooftop | het dak | Er is een tuin op het dak.
townhouse | het rijtjeshuis | Ze kochten een rijtjeshuis met drie verdiepingen.
duplex | de maisonnette | We wonen in een maisonnette met een trap binnen.
dormitory | het studentenhuis | Eerstejaars wonen in het studentenhuis.
commute | het woon-werkverkeer | Mijn reistijd naar het werk is maar vijftien minuten.
landlady | de hospita; de verhuurster | De verhuurster woont beneden.
contract | het contract | Lees het contract voordat je tekent.
tenancy | de huurperiode | De huurperiode eindigt in juni.
move-in date | de ingangsdatum | Wat is de ingangsdatum?
rent increase | de huurverhoging | De verhuurder kondigde een huurverhoging aan.
pet-friendly | huisdiervriendelijk | We hebben een huisdiervriendelijk appartement nodig.
noise complaint | de geluidsklacht | De buren hebben een geluidsklacht ingediend.
housewarming | het housewarmingfeest | We geven zaterdag een housewarmingfeest.
spare room | de logeerkamer | Je kunt in de logeerkamer slapen.
guest room | de gastenkamer | De gastenkamer heeft een eigen badkamer.
closet space | de kastruimte | Er is niet genoeg kastruimte.
walk-in closet | de inloopkast | De slaapkamer heeft een inloopkast.
skylight | het dakraam | Het dakraam laat veel zonlicht binnen.
tiles | de tegels | De badkamertegels zijn gebarsten.
wallpaper | het behang | We kozen blauw behang voor de slaapkamer.
ceiling fan | de plafondventilator | De plafondventilator houdt de kamer koel.
water pressure | de waterdruk | De waterdruk in de douche is zwak.
fuse box | de meterkast; de stoppenkast | De meterkast zit naast de voordeur.
thermostat | de thermostaat | Zet de thermostaat 's nachts lager.
burglar | de inbreker | Een inbreker heeft ingebroken bij de buren.
alarm system | het alarmsysteem | We hebben een alarmsysteem laten installeren.
fire escape | de brandtrap | Het gebouw heeft achter een brandtrap.
community | de gemeenschap | Het is een vriendelijke gemeenschap.
suburban | in een buitenwijk | Ze zijn naar een buitenwijk verhuisd.
rural | landelijk | Landelijke huizen zijn veel goedkoper.
home sweet home | oost west, thuis best | Oost west, thuis best! Ik heb mijn bed gemist.
make yourself at home | doe alsof je thuis bent | Kom binnen en doe alsof je thuis bent.
on the house | van het huis | De drankjes zijn van het huis.
hit the roof | ontploffen (van woede) | Papa ontplofte toen hij de rommel zag.
hit the sack | gaan pitten | Ik ben moe. Tijd om te gaan pitten.
under one roof | onder één dak | Drie generaties wonen onder één dak.
get on like a house on fire | het meteen goed met elkaar kunnen vinden | Mijn huisgenoot en ik kunnen het heel goed met elkaar vinden.
safe as houses | zo veilig als een bank | Je geld is hier zo veilig als een bank.
through the roof | de pan uit rijzen | De huren rijzen de pan uit.
a roof over your head | een dak boven je hoofd | Wees dankbaar dat je een dak boven je hoofd hebt.
open house | de open dag; de bezichtigingsdag | Zondag is er een open huis.
bring the house down | de zaal plat krijgen | Haar lied krijgt de zaal plat.
moving day | de verhuisdag | Een verhuisdag is altijd stressvol.
house-proud | trots op zijn huis; netjes | Mijn tante is erg trots op haar huis.
homebody | de huismus | In het weekend ben ik een huismus.
`,
  phrases: `
Is the apartment close to public transportation? | Ligt het appartement dicht bij het openbaar vervoer?
The sink is leaking. Could you send someone to fix it? | De gootsteen lekt. Kunt u iemand sturen om het te repareren?
Are pets allowed? | Zijn huisdieren toegestaan?
I'm looking for a two-bedroom apartment near the MRT. | Ik zoek een appartement met twee slaapkamers bij de metro.
What's included in the rent? | Wat is er bij de huur inbegrepen?
Are utilities included? | Zijn gas, water en licht inbegrepen?
How much is the deposit? | Hoeveel is de borg?
The deposit is two months' rent. | De borg is twee maanden huur.
How long is the lease? | Hoe lang loopt het huurcontract?
It's a one-year lease. | Het is een huurcontract voor een jaar.
Can I break the lease early? | Kan ik het huurcontract voortijdig opzeggen?
Is there a management fee? | Zijn er servicekosten?
Is there parking available? | Is er parkeergelegenheid?
How old is the building? | Hoe oud is het gebouw?
Which way does the apartment face? | Op welke kant ligt het appartement?
Does it get a lot of natural light? | Komt er veel daglicht binnen?
The apartment gets very humid in spring. | Het appartement wordt in de lente erg vochtig.
We need a dehumidifier. | We hebben een luchtontvochtiger nodig.
There's mold on the bathroom ceiling. | Er zit schimmel op het plafond van de badkamer.
The walls are paper-thin. | De muren zijn flinterdun.
I can hear my neighbors talking. | Ik hoor mijn buren praten.
The upstairs neighbors are always stomping around. | De bovenburen stampen altijd rond.
I've complained to the building manager. | Ik heb geklaagd bij de beheerder van het gebouw.
The landlord hasn't fixed the leak yet. | De verhuurder heeft het lek nog niet gerepareerd.
I've been waiting a week for a repair. | Ik wacht al een week op een reparatie.
Who's responsible for repairs? | Wie is verantwoordelijk voor reparaties?
The water heater broke down again. | De boiler is weer kapot.
We had a power outage last night. | We hadden gisteravond een stroomstoring.
The pipes are clogged. | De leidingen zijn verstopt.
We need to call a plumber. | We moeten een loodgieter bellen.
I'm thinking of renovating the kitchen. | Ik denk erover de keuken te verbouwen.
Renovations always take longer than expected. | Verbouwingen duren altijd langer dan verwacht.
We're repainting the living room this weekend. | We schilderen dit weekend de woonkamer opnieuw.
We're moving out at the end of the month. | We verhuizen eind van de maand.
Have you hired a moving company? | Heb je een verhuisbedrijf ingehuurd?
Packing is the worst part of moving. | Inpakken is het ergste van verhuizen.
Label the boxes by room. | Label de dozen per kamer.
I need to change my address. | Ik moet mijn adres laten wijzigen.
I'm saving up for a down payment. | Ik spaar voor een aanbetaling.
Housing prices here are insane. | De huizenprijzen hier zijn waanzinnig.
Buying a home is out of reach for many young people. | Een huis kopen is voor veel jongeren onbereikbaar.
Renting gives you more flexibility. | Huren geeft je meer flexibiliteit.
We're thinking of buying instead of renting. | We denken erover te kopen in plaats van te huren.
The mortgage takes up half my salary. | De hypotheek kost de helft van mijn salaris.
We split the rent three ways. | We delen de huur door drieën.
I'm looking for a roommate. | Ik zoek een huisgenoot.
We take turns cleaning the bathroom. | We maken om de beurt de badkamer schoon.
Can we set some house rules? | Kunnen we wat huisregels afspreken?
Please keep the noise down after ten. | Graag geen lawaai meer na tienen.
Could you please not leave dishes in the sink? | Wil je alsjeblieft geen vaat in de gootsteen laten staan?
The commute from here is only twenty minutes. | Vanaf hier is het maar twintig minuten reizen.
It's in a quiet residential area. | Het ligt in een rustige woonwijk.
The neighborhood has everything you need. | De buurt heeft alles wat je nodig hebt.
There's a convenience store downstairs. | Er zit een buurtwinkel beneden.
It's within walking distance of the park. | Het park is op loopafstand.
The area is a bit run-down. | De buurt is een beetje vervallen.
The neighborhood is up and coming. | De buurt is in opkomst.
Is the area safe at night? | Is de buurt 's nachts veilig?
The building has 24-hour security. | Het gebouw heeft 24 uur per dag beveiliging.
Packages are left at the front desk. | Pakketjes worden bij de receptie afgegeven.
Garbage collection is at eight p.m. | Het afval wordt om acht uur 's avonds opgehaald.
Don't forget to separate the recycling. | Vergeet niet het afval te scheiden.
The elevator is out of order. | De lift is buiten gebruik.
The building is undergoing maintenance. | Er wordt onderhoud aan het gebouw gepleegd.
I'd like a place with a bit more space. | Ik wil graag een woning met wat meer ruimte.
A studio is enough for me. | Een studio is genoeg voor mij.
The layout is a bit awkward. | De indeling is een beetje onhandig.
The kitchen is too small to cook properly. | De keuken is te klein om echt te koken.
I love the open-plan living area. | Ik ben dol op de open woonruimte.
We converted the spare room into an office. | We hebben de logeerkamer tot kantoor omgebouwd.
There isn't enough storage space. | Er is niet genoeg bergruimte.
We need to declutter before we move. | We moeten opruimen voordat we verhuizen.
Let's rearrange the furniture. | Laten we de meubels anders neerzetten.
The sofa won't fit through the door. | De bank past niet door de deur.
Measure the space before you buy furniture. | Meet de ruimte op voordat je meubels koopt.
I'm going to put up some shelves. | Ik ga wat planken ophangen.
Can I hang pictures on the walls? | Mag ik schilderijen aan de muur hangen?
The landlord said no nails in the walls. | De verhuurder zei: geen spijkers in de muren.
I'm house-sitting for a friend. | Ik pas op het huis van een vriend.
Could you water my plants while I'm away? | Kun je mijn planten water geven als ik weg ben?
I'll leave a spare key with my neighbor. | Ik laat een reservesleutel bij mijn buren achter.
I locked myself out. | Ik heb mezelf buitengesloten.
We need to call a locksmith. | We moeten een slotenmaker bellen.
The smoke alarm keeps beeping. | De rookmelder blijft piepen.
I think the battery is low. | Ik denk dat de batterij bijna leeg is.
Our electricity bill was really high this month. | Onze stroomrekening was deze maand erg hoog.
Let's keep the air conditioning at 26 degrees. | Laten we de airco op 26 graden houden.
The house is freezing in winter. | Het huis is ijskoud in de winter.
There's no insulation. | Er is geen isolatie.
I'm having a housewarming party on Saturday. | Ik geef zaterdag een housewarmingfeest.
Feel free to drop by anytime. | Kom gerust een keer langs.
Sorry about the mess. | Sorry voor de rommel.
I just moved in, so it's still a bit empty. | Ik woon er net, dus het is nog een beetje leeg.
It already feels like home. | Het voelt nu al als thuis.
I grew up in this house. | Ik ben in dit huis opgegroeid.
My parents still live in my hometown. | Mijn ouders wonen nog in mijn geboorteplaats.
I'd love to live by the sea one day. | Ik zou ooit graag aan zee wonen.
There's no place like home. | Oost west, thuis best.
Could I see the apartment again before I decide? | Kan ik het appartement nog een keer zien voordat ik beslis?
The previous tenant left a lot of furniture behind. | De vorige huurder heeft veel meubels achtergelaten.
`,
});

// ---------- 高級 Advanced ----------
addDutch("housing", {
  words: `
mortgage | de hypotheek | We hebben een hypotheek van dertig jaar afgesloten.
down payment | de aanbetaling | Sparen voor een aanbetaling duurt jaren.
renovate | verbouwen; renoveren | Ze willen het oude huis renoveren.
gentrification | de gentrificatie | Gentrificatie heeft de huren in deze buurt opgedreven.
affordable | betaalbaar | Er is een tekort aan betaalbare woningen.
zoning | het bestemmingsplan | Bestemmingsplannen beperken hoe hoog gebouwen mogen zijn.
property | het vastgoed; het onroerend goed | Ze bezitten vastgoed in Taipei en Kaohsiung.
homeowner | de huiseigenaar | Huiseigenaren moeten elk jaar onroerendezaakbelasting betalen.
appraisal | de taxatie | De bank liet het huis taxeren.
listing | de advertentie (woning) | Ik zag de advertentie vanochtend online.
floor plan | de plattegrond | De plattegrond is open en praktisch.
interest rate | de rente | Stijgende rentes maken hypotheken duurder.
foreclosure | de executieverkoop | Het gezin verloor hun huis door een executieverkoop.
eviction | de huisuitzetting | De huurders worden met uitzetting bedreigd.
rent control | de huurregulering | Economen zijn het oneens over huurregulering.
housing bubble | de huizenbubbel | Velen vrezen dat er een huizenbubbel ontstaat.
urban sprawl | de stadsuitbreiding; de verrommeling | Ongecontroleerde stadsuitbreiding maakt mensen afhankelijker van de auto.
social housing | de sociale huurwoningen | De stad wil meer sociale huurwoningen bouwen.
homelessness | de dakloosheid | Dakloosheid is in grote steden sterk gestegen.
sublet | onderverhuren | Ik ga mijn kamer deze zomer onderverhuren.
amenities | de voorzieningen | Het gebouw heeft voorzieningen zoals een sportschool en een zwembad.
ventilation | de ventilatie | Slechte ventilatie kan schimmel veroorzaken.
insulation | de isolatie | Goede isolatie verlaagt de energierekening.
feng shui | de feng shui | Ze zetten de meubels anders neer voor betere feng shui.
curb appeal | de uitstraling van de gevel | Een verse verflaag kan de uitstraling van een huis verbeteren.
fixer-upper | de opknapper | We kochten een opknapper en deden het werk zelf.
downsize | kleiner gaan wonen | Toen de kinderen het huis uit waren, gingen ze kleiner wonen.
suburb | de buitenwijk | Veel gezinnen verhuizen naar de buitenwijken voor meer ruimte.
high-rise | de hoogbouw; de woontoren | Ze wonen op de dertigste verdieping van een woontoren.
condominium | het appartementsgebouw (koop) | Het appartementencomplex heeft strenge regels voor huisdieren.
co-living | het co-living | Co-living is populair bij jonge professionals.
smart home | het slimme huis | Ons slimme huis bedient de lampen en sloten.
title deed | de eigendomsakte | Bewaar de eigendomsakte op een veilige plek.
real estate | het vastgoed | Vastgoed is een populaire belegging in Taiwan.
speculation | de speculatie | Speculatie drijft de huizenprijzen op.
vacancy rate | de leegstand | De leegstand in nieuwe gebouwen is hoog.
housing affordability | de betaalbaarheid van woningen | De betaalbaarheid van woningen is een belangrijk verkiezingsthema.
price-to-income ratio | de verhouding tussen huizenprijs en inkomen | De verhouding tussen huizenprijs en inkomen in Taipei is een van de hoogste ter wereld.
home equity | de overwaarde | Ze leenden tegen de overwaarde van hun huis.
refinance | oversluiten | We hebben de hypotheek overgesloten voor een lagere rente.
collateral | het onderpand | Het huis dient als onderpand voor de lening.
closing costs | de kosten koper | Vergeet de kosten koper niet in je budget.
escrow | de derdenrekening | De aanbetaling staat op een derdenrekening.
property tax | de onroerendezaakbelasting | De onroerendezaakbelasting stijgt met de getaxeerde waarde.
urban renewal | de stadsvernieuwing | Het stadsvernieuwingsproject vervangt oude appartementen.
redevelopment | de herontwikkeling | De herontwikkeling van de oude markt begint volgend jaar.
seismic retrofit | de aardbevingsbestendige versterking | Oude gebouwen moeten aardbevingsbestendig worden versterkt.
building code | het bouwbesluit | Het bouwbesluit eist nooduitgangen.
density | de dichtheid | Woningbouw met een hoge dichtheid bespaart grond.
mixed-use | met gemengde functies | Het project met gemengde functies heeft winkels en appartementen.
green building | het duurzame gebouw | Het kantoor is een gecertificeerd duurzaam gebouw.
energy-efficient | energiezuinig | Energiezuinige ramen verlagen de stookkosten.
solar panels | de zonnepanelen | We hebben zonnepanelen op het dak gelegd.
homeowners association | de Vereniging van Eigenaren (VvE) | De VvE heeft de reparaties goedgekeurd.
communal | gemeenschappelijk | Het gebouw heeft een gemeenschappelijke tuin.
bylaws | het huishoudelijk reglement | Het reglement van het gebouw verbiedt kortetermijnverhuur.
short-term rental | de kortetermijnverhuur | Kortetermijnverhuur is in veel steden illegaal.
displacement | de verdringing | Gentrificatie leidt vaak tot verdringing.
squatter | de kraker | Krakers trokken in het lege gebouw.
rent burden | de huurlast | Jonge huurders hebben een zware huurlast.
homeownership | het eigenwoningbezit | Het eigenwoningbezit onder jongeren daalt.
tiny house | het tiny house | Ze bouwden een tiny house in de bergen.
eminent domain | de onteigening | De stad gebruikte onteigening om de weg aan te leggen.
appreciate | in waarde stijgen | Vastgoed in deze buurt zal in waarde stijgen.
depreciate | in waarde dalen | Auto's dalen in waarde, maar grond meestal niet.
aging building | het verouderde gebouw | Veel verouderde gebouwen hebben geen lift.
freehold | het volle eigendom | Ze hebben het gebouw in vol eigendom.
leasehold | de erfpacht | Het appartement staat op erfpacht, nog 90 jaar.
gated community | de afgesloten woonwijk | Ze wonen in een afgesloten woonwijk met bewakers.
slum | de sloppenwijk | Wereldwijd wonen miljoenen mensen in sloppenwijken.
informal settlement | de informele nederzetting | Informele nederzettingen hebben vaak geen schoon water.
overcrowding | de overbewoning | Overbewoning komt veel voor in goedkope huurwoningen.
public housing | de sociale woningbouw | De stad wil meer sociale woningbouw.
rental yield | het huurrendement | Het huurrendement is hier erg laag.
buy-to-let | het kopen om te verhuren | Beleggers die kochten om te verhuren dreven de prijzen op.
first-time buyer | de starter | Starters kunnen een lagere rente krijgen.
bidding war | de bieding; het overbieden | Het huis leidde tot een biedingsoorlog.
asking price | de vraagprijs | Ze betaalden meer dan de vraagprijs.
valuation | de taxatiewaarde | De taxatiewaarde van de bank was lager dan verwacht.
pre-sale | de verkoop op tekening | Appartementen op tekening worden verkocht voordat ze gebouwd zijn.
developer | de projectontwikkelaar | De projectontwikkelaar ging halverwege failliet.
contractor | de aannemer | De aannemer was op tijd klaar.
structural | constructief | De inspectie vond constructieve schade.
load-bearing wall | de dragende muur | Je kunt een dragende muur niet weghalen.
dampness | het vocht | Vocht heeft de muren beschadigd.
subsidence | de verzakking | Het huis scheurt door verzakking.
termite | de termiet | Termieten hebben het houten frame opgevreten.
asbestos | het asbest | Oudere gebouwen kunnen asbest bevatten.
retrofit | de verduurzaming; de aanpassing | Het gebouw moet energetisch worden aangepast.
passive house | het passiefhuis | Een passiefhuis heeft heel weinig verwarming nodig.
heritage building | het rijksmonument | Het monumentale gebouw mag niet worden gesloopt.
preservation | het behoud | Erfgoedgroepen vochten voor het behoud van de oude straat.
urban planning | de stedenbouw | Goede stedenbouw maakt steden leefbaar.
infill | de inbreiding | Inbreiding benut lege kavels in de stad.
walkability | de beloopbaarheid | De beloopbaarheid van de wijk trekt jonge gezinnen.
commuter belt | de forensengordel | De prijzen stijgen in de forensengordel.
housing shortage | de woningnood | De woningnood drijft de huren op.
empty nest | het lege nest | Ze gingen kleiner wonen toen het nest leeg was.
multigenerational | meergeneratie- | Meergeneratiewoningen komen hier veel voor.
aging in place | langer thuis wonen | Langer thuis wonen vraagt om toegankelijke woningen.
put your house in order | orde op zaken stellen | Stel eerst orde op zaken voordat je anderen veroordeelt.
skeletons in the closet | lijken in de kast | Elke familie heeft lijken in de kast.
the elephant in the room | de olifant in de kamer | De huur is de olifant in de kamer.
a house of cards | een kaartenhuis | Hun bedrijf is een kaartenhuis.
get your foot in the door | een voet tussen de deur krijgen | Een stage helpt je een voet tussen de deur te krijgen.
climb the property ladder | de woningladder opklimmen | Jongeren hebben moeite de woningladder op te klimmen.
come home to roost | als een boemerang terugkomen | Leugens komen altijd als een boemerang terug.
eat someone out of house and home | iemand de oren van het hoofd eten | Tieners eten je de oren van het hoofd.
paper over the cracks | de scheuren toedekken | Nieuwe verf dekt de scheuren alleen maar toe.
drive me up the wall | me gek maken | De luidruchtige buren maken me gek.
behind closed doors | achter gesloten deuren | De deal werd achter gesloten deuren gesloten.
safe haven | de veilige haven | Thuis zou een veilige haven moeten zijn.
a man's home is his castle | mijn huis is mijn kasteel | Mijn huis is mijn kasteel, dus klop eerst.
priced out | weggeprijsd | Veel gezinnen worden uit de stad weggeprijsd.
raise the roof | het dak eraf laten gaan | Laten we het dak eraf laten gaan voor de band!
`,
  phrases: `
Property prices have skyrocketed in recent years. | De huizenprijzen zijn de afgelopen jaren omhooggeschoten.
We're weighing the pros and cons of renting versus buying. | We wegen de voor- en nadelen van huren tegenover kopen af.
Location is everything when it comes to real estate. | Bij vastgoed draait alles om de locatie.
Soaring property prices have priced many young people out of the market. | Door de stijgende huizenprijzen zijn veel jongeren van de markt geprijsd.
Housing affordability has become a major political issue. | De betaalbaarheid van woningen is een groot politiek thema geworden.
Speculators are driving up prices. | Speculanten drijven de prijzen op.
Many apartments sit empty as investments. | Veel appartementen staan leeg als belegging.
A vacancy tax could free up housing stock. | Een leegstandsbelasting kan woningen vrijmaken.
Social housing is in desperately short supply. | Er is een nijpend tekort aan sociale huurwoningen.
The waiting list for public housing is years long. | De wachtlijst voor een sociale huurwoning is jaren lang.
Rent control protects tenants but may discourage new construction. | Huurregulering beschermt huurders, maar kan nieuwbouw ontmoedigen.
Tenants' rights are poorly enforced. | Huurdersrechten worden slecht gehandhaafd.
Landlords sometimes withhold deposits unfairly. | Verhuurders houden de borg soms onterecht in.
Make sure everything is spelled out in the lease. | Zorg dat alles duidelijk in het huurcontract staat.
Document any existing damage before you move in. | Leg bestaande schade vast voordat je erin trekt.
Read the fine print before you sign anything. | Lees de kleine lettertjes voordat je iets tekent.
The contract has a clause about early termination. | Het contract heeft een clausule over voortijdige beëindiging.
Gentrification is pushing out long-time residents. | Gentrificatie verdrijft bewoners die er al lang wonen.
Old neighborhoods are losing their character. | Oude buurten verliezen hun karakter.
Urban renewal projects often divide communities. | Stadsvernieuwingsprojecten verdelen vaak gemeenschappen.
Many older buildings aren't up to earthquake standards. | Veel oudere gebouwen voldoen niet aan de aardbevingsnormen.
The building needs a seismic retrofit. | Het gebouw moet aardbevingsbestendig worden versterkt.
Residents can't agree on whether to rebuild. | De bewoners worden het niet eens over herbouw.
The homeowners' association meets once a month. | De VvE vergadert één keer per maand.
The management committee is notoriously slow to act. | Het beheerscomité staat erom bekend traag te handelen.
Our maintenance fees went up again. | Onze servicekosten zijn weer gestegen.
We're weighing the pros and cons of buying. | We wegen de voor- en nadelen van kopen af.
Property is often seen as a safe investment. | Vastgoed wordt vaak gezien als een veilige belegging.
Interest rate hikes have cooled the market. | Renteverhogingen hebben de markt afgekoeld.
Prices may correct sharply if the bubble bursts. | De prijzen kunnen flink dalen als de bubbel barst.
We locked in a fixed-rate mortgage. | We hebben een hypotheek met vaste rente vastgelegd.
We're refinancing to lower our monthly payments. | We sluiten de hypotheek over om onze maandlasten te verlagen.
It'll take thirty years to pay off the mortgage. | Het duurt dertig jaar om de hypotheek af te lossen.
Owning a home comes with hidden costs. | Een eigen huis heeft verborgen kosten.
Maintenance can eat into your savings. | Onderhoud kan flink in je spaargeld happen.
I'd rather rent and invest the difference. | Ik huur liever en beleg het verschil.
Co-living spaces appeal to young professionals. | Co-livingruimtes spreken jonge professionals aan.
Shared housing helps cut costs, but privacy suffers. | Samenwonen scheelt kosten, maar de privacy lijdt eronder.
Remote work has changed what people want from a home. | Thuiswerken heeft veranderd wat mensen van een woning verwachten.
More people are moving out of the city center. | Steeds meer mensen verhuizen uit het stadscentrum.
Suburban sprawl increases car dependency. | Uitdijende buitenwijken maken mensen afhankelijker van de auto.
Dense, walkable neighborhoods are more sustainable. | Compacte, beloopbare wijken zijn duurzamer.
Mixed-use developments combine housing with shops and offices. | Projecten met gemengde functies combineren wonen met winkels en kantoren.
Green building standards are becoming mandatory. | Normen voor duurzaam bouwen worden verplicht.
Solar panels can significantly cut energy bills. | Zonnepanelen kunnen de energierekening flink verlagen.
Good insulation pays for itself over time. | Goede isolatie verdient zichzelf op termijn terug.
Passive design reduces the need for air conditioning. | Passief ontwerp vermindert de behoefte aan airco.
Smart home devices raise privacy concerns. | Slimme apparaten in huis roepen privacyzorgen op.
The design maximizes natural light and ventilation. | Het ontwerp haalt het maximale uit daglicht en ventilatie.
The floor plan makes efficient use of space. | De plattegrond maakt efficiënt gebruik van de ruimte.
The previous owners did a botched renovation. | De vorige eigenaren hebben de verbouwing verprutst.
The inspection revealed serious structural problems. | De inspectie bracht ernstige constructieve problemen aan het licht.
There's a water leak somewhere behind the wall. | Er zit ergens achter de muur een waterlek.
Damp is slowly damaging the foundations. | Vocht tast langzaam de fundering aan.
The contractor went way over budget. | De aannemer ging ver over het budget heen.
Always get several quotes before hiring a contractor. | Vraag altijd meerdere offertes aan voordat je een aannemer inhuurt.
We had a dispute with the developer over defects. | We hadden een geschil met de projectontwikkelaar over gebreken.
Pre-sale apartments carry certain risks. | Appartementen kopen op tekening brengt risico's met zich mee.
The handover was delayed by six months. | De oplevering liep zes maanden vertraging op.
We're downsizing now that the kids have moved out. | We gaan kleiner wonen nu de kinderen het huis uit zijn.
Many elderly people want to age in place. | Veel ouderen willen zo lang mogelijk thuis blijven wonen.
The house needs to be made more accessible. | Het huis moet toegankelijker worden gemaakt.
Multigenerational living is common here. | Wonen met meerdere generaties komt hier veel voor.
Living with in-laws requires a lot of compromise. | Samenwonen met je schoonfamilie vraagt veel compromissen.
Neighbors used to know each other much better. | Vroeger kenden buren elkaar veel beter.
High-rise living can feel isolating. | Wonen in een woontoren kan eenzaam voelen.
Community spaces help residents connect. | Gemeenschappelijke ruimtes helpen bewoners contact te leggen.
Noise disputes between neighbors can turn ugly. | Burenruzies over geluid kunnen hoog oplopen.
I try to keep on good terms with my neighbors. | Ik probeer op goede voet te blijven met mijn buren.
The view alone is worth the extra rent. | Alleen het uitzicht is de extra huur al waard.
It's a stone's throw from the river. | Het ligt op een steenworp afstand van de rivier.
It's conveniently located but noisy. | Het ligt gunstig, maar is lawaaiig.
Location matters more than square footage. | Locatie is belangrijker dan het aantal vierkante meters.
This area is prone to flooding. | Dit gebied is gevoelig voor overstromingen.
Rising sea levels threaten coastal housing. | De stijgende zeespiegel bedreigt woningen aan de kust.
Insurance premiums have skyrocketed in high-risk areas. | De verzekeringspremies zijn in risicogebieden omhooggeschoten.
The rental market is extremely tight right now. | De huurmarkt is op dit moment extreem krap.
Short-term rentals reduce the supply for locals. | Kortetermijnverhuur verkleint het aanbod voor bewoners.
The city is cracking down on illegal rooftop additions. | De stad treedt hard op tegen illegale opbouwen op daken.
Subdivided units are often unsafe. | Opgesplitste woningen zijn vaak onveilig.
Homelessness is a visible symptom of the housing crisis. | Dakloosheid is een zichtbaar symptoom van de wooncrisis.
A home is more than four walls and a roof. | Een thuis is meer dan vier muren en een dak.
Home is where you feel you belong. | Thuis is waar je voelt dat je erbij hoort.
We put a lot of thought into the interior design. | We hebben veel nagedacht over de inrichting.
Minimalist interiors are easier to keep tidy. | Minimalistische interieurs zijn makkelijker netjes te houden.
I'd like the place to feel warm rather than showy. | Ik wil dat het huis warm aanvoelt in plaats van opzichtig.
Every piece of furniture here has a story. | Elk meubelstuk hier heeft een verhaal.
We've made a lot of compromises on space. | We hebben veel ingeleverd op ruimte.
I've grown attached to this neighborhood. | Ik ben aan deze buurt gehecht geraakt.
Moving is one of life's most stressful events. | Verhuizen is een van de stressvolste gebeurtenissen in het leven.
It took months to feel settled. | Het duurde maanden voordat ik me thuis voelde.
We're in the process of selling our flat. | We zijn bezig ons appartement te verkopen.
The agent suggested staging the apartment before viewings. | De makelaar stelde voor het appartement vóór de bezichtigingen te stylen.
We had several offers within the first week. | We kregen binnen de eerste week meerdere biedingen.
The buyer pulled out at the last minute. | De koper haakte op het laatste moment af.
The sale fell through because of financing issues. | De verkoop ging niet door vanwege financieringsproblemen.
Closing costs added up to more than we expected. | De bijkomende kosten liepen hoger op dan we hadden verwacht.
Property taxes vary significantly by district. | De onroerendezaakbelasting verschilt sterk per district.
The old house has a charm that new builds can't match. | Het oude huis heeft een charme die nieuwbouw niet kan evenaren.
Zoning laws restrict what can be built where. | Bestemmingsplannen bepalen wat waar gebouwd mag worden.
`,
});
