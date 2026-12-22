// 荷蘭文對照（Nederlands）：衣・穿著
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
addDutch("clothing", {
  words: `
shirt | het overhemd | Hij draagt een blauw overhemd.
shoes | de schoenen | Deze schoenen zijn te klein.
size | de maat | Welke maat heb je?
try on | passen | Mag ik deze jas passen?
cheap | goedkoop | Dit T-shirt is erg goedkoop.
wear | dragen | In de winter draag ik een jas.
dress | de jurk | Ze draagt een rode jurk.
skirt | de rok | Deze rok is te lang.
pants | de broek | Ik heb een nieuwe broek nodig voor mijn werk.
jeans | de spijkerbroek | Ik draag bijna elke dag een spijkerbroek.
jacket | het jasje; de jas | Neem een jas mee. Het is koud buiten.
coat | de jas | Mijn winterjas is heel warm.
T-shirt | het T-shirt | Ik heb een wit T-shirt gekocht.
sweater | de trui | Oma heeft deze trui voor me gemaakt.
socks | de sokken | Ik kan mijn sokken niet vinden.
hat | de hoed | Draag een hoed in de zon.
shorts | de korte broek | Het is warm. Ik draag vandaag een korte broek.
uniform | het uniform | Op mijn school dragen leerlingen een uniform.
pocket | de zak | Mijn telefoon zit in mijn zak.
button | de knoop | Er is een knoop van mijn overhemd gevallen.
color | de kleur | Welke kleur vind je mooi?
black | zwart | Ik wil de zwarte.
white | wit | Witte schoenen worden snel vies.
big | groot | Deze hoed is te groot voor me.
small | klein | Heeft u een kleine maat?
long | lang | Ze heeft lang haar.
short | kort | Deze mouwen zijn te kort.
new | nieuw | Ik vind je nieuwe schoenen geweldig!
old | oud | Deze spijkerbroek is oud, maar zit lekker.
buy | kopen | Ik wil een nieuwe tas kopen.
pay | betalen | Kan ik met een creditcard betalen?
bag | de tas | Haar tas is heel schattig.
umbrella | de paraplu | Vergeet je paraplu niet.
glasses | de bril | Ik draag een bril om te lezen.
boots | de laarzen | Als het regent draag ik laarzen.
sandals | de sandalen | Deze sandalen zijn goed voor het strand.
slippers | de pantoffels | Draag binnen pantoffels, alstublieft.
scarf | de sjaal | Het is koud. Doe een sjaal om.
gloves | de handschoenen | Mijn handschoenen houden mijn handen warm.
cap | de pet | Hij draagt altijd een honkbalpet.
belt | de riem | Deze riem is te lang.
tie | de stropdas | Papa draagt een stropdas naar zijn werk.
pajamas | de pyjama | Ik heb mijn pyjama nog aan.
swimsuit | het badpak | Vergeet je badpak niet.
raincoat | de regenjas | Draag een regenjas op je scooter.
watch | het horloge | Wat een mooi horloge!
ring | de ring | Ze draagt een gouden ring.
earrings | de oorbellen | Je oorbellen zijn mooi.
wallet | de portemonnee | Ik ben mijn portemonnee kwijt.
red | rood | Rood staat haar heel goed.
blue | blauw | Mijn lievelingskleur is blauw.
green | groen | Ik wil het groene overhemd.
yellow | geel | De gele regenjas is fel.
pink | roze | Ze heeft roze schoenen.
gray | grijs | Hij draagt een grijs pak.
brown | bruin | Ik hou van bruine leren schoenen.
clothes | de kleren | Ik heb nieuwe kleren nodig.
put on | aantrekken | Trek je jas aan.
take off | uittrekken | Trek je schoenen uit, alstublieft.
pretty | mooi | Wat een mooie jurk!
cute | schattig | Die hoed is zo schattig!
warm | warm | Deze jas is heel warm.
expensive | duur | Deze tas is te duur.
shop | winkelen | Laten we schoenen gaan kopen.
mirror | de spiegel | Kijk in de spiegel.
price tag | het prijskaartje | Waar is het prijskaartje?
fitting room | de paskamer | De paskamer is aan de linkerkant.
closet | de kledingkast | Mijn kledingkast zit vol kleren.
purple | paars | Ze heeft een paarse jurk.
orange | oranje | Hij draagt een oranje T-shirt.
bracelet | de armband | Ik kreeg een armband voor mijn verjaardag.
backpack | de rugzak | Doe je boeken in je rugzak.
handbag | de handtas | Haar handtas is heel klein.
purse | de portemonnee; het tasje | Ik heb mijn tasje thuis laten liggen.
underwear | het ondergoed | Neem genoeg ondergoed mee voor de reis.
shoelace | de veter | Je veter zit los.
mittens | de wanten | De baby draagt wanten.
earmuffs | de oorwarmers | Oorwarmers houden mijn oren warm.
sunglasses | de zonnebril | Vergeet je zonnebril niet.
helmet | de helm | Draag altijd een helm op een scooter.
dirty | vies | Mijn overhemd is vies.
clean | schoon | Trek een schoon overhemd aan.
wash | wassen | Op zondag was ik mijn kleren.
dry | droog | Zijn de kleren al droog?
wet | nat | Mijn sokken zijn nat.
soft | zacht | Deze trui is heel zacht.
thin | dun | Deze jas is te dun voor de winter.
thick | dik | Ik heb een dikke jas nodig.
fashion | de mode | Ze is dol op mode.
style | de stijl | Ik vind je stijl mooi.
costume | het kostuum; de verkleedkleren | Wat is je halloweenkostuum?
crown | de kroon | De prinses droeg een kroon.
lipstick | de lippenstift | Ze deed rode lippenstift op.
makeup | de make-up | Ik draag niet elke dag make-up.
hair clip | de haarspeld | Ze heeft een roze haarspeld.
flip-flops | de teenslippers | Op het strand draag ik teenslippers.
tank top | het hemdje | Het is warm, dus ik draag een hemdje.
leggings | de legging | Ze draagt een legging naar yogales.
overalls | de tuinbroek | De boer draagt een blauwe tuinbroek.
mask | het mondkapje | Draag alstublieft een mondkapje in de bus.
`,
  phrases: `
How much is this? | Hoeveel kost dit?
Do you have this in a larger size? | Heeft u dit in een grotere maat?
Where is the fitting room? | Waar is de paskamer?
What are you wearing today? | Wat draag je vandaag?
I like your shirt. | Ik vind je overhemd mooi.
That color looks good on you. | Die kleur staat je goed.
Can I try this on? | Mag ik dit passen?
It's too big. | Het is te groot.
It's too small. | Het is te klein.
Do you have a smaller size? | Heeft u een kleinere maat?
Do you have a bigger size? | Heeft u een grotere maat?
Do you have this in black? | Heeft u dit in het zwart?
How much is this jacket? | Hoeveel kost deze jas?
It's on sale. | Het is in de uitverkoop.
I'll take it. | Ik neem het.
I'm just looking, thanks. | Ik kijk alleen even, dank u.
Put on your coat. It's cold. | Trek je jas aan. Het is koud.
Take off your shoes, please. | Trek je schoenen uit, alstublieft.
My shoes are wet. | Mijn schoenen zijn nat.
I need new socks. | Ik heb nieuwe sokken nodig.
These jeans are comfortable. | Deze spijkerbroek zit lekker.
I wear a uniform to school. | Ik draag een uniform naar school.
Don't forget your hat. | Vergeet je hoed niet.
It's sunny. Wear your sunglasses. | Het is zonnig. Zet je zonnebril op.
It's raining. Take an umbrella. | Het regent. Neem een paraplu mee.
I like this dress. | Ik vind deze jurk mooi.
She looks beautiful. | Ze ziet er prachtig uit.
He looks cool in that jacket. | Hij ziet er stoer uit in die jas.
Is this cotton? | Is dit katoen?
Can I wash this in the machine? | Kan dit in de wasmachine?
My shirt is dirty. | Mijn overhemd is vies.
I need to iron my shirt. | Ik moet mijn overhemd strijken.
Fold your clothes, please. | Vouw je kleren op, alstublieft.
Hang your jacket here. | Hang je jas hier op.
Where are my glasses? | Waar is mijn bril?
I can't find my other sock. | Ik kan mijn andere sok niet vinden.
Your shoelace is untied. | Je veter zit los.
Tie your shoes. | Strik je veters.
Zip up your jacket. | Doe de rits van je jas dicht.
This button is loose. | Deze knoop zit los.
I have a hole in my sock. | Ik heb een gat in mijn sok.
These shoes hurt my feet. | Deze schoenen doen pijn aan mijn voeten.
I want to buy new shoes. | Ik wil nieuwe schoenen kopen.
What size are you? | Welke maat heb je?
I'm a medium. | Ik heb maat M.
I wear size nine shoes. | Ik heb schoenmaat negen (Amerikaans).
It fits well. | Het past goed.
It doesn't fit. | Het past niet.
Do you like it? | Vind je het mooi?
It's very cute. | Het is heel schattig.
It's my favorite T-shirt. | Het is mijn favoriete T-shirt.
I wear jeans every day. | Ik draag elke dag een spijkerbroek.
Wear something warm. | Trek iets warms aan.
It's hot. Wear shorts. | Het is warm. Trek een korte broek aan.
Change your clothes. | Kleed je om.
Get dressed. We're late! | Kleed je aan. We zijn te laat!
Your shirt is inside out. | Je shirt zit binnenstebuiten.
Your shirt is on backwards. | Je shirt zit achterstevoren.
That's a nice watch. | Dat is een mooi horloge.
I lost my scarf. | Ik ben mijn sjaal kwijt.
Gloves keep my hands warm. | Handschoenen houden mijn handen warm.
I need a new bag. | Ik heb een nieuwe tas nodig.
Where did you buy that? | Waar heb je dat gekocht?
I bought it online. | Ik heb het online gekocht.
It was a gift. | Het was een cadeau.
It's my sister's dress. | Het is de jurk van mijn zus.
Can I borrow your jacket? | Mag ik je jas lenen?
Is this on sale? | Is dit afgeprijsd?
Can I pay by card? | Kan ik met de kaart betalen?
Can I return this? | Kan ik dit terugbrengen?
Can I exchange it for a different size? | Kan ik het ruilen voor een andere maat?
Keep your receipt. | Bewaar je bonnetje.
Do you have a bag? | Heeft u een tas?
I don't need a bag. | Ik heb geen tas nodig.
These pants are too long. | Deze broek is te lang.
This shirt is too tight. | Dit overhemd zit te strak.
I like loose clothes. | Ik hou van wijde kleren.
Black goes with everything. | Zwart past bij alles.
Red is my favorite color. | Rood is mijn lievelingskleur.
I like simple clothes. | Ik hou van eenvoudige kleren.
I wear a suit to work. | Ik draag een pak naar mijn werk.
Wear your boots. It's muddy. | Trek je laarzen aan. Het is modderig.
Put on your raincoat. | Trek je regenjas aan.
Where can I buy a swimsuit? | Waar kan ik een badpak kopen?
I need a belt. | Ik heb een riem nodig.
This is my school bag. | Dit is mijn schooltas.
Take your jacket with you. | Neem je jas mee.
It's windy. Wear a hat. | Het waait. Zet een hoed op.
Your clothes are in the dryer. | Je kleren zitten in de droger.
The clothes are still wet. | De kleren zijn nog nat.
Hang the clothes out to dry. | Hang de kleren buiten te drogen.
My closet is full. | Mijn kledingkast is vol.
I have nothing to wear! | Ik heb niets om aan te trekken!
You look nice today. | Je ziet er vandaag leuk uit.
Thank you! I got it last week. | Dank je! Ik heb het vorige week gekocht.
That's a nice color. | Dat is een mooie kleur.
Let's go shopping. | Laten we gaan winkelen.
The store opens at ten. | De winkel gaat om tien uur open.
Is there a shoe store near here? | Is er hier een schoenenwinkel in de buurt?
This bag is too heavy. | Deze tas is te zwaar.
The clothes shrank. | De kleren zijn gekrompen.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("clothing", {
  words: `
outfit | de outfit | Ik vind je outfit vandaag geweldig!
casual | informeel; casual | Op vrijdag is het kledingvoorschrift casual.
fit | passen; zitten | Deze spijkerbroek zit me goed.
refund | de terugbetaling | Ik wil graag mijn geld terug voor deze trui.
on sale | in de uitverkoop | Alles in deze winkel is in de uitverkoop.
match | passen bij | Past deze stropdas bij mijn pak?
accessories | de accessoires | Ze stemt haar accessoires altijd af op haar outfit.
jewelry | de sieraden | Ze draagt niet veel sieraden.
necklace | de ketting | Deze ketting heb ik van mijn moeder gekregen.
sleeve | de mouw | Ik heb koffie op mijn mouw gemorst.
collar | de kraag | Je kraag zit scheef.
zipper | de rits | De rits van mijn jas is kapot.
fabric | de stof | Deze stof voelt zacht aan.
cotton | het katoen | Katoenen overhemden zijn koel in de zomer.
wool | de wol | Wol houdt je in de winter warm.
leather | het leer | Hij kocht een leren portemonnee.
stain | de vlek | Hoe krijg ik deze vlek eruit?
laundry | de was | Ik doe elke zaterdag de was.
iron | strijken | Ik moet mijn overhemd voor morgen strijken.
fold | opvouwen | Vouw je kleren alsjeblieft netjes op.
hanger | de kleerhanger | Hang je jas aan een kleerhanger.
loose | wijd; los | In de zomer draag ik graag wijde kleren.
tight | strak | Deze spijkerbroek zit te strak.
comfortable | comfortabel | Deze schoenen zitten echt comfortabel.
formal | formeel; netjes | Heb ik nette kleding nodig voor het diner?
stylish | stijlvol | Je ziet er vandaag erg stijlvol uit.
brand | het merk | Welk merk zijn je sneakers?
receipt | het bonnetje | Bewaar het bonnetje voor het geval je het wilt terugbrengen.
discount | de korting | Studenten krijgen tien procent korting.
out of stock | uitverkocht | Sorry, die maat is uitverkocht.
alter | vermaken | Kunt u deze broek voor me vermaken?
sneakers | de sneakers | Ik heb nieuwe sneakers gekocht om te hardlopen.
suit | het pak | Hij droeg een zwart pak op de bruiloft.
blouse | de blouse | Ze droeg een zijden blouse.
vest | het gilet | Hij droeg een gilet onder zijn colbert.
hoodie | de hoodie | In het weekend leef ik in mijn hoodie.
blazer | de blazer | Met een blazer ziet een spijkerbroek er netter uit.
cardigan | het vest | Neem een vest mee; het is koud op kantoor.
heels | de hakken | Mijn voeten doen pijn van de hakken.
silk | de zijde | Deze sjaal is van zijde.
denim | de denim | Denim raakt nooit uit de mode.
polyester | het polyester | Polyester droogt snel.
pattern | het patroon | Ik vind het bloemenpatroon mooi.
striped | gestreept | Hij draagt een gestreept overhemd.
plaid | geruit | Geruite rokken zijn dit jaar populair.
plain | effen | Ik heb liever effen T-shirts.
hem | de zoom | Kunt u de zoom inkorten?
shrink | krimpen | Wol kan krimpen in heet water.
fade | verbleken | Zwarte spijkerbroeken verbleken na veel wasbeurten.
wrinkle | kreuken | Linnen kreukt snel.
dry clean | chemisch reinigen | Deze jas mag alleen chemisch gereinigd worden.
return | terugbrengen | Ik wil deze schoenen graag terugbrengen.
exchange | ruilen | Kan ik dit ruilen voor een kleinere maat?
fashionable | modieus | Ze is altijd modieus.
trendy | trendy | Dit café zit vol trendy jongeren.
outlet | de outlet | We kochten spijkerbroeken in het outletcentrum.
checkout | de kassa | Betaal alstublieft bij de kassa.
cashier | de caissière; de kassamedewerker | De caissière gaf me een tas.
in stock | op voorraad | Is deze maat op voorraad?
waterproof | waterdicht | Ik heb een waterdichte jas nodig.
breathable | ademend | Deze stof is licht en ademend.
lightweight | licht | Deze donsjas is licht.
dress code | het kledingvoorschrift | Het kledingvoorschrift is zakelijk casual.
custom-made | op maat gemaakt | Zijn pak is op maat gemaakt.
oversized | oversized | Oversized truien zijn in de mode.
designer | de ontwerper | Ze werkt als modeontwerper.
linen | het linnen | Linnen overhemden zijn koel in de zomer.
velvet | het fluweel | Ze droeg een fluwelen jurk naar het feest.
lace | het kant | De trouwjurk heeft kanten mouwen.
satin | het satijn | Satijnen pyjama's voelen glad aan.
nylon | het nylon | Deze tas is van nylon.
suede | het suède | Draag geen suède schoenen in de regen.
cashmere | het kasjmier | Een kasjmier trui is zacht en warm.
polka dot | met stippen | Ze kocht een rok met stippen.
floral | met bloemenprint | Ik ben dol op deze jurk met bloemenprint.
checkered | geblokt | Hij droeg een geblokt overhemd.
V-neck | de V-hals | Een trui met V-hals staat goed met een overhemd.
turtleneck | de coltrui | Een zwarte coltrui is een klassieker.
sleeveless | mouwloos | Het is te koud voor een mouwloos topje.
long-sleeved | met lange mouwen | Neem een shirt met lange mouwen mee voor de avond.
button-down | het overhemd met knoopjes | Hij droeg een wit overhemd naar het sollicitatiegesprek.
jumpsuit | de jumpsuit | Ze ziet er geweldig uit in die jumpsuit.
trench coat | de trenchcoat | Een beige trenchcoat raakt nooit uit de mode.
down jacket | de donsjas | In de winter heb je in Japan een donsjas nodig.
windbreaker | het windjack | Neem een windjack mee voor de bergen.
loafers | de loafers | Hij draagt loafers zonder sokken.
brooch | de broche | Mijn oma gaf me een oude broche.
cufflinks | de manchetknopen | Hij droeg zilveren manchetknopen op de bruiloft.
bow tie | de vlinderdas | De bruidegom droeg een vlinderdas.
handkerchief | de zakdoek | Hij heeft altijd een zakdoek in zijn zak.
tote bag | de draagtas; de tote bag | Ik neem een canvas tas mee om te winkelen.
size chart | de maattabel | Bekijk de maattabel voordat je bestelt.
petite | petite (kleine maten) | Dit merk heeft een petite-lijn voor kleinere vrouwen.
plus-size | grote maten | De winkel verkoopt nu ook kleding in grote maten.
alteration | de vermaking | Het vermaken duurde maar een dag.
seam | de naad | De naad van mijn spijkerbroek is gescheurd.
lining | de voering | De jas heeft een zijden voering.
bargain | het koopje | Deze jas was een echt koopje.
mix and match | combineren | Deze stukken zijn makkelijk te combineren.
drawstring | het trekkoord | Deze broek heeft een trekkoord in de taille.
dressed to kill | om door een ringetje te halen | Ze zag er op de bruiloft uit om door een ringetje te halen.
dressed to the nines | op je paasbest | Iedereen was op zijn paasbest gekleed.
put yourself in my shoes | je in mijn schoenen verplaatsen | Verplaats je alsjeblieft in mijn schoenen.
fits like a glove | als gegoten zitten | Deze jas zit als gegoten.
keep it under your hat | iets onder de pet houden | Hou het tot vrijdag onder de pet.
off the cuff | voor de vuist weg | Hij hield voor de vuist weg een toespraak.
wear many hats | veel petten op hebben | Bij een klein bedrijf heb je veel petten op.
hand-me-down | de afdankertjes | Deze trui is een afdankertje van mijn broer.
on a shoestring | met een krappe beurs | We reisden met een krappe beurs.
roll up your sleeves | de handen uit de mouwen steken | Steek de handen uit de mouwen; er is werk aan de winkel.
at the drop of a hat | zonder aarzelen | Ze zou je zonder aarzelen helpen.
if the shoe fits, wear it | wie de schoen past, trekke hem aan | Wie de schoen past, trekke hem aan.
dress down | je informeel kleden | Op vrijdag kleden we ons informeel.
dress up | je mooi aankleden | Moet ik me mooi aankleden voor het feest?
in your birthday suit | in je blootje | Doe de deur niet open in je blootje!
round it down | naar beneden afronden | Kunt u het naar beneden afronden op 19 dollar?
round up | naar boven afronden | Het is 19,80 dollar, dus laten we naar boven afronden op 20.
knock off | eraf halen (van de prijs) | Kunt u er 80 cent af halen?
even | precies; rond | Kunt u er precies 19 dollar van maken?
out of shape | uit model | Mijn lievelingstrui is uit model.
stretched out | uitgelubberd | Dit T-shirt is helemaal uitgelubberd.
lose its shape | uit model raken | Hang de jas voorzichtig op, anders raakt hij uit model.
snag | blijven haken | Pas op dat je trui niet aan de rits blijft haken.
have a run | een ladder hebben | Ik heb een ladder in mijn panty.
`,
  phrases: `
It looks good on you. | Het staat je goed.
Can I exchange this for a different color? | Kan ik dit ruilen voor een andere kleur?
What's the dress code for the party? | Wat is het kledingvoorschrift voor het feest?
It doesn't really suit me. | Het staat me niet echt.
This style is a bit too young for me. | Deze stijl is een beetje te jong voor mij.
Do you think this goes with my shoes? | Denk je dat dit bij mijn schoenen past?
Those colors clash a bit. | Die kleuren vloeken een beetje.
It's a little tight around the shoulders. | Het zit een beetje strak om de schouders.
Could you take it in at the waist? | Kunt u het in de taille innemen?
The sleeves need to be shortened. | De mouwen moeten ingekort worden.
How long will the alterations take? | Hoe lang duurt het vermaken?
Is this machine washable? | Kan dit in de wasmachine?
It says dry clean only. | Er staat dat het alleen chemisch gereinigd mag worden.
It shrank in the wash. | Het is in de was gekrompen.
The color faded after a few washes. | De kleur is na een paar wasbeurten verbleekt.
Wash it inside out in cold water. | Was het binnenstebuiten in koud water.
Don't put it in the dryer. | Stop het niet in de droger.
I need to get my suit dry-cleaned. | Ik moet mijn pak laten stomen.
I'm looking for something for a wedding. | Ik zoek iets voor een bruiloft.
Is it formal or casual? | Is het formeel of informeel?
Smart casual should be fine. | Smart casual is vast prima.
I don't want to be overdressed. | Ik wil niet te chique gekleed zijn.
I felt underdressed at the dinner. | Ik voelde me te simpel gekleed op het diner.
These shoes are great for walking. | Deze schoenen zijn geweldig om op te lopen.
I need to break in my new shoes. | Ik moet mijn nieuwe schoenen inlopen.
They gave me blisters. | Ik kreeg er blaren van.
Do these come in half sizes? | Zijn deze er ook in halve maten?
Is there a discount if I buy two? | Krijg ik korting als ik er twee koop?
Buy one, get one free. | Eén gekocht, één gratis.
Everything in this section is 30 percent off. | Alles op deze afdeling is 30 procent afgeprijsd.
The sale ends this Sunday. | De uitverkoop eindigt deze zondag.
I'll wait for the end-of-season sale. | Ik wacht op de uitverkoop aan het eind van het seizoen.
I tend to buy too many clothes on impulse. | Ik koop vaak te veel kleren in een opwelling.
I'm trying to buy fewer but better clothes. | Ik probeer minder maar betere kleren te kopen.
Fast fashion is cheap, but it doesn't last. | Fast fashion is goedkoop, maar het gaat niet lang mee.
This jacket is great value for the price. | Deze jas is erg goed voor zijn prijs.
The quality isn't as good as it used to be. | De kwaliteit is niet meer zo goed als vroeger.
The stitching is coming loose. | De stiksels laten los.
Could you sew this button back on? | Kunt u deze knoop er weer aanzetten?
I spilled coffee on my shirt. | Ik heb koffie op mijn overhemd gemorst.
Will this stain come out? | Gaat deze vlek eruit?
Try soaking it before you wash it. | Probeer het te laten weken voordat je het wast.
Can I return it without the tags? | Kan ik het zonder labels terugbrengen?
You can return it within thirty days. | Je kunt het binnen dertig dagen terugbrengen.
I'd like a refund, please. | Ik wil graag mijn geld terug.
It looked different online. | Online zag het er anders uit.
The size chart was misleading. | De maattabel was misleidend.
I usually size up in this brand. | Bij dit merk neem ik meestal een maat groter.
This brand runs small. | Dit merk valt klein.
I dress for comfort these days. | Tegenwoordig kleed ik me vooral comfortabel.
I can never decide what to wear. | Ik kan nooit beslissen wat ik aantrek.
I lay out my clothes the night before. | Ik leg mijn kleren de avond ervoor klaar.
Layering is the key in this weather. | Met dit weer zijn laagjes het geheim.
Bring a light jacket in case it gets chilly. | Neem een licht jasje mee voor als het fris wordt.
It's too humid for jeans. | Het is te vochtig voor een spijkerbroek.
Linen is perfect for summer. | Linnen is perfect voor de zomer.
Wool keeps you warm even when it's damp. | Wol houdt je warm, zelfs als het vochtig is.
That outfit is very flattering. | Die outfit flatteert je erg.
You have a great sense of style. | Je hebt een geweldig gevoel voor stijl.
Where do you usually shop for clothes? | Waar koop je meestal je kleren?
I mostly shop online nowadays. | Tegenwoordig koop ik vooral online.
I like to support local designers. | Ik steun graag lokale ontwerpers.
This is from a secondhand shop. | Dit komt uit een tweedehandswinkel.
Thrift shopping is so much fun. | Kringloopwinkelen is zo leuk.
I'm decluttering my wardrobe. | Ik ruim mijn kledingkast op.
I donated a bag of clothes to charity. | Ik heb een zak kleren aan een goed doel gegeven.
I haven't worn this in years. | Ik heb dit al jaren niet gedragen.
It still has the price tag on it. | Het prijskaartje zit er nog aan.
This shirt needs ironing. | Dit overhemd moet gestreken worden.
I hate ironing. | Ik haat strijken.
Wrinkle-free shirts are a lifesaver. | Kreukvrije overhemden zijn een uitkomst.
Can you help me zip this up? | Kun je me helpen de rits dicht te doen?
The zipper is stuck. | De rits zit vast.
My tie is crooked. | Mijn stropdas zit scheef.
Could you show me how to tie a tie? | Kun je me laten zien hoe je een stropdas strikt?
Roll up your sleeves. | Stroop je mouwen op.
Tuck in your shirt. | Stop je overhemd in je broek.
These pants need a belt. | Bij deze broek hoort een riem.
I need to get these pants hemmed. | Ik moet deze broek laten zomen.
I always get compliments on this dress. | Ik krijg altijd complimenten over deze jurk.
Is it too much for the office? | Is het te veel voor op kantoor?
We have casual Fridays at work. | Op het werk hebben we een casual vrijdag.
Our company doesn't have a strict dress code. | Ons bedrijf heeft geen streng kledingvoorschrift.
You can't wear sneakers to that restaurant. | In dat restaurant mag je geen sneakers dragen.
I need something waterproof for hiking. | Ik heb iets waterdichts nodig om te wandelen.
These sandals aren't good for long walks. | Deze sandalen zijn niet goed voor lange wandelingen.
Pack clothes you can mix and match. | Pak kleren in die je kunt combineren.
I always overpack when I travel. | Als ik reis, neem ik altijd te veel mee.
I'm saving up for a good winter coat. | Ik spaar voor een goede winterjas.
It's worth spending more on shoes. | Het is de moeite waard om meer aan schoenen uit te geven.
Accessories can change the whole look. | Accessoires kunnen de hele look veranderen.
I'm not really into jewelry. | Ik ben niet zo van de sieraden.
That necklace is a family heirloom. | Die ketting is een familiestuk.
I want something that will never go out of style. | Ik wil iets wat nooit uit de mode raakt.
That trend came back again. | Die trend is weer terug.
Everything old becomes new again. | Alles wat oud is, wordt weer nieuw.
I'm not brave enough to wear that. | Ik durf dat niet te dragen.
Wear what makes you feel confident. | Draag wat je zelfverzekerd laat voelen.
Could you gift-wrap it for me? | Kunt u het voor me inpakken als cadeau?
Do you have this in a different color? | Heeft u dit in een andere kleur?
That comes to $19.80. | Dat wordt 19,80 dollar.
Could you round it down to $19? | Kunt u het afronden op 19 dollar?
Could you make it $19 even? | Kunt u er precies 19 dollar van maken?
Could you knock 80 cents off? | Kunt u er 80 cent af halen?
Can you do $19? | Kan het voor 19 dollar?
Sure, I can do that. | Natuurlijk, dat kan.
Is the price negotiable? | Valt er over de prijs te praten?
The neckline has stretched out. | De halslijn is uitgelubberd.
This dress has lost its shape after washing. | Deze jurk is na het wassen uit model geraakt.
My sweater got snagged on the zipper. | Mijn trui bleef aan de rits haken.
My tights have a run in them. | Er zit een ladder in mijn panty.
`,
});

// ---------- 高級 Advanced ----------
addDutch("clothing", {
  words: `
tailored | op maat gemaakt | Hij droeg een maatpak naar het sollicitatiegesprek.
fast fashion | de fast fashion | Fast fashion heeft enorme gevolgen voor het milieu.
understated | ingetogen | Haar stijl is elegant en ingetogen.
versatile | veelzijdig | Een marineblauwe blazer is een veelzijdig kledingstuk.
secondhand | tweedehands | Ik koop de meeste kleren tweedehands.
trendsetter | de trendsetter | Ze is een trendsetter op sociale media geworden.
wardrobe | de garderobe | Ik vernieuw mijn garderobe voor de herfst.
silhouette | het silhouet | De jurk heeft een klassiek A-lijnsilhouet.
couture | de couture | Ze werkt voor een couturehuis in Parijs.
minimalist | minimalistisch | Zijn minimalistische stijl draait om neutrale kleuren.
statement piece | het statementstuk | Een opvallende ketting kan een statementstuk zijn.
eco-friendly | milieuvriendelijk | Het merk gebruikt milieuvriendelijke verfstoffen.
textile | het textiel | Taiwan staat bekend om innovatieve textieltechnologie.
garment | het kledingstuk | Elk kledingstuk wordt met de hand gemaakt.
ethical | ethisch | Consumenten eisen een ethischere productie.
sweatshop | de sweatshop | Het bedrijf werd beschuldigd van het gebruik van sweatshops.
vintage | vintage | Ze vond een vintage leren jas op de markt.
timeless | tijdloos | Een wit overhemd is tijdloos.
accessorize | accessoires toevoegen | Leer hoe je een eenvoudige outfit met accessoires aanvult.
flattering | flatteus | Die snit is erg flatteus voor je.
garish | schreeuwerig | Het kostuum was een beetje schreeuwerig naar mijn smaak.
frumpy | truttig | Ik voel me truttig in deze oude trui.
impeccable | onberispelijk | Hij heeft een onberispelijke smaak in kleding.
dapper | keurig; zwierig | Je ziet er zwierig uit in dat pak.
monochrome | monochroom | Een monochrome outfit ziet er strak en modern uit.
embroidery | het borduurwerk | De jas heeft prachtig borduurwerk op de rug.
upcycle | upcyclen | Ze upcyclet graag oude spijkerbroeken tot tassen.
streetwear | de streetwear | Streetwearmerken werken nu samen met luxemerken.
athleisure | de athleisure | Athleisure is nu op veel kantoren acceptabel.
durable | duurzaam; sterk | Denim is een sterke stof.
counterfeit | namaak- | Koop nooit namaak-designertassen.
fashion-forward | modebewust; vooruitstrevend in mode | Seoul is een modebewuste stad.
label | het etiket; het label | Lees altijd het wasvoorschrift voordat je wast.
haute couture | de haute couture | Haute couture wordt volledig met de hand gemaakt.
bespoke | op maat (gemaakt) | Hij liet in Londen een maatpak maken.
drape | vallen (van stof) | De stof valt prachtig.
tailoring | het snijwerk; de snit | De snit van deze jas is uitstekend.
sartorial | kleding- | Hij staat bekend om zijn elegante kledingstijl.
ensemble | het ensemble | Ze droeg een opvallend zwart ensemble.
runway | de catwalk | De collectie ging in Milaan in première op de catwalk.
collection | de collectie | De voorjaarscollectie bevat felle kleuren.
muse | de muze | De actrice is de muze van de ontwerper.
heritage brand | het traditiemerk | Burberry is een Brits traditiemerk.
luxury | de luxe | De luxemarkt bloeit in Azië.
knockoff | de namaak | Die tas is duidelijk namaak.
microtrend | de microtrend | Microtrends op TikTok veranderen elke week.
overconsumption | de overconsumptie | Fast fashion stimuleert overconsumptie.
landfill | de vuilstort | Tonnen kleding belanden op de vuilstort.
traceability | de traceerbaarheid | Merken verbeteren de traceerbaarheid van hun toeleveringsketen.
supply chain | de toeleveringsketen | De toeleveringsketen omvat vijf landen.
synthetic | synthetisch | Synthetische vezels laten microplastics los.
biodegradable | biologisch afbreekbaar | De schoenen zijn gemaakt van biologisch afbreekbare materialen.
dye | de verfstof | Natuurlijke verfstoffen zijn milder voor het milieu.
artisan | de ambachtsman | Elke tas wordt door een ambachtsman gestikt.
craftsmanship | het vakmanschap | Je ziet het vakmanschap in elke naad.
effortless | moeiteloos | Haar look is moeiteloos en chic.
chic | chic | Ze ziet er chic uit in het zwart.
eclectic | eclectisch | Zijn stijl is eclectisch en speels.
androgynous | androgyn | Androgyne mode vervaagt de grenzen tussen gender.
gender-neutral | genderneutraal | Het merk lanceerde een genderneutrale lijn.
resale | de doorverkoop | De doorverkoopmarkt voor sneakers is enorm.
rental | de verhuur | Kledingverhuurdiensten groeien.
proportion | de verhouding | Breng de verhoudingen van je outfit in balans.
layering | het laagjes dragen | In de herfst is laagjes dragen essentieel.
signature | kenmerkend | Rode lippenstift is haar kenmerkende look.
embellishment | de versiering | De japon is bedekt met versieringen.
avant-garde | avant-gardistisch | De ontwerper staat bekend om avant-gardistische collecties.
bohemian | bohemien | Ze heeft een ontspannen, bohemienstijl.
preppy | preppy | Hij kleedt zich preppy met poloshirts.
grunge | de grunge | Grungemode was enorm populair in de jaren negentig.
retro | retro | Ik ben dol op retro zonnebrillen.
capsule wardrobe | de capsulegarderobe | Een capsulegarderobe bestaat uit een paar veelzijdige stukken.
slow fashion | de slow fashion | Slow fashion moedigt aan om minder en beter te kopen.
greenwashing | de greenwashing | Het merk werd beschuldigd van greenwashing.
circular fashion | de circulaire mode | Circulaire mode wil kleding langer in gebruik houden.
deadstock | de restvoorraad | De jurk is gemaakt van restvoorraad-stof.
handcrafted | handgemaakt | Elke tas wordt door lokale ambachtslieden met de hand gemaakt.
hand-stitched | met de hand gestikt | De kraag is met de hand gestikt.
selvedge | de zelfkant | Selvedge-denim wordt gewaardeerd door spijkerbroekverzamelaars.
tweed | het tweed | Hij droeg een tweed jasje naar het college.
houndstooth | de pied-de-poule | Een jas met pied-de-poule ziet er heel elegant uit.
pinstripe | de krijtstreep | Bankiers droegen vroeger krijtstreeppakken.
pleated | geplooid | Ze droeg een geplooide rok naar school.
ruffled | met ruches | De blouse heeft een kraag met ruches.
asymmetrical | asymmetrisch | De jurk heeft een asymmetrische zoom.
tapered | taps toelopend | Taps toelopende broeken staan netjes met sneakers.
cropped | kort (bijgesneden) | Een kort jasje gaat goed samen met een hoge broek.
high-waisted | met hoge taille | Spijkerbroeken met hoge taille zijn weer in de mode.
form-fitting | nauwsluitend | De jurk is behoorlijk nauwsluitend.
boxy | recht en ruim | Ik hou van de rechte, ruime snit van dit jasje.
garment worker | de textielarbeider | Textielarbeiders verdienen een eerlijk loon.
fashion week | de modeweek | De modeweek van Parijs trekt inkopers van over de hele wereld.
lookbook | het lookbook | Het merk bracht zijn voorjaarslookbook online uit.
influencer | de influencer | De influencer plaatste elke dag haar outfit.
collaboration | de samenwerking | De sneakersamenwerking was binnen enkele minuten uitverkocht.
limited edition | de gelimiteerde editie | Er werden maar 500 paar van de gelimiteerde editie gemaakt.
hype | de hype | De hype rond de tas was enorm.
logomania | de logomanie | Logomanie heeft plaatsgemaakt voor rustigere stijlen.
quiet luxury | de stille luxe | Stille luxe vermijdt zichtbare logo's.
personal stylist | de persoonlijke stylist | Ze huurde een persoonlijke stylist in voor haar nieuwe baan.
hot under the collar | op de kast | Hij zat op de kast over de vertraging.
tighten your belt | de broekriem aanhalen | Als de prijzen stijgen, haal dan de broekriem aan.
hat in hand | met de pet in de hand | Hij ging met de pet in de hand naar de bank.
wear your heart on your sleeve | het hart op de tong hebben | Jij hebt het hart op de tong.
have something up your sleeve | iets achter de hand hebben | Ik denk dat je iets achter de hand hebt.
fill someone's shoes | in iemands voetsporen treden | Na twintig jaar is het moeilijk om in iemands voetsporen te treden.
bursting at the seams | uit zijn voegen barsten | De kast barst uit zijn voegen.
cut from the same cloth | uit hetzelfde hout gesneden | Die broers zijn uit hetzelfde hout gesneden.
the emperor's new clothes | de nieuwe kleren van de keizer | Dat plan is een geval van de nieuwe kleren van de keizer.
below the belt | onder de gordel | Die opmerking was onder de gordel.
buttoned-up | stijf; terughoudend | Op het werk is hij erg stijf.
fashion victim | het modeslachtoffer | Wees geen modeslachtoffer.
on a thread | aan een zijden draadje | Zijn baan hangt aan een zijden draadje.
knock your socks off | je van je sokken blazen | Deze jurk blaast je van je sokken.
smarty-pants | de wijsneus | Oké, wijsneus, geef jij maar antwoord.
`,
  phrases: `
That color really brings out your eyes. | Die kleur laat je ogen echt uitkomen.
I'd rather invest in a few quality pieces than follow every trend. | Ik investeer liever in een paar kwaliteitsstukken dan dat ik elke trend volg.
It's a bit too flashy for a business setting. | Het is een beetje te opzichtig voor een zakelijke omgeving.
The fashion industry is one of the world's biggest polluters. | De mode-industrie is een van de grootste vervuilers ter wereld.
Fast fashion thrives on overconsumption. | Fast fashion drijft op overconsumptie.
Many brands are accused of greenwashing. | Veel merken worden beschuldigd van greenwashing.
It's hard to know whether a label is genuinely ethical. | Het is moeilijk te weten of een merk echt ethisch is.
Garment workers are often paid a pittance. | Textielarbeiders krijgen vaak een hongerloon.
Supply chain transparency has become a selling point. | Transparantie in de toeleveringsketen is een verkoopargument geworden.
Capsule wardrobes are about owning fewer, more versatile pieces. | Bij een capsulegarderobe draait het om minder, maar veelzijdigere stukken.
I've adopted a buy-less, buy-better approach. | Ik koop tegenwoordig minder, maar beter.
Rental services let you wear designer pieces without owning them. | Met verhuurdiensten kun je designerstukken dragen zonder ze te bezitten.
The resale market for luxury goods is booming. | De doorverkoopmarkt voor luxegoederen bloeit.
Vintage pieces have a character that new clothes lack. | Vintage stukken hebben een karakter dat nieuwe kleren missen.
The cut is impeccable. | De snit is onberispelijk.
It's beautifully tailored. | Het is prachtig op maat gemaakt.
The fabric drapes really well. | De stof valt heel mooi.
The material feels a bit synthetic. | Het materiaal voelt een beetje synthetisch aan.
The craftsmanship justifies the price tag. | Het vakmanschap rechtvaardigt de prijs.
It's understated but elegant. | Het is ingetogen maar elegant.
That look is a bit too flashy for my taste. | Die look is een beetje te opzichtig naar mijn smaak.
She has an effortless sense of style. | Ze heeft een moeiteloos gevoel voor stijl.
He always looks put-together. | Hij ziet er altijd verzorgd uit.
Personal style is a form of self-expression. | Persoonlijke stijl is een vorm van zelfexpressie.
Clothing can be a statement of identity. | Kleding kan een uiting van identiteit zijn.
Uniforms foster a sense of belonging. | Uniformen bevorderen een gevoel van saamhorigheid.
Some argue that school uniforms stifle individuality. | Sommigen vinden dat schooluniformen de individualiteit smoren.
Dress codes are becoming increasingly relaxed in the workplace. | Kledingvoorschriften op het werk worden steeds losser.
Gender norms in fashion are being challenged. | Gendernormen in de mode worden ter discussie gesteld.
Gender-neutral clothing lines are gaining traction. | Genderneutrale kledinglijnen winnen terrein.
Cultural appropriation in fashion is a sensitive issue. | Culturele toe-eigening in de mode is een gevoelig onderwerp.
Traditional dress is enjoying a revival among young people. | Traditionele kleding beleeft een revival onder jongeren.
Trends now come and go at dizzying speed. | Trends komen en gaan nu in duizelingwekkend tempo.
Social media has accelerated the trend cycle. | Sociale media hebben de trendcyclus versneld.
Influencers have enormous sway over what people buy. | Influencers hebben enorme invloed op wat mensen kopen.
Logos are less fashionable than they used to be. | Logo's zijn minder in de mode dan vroeger.
Quiet luxury is all about subtle quality. | Bij stille luxe draait alles om subtiele kwaliteit.
I'm wary of anything that's too trendy. | Ik ben op mijn hoede voor alles wat te trendy is.
Classic pieces tend to stand the test of time. | Klassieke stukken doorstaan meestal de tand des tijds.
I prefer natural fibers over synthetics. | Ik heb liever natuurlijke vezels dan synthetische.
Microplastics shed from synthetic fabrics in the wash. | Synthetische stoffen laten in de was microplastics los.
Recycled fabrics still have a long way to go. | Gerecyclede stoffen hebben nog een lange weg te gaan.
Upcycling turns old garments into something new. | Upcycling maakt van oude kledingstukken iets nieuws.
Mending clothes is making a comeback. | Kleren repareren maakt een comeback.
Good tailoring can make inexpensive clothes look expensive. | Goed maatwerk kan goedkope kleren er duur uit laten zien.
Fit matters far more than brand. | De pasvorm is veel belangrijker dan het merk.
The silhouette is very flattering. | Het silhouet is erg flatteus.
Oversized cuts are still in vogue. | Oversized snitten zijn nog steeds in de mode.
That color washes me out. | Ik zie er bleek uit in die kleur.
I tend to gravitate toward neutral tones. | Ik kies meestal voor neutrale tinten.
A pop of color can lift a whole outfit. | Een vleugje kleur kan een hele outfit opfleuren.
Accessories are an easy way to update a look. | Accessoires zijn een makkelijke manier om een look te vernieuwen.
First impressions are shaped partly by what you wear. | Een eerste indruk wordt deels bepaald door wat je draagt.
Dressing well can boost your confidence. | Goed gekleed gaan kan je zelfvertrouwen vergroten.
Dress for the job you want, not the job you have. | Kleed je voor de baan die je wilt, niet voor de baan die je hebt.
It's a fine line between casual and sloppy. | Er is een dunne lijn tussen informeel en slordig.
Business casual is open to interpretation. | Zakelijk casual is voor meerdere uitleg vatbaar.
I'd err on the side of being overdressed. | Ik zou liever iets te netjes gekleed zijn.
Black tie events require a tuxedo. | Voor black-tie-evenementen is een smoking verplicht.
The invitation specified cocktail attire. | Op de uitnodiging stond cocktailkleding.
Counterfeit goods undermine genuine brands. | Namaakgoederen ondermijnen echte merken.
Buying fakes can fund organized crime. | Namaak kopen kan de georganiseerde misdaad financieren.
Luxury brands sometimes destroy unsold stock to protect exclusivity. | Luxemerken vernietigen soms onverkochte voorraad om hun exclusiviteit te beschermen.
Online returns create a mountain of waste. | Online retouren zorgen voor een berg afval.
Free returns encourage people to order more than they need. | Gratis retourneren moedigt mensen aan meer te bestellen dan nodig.
Virtual try-on technology could cut down on returns. | Virtueel passen zou het aantal retouren kunnen verminderen.
Sizing is notoriously inconsistent across brands. | Maten zijn per merk berucht inconsistent.
Vanity sizing makes clothes seem smaller than they are. | Door vanity sizing lijken kleren kleiner dan ze zijn.
Inclusive sizing is long overdue. | Inclusieve maten zijn al lang nodig.
Adaptive clothing makes dressing easier for people with disabilities. | Aangepaste kleding maakt aankleden makkelijker voor mensen met een beperking.
Performance fabrics wick away sweat. | Functionele stoffen voeren zweet af.
Outdoor gear has crossed over into everyday fashion. | Outdoorkleding is doorgedrongen tot de dagelijkse mode.
Athleisure has blurred the line between gym and street wear. | Athleisure heeft de grens tussen sport- en straatkleding vervaagd.
Sneaker culture has turned shoes into collectibles. | De sneakercultuur heeft schoenen tot verzamelobjecten gemaakt.
Limited releases create artificial scarcity. | Beperkte uitgaves creëren kunstmatige schaarste.
Resellers snap up limited editions within seconds. | Doorverkopers kapen gelimiteerde edities binnen enkele seconden weg.
Fashion weeks set the tone for the coming season. | Modeweken zetten de toon voor het komende seizoen.
Runway looks are rarely meant to be worn as is. | Catwalklooks zijn zelden bedoeld om zo gedragen te worden.
High street brands quickly copy designer collections. | Winkelketens kopiëren designercollecties razendsnel.
Designers struggle to protect their work from knockoffs. | Ontwerpers hebben moeite hun werk te beschermen tegen namaak.
Heritage brands trade on their long history. | Traditiemerken teren op hun lange geschiedenis.
The brand has lost its edge in recent years. | Het merk heeft de laatste jaren zijn scherpte verloren.
The collaboration sold out instantly. | De samenwerking was direct uitverkocht.
It's a timeless piece I'll wear for years. | Het is een tijdloos stuk dat ik jaren zal dragen.
I'm drawn to clothes with a story behind them. | Ik voel me aangetrokken tot kleren met een verhaal.
I'd rather invest in one quality coat than buy three cheap ones. | Ik investeer liever in één goede jas dan dat ik drie goedkope koop.
Cost per wear is a useful way to think about value. | Kosten per keer dragen is een handige manier om over waarde na te denken.
It's important to care for clothes so they last. | Het is belangrijk om goed voor kleren te zorgen, zodat ze lang meegaan.
Wash less, and your clothes will last longer. | Was minder, dan gaan je kleren langer mee.
Air-drying is gentler on fabrics. | Aan de lucht drogen is zachter voor stoffen.
Cedar blocks keep moths away from wool. | Cederblokjes houden motten weg van wol.
Proper storage prevents clothes from losing their shape. | Goed opbergen voorkomt dat kleren uit model raken.
The garment comes with a lifetime repair guarantee. | Het kledingstuk heeft een levenslange reparatiegarantie.
Fashion is cyclical, so I rarely throw things away. | Mode is cyclisch, dus ik gooi zelden iets weg.
Comfort shouldn't come at the expense of style. | Comfort hoeft niet ten koste te gaan van stijl.
Style is about knowing who you are. | Stijl draait om weten wie je bent.
Some people see fashion as frivolous, but it's a huge industry. | Sommigen vinden mode oppervlakkig, maar het is een enorme industrie.
The way we dress reflects broader social changes. | Hoe we ons kleden weerspiegelt bredere maatschappelijke veranderingen.
Clothing tells you a lot about a period in history. | Kleding vertelt je veel over een periode in de geschiedenis.
There's no right or wrong in fashion, only what works for you. | In de mode bestaat geen goed of fout, alleen wat bij jou past.
`,
});

// Talking to your hairstylist
addDutch("clothing", {
  words: `
haircut | de knipbeurt; het kapsel | Ik moet naar de kapper. Mijn haar is te lang.
barber | de herenkapper; de barbier | Mijn vader gaat elke maand naar dezelfde barbier.
hairstylist | de kapper; de kapster | Mijn kapster weet precies wat ik mooi vind.
hair salon | de kapsalon | De kapsalon zit naast de bakker.
trim | bijknippen | Alleen even bijknippen, alstublieft. Ik wil het lang houden.
bangs | de pony | Mijn pony hangt in mijn ogen.
perm | de permanent | Ze heeft een permanent laten zetten en nu heeft ze krullen.
buzz cut | het millimeterkapsel | Hij heeft voor de zomer een millimeterkapsel genomen.
layers | de laagjes | Laagjes maken dik haar lichter.
low fade | de low fade | Mag ik een low fade met wat lengte bovenop?
side part | de zijscheiding | Ik draag meestal een zijscheiding links.
highlights | de highlights; de lichte plukjes | Ze heeft voor de zomer blonde highlights genomen.
blow-dry | föhnen | Zal ik het steil föhnen?
thin out | uitdunnen | Kunt u de achterkant uitdunnen? Het is te dik.
split ends | de gespleten haarpunten | Met bijknippen kom je van gespleten haarpunten af.
hair product | het stylingproduct | Wilt u er een stylingproduct in?
`,
  phrases: `
I'd like a haircut, please. | Ik wil graag mijn haar laten knippen.
Do I need an appointment? | Moet ik een afspraak maken?
How much is a haircut? | Hoeveel kost knippen?
Just a trim, please. | Alleen even bijknippen, alstublieft.
Not too short, please. | Niet te kort, alstublieft.
Can you take about two centimeters off? | Kunt u er ongeveer twee centimeter af halen?
I'd like to keep the length. | Ik wil de lengte graag houden.
Can you cut my bangs? | Kunt u mijn pony knippen?
Can you make it look like this picture? | Kunt u het zo knippen als op deze foto?
A little shorter, please. | Iets korter, alstublieft.
The water is too hot. | Het water is te heet.
That's perfect, thank you! | Zo is het perfect, dank u wel!
Short on the sides and a little longer on top, please. | Kort aan de zijkanten en bovenop iets langer, alstublieft.
Can I get a low fade? | Mag ik een low fade?
Use a number two on the sides. | Opzetstuk twee aan de zijkanten.
Could you thin it out a little? | Kunt u het een beetje uitdunnen?
I'd like some layers to add volume. | Ik wil graag wat laagjes voor meer volume.
I part my hair on the left. | Ik draag mijn scheiding links.
Could you take a little more off the back? | Kunt u achter nog iets meer weghalen?
It looks a bit uneven on this side. | Aan deze kant ziet het er een beetje ongelijk uit.
I'd like to dye my hair dark brown. | Ik wil mijn haar donkerbruin laten verven.
Can you cover my gray hair? | Kunt u mijn grijze haren wegwerken?
How long does a perm take? | Hoe lang duurt een permanent?
No product, please. | Geen stylingproduct, alstublieft.
Could you blow-dry it straight? | Kunt u het steil föhnen?
I want something low-maintenance. | Ik wil iets wat makkelijk te onderhouden is.
What would suit my face shape? | Wat past bij mijn gezichtsvorm?
`,
});

addDutch("clothing", {
  words: `
get changed | zich omkleden | Even wachten, ik kleed me om.
change clothes | andere kleren aantrekken | Na de sportschool moet ik andere kleren aantrekken.
get dressed | zich aankleden | Kleed je aan, we gaan over tien minuten weg.
changing room | de kleedkamer | De kleedkamer is naast het zwembad.
change into | aantrekken | Ik moet voor de vergadering nette kleren aantrekken.
change out of | uittrekken | Ik wil die natte kleren zo snel mogelijk uittrekken.
get into | aantrekken | Ik ga mijn pyjama aantrekken.
throw on | snel aanschieten | Ik schoot snel een hoodie aan en rende naar buiten.
slip into | snel aantrekken | Ik trek even iets comfortabelers aan.
`,
  phrases: `
I'm going to get changed. | Ik ga me omkleden.
Give me a minute. I'm getting changed. | Even wachten, ik kleed me om.
Don't come in! I'm getting changed. | Niet binnenkomen! Ik kleed me om.
Wait till I get changed, then we can go. | Wacht tot ik me heb omgekleed, dan kunnen we gaan.
I've changed. I'm ready to go. | Ik heb me omgekleed. Ik ben klaar om te gaan.
Where can I get changed? | Waar kan ik me omkleden?
I need to change clothes after the gym. | Na de sportschool moet ik andere kleren aantrekken.
I need to change into formal wear before the meeting. | Ik moet voor de vergadering nette kleren aantrekken.
I'll change into something warmer. It's getting cold. | Ik trek iets warmers aan. Het wordt koud.
Let me change out of my work clothes first. | Ik trek eerst mijn werkkleren uit.
I'm going to get into my pajamas. | Ik ga mijn pyjama aantrekken.
I've just got changed. | Ik heb me net omgekleed.
Can we switch coats? Yours is warmer. | Zullen we van jas ruilen? Die van jou is warmer.
I'll just throw on a jacket. | Ik schiet gewoon even een jas aan.
`,
});
