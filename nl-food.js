// 荷蘭文對照（Nederlands）：食・飲食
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
addDutch("food", {
  words: `
breakfast | het ontbijt | Ik ontbijt om zeven uur.
hungry | honger hebben | Ik heb honger. Laten we eten.
menu | de menukaart | Mag ik de menukaart zien?
delicious | heerlijk | Deze soep is heerlijk.
order | bestellen | Bent u klaar om te bestellen?
bill | de rekening | Mogen we de rekening, alstublieft?
lunch | de lunch | Laten we samen lunchen.
dinner | het avondeten | Het avondeten is klaar!
rice | de rijst | Ik wil graag een kom rijst.
noodles | de noedels | Deze noedels zijn heel lekker.
soup | de soep | De soep is heet.
bread | het brood | Ik eet brood als ontbijt.
egg | het ei | Mag ik een gebakken ei?
milk | de melk | Ik drink elke ochtend melk.
juice | het sap | Sinaasappelsap, alstublieft.
tea | de thee | Wil je wat thee?
water | het water | Mag ik een glas water?
fruit | het fruit | Eet elke dag meer fruit.
vegetable | de groente | Groenten zijn gezond.
meat | het vlees | Ik eet niet veel vlees.
chicken | de kip | Ik neem de kip, alstublieft.
fish | de vis | Op vrijdag eten we vis.
sweet | zoet | Deze taart is te zoet.
salty | zout | De friet is een beetje zout.
sour | zuur | Citroenen zijn zuur.
full | vol | Niet meer, dank je. Ik zit vol.
thirsty | dorst hebben | Ik heb dorst. Laten we wat te drinken kopen.
snack | het tussendoortje | Ik eet altijd om vier uur een tussendoortje.
dessert | het toetje | Wat is het toetje?
cup | de kop | Ik heb een kop koffie nodig.
bowl | de kom | Ze at een grote kom noedels.
chopsticks | de eetstokjes | Kun je met eetstokjes eten?
spoon | de lepel | Eet de soep met een lepel.
fork | de vork | Mag ik een vork, alstublieft?
apple | de appel | Ik eet elke dag een appel.
banana | de banaan | Apen zijn dol op bananen.
orange | de sinaasappel | Deze sinaasappel is heel zoet.
grape | de druif | Deze druiven zijn zuur.
watermelon | de watermeloen | Watermeloen is perfect voor de zomer.
strawberry | de aardbei | Ik ben dol op aardbeienijs.
tomato | de tomaat | Doe wat tomaat in de salade.
potato | de aardappel | Friet wordt van aardappelen gemaakt.
carrot | de wortel | Konijnen eten wortels.
corn | de maïs | We aten gegrilde maïs op de nachtmarkt.
pork | het varkensvlees | Rijst met gestoofd varkensvlees is mijn favoriet.
beef | het rundvlees | Ik eet geen rundvlees.
shrimp | de garnaal | Er zitten garnalen in de gebakken rijst.
cheese | de kaas | Ik wil extra kaas op mijn pizza.
pizza | de pizza | Laten we een pizza bestellen.
hamburger | de hamburger | Hij at twee hamburgers.
sandwich | de sandwich; het broodje | Ik heb een broodje gemaakt voor de lunch.
cake | de taart | Gefeliciteerd! Hier is je taart.
ice cream | het ijs | Wil je wat ijs?
candy | het snoep | Eet niet te veel snoep.
coffee | de koffie | Ik drink elke ochtend koffie.
cola | de cola | Mag ik een cola, alstublieft?
salt | het zout | Geef me het zout even, alstublieft.
sugar | de suiker | Geen suiker in mijn thee, alstublieft.
oil | de olie | Bak de eieren in een beetje olie.
plate | het bord | Doe het eten op een bord.
knife | het mes | Wees voorzichtig met dat mes.
glass | het glas | Mag ik een glas melk?
cook | koken | Ik kook graag pasta.
eat | eten | Laten we eten!
drink | drinken | Wat wil je drinken?
taste | proeven | Mag ik het proeven?
hot | heet | Pas op, de pan is heet!
cold | koud | Ik wil graag iets kouds drinken.
lemon | de citroen | Ik hou van citroen in mijn thee.
peach | de perzik | Deze perzik is zacht en zoet.
pear | de peer | Ze sneed een peer voor me.
mango | de mango | Het mango-ijs van Taiwan is beroemd.
pineapple | de ananas | We hebben een ananas op de markt gekocht.
cherry | de kers | Er ligt een kers op de taart.
onion | de ui | Van een ui snijden moet ik huilen.
garlic | de knoflook | Doe wat knoflook in de pan.
mushroom | de champignon | Ik deed een champignon in de soep.
cabbage | de kool | Mijn moeder heeft wat kool gebakken.
lettuce | de sla | Was de sla voordat je hem eet.
cucumber | de komkommer | Een komkommer is koel en fris.
pepper | de peper | Kun je de peper even aangeven?
butter | de boter | Ik doe boter op mijn toast.
jam | de jam | Aardbeienjam is mijn favoriet.
honey | de honing | Bijen maken honing.
yogurt | de yoghurt | Ik eet yoghurt als ontbijt.
cookie | het koekje | Mag ik een koekje?
chocolate | de chocolade | Kinderen zijn dol op chocolade.
popcorn | de popcorn | Laten we popcorn kopen voor de film.
French fries | de friet; de patat | Ik wil een hamburger en friet.
hot dog | de hotdog | Hij at een hotdog bij de wedstrijd.
steak | de biefstuk | Papa bakt vanavond biefstuk.
sausage | de worst | Gegrilde worst is populair op nachtmarkten.
ham | de ham | Ik wil graag een broodje ham.
beans | de bonen | Sperziebonen zijn gezond.
peanut | de pinda | Mijn broer mag geen pinda eten.
salad | de salade | Ik neem een salade als lunch.
pie | de taart (met vulling) | Oma heeft een appeltaart gebakken.
pancake | de pannenkoek | Ik at een pannenkoek met honing.
lemonade | de limonade | Een koude limonade is perfect op een warme dag.
kiwi | de kiwi | Een kiwi is vanbinnen groen.
go grocery shopping | boodschappen doen | Ik doe meestal in het weekend boodschappen.
pick up some groceries | even boodschappen halen | Ik moet op weg naar huis even boodschappen halen.
get some groceries | boodschappen halen | We moeten boodschappen halen voor de week.
go to the supermarket | naar de supermarkt gaan | Laten we samen naar de supermarkt gaan.
mutton | het schapenvlees | Schapenvlees heeft een sterkere smaak dan lamsvlees.
veal | het kalfsvlees | Kalfsvlees is malser dan rundvlees.
poultry | het gevogelte | Houd rauw gevogelte gescheiden van ander eten.
a splash of | een scheutje | Ik neem thee met een scheutje melk.
almond milk | de amandelmelk | Mag ik amandelmelk in mijn latte?
raw sugar | de rietsuiker | Het café geeft je rietsuiker in kleine bruine zakjes.
latte | de latte | Een warme latte, alstublieft.
Americano | de americano | Een ijskoude americano is mijn vaste keuze.
cappuccino | de cappuccino | Deze cappuccino heeft een dikke laag schuim.
flat white | de flat white | Een flat white heeft minder schuim dan een latte.
iced | met ijs | Ik bestel mijn koffie altijd met ijs, zelfs in de winter.
extra shot | de extra shot | Neem een extra shot als je moe bent.
for here | om hier op te eten | Is het om hier op te eten of om mee te nemen?
`,
  phrases: `
What would you like to eat? | Wat wilt u eten?
I'd like a cup of coffee, please. | Ik wil graag een kop koffie.
For here or to go? | Om hier op te eten of om mee te nemen?
What do you want for lunch? | Wat wil je als lunch?
I'm so hungry. | Ik heb zo'n honger.
I'm full, thank you. | Ik zit vol, dank je.
Let's eat together. | Laten we samen eten.
Dinner is ready. | Het eten is klaar.
Can I have some water? | Mag ik wat water?
This is very tasty. | Dit is erg lekker.
I don't like onions. | Ik hou niet van uien.
Do you like spicy food? | Hou je van pittig eten?
I'll have the chicken rice. | Ik neem de rijst met kip.
How much is this? | Hoeveel kost dit?
Can I have a bag, please? | Mag ik een tasje, alstublieft?
One more bowl of rice, please. | Nog een kom rijst, alstublieft.
Is this seat free? | Is deze plaats vrij?
A table for two, please. | Een tafel voor twee, alstublieft.
Can I have a menu in English? | Mag ik een Engelse menukaart?
What's this dish? | Wat is dit voor gerecht?
It's too salty. | Het is te zout.
It's a little sweet. | Het is een beetje zoet.
The soup is hot. Be careful. | De soep is heet. Pas op.
Do you want some tea? | Wil je wat thee?
No sugar, please. | Geen suiker, alstublieft.
Less ice, please. | Minder ijs, alstublieft.
I'd like a large one. | Ik wil graag een grote.
Can I pay by card? | Kan ik met de kaart betalen?
Let's go out for dinner tonight. | Laten we vanavond uit eten gaan.
I usually cook at home. | Ik kook meestal thuis.
My mom makes the best dumplings. | Mijn moeder maakt de lekkerste dumplings.
I eat fruit every day. | Ik eet elke dag fruit.
Do you want a snack? | Wil je een tussendoortje?
Breakfast is the most important meal. | Het ontbijt is de belangrijkste maaltijd.
I skipped lunch today. | Ik heb vandaag de lunch overgeslagen.
Please pass the salt. | Wil je het zout even aangeven?
Can I try a little? | Mag ik een beetje proeven?
It smells good. | Het ruikt lekker.
Help yourself. | Pak maar wat je wilt.
Enjoy your meal! | Eet smakelijk!
Thanks for the food. | Bedankt voor het eten.
Wash your hands before you eat. | Was je handen voordat je eet.
Don't talk with your mouth full. | Praat niet met je mond vol.
Do you want chopsticks or a fork? | Wil je eetstokjes of een vork?
Can I have a spoon? | Mag ik een lepel?
I need a napkin. | Ik heb een servet nodig.
I'm thirsty. | Ik heb dorst.
Let's get some bubble tea. | Laten we bubbelthee halen.
I want the same, please. | Ik wil hetzelfde, alstublieft.
Is it spicy? | Is het pittig?
Not too spicy, please. | Niet te pittig, alstublieft.
Can you heat this up? | Kunt u dit opwarmen?
Where is the night market? | Waar is de nachtmarkt?
Let's share this plate. | Laten we dit bord delen.
I don't eat pork. | Ik eet geen varkensvlees.
I can't eat beef. | Ik mag geen rundvlees eten.
Do you have anything without meat? | Heeft u iets zonder vlees?
The noodles are cold. | De noedels zijn koud.
I'd like my egg fried. | Ik wil mijn ei gebakken.
Can I have some more sauce? | Mag ik nog wat saus?
It's my treat today. | Ik trakteer vandaag.
Let's go Dutch. | Laten we het splitsen.
How long is the wait? | Hoe lang moeten we wachten?
We're waiting for a friend. | We wachten op een vriend.
Can we sit outside? | Kunnen we buiten zitten?
I'll have a coffee to go. | Ik neem een koffie om mee te nemen.
Hot or iced? | Warm of met ijs?
Iced, please. | Met ijs, alstublieft.
Can I get a receipt? | Mag ik een bonnetje?
The food here is cheap and good. | Het eten is hier goedkoop en lekker.
This restaurant is always busy. | Dit restaurant is altijd druk.
I'm on a diet. | Ik ben aan het lijnen.
I want something light. | Ik wil iets lichts.
I love noodles. | Ik ben dol op noedels.
What's your favorite food? | Wat is je lievelingseten?
I can't cook very well. | Ik kan niet zo goed koken.
Let's order delivery. | Laten we eten bestellen.
The pizza is here! | De pizza is er!
Who wants dessert? | Wie wil er een toetje?
I'll have ice cream. | Ik neem ijs.
I'm still eating. | Ik ben nog aan het eten.
Can you take this away? | Kunt u dit meenemen?
Can I have a box for this? | Mag ik hier een bakje voor?
The bread is fresh. | Het brood is vers.
The milk is old. Throw it away. | De melk is oud. Gooi hem weg.
Put the food in the fridge. | Zet het eten in de koelkast.
I'm making rice. | Ik maak rijst.
Can you help me cut the vegetables? | Kun je me helpen de groenten te snijden?
Lunch is at twelve. | De lunch is om twaalf uur.
Do you want a bite? | Wil je een hapje?
This apple is sweet. | Deze appel is zoet.
I'd like a bowl of beef noodles. | Ik wil graag een kom noedels met rundvlees.
Two coffees, please. | Twee koffie, alstublieft.
Small, medium or large? | Klein, middel of groot?
Medium, please. | Middel, alstublieft.
Anything else? | Verder nog iets?
That's all, thanks. | Dat was het, dank u.
Here's your change. | Hier is uw wisselgeld.
Have a nice day! | Fijne dag nog!
Come again! | Tot de volgende keer!
Are you hungry? Let's go eat. | Heb je honger? Laten we gaan eten.
I'll take you to my favorite place. | Ik neem je mee naar mijn favoriete plek.
Have you eaten Taiwanese food before? | Heb je al eens Taiwanees gegeten?
Is there anything you don't eat? | Is er iets wat je niet eet?
Are you allergic to anything? | Ben je ergens allergisch voor?
Can you eat spicy food? | Kun je pittig eten?
Do you eat pork? | Eet je varkensvlees?
This is a local favorite. | Dit is hier heel populair.
This is beef noodle soup. | Dit is noedelsoep met rundvlees.
This is braised pork rice. | Dit is rijst met gestoofd varkensvlees.
These are soup dumplings. | Dit zijn soepdumplings.
Be careful, the soup inside is hot. | Pas op, de soep erin is heet.
It's sweet and a little salty. | Het is zoet en een beetje zout.
Try a little first. | Proef eerst een beetje.
Do you like it? | Vind je het lekker?
It's okay if you don't like it. | Het is niet erg als je het niet lekker vindt.
Let me order for the table. | Laat mij maar voor de hele tafel bestellen.
We share dishes here. | Hier delen we de gerechten.
Here, use this spoon. | Hier, gebruik deze lepel.
Don't worry, it's my treat. | Geen zorgen, ik trakteer.
The milk has expired. | De melk is over de datum.
I usually go grocery shopping on weekends. | Ik doe meestal in het weekend boodschappen.
I have to go grocery shopping before dinner. | Ik moet voor het eten nog boodschappen doen.
I need to go grocery shopping. | Ik moet boodschappen doen.
I need to pick up some groceries on my way home. | Ik moet op weg naar huis even boodschappen halen.
Can you pick up some groceries for me? | Kun jij wat boodschappen voor me halen?
We need to get some groceries for the week. | We moeten boodschappen halen voor de week.
I'm going to get some groceries after work. | Ik ga na het werk boodschappen halen.
I'm going to the supermarket. | Ik ga naar de supermarkt.
Let's go to the supermarket together. | Laten we samen naar de supermarkt gaan.
I need to buy some vegetables for dinner. | Ik moet wat groenten kopen voor het avondeten.
I usually eat chicken for lunch. | Ik eet meestal kip als lunch.
We need some beef for dinner. | We hebben rundvlees nodig voor het avondeten.
This restaurant serves pork noodles. | Dit restaurant serveert noedels met varkensvlees.
Mutton has a stronger flavor than chicken. | Schapenvlees heeft een sterkere smaak dan kip.
I had fish for dinner. | Ik heb vis gegeten als avondeten.
He cooked sausages for breakfast. | Hij bakte worstjes als ontbijt.
I ordered a steak. | Ik heb een biefstuk besteld.
I don't eat much meat. | Ik eet niet veel vlees.
Is this beef or pork? | Is dit rundvlees of varkensvlees?
Is there any meat in this dish? | Zit er vlees in dit gerecht?
Can I get a medium latte with a splash of almond milk and two raw sugars? | Mag ik een middelgrote latte met een scheutje amandelmelk en twee zakjes rietsuiker?
I'd like a small iced Americano, please. | Ik wil graag een kleine ijskoude americano.
Can I get an extra shot in that? | Mag er een extra shot in?
For here, please. | Om hier op te drinken, alstublieft.
Just a splash of milk, please. | Alleen een scheutje melk, alstublieft.
Could I have it with almond milk instead? | Mag het met amandelmelk in plaats daarvan?
Can you make it half sweet? | Kunt u hem half zoet maken?
Where can I pick up my order? | Waar kan ik mijn bestelling ophalen?
Can I get a name for the order? | Mag ik een naam voor de bestelling?
`,
});

