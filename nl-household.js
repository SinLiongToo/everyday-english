// 荷蘭文對照（Nederlands）：居家用品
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
addDutch("household", {
  words: `
toothbrush | de tandenborstel | Ik heb een nieuwe tandenborstel nodig.
toothpaste | de tandpasta | De tandpasta is op.
shampoo | de shampoo | Deze shampoo ruikt lekker.
toilet paper | het wc-papier | Koop wat wc-papier, alsjeblieft.
hair dryer | de föhn | Mag ik je föhn lenen?
comb | de kam | Waar is mijn kam?
access card | de toegangspas | Ik heb mijn toegangspas thuis laten liggen.
key card | de sleutelkaart | Met je sleutelkaart open je de hotelkamer.
phone case | het telefoonhoesje | Ik heb net een nieuw telefoonhoesje gekocht.
screen protector | de screenprotector | Ik moet mijn screenprotector vervangen.
charging cable | de oplaadkabel | Ik kan mijn oplaadkabel niet vinden.
earbuds | de oordopjes | Ik heb mijn oordopjes altijd bij me.
power bank | de powerbank | Heb je een powerbank die ik mag lenen?
wallet | de portemonnee | Ik heb mijn portemonnee in de auto laten liggen.
conditioner | de conditioner | Gebruik conditioner na de shampoo.
body wash | de douchegel | Ik vind deze douchegel fijn.
razor | het scheermes | Papa scheert zich elke ochtend met een scheermes.
tissue | de tissue; het papieren zakdoekje | Mag ik een zakdoekje?
cotton swab | het wattenstaafje | Steek geen wattenstaafje in je oor.
bucket | de emmer | Vul de emmer met water.
mop | de dweil | Maak de vloer schoon met een dweil.
sponge | de spons | Was de afwas met een spons.
dustpan | het blik | Gebruik de bezem en het blik.
trash bag | de vuilniszak | We hebben meer vuilniszakken nodig.
basket | de mand | Doe de vuile kleren in de mand.
bottle | de fles | Vul de fles met water.
jar | de pot | Doe de koekjes in een pot.
can | het blik | Maak het blik tonijn open.
can opener | de blikopener | Waar is de blikopener?
pot | de pan (kookpan) | Kook water in een pan.
pan | de koekenpan | Bak het ei in een koekenpan.
kettle | de waterkoker | Zet de waterkoker aan.
teapot | de theepot | Oma heeft een prachtige theepot.
mug | de mok | Ik drink thee uit een grote mok.
cutting board | de snijplank | Snijd de groenten op de snijplank.
rice cooker | de rijstkoker | Elk Taiwanees huishouden heeft een rijstkoker.
toaster | de broodrooster | Doe het brood in de broodrooster.
blender | de blender | Maak een smoothie in de blender.
dishwasher | de vaatwasser | Zet de borden in de vaatwasser.
washing machine | de wasmachine | De wasmachine staat op het balkon.
iron | het strijkijzer | Het strijkijzer is heet. Pas op.
vacuum cleaner | de stofzuiger | De stofzuiger maakt veel lawaai.
remote control | de afstandsbediening | Waar is de afstandsbediening?
light bulb | de gloeilamp | Vervang de gloeilamp.
flashlight | de zaklamp | Houd een zaklamp bij de hand voor tyfoons.
candle | de kaars | Steek een kaars aan.
matches | de lucifers | Houd lucifers buiten bereik van kinderen.
lighter | de aansteker | Heb je een aansteker?
hammer | de hamer | Sla de spijker erin met een hamer.
nail | de spijker | Hang het schilderij aan een spijker.
screwdriver | de schroevendraaier | Ik heb een schroevendraaier nodig.
ladder | de ladder | Klim voorzichtig op de ladder.
tape | het plakband | Plak de doos dicht met plakband.
string | het touw | Bind het vast met touw.
needle | de naald | Naai het met naald en draad.
thread | de draad | Ik heb zwarte draad nodig.
safety pin | de veiligheidsspeld | Maak het vast met een veiligheidsspeld.
calendar | de kalender | Schrijf het op de kalender.
photo frame | de fotolijst | Ik heb een nieuwe fotolijst gekocht.
vase | de vaas | Zet de bloemen in een vaas.
plant | de plant | Geef de plant elke dag water.
cushion | het kussen | De bank heeft twee kussens.
rug | het kleed | De hond slaapt op het kleed.
drawer | de la | De lepels liggen in de la.
cabinet | de kast | De kopjes staan in de kast.
bookcase | de boekenkast | De boekenkast is vol.
hook | de haak | Hang je tas aan de haak.
doormat | de deurmat | Veeg je voeten op de deurmat.
umbrella stand | de paraplubak | Zet je paraplu in de paraplubak.
alarm clock | de wekker | Zet de wekker op zes uur.
scale | de weegschaal | Ga op de weegschaal staan.
thermometer | de thermometer | Gebruik een thermometer om te kijken of je koorts hebt.
medicine | het medicijn | Neem je medicijn na het eten.
bandage | het verband; de pleister | Doe een pleister op de snee.
mask | het mondkapje | Draag een mondkapje als je ziek bent.
hand cream | de handcrème | Mijn handen zijn droog. Ik heb handcrème nodig.
towel | de handdoek | Droog je handen af met een handdoek.
soap | de zeep | Was je handen met zeep.
cup | het kopje | Ik heb een kopje nodig voor mijn thee.
spoon | de lepel | Eet de soep met een lepel.
fork | de vork | Mag ik een vork?
plate | het bord | Leg de taart op een bord.
bowl | de kom | Ik wil een kom rijst.
chopsticks | de eetstokjes | Ik eet noedels met eetstokjes.
napkin | het servet | Hier is een servet.
tray | het dienblad | Ze droeg de kopjes op een dienblad.
glue | de lijm | Gebruik lijm om het papier vast te plakken.
scissors | de schaar | Knip het met een schaar.
ruler | de liniaal | Trek een lijn met een liniaal.
pen | de pen | Mag ik een pen lenen?
pencil | het potlood | Schrijf je naam met potlood.
eraser | de gum | Ik heb een gum nodig.
notebook | het schrift | Ik schrijf in mijn schrift.
envelope | de envelop | Doe de brief in een envelop.
stamp | de postzegel | Je hebt een postzegel nodig om dit te versturen.
lamp | de lamp | Doe de lamp aan.
fan | de ventilator | De ventilator maakt te veel lawaai.
heater | de verwarming; het kacheltje | Zet de verwarming aan. Het is koud.
clock | de klok | De klok hangt aan de muur.
mirror | de spiegel | Kijk in de spiegel.
brush | de borstel | Maak de schoenen schoon met een borstel.
dustbin | de vuilnisbak | Gooi het in de vuilnisbak.
lock | het slot | Is het slot van de deur kapot?
key ring | de sleutelring | Mijn sleutels zitten aan een sleutelring.
slippers | de pantoffels; de sloffen | Draag pantoffels in huis.
toy | het speelgoed | Ruim je speelgoed op.
sticky note | het plakbriefje | Ik heb een plakbriefje voor je op de koelkast achtergelaten.
piggy bank | de spaarpot | Ik stop muntjes in mijn spaarpot.
`,
  phrases: `
Where do you keep the scissors? | Waar bewaar je de schaar?
We're out of toilet paper. | Het wc-papier is op.
Can you hand me a towel? | Kun je me een handdoek aangeven?
Where is the remote control? | Waar is de afstandsbediening?
Can you pass me the scissors? | Kun je me de schaar aangeven?
The cups are in the cupboard. | De kopjes staan in de kast.
Put the plates in the sink. | Zet de borden in de gootsteen.
Wash the dishes, please. | Doe de afwas, alsjeblieft.
Dry the dishes with a towel. | Droog de afwas af met een theedoek.
We need more toilet paper. | We hebben meer wc-papier nodig.
The soap is next to the sink. | De zeep ligt naast de wastafel.
Where is my toothbrush? | Waar is mijn tandenborstel?
I need a new toothbrush. | Ik heb een nieuwe tandenborstel nodig.
The towel is wet. | De handdoek is nat.
Get a clean towel. | Pak een schone handdoek.
Turn on the fan. | Zet de ventilator aan.
Turn off the TV. | Zet de tv uit.
The TV is too loud. | De tv staat te hard.
Turn it down, please. | Zet hem zachter, alsjeblieft.
Charge your phone. | Laad je telefoon op.
Where is the charger? | Waar is de oplader?
The battery is dead. | De batterij is leeg.
Plug it in. | Steek de stekker erin.
Unplug the iron. | Haal de stekker van het strijkijzer eruit.
Put the milk in the fridge. | Zet de melk in de koelkast.
The fridge is empty. | De koelkast is leeg.
Heat it in the microwave. | Warm het op in de magnetron.
Two minutes in the microwave. | Twee minuten in de magnetron.
Boil some water in the kettle. | Kook wat water in de waterkoker.
Don't touch the stove. It's hot. | Raak het fornuis niet aan. Het is heet.
Turn off the gas. | Draai het gas uit.
Use the rice cooker. | Gebruik de rijstkoker.
The washing machine is full. | De wasmachine is vol.
Put your clothes in the basket. | Doe je kleren in de mand.
Sweep the floor. | Veeg de vloer.
Where's the broom? | Waar is de bezem?
Mop the kitchen floor. | Dweil de keukenvloer.
Vacuum the carpet. | Zuig het tapijt.
Dust the shelves. | Stof de planken af.
The trash can is full. | De vuilnisbak is vol.
Put a new bag in the trash can. | Doe een nieuwe zak in de vuilnisbak.
Put it in the recycling bin. | Gooi het in de bak voor gescheiden afval.
Hang it on the hook. | Hang het aan de haak.
Put the shoes on the shoe rack. | Zet de schoenen in het schoenenrek.
I need a pillow. | Ik heb een kussen nodig.
Can I have another blanket? | Mag ik nog een deken?
Change the sheets. | Verschoon het bed.
Close the curtains. | Doe de gordijnen dicht.
Open the curtains. | Doe de gordijnen open.
The lamp is broken. | De lamp is kapot.
Change the light bulb. | Vervang de gloeilamp.
Where's the flashlight? | Waar is de zaklamp?
Use a hanger for your shirt. | Hang je overhemd aan een kleerhanger.
The mirror is dirty. | De spiegel is vies.
Look in the mirror. | Kijk in de spiegel.
Get a chair. | Pak een stoel.
Sit on the sofa. | Ga op de bank zitten.
Put the book on the shelf. | Zet het boek op de plank.
The clock is slow. | De klok loopt achter.
Set the alarm for six. | Zet de wekker op zes uur.
Turn off the alarm clock. | Zet de wekker uit.
I need a pen. | Ik heb een pen nodig.
Do you have some tape? | Heb je wat plakband?
Where's the trash bag? | Waar is de vuilniszak?
Use the hair dryer. | Gebruik de föhn.
The shampoo is empty. | De shampoo is op.
Buy some toothpaste. | Koop wat tandpasta.
Put the cups on the tray. | Zet de kopjes op het dienblad.
Use a cutting board. | Gebruik een snijplank.
Be careful with the knife. | Pas op met het mes.
Pass me a bowl. | Geef me een kom aan.
Get a spoon and a fork. | Pak een lepel en een vork.
The pan is dirty. | De pan is vies.
Fill the pot with water. | Vul de pan met water.
Where's the bottle opener? | Waar is de flesopener?
Put the lid on. | Doe het deksel erop.
Take a tissue. | Neem een zakdoekje.
Wipe the table. | Veeg de tafel af.
Use a sponge. | Gebruik een spons.
Put the bucket in the bathroom. | Zet de emmer in de badkamer.
Turn on the heater. | Zet de verwarming aan.
Close the drawer. | Doe de la dicht.
Open the box. | Maak de doos open.
Put your toys in the box. | Doe je speelgoed in de doos.
Where's my umbrella? | Waar is mijn paraplu?
Hang the keys by the door. | Hang de sleutels bij de deur.
I can't find the key. | Ik kan de sleutel niet vinden.
Fold the towels. | Vouw de handdoeken op.
This drawer is stuck. | Deze la zit vast.
We need a new kettle. | We hebben een nieuwe waterkoker nodig.
The iron is hot. | Het strijkijzer is heet.
Put the plant by the window. | Zet de plant bij het raam.
Water the plants. | Geef de planten water.
The vase is on the table. | De vaas staat op tafel.
Don't break the glass. | Breek het glas niet.
Sweep up the broken glass. | Veeg het gebroken glas op.
Plug in the lamp. | Steek de stekker van de lamp in het stopcontact.
The fan is too strong. | De ventilator staat te hard.
Use the stepladder. | Gebruik het trapje.
Put the dishes away. | Ruim de afwas op.
The remote isn't working. | De afstandsbediening doet het niet.
I can't find my glasses. | Ik kan mijn bril niet vinden.
I forgot my access card at home. | Ik heb mijn toegangspas thuis vergeten.
I just bought a new phone case. | Ik heb net een nieuw telefoonhoesje gekocht.
I want to change my phone case. | Ik wil een ander telefoonhoesje.
I need to replace my screen protector. | Ik moet mijn screenprotector vervangen.
Did you bring your phone charger? | Heb je je telefoonoplader meegenomen?
I can't find my charging cable. | Ik kan mijn oplaadkabel niet vinden.
I always carry my earbuds with me. | Ik heb mijn oordopjes altijd bij me.
Do you have a power bank I can borrow? | Heb je een powerbank die ik mag lenen?
I left my wallet in the car. | Ik heb mijn portemonnee in de auto laten liggen.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("household", {
  words: `
detergent | het wasmiddel | Gebruik minder wasmiddel voor kleine wassen.
extension cord | het verlengsnoer | Steek de lamp in het verlengsnoer.
ironing board | de strijkplank | Zet de strijkplank in de slaapkamer neer.
drying rack | het droogrek | Hang de overhemden op het droogrek.
first aid kit | de verbandtrommel; de EHBO-doos | Houd een EHBO-doos in de keuken.
batteries | de batterijen | De afstandsbediening heeft nieuwe batterijen nodig.
dish soap | het afwasmiddel | Het afwasmiddel is bijna op.
bleach | het bleekmiddel | Meng bleekmiddel niet met andere schoonmaakmiddelen.
fabric softener | de wasverzachter | Wasverzachter maakt handdoeken zacht en luchtig.
stain remover | de vlekkenverwijderaar | Probeer een vlekkenverwijderaar op de koffievlek.
laundry bag | de waszak | Doe fijne was in een waszak.
clothespin | de wasknijper | Gebruik wasknijpers als het hard waait.
dryer | de droger | Stop geen wol in de droger.
lint roller | de pluizenroller | Gebruik een pluizenroller om kattenhaar te verwijderen.
storage box | de opbergdoos | Winterkleren gaan in een opbergdoos.
hamper | de wasmand | Gooi je sokken in de wasmand.
cleaning cloth | de schoonmaakdoek | Veeg de tafel af met een schoonmaakdoek.
rubber gloves | de rubberen handschoenen | Draag rubberen handschoenen als je de wc schrobt.
toilet brush | de wc-borstel | De wc-borstel staat achter de wc.
plunger | de ontstopper | De wc is verstopt. Waar is de ontstopper?
air freshener | de luchtverfrisser | De luchtverfrisser ruikt naar lavendel.
insect repellent | het insectenwerend middel | Smeer muggenmelk op voordat je gaat wandelen.
electric fly swatter | de elektrische vliegenmepper | Elk huis in Taiwan heeft een elektrische vliegenmepper.
mousetrap | de muizenval | We hebben een muizenval in de keuken gezet.
food container | het vershoudbakje | Doe de restjes in een vershoudbakje.
plastic wrap | de vershoudfolie | Dek de kom af met vershoudfolie.
aluminum foil | het aluminiumfolie | Wikkel de vis in aluminiumfolie.
thermos | de thermosfles | Ik neem hete thee mee in een thermosfles.
ladle | de soeplepel | Schep de soep op met een soeplepel.
spatula | de spatel | Draai de pannenkoek om met een spatel.
tongs | de tang | Gebruik een tang om het vlees om te draaien.
peeler | de dunschiller | Schil de wortels met een dunschiller.
grater | de rasp | Rasp de kaas met een rasp.
strainer | het vergiet | Giet de noedels af in een vergiet.
measuring cup | de maatbeker | Gebruik een maatbeker voor de bloem.
apron | het schort | Draag een schort als je kookt.
oven mitt | de ovenwant | Gebruik een ovenwant om de bakplaat eruit te halen.
air fryer | de airfryer | We maken friet in de airfryer.
electric kettle | de elektrische waterkoker | De elektrische waterkoker kookt water in twee minuten.
water dispenser | de waterautomaat | Op kantoor staat een waterautomaat.
range hood | de afzuigkap | Zet de afzuigkap aan als je bakt.
freezer | de vriezer | Het ijs ligt in de vriezer.
power strip | de stekkerdoos | Steek de tv en de spelcomputer in de stekkerdoos.
plug | de stekker | Trek de stekker eruit voordat je de ventilator schoonmaakt.
socket | het stopcontact | Er is geen stopcontact bij het bed.
charger | de oplader | Ik ben mijn telefoonoplader vergeten.
adapter | de adapter; de verloopstekker | In het Verenigd Koninkrijk heb je een verloopstekker nodig.
smoke detector | de rookmelder | Test elke maand de rookmelder.
fire extinguisher | de brandblusser | Houd een brandblusser in de keuken.
toolbox | de gereedschapskist | De hamer ligt in de gereedschapskist.
wrench | de moersleutel | Draai de leiding vast met een moersleutel.
pliers | de tang | Buig het draad met een tang.
drill | de boormachine | We hebben een boormachine nodig om de plank op te hangen.
screw | de schroef | Er zit een schroef los.
tape measure | de rolmaat | Meet het raam op met een rolmaat.
superglue | de secondelijm | Repareer het oor van de mok met secondelijm.
sewing kit | het naaisetje | Ik bewaar een naaisetje in mijn la.
coat rack | de kapstok | Hang je jas aan de kapstok.
shoe rack | het schoenenrek | Zet je schoenen in het schoenenrek.
bedsheet | het laken | Verschoon de lakens elke week.
duvet | het dekbed | Ik heb een dikker dekbed nodig voor de winter.
mattress | de matras | Deze matras is te zacht.
pillowcase | de kussensloop | Was de kussenslopen ook.
blinds | de jaloezieën | Doe de jaloezieën dicht; de zon is te fel.
nightlight | het nachtlampje | De kinderen slapen met een nachtlampje.
doorstop | de deurstopper | Gebruik een deurstopper om de deur open te houden.
kitchen roll | de keukenrol | Veeg het op met keukenrol.
paper towel | het papieren doekje | Pak een papieren doekje om je handen te drogen.
dish rack | het afdruiprek | Zet de schone borden in het afdruiprek.
cutlery tray | de bestekbak | De vorken gaan in de bestekbak.
spice rack | het kruidenrek | Het kruidenrek hangt naast het fornuis.
kitchen timer | de kookwekker | Zet de kookwekker op tien minuten.
garbage disposal | de afvalvermaler | Doe geen botten in de afvalvermaler.
recycling bin | de bak voor gescheiden afval | Flessen gaan in de bak voor gescheiden afval.
step stool | het opstapje | Gebruik het opstapje om bij de bovenste plank te komen.
feather duster | de plumeau | Ze maakte de planken schoon met een plumeau.
squeegee | de trekker (wisser) | Gebruik een trekker om het douchescherm schoon te maken.
scrub brush | de schrobber | Schrob de vloer met een schrobber.
steel wool | de staalwol | Staalwol haalt aangebrand eten uit pannen.
baking soda | de baking soda | Baking soda verwijdert vieze luchtjes.
vinegar | de azijn | Witte azijn is goed om ramen te lappen.
disinfectant | het desinfectiemiddel | Veeg de tafel af met desinfectiemiddel.
hand sanitizer | de handgel | Houd handgel in je tas.
wet wipes | de vochtige doekjes | Vochtige doekjes zijn handig met kleine kinderen.
cotton pad | het wattenschijfje | Verwijder je make-up met een wattenschijfje.
nail clippers | de nagelknipper | Waar is de nagelknipper?
tweezers | het pincet | Ik haalde de splinter eruit met een pincet.
shower cap | de douchemuts | Draag een douchemuts om je haar droog te houden.
bath mat | de badmat | De badmat voorkomt dat je uitglijdt.
towel rack | het handdoekrek | Hang je handdoek aan het handdoekrek.
soap dispenser | de zeeppomp | De zeeppomp is leeg.
toothbrush holder | de tandenborstelhouder | Zet je tandenborstel in de tandenborstelhouder.
laundry basket | de wasmand | Doe je vuile kleren in de wasmand.
garment steamer | de kledingstomer | Een kledingstomer is sneller dan een strijkijzer.
sewing machine | de naaimachine | Mijn oma gebruikt nog steeds haar oude naaimachine.
glue gun | het lijmpistool | Ik heb de lijst gerepareerd met een lijmpistool.
duct tape | de ducttape | Met ducttape kun je bijna alles repareren.
zip tie | het tiewrap | Gebruik een tiewrap om de kabels te bundelen.
curtain rod | de gordijnroede | De gordijnroede is naar beneden gevallen.
coaster | de onderzetter | Zet je drankje op een onderzetter.
clean as a whistle | brandschoon | De keuken is brandschoon.
everything but the kitchen sink | het hele huis | Ze nam zowat het hele huis mee.
sweep it under the rug | het onder het tapijt vegen | Veeg het niet onder het tapijt.
a new broom sweeps clean | nieuwe bezems vegen schoon | Nieuwe bezems vegen schoon, dus de nieuwe manager veranderde alles.
on the back burner | op een laag pitje | Laten we dit plan op een laag pitje zetten.
air your dirty laundry | de vuile was buiten hangen | Hang je vuile was niet online buiten.
spick and span | spic en span | Het huis is spic en span voor de gasten.
out like a light | meteen vertrokken (in slaap) | Ik was gisteravond meteen vertrokken.
bright spark | de slimmerik (ironisch) | Welke slimmerik heeft de deur open laten staan?
a watched pot never boils | wie wacht, verveelt zich | Stop met kijken. Een pot waar je naar staart, kookt nooit.
the pot calling the kettle black | de pot verwijt de ketel dat hij zwart is | Dat is de pot die de ketel verwijt dat hij zwart ziet.
from scratch | van de grond af; zelfgemaakt | Ik heb deze soep helemaal zelf gemaakt.
a storm in a teacup | een storm in een glas water | Hun ruzie was een storm in een glas water.
on the shelf | in de ijskast | Het project staat voorlopig in de ijskast.
hang by a thread | aan een zijden draadje hangen | De oude plank lijkt aan een zijden draadje te hangen.
`,
  phrases: `
The light bulb in the hallway burned out. | De lamp in de gang is doorgebrand.
Could you unplug the iron when you're done? | Wil je de stekker van het strijkijzer eruit halen als je klaar bent?
The vacuum cleaner isn't picking anything up. | De stofzuiger zuigt niets op.
The washing machine is making a weird noise. | De wasmachine maakt een raar geluid.
The dishwasher isn't draining properly. | De vaatwasser pompt het water niet goed weg.
I think the fridge door isn't closing all the way. | Ik denk dat de koelkastdeur niet helemaal dichtgaat.
The freezer needs defrosting. | De vriezer moet ontdooid worden.
The microwave sparks when I use it. | De magnetron vonkt als ik hem gebruik.
Don't put metal in the microwave. | Doe geen metaal in de magnetron.
The vacuum cleaner has lost its suction. | De stofzuiger heeft geen zuigkracht meer.
Empty the dust container before it gets full. | Leeg het stofreservoir voordat het vol is.
The robot vacuum keeps getting stuck under the sofa. | De robotstofzuiger blijft onder de bank vastlopen.
We should get an air purifier. | We zouden een luchtreiniger moeten kopen.
Change the filter every three months. | Vervang het filter elke drie maanden.
The dehumidifier tank is full again. | Het reservoir van de luchtontvochtiger is weer vol.
The air conditioner needs cleaning. | De airco moet schoongemaakt worden.
The remote needs new batteries. | De afstandsbediening heeft nieuwe batterijen nodig.
Do we have any AA batteries? | Hebben we AA-batterijen?
The extension cord is overloaded. | Het verlengsnoer is overbelast.
Don't plug too many things into one socket. | Sluit niet te veel apparaten op één stopcontact aan.
The fuse blew again. | De zekering is weer doorgeslagen.
The circuit breaker tripped. | De stroomonderbreker is gesprongen.
I need an adapter for this plug. | Ik heb een verloopstekker nodig voor deze stekker.
The water filter needs replacing. | Het waterfilter moet vervangen worden.
The faucet is dripping. | De kraan druppelt.
The toilet keeps running. | De wc blijft doorlopen.
We need a plunger. | We hebben een ontstopper nodig.
The drain is blocked with hair. | De afvoer is verstopt met haar.
The shower head needs descaling. | De douchekop moet ontkalkt worden.
Vinegar works well for removing limescale. | Azijn werkt goed tegen kalkaanslag.
Baking soda is great for cleaning. | Baking soda is heel goed om mee schoon te maken.
Don't mix bleach with other cleaners. | Meng bleekmiddel niet met andere schoonmaakmiddelen.
Keep cleaning products out of reach of children. | Houd schoonmaakmiddelen buiten bereik van kinderen.
Wear gloves when you use this cleaner. | Draag handschoenen als je dit middel gebruikt.
I prefer eco-friendly detergents. | Ik heb liever milieuvriendelijke wasmiddelen.
How much detergent should I use? | Hoeveel wasmiddel moet ik gebruiken?
Use the gentle cycle for delicates. | Gebruik het fijnwasprogramma voor fijne was.
Separate the whites from the colors. | Houd de witte was apart van de bonte was.
The dryer shrank my sweater. | Mijn trui is gekrompen in de droger.
I'll hang the laundry up to dry. | Ik hang de was op om te drogen.
The clothes rack is full. | Het droogrek is vol.
Can you fold the laundry? | Kun je de was opvouwen?
We need more hangers. | We hebben meer kleerhangers nodig.
I bought some storage boxes to organize the closet. | Ik heb opbergdozen gekocht om de kast op te ruimen.
Vacuum storage bags save a lot of space. | Vacuümzakken besparen veel ruimte.
Let's put the winter clothes away. | Laten we de winterkleren opbergen.
The kitchen drawers are a mess. | De keukenlades zijn een puinhoop.
Where do we keep the spare light bulbs? | Waar bewaren we de reservelampen?
The toolbox is in the storage room. | De gereedschapskist staat in de berging.
I need a screwdriver to fix this. | Ik heb een schroevendraaier nodig om dit te maken.
Do we have a hammer and some nails? | Hebben we een hamer en wat spijkers?
Measure it with the tape measure first. | Meet het eerst op met de rolmaat.
The chair is wobbly. | De stoel wiebelt.
Tighten the screws on the table legs. | Draai de schroeven van de tafelpoten vast.
This furniture needs to be assembled. | Deze meubels moeten in elkaar gezet worden.
The instructions are really confusing. | De handleiding is echt verwarrend.
There's a part missing. | Er ontbreekt een onderdeel.
The mattress is too soft for me. | De matras is te zacht voor mij.
I bought a new pillow for my neck pain. | Ik heb een nieuw kussen gekocht vanwege mijn nekpijn.
Flip the mattress every few months. | Draai de matras om de paar maanden om.
Wash the bedding once a week. | Was het beddengoed één keer per week.
These blackout curtains help me sleep. | Deze verduisteringsgordijnen helpen me slapen.
The non-stick pan is scratched. | De antiaanbakpan zit vol krassen.
Use a wooden spatula on non-stick pans. | Gebruik een houten spatel in antiaanbakpannen.
The kitchen knife is blunt. | Het keukenmes is bot.
We need to sharpen the knives. | We moeten de messen slijpen.
Store leftovers in airtight containers. | Bewaar restjes in luchtdichte bakjes.
Glass containers are better than plastic. | Glazen bakjes zijn beter dan plastic.
Label the containers with the date. | Zet de datum op de bakjes.
The kitchen scale is great for baking. | De keukenweegschaal is ideaal om mee te bakken.
The air fryer is my favorite gadget. | De airfryer is mijn favoriete apparaat.
The coffee machine needs descaling. | Het koffiezetapparaat moet ontkalkt worden.
I'd like to get a stand mixer. | Ik wil graag een keukenmachine.
Small appliances take up a lot of counter space. | Kleine apparaten nemen veel ruimte op het aanrecht in.
We should get a smart plug for the lamp. | We zouden een slimme stekker voor de lamp moeten kopen.
The smoke detector needs testing. | De rookmelder moet getest worden.
Keep a fire extinguisher in the kitchen. | Houd een brandblusser in de keuken.
Check the gas valve before you go to bed. | Controleer de gaskraan voordat je naar bed gaat.
The first aid kit is in the bathroom cabinet. | De EHBO-doos staat in het badkamerkastje.
We're out of plasters. | De pleisters zijn op.
Let's make a shopping list of things we need. | Laten we een boodschappenlijstje maken van wat we nodig hebben.
We always run out of dish soap. | Het afwasmiddel is altijd op.
Buying in bulk is cheaper. | In het groot kopen is goedkoper.
The warranty covers repairs for two years. | De garantie dekt reparaties gedurende twee jaar.
Keep the receipt in case it breaks. | Bewaar de bon voor het geval het kapotgaat.
Is it worth fixing or should we buy a new one? | Is het de moeite waard om te repareren of kopen we een nieuwe?
It's cheaper to replace it than to repair it. | Vervangen is goedkoper dan repareren.
How do I dispose of old batteries? | Hoe kom ik van oude batterijen af?
Large items have to be booked for collection. | Voor grofvuil moet je een ophaalafspraak maken.
Let's donate the things we don't use. | Laten we de spullen die we niet gebruiken weggeven.
This drawer is full of random cables. | Deze la ligt vol met allerlei kabels.
I can never find the right charger. | Ik kan nooit de juiste oplader vinden.
Let's get a cable organizer. | Laten we een kabelorganizer kopen.
The rug collects a lot of dust. | Het kleed verzamelt veel stof.
The doormat keeps the floor clean. | De deurmat houdt de vloer schoon.
I put a hook behind the door for bags. | Ik heb een haak achter de deur gehangen voor tassen.
These shelves are perfect for small spaces. | Deze planken zijn perfect voor kleine ruimtes.
Everything has its place in this house. | Alles heeft zijn eigen plek in dit huis.
Could you show me how to use the washing machine? | Kun je me laten zien hoe de wasmachine werkt?
The rice cooker has a timer, so dinner will be ready when we get home. | De rijstkoker heeft een timer, dus het eten is klaar als we thuiskomen.
`,
});

// ---------- 高級 Advanced ----------
addDutch("household", {
  words: `
air purifier | de luchtreiniger | Een luchtreiniger helpt bij allergieën.
water filter | het waterfilter | Vervang het waterfilter elke drie maanden.
circuit breaker | de stroomonderbreker | De stroomonderbreker sprong eruit toen we twee kachels aanzetten.
surge protector | de overspanningsbeveiliging | Sluit je computer aan op een overspanningsbeveiliging.
warranty | de garantie | De koelkast valt nog onder de garantie.
ergonomic | ergonomisch | Ik heb een ergonomische bureaustoel gekocht.
induction cooktop | de inductiekookplaat | Een inductiekookplaat verwarmt de pan rechtstreeks.
heat pump | de warmtepomp | Een warmtepompboiler bespaart energie.
water heater | de boiler; de geiser | De gasgeiser heeft een afvoer nodig.
tankless | zonder voorraadvat (doorstroom-) | Een doorstroomtoestel geeft onbeperkt warm water.
smart plug | de slimme stekker | Met een slimme stekker zet je apparaten uit via je telefoon.
robot vacuum | de robotstofzuiger | De robotstofzuiger maakt schoon terwijl wij werken.
voice assistant | de spraakassistent | Vraag de spraakassistent om de lichten uit te doen.
standby power | het sluipverbruik | Sluipverbruik loopt over een jaar flink op.
energy label | het energielabel | Kijk naar het energielabel voordat je koopt.
wattage | het wattage | Wat is het wattage van deze kachel?
voltage | de spanning; het voltage | Controleer de spanning voordat je een buitenlands apparaat aansluit.
overload | overbelasten | Overbelast de stekkerdoos niet.
short circuit | de kortsluiting | Water veroorzaakte kortsluiting.
grounding | de aarding | De wasmachine moet goed geaard zijn.
gas leak | het gaslek | Als je een gaslek ruikt, doe dan de ramen open.
carbon monoxide | de koolmonoxide | Hang een koolmonoxidemelder bij de geiser.
ventilation fan | de ventilator; de afzuiging | Laat de afzuiging draaien na het douchen.
caulk | de kit; kitten | Kit het bad opnieuw af om lekkage te stoppen.
grout | de voeg; het voegsel | De voegen tussen de tegels zijn beschimmeld.
sealant | de afdichtingskit | Breng afdichtingskit aan rond het raamkozijn.
upholstery | de bekleding | De bekleding van de bank zit vol vlekken.
stain-resistant | vlekbestendig | Kies een vlekbestendige stof als je kinderen hebt.
hypoallergenic | hypoallergeen | We hebben hypoallergene kussens gekocht.
dust mite | de huisstofmijt | Was beddengoed heet om huisstofmijt te doden.
antibacterial | antibacterieel | Deze snijplank is antibacterieel.
non-stick | antiaanbak- | Gebruik geen metalen gerei in een antiaanbakpan.
cast iron | het gietijzer | Een gietijzeren pan gaat een leven lang mee.
stainless steel | het roestvrij staal | Roestvrij staal roest niet.
BPA-free | BPA-vrij | Koop BPA-vrije drinkflessen.
disposable | wegwerp- | Vermijd wegwerpbestek.
reusable | herbruikbaar | Neem een herbruikbare tas mee naar de winkel.
compost bin | de compostbak | We gooien fruitschillen in de compostbak.
declutter | opruimen; ontspullen | Elke lente ontspullen we het huis.
minimalism | het minimalisme | Minimalisme betekent alleen bezitten wat je nodig hebt.
storage solution | de opbergoplossing | Dozen onder het bed zijn een prima opbergoplossing.
space-saving | ruimtebesparend | We hebben een ruimtebesparende klaptafel gekocht.
modular | modulair | Modulaire planken kun je makkelijk anders neerzetten.
flat-pack | de bouwpakketmeubels | Bouwpakketmeubels zijn goedkoop maar lastig in elkaar te zetten.
assemble | in elkaar zetten | Het duurde drie uur om de kledingkast in elkaar te zetten.
instruction manual | de handleiding | Lees eerst de handleiding.
troubleshoot | het probleem opsporen | Spoor het probleem met de printer op voordat je de helpdesk belt.
malfunction | de storing | De vaatwasser heeft een storing.
spare part | het reserveonderdeel | Voor dit model worden geen reserveonderdelen meer gemaakt.
planned obsolescence | de geplande veroudering | Geplande veroudering dwingt ons nieuwe telefoons te kopen.
right to repair | het recht op reparatie | De beweging voor het recht op reparatie groeit.
extended warranty | de verlengde garantie | Is de verlengde garantie het waard?
trade-in | de inruil | De winkel biedt inruil aan voor oude koelkasten.
e-waste | het elektronisch afval | Recycle je elektronisch afval op de juiste manier.
household chemicals | de huishoudelijke chemicaliën | Bewaar huishoudelijke chemicaliën buiten bereik van kinderen.
childproof | kindveilig | We hebben alle kastjes kindveilig gemaakt.
non-slip | antislip | Leg een antislipmat in de douche.
grab bar | de wandbeugel | Monteer een wandbeugel voor oudere ouders.
durability | de duurzaamheid; de levensduur | Bij een wasmachine is levensduur belangrijker dan de prijs.
maintenance schedule | het onderhoudsschema | Volg het onderhoudsschema van de airco.
descale | ontkalken | Ontkalk de waterkoker één keer per maand.
limescale | de kalkaanslag | Hard water laat kalkaanslag achter op de kraan.
aerator | de perlator | Maak de perlator van de kraan schoon voor een betere waterstraal.
ambient lighting | de sfeerverlichting | Sfeerverlichting maakt de kamer gezellig.
dimmer | de dimmer | Installeer een dimmer in de slaapkamer.
blackout curtains | de verduisteringsgordijnen | Verduisteringsgordijnen helpen nachtwerkers slapen.
dehumidifier | de luchtontvochtiger | De luchtontvochtiger vult elke dag een tank water.
humidifier | de luchtbevochtiger | Een luchtbevochtiger helpt bij droog weer.
HEPA filter | het HEPA-filter | Deze stofzuiger heeft een HEPA-filter.
air quality monitor | de luchtkwaliteitsmeter | De luchtkwaliteitsmeter toont de PM2.5-waarden.
programmable | programmeerbaar | De kachel heeft een programmeerbare timer.
inverter | de inverter | Een inverter-airco verbruikt minder stroom.
kilowatt-hour | het kilowattuur | Op de rekening staat hoeveel kilowattuur we verbruikt hebben.
power outage | de stroomstoring | Houd een zaklamp bij de hand voor het geval van een stroomstoring.
backup generator | de noodgenerator | Het ziekenhuis heeft een noodgenerator.
lithium battery | de lithiumbatterij | Een beschadigde lithiumbatterij kan vlam vatten.
fire blanket | de blusdeken | Houd een blusdeken in de keuken.
emergency kit | het noodpakket | Ons noodpakket bevat water, eten en een radio.
go-bag | de noodtas | Zet in het tyfoonseizoen een noodtas bij de deur.
shelf-stable | lang houdbaar | Lang houdbare melk hoeft niet in de koelkast.
vacuum sealer | de vacuümsealer | Een vacuümsealer houdt eten langer vers.
pressure cooker | de snelkookpan | Een snelkookpan maakt stoofpot in de helft van de tijd.
slow cooker | de slowcooker | Ik laat de slowcooker aanstaan terwijl ik werk.
food processor | de keukenmachine | Hak de groenten fijn in de keukenmachine.
stand mixer | de staande mixer | Een staande mixer maakt bakken veel makkelijker.
espresso machine | het espressoapparaat | Het espressoapparaat moet regelmatig ontkalkt worden.
milk frother | de melkopschuimer | Gebruik de melkopschuimer voor een cappuccino.
water softener | de waterontharder | Een waterontharder vermindert kalkaanslag.
septic tank | de septic tank; de beerput | De septic tank moet om de paar jaar geleegd worden.
drain cleaner | de ontstopper (middel) | Ontstoppingsmiddel kan oude leidingen beschadigen.
enzyme cleaner | de enzymreiniger | Enzymreinigers verwijderen vlekken van huisdieren.
fragrance-free | parfumvrij | Ik koop parfumvrij wasmiddel voor mijn gevoelige huid.
biodegradable | biologisch afbreekbaar | Deze vuilniszakken zijn biologisch afbreekbaar.
refillable | navulbaar | Navulbare flessen verminderen plastic afval.
zero-waste | afvalvrij | Ze probeert afvalvrij te leven.
subscription | het abonnement | We krijgen koffiecups via een abonnement.
bulk buying | het in het groot kopen | In het groot kopen bespaart geld op wc-papier.
inventory | de inventaris | Ik houd een inventaris bij van wat er in de vriezer ligt.
home insurance | de opstal- en inboedelverzekering | De woonverzekering dekt brand en diefstal.
smoke alarm | de rookmelder | Test de rookmelder één keer per maand.
come out in the wash | wel goedkomen | Maak je geen zorgen, het komt allemaal wel goed.
like a bull in a china shop | als een olifant in een porseleinkast | Hij is als een olifant in een porseleinkast in de keuken.
throw in the towel | de handdoek in de ring gooien | Ik ben nog niet klaar om de handdoek in de ring te gooien.
plug away | gestaag doorwerken | Werk gewoon gestaag door, dan kom je er wel.
not the sharpest knife in the drawer | niet de snuggerste | Hij is niet de snuggerste.
put a lid on it | hou je mond; stil | Stil even; de baby slaapt.
recharge your batteries | je batterij opladen | Neem een week vrij om je batterij op te laden.
in hot water | in de problemen | Hij zit in de problemen omdat hij de vaas heeft gebroken.
wet blanket | de spelbreker | Wees geen spelbreker.
dirty laundry | de vuile was | Elke familie heeft wat vuile was.
the last straw | de druppel die de emmer doet overlopen | De kapotte wasmachine was de druppel die de emmer deed overlopen.
needle in a haystack | een speld in een hooiberg | Mijn oorbel vinden is als zoeken naar een speld in een hooiberg.
off the wall | excentriek; vreemd | Zijn ideeën zijn een beetje excentriek.
on pins and needles | op hete kolen zitten | Ik zit op hete kolen tot de uitslag er is.
under the carpet | onder het tapijt | Ze probeerden het probleem onder het tapijt te vegen.
`,
  phrases: `
It's more cost-effective to repair it than to replace it. | Repareren is voordeliger dan vervangen.
Look for appliances with a high energy-efficiency rating. | Kies apparaten met een hoog energielabel.
Decluttering made our small apartment feel twice as big. | Door te ontspullen voelt ons kleine appartement twee keer zo groot.
Smart appliances can be controlled remotely from your phone. | Slimme apparaten kun je op afstand met je telefoon bedienen.
I'm not convinced we need a fridge that connects to the internet. | Ik ben er niet van overtuigd dat we een koelkast met internet nodig hebben.
Every connected device is a potential security risk. | Elk verbonden apparaat is een mogelijk veiligheidsrisico.
Voice assistants are always listening, which makes some people uneasy. | Spraakassistenten luisteren altijd mee, en daar voelen sommige mensen zich ongemakkelijk bij.
Energy-efficient appliances cost more upfront but save money long term. | Energiezuinige apparaten kosten eerst meer, maar besparen op lange termijn geld.
Check the energy label before buying a new appliance. | Kijk naar het energielabel voordat je een nieuw apparaat koopt.
Standby power accounts for a surprising share of electricity use. | Sluipverbruik is een verrassend groot deel van het stroomverbruik.
Inverter air conditioners are far more efficient. | Inverter-airco's zijn veel efficiënter.
Planned obsolescence means products are designed to fail. | Geplande veroudering betekent dat producten ontworpen zijn om kapot te gaan.
Many appliances are deliberately hard to repair. | Veel apparaten zijn met opzet moeilijk te repareren.
The right-to-repair movement is gaining momentum. | De beweging voor het recht op reparatie wint terrein.
Spare parts are often unavailable after a few years. | Reserveonderdelen zijn na een paar jaar vaak niet meer te krijgen.
Manufacturers void the warranty if you open the device. | Fabrikanten laten de garantie vervallen als je het apparaat openmaakt.
E-waste is one of the fastest-growing waste streams. | Elektronisch afval is een van de snelst groeiende afvalstromen.
Old electronics contain valuable and toxic materials. | Oude elektronica bevat waardevolle en giftige stoffen.
Single-use plastics are being phased out. | Wegwerpplastic wordt uitgefaseerd.
I've switched to refillable cleaning products. | Ik ben overgestapt op navulbare schoonmaakmiddelen.
Microfiber cloths shed tiny fibers in the wash. | Microvezeldoekjes verliezen in de was kleine vezels.
Many common cleaners contain harsh chemicals. | Veel gewone schoonmaakmiddelen bevatten agressieve chemicaliën.
Indoor air can be more polluted than outdoor air. | Binnenlucht kan meer vervuild zijn dan buitenlucht.
Proper ventilation reduces mold and humidity. | Goede ventilatie vermindert schimmel en vocht.
Mold spores can trigger allergies and asthma. | Schimmelsporen kunnen allergieën en astma uitlokken.
A HEPA filter captures very fine particles. | Een HEPA-filter vangt heel fijne deeltjes op.
Carbon monoxide detectors are essential if you use gas. | Koolmonoxidemelders zijn onmisbaar als je gas gebruikt.
Gas water heaters must be installed outdoors or well ventilated. | Gasgeisers moeten buiten worden geïnstalleerd of goed geventileerd zijn.
Old wiring can be a serious fire hazard. | Oude bedrading kan ernstig brandgevaar opleveren.
Overloaded power strips are a common cause of house fires. | Overbelaste stekkerdozen zijn een veelvoorkomende oorzaak van woningbranden.
Lithium batteries can overheat if damaged. | Lithiumbatterijen kunnen oververhit raken als ze beschadigd zijn.
Never leave devices charging overnight on the bed. | Laat apparaten nooit 's nachts op bed opladen.
Childproofing involves covering sockets and securing furniture. | Kindveilig maken betekent stopcontacten afdekken en meubels vastzetten.
Tall furniture should be anchored to the wall. | Hoge meubels moeten aan de muur worden vastgezet.
Non-slip mats reduce the risk of falls in the bathroom. | Antislipmatten verkleinen de kans op vallen in de badkamer.
Grab bars make bathrooms safer for older people. | Wandbeugels maken badkamers veiliger voor ouderen.
Minimalism is about owning only what adds value to your life. | Minimalisme draait om alleen bezitten wat waarde toevoegt aan je leven.
The KonMari method asks whether an item sparks joy. | De KonMari-methode vraagt of een voorwerp je vreugde geeft.
Clutter can have a real effect on mental well-being. | Rommel kan echt invloed hebben op je mentale welzijn.
We accumulate far more stuff than we realize. | We verzamelen veel meer spullen dan we beseffen.
A one-in, one-out rule keeps clutter under control. | De regel 'één erin, één eruit' houdt rommel onder controle.
Good storage is about accessibility, not just capacity. | Goede opbergruimte draait om bereikbaarheid, niet alleen om capaciteit.
Built-in storage makes better use of awkward spaces. | Ingebouwde opbergruimte benut lastige hoeken beter.
Modular furniture adapts as your needs change. | Modulaire meubels passen zich aan als je behoeften veranderen.
Flat-pack furniture rarely survives a move. | Bouwpakketmeubels overleven zelden een verhuizing.
Solid wood furniture can last for generations. | Massief houten meubels kunnen generaties lang meegaan.
Cheap furniture is often a false economy. | Goedkope meubels zijn vaak duurkoop.
Ergonomic chairs are worth the investment if you work from home. | Ergonomische stoelen zijn de investering waard als je thuiswerkt.
The right lighting can transform a room. | De juiste verlichting kan een kamer compleet veranderen.
Warm light is more relaxing in the evening. | Warm licht is 's avonds ontspannender.
Blue light at night can disrupt your sleep. | Blauw licht 's avonds kan je slaap verstoren.
A good mattress is an investment in your health. | Een goede matras is een investering in je gezondheid.
Natural materials tend to age more gracefully. | Natuurlijke materialen verouderen meestal mooier.
Cast iron pans last a lifetime with proper care. | Gietijzeren pannen gaan bij goed onderhoud een leven lang mee.
Non-stick coatings have raised health concerns. | Antiaanbaklagen roepen gezondheidszorgen op.
Stainless steel is more durable than aluminum. | Roestvrij staal is duurzamer dan aluminium.
Some plastics can leach chemicals when heated. | Sommige plastics kunnen bij verhitting chemicaliën afgeven.
Never microwave food in plastic containers. | Warm eten nooit op in plastic bakjes in de magnetron.
Household chores are rarely divided equally. | Huishoudelijke taken worden zelden eerlijk verdeeld.
Invisible labor includes planning and remembering what needs doing. | Onzichtbaar werk omvat plannen en onthouden wat er moet gebeuren.
We use a shared app to track household tasks. | We gebruiken een gedeelde app om huishoudelijke taken bij te houden.
Outsourcing chores frees up time but costs money. | Klusjes uitbesteden levert tijd op, maar kost geld.
A cleaner comes in every other week. | Er komt om de week een schoonmaker.
Appliances have dramatically reduced time spent on housework. | Apparaten hebben de tijd voor huishoudelijk werk enorm verminderd.
The washing machine arguably changed society more than the internet. | De wasmachine heeft de samenleving misschien meer veranderd dan internet.
Subscription models are spreading to household goods. | Abonnementsmodellen rukken op naar huishoudelijke producten.
Automatic refills mean you never run out of essentials. | Door automatisch bijbestellen raak je nooit zonder basisproducten.
Online reviews of appliances can be unreliable. | Online recensies van apparaten kunnen onbetrouwbaar zijn.
Extended warranties are rarely worth the money. | Verlengde garanties zijn zelden het geld waard.
Second-hand appliances can be a bargain, but they're a gamble. | Tweedehands apparaten kunnen een koopje zijn, maar het is een gok.
Repair cafés help people fix things instead of throwing them away. | Repair Cafés helpen mensen dingen te repareren in plaats van weg te gooien.
I've learned to do basic repairs myself. | Ik heb geleerd eenvoudige reparaties zelf te doen.
Tutorial videos have made DIY repairs much easier. | Instructievideo's hebben zelf repareren veel makkelijker gemaakt.
Some jobs are best left to a professional. | Sommige klussen kun je beter aan een vakman overlaten.
Electrical work should only be done by a licensed electrician. | Elektrisch werk mag alleen door een erkende elektricien worden gedaan.
Hard water shortens the lifespan of appliances. | Hard water verkort de levensduur van apparaten.
Regular maintenance prevents costly breakdowns. | Regelmatig onderhoud voorkomt dure storingen.
The filter should be cleaned every couple of weeks. | Het filter moet om de paar weken worden schoongemaakt.
Descaling regularly keeps the kettle working efficiently. | Door regelmatig te ontkalken blijft de waterkoker efficiënt werken.
Mothballs are toxic, so I use cedar instead. | Mottenballen zijn giftig, dus ik gebruik cederhout.
Silica gel packets help keep cupboards dry. | Silicagelzakjes helpen kasten droog te houden.
The house smells musty after the rainy season. | Na het regenseizoen ruikt het huis muf.
Essential oil diffusers aren't safe around some pets. | Geurverspreiders met etherische olie zijn niet veilig voor sommige huisdieren.
Scented candles can affect indoor air quality. | Geurkaarsen kunnen de luchtkwaliteit binnen beïnvloeden.
Houseplants won't purify the air as much as people claim. | Kamerplanten zuiveren de lucht minder dan mensen beweren.
Labeling everything makes life easier for the whole family. | Alles labelen maakt het leven makkelijker voor het hele gezin.
A well-organized kitchen makes cooking far less stressful. | Een goed georganiseerde keuken maakt koken veel minder stressvol.
I keep an inventory of what's in the freezer. | Ik houd bij wat er in de vriezer ligt.
The pantry is stocked for emergencies. | De voorraadkast is gevuld voor noodgevallen.
Every household should have an emergency kit. | Elk huishouden zou een noodpakket moeten hebben.
Keep a supply of water and batteries in case of a typhoon. | Houd een voorraad water en batterijen aan voor het geval van een tyfoon.
We stocked up on essentials before the storm. | We sloegen voor de storm basisproducten in.
Panic buying leads to shortages of household goods. | Hamsteren leidt tot tekorten aan huishoudelijke producten.
The price of household essentials has gone up a lot. | De prijs van huishoudelijke basisproducten is flink gestegen.
Store brands are often just as good as name brands. | Huismerken zijn vaak net zo goed als A-merken.
Packaging accounts for a large part of household waste. | Verpakkingen vormen een groot deel van het huishoudelijk afval.
Refill stations let you bring your own containers. | Bij navulstations kun je je eigen verpakkingen meenemen.
A well-designed object makes everyday life a little easier. | Een goed ontworpen voorwerp maakt het dagelijks leven net iets makkelijker.
Good design is often invisible until it's missing. | Goed ontwerp valt vaak pas op als het ontbreekt.
Robot vacuums map your home, which raises questions about data. | Robotstofzuigers brengen je huis in kaart, wat vragen oproept over data.
`,
});

addDutch("household", {
  words: `
fill the sink | de gootsteen vullen | Vul de gootsteen met warm sop.
inspect | controleren | Controleer elk glas op vlekken.
shake off | afschudden | Schud het water eraf voordat je het glas wegzet.
wipe down | afnemen | Neem het aanrecht af nadat je hebt afgewassen.
dish towel | de theedoek | Droog de borden af met een schone theedoek.
plug the drain | de afvoer afsluiten | Sluit de afvoer af voordat je de gootsteen vult.
submerge | onderdompelen | Dompel de pan onder in heet water om het vet los te weken.
scour | schuren | Je moet die pan schuren om de aangebrande rijst eraf te krijgen.
brush out | uitborstelen | Borstel de binnenkant van het glas uit.
bottle brush | de flessenborstel | Gebruik een flessenborstel om de hoge glazen schoon te maken.
wring out | uitwringen | Wring de vaatdoek uit en hang hem te drogen.
`,
  phrases: `
Fill the sink with hot, soapy water. | Vul de gootsteen met heet sop.
Hold the glass up to the light and check for spots. | Houd het glas tegen het licht en kijk of er vlekken op zitten.
Shake the water off the glass. | Schud het water van het glas.
Empty the food scraps into the trash. | Gooi de etensresten in de vuilnisbak.
Hang the dish towel on the rail to dry. | Hang de theedoek aan het rekje om te drogen.
Wipe down the sink when you're done. | Neem de gootsteen af als je klaar bent.
Put the plug in before you fill the sink. | Doe de stop erin voordat je de gootsteen vult.
Let the pan soak in hot water for ten minutes. | Laat de pan tien minuten in heet water weken.
Make sure the pan is fully submerged. | Zorg dat de pan helemaal onder water staat.
The rice is burnt on. You'll have to scour it. | De rijst is aangebrand. Je zult moeten schuren.
Pull the plug and let the water drain. | Trek de stop eruit en laat het water weglopen.
Wring out the sponge before you put it away. | Wring de spons uit voordat je hem opbergt.
`,
});
