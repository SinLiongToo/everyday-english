// 荷蘭文對照（Nederlands）：露營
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
addDutch("camping", {
  words: `
camping | het kamperen | We gaan elke zomer kamperen.
camp | kamperen | Laten we bij het meer kamperen.
tent | de tent | We zetten de tent op voor het donker werd.
campsite | de kampeerplaats | Onze kampeerplaats ligt naast de rivier.
campfire | het kampvuur | We zaten rond het kampvuur.
sleeping bag | de slaapzak | Mijn slaapzak is warm.
pillow | het kussen | Ik ben mijn kussen vergeten.
mat | de slaapmat | Leg een matje onder je slaapzak.
flashlight | de zaklamp | Neem een zaklamp mee.
headlamp | de hoofdlamp | Met een hoofdlamp heb je je handen vrij.
lantern | de lantaarn | Hang de lantaarn in de tent.
battery | de batterij | De batterij is leeg.
backpack | de rugzak | Mijn rugzak is zwaar.
water bottle | de drinkfles | Vul je drinkfles.
cup | de beker | Geef me even een beker.
plate | het bord | We gebruikten papieren bordjes.
pot | de pan; de kookpot | Kook water in de pan.
pan | de koekenpan | Bak de eieren in de koekenpan.
stove | het kooktoestel; het brandertje | Steek het brandertje voorzichtig aan.
grill | de grill | Leg het vlees op de grill.
barbecue | de barbecue | We hielden een barbecue op de camping.
charcoal | de houtskool | We hebben meer houtskool nodig.
wood | het hout | Verzamel wat droog hout.
match | de lucifer | De lucifers zijn nat geworden.
lighter | de aansteker | Heb je een aansteker?
marshmallow | de marshmallow | Laten we marshmallows roosteren!
sausage | de worst | De worstjes zijn klaar.
instant noodles | de instantnoedels | We aten instantnoedels als avondeten.
snack | de snack | Ik heb veel snacks meegenomen.
cooler | de koelbox | Bewaar de drankjes in de koelbox.
ice | het ijs | Koop onderweg wat ijs.
table | de tafel | Zet de tafel hier neer.
chair | de stoel | Neem een klapstoel mee.
blanket | de deken | Het is koud. Pak een deken.
jacket | de jas | Neem een warme jas mee.
raincoat | de regenjas | Pak voor de zekerheid een regenjas in.
umbrella | de paraplu | Een paraplu is ook handig.
hat | de hoed | Draag een hoed in de zon.
sunscreen | de zonnebrandcrème | Smeer je in met zonnebrandcrème.
bug spray | de insectenspray | Gebruik 's avonds insectenspray.
mosquito | de mug | De muggen zijn verschrikkelijk.
bug | het beestje; het insect | Er zit een beestje in mijn tent!
ant | de mier | Mieren hebben ons eten gevonden.
spider | de spin | Er zit een spin op de tent.
snake | de slang | Pas op voor slangen.
bird | de vogel | Vogels maakten me vroeg wakker.
star | de ster | Kijk eens naar al die sterren!
moon | de maan | De maan is zo helder.
sky | de lucht; de hemel | De lucht is vannacht helder.
night | de nacht | De nacht was stil.
morning | de ochtend | De ochtendlucht is fris.
sunrise | de zonsopgang | Laten we opstaan voor de zonsopgang.
sunset | de zonsondergang | De zonsondergang was prachtig.
mountain | de berg | We kampeerden op een berg.
forest | het bos | De camping ligt in een bos.
tree | de boom | Hang de kleren aan een boom.
river | de rivier | Zwem niet in de rivier.
lake | het meer | Het meer is heel kalm.
beach | het strand | We kampeerden op het strand.
rock | de rots | Ga op die grote rots zitten.
grass | het gras | Zet de tent op het gras.
ground | de grond | De grond is nat.
mud | de modder | Mijn schoenen zitten onder de modder.
rain | de regen | Het heeft de hele nacht geregend.
wind | de wind | De wind is erg sterk.
cold | koud | 's Nachts wordt het koud.
hot | heet; warm | Het is te warm in de tent.
wet | nat | Mijn sokken zijn nat.
dry | droog | Houd je kleren droog.
toilet | het toilet | Waar is het toilet?
shower | de douche | Is er een warme douche?
sink | de gootsteen; de afwasbak | Was de afwas bij de afwasbak.
trash | het afval | Neem je afval mee naar huis.
trash bag | de vuilniszak | Neem extra vuilniszakken mee.
map | de kaart | Kijk op de kaart.
trail | het pad | Blijf op het pad.
hike | wandelen; een trektocht maken | Laten we naar de waterval wandelen.
waterfall | de waterval | De waterval is prachtig.
walk | de wandeling | Laten we een wandeling maken.
car | de auto | Parkeer de auto bij de tent.
park | parkeren | Waar kunnen we parkeren?
rope | het touw | Bind het vast met een touw.
knife | het mes | Wees voorzichtig met het mes.
first aid kit | de verbandtrommel; de EHBO-doos | Waar is de EHBO-doos?
towel | de handdoek | Ik heb een droge handdoek nodig.
toothbrush | de tandenborstel | Ik ben mijn tandenborstel vergeten.
socks | de sokken | Neem extra sokken mee.
boots | de laarzen; de wandelschoenen | Draag wandelschoenen.
fun | leuk | Kamperen is zo leuk!
quiet | stil | Na tien uur graag stilte.
noisy | luidruchtig | Onze buren zijn luidruchtig.
neighbor | de buurman; de buurvrouw | Onze buurman leende ons een lamp.
dog | de hond | Mogen we onze hond meenemen?
family | het gezin; de familie | We gaan met het gezin kamperen.
friend | de vriend | Ik ben met vrienden gaan kamperen.
weekend | het weekend | We gaan dit weekend kamperen.
book | reserveren | We moeten een kampeerplaats reserveren.
check in | inchecken | Inchecken na 13.00 uur.
check out | uitchecken | Uitchecken is om 11.00 uur.
fishing | het vissen | We gingen vissen bij het meer.
gloves | de handschoenen | Draag handschoenen als je brandhout verzamelt.
lip balm | de lippenbalsem | De wind heeft mijn lippen uitgedroogd. Heb je lippenbalsem?
sunglasses | de zonnebril | Vergeet je zonnebril niet.
cap | de pet | Draag een pet om de zon uit je gezicht te houden.
long sleeves | de lange mouwen | Lange mouwen houden de beestjes op afstand.
long pants | de lange broek | Draag een lange broek in hoog gras.
itchy | jeukerig | Mijn benen jeuken zo!
itch | de jeuk | Probeer niet aan de jeukende plek te zitten.
scratch | krabben | Niet krabben, anders wordt het erger.
bite | de beet | Ik heb een muggenbeet op mijn arm.
sting | de steek | Een bijensteek doet echt pijn.
bee | de bij | Er zit een bij op je hoed!
lotion | de lotion | Smeer wat lotion op je droge handen.
cream | de crème | Deze crème stopt de jeuk.
spray | spuiten; de spray | Spuit het op je armen en benen.
bandage | de pleister; het verband | Doe een pleister op die snee.
cut | de snee | Ik heb een kleine snee in mijn hand.
running shoes | de hardloopschoenen | Deze hardloopschoenen zijn heel licht.
sweat | het zweet | Ik ben helemaal bezweet.
sweaty | bezweet | Mijn shirt is zo bezweet.
hand sanitizer | de handgel | Gebruik handgel als er geen water is.
mask | het mondkapje | Draag een mondkapje op de stoffige weg.
whistle | het fluitje | Hang een fluitje aan je rugzak.
earplugs | de oordopjes | Neem oordopjes mee voor als je buren snurken.
tissue | het papieren zakdoekje | Mag ik een zakdoekje?
`,
  phrases: `
Let's go camping this weekend! | Laten we dit weekend gaan kamperen!
Where should we camp? | Waar zullen we kamperen?
I've never been camping before. | Ik heb nog nooit gekampeerd.
Did you bring the tent? | Heb je de tent meegenomen?
Let's put up the tent here. | Laten we de tent hier opzetten.
The ground here is flat. | De grond is hier vlak.
Help me hold this pole. | Help me deze stok vast te houden.
Where's the hammer? | Waar is de hamer?
The tent is ready! | De tent staat!
It's bigger than I thought. | Hij is groter dan ik dacht.
Put your shoes outside the tent. | Zet je schoenen buiten de tent.
Close the door so bugs don't get in. | Doe de rits dicht, zodat er geen beestjes binnenkomen.
Is it going to rain tonight? | Gaat het vannacht regenen?
I'm hungry. What's for dinner? | Ik heb honger. Wat eten we vanavond?
Let's have a barbecue. | Laten we barbecueën.
Can you light the fire? | Kun jij het vuur aansteken?
The fire won't start. | Het vuur wil niet aangaan.
The wood is wet. | Het hout is nat.
Blow on it gently. | Blaas er zachtjes op.
The meat smells great! | Het vlees ruikt heerlijk!
Is it cooked yet? | Is het al gaar?
Not yet. Wait a minute. | Nog niet. Wacht even.
Pass me a plate, please. | Geef me even een bord, alsjeblieft.
Do you want some coffee? | Wil je koffie?
Let's boil some water. | Laten we wat water koken.
Be careful, it's hot! | Pas op, het is heet!
Let's roast marshmallows. | Laten we marshmallows roosteren.
Mine is burned! | De mijne is verbrand!
This is the best part of camping. | Dit is het leukste van kamperen.
Look at the stars! | Kijk naar de sterren!
I've never seen so many stars. | Ik heb nog nooit zoveel sterren gezien.
The moon is so bright tonight. | De maan is vannacht zo helder.
It's getting cold. | Het wordt koud.
Put on your jacket. | Doe je jas aan.
I'm going to bed. | Ik ga naar bed.
Good night. Sleep well. | Welterusten. Slaap lekker.
Where's my flashlight? | Waar is mijn zaklamp?
I need to go to the toilet. | Ik moet naar de wc.
Can you come with me? It's dark. | Kun je met me meegaan? Het is donker.
What was that noise? | Wat was dat voor geluid?
It's just the wind. | Het is gewoon de wind.
I couldn't sleep last night. | Ik kon vannacht niet slapen.
The ground was too hard. | De grond was te hard.
The birds woke me up. | De vogels maakten me wakker.
Good morning! Did you sleep well? | Goedemorgen! Heb je goed geslapen?
Let's watch the sunrise. | Laten we naar de zonsopgang kijken.
The air is so fresh. | De lucht is zo fris.
What's for breakfast? | Wat eten we als ontbijt?
I'll make eggs and toast. | Ik maak eieren en toast.
Who wants hot chocolate? | Wie wil er warme chocolademelk?
Let's go for a walk. | Laten we een wandeling maken.
Don't go too far. | Ga niet te ver weg.
Stay on the trail. | Blijf op het pad.
Watch your step. | Kijk uit waar je loopt.
Is the water clean? | Is het water schoon?
Don't drink the river water. | Drink het rivierwater niet.
Can we swim here? | Mogen we hier zwemmen?
It's too dangerous to swim here. | Het is hier te gevaarlijk om te zwemmen.
Watch out for snakes. | Pas op voor slangen.
I got bitten by a mosquito. | Ik ben door een mug gestoken.
Do you have bug spray? | Heb je insectenspray?
There are ants everywhere! | Er zitten overal mieren!
Close the food box. | Doe de voedselbox dicht.
Don't feed the animals. | Voer de dieren niet.
A monkey took our bread! | Een aap heeft ons brood gepakt!
Put on some sunscreen. | Smeer je in met zonnebrandcrème.
Drink more water. | Drink meer water.
Did you bring a raincoat? | Heb je een regenjas meegenomen?
It's starting to rain! | Het begint te regenen!
Get inside the tent! | Ga de tent in!
My sleeping bag is wet. | Mijn slaapzak is nat.
Let's dry our clothes in the sun. | Laten we onze kleren in de zon laten drogen.
Where can we wash the dishes? | Waar kunnen we afwassen?
Is there a hot shower? | Is er een warme douche?
The toilets are very clean. | De toiletten zijn heel schoon.
Please be quiet. People are sleeping. | Wees alsjeblieft stil. Er slapen mensen.
Our neighbors are very friendly. | Onze buren zijn heel vriendelijk.
Can I borrow your lighter? | Mag ik je aansteker lenen?
Thanks for sharing your food. | Bedankt dat je je eten wilde delen.
Take your trash with you. | Neem je afval mee.
Don't leave anything behind. | Laat niets achter.
Let's pack up. | Laten we inpakken.
Help me fold the tent. | Help me de tent op te vouwen.
Is everything in the car? | Zit alles in de auto?
Did we forget anything? | Zijn we iets vergeten?
That was so much fun! | Dat was zo leuk!
Let's come back next month. | Laten we volgende maand terugkomen.
The kids loved it. | De kinderen vonden het geweldig.
Can we bring the dog next time? | Mag de hond de volgende keer mee?
I need a shower and a real bed. | Ik heb een douche en een echt bed nodig.
How much is one night? | Hoeveel kost één nacht?
Do we need to book? | Moeten we reserveren?
What time can we check in? | Hoe laat kunnen we inchecken?
Check out is at 11. | Uitchecken is om elf uur.
Where can we park? | Waar kunnen we parkeren?
Is there electricity at our site? | Is er stroom op onze plek?
Can we rent a tent here? | Kunnen we hier een tent huren?
Do you sell ice? | Verkoopt u ijs?
Is there a store nearby? | Is er een winkel in de buurt?
This place is beautiful. | Deze plek is prachtig.
Don't forget your gloves. | Vergeet je handschoenen niet.
Wear gloves when you carry firewood. | Draag handschoenen als je brandhout draagt.
My lips are dry. Do you have lip balm? | Mijn lippen zijn droog. Heb je lippenbalsem?
Put on your sunglasses. The sun is strong. | Zet je zonnebril op. De zon is fel.
Wear a hat and long sleeves. | Draag een hoed en lange mouwen.
Wear long pants in the grass. | Draag een lange broek in het gras.
I got bitten all over! | Ik ben overal gestoken!
This bite is so itchy. | Deze beet jeukt zo.
Don't scratch it. | Niet krabben.
Can I use your bug spray? | Mag ik je insectenspray gebruiken?
Spray it on your clothes too. | Spuit het ook op je kleren.
Don't spray it near your eyes. | Spuit het niet in de buurt van je ogen.
Did you put on sunscreen? | Heb je je ingesmeerd?
Put some on your neck and ears too. | Smeer ook wat op je nek en oren.
My face is getting red. | Mijn gezicht wordt rood.
A bee stung me! | Ik ben door een bij gestoken!
Does it hurt? | Doet het pijn?
I cut my finger. | Ik heb in mijn vinger gesneden.
Do you have a bandage? | Heb je een pleister?
Wash your hands first. | Was eerst je handen.
I'm so sweaty. | Ik ben zo bezweet.
My feet hurt in these shoes. | Mijn voeten doen pijn in deze schoenen.
Keep a whistle on your backpack. | Hang een fluitje aan je rugzak.
I brought earplugs. | Ik heb oordopjes meegenomen.
Put the bug spray in the car. | Leg de insectenspray in de auto.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("camping", {
  words: `
pitch a tent | een tent opzetten | We deden er een uur over om de tent op te zetten.
take down the tent | de tent afbreken | Laten we na het ontbijt de tent afbreken.
tent peg | de tentharing | We zijn twee tentharingen kwijtgeraakt.
mallet | de rubberen hamer | Sla de haringen in met de rubberen hamer.
guy line | de scheerlijn | Span de scheerlijnen aan.
tent pole | de tentstok | Eén tentstok is verbogen.
rainfly | het buitendoek; het regenzeil | Doe het buitendoek erover voor het geval het gaat regenen.
inner tent | de binnentent | De binnentent heeft een gaasdeur.
groundsheet | het grondzeil | Leg eerst het grondzeil neer.
tarp | het zeil | Span een zeil boven de tafel.
sleeping pad | de slaapmat | Een dikke slaapmat houdt je warm.
air mattress | het luchtbed | Het luchtbed liep leeg.
camping chair | de kampeerstoel | Deze kampeerstoelen vouwen klein op.
folding table | de klaptafel | Klap de klaptafel uit.
camp stove | het kampeerkooktoestel | Het kooktoestel werkt op gasbusjes.
butane canister | het butaangasbusje | Neem twee gasbusjes mee.
portable gas stove | het draagbare gasstel | We kookten hotpot op een draagbaar gasstel.
cookware | het kookgerei | Pak het kookgerei in deze doos.
kettle | de waterkoker; de ketel | Het water in de ketel kookt.
dutch oven | de gietijzeren braadpan | Ze bakte brood in een gietijzeren braadpan.
fire pit | de vuurplaats | Maak alleen vuur in de vuurplaats.
firewood | het brandhout | Kunnen we hier brandhout kopen?
kindling | het aanmaakhout | Begin met klein aanmaakhout.
smoke | de rook | De rook waait steeds in mijn gezicht.
ashes | de as | Zorg dat de as afgekoeld is.
campground | de camping | Deze camping heeft 40 plaatsen.
reservation | de reservering | Heeft u een reservering?
site number | het plaatsnummer | Ons plaatsnummer is B12.
deposit | de aanbetaling | We hebben online een aanbetaling gedaan.
cancellation policy | de annuleringsvoorwaarden | Bekijk de annuleringsvoorwaarden voordat je boekt.
facilities | de voorzieningen | De voorzieningen zijn heel schoon.
power outlet | het stopcontact; de stroomaansluiting | Heeft onze plaats een stroomaansluiting?
quiet hours | de nachtrust; de stiltetijd | De stiltetijd begint om 22.00 uur.
campground owner | de campingeigenaar | De campingeigenaar was heel vriendelijk.
glamping | de glamping | We probeerden glamping voor de verjaardag van mijn moeder.
car camping | het kamperen bij de auto | Kamperen met de auto is makkelijker met kinderen.
wild camping | het wildkamperen | Wildkamperen is hier niet toegestaan.
backpacking | de trektocht met rugzak | We maakten een trektocht van drie dagen.
mountain hut | de berghut | We overnachtten in een berghut.
permit | de vergunning | Je hebt een vergunning nodig om deze berg te beklimmen.
trailhead | het beginpunt van de route | We spraken om 6 uur af bij het beginpunt van de route.
elevation | de hoogte | De hoogte is hier 2.000 meter.
altitude sickness | de hoogteziekte | Hij kreeg hoogteziekte en had hoofdpijn.
hypothermia | de onderkoeling | Natte kleren kunnen onderkoeling veroorzaken.
layer | de laag | Draag laagjes, geen dikke jas.
fleece | de fleece | Neem een fleecetrui mee voor de avond.
down jacket | het donsjack | Het is koud. Trek je donsjack aan.
waterproof | waterdicht | Is je tent waterdicht?
windproof | winddicht | Ik heb een winddichte jas nodig.
condensation | de condens | Er zat condens binnen in de tent.
dew | de dauw | Het gras is nat van de dauw.
humid | vochtig | Het is erg vochtig vannacht.
thunderstorm | het onweer | Er komt een middagonweer aan.
typhoon | de tyfoon | De reis werd afgelast vanwege een tyfoon.
flash flood | de plotselinge overstroming | Kampeer niet bij de rivier. Het water kan plotseling stijgen.
riverbed | de rivierbedding | Kampeer nooit in een rivierbedding.
landslide | de aardverschuiving | Een aardverschuiving blokkeerde de weg.
weather forecast | de weersverwachting | Bekijk de weersverwachting voordat je gaat.
signal | het bereik | Hier boven is geen bereik.
power bank | de powerbank | Neem een powerbank mee.
solar panel | het zonnepaneel | We laden onze telefoons op met een zonnepaneel.
water filter | het waterfilter | Gebruik een waterfilter voor beekwater.
boiled water | het gekookte water | Drink alleen gekookt water.
stream | de beek | We wasten ons gezicht in de beek.
leech | de bloedzuiger | Er zat een bloedzuiger op mijn been.
hornet | de hoornaar | Blijf uit de buurt van hoornaars.
biting midge | de knut | Knutten zijn erger dan muggen.
wild boar | het wilde zwijn | We hoorden 's nachts een wild zwijn.
monkey | de aap | Een aap heeft ons brood gestolen.
firefly | de vuurvlieg | Kijk, een vuurvliegje!
stargazing | het sterrenkijken | De lucht is perfect om sterren te kijken.
milky way | de Melkweg | Van hieruit kun je de Melkweg zien.
sea of clouds | de wolkenzee | We werden wakker boven een wolkenzee.
scenery | het landschap | Het landschap is geweldig.
hammock | de hangmat | Ik deed een dutje in de hangmat.
campfire song | het kampvuurlied | We zongen kampvuurliedjes.
ghost story | het spookverhaal | Vertel ons een spookverhaal!
s'mores | de s'mores | Laten we s'mores maken.
cast-iron | gietijzeren | Gietijzeren pannen zijn zwaar.
skewer | de spies | Rijg het vlees aan spiesen.
aluminum foil | het aluminiumfolie | Wikkel de maïs in aluminiumfolie.
cutting board | de snijplank | Neem een kleine snijplank mee.
dish soap | het afwasmiddel | Gebruik biologisch afbreekbaar afwasmiddel.
wet wipes | de vochtige doekjes | Vochtige doekjes zijn handig bij het kamperen.
packing list | de paklijst | Laten we een paklijst maken.
gear | de uitrusting | Onze kampeeruitrusting vult de hele auto.
rent | huren | Op de camping kun je tenten huren.
beginner | de beginner | We zijn beginnende kampeerders.
experienced | ervaren | Mijn oom is een ervaren kampeerder.
setup | het opzetten | Het opzetten duurde twee uur.
pack up | inpakken | Laten we inpakken voordat het gaat regenen.
dry out | laten drogen | We moeten de tent thuis laten drogen.
mold | de schimmel | Berg de tent droog op, anders gaat hij schimmelen.
leave no trace | geen sporen achterlaten | Denk eraan geen sporen achter te laten.
pack it in, pack it out | wat je meeneemt, neem je ook weer mee | Wat je meeneemt, neem je ook weer mee terug.
wildlife | de wilde dieren | Voer de wilde dieren niet.
compass | het kompas | Weet jij hoe je een kompas gebruikt?
insect repellent | het insectenwerend middel | Smeer insectenwerend middel op.
sunburn | de zonnebrand; verbrand door de zon | Ik ben flink verbrand door de zon.
first-come, first-served | wie het eerst komt, het eerst maalt | Bij de plaatsen geldt: wie het eerst komt, het eerst maalt.
mosquito net | het muggennet; de klamboe | Hang een klamboe boven je bed.
mosquito coil | de muggenspiraal | Brand nooit een muggenspiraal in een tent.
citronella | de citronella | Citronellakaarsen helpen een beetje, maar niet veel.
repel | afweren | Deze spray weert muggen ongeveer zes uur af.
reapply | opnieuw aanbrengen | Smeer elke twee uur opnieuw zonnebrandcrème.
SPF | de beschermingsfactor (SPF) | Gebruik zonnebrandcrème met minstens factor 30.
water-resistant | waterbestendig | Kies een waterbestendige zonnebrandcrème als je veel gaat zweten.
after-sun lotion | de aftersun | Smeer wat aftersun op je schouders.
anti-itch cream | de crème tegen jeuk | Deze crème tegen jeuk werkt snel.
swelling | de zwelling | Leg er ijs op om de zwelling te laten afnemen.
rash | de uitslag | Ik kreeg uitslag van die plant.
tick | de teek | Controleer je lichaam na de wandeling op teken.
work gloves | de werkhandschoenen | Draag werkhandschoenen als je hout hakt.
fingerless gloves | de vingerloze handschoenen | Met vingerloze handschoenen kun je je telefoon gebruiken.
grip | de grip | Met deze handschoenen heb je meer grip op het touw.
trail running | het trailrunnen | Trailrunnen is veel zwaarder dan hardlopen op de weg.
trail running shoes | de trailschoenen | Mijn trailschoenen zitten vol modder.
hydration vest | het hardloopvest met drinkflessen | Ik draag twee zachte flessen in mijn hardloopvest.
trekking poles | de wandelstokken | Wandelstokken sparen je knieën bij het afdalen.
gaiters | de beenkappen | Beenkappen houden steentjes uit je schoenen.
arm sleeves | de armsleeves | Armsleeves beschermen je tegen de zon.
neck gaiter | de nekwarmer; de col | Een col houdt de zon van je nek.
chafing | het schuren | Lange loopjes kunnen schuurplekken veroorzaken.
anti-chafe balm | de antischuurbalsem | Smeer voor de wedstrijd antischuurbalsem op je voeten.
energy gel | de energiegel | Neem elke 45 minuten een energiegel.
electrolytes | de elektrolyten | Doe op warme dagen elektrolyten in je water.
cramp | de kramp | Ik kreeg kramp in mijn been.
reflective | reflecterend | Draag 's avonds op de weg iets reflecterends.
windbreaker | het windjack | Neem een licht windjack mee voor de top.
poncho | de poncho | Een poncho kan jou en je rugzak bedekken.
quick-dry | sneldrogend | Sneldrogende kleding is ideaal om te kamperen.
leech socks | de bloedzuigersokken | Draag na de regen bloedzuigersokken.
UV | de uv-straling | De uv-straling is in de bergen veel sterker.
rough it | primitief leven | We gaan drie dagen primitief leven in de bergen.
back to nature | terug naar de natuur | Kamperen brengt ons terug naar de natuur.
happy camper | tevreden mens | Hij is vandaag niet echt tevreden.
under the stars | onder de sterrenhemel | We sliepen onder de sterrenhemel.
early bird | de vroege vogel | Op kampeertochten ben ik een vroege vogel.
out of the woods | buiten gevaar | De patiënt is nog niet buiten gevaar.
can't see the forest for the trees | door de bomen het bos niet meer zien | Je ziet door de bomen het bos niet meer.
babe in the woods | een groentje | Op mijn eerste tocht was ik een echt groentje.
blaze a trail | de weg banen; baanbrekend zijn | Ze wil de weg banen voor vrouwelijke wandelaars.
pitch in | een handje helpen | Iedereen moet een handje helpen met de tent opzetten.
a breath of fresh air | een verademing | De reis was een verademing.
call of the wild | de roep van de wildernis | Ik kan de roep van de wildernis niet weerstaan.
off the grid | zonder stroom- en netaansluiting; afgesloten van de wereld | We leefden een week afgesloten van de wereld.
fair-weather friend | een vriend in goede tijden | Een vriend in goede tijden kampeert niet in de regen.
head for the hills | de benen nemen | Als de beestjes komen, nemen we de benen.
`,
  phrases: `
How long does it take to pitch your tent? | Hoe lang duurt het om je tent op te zetten?
Let's pitch the tent before it gets dark. | Laten we de tent opzetten voordat het donker wordt.
Lay the groundsheet down first. | Leg eerst het grondzeil neer.
Make sure the groundsheet is smaller than the tent. | Zorg dat het grondzeil kleiner is dan de tent.
Drive the pegs in at an angle. | Sla de haringen schuin in de grond.
Tighten the guy lines, or the tent will flap all night. | Span de scheerlijnen aan, anders klappert de tent de hele nacht.
Put the rainfly on just in case. | Doe voor de zekerheid het buitendoek erover.
Don't let the inner tent touch the rainfly. | Laat de binnentent het buitendoek niet raken.
There's water dripping inside the tent. | Er druppelt water in de tent.
That's just condensation. Open the vents. | Dat is gewoon condens. Zet de ventilatieopeningen open.
Let's set up the tarp over the kitchen area. | Laten we het zeil boven de keukenhoek spannen.
Face the door away from the wind. | Zet de ingang met de rug naar de wind.
Don't pitch your tent in a low spot. | Zet je tent niet op een laag punt.
Water collects there when it rains. | Daar verzamelt zich water als het regent.
Never camp next to a river or on a riverbed. | Kampeer nooit naast een rivier of in een rivierbedding.
A flash flood can come with almost no warning. | Het water kan bijna zonder waarschuwing plotseling stijgen.
Check the weather forecast before you go. | Bekijk de weersverwachting voordat je gaat.
Afternoon thunderstorms are common in summer. | 's Middags onweert het vaak in de zomer.
If there's a typhoon, cancel the trip. | Zeg de reis af als er een tyfoon komt.
Is this a legal campground? | Is dit een officiële camping?
We booked site B12 for two nights. | We hebben plaats B12 voor twee nachten geboekt.
Can we cancel if it rains? | Kunnen we annuleren als het regent?
What's your cancellation policy? | Wat zijn uw annuleringsvoorwaarden?
We'll lose the deposit if we cancel. | We verliezen de aanbetaling als we annuleren.
Quiet hours start at 10 p.m. | De stiltetijd begint om 22.00 uur.
Could you turn the music down, please? | Kunt u de muziek wat zachter zetten, alstublieft?
Your lights are shining into our tent. | Uw lampen schijnen onze tent in.
Sorry, we'll keep it down. | Sorry, we zullen wat zachter doen.
Can we buy firewood here? | Kunnen we hier brandhout kopen?
Only make fires in the fire pit. | Maak alleen vuur in de vuurplaats.
Start with small kindling, then add bigger pieces. | Begin met klein aanmaakhout en leg er dan grotere stukken op.
Keep a bucket of water near the fire. | Zet een emmer water bij het vuur.
Never leave the fire unattended. | Laat het vuur nooit onbeheerd achter.
Make sure the ashes are completely cold. | Zorg dat de as helemaal afgekoeld is.
Never use a gas stove inside the tent. | Gebruik nooit een gasstel in de tent.
Carbon monoxide can build up in a closed tent. | In een gesloten tent kan koolmonoxide zich ophopen.
The butane canister is almost empty. | Het gasbusje is bijna leeg.
Don't leave gas canisters in a hot car. | Laat gasbusjes niet in een hete auto liggen.
Let's make hot pot tonight. | Laten we vanavond hotpot maken.
Wrap the corn in aluminum foil. | Wikkel de maïs in aluminiumfolie.
Keep the raw meat in the cooler. | Bewaar het rauwe vlees in de koelbox.
The ice has melted already. | Het ijs is al gesmolten.
Store all food in the car at night. | Berg 's nachts al het eten op in de auto.
Something got into our trash! | Er heeft iets in ons afval gezeten!
Don't throw food scraps into the bushes. | Gooi geen etensresten in de struiken.
Pack it in, pack it out. | Wat je meeneemt, neem je ook weer mee.
Use biodegradable soap, and keep it away from the stream. | Gebruik biologisch afbreekbare zeep en houd die uit de buurt van de beek.
Remember to leave no trace. | Denk eraan geen sporen achter te laten.
Layer up. It drops below ten degrees at night. | Trek laagjes aan. 's Nachts zakt het onder de tien graden.
Wet clothes can cause hypothermia. | Natte kleren kunnen onderkoeling veroorzaken.
Change into dry clothes before you sleep. | Trek droge kleren aan voordat je gaat slapen.
My air mattress has a leak. | Mijn luchtbed lekt.
A thicker sleeping pad keeps you warmer. | Een dikkere slaapmat houdt je warmer.
My sleeping bag isn't warm enough. | Mijn slaapzak is niet warm genoeg.
Wear a warm hat to bed. | Draag een warme muts in bed.
Biting midges are everywhere here. | Hier zitten overal knutten.
Put on long sleeves and insect repellent. | Trek lange mouwen aan en smeer insectenwerend middel op.
Leeches come out after the rain. | Na de regen komen de bloedzuigers tevoorschijn.
If you see hornets, back away slowly. | Als je hoornaars ziet, loop dan langzaam achteruit weg.
Don't wear perfume in the mountains. | Draag geen parfum in de bergen.
Shake out your shoes before you put them on. | Schud je schoenen uit voordat je ze aantrekt.
We saw fireflies by the stream. | We zagen vuurvliegjes bij de beek.
You can see the Milky Way from here. | Van hieruit kun je de Melkweg zien.
We woke up to a sea of clouds. | We werden wakker boven een wolkenzee.
There's no signal up here. | Hier boven is geen bereik.
Download an offline map before we lose signal. | Download een offline kaart voordat we geen bereik meer hebben.
Did you charge the power bank? | Heb je de powerbank opgeladen?
Bring a headlamp and spare batteries. | Neem een hoofdlamp en reservebatterijen mee.
Let's make a packing list. | Laten we een paklijst maken.
We forgot the tent pegs! | We zijn de tentharingen vergeten!
Can we borrow a mallet from the owner? | Kunnen we een hamer lenen van de eigenaar?
The campground owner gave us extra firewood. | De campingeigenaar gaf ons extra brandhout.
Can we rent all the gear here? | Kunnen we hier alle uitrusting huren?
Glamping is great for beginners. | Glamping is ideaal voor beginners.
Car camping is easier with kids. | Kamperen bij de auto is makkelijker met kinderen.
We're sleeping in the car tonight. | We slapen vannacht in de auto.
Crack the windows open a little for fresh air. | Zet de ramen op een kiertje voor frisse lucht.
Is wild camping allowed here? | Mag je hier wildkamperen?
You need a permit to camp in the national park. | Je hebt een vergunning nodig om in het nationaal park te kamperen.
We met at the trailhead at 5 a.m. | We spraken om 5 uur 's ochtends af bij het beginpunt van de route.
Tell someone where you're going and when you'll be back. | Vertel iemand waar je heen gaat en wanneer je terug bent.
He has a headache. It might be altitude sickness. | Hij heeft hoofdpijn. Het kan hoogteziekte zijn.
Let's go down a bit and rest. | Laten we wat afdalen en rusten.
My boots are soaked. | Mijn schoenen zijn doorweekt.
Let's take down the tent while it's still dry. | Laten we de tent afbreken nu hij nog droog is.
The tent is still wet. | De tent is nog nat.
Dry the tent at home, or it will get moldy. | Laat de tent thuis drogen, anders gaat hij schimmelen.
Let's split the cost of the campsite. | Laten we de kosten van de kampeerplaats delen.
Who's cooking tonight? | Wie kookt er vanavond?
I'll wash up if you cook. | Ik doe de afwas als jij kookt.
Let's tell ghost stories! | Laten we spookverhalen vertellen!
Stop it, I won't be able to sleep! | Hou op, anders kan ik niet slapen!
Let's sing some campfire songs. | Laten we wat kampvuurliedjes zingen.
I could stay here forever. | Ik zou hier altijd kunnen blijven.
No phones tonight. Let's just talk. | Vanavond geen telefoons. Laten we gewoon praten.
This was the best trip ever. | Dit was de beste reis ooit.
Every campground is fully booked on long weekends. | In lange weekenden is elke camping volgeboekt.
Prices are higher on holidays. | Op feestdagen zijn de prijzen hoger.
We should book three months in advance. | We moeten drie maanden van tevoren boeken.
Let's arrive early to get a good site. | Laten we vroeg komen om een goede plek te krijgen.
The mosquitoes here are terrible. | De muggen hier zijn verschrikkelijk.
Close the mosquito net properly. | Doe het muggennet goed dicht.
Don't burn a mosquito coil inside the tent. | Brand geen muggenspiraal in de tent.
Citronella alone isn't enough. | Citronella alleen is niet genoeg.
This repellent lasts about six hours. | Dit middel werkt ongeveer zes uur.
Put sunscreen on first, then bug spray. | Smeer eerst zonnebrandcrème en daarna insectenspray.
Reapply your sunscreen after swimming. | Smeer je na het zwemmen opnieuw in.
Is it SPF 50? | Is het factor 50?
The UV is strong even when it's cloudy. | De uv-straling is sterk, zelfs als het bewolkt is.
My shoulders are burned. Do you have after-sun lotion? | Mijn schouders zijn verbrand. Heb je aftersun?
Put some anti-itch cream on it. | Smeer er wat crème tegen jeuk op.
The swelling is getting worse. | De zwelling wordt erger.
I think I'm allergic to something. I've got a rash. | Ik denk dat ik ergens allergisch voor ben. Ik heb uitslag.
Check each other for ticks after the hike. | Controleer elkaar na de wandeling op teken.
Wear work gloves when you put in the tent pegs. | Draag werkhandschoenen als je de haringen in de grond slaat.
These gloves have a good grip. | Deze handschoenen hebben een goede grip.
Have you ever tried trail running? | Heb je ooit trailrunnen geprobeerd?
Road shoes are too slippery on the trail. | Wegschoenen zijn te glad op het pad.
How much water does your hydration vest hold? | Hoeveel water kan er in je hardloopvest?
Use trekking poles on steep downhills. | Gebruik wandelstokken bij steile afdalingen.
Put your gaiters on. It's muddy. | Doe je beenkappen om. Het is modderig.
Arm sleeves are cooler than a long-sleeved shirt. | Armsleeves zijn koeler dan een shirt met lange mouwen.
My thighs are chafing. | Mijn dijen schuren.
Put anti-chafe balm on before you start. | Smeer antischuurbalsem op voordat je begint.
Take an energy gel before you feel tired. | Neem een energiegel voordat je moe wordt.
I'm cramping. I need electrolytes. | Ik heb kramp. Ik heb elektrolyten nodig.
Wear something reflective if you run at night. | Draag iets reflecterends als je 's avonds hardloopt.
It's windy at the top. Bring a windbreaker. | Het waait op de top. Neem een windjack mee.
Quick-dry clothes are much better than cotton. | Sneldrogende kleding is veel beter dan katoen.
Put on leech socks. The trail is wet. | Trek bloedzuigersokken aan. Het pad is nat.
`,
});

// ---------- 高級 Advanced ----------
addDutch("camping", {
  words: `
campsite etiquette | de campingetiquette | Goede campingetiquette betekent 's nachts weinig lawaai maken.
light pollution | de lichtvervuiling | Hier is geen lichtvervuiling.
unregistered campground | de illegale camping | Veel illegale campings liggen op hellinggrond.
slopeland | de hellinggrond | Bouwen op hellinggrond vereist strenge vergunningen.
zoning | het bestemmingsplan | De camping overtrad het bestemmingsplan.
land use | het grondgebruik | Het is illegaal grondgebruik.
legal campground | de officiële camping | Kies een officiële camping voor veiligheid en verzekering.
public liability insurance | de aansprakelijkheidsverzekering | Vraag of de camping een aansprakelijkheidsverzekering heeft.
evacuation route | de vluchtroute | Ken de vluchtroute voor het geval van een overstroming.
debris flow | de modderstroom | Voor dit gebied geldt een waarschuwing voor modderstromen.
heavy rain advisory | de waarschuwing voor zware regen | Er is een waarschuwing voor zware regen in de bergen afgegeven.
afternoon convection | de middagconvectie | Middagconvectie brengt vaak onweer.
lightning strike | de blikseminslag | Vermijd bergkammen om het risico op blikseminslag te beperken.
exposure | de blootstelling | Blootstelling aan wind en regen is gevaarlijk.
wind chill | de gevoelstemperatuur | Door de wind voelde het als onder nul.
temperature inversion | de temperatuurinversie | Door een temperatuurinversie bleven de wolken in het dal hangen.
microclimate | het microklimaat | Het dal heeft een eigen microklimaat.
vapor barrier | de dampremmende laag | Een dampremmende laag houdt vocht buiten.
breathable | ademend | Ademende stof vermindert condens.
ventilation | de ventilatie | Zet de openingen open voor betere ventilatie.
vestibule | de voortent; de apsis | Zet je schoenen in de apsis.
freestanding tent | de vrijstaande tent | Een vrijstaande tent kun je na het opzetten nog verplaatsen.
footprint | het grondzeil op maat | Het grondzeil beschermt de tentbodem.
seam sealing | het naden afdichten | Bij oude tenten moeten de naden opnieuw worden afgedicht.
hydrostatic head | de waterkolom | Dit buitendoek heeft een waterkolom van 3.000 mm.
R-value | de R-waarde | Kies in de winter een mat met een hogere R-waarde.
comfort rating | de comforttemperatuur | De comforttemperatuur van de slaapzak is 5 °C.
base layer | de onderlaag; het thermisch ondergoed | Draag een wollen onderlaag.
moisture-wicking | vochtafvoerend | Vochtafvoerende shirts drogen snel.
insulation | de isolatie | Donsisolatie verliest warmte als het nat wordt.
ultralight | ultralicht | Ultralichte uitrusting is duurder.
base weight | het basisgewicht | Mijn basisgewicht is onder de 8 kilo.
carbon monoxide | de koolmonoxide | Gebruik vanwege koolmonoxide nooit een brander in een gesloten tent.
carbon monoxide poisoning | de koolmonoxidevergiftiging | Kachels in tenten kunnen koolmonoxidevergiftiging veroorzaken.
open flame | het open vuur | Geen open vuur in de tent.
fire ban | het stookverbod | In het droge seizoen geldt een stookverbod.
extinguish | doven | Doof het kampvuur helemaal voordat je gaat slapen.
embers | de gloeiende sintels | Sintels kunnen urenlang heet blijven.
wildfire | de natuurbrand | Een onvoorzichtig kampvuur kan een natuurbrand veroorzaken.
ecological impact | de ecologische impact | Grote campings hebben een ecologische impact.
habitat | de habitat; het leefgebied | Verstoor het leefgebied van de dieren niet.
invasive species | de invasieve soort | Breng geen invasieve soorten mee.
biodegradable | biologisch afbreekbaar | Zelfs biologisch afbreekbare zeep kan beken schaden.
gray water | het grijs water | Loos grijs water ver van de beek.
human waste | de menselijke uitwerpselen | Begraaf uitwerpselen minstens 15 cm diep.
cathole | het kuiltje voor je behoefte | Graaf een kuiltje ver van het water.
durable surface | de stevige ondergrond | Kampeer op een stevige ondergrond.
food storage | de voedselopslag | Goede voedselopslag houdt dieren op afstand.
bear canister | de berenbestendige voedselbus | Sommige parken verplichten een berenbestendige voedselbus.
scent | de geur | Dieren volgen de geur van eten.
navigation | de navigatie | Offline kaarten helpen bij de navigatie.
offline map | de offline kaart | Download een offline kaart voordat je gaat.
GPS track | de gps-track | Volg de gps-track nauwkeurig.
contour line | de hoogtelijn | Dicht op elkaar liggende hoogtelijnen betekenen een steile helling.
ridge | de bergkam | Het pad volgt de bergkam.
saddle | het zadel | We kampeerden in het zadel tussen twee toppen.
switchback | de haarspeldbocht | Het pad klimt met haarspeldbochten omhoog.
scramble | klauteren | We moesten over de rotsen klauteren.
exposed section | het blootgestelde stuk | Wees voorzichtig op het blootgestelde stuk.
itinerary | de routebeschrijving; het reisschema | Laat je reisschema achter bij een vriend.
mountain climbing registration | de bergbeklimmingsregistratie | Vul de registratie voor de beklimming online in.
entry permit | de toegangsvergunning | We vroegen de toegangsvergunning voor het nationaal park aan.
mountain entry permit | de vergunning voor het berggebied | De politie geeft de vergunning voor het berggebied af.
satellite messenger | de satellietcommunicator | Een satellietcommunicator werkt zonder telefoonbereik.
emergency beacon | het noodbaken | Het noodbaken verstuurde onze locatie.
search and rescue | de opsporing en redding | Kosten voor opsporing en redding kunnen bij klimmers in rekening worden gebracht.
helicopter rescue | de reddingsactie per helikopter | Redding per helikopter is alleen voor echte noodgevallen.
self-sufficient | zelfvoorzienend | Wees zelfvoorzienend in de wildernis.
backcountry | de wildernis; het achterland | In de wildernis zijn geen winkels.
water source | de waterbron | De dichtstbijzijnde waterbron is een halfuur lopen.
purify | zuiveren | Zuiver al het beekwater.
dehydration | de uitdroging | Uitdroging kan hoofdpijn veroorzaken.
heat exhaustion | de hitte-uitputting | Rust in de schaduw om hitte-uitputting te voorkomen.
blister | de blaar | Ik heb een blaar op mijn hiel.
sprained ankle | de verstuikte enkel | Hij heeft een verstuikte enkel.
venomous | giftig | Taiwan heeft verschillende giftige slangen.
antivenom | het tegengif | Het ziekenhuis gaf hem tegengif.
allergic reaction | de allergische reactie | Een hoornaarsteek kan een ernstige allergische reactie veroorzaken.
anaphylaxis | de anafylaxie | Anafylaxie vereist spoedbehandeling.
epinephrine | de adrenaline | Ze heeft altijd een adrenalinepen bij zich.
hypothermic | onderkoeld | De wandelaar was onderkoeld toen de redders arriveerden.
rewarm | opwarmen | Warm de wandelaar langzaam op met droge kleren en warme dranken.
off-grid | off-grid; zonder aansluiting | We brachten een week off-grid door.
digital detox | de digitale detox | Kamperen is een goede digitale detox.
solitude | de eenzaamheid; de afzondering | Ik ga kamperen voor de afzondering.
overcrowded | overvol | De camping was overvol tijdens het lange weekend.
peak season | het hoogseizoen | In het hoogseizoen verdubbelen de prijzen.
off-season | het laagseizoen | Kamperen in het laagseizoen is goedkoper.
fully booked | volgeboekt | Elke camping is volgeboekt.
no-show | de no-show | No-shows verliezen hun aanbetaling.
refund | de terugbetaling | Kunnen we ons geld terugkrijgen vanwege de tyfoon?
rain or shine | weer of geen weer | We gaan, weer of geen weer.
roughing it | primitief leven | We vinden het leuk om primitief te leven in de bossen.
creature comforts | het gemak; het comfort | Glamping biedt al het comfort.
gear junkie | de uitrustingsfanaat | Mijn broer is een echte uitrustingsfanaat.
contingency plan | het noodplan | Heb een noodplan voor slecht weer.
turnaround time | het omkeertijdstip | Spreek een omkeertijdstip af en houd je eraan.
hazard tree | de gevaarlijke boom | Zet je tent niet onder een gevaarlijke boom.
widowmaker | de losse dode tak | Kijk omhoog naar losse dode takken voordat je de tent opzet.
terrain | het terrein | Het terrein is steil en rotsachtig.
DEET | de DEET | Zoek een middel met DEET of picaridine.
picaridin | de picaridine | Picaridine ruikt minder sterk dan DEET.
permethrin | de permethrine | Permethrine is voor kleding, niet voor de huid.
concentration | de concentratie | Een hogere concentratie werkt langer, maar niet sterker.
active ingredient | de werkzame stof | Kijk op het etiket naar de werkzame stof.
broad-spectrum | breedspectrum | Kies een breedspectrum-zonnebrandcrème.
mineral sunscreen | de minerale zonnebrandcrème | Minerale zonnebrandcrème bevat zinkoxide of titaniumdioxide.
heat rash | de hitte-uitslag | Losse kleding helpt hitte-uitslag te voorkomen.
contact dermatitis | het contacteczeem | Sommige planten kunnen contacteczeem veroorzaken.
antihistamine | het antihistaminicum | Neem een antihistaminicum tegen de jeuk.
hydrocortisone cream | de hydrocortisoncrème | Een beetje hydrocortisoncrème kalmeert de uitslag.
calamine lotion | de calaminelotion | Dep calaminelotion op de beten.
secondary infection | de secundaire infectie | Krabben kan tot een secundaire infectie leiden.
fine-tipped tweezers | het puntige pincet | Verwijder een teek met een puntig pincet.
chigger | de oogstmijt | Oogstmijten leven in hoog gras.
scrub typhus | de tsutsugamushi-koorts | Beten van mijtlarven kunnen tsutsugamushi-koorts overbrengen.
dengue fever | de knokkelkoorts; de dengue | Dengue wordt door muggen verspreid.
barrier cream | de beschermende crème | Een beschermende crème beschermt je huid tegen wrijving.
friction | de wrijving | Wrijving en vocht veroorzaken blaren.
hot spot | de schuurplek | Stop en bedek een schuurplek voordat het een blaar wordt.
taping | het tapen | Je hielen tapen kan blaren voorkomen.
moleskin | de blarenpleister | Doe een blarenpleister op je hiel.
toe socks | de teensokken | Teensokken voorkomen dat je tenen tegen elkaar schuren.
cut-resistant gloves | de snijbestendige handschoenen | Gebruik snijbestendige handschoenen als je vis schoonmaakt.
insulated gloves | de geïsoleerde handschoenen | Neem geïsoleerde handschoenen mee voor de top.
touchscreen-compatible | geschikt voor touchscreens | Deze handschoenen zijn geschikt voor touchscreens.
technical terrain | het technische terrein | Handschoenen beschermen je handen op technisch terrein.
cushioning | de demping | Deze schoenen hebben veel demping.
lug | het noppenprofiel | Schoenen met een diep profiel hebben veel grip in de modder.
mandatory gear | de verplichte uitrusting | Bekijk de lijst met verplichte uitrusting van de wedstrijd.
emergency blanket | de reddingsdeken | Een reddingsdeken weegt bijna niets.
pacing | het tempo indelen | Een goede tempoverdeling is belangrijk bij lange klimmen.
beat around the bush | om de hete brij heen draaien | Draai niet om de hete brij heen.
bark up the wrong tree | aan het verkeerde adres zijn | Als je mij de schuld geeft, ben je aan het verkeerde adres.
not out of the woods yet | nog niet uit de problemen | We zijn nog niet uit de problemen.
a drop in the ocean | een druppel op een gloeiende plaat | Onze donatie is een druppel op een gloeiende plaat.
a ray of sunshine | een zonnetje | Ze is een echt zonnetje.
make hay while the sun shines | het ijzer smeden als het heet is | Smeed het ijzer als het heet is.
the calm before the storm | de stilte voor de storm | Het was de stilte voor de storm.
come rain or shine | weer of geen weer | We gaan kamperen, weer of geen weer.
take a hike | ophoepelen | Hij zei tegen de onbeleefde man dat hij moest ophoepelen.
a walk in the park | een eitje | Dit pad is een eitje.
lie low | zich gedeisd houden | We houden ons gedeisd in de tent tot de regen stopt.
up a creek without a paddle | in de nesten zitten | Zonder kaart zitten we flink in de nesten.
the great outdoors | de vrije natuur | Ik hou van de vrije natuur.
weather the storm | de storm doorstaan | Samen kunnen we de storm doorstaan.
`,
  phrases: `
Many campgrounds in Taiwan operate without proper permits. | Veel campings in Taiwan werken zonder de juiste vergunningen.
Unregistered campgrounds may have no insurance and no safety checks. | Illegale campings hebben soms geen verzekering en geen veiligheidscontroles.
A lot of them are built on slopeland, where landslides are a risk. | Veel ervan liggen op hellinggrond, waar aardverschuivingen een risico zijn.
Check whether the site is on the government's list of legal campgrounds. | Controleer of de plek op de overheidslijst van officiële campings staat.
Ask if they have public liability insurance. | Vraag of ze een aansprakelijkheidsverzekering hebben.
When a heavy rain advisory is issued, leave the riverbank immediately. | Verlaat meteen de rivieroever als er een waarschuwing voor zware regen is.
Upstream rain can raise the river even when the sky above you is clear. | Regen stroomopwaarts kan de rivier doen stijgen, zelfs als de lucht boven je helder is.
If the water turns muddy, move to higher ground right away. | Als het water troebel wordt, ga dan meteen naar hoger gelegen grond.
Know the evacuation route before dark. | Ken de vluchtroute voordat het donker wordt.
Avoid ridges and lone trees during a thunderstorm. | Vermijd bij onweer bergkammen en alleenstaande bomen.
Look up for dead branches before you pitch. | Kijk omhoog naar dode takken voordat je de tent opzet.
The wind chill makes it feel much colder than it is. | Door de wind voelt het veel kouder dan het is.
Cotton is a terrible choice in cold, wet weather. | Katoen is een slechte keuze bij koud, nat weer.
Go with a wool or synthetic base layer instead. | Kies liever een onderlaag van wol of synthetisch materiaal.
Down insulation loses most of its warmth when it gets wet. | Donsisolatie verliest het grootste deel van zijn warmte als het nat wordt.
Check the comfort rating, not the extreme rating, of your sleeping bag. | Kijk naar de comforttemperatuur van je slaapzak, niet naar de extreme temperatuur.
In winter, choose a sleeping pad with a higher R-value. | Kies in de winter een slaapmat met een hogere R-waarde.
Breathable fabric reduces condensation inside the tent. | Ademende stof vermindert condens in de tent.
Leave the vents open even when it's cold. | Laat de ventilatieopeningen open, zelfs als het koud is.
Store your boots in the vestibule. | Zet je schoenen in de apsis.
A freestanding tent is easier to pitch on rocky ground. | Een vrijstaande tent is makkelijker op te zetten op rotsige grond.
My base weight is under eight kilograms. | Mijn basisgewicht is onder de acht kilo.
Ultralight gear is expensive, but your knees will thank you. | Ultralichte uitrusting is duur, maar je knieën zullen je dankbaar zijn.
Never bring a charcoal heater or gas heater into a tent. | Neem nooit een houtskool- of gaskachel mee de tent in.
Carbon monoxide poisoning can happen while you're asleep. | Koolmonoxidevergiftiging kan optreden terwijl je slaapt.
A small CO alarm is worth packing. | Een kleine koolmonoxidemelder is het meenemen waard.
Fully extinguish the fire: drown it, stir it, and feel it. | Doof het vuur helemaal: water erop, omroeren en voelen.
Embers can stay hot enough to start a fire the next morning. | Sintels kunnen de volgende ochtend nog heet genoeg zijn om brand te veroorzaken.
There's a fire ban during the dry season. | In het droge seizoen geldt een stookverbod.
Large campgrounds can have a serious ecological impact. | Grote campings kunnen een ernstige ecologische impact hebben.
Night lights and loud music disturb wildlife. | Nachtverlichting en harde muziek verstoren wilde dieren.
Don't move plants or animals from one area to another. | Verplaats geen planten of dieren van het ene gebied naar het andere.
Even biodegradable soap harms streams, so wash at least 60 meters away. | Zelfs biologisch afbreekbare zeep schaadt beken, dus was je minstens 60 meter verderop.
Bury human waste in a cathole far from water. | Begraaf je behoefte in een kuiltje ver van het water.
Pack out used toilet paper. | Neem gebruikt wc-papier mee terug.
Camp on durable surfaces, not on fragile plants. | Kampeer op een stevige ondergrond, niet op kwetsbare planten.
Feeding monkeys makes them aggressive. | Apen voeren maakt ze agressief.
In some parks, you need a bear canister for your food. | In sommige parken heb je een berenbestendige bus voor je eten nodig.
Read the contour lines before you choose a route. | Bekijk de hoogtelijnen voordat je een route kiest.
The trail follows an exposed ridge for two hours. | Het pad volgt twee uur lang een blootgestelde bergkam.
We'll scramble over the rocks near the summit. | Vlak bij de top moeten we over de rotsen klauteren.
Set a turnaround time and stick to it. | Spreek een omkeertijdstip af en houd je eraan.
The summit will still be there next year. | De top is er volgend jaar ook nog.
File your mountain climbing registration online. | Dien je registratie voor de bergtocht online in.
Some areas need both a park entry permit and a mountain entry permit. | Voor sommige gebieden heb je zowel een parkvergunning als een vergunning voor het berggebied nodig.
Leave your itinerary with someone who will call for help if you're late. | Laat je reisschema achter bij iemand die hulp inschakelt als je te laat bent.
A satellite messenger works where phones don't. | Een satellietcommunicator werkt waar telefoons het niet doen.
Search and rescue costs may be charged to hikers who break the rules. | Kosten van opsporing en redding kunnen in rekening worden gebracht bij wandelaars die de regels overtreden.
Helicopter rescue should only be for real emergencies. | Redding per helikopter zou alleen voor echte noodgevallen moeten zijn.
Treat all stream water before you drink it. | Behandel al het beekwater voordat je het drinkt.
Boil it, filter it, or use purification tablets. | Kook het, filter het of gebruik zuiveringstabletten.
Dehydration makes altitude sickness worse. | Uitdroging maakt hoogteziekte erger.
If symptoms get worse, descend immediately. | Daal meteen af als de klachten erger worden.
Don't push on with a sprained ankle. | Loop niet door met een verstuikte enkel.
Learn to tell venomous snakes from harmless ones. | Leer giftige slangen te onderscheiden van onschuldige.
If you're bitten, stay calm and get to a hospital with antivenom. | Als je gebeten wordt, blijf kalm en ga naar een ziekenhuis met tegengif.
Take a photo of the snake if you can do it safely. | Maak een foto van de slang als dat veilig kan.
Hornet stings can trigger anaphylaxis. | Hoornaarsteken kunnen anafylaxie veroorzaken.
She always carries an epinephrine injector. | Ze heeft altijd een adrenalinepen bij zich.
Rewarm a hypothermic person slowly, with dry clothes and warm drinks. | Warm een onderkoeld persoon langzaam op met droge kleren en warme dranken.
Don't give alcohol to someone who is cold. | Geef geen alcohol aan iemand die het koud heeft.
We spent three days completely off-grid. | We hebben drie dagen volledig afgesloten van de wereld doorgebracht.
Camping is the best digital detox there is. | Kamperen is de beste digitale detox die er is.
I go camping for the solitude, not the parties. | Ik ga kamperen voor de rust, niet voor de feestjes.
Some campgrounds feel more like music festivals. | Sommige campings voelen meer als muziekfestivals.
The campground was overcrowded on the long weekend. | De camping was overvol tijdens het lange weekend.
Camping in the off-season is cheaper and quieter. | Kamperen in het laagseizoen is goedkoper en rustiger.
Will we get a refund if a typhoon warning is issued? | Krijgen we ons geld terug als er een tyfoonwaarschuwing wordt afgegeven?
No-shows lose their full deposit. | Wie niet komt opdagen, verliest de volledige aanbetaling.
We'll go rain or shine. | We gaan, weer of geen weer.
I prefer roughing it to glamping. | Ik verkies primitief kamperen boven glamping.
Glamping has all the creature comforts, including air conditioning. | Glamping biedt al het comfort, inclusief airconditioning.
My brother is a total gear junkie. | Mijn broer is een echte uitrustingsfanaat.
He spends more on gear than on the trips themselves. | Hij geeft meer uit aan uitrusting dan aan de tochten zelf.
Camping gear has become a status symbol. | Kampeeruitrusting is een statussymbool geworden.
Fancy gear doesn't make you a better camper. | Dure spullen maken je geen betere kampeerder.
Experience matters more than equipment. | Ervaring is belangrijker dan uitrusting.
Always have a contingency plan for bad weather. | Heb altijd een noodplan voor slecht weer.
Bad weather is the main reason trips go wrong. | Slecht weer is de belangrijkste reden dat tochten misgaan.
There's no such thing as bad weather, only bad clothing. | Slecht weer bestaat niet, alleen slechte kleding.
Light pollution makes stargazing impossible in the city. | Door lichtvervuiling is sterrenkijken in de stad onmogelijk.
Let your eyes adjust to the dark for twenty minutes. | Laat je ogen twintig minuten aan het donker wennen.
Use a red light so you don't ruin everyone's night vision. | Gebruik rood licht, zodat je niemands nachtzicht verpest.
A temperature inversion trapped the clouds in the valley. | Door een temperatuurinversie bleven de wolken in het dal hangen.
That's why we can see the sea of clouds below us. | Daarom zien we de wolkenzee onder ons.
The valley has its own microclimate. | Het dal heeft een eigen microklimaat.
It's often foggy here in the afternoon. | Het is hier 's middags vaak mistig.
Waking up in nature resets your body clock. | Wakker worden in de natuur zet je biologische klok opnieuw gelijk.
Kids learn a lot from camping. | Kinderen leren veel van kamperen.
They learn to cook, to share and to solve problems. | Ze leren koken, delen en problemen oplossen.
Camping teaches you how little you really need. | Kamperen leert je hoe weinig je eigenlijk nodig hebt.
Respect the land and the people who live nearby. | Respecteer het land en de mensen die in de buurt wonen.
Much of this land is part of an indigenous community's traditional territory. | Een groot deel van dit land hoort bij het traditionele gebied van een inheemse gemeenschap.
Ask before you take photos in the village. | Vraag het voordat je in het dorp foto's maakt.
Buy local produce to support the community. | Koop lokale producten om de gemeenschap te steunen.
Leave the campsite better than you found it. | Laat de kampeerplaats netter achter dan je hem aantrof.
Take only pictures, leave only footprints. | Neem alleen foto's mee en laat alleen voetafdrukken achter.
The mountains will teach you patience. | De bergen leren je geduld.
Nature doesn't care how experienced you are. | De natuur trekt zich niets aan van hoe ervaren je bent.
When in doubt, turn back. | Bij twijfel: keer om.
Choose a repellent with DEET or picaridin. | Kies een middel met DEET of picaridine.
Natural repellents usually don't last long. | Natuurlijke middelen werken meestal niet lang.
Spray permethrin on clothes, never on your skin. | Spuit permethrine op kleding, nooit op je huid.
Let the clothes dry completely before you wear them. | Laat de kleding helemaal drogen voordat je ze draagt.
A higher concentration means longer protection, not stronger protection. | Een hogere concentratie betekent langere bescherming, geen sterkere.
Read the label for the active ingredient. | Kijk op het etiket welke werkzame stof erin zit.
Use a broad-spectrum sunscreen that blocks both UVA and UVB. | Gebruik een breedspectrum-zonnebrandcrème die zowel UVA als UVB tegenhoudt.
Mineral sunscreen is gentler on sensitive skin. | Minerale zonnebrandcrème is milder voor een gevoelige huid.
Most people don't use enough sunscreen. | De meeste mensen gebruiken te weinig zonnebrandcrème.
Snow and water reflect UV rays. | Sneeuw en water weerkaatsen uv-straling.
Wear loose clothes to avoid heat rash. | Draag losse kleding om hitte-uitslag te voorkomen.
Don't touch plants you don't recognize. | Raak geen planten aan die je niet kent.
An antihistamine can help if the itching keeps you awake. | Een antihistaminicum kan helpen als de jeuk je wakker houdt.
Use calamine lotion or hydrocortisone cream on the bites. | Gebruik calaminelotion of hydrocortisoncrème op de beten.
If a bite gets red, hot and painful, it could be infected. | Als een beet rood, warm en pijnlijk wordt, kan hij ontstoken zijn.
Grip the tick close to the skin and pull it straight out. | Pak de teek vlak bij de huid vast en trek hem er recht uit.
Don't twist it or burn it. | Draai hem niet en brand hem niet weg.
Chiggers live in grassy areas and can spread scrub typhus. | Mijtlarven leven in grasrijke gebieden en kunnen tsutsugamushi-koorts overbrengen.
If you get a fever after a camping trip, tell the doctor where you went. | Als je na een kampeertocht koorts krijgt, vertel de arts dan waar je bent geweest.
Dengue fever is spread by mosquitoes that bite during the day. | Dengue wordt verspreid door muggen die overdag steken.
Friction plus moisture is the recipe for blisters. | Wrijving plus vocht is het recept voor blaren.
Stop as soon as you feel a hot spot. | Stop zodra je een schuurplek voelt.
Tape your heels before a long race. | Tape je hielen voor een lange wedstrijd.
Moleskin works best before the blister forms. | Blarenpleisters werken het best voordat de blaar ontstaat.
Toe socks stop your toes from rubbing together. | Teensokken voorkomen dat je tenen tegen elkaar schuren.
Wear cut-resistant gloves when you use a knife or clean fish. | Draag snijbestendige handschoenen als je een mes gebruikt of vis schoonmaakt.
On a cold summit, insulated gloves make a huge difference. | Op een koude top maken geïsoleerde handschoenen een enorm verschil.
Gloves protect your hands if you fall on technical terrain. | Handschoenen beschermen je handen als je valt op technisch terrein.
More cushioning helps on long downhill sections. | Meer demping helpt bij lange afdalingen.
Deep lugs grip mud but feel strange on pavement. | Een diep profiel grijpt in modder, maar voelt vreemd op asfalt.
Every runner must carry the mandatory gear, including an emergency blanket. | Elke loper moet de verplichte uitrusting bij zich hebben, inclusief een reddingsdeken.
Start slow. Good pacing wins long races. | Begin rustig. Met een goede tempoverdeling win je lange wedstrijden.
`,
});