// ---------- 中級 Intermediate ----------
addDutch("food", {
  words: `
appetizer | het voorgerecht | We deelden een voorgerecht voor het hoofdgerecht.
reservation | de reservering | Ik heb gereserveerd voor zes personen.
vegetarian | de vegetariër | Mijn zus is vegetariër, dus ze eet geen vlees.
spicy | pittig | Is dit gerecht erg pittig?
leftovers | de restjes | Mag ik de restjes mee naar huis nemen?
recommend | aanraden | Wat raadt u aan?
ingredient | het ingrediënt | Verse ingrediënten maken het grote verschil.
recipe | het recept | Wil je je recept delen?
portion | de portie | De porties hier zijn enorm.
flavor | de smaak | Welke smaak ijs wil je?
takeout | het afhaaleten | Laten we vanavond gewoon afhaaleten halen.
buffet | het buffet | Het hotel heeft een ontbijtbuffet.
beverage | de drank | Drankjes zijn niet bij de prijs inbegrepen.
grilled | gegrild | Ik neem de gegrilde zalm.
fried | gefrituurd; gebakken | Gefrituurde kip is mijn guilty pleasure.
steamed | gestoomd | Gestoomde dumplings zijn gezonder dan gebakken.
raw | rauw | Sushi bevat vaak rauwe vis.
fresh | vers | Op de markt verkopen ze verse groenten.
frozen | diepvries | Diepvriesmaaltijden zijn handig, maar minder lekker.
organic | biologisch | Ze kopen alleen biologische producten.
diet | het dieet | Ik ben op dieet, dus geen toetje voor mij.
calories | de calorieën | Dit drankje bevat veel calorieën.
nutrition | de voeding | Goede voeding is belangrijk voor kinderen.
seasoning | de kruiden; de smaakmakers | Doe een beetje kruiden in de soep.
side dish | het bijgerecht | Kimchi is een populair bijgerecht.
specialty | de specialiteit | Noedels met rundvlees zijn hier de specialiteit.
street food | het straatvoedsel | Taiwan is beroemd om zijn straatvoedsel.
night market | de nachtmarkt | Laten we vanavond naar de nachtmarkt gaan.
refill | het bijschenken | Mag ik nog een keer koffie bijgeschonken krijgen?
tip | de fooi | In de VS geeft men meestal vijftien tot twintig procent fooi.
waiter | de ober | De ober bracht onze drankjes snel.
crispy | knapperig | Het vel is perfect knapperig.
bland | flauw | De soep is een beetje flauw. Er moet zout bij.
dumpling | de dumpling | We maakten dumplings voor Nieuwjaar.
sauce | de saus | Deze saus is een beetje zoet.
broth | de bouillon | Het kost zes uur om de bouillon te maken.
cafeteria | de kantine | De kantine gaat om half twaalf open.
bakery | de bakkerij | Er is een geweldige bakkerij bij mijn kantoor.
grocery store | de supermarkt; de kruidenier | Ik moet even langs de supermarkt.
supermarket | de supermarkt | De supermarkt is open tot tien uur.
convenience store | de buurtwinkel; de gemakswinkel | Er is op elke hoek een gemakswinkel.
lunchbox | de lunchtrommel | Mijn moeder maakt een lunchtrommel voor me klaar.
bubble tea | de bubbelthee | Bubbelthee is in Taiwan uitgevonden.
craving | de trek | Ik heb trek in hotpot.
hot pot | de hotpot | Laten we vanavond hotpot eten.
barbecue | de barbecue | We barbecueën elk Maanfeest.
microwave | in de magnetron opwarmen | Warm de restjes gewoon op in de magnetron.
boil | koken | Breng het water aan de kook voordat je de noedels toevoegt.
fry | bakken | Bak het ei twee minuten.
chop | fijnhakken | Hak de uien fijn.
mix | mengen | Meng de bloem en de suiker.
bake | bakken (in de oven) | In het weekend bak ik koekjes.
oven | de oven | Verwarm de oven voor op 180 graden.
expired | over de datum | Deze melk is over de datum.
gluten-free | glutenvrij | Heeft u glutenvrije opties?
allergy | de allergie | Ik heb een allergie voor zeevruchten.
dairy | de zuivel | Ik mag geen zuivel eten.
seafood | de zeevruchten | Keelung is beroemd om zijn zeevruchten.
tofu | de tofu | Mapo-tofu is pittig en heerlijk.
brunch | de brunch | Laten we zondag afspreken voor een brunch.
set meal | het menu; de vaste maaltijd | Het menu wordt geserveerd met soep en een drankje.
to go | om mee te nemen | Mag ik dit meenemen?
self-service | de zelfbediening | Dit is een zelfbedieningsrestaurant.
tasty | lekker | Deze koekjes zijn echt lekker.
overcooked | te gaar | De pasta is te gaar.
juicy | sappig | Deze mango is zo sappig.
chef | de chef-kok | De chef-kok kwam de gasten begroeten.
delivery | de bezorging | De bezorging duurde bijna een uur.
napkin | het servet | Mag ik nog een servet, alstublieft?
straw | het rietje | Veel winkels geven geen plastic rietje meer.
cutlery | het bestek | Het bestek ligt in de bovenste la.
vinegar | de azijn | Doop de dumplings in azijn.
soy sauce | de sojasaus | Doe een beetje sojasaus op de rijst.
ketchup | de ketchup | Wil je ketchup bij je friet?
mustard | de mosterd | Ik hou van mosterd op mijn hotdog.
mayonnaise | de mayonaise | Deze salade heeft te veel mayonaise.
flour | de bloem | Voor deze taart heb je twee kopjes bloem nodig.
dough | het deeg | Kneed het deeg tien minuten.
stew | de stoofpot | Rundvleesstoofpot is perfect voor de winter.
porridge | de pap | Ik at rijstepap toen ik ziek was.
sushi | de sushi | We aten sushi als avondeten.
curry | de curry | Japanse curry is een beetje zoet.
pasta | de pasta | Ze maakte pasta met tomatensaus.
salmon | de zalm | Gegrilde zalm is gezond en lekker.
lamb | het lamsvlees | Ik heb nog nooit lamsvlees geprobeerd.
peel | schillen | Wil je de aardappelen schillen?
slice | in plakjes snijden | Snijd het brood in dunne plakjes.
stir | roeren | Roer in de soep, zodat hij niet aanbrandt.
roast | braden | We braden elke kerst een kip.
defrost | ontdooien | Laat het vlees een nacht in de koelkast ontdooien.
healthy | gezond | Ik probeer gezond te eten.
junk food | het junkfood | Te veel junkfood is slecht voor je.
vending machine | de automaat | Ik haalde een drankje uit de automaat.
food court | de foodcourt | Laten we bij de foodcourt in het winkelcentrum eten.
queue | de rij | Er staat een lange rij voor de noedelzaak.
decaf | de cafeïnevrije koffie | 's Avonds drink ik cafeïnevrije koffie.
skim milk | de magere melk | Een latte met magere melk, alstublieft.
whole grain | volkoren | Volkorenbrood geeft langer een vol gevoel.
protein | het eiwit | Eieren zijn een goede bron van eiwit.
vitamin | de vitamine | Sinaasappels zitten vol vitamine C.
piece of cake | een fluitje van een cent | De toets was een fluitje van een cent.
spill the beans | uit de school klappen | Klap niet uit de school over het feest.
in a nutshell | in een notendop | In een notendop: het restaurant was te duur.
bring home the bacon | de kost verdienen | Mijn beide ouders verdienen de kost.
couch potato | de bankhanger | Wees geen bankhanger; laten we naar buiten gaan.
cry over spilled milk | gedane zaken nemen geen keer | Het is gebeurd. Gedane zaken nemen geen keer.
sell like hotcakes | als warme broodjes over de toonbank gaan | Deze nieuwe telefoons gaan als warme broodjes over de toonbank.
not my cup of tea | niet mijn ding | Pittig eten is niet mijn ding.
big cheese | de hoge piet | Hij is de hoge piet in dit bedrijf.
go bananas | uit je dak gaan | De kinderen gaan uit hun dak als ze de taart zien.
the apple of my eye | mijn oogappel | Mijn dochter is mijn oogappel.
have a sweet tooth | een zoetekauw zijn | Ik ben een zoetekauw, dus ik ben dol op toetjes.
take it with a grain of salt | met een korreltje zout nemen | Hij overdrijft, dus neem het met een korreltje zout.
eat your words | je woorden terugnemen | Je zei dat ik zou zakken. Neem je woorden maar terug!
full of beans | vol energie | De kinderen zitten vanochtend vol energie.
an aversion to | een afkeer van | Als kind had ik een afkeer van groenten.
can't stand | niet kunnen uitstaan | Ik kan de geur van doerian niet uitstaan.
flat | verschaald; zonder prik | Deze frisdrank smaakt verschaald.
go flat | verschalen | Doe de dop op de fles, anders verschaalt de cola.
lose its fizz | de prik verliezen | Bruisend water kan binnen een paar uur zijn prik verliezen.
ginger duck | de eend met gember | Eend met gember is het perfecte gerecht voor een koude winteravond.
sesame oil chicken | de kip in sesamolie | Kip in sesamolie wordt vaak met dunne noedels geserveerd.
mutton hotpot | de hotpot met schapenvlees | Het vriest. Laten we vanavond hotpot met schapenvlees eten.
goat meat | het geitenvlees | De meeste 'schapenvlees'-hotpot in Taiwan is eigenlijk met geitenvlees.
rice wine | de rijstwijn | Er zit veel rijstwijn in deze soep.
black sesame oil | de zwarte sesamolie | Bak eerst de plakjes gember in zwarte sesamolie.
eat like a horse | eten als een paard | Tienerjongens eten als een paard.
`,
  phrases: `
Could we get a table by the window? | Kunnen we een tafel bij het raam krijgen?
I'm allergic to peanuts. | Ik ben allergisch voor pinda's.
Let's split the bill. | Laten we de rekening delen.
Do you have any vegetarian options? | Heeft u vegetarische opties?
What's the special of the day? | Wat is de dagschotel?
I'll go with the set menu. | Ik neem het vaste menu.
Could I get the dressing on the side? | Mag de dressing apart?
How would you like your steak? | Hoe wilt u uw biefstuk?
Medium rare, please. | Medium-rare, alstublieft.
Is service charge included? | Is de bediening inbegrepen?
I think there's a mistake on the bill. | Ik denk dat er een fout in de rekening zit.
We didn't order this. | Dit hebben we niet besteld.
Excuse me, we've been waiting for a while. | Pardon, we wachten al een tijdje.
Could you make it less sweet? | Kunt u het minder zoet maken?
Can I substitute fries for salad? | Kan ik in plaats van friet salade krijgen?
Does this contain nuts? | Zitten hier noten in?
I'm lactose intolerant. | Ik ben lactose-intolerant.
I'm trying to eat healthier. | Ik probeer gezonder te eten.
I've been cutting down on fried food. | Ik eet minder gefrituurd eten.
This place has great reviews online. | Deze zaak heeft geweldige recensies online.
We should book a table in advance. | We moeten van tevoren een tafel reserveren.
They don't take reservations on weekends. | In het weekend nemen ze geen reserveringen aan.
There's usually a long line at lunchtime. | Rond lunchtijd staat er meestal een lange rij.
Let's grab a quick bite before the movie. | Laten we voor de film snel een hapje eten.
I'm craving something sweet. | Ik heb trek in iets zoets.
I could eat a horse. | Ik rammel van de honger.
I'm stuffed. I can't eat another bite. | Ik zit propvol. Ik krijg geen hap meer naar binnen.
This is way too greasy for me. | Dit is veel te vet voor mij.
The portions here are huge. | De porties hier zijn enorm.
It's a bit pricey, but it's worth it. | Het is een beetje duur, maar het is het waard.
I'll pay for this round. | Ik betaal dit rondje.
Let's split it three ways. | Laten we het door drieën delen.
Could we get separate checks? | Kunnen we apart betalen?
Do you deliver to this area? | Bezorgen jullie in deze buurt?
The delivery is running late. | De bezorging is vertraagd.
Shall I make dinner tonight? | Zal ik vanavond koken?
What should I bring to the potluck? | Wat zal ik meenemen naar het samen-eten?
Can you show me how to make this? | Kun je me laten zien hoe je dit maakt?
You need to marinate the meat overnight. | Je moet het vlees een nacht marineren.
Boil the water first, then add the noodles. | Breng eerst het water aan de kook en doe dan de noedels erbij.
Stir it gently so it doesn't burn. | Roer voorzichtig, zodat het niet aanbrandt.
Add a pinch of salt. | Voeg een snufje zout toe.
Let it simmer for twenty minutes. | Laat het twintig minuten sudderen.
Preheat the oven to 180 degrees. | Verwarm de oven voor op 180 graden.
This recipe is easy to follow. | Dit recept is makkelijk te volgen.
I ran out of soy sauce. | Mijn sojasaus is op.
Can you pick up some eggs on your way home? | Kun je op weg naar huis wat eieren halen?
Check the expiration date before you buy it. | Kijk naar de houdbaarheidsdatum voordat je het koopt.
This is my comfort food. | Dit is mijn troosteten.
It reminds me of my grandmother's cooking. | Het doet me denken aan de kookkunst van mijn oma.
Have you tried the local street food? | Heb je het lokale straatvoedsel al geprobeerd?
You have to try the stinky tofu here. | Je moet hier de stinktofu proberen.
It tastes better than it smells. | Het smaakt beter dan het ruikt.
I'm not a big fan of seafood. | Ik ben niet zo dol op zeevruchten.
I'll eat almost anything. | Ik eet bijna alles.
I'm a picky eater. | Ik ben een kieskeurige eter.
Can I get a refill? | Mag ik nog een keer bijgeschonken krijgen?
Refills are free here. | Bijschenken is hier gratis.
Could you pack the rest for me? | Kunt u de rest voor me inpakken?
I'd like to make a reservation for Friday night. | Ik wil graag reserveren voor vrijdagavond.
Is there a dress code? | Is er een kledingvoorschrift?
Could we move to a quieter table? | Kunnen we naar een rustiger tafel?
The food took ages to arrive. | Het duurde eeuwen voordat het eten kwam.
My soup is lukewarm. Could you heat it up? | Mijn soep is lauw. Kunt u hem opwarmen?
Compliments to the chef. | Mijn complimenten aan de kok.
Everything was delicious. | Alles was heerlijk.
Do you have a kids' menu? | Heeft u een kindermenu?
Is this dish enough for two people? | Is dit gerecht genoeg voor twee personen?
What comes with the main course? | Wat zit er bij het hoofdgerecht?
Does it come with rice? | Zit er rijst bij?
I'll have the soup instead of the salad. | Ik neem de soep in plaats van de salade.
Could I have the bill when you get a chance? | Mag ik straks de rekening?
Do you accept mobile payment? | Kan ik mobiel betalen?
We'd like to order some drinks first. | We willen eerst wat drankjes bestellen.
I'll need a few more minutes to decide. | Ik heb nog een paar minuten nodig om te kiezen.
What's the most popular dish here? | Wat is hier het populairste gerecht?
I'd recommend the braised pork rice. | Ik raad de rijst met gestoofd varkensvlees aan.
Let's try somewhere new this time. | Laten we deze keer iets nieuws proberen.
I know a great little place around the corner. | Ik ken een leuk tentje om de hoek.
They're famous for their soup dumplings. | Ze zijn beroemd om hun soepdumplings.
I usually pack my own lunch. | Ik neem meestal mijn eigen lunch mee.
I eat out almost every day. | Ik eet bijna elke dag buiten de deur.
Eating out adds up quickly. | Uit eten gaan loopt snel in de papieren.
I'm meal-prepping for the week. | Ik kook voor de hele week vooruit.
Let's have a barbecue this weekend. | Laten we dit weekend barbecueën.
Who's in charge of the drinks? | Wie zorgt voor de drankjes?
I'll bring dessert. | Ik neem het toetje mee.
This cake is homemade. | Deze taart is zelfgemaakt.
Could you save me a slice? | Wil je een stukje voor me bewaren?
I've had too much coffee today. | Ik heb vandaag te veel koffie gedronken.
I'm cutting back on caffeine. | Ik minder met cafeïne.
Decaf, please. | Cafeïnevrij, alstublieft.
Oat milk instead of regular milk, please. | Havermelk in plaats van gewone melk, alstublieft.
This tea has a strong aftertaste. | Deze thee heeft een sterke nasmaak.
The meat is a bit tough. | Het vlees is een beetje taai.
The vegetables are perfectly crispy. | De groenten zijn perfect knapperig.
Let's leave a tip. | Laten we een fooi achterlaten.
Tipping isn't common here. | Fooi geven is hier niet gebruikelijk.
Food is a big part of the culture here. | Eten is hier een belangrijk deel van de cultuur.
Could you recommend a good place for brunch? | Kun je een goede plek voor brunch aanraden?
I'd love to show you some real local food. | Ik laat je graag echt lokaal eten zien.
This place doesn't look fancy, but the food is amazing. | Deze zaak ziet er niet chique uit, maar het eten is geweldig.
The line is long, but it's worth the wait. | De rij is lang, maar het wachten waard.
Is there anything you can't eat for religious or health reasons? | Is er iets wat je om religieuze of gezondheidsredenen niet mag eten?
Let me know if you're vegetarian. | Laat het me weten als je vegetariër bent.
I'll ask them to make it less spicy for you. | Ik vraag of ze het minder pittig voor je maken.
It's made with pork belly slowly braised in soy sauce. | Het is gemaakt van buikspek dat langzaam in sojasaus is gestoofd.
It's kind of like a pancake, but with egg and green onions. | Het lijkt op een pannenkoek, maar met ei en lente-ui.
It smells strong, but it tastes much better than it smells. | Het ruikt sterk, maar het smaakt veel beter dan het ruikt.
Dip it in this sauce for more flavor. | Doop het in deze saus voor meer smaak.
You eat the dumpling in one bite, or bite a small hole to let the soup out. | Je eet de dumpling in één hap, of je bijt er een gaatje in om de soep eruit te laten.
In Taiwan, it's normal to slurp your noodles. | In Taiwan is het normaal om je noedels op te slurpen.
Don't stick your chopsticks straight up in your rice. | Steek je eetstokjes niet rechtop in je rijst.
You don't have to finish everything. Just try what you like. | Je hoeft niet alles op te eten. Probeer gewoon wat je lekker vindt.
This dish is usually eaten at breakfast. | Dit gerecht wordt meestal bij het ontbijt gegeten.
We usually drink bubble tea after a meal like this. | Na zo'n maaltijd drinken we meestal bubbelthee.
How does it compare to the food back home? | Hoe is het vergeleken met het eten thuis?
What's a typical dish from your country? | Wat is een typisch gerecht uit jouw land?
You don't need to tip here. | Je hoeft hier geen fooi te geven.
Next time, you can show me your favorite food. | De volgende keer mag jij me je lievelingseten laten zien.
I had an aversion to vegetables as a kid. | Als kind had ik een afkeer van groenten.
I've always had an aversion to spicy food. | Ik heb altijd een afkeer van pittig eten gehad.
I used to hate vegetables, but now I love them. | Vroeger haatte ik groenten, maar nu ben ik er dol op.
I'm not a big fan of broccoli. | Ik ben niet zo dol op broccoli.
Bitter melon is not my thing. | Bittere meloen is niet mijn ding.
The soda is flat. | De frisdrank is verschaald.
This soda tastes flat. I'm going to get another one. | Deze frisdrank smaakt verschaald. Ik haal een nieuwe.
The soda has gone flat. | De frisdrank is verschaald.
You left the soda open all night. It's gone flat. | Je hebt de frisdrank de hele nacht open laten staan. Hij is verschaald.
It's lost its fizz. | De prik is eraf.
I prefer my soda fresh. I don't like it when it loses its fizz. | Ik drink mijn frisdrank liever vers. Ik hou er niet van als de prik eraf is.
My soda has gone flat! | Mijn frisdrank is verschaald!
Let's get ginger duck tonight. It's freezing! | Laten we vanavond eend met gember eten. Het vriest!
Is there alcohol in this soup? | Zit er alcohol in deze soep?
Can I get some more thin noodles? | Mag ik nog wat dunne noedels?
He eats like a horse. | Hij eet als een paard.
`,
});

