// 荷蘭文對照（Nederlands）：爬山・登山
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
addDutch("hiking", {
  words: `
mountain | de berg | We hebben zondag een berg beklommen.
hill | de heuvel | Er ligt een kleine heuvel achter mijn huis.
hike | de wandeling; wandelen | Laten we dit weekend een wandeling maken.
hiker | de wandelaar | Het pad zat vol wandelaars.
trail | het pad; de wandelroute | Dit pad gaat naar de top.
path | het pad | Blijf op het pad.
climb | klimmen; beklimmen | Het duurt twee uur om de heuvel op te klimmen.
top | de top | Eindelijk hebben we de top bereikt!
peak | de bergtop | Die bergtop ligt onder de sneeuw.
view | het uitzicht | Het uitzicht hier is geweldig.
map | de kaart | Even op de kaart kijken.
backpack | de rugzak | Mijn rugzak is te zwaar.
water bottle | de waterfles | Vergeet je waterfles niet.
snack | het tussendoortje | Laten we stoppen voor een tussendoortje.
hat | de hoed | Draag een hoed in de zon.
sunscreen | de zonnebrandcrème | Smeer wat zonnebrandcrème op voordat we beginnen.
sunglasses | de zonnebril | Het is fel hierboven. Ik heb mijn zonnebril nodig.
jacket | de jas | Het is koud op de top, dus neem een jas mee.
raincoat | de regenjas | Ik heb voor de zekerheid een regenjas ingepakt.
hiking boots | de wandelschoenen | Mijn nieuwe wandelschoenen zitten heel lekker.
socks | de sokken | Neem een extra paar sokken mee.
rock | de rots; het rotsblok | Laten we op dat grote rotsblok gaan zitten.
tree | de boom | We rustten uit onder een grote boom.
forest | het bos | Het pad loopt door een stil bos.
river | de rivier | Onderweg staken we een rivier over.
stream | de beek | Het water in de beek is heel helder.
waterfall | de waterval | Laten we een foto maken bij de waterval.
lake | het meer | Er ligt een meer vlak bij de top.
bridge | de brug | De brug wiebelt een beetje.
sign | het bord; de wegwijzer | Op het bord staat nog twee kilometer tot de top.
stairs | de trappen | Er zijn zo veel trappen op dit pad!
uphill | bergop | Bergop lopen is zwaar werk.
downhill | bergaf | Loop langzaam als je bergaf gaat.
steep | steil | Dit stuk is heel steil.
flat | vlak | Het eerste deel van het pad is vlak.
easy | makkelijk | Dit is een makkelijk pad voor kinderen.
hard | moeilijk | Die berg is te moeilijk voor beginners.
tired | moe | Ik ben moe. Kunnen we even rusten?
rest | rusten | Laten we vijf minuten rusten.
sweat | het zweet | Ik zit onder het zweet.
thirsty | dorstig | Ik heb zo'n dorst.
hungry | hongerig | Van klimmen krijg ik honger.
lunch | de lunch | We lunchten op de top.
picnic | de picknick | Laten we picknicken bij het meer.
photo | de foto | Kun je een foto van ons maken?
flashlight | de zaklamp | Neem een zaklamp mee voor als het donker wordt.
weather | het weer | Kijk naar het weer voordat je gaat.
sunny | zonnig | Het is zonnig vandaag, perfect voor een wandeling.
cloudy | bewolkt | Het is bewolkt, dus we zien misschien niet veel.
rain | regenen | Het begon te regenen op de weg naar beneden.
windy | winderig | Het waait hard op de bergkam.
cold | koud | Het wordt koud op de top.
fog | de mist | De mist is zo dik dat ik het pad niet zie.
cloud | de wolk | We zijn boven de wolken!
sunrise | de zonsopgang | We vertrokken vroeg om de zonsopgang te zien.
sunset | de zonsondergang | Laten we voor zonsondergang beneden zijn.
bird | de vogel | Ik hoor vogels zingen.
bug | het insect; het beestje | In de zomer zijn er veel beestjes.
snake | de slang | Pas op! Er ligt een slang op het pad.
monkey | de aap | Geef de apen geen eten.
flower | de bloem | Kijk al die wilde bloemen!
leaf | het blad | Er viel een rood blad op mijn hoofd.
mud | de modder | Mijn schoenen zitten onder de modder.
muddy | modderig | Het pad is modderig na de regen.
slippery | glad | De rotsen zijn glad. Wees voorzichtig.
fall | vallen | Houd mijn hand vast zodat je niet valt.
careful | voorzichtig | Wees voorzichtig op de natte trappen.
safe | veilig | Is dit pad veilig voor kinderen?
danger | het gevaar | Gevaar! Niet voorbij dit bord gaan.
lost | verdwaald | Ik denk dat we verdwaald zijn.
follow | volgen | Volg de rode bordjes.
turn back | omkeren | Het wordt donker. Laten we omkeren.
start | beginnen; vertrekken | Hoe laat vertrekken we?
finish | afmaken; voltooien | We maakten de wandeling in vier uur.
parking lot | de parkeerplaats | Laten we afspreken op de parkeerplaats.
bus stop | de bushalte | De bushalte is vlak bij het begin van het pad.
toilet | de wc | Is er een wc op het pad?
bench | het bankje | Laten we even op dat bankje gaan zitten.
cabin | de berghut | We sliepen in een berghut.
guide | de gids | Onze gids kent hier elk pad.
group | de groep | Blijf bij de groep.
walk | lopen; wandelen | We hebben drie uur gelopen.
slow | langzaam | Laten we langzaam gaan en van het uitzicht genieten.
fast | snel | Je loopt te snel voor mij!
kilometer | de kilometer | Het pad is acht kilometer lang.
early | vroeg | Laten we vroeg vertrekken om de hitte te vermijden.
trash | het afval | Neem je afval mee.
plastic bag | de plastic zak | Doe je afval in deze plastic zak.
walking stick | de wandelstok | Een wandelstok helpt op de weg naar beneden.
knee | de knie | Mijn knie doet pijn als ik bergaf loop.
blister | de blaar | Ik heb een blaar op mijn voet.
first aid kit | de EHBO-doos | Neem altijd een EHBO-doos mee.
whistle | het fluitje | Blaas op het fluitje als je hulp nodig hebt.
help | help | Help! Mijn vriend is gewond.
gloves | de handschoenen | Draag handschoenen als je het touw vasthoudt.
towel | de handdoek | Ik heb een klein handdoekje meegenomen voor het zweet.
rice ball | de rijstbal | Ik neem altijd een rijstbal mee voor de lunch.
fruit | het fruit | Fruit is een goed tussendoortje tijdens een wandeling.
temple | de tempel | Er staat een kleine tempel op de weg naar boven.
mountain top | de bergtop | Het waait hard op de bergtop.
weekend | het weekend | We gaan elk weekend wandelen.
fresh air | de frisse lucht | Ik hou van de frisse lucht in de bergen.
quiet | stil | Het is hier zo stil.
`,
  phrases: `
Do you like hiking? | Wandel je graag?
Let's go hiking this weekend. | Laten we dit weekend gaan wandelen.
Which mountain should we climb? | Welke berg zullen we beklimmen?
How long is the trail? | Hoe lang is het pad?
How long does it take to get to the top? | Hoe lang duurt het om bij de top te komen?
Is it hard? | Is het moeilijk?
Is this trail good for beginners? | Is dit pad geschikt voor beginners?
What time should we meet? | Hoe laat spreken we af?
Let's meet at the train station at seven. | Laten we om zeven uur afspreken op het station.
How do we get to the trailhead? | Hoe komen we bij het begin van het pad?
Can we take a bus there? | Kunnen we er met de bus heen?
Is there parking near the trail? | Is er een parkeerplaats bij het pad?
What should I bring? | Wat moet ik meenemen?
Bring lots of water. | Neem veel water mee.
Wear comfortable shoes. | Draag comfortabele schoenen.
Don't wear jeans. | Draag geen spijkerbroek.
Bring a jacket. It's cold at the top. | Neem een jas mee. Het is koud op de top.
Don't forget your hat. | Vergeet je hoed niet.
Did you put on sunscreen? | Heb je zonnebrandcrème opgesmeerd?
I'll bring some snacks. | Ik neem wat te eten mee.
Let's check the weather first. | Laten we eerst het weer bekijken.
It might rain this afternoon. | Het gaat vanmiddag misschien regenen.
Let's start early. | Laten we vroeg beginnen.
Ready? Let's go! | Klaar? We gaan!
This way. | Deze kant op.
Follow me. | Volg mij.
Stay on the trail. | Blijf op het pad.
Is this the right way? | Is dit de goede weg?
Which way do we go? | Welke kant moeten we op?
The sign says go left. | Op het bord staat dat we naar links moeten.
Watch your step. | Kijk uit waar je loopt.
Be careful, it's slippery. | Voorzichtig, het is glad.
Hold on to the rope. | Houd het touw vast.
Go slowly. | Ga langzaam.
Wait for me! | Wacht op mij!
Can we take a break? | Kunnen we even pauzeren?
I need to rest. | Ik moet even rusten.
Let's rest here for a few minutes. | Laten we hier een paar minuten rusten.
I'm so tired. | Ik ben zo moe.
My legs hurt. | Mijn benen doen pijn.
I'm out of water. | Mijn water is op.
Do you want some water? | Wil je wat water?
Have some chocolate. | Neem wat chocola.
How much farther? | Hoe ver nog?
We're almost there. | We zijn er bijna.
Just a little more. | Nog een klein stukje.
You can do it! | Je kunt het!
Keep going! | Doorgaan!
We made it! | We hebben het gehaald!
We're at the top! | We zijn op de top!
What a beautiful view! | Wat een prachtig uitzicht!
Look at the clouds! | Kijk naar de wolken!
Let's take a photo. | Laten we een foto maken.
Can you take a picture of us? | Kun je een foto van ons maken?
Let's eat lunch here. | Laten we hier lunchen.
It's windy up here. | Het waait hier boven.
It's getting cold. | Het wordt koud.
Put on your jacket. | Trek je jas aan.
It's starting to rain. | Het begint te regenen.
Let's go down now. | Laten we nu naar beneden gaan.
Going down is harder on my knees. | Naar beneden gaan is zwaarder voor mijn knieën.
Don't run downhill. | Ren niet bergaf.
Use your walking stick. | Gebruik je wandelstok.
I think I have a blister. | Ik denk dat ik een blaar heb.
I twisted my ankle. | Ik heb mijn enkel verzwikt.
Are you okay? | Gaat het?
Can you walk? | Kun je lopen?
Do you have a bandage? | Heb je een pleister?
I think we're lost. | Ik denk dat we verdwaald zijn.
Let's go back the way we came. | Laten we teruggaan langs de weg waarlangs we kwamen.
There's no signal here. | Er is hier geen bereik.
It's getting dark. | Het wordt donker.
Turn on your flashlight. | Doe je zaklamp aan.
Stay together. | Blijf bij elkaar.
Don't go near the edge. | Ga niet bij de rand staan.
Don't feed the monkeys. | Geef de apen geen eten.
Look, a snake! Don't move. | Kijk, een slang! Niet bewegen.
There are a lot of mosquitoes. | Er zijn veel muggen.
Take your trash with you. | Neem je afval mee.
Don't pick the flowers. | Pluk de bloemen niet.
Where's the toilet? | Waar is de wc?
Is there a store at the top? | Is er een winkeltje op de top?
I'm so hungry. | Ik heb zo'n honger.
This rice ball tastes great after a hike. | Deze rijstbal smaakt heerlijk na een wandeling.
That was fun! | Dat was leuk!
That was harder than I thought. | Dat was zwaarder dan ik dacht.
My legs will hurt tomorrow. | Morgen heb ik spierpijn in mijn benen.
Let's do it again next month. | Laten we het volgende maand nog een keer doen.
I want to climb a higher mountain next time. | Volgende keer wil ik een hogere berg beklimmen.
I hike every Sunday. | Ik wandel elke zondag.
Hiking is good for your health. | Wandelen is goed voor je gezondheid.
I love the fresh air. | Ik hou van de frisse lucht.
It's so quiet here. | Het is hier zo stil.
Listen to the birds. | Luister naar de vogels.
Let's sit in the shade. | Laten we in de schaduw gaan zitten.
The water is so clear. | Het water is zo helder.
Can we drink this water? | Kunnen we dit water drinken?
No, don't drink it. | Nee, drink het niet.
Let's take the cable car down. | Laten we met de kabelbaan naar beneden gaan.
Thanks for coming with me. | Bedankt dat je meeging.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("hiking", {
  words: `
trailhead | het beginpunt van de route | We spreken om zeven uur 's ochtends af bij het beginpunt.
summit | de top | We bereikten de top vlak voor de middag.
ridge | de bergkam | Lopen over de bergkam voelde alsof we op de top van de wereld stonden.
valley | het dal | Het dorp ligt diep in het dal.
slope | de helling | De helling ligt vol losse stenen.
cliff | de klif; de rotswand | Blijf weg van de rand van de klif.
elevation | de hoogte | De top ligt op 3.000 meter hoogte.
altitude | de hoogte | Op grote hoogte is ademen moeilijker.
switchback | de haarspeldbocht | Het pad slingert omhoog in een reeks haarspeldbochten.
loop trail | de rondwandeling | Een rondwandeling brengt je terug naar waar je begon.
round trip | de heen- en terugweg | Heen en terug duurt ongeveer vijf uur.
distance | de afstand | Wat is de totale afstand van de wandeling?
pace | het tempo | Laten we een gelijkmatig tempo aanhouden.
trekking poles | de wandelstokken | Wandelstokken ontlasten je knieën.
daypack | de dagrugzak | Een dagrugzak van 20 liter is genoeg voor deze wandeling.
hydration bladder | de drinkzak | Ik drink onder het lopen uit mijn drinkzak.
layers | de laagjes | Draag laagjes zodat je je aan de temperatuur kunt aanpassen.
fleece | de fleecetrui | Trek een fleecetrui aan als we stoppen voor de lunch.
windbreaker | het windjack | Een licht windjack is perfect voor de bergkam.
waterproof | waterdicht | Zijn je schoenen waterdicht?
breathable | ademend | Kies een ademend shirt dat snel droogt.
ankle | de enkel | Schoenen met enkelsteun helpen op rotsige paden.
sprain | verstuiken | Ze verstuikte haar enkel op de weg naar beneden.
cramp | de kramp | Vlak bij de top kreeg ik kramp in mijn been.
sunburn | de zonnebrand; de verbranding | Ik ben flink verbrand op de bergkam.
dehydration | de uitdroging | Hoofdpijn kan een teken van uitdroging zijn.
heatstroke | de zonnesteek | Midden op de dag wandelen in de zomer kan een zonnesteek veroorzaken.
trail map | de wandelkaart | Pak een wandelkaart bij het bezoekerscentrum.
GPS | de gps | Volgens de gps van mijn telefoon zijn we van het pad af.
compass | het kompas | Weet je hoe je een kompas gebruikt?
offline map | de offline kaart | Download een offline kaart voordat je geen bereik meer hebt.
landmark | het herkenningspunt | Het grote rotsblok is een goed herkenningspunt.
junction | de splitsing | Sla bij de volgende splitsing linksaf.
detour | de omweg | De brug is dicht, dus we moeten omlopen.
shortcut | de kortere weg | Neem geen kortere wegen; die beschadigen de helling.
viewpoint | het uitzichtpunt | Halverwege is er een uitzichtpunt.
observation deck | het uitkijkplatform | We keken naar de zonsondergang vanaf het uitkijkplatform.
mountain hut | de berghut | We overnachtten in een berghut.
campsite | de kampeerplek | De kampeerplek ligt naast een beek.
permit | de vergunning | Je hebt een vergunning nodig om deze berg te beklimmen.
ranger | de boswachter | De boswachter controleerde onze vergunningen.
national park | het nationaal park | Taroko is een van de nationale parken van Taiwan.
scenic | schilderachtig | Het is het mooiste pad in de omgeving.
breathtaking | adembenemend | Het uitzicht vanaf de top was adembenemend.
wildlife | de wilde dieren | Houd afstand van wilde dieren.
wasp | de wesp | Draag geen parfum; dat trekt wespen aan.
leech | de bloedzuiger | Controleer na de wandeling je sokken op bloedzuigers.
tick | de teek | Teken kunnen ziekten overbrengen, dus controleer je huid.
insect repellent | het insectenwerend middel | Spuit wat insectenwerend middel op je benen.
rain gear | de regenkleding | Pak je regenkleding in, ook als het zonnig is.
forecast | de weersverwachting | Volgens de weersverwachting gaat het 's middags regenen.
thunderstorm | het onweer | Onweer in de middag komt in de zomer vaak voor.
typhoon | de tyfoon | Het pad is gesloten vanwege de tyfoon.
landslide | de aardverschuiving | Een aardverschuiving blokkeerde een deel van het pad.
falling rocks | de vallende stenen | Pas op voor vallende stenen in dit gebied.
trail closure | de afsluiting van het pad | Controleer of paden zijn afgesloten voordat je gaat.
warm up | opwarmen | Warm je benen op voor de klim.
stretch | rekken | Rek je kuiten na de wandeling.
stamina | het uithoudingsvermogen | Voor een lange wandeling heb je een goed uithoudingsvermogen nodig.
endurance | het uithoudingsvermogen | Wandelen bouwt uithoudingsvermogen op.
out of breath | buiten adem | Ik ben buiten adem na al die trappen.
catch your breath | op adem komen | Stop hier en kom even op adem.
ascend | stijgen; omhooggaan | We stegen 800 meter in drie uur.
descend | afdalen | Afdalen is vaak zwaarder voor de knieën.
scramble | klauteren | Vlak bij de top moesten we over de rotsen klauteren.
rope | het touw | Houd het touw vast op het steile stuk.
chain | de ketting | Er hangen kettingen om je aan de rotswand vast te houden.
handrail | de leuning | Gebruik de leuning op de natte treden.
boardwalk | het vlonderpad | Op het vlonderpad blijven je voeten uit de modder.
stream crossing | de beekoversteek | De beekoversteek is gevaarlijk na hevige regen.
energy bar | de energiereep | Eet ongeveer elk uur een energiereep.
electrolytes | de elektrolyten | Doe op warme dagen elektrolyten in je water.
trail mix | de studentenhaver | Ik neem altijd een zakje studentenhaver mee.
headlamp | de hoofdlamp | Neem een hoofdlamp mee voor de wandeling bij zonsopgang.
power bank | de powerbank | Dankzij mijn powerbank bleef mijn telefoon de hele dag aan.
itinerary | de route; het reisschema | Laat je route achter bij een vriend.
solo hike | de solowandeling | Een solowandeling kan rustig maar riskant zijn.
hiking buddy | het wandelmaatje | Mijn wandelmaatje heeft altijd extra water bij zich.
hiking club | de wandelclub | Ik ben lid geworden van een wandelclub om nieuwe mensen te ontmoeten.
beginner-friendly | geschikt voor beginners | Dit pad is geschikt voor beginners.
challenging | uitdagend | Het laatste stuk is behoorlijk uitdagend.
moderate | gemiddeld | Het is een gemiddelde wandeling met een paar steile stukken.
well-marked | goed gemarkeerd | Het pad is goed gemarkeerd, dus je verdwaalt niet snel.
overgrown | overwoekerd | Het pad is overwoekerd en moeilijk te volgen.
rocky | rotsig | Het rotsige pad is zwaar voor je enkels.
gravel | het grind | De grindweg leidt naar het beginpunt.
shade | de schaduw | Laten we in de schaduw rusten.
sea of clouds | de wolkenzee | Bij zonsopgang zagen we een wolkenzee.
wildflowers | de wilde bloemen | De weide stond vol wilde bloemen.
pack out | weer meenemen | Neem alles wat je meebrengt ook weer mee terug.
Leave No Trace | Leave No Trace | Leave No Trace betekent dat je de natuur achterlaat zoals je haar aantrof.
night hike | de nachtwandeling | Tijdens een nachtwandeling zagen we kikkers en uilen.
rescue | de redding | Het reddingsteam kwam na twee uur aan.
injury | de verwonding | Meld elke verwonding meteen aan de gids.
bandage | het verband | Wikkel het verband om zijn enkel.
signal | het bereik | In het dal is geen bereik.
emergency number | het alarmnummer | In Taiwan is het alarmnummer 119.
cable car | de kabelbaan | We namen de kabelbaan naar beneden.
visitor center | het bezoekerscentrum | Het bezoekerscentrum heeft gratis wandelkaarten.
mountain bike | de mountainbike | Pas op voor mountainbikes op gedeelde paden.
calves | de kuiten | Mijn kuiten doen pijn na de klim.
sore | pijnlijk; stijf | Ik had twee dagen spierpijn in mijn benen.
`,
  phrases: `
Have you done this trail before? | Heb je dit pad al eens gelopen?
How long is the round trip? | Hoe lang duurt het heen en terug?
What's the elevation gain on this hike? | Hoeveel hoogtemeters heeft deze wandeling?
Is it a loop trail or out and back? | Is het een rondwandeling of heen en terug over hetzelfde pad?
Is the trail well-marked? | Is het pad goed gemarkeerd?
Do we need a permit for this mountain? | Hebben we een vergunning nodig voor deze berg?
I applied for the permit online last week. | Ik heb vorige week online de vergunning aangevraagd.
We should leave our itinerary with someone. | We moeten onze route bij iemand achterlaten.
Let me download an offline map in case we lose signal. | Ik download even een offline kaart voor als we geen bereik meer hebben.
The forecast says thunderstorms in the afternoon. | Volgens de weersverwachting komt er 's middags onweer.
We should be off the mountain by two. | We moeten om twee uur van de berg af zijn.
If the weather turns bad, we'll turn back. | Als het weer omslaat, keren we om.
Dress in layers so you can adjust as you go. | Kleed je in laagjes zodat je je onderweg kunt aanpassen.
Cotton stays wet, so wear something that dries quickly. | Katoen blijft nat, dus draag iets wat snel droogt.
Are your boots broken in? | Zijn je schoenen al ingelopen?
Trekking poles really save your knees on the way down. | Wandelstokken sparen echt je knieën op de weg naar beneden.
Pack a headlamp even if you plan to be back early. | Neem een hoofdlamp mee, ook als je van plan bent vroeg terug te zijn.
I always carry a small first aid kit and an emergency blanket. | Ik heb altijd een kleine EHBO-set en een reddingsdeken bij me.
Let's warm up a bit before we start. | Laten we even opwarmen voordat we beginnen.
Let's keep a steady pace instead of rushing. | Laten we een gelijkmatig tempo aanhouden in plaats van te haasten.
Walk at a pace where you can still talk. | Loop in een tempo waarbij je nog kunt praten.
The first hour is all stairs. | Het eerste uur is allemaal trappen.
This section is pretty steep, so take it slow. | Dit stuk is behoorlijk steil, dus doe het rustig aan.
I'm out of breath. Can we stop and catch our breath? | Ik ben buiten adem. Kunnen we stoppen om op adem te komen?
Take small sips of water often. | Neem vaak kleine slokjes water.
Have something salty; it helps with cramps. | Eet iets zouts; dat helpt tegen kramp.
I think I'm getting a cramp in my calf. | Ik denk dat ik kramp in mijn kuit krijg.
You look pale. Do you feel dizzy? | Je ziet bleek. Ben je duizelig?
Let's rest in the shade until you feel better. | Laten we in de schaduw rusten tot je je beter voelt.
The trail splits here. Which way does the map say? | Het pad splitst hier. Welke kant op volgens de kaart?
Follow the ribbons tied to the trees. | Volg de lintjes die aan de bomen zijn geknoopt.
I think we missed the junction. | Ik denk dat we de splitsing gemist hebben.
Let's go back to the last trail marker. | Laten we teruggaan naar de laatste markering.
According to the GPS, we're off the trail. | Volgens de gps zijn we van het pad af.
Let's not take shortcuts. They cause erosion. | Laten we geen kortere wegen nemen. Die veroorzaken erosie.
The bridge is out, so we'll have to take a detour. | De brug is weg, dus we moeten omlopen.
Watch out for falling rocks in this section. | Pas op voor vallende stenen op dit stuk.
Hold on to the chain and don't look down. | Houd de ketting vast en kijk niet naar beneden.
Use three points of contact when you climb the rocks. | Houd altijd drie steunpunten als je over de rotsen klimt.
The rocks are wet, so test each step. | De rotsen zijn nat, dus test elke stap.
After heavy rain, the stream crossing can be dangerous. | Na hevige regen kan de beekoversteek gevaarlijk zijn.
Unbuckle your hip belt when you cross the stream. | Maak je heupband los als je de beek oversteekt.
Check your legs for leeches. | Controleer je benen op bloedzuigers.
Spray some insect repellent before we go into the forest. | Spuit wat insectenwerend middel op voordat we het bos in gaan.
If you see wasps, move away slowly and quietly. | Als je wespen ziet, loop dan langzaam en stil weg.
Keep your distance from the monkeys; they'll grab your food. | Houd afstand van de apen; ze pakken je eten af.
We're halfway there. | We zijn halverwege.
There's a viewpoint just around the corner. | Net om de hoek is een uitzichtpunt.
Is that the summit, or is it a false summit? | Is dat de top, of is het een schijntop?
The last stretch is the hardest. | Het laatste stuk is het zwaarst.
We reached the summit in three and a half hours. | We bereikten de top in drieënhalf uur.
We were lucky to see a sea of clouds. | We hadden geluk dat we een wolkenzee zagen.
On a clear day, you can see all the way to the ocean. | Op een heldere dag kun je helemaal tot aan de oceaan kijken.
Let's take a summit photo with the marker. | Laten we een topfoto maken bij de toppaal.
Don't stay too long; the clouds are coming in. | Blijf niet te lang; de wolken komen eraan.
Put your jacket on before you get cold. | Trek je jas aan voordat je het koud krijgt.
Going down, keep your knees slightly bent. | Houd bij het afdalen je knieën licht gebogen.
Take shorter steps on the way down. | Zet kleinere stappen op de weg naar beneden.
My toes hit the front of my boots on the way down. | Bij het afdalen stoten mijn tenen tegen de voorkant van mijn schoenen.
Tighten your laces before the descent. | Trek je veters strakker voor de afdaling.
We need to hurry; we only have an hour of daylight left. | We moeten opschieten; we hebben nog maar een uur daglicht.
If we get lost, we should stay put and call for help. | Als we verdwalen, moeten we blijven waar we zijn en om hulp bellen.
Save your phone battery in case of an emergency. | Spaar je telefoonbatterij voor noodgevallen.
Call 119 and tell them our location. | Bel 119 en geef onze locatie door.
Send them our GPS coordinates. | Stuur ze onze gps-coördinaten.
Can you put weight on your ankle? | Kun je op je enkel staan?
Let me wrap it with a bandage. | Ik wikkel er even een verband om.
Let's carry some of your gear for you. | Laten we een deel van je spullen voor je dragen.
Pack out everything you bring in. | Neem alles wat je meebrengt weer mee terug.
Even fruit peels count as trash. | Zelfs fruitschillen tellen als afval.
Please keep your voice down so others can enjoy the quiet. | Praat alsjeblieft zacht, zodat anderen van de stilte kunnen genieten.
Hikers going uphill have the right of way. | Wandelaars die naar boven gaan, hebben voorrang.
Let's step aside and let them pass. | Laten we opzij gaan en ze laten passeren.
Good morning! How's the trail ahead? | Goedemorgen! Hoe is het pad verderop?
Is it muddy up there? | Is het modderig daarboven?
How long did it take you from the top? | Hoe lang deed je erover vanaf de top?
The mountain hut is fully booked this weekend. | De berghut is dit weekend volgeboekt.
We'll stay at the cabin and summit at sunrise. | We overnachten in de hut en gaan bij zonsopgang naar de top.
Let's set the alarm for 3 a.m. | Laten we de wekker op drie uur 's nachts zetten.
It was freezing at sunrise, but it was worth it. | Het was ijskoud bij zonsopgang, maar het was het waard.
I've been training on stairs to build up my stamina. | Ik train op trappen om mijn uithoudingsvermogen op te bouwen.
I want to try a two-day hike next. | Hierna wil ik een tweedaagse tocht proberen.
My hiking club goes out every other Saturday. | Mijn wandelclub gaat om de zaterdag op pad.
Do you know any beginner-friendly trails near Taipei? | Ken je paden bij Taipei die geschikt zijn voor beginners?
The trail is closed because of the typhoon damage. | Het pad is gesloten vanwege tyfoonschade.
A landslide blocked part of the trail. | Een aardverschuiving blokkeerde een deel van het pad.
I prefer hiking in the fall when it's cooler. | Ik wandel het liefst in de herfst, als het koeler is.
Hiking clears my head after a stressful week. | Na een stressvolle week maakt wandelen mijn hoofd leeg.
Let's stretch before we get in the car. | Laten we even rekken voordat we in de auto stappen.
My calves are so sore I can barely walk downstairs. | Mijn kuiten doen zo'n pijn dat ik amper de trap af kan.
I'll soak in a hot spring after the hike. | Na de wandeling ga ik in een warmwaterbron liggen.
The visitor center has free trail maps. | Het bezoekerscentrum heeft gratis wandelkaarten.
The ranger told us the upper trail is icy. | De boswachter zei dat het bovenste pad bevroren is.
Mountain weather can change in minutes. | Het weer in de bergen kan binnen enkele minuten omslaan.
We should have brought more water. | We hadden meer water mee moeten nemen.
Next time, let's bring rain covers for our packs. | Laten we de volgende keer regenhoezen voor onze rugzakken meenemen.
I'd rather turn back than take a risk. | Ik keer liever om dan dat ik een risico neem.
Share your location with me before you go solo. | Deel je locatie met mij voordat je alleen op pad gaat.
That was one of the best hikes I've ever done. | Dat was een van de mooiste wandelingen die ik ooit heb gemaakt.
Let's check the trail conditions online before we go. | Laten we online de staat van het pad bekijken voordat we gaan.
I'll text you when I'm back at the trailhead. | Ik app je als ik terug ben bij het beginpunt.
`,
});

// ---------- 高級 Advanced ----------
addDutch("hiking", {
  words: `
mountaineering | het bergbeklimmen | Bergbeklimmen vraagt zowel vaardigheid als een goed beoordelingsvermogen.
expedition | de expeditie | De expeditie deed drie weken over het bereiken van de top.
base camp | het basiskamp | We bleven twee nachten in het basiskamp om uit te rusten.
acclimatize | acclimatiseren | Klimmers hebben tijd nodig om aan de ijle lucht te wennen.
altitude sickness | de hoogteziekte | Hoofdpijn en misselijkheid zijn vroege tekenen van hoogteziekte.
hypothermia | de onderkoeling | Natte kleren en harde wind kunnen snel tot onderkoeling leiden.
frostbite | de bevriezing | Hij verloor twee vingers door bevriezing.
crampons | de stijgijzers | Doe je stijgijzers aan voordat je het ijs oversteekt.
ice axe | de ijsbijl | Gebruik je ijsbijl om een glijpartij te stoppen.
harness | de klimgordel | Controleer of je klimgordel goed vastzit.
carabiner | de karabiner | Klik de karabiner aan het vaste touw.
belay | zekeren | Kun je me zekeren op deze touwlengte?
rappel | abseilen | We moesten de rotswand af abseilen.
glacier | de gletsjer | De route steekt een gletsjer over.
crevasse | de gletsjerspleet | Ga aan het touw om je te beschermen tegen een val in een gletsjerspleet.
avalanche | de lawine | Na hevige sneeuwval is het lawinegevaar groot.
scree | het puin; de losse stenen | Omhoogklimmen over los puin is uitputtend.
saddle | het zadel; de bergpas | We sloegen ons kamp op in het zadel tussen twee toppen.
ridgeline | de kamlijn | De kamlijn ligt bloot aan harde wind.
traverse | de oversteek; de traverse | De traverse van het centrale gebergte duurde vijf dagen.
gradient | de helling; het stijgingspercentage | Na de hut wordt de helling steiler.
elevation gain | de hoogtemeters | De wandeling heeft meer dan 1.500 hoogtemeters.
false summit | de schijntop | Elke keer dat we een schijntop bereikten, verscheen de echte top erachter.
summit fever | de topkoorts | Topkoorts drijft klimmers ertoe het gevaar te negeren.
turnaround time | het omkeertijdstip | Stel een omkeertijdstip vast en houd je eraan.
contour lines | de hoogtelijnen | Hoogtelijnen die dicht bij elkaar liggen, betekenen steil terrein.
topographic map | de topografische kaart | Een topografische kaart toont de vorm van het landschap.
bearing | de koers; de peiling | Bepaal een koers met je kompas voordat de mist komt.
navigate | navigeren | Kun je navigeren zonder gps?
whiteout | de whiteout | Bij een whiteout kun je de grond niet van de lucht onderscheiden.
wind chill | de gevoelstemperatuur | Door de wind voelde het als min twintig.
cornice | de overhangende sneeuwrichel | Loop nooit vlak bij de rand van een sneeuwrichel.
exposure | de blootstelling; de diepte | Door de diepte is deze bergkam niets voor mensen met hoogtevrees.
via ferrata | de via ferrata | Via een via ferrata kunnen wandelaars veilig met kabels rotswanden beklimmen.
technical climb | de technische beklimming | Het is een technische beklimming, dus je hebt touwen en een gids nodig.
fixed rope | het vaste touw | Klik je vast aan het vaste touw op het steile stuk.
porter | de drager | We huurden een drager in om ons eten te dragen.
trekking | de trektocht | Een trektocht in Nepal was de reis van mijn leven.
thru-hike | de doorlopende langeafstandswandeling | Het hele pad in één keer lopen duurt ongeveer vijf maanden.
ultralight | ultralicht | Ultralichte wandelaars besparen elke gram die ze kunnen.
base weight | het basisgewicht | Mijn basisgewicht is minder dan zeven kilo.
resupply | bevoorraden | We bevoorraden ons in het volgende dorp.
waypoint | het routepunt | Markeer de waterbron als routepunt.
GPX track | het GPX-bestand | Laad het GPX-bestand op je horloge.
satellite messenger | de satellietcommunicator | Een satellietcommunicator werkt waar telefoons dat niet doen.
personal locator beacon | het persoonlijk noodbaken | Activeer je persoonlijk noodbaken alleen bij een echte noodsituatie.
helicopter evacuation | de evacuatie per helikopter | Een evacuatie per helikopter kan extreem duur zijn.
self-rescue | de zelfredding | Elke klimmer moet de basis van zelfredding kennen.
risk assessment | de risicobeoordeling | Maak voor elke klim een risicobeoordeling.
contingency plan | het noodplan | Wat is ons noodplan als het weer omslaat?
escape route | de vluchtroute | Ken je vluchtroute voordat je begint.
weather window | het weervenster | We wachten op een gunstig weervenster om naar de top te gaan.
lightning | de bliksem | Ga van de bergkam af als je bliksem ziet.
treeline | de boomgrens | Boven de boomgrens is er geen beschutting tegen de wind.
alpine | alpien | Alpiene bloemen bloeien maar een paar weken.
microclimate | het microklimaat | Elk dal heeft zijn eigen microklimaat.
erosion | de erosie | Haarspeldbochten afsnijden versnelt de erosie.
trail maintenance | het onderhoud van paden | Vrijwilligers helpen elk voorjaar met het onderhoud van paden.
carrying capacity | de draagkracht | Vergunningen beperken het aantal bezoekers om de draagkracht van het park te beschermen.
overtourism | het overtoerisme | Overtoerisme beschadigt populaire bergpaden.
conservation | het natuurbehoud | De entreegelden ondersteunen het natuurbehoud in het nationale park.
ecosystem | het ecosysteem | Hooggebergte-ecosystemen zijn kwetsbaar.
endemic species | de endemische soort | De Formosaanse zwarte beer is een endemische soort.
cloud forest | het nevelwoud | Het nevelwoud is nat en bedekt met mos.
hundred peaks | de honderd toppen | Haar doel is de honderd toppen van Taiwan te beklimmen.
Jade Mountain | de Jadeberg | De Jadeberg is de hoogste top van Taiwan.
alpine start | de alpinestart | We maakten om twee uur 's nachts een alpinestart.
summit push | de toppoging | De toppoging begon voor zonsopgang.
bivouac | bivakkeren | We moesten 's nachts op een richel bivakkeren.
mountain rescue | de bergredding | Bel de bergredding als iemand zwaargewond is.
mountain accident | het bergongeluk | De meeste bergongelukken gebeuren op de weg naar beneden.
insurance | de verzekering | Zorg dat je verzekering wandelen op grote hoogte dekt.
waiver | de afstandsverklaring | Iedereen moet voor de klim een afstandsverklaring tekenen.
liability | de aansprakelijkheid | Gidsen zijn aansprakelijk voor de veiligheid van hun klanten.
foolhardy | roekeloos | Klimmen tijdens een tyfoon zou roekeloos zijn.
perseverance | het doorzettingsvermogen | De top bereiken vraagt doorzettingsvermogen.
grit | de vastberadenheid | Het vroeg vastberadenheid om in de regen door te gaan.
panoramic | panoramisch | De top biedt een panoramisch uitzicht over het gebergte.
majestic | majestueus | De majestueuze top rees boven de wolken uit.
rugged | ruig | Het ruige terrein vertraagde ons.
remote | afgelegen | Het pad loopt door een afgelegen dal.
pristine | ongerept | Het meer is ongerept en kristalhelder.
awe-inspiring | ontzagwekkend | De zonsopgang boven de toppen was ontzagwekkend.
vantage point | het uitkijkpunt | Vanaf dit uitkijkpunt zie je het hele dal.
terrain | het terrein | Het terrein verandert van bos in kale rots.
off-trail | buiten de paden | Buiten de paden lopen is gevaarlijk en schaadt planten.
bushwhack | zich een weg banen | We moesten ons een weg banen door dicht bamboe.
dwarf bamboo | de dwergbamboe | De hellingen zijn bedekt met dwergbamboe.
water source | de waterbron | Is er een betrouwbare waterbron bij de hut?
water filter | het waterfilter | Gebruik een waterfilter voordat je uit beken drinkt.
emergency blanket | de reddingsdeken | Een reddingsdeken kan je in een noodsituatie warm houden.
ankle brace | de enkelbrace | Ik draag een enkelbrace bij lange afdalingen.
knee brace | de kniebrace | Een kniebrace helpt bij steile afdalingen.
conditioning | de conditie | Met een goede conditie is een zware klim veel veiliger.
aerobic capacity | het aerobe vermogen | Traplopen verbetert het aerobe vermogen.
oxygen saturation | de zuurstofsaturatie | Zijn zuurstofsaturatie daalde tot 80 procent.
pulmonary edema | het longoedeem | Longoedeem op grote hoogte kan dodelijk zijn.
descent | de afdaling | De afdaling duurde langer dan de klim.
ascent | de beklimming | De laatste beklimming is het steilste stuk.
route finding | de routebepaling | De route vinden is moeilijk als de markeringen ontbreken.
trail markers | de markeringen | Volg de markeringen die aan de bomen hangen.
hut warden | de hutbeheerder | De hutbeheerder vroeg ons na acht uur 's avonds stil te zijn.
quota | het quotum | Het dagelijkse quotum voor de top is 100 wandelaars.
lottery | de loting | De vergunningen worden via een loting verdeeld.
`,
  phrases: `
The mountain will still be there next year; turning back is never a failure. | De berg is er volgend jaar ook nog; omkeren is nooit een mislukking.
Most accidents happen on the way down, when people are tired and less careful. | De meeste ongelukken gebeuren op de weg naar beneden, als mensen moe en minder voorzichtig zijn.
Set a turnaround time and stick to it, no matter how close the summit looks. | Stel een omkeertijdstip vast en houd je eraan, hoe dichtbij de top ook lijkt.
Summit fever has led many experienced climbers to make fatal mistakes. | Topkoorts heeft veel ervaren klimmers fatale fouten laten maken.
We'll spend a night at 3,000 meters to acclimatize before the summit push. | We overnachten op 3.000 meter om te acclimatiseren voor de toppoging.
If your headache gets worse, the only real cure for altitude sickness is to descend. | Als je hoofdpijn erger wordt, is afdalen de enige echte remedie tegen hoogteziekte.
Climb high, sleep low is the golden rule of acclimatization. | Hoog klimmen, laag slapen is de gouden regel van acclimatisatie.
Hypothermia can set in even in summer if you're wet and exposed to the wind. | Onderkoeling kan zelfs in de zomer optreden als je nat bent en in de wind staat.
In a whiteout, trust your compass rather than your instincts. | Vertrouw bij een whiteout op je kompas in plaats van op je gevoel.
The contour lines are tightly packed here, so expect a steep climb. | De hoogtelijnen liggen hier dicht op elkaar, dus verwacht een steile klim.
We made an alpine start to avoid the afternoon storms. | We maakten een alpinestart om de middagstormen te vermijden.
The ridgeline is fully exposed, so there's nowhere to hide if lightning strikes. | De kamlijn ligt volledig bloot, dus je kunt nergens schuilen als de bliksem inslaat.
If you hear thunder, get off the ridge and away from tall trees. | Als je donder hoort, ga dan van de bergkam af en weg van hoge bomen.
We're waiting for a weather window before we attempt the traverse. | We wachten op een gunstig weervenster voordat we de traverse proberen.
It's a non-technical climb, but the exposure on the final ridge is intense. | Het is geen technische beklimming, maar de diepte op de laatste bergkam is heftig.
You'll need crampons and an ice axe above the treeline in winter. | In de winter heb je boven de boomgrens stijgijzers en een ijsbijl nodig.
Practice self-arrest with your ice axe before you need it. | Oefen het stoppen van een val met je ijsbijl voordat je het nodig hebt.
Rope up when crossing the glacier; hidden crevasses are a real danger. | Ga aan het touw als je de gletsjer oversteekt; verborgen spleten zijn een reëel gevaar.
Avalanche risk is considerable today, so we'll stick to the lower route. | Het lawinegevaar is vandaag aanzienlijk, dus we houden het bij de lagere route.
We bushwhacked through dwarf bamboo for three hours. | We baanden ons drie uur lang een weg door dwergbamboe.
Route finding becomes tricky when the trail markers disappear. | De route vinden wordt lastig als de markeringen verdwijnen.
Always carry a paper map; batteries die and screens crack. | Neem altijd een papieren kaart mee; batterijen raken leeg en schermen barsten.
A satellite messenger is worth every penny when you're out of cell range. | Een satellietcommunicator is elke cent waard als je buiten bereik bent.
Only activate the personal locator beacon in a life-threatening emergency. | Activeer het persoonlijk noodbaken alleen in een levensbedreigende noodsituatie.
Helicopter rescues are costly, and some countries bill the hikers. | Reddingen per helikopter zijn duur, en sommige landen sturen de wandelaars de rekening.
Make sure your travel insurance covers high-altitude trekking. | Zorg dat je reisverzekering trektochten op grote hoogte dekt.
Hiking alone requires a much higher level of self-reliance. | Alleen wandelen vraagt veel meer zelfredzaamheid.
Our contingency plan is to bail out via the forest road if the weather turns. | Ons noodplan is om via de bosweg af te breken als het weer omslaat.
Know your escape routes before you commit to a long traverse. | Ken je vluchtroutes voordat je aan een lange traverse begint.
The hut warden recommended we start before dawn because of the heat. | De hutbeheerder raadde ons aan vanwege de hitte voor zonsopgang te vertrekken.
Permits for the summit are allocated by lottery because of the daily quota. | Vanwege het dagelijkse quotum worden de vergunningen voor de top via loting verdeeld.
Quotas protect the trail's carrying capacity and the fragile alpine ecosystem. | Quota beschermen de draagkracht van het pad en het kwetsbare alpiene ecosysteem.
Overtourism has turned some famous trails into traffic jams. | Door overtoerisme zijn sommige beroemde paden in files veranderd.
Cutting switchbacks accelerates erosion and destroys plant roots. | Haarspeldbochten afsnijden versnelt de erosie en vernietigt plantenwortels.
Leave No Trace isn't just about trash; it's also about noise and wildlife. | Leave No Trace gaat niet alleen over afval, maar ook over lawaai en wilde dieren.
Feeding wildlife changes their behavior and can make them aggressive. | Wilde dieren voeren verandert hun gedrag en kan ze agressief maken.
The Formosan black bear is rarely seen, but you should still know what to do. | De Formosaanse zwarte beer wordt zelden gezien, maar je moet toch weten wat je moet doen.
If you meet a bear, back away slowly and never run. | Als je een beer tegenkomt, loop dan langzaam achteruit en ren nooit weg.
Climbing Taiwan's hundred peaks is a lifelong goal for many hikers. | De honderd toppen van Taiwan beklimmen is voor veel wandelaars een levensdoel.
Jade Mountain is a non-technical climb, but altitude still catches people off guard. | De Jadeberg is geen technische beklimming, maar de hoogte overvalt mensen toch.
My base weight is down to six kilograms since I switched to ultralight gear. | Sinds ik ultralichte uitrusting gebruik, is mijn basisgewicht gedaald tot zes kilo.
Going ultralight means trading comfort for speed and freedom. | Ultralicht gaan betekent comfort inruilen voor snelheid en vrijheid.
On a thru-hike, planning your resupply points is half the battle. | Bij een lange doorlopende tocht is het plannen van je bevoorradingspunten het halve werk.
Filter or boil all water from streams, no matter how clear it looks. | Filter of kook al het water uit beken, hoe helder het er ook uitziet.
Good conditioning won't make the mountain easier, but it will make you safer. | Een goede conditie maakt de berg niet makkelijker, maar wel veiliger.
Training with a weighted pack on stairs is the closest thing to real hiking. | Met een verzwaarde rugzak traplopen komt het dichtst bij echt wandelen.
Strengthening your quads and glutes will protect your knees on long descents. | Sterke dij- en bilspieren beschermen je knieën bij lange afdalingen.
Your oxygen saturation is low; we're not going any higher today. | Je zuurstofsaturatie is laag; we gaan vandaag niet hoger.
Pulmonary edema at altitude can kill within hours if ignored. | Longoedeem op hoogte kan binnen enkele uren dodelijk zijn als je het negeert.
A false summit can crush your morale if you're not mentally prepared. | Een schijntop kan je moraal breken als je er mentaal niet op voorbereid bent.
The final ascent tests your mind more than your legs. | De laatste beklimming test je hoofd meer dan je benen.
Mountains teach you humility; they don't care how fit you are. | Bergen leren je nederigheid; het maakt ze niet uit hoe fit je bent.
The panoramic view from the summit made every painful step worth it. | Door het panoramische uitzicht vanaf de top was elke pijnlijke stap het waard.
There's something sublime about watching the sun rise above a sea of clouds. | Er is iets subliems aan de zon zien opkomen boven een wolkenzee.
Standing on the ridge, I felt both tiny and incredibly alive. | Op de bergkam voelde ik me piepklein en tegelijk ongelooflijk levend.
Mountaineering is ultimately about judgment, not bravery. | Bergbeklimmen draait uiteindelijk om beoordelingsvermogen, niet om moed.
Being foolhardy in the mountains isn't brave; it puts rescuers at risk too. | Roekeloos zijn in de bergen is niet dapper; het brengt ook reddingswerkers in gevaar.
Search and rescue teams are mostly volunteers who risk their own lives. | Zoek- en reddingsteams bestaan grotendeels uit vrijwilligers die hun eigen leven riskeren.
Guides have a duty of care, but every climber is responsible for their own decisions. | Gidsen hebben een zorgplicht, maar elke klimmer is verantwoordelijk voor zijn eigen beslissingen.
Before signing the waiver, read what the guide service is and isn't liable for. | Lees voordat je de afstandsverklaring tekent waarvoor de gidsenorganisatie wel en niet aansprakelijk is.
Experienced porters carry loads that would flatten most of us. | Ervaren dragers sjouwen ladingen waar de meesten van ons onder zouden bezwijken.
Tip your porters and guides generously; the work is brutal. | Geef je dragers en gidsen een royale fooi; het werk is zwaar.
The microclimate in this valley means fog rolls in almost every afternoon. | Door het microklimaat in dit dal komt er bijna elke middag mist opzetten.
The cloud forest is permanently damp, so everything you own will get wet. | Het nevelwoud is altijd vochtig, dus alles wat je bij je hebt wordt nat.
We had to bivouac under a rock overhang when darkness caught us. | Toen het donker werd, moesten we onder een overhangende rots bivakkeren.
In hindsight, we underestimated how long the descent would take. | Achteraf gezien hadden we onderschat hoe lang de afdaling zou duren.
Plan for the slowest person in the group, not the fastest. | Plan voor de langzaamste persoon in de groep, niet voor de snelste.
Communication on the trail matters as much as fitness. | Communicatie onderweg is net zo belangrijk als conditie.
Don't let ego push you past your limits. | Laat je ego je niet over je grenzen duwen.
A good hiking partner tells you the truth when you need to turn back. | Een goede wandelpartner zegt eerlijk wanneer je moet omkeren.
The trail was so overgrown that we lost it several times. | Het pad was zo overwoekerd dat we het meerdere keren kwijtraakten.
Volunteers spend weekends doing trail maintenance so the rest of us can hike safely. | Vrijwilligers besteden hun weekenden aan het onderhoud van paden, zodat de rest van ons veilig kan wandelen.
Trail fees help fund conservation and keep the huts running. | Bijdragen voor het pad helpen het natuurbehoud te financieren en de hutten open te houden.
Climate change is shrinking glaciers and shifting the treeline upward. | Door klimaatverandering krimpen gletsjers en schuift de boomgrens omhoog.
Endemic species here exist nowhere else on Earth. | Endemische soorten hier komen nergens anders op aarde voor.
I've learned more about myself on long trails than anywhere else. | Op lange tochten heb ik meer over mezelf geleerd dan waar dan ook.
You don't conquer a mountain; at best, it lets you visit. | Je verovert een berg niet; hooguit laat hij je op bezoek komen.
Getting to the summit is optional; getting back down is mandatory. | De top bereiken is optioneel; weer beneden komen is verplicht.
We were soaked, freezing and exhausted, yet none of us regretted it. | We waren doorweekt, ijskoud en uitgeput, maar niemand van ons had er spijt van.
Sharing a hard climb creates a bond that's hard to explain. | Samen een zware klim maken schept een band die moeilijk uit te leggen is.
I'd recommend starting with day hikes before attempting multi-day treks. | Ik raad aan om met dagtochten te beginnen voordat je meerdaagse trektochten probeert.
The physical challenge is real, but the mental challenge is even bigger. | De fysieke uitdaging is echt, maar de mentale uitdaging is nog groter.
Keeping a steady rhythm is more efficient than stopping and starting. | Een gelijkmatig ritme aanhouden is efficiënter dan steeds stoppen en weer beginnen.
We gained 1,200 meters in under five kilometers, which is brutal. | We stegen 1.200 meter in minder dan vijf kilometer, en dat is meedogenloos.
The descent was punishing on our knees and toes. | De afdaling was een marteling voor onze knieën en tenen.
Once we dropped below the treeline, the wind finally eased off. | Zodra we onder de boomgrens kwamen, nam de wind eindelijk af.
The scree slope was two steps forward, one step back. | Op de puinhelling was het twee stappen vooruit, één stap terug.
The via ferrata gave us the thrill of climbing without the technical skills. | De via ferrata gaf ons de kick van klimmen zonder technische vaardigheden.
After the trip, we shared the GPX track so others could follow our route. | Na de tocht deelden we het GPX-bestand zodat anderen onze route konden volgen.
Make sure someone at home knows when to raise the alarm if you don't check in. | Zorg dat iemand thuis weet wanneer hij alarm moet slaan als je je niet meldt.
A good risk assessment considers the weather, the terrain and the team. | Een goede risicobeoordeling houdt rekening met het weer, het terrein en het team.
Knowing when to say no is the most important mountaineering skill. | Weten wanneer je nee moet zeggen is de belangrijkste vaardigheid bij het bergbeklimmen.
The mountains will humble you, heal you and call you back. | De bergen maken je nederig, helen je en roepen je terug.
Every mountain has its own character; you have to learn to read it. | Elke berg heeft zijn eigen karakter; je moet hem leren lezen.
I've never felt more grateful for a warm bowl of noodles than after that climb. | Ik ben nooit zo dankbaar geweest voor een warme kom noedels als na die klim.
The pristine lake was worth the two-day trek to reach it. | Het ongerepte meer was de tweedaagse trektocht ernaartoe waard.
Respect the mountain, respect the locals and respect the rules. | Respecteer de berg, de plaatselijke bevolking en de regels.
We cut the trip short because one of us showed signs of altitude sickness. | We braken de tocht af omdat een van ons tekenen van hoogteziekte vertoonde.
The wind on the exposed ridge was strong enough to knock us off balance. | De wind op de onbeschutte bergkam was sterk genoeg om ons uit balans te brengen.
A long day in the mountains requires far more calories than people expect. | Een lange dag in de bergen vraagt veel meer calorieën dan mensen verwachten.
We agreed as a team that any one of us could call off the climb. | We spraken als team af dat ieder van ons de klim kon afblazen.
`,
});