// ---------- 高級 Advanced ----------
addDutch("food", {
  words: `
palate | het verhemelte; de smaak | De wijn heeft een complexe smaak die een verfijnd verhemelte aanspreekt.
savory | hartig | Ik heb liever hartige snacks dan zoete.
culinary | culinair | Taipei heeft een levendige culinaire scene.
indulge | zich laten verwennen | We besloten ons te laten verwennen met een proeverijmenu van zeven gangen.
sustainable | duurzaam | Het restaurant serveert alleen duurzame vis en zeevruchten.
acquired taste | iets waar je aan moet wennen | Voor veel bezoekers is stinktofu iets waar je aan moet wennen.
gourmet | de fijnproever; gastronomisch | Ze openden een gastronomische burgerzaak.
cuisine | de keuken | De Taiwanese keuken combineert veel invloeden.
connoisseur | de kenner | Hij is een theekenner.
aroma | het aroma; de geur | De geur van vers brood vulde de kamer.
texture | de textuur | Ik hou van de taaie textuur van boba.
umami | de umami | Paddenstoelen geven een rijke umamismaak.
garnish | garneren | Garneer het gerecht met verse kruiden.
marinate | marineren | Marineer het varkensvlees een nacht.
ferment | fermenteren | Koreanen fermenteren kool om kimchi te maken.
simmer | sudderen | Laat de saus twintig minuten sudderen.
artisanal | ambachtelijk | De bakkerij verkoopt ambachtelijk zuurdesembrood.
farm-to-table | van boer tot bord | Restaurants met 'van boer tot bord' gebruiken lokale producten.
food security | de voedselzekerheid | Klimaatverandering bedreigt de wereldwijde voedselzekerheid.
food waste | de voedselverspilling | Supermarkten proberen voedselverspilling te verminderen.
processed food | het bewerkte voedsel | Te veel bewerkt voedsel is slecht voor je gezondheid.
additive | het additief; de toevoeging | Deze snack bevat geen kunstmatige toevoegingen.
moderation | de matigheid | Geniet met mate van snoep.
palatable | smakelijk; te pruimen | Door de honing was het medicijn beter te pruimen.
succulent | sappig | De biefstuk was mals en sappig.
decadent | decadent | Die chocoladetaart is echt decadent.
delicacy | de delicatesse | Vogelnestsoep geldt als een delicatesse.
fusion | de fusionkeuken | Het restaurant serveert Japans-Italiaanse fusion.
Michelin-starred | met een Michelinster | We hebben eindelijk in een restaurant met een Michelinster gegeten.
appetite | de eetlust | Stress kan je eetlust beïnvloeden.
wholesome | gezond en voedzaam | Ze kookt eenvoudige, voedzame maaltijden.
sommelier | de sommelier | De sommelier raadde een droge witte wijn aan.
gluttony | de vraatzucht | Feestmaaltijden leiden vaak tot vraatzucht.
caramelize | karameliseren | Karameliseer de uien langzaam.
emulsify | emulgeren | Klop om de dressing te emulgeren.
braise | stoven | Stoof het varkensvlees in sojasaus.
infuse | laten trekken; doordrenken | Laat de olie trekken met knoflook.
zest | de rasp (citrusschil) | Voeg een beetje citroenrasp toe.
tangy | pittig-fris | De saus is zoet en pittig-fris.
pungent | doordringend; scherp | Doerian heeft een doordringende geur.
velvety | fluweelzacht | De soep heeft een fluweelzachte textuur.
charred | geblakerd | Ik hou van de geblakerde randjes van de pizza.
bittersweet | bitterzoet | Pure chocolade heeft een bitterzoete smaak.
tasting menu | het proeverijmenu | Het proeverijmenu heeft negen gangen.
pairing | de combinatie (wijn-spijs) | De wijn-spijscombinatie was perfect.
provenance | de herkomst | Gasten vinden de herkomst van hun eten belangrijk.
foraging | het wildplukken | Wildplukken van kruiden is in trek bij koks.
plant-based | plantaardig | Plantaardig vlees wordt populair.
lab-grown | kweek- (in het lab gekweekt) | Kweekvlees kan de sector veranderen.
malnutrition | de ondervoeding | Ondervoeding blijft een probleem in arme regio's.
obesity | het overgewicht; de obesitas | Overgewicht bij kinderen neemt toe.
fermentation | de fermentatie | Door fermentatie krijgt sojasaus zijn smaak.
gastronomy | de gastronomie | Lyon is een hoofdstad van de gastronomie.
epicurean | epicurisch; genotzuchtig | Hij leidt een epicurisch leven.
famished | uitgehongerd | Na de wandeling waren we uitgehongerd.
scrumptious | overheerlijk | De taart was overheerlijk.
overrated | overschat | Dat restaurant is overschat.
mouthwatering | om je vingers bij af te likken | Het menu staat vol gerechten om je vingers bij af te likken.
condiment | de smaakmaker | Sojasaus is hier de meest gebruikte smaakmaker.
staple | het basisvoedsel | Rijst is basisvoedsel in Azië.
perishable | bederfelijk | Bewaar bederfelijk voedsel in de koelkast.
shelf life | de houdbaarheid | Ingeblikt voedsel is lang houdbaar.
food chain | de voedselketen | Elke schakel in de voedselketen telt.
agribusiness | de agro-industrie | De agro-industrie domineert de wereldwijde voedselproductie.
fine dining | de fine dining | Fine dining draait niet altijd om de prijs.
comfort food | het troosteten | Instantnoedels zijn mijn troosteten.
al dente | al dente | Kook de pasta tot hij al dente is.
charcuterie | de charcuterie | We bestelden een charcuterieplank om te delen.
sous vide | sous-vide | De biefstuk was urenlang sous-vide gegaard.
smoky | rokerig | De saus heeft een rijke, rokerige smaak.
piquant | pikant | De dressing is aangenaam pikant.
aftertaste | de nasmaak | Deze thee laat een zoete nasmaak achter.
mouthfeel | het mondgevoel | Het ijs heeft een zacht, romig mondgevoel.
seasonal | seizoensgebonden | De chef gebruikt alleen groenten van het seizoen.
locally sourced | lokaal ingekocht | Al onze ingrediënten zijn lokaal ingekocht.
food miles | de voedselkilometers | Lokaal kopen vermindert het aantal voedselkilometers.
carbon footprint | de ecologische voetafdruk | Rundvlees heeft een veel grotere ecologische voetafdruk dan bonen.
vegan | veganistisch | De bakkerij heeft verschillende veganistische toetjes.
pescatarian | de pescotariër | Als pescotariër eet ze wel vis, maar geen vlees.
intermittent fasting | het intermittent fasting; het periodiek vasten | Hij doet al een jaar aan periodiek vasten.
superfood | het superfood | Blauwe bessen worden vaak een superfood genoemd.
probiotic | probiotisch | Yoghurt bevat probiotische bacteriën.
antioxidant | de antioxidant | Groene thee is rijk aan antioxidanten.
cholesterol | het cholesterol | Gefrituurd eten kan je cholesterol verhogen.
sodium | het natrium | Instantnoedels bevatten erg veel natrium.
saturated fat | het verzadigd vet | Boter bevat veel verzadigd vet.
food poisoning | de voedselvergiftiging | Niet goed gare kip kan voedselvergiftiging veroorzaken.
contamination | de besmetting | Gebruik aparte snijplanken om besmetting te voorkomen.
hygiene | de hygiëne | De keukenhygiëne wordt door inspecteurs gecontroleerd.
food safety | de voedselveiligheid | Schandalen rond voedselveiligheid schaden het vertrouwen van het publiek.
hospitality | de horeca; de gastvrijheid | De horeca werd hard getroffen door de pandemie.
ambience | de sfeer | Het restaurant heeft een warme, ontspannen sfeer.
omakase | de omakase | Het omakase-menu verandert elke dag.
street vendor | de straatverkoper | Deze straatverkoper heeft de beste pannenkoeken met lente-ui.
potluck | het samen-eten (iedereen neemt iets mee) | Iedereen nam een gerecht mee naar het samen-eten.
banquet | het banket | Het trouwbanket had twaalf gangen.
feast | het feestmaal | Het diner op Chinees Nieuwjaar is een echt feestmaal.
nibble | knabbelen | Ze knabbelde voor het eten op wat crackers.
devour | verslinden | De kinderen verslonden de pizza binnen een paar minuten.
crave | trek hebben in | Als het koud is, heb ik altijd trek in pittig eten.
bite off more than you can chew | te veel hooi op je vork nemen | Neem met drie banen niet te veel hooi op je vork.
have your cake and eat it too | van twee walletjes eten | Je kunt niet van twee walletjes eten.
butter someone up | iemand stroop om de mond smeren | Probeer niemand stroop om de mond te smeren voor opslag.
food for thought | stof tot nadenken | Je toespraak gaf me stof tot nadenken.
half-baked | halfbakken | Dat is een halfbakken idee.
the proof of the pudding is in the eating | de proef op de som | De proef op de som nemen, dus laten we het proberen.
a bad apple | een rotte appel | Hij is een rotte appel; vertrouw hem niet.
walk on eggshells | op eieren lopen | Bij mijn boze baas loop ik op eieren.
egg on your face | voor schut staan | Controleer je feiten, anders sta je voor schut.
bread and butter | de broodwinning | Trouwfoto's zijn onze broodwinning.
cool as a cucumber | koel en kalm | Ze bleef koel en kalm tijdens het sollicitatiegesprek.
too many cooks spoil the broth | te veel koks bederven de brij | Te veel koks bederven de brij, dus laat één persoon beslissen.
cream of the crop | het neusje van de zalm | Deze studenten zijn het neusje van de zalm.
souped-up | opgevoerd | Hij rijdt in een opgevoerde oude auto.
the icing on the cake | de kers op de taart | Het gratis toetje was de kers op de taart.
nourish | voeden; aansterken | In Taiwan eet men in de winter eend met gember om aan te sterken.
disguise | vermommen | Dat stuk gember was vermomd als eendenvlees.
contain | bevatten | Dit gerecht kan alcohol bevatten.
consume | nuttigen | Rijd niet als je veel eten met rijstwijn hebt genuttigd.
substitute | vervangen | Je kunt de eend door kip vervangen.
authentic | authentiek | Hier serveren ze authentieke Taiwanese eend met gember.
reservation | de reservering | Reserveer, anders wacht je een uur op hotpot.
gathering | de bijeenkomst | Hotpot is perfect voor een winters samenzijn.
temperature | de temperatuur | Als de temperatuur daalt, lopen hotpotrestaurants snel vol.
transform | veranderen in | Koud weer verandert hotpotzaken in plekken voor familiereünies.
`,
  phrases: `
This dish really hits the spot. | Dit gerecht smaakt precies zoals ik wilde.
I'm trying to cut back on sugar. | Ik probeer minder suiker te eten.
The flavors are well balanced, though the sauce is a bit overpowering. | De smaken zijn goed in balans, al overheerst de saus een beetje.
The menu leans heavily on seasonal, locally sourced ingredients. | Het menu leunt sterk op lokale ingrediënten van het seizoen.
The chef strikes a fine balance between tradition and innovation. | De chef vindt een mooi evenwicht tussen traditie en vernieuwing.
It's a bit overrated, if you ask me. | Het is een beetje overschat, als je het mij vraagt.
The flavors didn't quite come together. | De smaken kwamen niet helemaal samen.
The broth is rich without being heavy. | De bouillon is vol zonder zwaar te zijn.
There's a subtle hint of citrus in the sauce. | Er zit een subtiele hint van citrus in de saus.
The texture is what really makes this dish. | Het is vooral de textuur die dit gerecht bijzonder maakt.
It's an acquired taste, but once you're hooked, there's no going back. | Je moet eraan wennen, maar als je eenmaal verslaafd bent, is er geen weg terug.
I'm not much of a foodie, but this was outstanding. | Ik ben niet echt een foodie, maar dit was uitmuntend.
The wine pairing really elevated the meal. | De bijpassende wijnen tilden de maaltijd echt naar een hoger niveau.
I'd steer clear of the dessert menu. | Ik zou de dessertkaart links laten liggen.
The service was attentive without being intrusive. | De bediening was attent zonder opdringerig te zijn.
The restaurant has been riding on its reputation for years. | Het restaurant teert al jaren op zijn reputatie.
Prices have crept up since it got a Michelin star. | De prijzen zijn langzaam gestegen sinds het een Michelinster kreeg.
It's more about the experience than the food itself. | Het draait meer om de beleving dan om het eten zelf.
I'm trying to be more mindful of what I eat. | Ik probeer bewuster te zijn van wat ik eet.
I've cut out processed food almost entirely. | Ik eet bijna helemaal geen bewerkt voedsel meer.
Everything in moderation is my rule of thumb. | Alles met mate is mijn vuistregel.
I'm intermittent fasting, so I skip breakfast. | Ik doe aan periodiek vasten, dus ik sla het ontbijt over.
Plant-based diets have really gone mainstream. | Plantaardige diëten zijn echt mainstream geworden.
Food waste is a huge problem in the restaurant industry. | Voedselverspilling is een groot probleem in de horeca.
Many restaurants now donate their surplus food. | Veel restaurants doneren nu hun overgebleven eten.
Rising food prices are squeezing household budgets. | Stijgende voedselprijzen knijpen het huishoudbudget af.
Food safety scandals have shaken consumer confidence. | Schandalen rond voedselveiligheid hebben het consumentenvertrouwen geschokt.
The label is misleading about the sugar content. | Het etiket is misleidend over het suikergehalte.
Street food is the soul of this city. | Straatvoedsel is de ziel van deze stad.
Night markets offer a window into local life. | Nachtmarkten bieden een kijkje in het lokale leven.
This dish has its roots in Hakka cuisine. | Dit gerecht vindt zijn oorsprong in de Hakka-keuken.
Fusion cuisine can be hit or miss. | Fusionkeuken kan goed of slecht uitpakken.
The dish was let down by an overly sweet sauce. | Het gerecht werd verpest door een te zoete saus.
The seasoning was spot on. | De kruiding was precies goed.
It was a bit underwhelming, considering the hype. | Gezien de hype viel het een beetje tegen.
I'll give it another shot when the menu changes. | Ik geef het nog een kans als het menu verandert.
The kitchen is clearly understaffed tonight. | De keuken heeft vanavond duidelijk te weinig personeel.
We had to send the dish back because it was undercooked. | We moesten het gerecht terugsturen omdat het niet gaar was.
The manager comped our drinks to apologize. | De manager bood ons als excuus de drankjes aan.
We'd like to speak to the manager about our experience. | We willen graag met de manager over onze ervaring praten.
I have a severe allergy, so cross-contamination is a real concern. | Ik heb een ernstige allergie, dus kruisbesmetting is een echte zorg.
Could you check with the kitchen whether it's cooked in the same oil? | Kunt u bij de keuken navragen of het in dezelfde olie wordt gebakken?
I'd rather splurge on one great meal than eat out every day. | Ik geef liever één keer veel uit aan een geweldige maaltijd dan dat ik elke dag uit eten ga.
Home cooking gives you full control over what goes into your food. | Thuis koken geeft je volledige controle over wat er in je eten gaat.
Batch cooking on Sundays saves me a lot of time. | Op zondag in grote porties koken scheelt me veel tijd.
The secret is to let the flavors develop overnight. | Het geheim is de smaken een nacht te laten intrekken.
You can't rush a good stew. | Een goede stoofpot kun je niet opjagen.
I always eyeball the measurements. | Ik meet altijd op het oog af.
Baking is more of a science than cooking. | Bakken is meer een wetenschap dan koken.
This recipe has been handed down for generations. | Dit recept wordt al generaties lang doorgegeven.
Food brings people together in a way nothing else does. | Eten brengt mensen samen zoals niets anders dat doet.
Sharing dishes is central to dining culture here. | Gerechten delen staat hier centraal in de eetcultuur.
In some cultures, finishing your plate signals you're still hungry. | In sommige culturen betekent een leeg bord dat je nog honger hebt.
Table manners vary widely from country to country. | Tafelmanieren verschillen sterk van land tot land.
It's considered rude to stick your chopsticks upright in rice. | Het geldt als onbeleefd om je eetstokjes rechtop in de rijst te steken.
The farm-to-table movement has changed how chefs think about sourcing. | De 'van boer tot bord'-beweging heeft veranderd hoe koks over inkoop denken.
Lab-grown meat could transform the food industry. | Kweekvlees zou de voedingsindustrie kunnen veranderen.
I'm skeptical about the health claims on superfoods. | Ik sta sceptisch tegenover de gezondheidsclaims van superfoods.
Nutrition advice seems to change every few years. | Voedingsadvies lijkt om de paar jaar te veranderen.
Portion control matters more than any particular diet. | Portiegrootte is belangrijker dan welk dieet dan ook.
I've developed a real appreciation for bitter flavors. | Ik ben bittere smaken echt gaan waarderen.
This coffee has notes of dark chocolate and cherry. | Deze koffie heeft tonen van pure chocolade en kers.
The tea ceremony is as much about patience as it is about taste. | De theeceremonie draait net zo goed om geduld als om smaak.
I'm a creature of habit when it comes to breakfast. | Bij het ontbijt ben ik een gewoontedier.
Let's not go overboard with the ordering this time. | Laten we deze keer niet overdrijven met bestellen.
We ordered way more than we could possibly eat. | We bestelden veel meer dan we ooit op konden.
I'll have whatever you're having. | Ik neem hetzelfde als jij.
Shall we order a few dishes to share? | Zullen we een paar gerechten bestellen om te delen?
I'm happy to go along with whatever the group decides. | Ik ga graag mee met wat de groep beslist.
Let's not make a big fuss about the bill. | Laten we niet moeilijk doen over de rekening.
Dinner's on the company tonight. | Het diner is vanavond op kosten van de zaak.
I'll get this one, and you can get the next. | Ik betaal deze, dan betaal jij de volgende.
The atmosphere more than made up for the slow service. | De sfeer maakte de trage bediening ruimschoots goed.
It's a hidden gem that only locals know about. | Het is een verborgen pareltje dat alleen de lokale bevolking kent.
The place has lost its charm since it expanded. | De zaak heeft zijn charme verloren sinds de uitbreiding.
Chain restaurants have pushed out many family-run diners. | Ketenrestaurants hebben veel familierestaurants verdrongen.
Delivery apps take a hefty cut from every order. | Bezorgapps nemen een flink deel van elke bestelling.
Ghost kitchens only exist for delivery orders. | Ghost kitchens bestaan alleen voor bezorgbestellingen.
Rising rents are forcing small eateries to close. | Stijgende huren dwingen kleine eetgelegenheden te sluiten.
The dish is a bit of a guilty pleasure for me. | Dit gerecht is een beetje een guilty pleasure voor mij.
I can't resist anything with truffle in it. | Ik kan niets weerstaan waar truffel in zit.
I find this kind of food incredibly comforting. | Ik vind dit soort eten ongelooflijk troostend.
The spice level here is not for the faint-hearted. | Hoe pittig het hier is, is niets voor bangeriken.
My taste buds are still recovering. | Mijn smaakpapillen zijn nog aan het herstellen.
It's an interesting take on a classic dish. | Het is een interessante versie van een klassiek gerecht.
The presentation was stunning, almost too pretty to eat. | De presentatie was prachtig, bijna te mooi om op te eten.
I value good ingredients over fancy techniques. | Ik vind goede ingrediënten belangrijker dan chique technieken.
Simple food done well is hard to beat. | Eenvoudig eten dat goed gemaakt is, is moeilijk te overtreffen.
The smell alone brings back childhood memories. | Alleen de geur al roept jeugdherinneringen op.
Every region has its own take on this soup. | Elke regio heeft zijn eigen versie van deze soep.
Hospitality is part of what makes a restaurant memorable. | Gastvrijheid is deel van wat een restaurant onvergetelijk maakt.
I'd happily wait an hour in line for this. | Hiervoor sta ik met plezier een uur in de rij.
I'm not sure it lives up to the hype. | Ik weet niet of het de hype waarmaakt.
It's a classic case of style over substance. | Het is een klassiek geval van schijn boven inhoud.
Reviews can be gamed, so I take them with a grain of salt. | Recensies kunnen gemanipuleerd worden, dus ik neem ze met een korreltje zout.
It's worth going out of your way for. | Het is de moeite van een omweg waard.
The menu caters to a wide range of dietary needs. | Het menu houdt rekening met allerlei dieetwensen.
I appreciate that they're transparent about where their meat comes from. | Ik waardeer het dat ze open zijn over waar hun vlees vandaan komt.
Cooking for others is one of the ways I show I care. | Koken voor anderen is een van de manieren waarop ik laat zien dat ik om ze geef.
A good meal can turn a bad day around. | Een goede maaltijd kan een slechte dag goedmaken.
If you want to understand a place, start with its food. | Wil je een plek begrijpen, begin dan bij het eten.
This dish has a story behind it, and it goes back generations. | Achter dit gerecht zit een verhaal dat generaties teruggaat.
The flavor is hard to describe; it's savory, a bit sweet, and very comforting. | De smaak is moeilijk te beschrijven: hartig, een beetje zoet en heel troostend.
It's an acquired taste, so no pressure if it's not for you. | Je moet eraan wennen, dus geen druk als het niets voor jou is.
Night markets are where you'll find the most authentic street food. | Op nachtmarkten vind je het meest authentieke straatvoedsel.
Every family has its own version of this recipe. | Elk gezin heeft zijn eigen versie van dit recept.
In our culture, sharing food is a way of showing hospitality. | In onze cultuur is eten delen een manier om gastvrijheid te tonen.
Locals tend to judge a restaurant by how crowded it is. | De lokale bevolking beoordeelt een restaurant vaak op hoe druk het is.
I chose dishes that are mild, so you can ease into the local flavors. | Ik heb milde gerechten gekozen, zodat je rustig aan de lokale smaken kunt wennen.
Feel free to be honest; I won't be offended if you don't like it. | Zeg het gerust eerlijk; ik ben niet beledigd als je het niet lekker vindt.
The real challenge of eating ginger duck on a cold night is surviving that one piece of old ginger perfectly disguised as meat. | De echte uitdaging van eend met gember op een koude avond is dat ene stuk oude gember overleven dat perfect vermomd is als vlees.
My mom completely ignored the fact that her homemade sesame oil chicken contains enough rice wine to knock out a horse. | Mijn moeder negeerde volledig dat haar zelfgemaakte kip in sesamolie genoeg rijstwijn bevat om een paard te vellen.
Whenever the temperature drops below 18 degrees, every mutton hotpot joint suddenly transforms into an impromptu outdoor reunion. | Zodra de temperatuur onder de 18 graden zakt, verandert elke hotpotzaak met schapenvlees plotseling in een spontane reünie buiten.
`,
});
