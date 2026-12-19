// 荷蘭文對照（Nederlands）：身體・健康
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
addDutch("health", {
  words: `
head | het hoofd | Mijn hoofd doet pijn.
hair | het haar | Ze heeft lang haar.
face | het gezicht | Was je gezicht.
eye | het oog | Er zit iets in mijn oog.
ear | het oor | Mijn oor doet pijn.
nose | de neus | Snuit je neus.
mouth | de mond | Doe je mond open, alsjeblieft.
tooth | de tand | Mijn tand zit los.
tongue | de tong | Steek je tong uit.
lip | de lip | Mijn lip is droog.
neck | de nek | Mijn nek is stijf.
shoulder | de schouder | Mijn schouder doet pijn als ik mijn arm optil.
arm | de arm | Hij heeft zijn arm gebroken.
elbow | de elleboog | Ik stootte mijn elleboog tegen de tafel.
hand | de hand | Was je handen.
finger | de vinger | Ik heb in mijn vinger gesneden.
thumb | de duim | Steek je duim op!
fingernail | de vingernagel | Knip je vingernagels.
chest | de borst | Ik heb pijn op de borst.
stomach | de buik; de maag | Ik heb buikpijn.
back | de rug | Mijn rug is pijnlijk.
leg | het been | Mijn been is moe.
knee | de knie | Ik heb mijn knie bezeerd.
foot | de voet | Mijn voet is koud.
toe | de teen | Ik heb mijn teen gestoten.
skin | de huid | Mijn huid is droog in de winter.
bone | het bot | Melk is goed voor je botten.
blood | het bloed | Er zit bloed op je shirt.
heart | het hart | Je hart klopt snel als je rent.
brain | de hersenen | Slaap is goed voor je hersenen.
cheek | de wang | Haar wangen zijn rood.
chin | de kin | Hij heeft een snee in zijn kin.
eyebrow | de wenkbrauw | Ze trok een wenkbrauw op.
eyelash | de wimper | Je hebt een wimper op je wang.
forehead | het voorhoofd | Voel mijn voorhoofd. Is het warm?
sick | ziek | Ik voel me vandaag ziek.
fever | de koorts | Ze heeft hoge koorts.
cold | de verkoudheid | Ik ben verkouden.
cough | hoesten | Ik kan niet ophouden met hoesten.
sneeze | niezen | Houd je hand voor je mond als je niest.
headache | de hoofdpijn | Ik heb hoofdpijn.
stomachache | de buikpijn | Ik heb buikpijn.
toothache | de kiespijn | Ik heb kiespijn.
sore throat | de keelpijn | Ik heb keelpijn.
runny nose | de loopneus | Ik heb een loopneus.
snot | het snot | Veeg het snot van je neus.
booger | het snotje | Eet je snotje niet op!
earwax | het oorsmeer | Te veel oorsmeer kan je oor verstoppen.
sweat | zweten | Ik zweet veel in de zomer.
tears | de tranen | Tranen liepen over haar gezicht.
pee | plassen | Ik moet plassen.
poop | de poep | De hond heeft op het gras gepoept.
burp | boeren | De baby liet een boertje na het drinken van melk.
hiccups | de hik | Ik heb de hik.
fart | een scheet laten | Wie heeft er een scheet gelaten?
itchy | jeukend | Mijn arm jeukt.
pain | de pijn | Ik heb pijn in mijn zij.
hurt | pijn doen | Mijn been doet pijn.
cut | de snee | Ik heb een snee in mijn hand.
bandage | het verband; de pleister | Doe er een pleister op.
medicine | het medicijn | Neem je medicijn in.
pill | de pil | Neem na elke maaltijd één pil.
doctor | de dokter | Je moet naar de dokter.
nurse | de verpleegkundige | De verpleegkundige nam mijn temperatuur op.
hospital | het ziekenhuis | Hij ligt in het ziekenhuis.
clinic | de kliniek; de praktijk | De praktijk gaat om negen uur open.
dentist | de tandarts | Ik ga naar de tandarts.
sleep | de slaap | Je hebt meer slaap nodig.
rest | rusten | Neem wat rust.
healthy | gezond | Eet gezond.
tired | moe | Ik ben zo moe.
dizzy | duizelig | Ik voel me duizelig.
throw up | overgeven | Ik denk dat ik moet overgeven.
thirsty | dorstig | Ik heb dorst. Mag ik wat water?
weight | het gewicht | De verpleegkundige controleerde mijn gewicht.
height | de lengte | Hoe lang ben je?
wash | wassen | Was je handen voordat je eet.
soap | de zeep | Gebruik zeep en warm water.
toothbrush | de tandenborstel | Koop een nieuwe tandenborstel.
shower | de douche | Neem een douche na het sporten.
mask | het mondkapje | Draag een mondkapje als je hoest.
tissue | de tissue; het zakdoekje | Hier is een zakdoekje.
temperature | de temperatuur | Laat me je temperatuur opnemen.
thermometer | de thermometer | Doe de thermometer onder je arm.
glasses | de bril | Ik heb een bril nodig om te lezen.
ambulance | de ambulance | Bel een ambulance!
exercise | bewegen; sporten | Beweeg elke dag.
vegetables | de groenten | Eet meer groenten.
fruit | het fruit | Fruit is goed voor je.
water | het water | Drink veel water.
breathe | ademen | Adem langzaam in.
yawn | gapen | Hou op met gapen! Ga naar bed.
drool | kwijlen | De baby kwijlt.
sunburn | de zonnebrand; verbrande huid | Ik ben op het strand verbrand.
mosquito bite | de muggenbeet | Krab niet aan die muggenbeet.
scratch | krabben | Krab er niet aan.
sore | pijnlijk | Mijn benen zijn pijnlijk.
shiver | rillen | Ik ril. Ik heb het koud.
pimple | het puistje | Ik heb een puistje op mijn neus.
belly button | de navel | De baby heeft een schattig navelpje.
eye doctor | de oogarts | Mijn ogen zijn rood, dus ik ga naar de oogarts.
family doctor | de huisarts | Onze huisarts kent ons allemaal heel goed.
front desk | de balie | Vraag bij de balie waar je heen moet.
health insurance card | de zorgpas | Laat alstublieft uw zorgpas zien.
baby | de baby | De baby heeft koorts.
toddler | de peuter | De peuter viel en stootte zijn hoofd.
diaper rash | de luieruitslag | De baby heeft luieruitslag.
teething | tandjes krijgen | Ze krijgt tandjes, dus ze huilt veel.
growth | de groei | De dokter controleerde zijn groei.
teenager | de tiener | Een tiener heeft veel slaap nodig.
middle-aged | van middelbare leeftijd | Mijn vader is van middelbare leeftijd en heeft het erg druk.
elderly | bejaard; oudere | Mijn oudere buurman wandelt elke ochtend.
walking stick | de wandelstok | Opa gebruikt een wandelstok.
hearing aid | het gehoorapparaat | Oma draagt een gehoorapparaat.
wheelchair | de rolstoel | Na zijn val heeft hij een rolstoel nodig.
body | het lichaam | Ons lichaam heeft water en slaap nodig.
waist | de taille | Ze bond een jas om haar middel.
belly | de buik | Mijn buik zit vol.
bottom | het achterwerk; de billen | Ik viel op mijn billen.
palm | de handpalm | Leg de pil in je handpalm.
heel | de hiel | Mijn hiel doet pijn als ik loop.
sole | de voetzool | Mijn voetzool jeukt.
thigh | de dij | Ik heb een spier in mijn dij verrekt.
calf | de kuit | Mijn kuit is pijnlijk na het hardlopen.
shin | het scheenbeen | Ik stootte mijn scheenbeen tegen de tafel.
armpit | de oksel | Doe de thermometer onder je oksel.
ribs | de ribben | Ik heb mijn ribben bezeerd toen ik viel.
skull | de schedel | De schedel beschermt de hersenen.
jaw | de kaak | Mijn kaak doet pijn als ik kauw.
eyeball | de oogbal | De oogbal is ongeveer 2,5 centimeter breed.
knuckle | de knokkel | Ik heb mijn knokkels geschaafd.
toenail | de teennagel | Knip je teennagels recht af.
index finger | de wijsvinger | Wijs met je wijsvinger.
middle finger | de middelvinger | Steek je middelvinger niet op. Het is onbeleefd.
ring finger | de ringvinger | Ze draagt haar ring aan haar ringvinger.
pinky | de pink | Ik heb mijn pink gebroken.
big toe | de grote teen | Ik heb mijn grote teen gestoten.
lap | de schoot | De kat zat op mijn schoot.
scalp | de hoofdhuid | Mijn hoofdhuid is droog en jeukt.
lung | de long | Je hebt twee longen.
pounding | bonzend | Mijn hoofd bonst.
killing me | ondraaglijk | Mijn buik doet ondraaglijk pijn.
scratchy | kriebelig | Mijn keel is kriebelig.
throw out your back | door je rug gaan | Til met je benen, zodat je niet door je rug gaat.
crick | de kramp; de stijve nek | Ik heb een stijve nek.
stiff neck | de stijve nek | Ik werd wakker met een stijve nek.
sleep funny | verkeerd liggen | Als je verkeerd ligt, kan je nek de volgende dag pijn doen.
pull a muscle | een spier verrekken | Warm eerst op, zodat je geen spier verrekt.
chest feels tight | een beklemd gevoel op de borst | Ik heb een beklemd gevoel op mijn borst als ik trappen loop.
watery | waterig; tranend | Mijn ogen zijn rood en tranen.
period cramps | de menstruatiekrampen | Ze bleef thuis vanwege menstruatiekrampen.
ache | pijn doen | Mijn gewrichten doen pijn als het regent.
achy | pijnlijk; beurs | Mijn hele lijf voelt beurs.
scrape | de schaafwond | Ik viel en kreeg een schaafwond op mijn knie.
bump | de buil | Hij heeft een buil op zijn hoofd.
twist | verzwikken | Ik verzwik mijn enkel elke keer dat ik hakken draag.
burn | de brandwond | Laat tien minuten koud water over de brandwond lopen.
break a bone | een bot breken | Heb je een bot gebroken?
dislocate | ontwrichten | Hij heeft bij het rugbyen zijn schouder ontwricht.
ice pack | het koelkompres | Leg er een koelkompres op tegen de zwelling.
running a fever | koorts hebben | Hij heeft koorts, dus hij is thuisgebleven.
stuffed up | verstopt | Mijn neus zit verstopt en ik kan niet slapen.
aches | de pijntjes | Mijn hele lichaam doet pijn na de griepprik.
on medication | medicijnen gebruiken | Vertel de dokter of je medicijnen gebruikt.
follow-up | de controle | De dokter wil over twee weken een controle.
black eye | het blauwe oog | Hij liep tegen een deur en kreeg een blauw oog.
nosebleed | de bloedneus | Buig voorover en knijp je neus dicht om een bloedneus te stoppen.
split lip | de gescheurde lip | Ze viel van haar fiets en kreeg een gescheurde lip.
chipped tooth | de afgebrokkelde tand | De tandarts kan een afgebrokkelde tand in één bezoek repareren.
funny bone | het telefoonbotje | Ik stootte mijn telefoonbotje tegen de tafel en mijn hele arm tintelde.
splinter | de splinter | Gebruik een pincet om de splinter eruit te halen.
jammed finger | de gekneusde vinger | Ik kreeg een gekneusde vinger bij het basketballen.
paper cut | de papiersnee | Een papiersnee is piepklein, maar doet echt pijn.
hamstring | de hamstring | Hij verrekte zijn hamstring tijdens het sprinten.
calf muscle | de kuitspier | Rek je kuitspier voordat je gaat hardlopen.
stub | stoten | Ik stootte in het donker mijn teen tegen het bed.
`,
  phrases: `
I don't feel well. | Ik voel me niet lekker.
I feel sick. | Ik voel me ziek.
What's wrong? | Wat is er aan de hand?
Where does it hurt? | Waar doet het pijn?
It hurts here. | Het doet hier pijn.
My head hurts. | Mijn hoofd doet pijn.
I have a headache. | Ik heb hoofdpijn.
I have a stomachache. | Ik heb buikpijn.
I have a cold. | Ik ben verkouden.
I have a fever. | Ik heb koorts.
I have a runny nose. | Ik heb een loopneus.
I have a sore throat. | Ik heb keelpijn.
I keep sneezing. | Ik moet steeds niezen.
I can't stop coughing. | Ik kan niet ophouden met hoesten.
I feel dizzy. | Ik voel me duizelig.
I feel tired all the time. | Ik ben de hele tijd moe.
I think I'm going to throw up. | Ik denk dat ik moet overgeven.
I have a toothache. | Ik heb kiespijn.
My eyes are itchy. | Mijn ogen jeuken.
My back hurts. | Mijn rug doet pijn.
I hurt my leg. | Ik heb mijn been bezeerd.
I cut my finger. | Ik heb in mijn vinger gesneden.
I need a bandage. | Ik heb een pleister nodig.
Are you okay? | Gaat het?
Take care of yourself. | Pas goed op jezelf.
Get well soon! | Beterschap!
You should see a doctor. | Je moet naar de dokter.
Go to bed early. | Ga vroeg naar bed.
Get some rest. | Neem wat rust.
Drink lots of water. | Drink veel water.
Take this medicine. | Neem dit medicijn in.
Take one pill three times a day. | Neem drie keer per dag één pil.
Take it after meals. | Neem het na de maaltijd in.
Do you have a fever? | Heb je koorts?
Let me take your temperature. | Laat me je temperatuur opnemen.
Open your mouth and say "ah". | Doe je mond open en zeg "aa".
Breathe in. Breathe out. | Adem in. Adem uit.
Cover your mouth when you cough. | Houd je hand voor je mond als je hoest.
Use a tissue. | Gebruik een zakdoekje.
Blow your nose. | Snuit je neus.
Don't pick your nose. | Niet in je neus peuteren.
Wipe your nose. | Veeg je neus af.
Wash your hands with soap. | Was je handen met zeep.
Brush your teeth twice a day. | Poets twee keer per dag je tanden.
Don't forget to floss. | Vergeet niet te flossen.
Wear a mask, please. | Draag alstublieft een mondkapje.
I need to go to the hospital. | Ik moet naar het ziekenhuis.
Call an ambulance! | Bel een ambulance!
Help! He fell down. | Help! Hij is gevallen.
Is there a clinic near here? | Is er hier een praktijk in de buurt?
Where is the pharmacy? | Waar is de apotheek?
I need to see a dentist. | Ik moet naar de tandarts.
I'm allergic to peanuts. | Ik ben allergisch voor pinda's.
I can't sleep. | Ik kan niet slapen.
I slept well. | Ik heb goed geslapen.
I feel better now. | Ik voel me nu beter.
I'm much better, thanks. | Het gaat veel beter, dank je.
I feel great today! | Ik voel me vandaag geweldig!
You look pale. | Je ziet bleek.
You look tired. | Je ziet er moe uit.
You're sweating. | Je zweet.
I'm cold. I'm shivering. | Ik heb het koud. Ik ril.
My skin is dry. | Mijn huid is droog.
I got a sunburn. | Ik ben verbrand door de zon.
Put on sunscreen. | Smeer je in met zonnebrandcrème.
A mosquito bit me. | Ik ben door een mug gestoken.
Don't scratch it. | Krab er niet aan.
I have the hiccups. | Ik heb de hik.
Excuse me, I burped. | Pardon, ik moest boeren.
I need to pee. | Ik moet plassen.
Where's the toilet? | Waar is de wc?
Eat your vegetables. | Eet je groenten op.
Fruit is good for you. | Fruit is goed voor je.
Don't eat too much candy. | Eet niet te veel snoep.
Exercise every day. | Beweeg elke dag.
Let's go for a walk. | Laten we een wandeling maken.
Sit up straight. | Zit rechtop.
Don't read in the dark. | Lees niet in het donker.
Rest your eyes. | Laat je ogen rusten.
My glasses are dirty. | Mijn bril is vies.
I can't see well. | Ik kan niet goed zien.
I can't hear you. | Ik kan je niet horen.
How tall are you? | Hoe lang ben je?
I'm 160 centimeters tall. | Ik ben 1 meter 60.
I want to be healthy. | Ik wil gezond zijn.
Health is important. | Gezondheid is belangrijk.
Bless you! | Gezondheid!
Here's a tissue. | Hier is een zakdoekje.
Do you need help? | Heb je hulp nodig?
Sit down and rest. | Ga zitten en rust uit.
Lie down for a bit. | Ga even liggen.
Put ice on it. | Leg er ijs op.
Keep warm. | Houd je warm.
My baby is sick. | Mijn baby is ziek.
She has a fever and a cough. | Ze heeft koorts en hoest.
I'm not hungry. | Ik heb geen honger.
I'm thirsty. | Ik heb dorst.
Stay home today. | Blijf vandaag thuis.
Feel better soon! | Word snel beter!
I need to lie down. | Ik moet even gaan liggen.
I want to see a doctor. | Ik wil naar een dokter.
Where is the eye doctor? | Waar is de oogarts?
Here is my health insurance card. | Hier is mijn zorgpas.
Please take a number. | Neem alstublieft een nummer.
Please wait until your number is called. | Wacht alstublieft tot uw nummer wordt omgeroepen.
It's your turn now. | U bent nu aan de beurt.
Do I pay now or later? | Betaal ik nu of later?
Where do I get my medicine? | Waar haal ik mijn medicijnen op?
My baby has a fever. | Mijn baby heeft koorts.
My son keeps coughing at night. | Mijn zoon blijft 's nachts hoesten.
Is this medicine okay for children? | Is dit medicijn geschikt voor kinderen?
How much should I give a five-year-old? | Hoeveel moet ik een vijfjarige geven?
She needs her shots next week. | Ze moet volgende week haar prikken halen.
Wash your hands before you eat. | Was je handen voordat je eet.
Brush your teeth before bed. | Poets je tanden voor het slapengaan.
Don't look at your phone too long. | Kijk niet te lang naar je telefoon.
Teenagers need more sleep. | Tieners hebben meer slaap nodig.
I stay up too late. | Ik blijf te lang op.
My back hurts after work. | Mijn rug doet pijn na het werk.
I'm getting old. | Ik word oud.
I need to exercise more. | Ik moet meer bewegen.
Grandma can't hear very well. | Oma hoort niet zo goed.
Please speak slowly and clearly. | Spreek alstublieft langzaam en duidelijk.
Hold the handrail. | Houd de leuning vast.
Be careful not to fall. | Pas op dat je niet valt.
Did you take your medicine? | Heb je je medicijn ingenomen?
I threw up this morning. | Ik heb vanochtend overgegeven.
I need to see a doctor. | Ik moet naar een dokter.
Does it hurt when I press here? | Doet het pijn als ik hier druk?
Show me where it hurts. | Laat me zien waar het pijn doet.
It hurts right here. | Het doet precies hier pijn.
My lower back hurts. | Mijn onderrug doet pijn.
I have a pain in my side. | Ik heb pijn in mijn zij.
My belly hurts. | Mijn buik doet pijn.
I hit my shin on the bed. | Ik stootte mijn scheenbeen tegen het bed.
My thighs are sore from the stairs. | Mijn dijen zijn pijnlijk van de trappen.
I have a cramp in my calf. | Ik heb kramp in mijn kuit.
My heel hurts in the morning. | Mijn hiel doet 's ochtends pijn.
I stubbed my big toe. | Ik heb mijn grote teen gestoten.
I cut my index finger. | Ik heb in mijn wijsvinger gesneden.
I can't bend my pinky. | Ik kan mijn pink niet buigen.
My jaw clicks when I open my mouth. | Mijn kaak klikt als ik mijn mond opendoe.
I bumped my head. | Ik heb mijn hoofd gestoten.
My scalp is itchy. | Mijn hoofdhuid jeukt.
Put the thermometer under your arm. | Doe de thermometer onder je arm.
Lie on your back, please. | Ga alstublieft op uw rug liggen.
Lie on your stomach, please. | Ga alstublieft op uw buik liggen.
Turn on your side. | Draai op uw zij.
Take a deep breath. | Haal diep adem.
Breathe out slowly. | Adem langzaam uit.
Bend your knees. | Buig uw knieën.
Lift your arms over your head. | Til uw armen boven uw hoofd.
Our bones keep growing until our twenties. | Onze botten groeien door tot we in de twintig zijn.
I need something for a headache. | Ik heb iets nodig tegen hoofdpijn.
Do you have anything for a sore throat? | Heeft u iets tegen keelpijn?
I have a bad cough. | Ik heb een flinke hoest.
Do I need a prescription for this? | Heb ik hier een recept voor nodig?
How often should I take it? | Hoe vaak moet ik het innemen?
Should I take it before or after meals? | Moet ik het voor of na de maaltijd innemen?
Will it make me drowsy? | Word ik er slaperig van?
Is this safe for kids? | Is dit veilig voor kinderen?
Is there a cheaper option? | Is er een goedkopere optie?
Thank you, that's very helpful. | Dank u, dat helpt me echt.
My head is pounding. | Mijn hoofd bonst.
My stomach is killing me. | Ik heb vreselijke buikpijn.
My throat is scratchy. | Mijn keel kriebelt.
I threw out my back. | Ik ben door mijn rug gegaan.
I have a crick in my neck. | Ik heb een stijve nek.
My chest feels tight. | Ik heb een beklemd gevoel op mijn borst.
I have heartburn. | Ik heb brandend maagzuur.
My eyes are red and watery. | Mijn ogen zijn rood en tranen.
I have period cramps. | Ik heb menstruatiekrampen.
My joints ache. | Mijn gewrichten doen pijn.
I feel achy all over. | Ik voel me overal beurs.
I have a migraine. | Ik heb migraine.
I have a stiff neck. | Ik heb een stijve nek.
My neck is so stiff that I can barely look over my shoulder. | Mijn nek is zo stijf dat ik nauwelijks over mijn schouder kan kijken.
I must have slept funny. My neck really hurts. | Ik heb vast verkeerd gelegen. Mijn nek doet echt pijn.
I think I pulled a muscle in my neck. It hurts whenever I move. | Ik denk dat ik een spier in mijn nek heb verrekt. Het doet pijn zodra ik beweeg.
My neck is killing me today. I can't even turn my head. | Mijn nek doet vandaag vreselijk pijn. Ik kan mijn hoofd niet eens draaien.
My back is killing me. | Mijn rug doet vreselijk pijn.
My feet are killing me. | Mijn voeten doen vreselijk pijn.
I'm feeling a bit under the weather today. | Ik voel me vandaag een beetje beroerd.
Do you feel better now? | Voel je je nu beter?
I hope you feel better soon. | Ik hoop dat je je snel beter voelt.
I cut my finger while chopping onions. | Ik sneed in mijn vinger bij het uien snijden.
It's just a scrape. I'll be fine. | Het is maar een schaafwondje. Het komt goed.
Where did you get that bruise? | Hoe kom je aan die blauwe plek?
I hit my head and now there's a bump. | Ik stootte mijn hoofd en nu zit er een buil.
I burned my hand on the stove. | Ik heb mijn hand verbrand aan het fornuis.
These new shoes gave me a blister. | Ik heb een blaar van deze nieuwe schoenen.
Don't pop the blister. | Prik de blaar niet door.
She broke her arm skiing. | Ze brak haar arm bij het skiën.
My shoulder popped out of place. | Mijn schouder schoot uit de kom.
The cut is deep. You might need stitches. | De snee is diep. Misschien moet hij gehecht worden.
Can I get an ice pack, please? | Mag ik een koelkompres, alstublieft?
Ice it for twenty minutes at a time. | Koel het telkens twintig minuten.
I'm running a fever. | Ik heb koorts.
My nose is stuffed up. | Mijn neus zit verstopt.
I have diarrhea. | Ik heb diarree.
My whole body aches. | Mijn hele lichaam doet pijn.
I sprained my ankle. | Ik heb mijn enkel verstuikt.
I have a rash. | Ik heb uitslag.
I have a rash on my arm. It's really itchy. | Ik heb uitslag op mijn arm. Het jeukt echt.
It's been hurting for three days. | Het doet al drie dagen pijn.
I'm on medication. | Ik gebruik medicijnen.
I'm on medication for high blood pressure. | Ik gebruik medicijnen voor hoge bloeddruk.
Is it serious? | Is het ernstig?
How long do I take this? | Hoe lang moet ik dit innemen?
Do I take it with food? | Moet ik het met eten innemen?
Do I need a follow-up? | Moet ik terugkomen voor controle?
Will my insurance cover this? | Vergoedt mijn verzekering dit?
I cut my forehead. | Ik heb een snee in mijn voorhoofd.
I got a concussion. | Ik heb een hersenschudding.
I got a black eye. | Ik heb een blauw oog.
I got a nosebleed. | Ik heb een bloedneus.
I broke my nose. | Ik heb mijn neus gebroken.
I scraped my chin. | Ik heb mijn kin geschaafd.
I bit my lip. | Ik heb op mijn lip gebeten.
I split my lip. | Mijn lip is gescheurd.
I bit my tongue. | Ik heb op mijn tong gebeten.
I burned my tongue. | Ik heb mijn tong verbrand.
I chipped a tooth. | Er is een stukje van mijn tand afgebroken.
I knocked out a tooth. | Ik ben een tand kwijtgeraakt.
I strained my neck. | Ik heb mijn nek verrekt.
I dislocated my shoulder. | Ik heb mijn schouder ontwricht.
I broke my collarbone. | Ik heb mijn sleutelbeen gebroken.
I broke a rib. | Ik heb een rib gebroken.
I strained my back. | Ik heb mijn rug verrekt.
I threw my back out. | Ik ben door mijn rug gegaan.
I scratched my arm. | Ik heb mijn arm opengekrast.
I broke my arm. | Ik heb mijn arm gebroken.
I banged my elbow. | Ik heb mijn elleboog gestoten.
I scraped my elbow. | Ik heb mijn elleboog geschaafd.
I hit my funny bone. | Ik heb mijn telefoonbotje gestoten.
I burned my hand. | Ik heb mijn hand verbrand.
I scraped my palm. | Ik heb mijn handpalm geschaafd.
I got a splinter. | Ik heb een splinter.
I pinched my finger. | Ik heb mijn vinger geklemd.
I jammed my finger. | Ik heb mijn vinger gekneusd.
I pricked my finger. | Ik heb in mijn vinger geprikt.
I got a paper cut. | Ik heb een papiersnee.
I broke a nail. | Ik heb een nagel gebroken.
I bruised my thigh. | Ik heb een blauwe plek op mijn dij.
I pulled a hamstring. | Ik heb mijn hamstring verrekt.
I banged my shin. | Ik heb mijn scheenbeen gestoten.
I pulled a calf muscle. | Ik heb een kuitspier verrekt.
I broke my leg. | Ik heb mijn been gebroken.
I twisted my knee. | Ik heb mijn knie verdraaid.
I got a blister. | Ik heb een blaar.
I stepped on glass. | Ik ben in glas gestapt.
I stubbed my toe. | Ik heb mijn teen gestoten.
I broke a toe. | Ik heb een teen gebroken.
I sprained my wrist. | Ik heb mijn pols verstuikt.
I broke my wrist. | Ik heb mijn pols gebroken.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("health", {
  words: `
symptom | het symptoom | Wat zijn je symptomen?
appointment | de afspraak | Ik heb een afspraak bij de dokter gemaakt.
prescription | het recept | De dokter gaf me een recept.
pharmacy | de apotheek | Breng dit naar de apotheek.
pharmacist | de apotheker | Vraag de apotheker hoe je het moet innemen.
side effect | de bijwerking | Dit medicijn kan als bijwerking slaperigheid veroorzaken.
dose | de dosis | Neem niet meer dan de aanbevolen dosis.
painkiller | de pijnstiller | Ik nam een pijnstiller tegen mijn hoofdpijn.
antibiotic | het antibioticum | Maak de hele kuur antibiotica af.
vaccine | het vaccin | Heb je de griepprik gehad?
flu | de griep | Het halve kantoor heeft griep.
infection | de infectie | De snee is ontstoken.
allergy | de allergie | Ik heb een pinda-allergie.
rash | de uitslag | Ze heeft uitslag op haar arm.
bruise | de blauwe plek | Ik heb een grote blauwe plek op mijn been.
swelling | de zwelling | Leg er ijs op om de zwelling te verminderen.
sprain | verstuiken | Ik heb mijn enkel verstuikt.
fracture | de breuk | De röntgenfoto liet een kleine breuk zien.
cast | het gips | Zijn arm zit in het gips.
stitches | de hechtingen | Ik had vijf hechtingen nodig.
scar | het litteken | De snee liet een litteken achter.
blister | de blaar | Ik kreeg een blaar van nieuwe schoenen.
eye discharge | de oogafscheiding | Veeg de oogafscheiding weg met een schone, natte doek.
dandruff | de roos | Ik gebruik een speciale shampoo tegen roos.
acne | de acne | Veel tieners krijgen acne.
body odor | de lichaamsgeur | Deodorant helpt tegen lichaamsgeur.
bad breath | de slechte adem | Je tong poetsen helpt slechte adem te voorkomen.
dehydration | de uitdroging | Drink water om uitdroging te voorkomen.
heatstroke | de zonnesteek | Blijf in de schaduw om een zonnesteek te voorkomen.
food poisoning | de voedselvergiftiging | Ik kreeg voedselvergiftiging van bedorven zeevruchten.
diarrhea | de diarree | Ik heb sinds gisteravond diarree.
constipation | de verstopping | Vezels helpen tegen verstopping.
nausea | de misselijkheid | Het medicijn kan misselijkheid veroorzaken.
vomit | overgeven | Het kind heeft twee keer overgegeven.
indigestion | de indigestie | Als ik te snel eet, krijg ik last van mijn maag.
heartburn | het brandend maagzuur | Van pittig eten krijg ik brandend maagzuur.
migraine | de migraine | Ze krijgt migraine als ze gestrest is.
insomnia | de slapeloosheid | Ik heb last van slapeloosheid.
stress | de stress | Stress kan je ziek maken.
anxiety | de angst | Ademhalingsoefeningen helpen tegen angst.
depression | de depressie | Depressie is een echte ziekte.
blood pressure | de bloeddruk | Ik controleer even je bloeddruk.
heart rate | de hartslag | Mijn hartslag gaat omhoog als ik ren.
pulse | de pols; de hartslag | De verpleegkundige voelde mijn pols.
check-up | de controle | Ik ga één keer per jaar op controle.
blood test | het bloedonderzoek | Je moet bloed laten prikken.
X-ray | de röntgenfoto | De dokter liet een röntgenfoto maken.
surgery | de operatie | Hij is vorige maand aan zijn knie geopereerd.
emergency room | de spoedeisende hulp | We gingen om middernacht naar de spoedeisende hulp.
waiting room | de wachtkamer | De wachtkamer zat vol.
health insurance | de zorgverzekering | Neem je zorgpas mee.
medical record | het medisch dossier | De dokter bekeek mijn medisch dossier.
specialist | de specialist | Je moet naar een specialist.
physical therapy | de fysiotherapie | Ik ga naar de fysiotherapie voor mijn rug.
recover | herstellen | Het duurt twee weken om te herstellen.
contagious | besmettelijk | Is het besmettelijk?
immune system | het immuunsysteem | Slaap ondersteunt je immuunsysteem.
nutrition | de voeding | Goede voeding helpt je te genezen.
diet | het dieet; de voeding | Een gevarieerd voedingspatroon houdt je gezond.
calories | de calorieën | Dit drankje bevat veel calorieën.
vitamins | de vitamines | Ik neem elke ochtend vitamines.
protein | de eiwitten | Eieren zitten vol eiwitten.
hydrate | voldoende drinken | Drink voldoende voor en na het sporten.
posture | de houding | Een slechte houding kan rugpijn veroorzaken.
stretch | rekken | Rek je uit voordat je gaat hardlopen.
muscle | de spier | Ik heb een spier verrekt.
joint | het gewricht | Mijn gewrichten doen pijn als het koud is.
spine | de wervelkolom | De hele dag zitten is slecht voor je wervelkolom.
lungs | de longen | Roken beschadigt je longen.
liver | de lever | Te veel alcohol schaadt de lever.
kidney | de nier | Drink water om je nieren te beschermen.
stomach flu | de buikgriep | De buikgriep gaat rond op school.
wrist | de pols | Ik heb bij het tennissen mijn pols bezeerd.
ankle | de enkel | Mijn enkel is gezwollen.
hip | de heup | Oma heeft haar heup gebroken.
throat | de keel | Mijn keel is droog.
nostril | het neusgat | Eén neusgat zit verstopt.
eardrum | het trommelvlies | Harde muziek kan je trommelvlies beschadigen.
eyelid | het ooglid | Mijn ooglid blijft trillen.
pupil | de pupil | De dokter scheen met een lampje in mijn pupil.
gums | het tandvlees | Mijn tandvlees bloedt als ik poets.
cavity | het gaatje | De tandarts vond een gaatje.
braces | de beugel | Mijn dochter heeft een beugel.
contact lenses | de contactlenzen | Ik draag contactlenzen.
hearing | het gehoor | Zijn gehoor wordt slechter.
eyesight | het gezichtsvermogen | Te veel schermtijd is slecht voor je ogen.
nearsighted | bijziend | De meeste van mijn klasgenoten zijn bijziend.
hay fever | de hooikoorts | Mijn hooikoorts is erg in de lente.
asthma | de astma | Hij heeft een inhalator bij zich voor zijn astma.
cough syrup | de hoestsiroop | Neem een lepel hoestsiroop.
eye drops | de oogdruppels | Gebruik deze oogdruppels twee keer per dag.
ointment | de zalf | Doe wat zalf op de uitslag.
hand sanitizer | de handgel | Gebruik handgel voor het eten.
first aid | de eerste hulp | Iedereen zou eerste hulp moeten leren.
CPR | de reanimatie | Ze reanimeerde tot de ambulance kwam.
sick leave | het ziekteverlof | Ik meld me vandaag ziek.
doctor's note | de doktersverklaring | Mijn baas vroeg om een doktersverklaring.
fit | fit | Ze blijft fit door te fietsen.
germs | de bacteriën; de ziektekiemen | Was je handen om ziektekiemen te doden.
inhaler | de inhalator | Heb je inhalator altijd bij je.
registration | de inschrijving | Schrijf je in bij de balie voordat je naar de dokter gaat.
registration fee | het inschrijfgeld | Het inschrijfgeld is 150 dollar.
first visit | het eerste bezoek | Het is mijn eerste bezoek aan dit ziekenhuis.
follow-up visit | de controleafspraak | Kom volgende week terug voor een controleafspraak.
queue number | het volgnummer | Mijn volgnummer is 23.
consultation room | de spreekkamer | Wacht alstublieft buiten spreekkamer 5.
outpatient clinic | de polikliniek | De polikliniek gaat om half negen open.
referral | de verwijzing | De praktijk gaf me een verwijzing naar het ziekenhuis.
pick up | ophalen | Haal je medicijnen op bij loket 3.
cashier | de kassa | Betaal bij de kassa voordat je je medicijnen ophaalt.
ward | de afdeling | Mijn opa ligt op afdeling 7.
hospitalized | opgenomen | Ze was drie dagen opgenomen in het ziekenhuis.
internal medicine | de interne geneeskunde | Bij koorts en hoesten schrijf je je in bij interne geneeskunde.
general surgery | de algemene chirurgie | Hij werd voor zijn blindedarm naar de algemene chirurgie gestuurd.
pediatrics | de kindergeneeskunde | Ga met je zoon naar de kinderarts.
OB-GYN | de gynaecologie en verloskunde | Ze heeft elke maand een controle bij de gynaecologie.
ENT | de kno-afdeling | Bij keelpijn of een verstopte neus schrijf je je in bij de kno-arts.
dermatology | de dermatologie | Ga bij huiduitslag naar de dermatologie.
ophthalmology | de oogheelkunde | De afdeling oogheelkunde is op de tweede verdieping.
dentistry | de tandheelkunde | De tandheelkundige kliniek is erg druk.
orthopedics | de orthopedie | Na de val ging ik naar de orthopedie voor een röntgenfoto.
family medicine | de huisartsgeneeskunde | Als je het niet zeker weet, begin dan bij de huisarts.
pediatrician | de kinderarts | Onze kinderarts is erg zachtaardig met kinderen.
dermatologist | de dermatoloog | De dermatoloog gaf me een crème voor mijn acne.
checkup | de controle | Kinderen hebben elk jaar een controle nodig.
chickenpox | de waterpokken | Mijn zoon heeft op school waterpokken opgelopen.
hand, foot and mouth disease | de hand-voet-mondziekte | Hand-voet-mondziekte verspreidt zich snel op kleuterscholen.
growth chart | de groeicurve | Haar lengte is normaal op de groeicurve.
picky eater | de moeilijke eter | Mijn zoon is een moeilijke eter die geen groente aanraakt.
puberty | de puberteit | De puberteit brengt grote veranderingen in het lichaam.
growth spurt | de groeispurt | Hij had vorige zomer een groeispurt.
body image | het lichaamsbeeld | Sociale media kunnen het lichaamsbeeld van een tiener schaden.
sports injury | de sportblessure | Door een sportblessure kon ze een maand niet meedoen met het team.
all-nighter | de doorgehaalde nacht | De nacht doorhalen voor het examen is een slecht idee.
health check | de gezondheidscheck | Laat na je veertigste een volledige gezondheidscheck doen.
blood sugar | de bloedsuiker | Eet minder zoetigheid om je bloedsuiker onder controle te houden.
belly fat | het buikvet | Buikvet is op middelbare leeftijd moeilijk kwijt te raken.
back pain | de rugpijn | Van de hele dag zitten krijg ik rugpijn.
reading glasses | de leesbril | Ik heb een leesbril nodig voor kleine letters.
nursing home | het verpleeghuis | Opa is naar een verpleeghuis verhuisd.
cataract | de staar | Ze is vorige week aan staar geopereerd.
fall risk | het valrisico | Losse kleden verhogen het valrisico thuis.
memory loss | het geheugenverlies | Enig geheugenverlies is normaal bij het ouder worden.
dentures | het kunstgebit | Mijn opa doet 's nachts zijn kunstgebit uit.
high blood pressure | de hoge bloeddruk | Mijn vader slikt pillen tegen hoge bloeddruk.
organ | het orgaan | Het hart is een vitaal orgaan.
skeleton | het skelet | Het skelet ondersteunt het lichaam.
rib cage | de borstkas | De borstkas beschermt het hart en de longen.
pelvis | het bekken | Het bekken verbindt de wervelkolom met de benen.
collarbone | het sleutelbeen | Hij brak zijn sleutelbeen bij een fietsongeluk.
shoulder blade | het schouderblad | Ik heb pijn onder mijn schouderblad.
kneecap | de knieschijf | De knieschijf beschermt het kniegewricht.
tendon | de pees | Pezen verbinden spieren met botten.
Achilles tendon | de achillespees | Hij scheurde zijn achillespees bij het basketballen.
ligament | de gewrichtsband | Gewrichtsbanden verbinden botten met andere botten.
cartilage | het kraakbeen | Het kraakbeen in mijn knie is versleten.
bone marrow | het beenmerg | Beenmerg maakt bloedcellen aan.
nerve | de zenuw | Een beknelde zenuw kan pijn in je arm veroorzaken.
vein | de ader | De verpleegkundige nam bloed af uit een ader in mijn arm.
artery | de slagader | Een slagader voert bloed van het hart af.
blood vessel | het bloedvat | Roken beschadigt je bloedvaten.
digestive system | het spijsverteringsstelsel | Vezels zijn goed voor je spijsvertering.
intestines | de darmen | Voedsel beweegt langzaam door de darmen.
small intestine | de dunne darm | De meeste voedingsstoffen worden in de dunne darm opgenomen.
large intestine | de dikke darm | De dikke darm neemt water op.
bladder | de blaas | Mijn blaas zit vol. Ik moet naar de wc.
gallbladder | de galblaas | Haar galblaas is verwijderd.
pancreas | de alvleesklier | De alvleesklier maakt insuline aan.
appendix | de blindedarm | Hij is geopereerd aan zijn blindedarm.
esophagus | de slokdarm | Voedsel gaat via de slokdarm naar de maag.
windpipe | de luchtpijp | De luchtpijp voert lucht naar de longen.
diaphragm | het middenrif | Adem diep vanuit je middenrif.
tonsils | de amandelen | Mijn amandelen zijn gezwollen.
thyroid | de schildklier | De schildklier zit aan de voorkant van je hals.
sinus | de bijholte | Ik heb een bijholteontsteking.
abdomen | de buik | De dokter drukte op mijn buik.
torso | de romp | De romp is het lichaam zonder hoofd, armen en benen.
forearm | de onderarm | Hij heeft een tatoeage op zijn onderarm.
sweat gland | de zweetklier | Zweetklieren helpen het lichaam af te koelen.
saliva | het speeksel | Speeksel begint voedsel af te breken.
womb | de baarmoeder | De baby groeit in de baarmoeder van de moeder.
under the weather | niet lekker | Ik voel me niet lekker.
an apple a day keeps the doctor away | een appel per dag houdt de dokter weg | Een appel per dag houdt de dokter weg.
fit as a fiddle | zo fit als een hoentje | Opa is zo fit als een hoentje.
back on your feet | weer op de been | Je bent snel weer op de been.
catch a cold | verkouden worden | Trek een jas aan, anders word je verkouden.
a frog in your throat | een kikker in je keel | Heb je een kikker in je keel?
feel blue | je somber voelen | Ik voel me vandaag somber.
run down | uitgeput; afgemat | Ik voel me afgemat.
sick as a dog | doodziek | Ik was het hele weekend doodziek.
laughter is the best medicine | lachen is het beste medicijn | Lachen is het beste medicijn.
on the mend | aan de beterende hand | Mijn been is aan de beterende hand.
a clean bill of health | een gezondheidsverklaring | De dokter verklaarde me helemaal gezond.
take it easy | het rustig aan doen | Doe het een paar dagen rustig aan.
out of shape | in slechte conditie | Ik heb een slechte conditie.
in good shape | in goede conditie | Ze is in goede conditie voor haar leeftijd.
wound | de wond | Mijn wond is ontstoken.
infected | ontstoken | Ik denk dat mijn snee ontstoken is.
inflamed | ontstoken | Mijn wond is ontstoken.
swollen | gezwollen | Het gebied rond mijn wond is rood en gezwollen.
heal | genezen | Mijn wond geneest niet goed.
painful to touch | pijnlijk bij aanraking | Het is pijnlijk bij aanraking.
bloated | opgeblazen | Ik voel me opgeblazen na die enorme lunch.
nauseous | misselijk | Van de boottocht werd ik misselijk.
gassy | winderig | Van bonen word ik winderig.
queasy | wee; misselijk | Ik voel me vanochtend een beetje misselijk.
acid reflux | het zuurbranden; de reflux | Van pittig eten krijg ik reflux.
upset stomach | de maagklachten | Ik heb last van mijn maag.
constipated | verstopt | Eet meer vezels als je verstopt zit.
dry heaving | het kokhalzen | Hij moest kokhalzen na de lange busrit.
stomach cramps | de buikkrampen | Ik heb de hele nacht buikkrampen gehad.
stomach bug | de buikgriep | Er gaat een buikgriep rond.
loss of appetite | het verlies van eetlust | Verlies van eetlust kan een teken van stress zijn.
sharp pain | de scherpe pijn | Ik voel een scherpe pijn in mijn zij.
dull ache | de doffe pijn | Ik heb een doffe pijn in mijn onderrug.
comes and goes | komt en gaat | De pijn komt en gaat.
pass gas | winden laten | Het is normaal om na een operatie winden te laten.
bloody stool | de bloederige ontlasting | Ga meteen naar een dokter als je bloed in je ontlasting ziet.
dehydrated | uitgedroogd | Drink water zodat je niet uitdroogt.
antacid | de maagzuurremmer | Neem een maagzuurremmer tegen brandend maagzuur.
rehydration salts | de ORS; de rehydratiezouten | Meng de ORS met schoon water.
chills | de koude rillingen | Ik heb koorts en koude rillingen.
dull | dof | Het is een doffe pijn, geen scherpe.
throbbing | kloppend | Ik heb een kloppende hoofdpijn.
stabbing | stekend | Ik voel een stekende pijn in mijn borst.
burning | brandend | Ik heb een brandend gevoel als ik slik.
cramping | krampend | Ik heb sinds de lunch krampen in mijn buik.
aching | pijnlijk | Mijn pijnlijke benen hebben rust nodig.
tingling | tintelend | Ik voel tintelingen in mijn vingers.
numb | gevoelloos | Mijn voet sliep na te lang zitten.
short of breath | kortademig | Ik word kortademig als ik trappen loop.
pain scale | de pijnschaal | Hoe erg is het op een pijnschaal van 1 tot 10?
constant | constant | De pijn is constant. Hij gaat nooit weg.
on and off | af en toe | Mijn rug doet al weken af en toe pijn.
ER | de spoedeisende hulp | We hebben hem gisteravond naar de spoedeisende hulp gebracht.
blood thinners | de bloedverdunners | Vertel de tandarts als je bloedverdunners gebruikt.
pass out | flauwvallen | Ga zitten voordat je flauwvalt!
stabbing pain | de stekende pijn | Ik voelde een stekende pijn in mijn buik.
splitting headache | de barstende hoofdpijn | Ik werd wakker met barstende hoofdpijn.
stiff | stijf | Mijn nek voelt vanochtend stijf.
tingle | tintelen | Mijn voeten tintelen als ik te lang zit.
sting | prikken | Alcohol prikt een beetje in de snee.
tender | gevoelig | De blauwe plek is nog gevoelig.
cramp | de kramp | Ik kreeg vannacht kramp in mijn kuit.
burning sensation | het branderige gevoel | Ik heb een branderig gevoel als ik slik.
`,
  phrases: `
I'd like to make an appointment with Dr. Lin. | Ik wil graag een afspraak maken met dokter Lin.
Is this your first visit? | Is dit uw eerste bezoek?
Please bring your health insurance card. | Neem alstublieft uw zorgpas mee.
What seems to be the problem? | Wat is het probleem?
How long have you had these symptoms? | Hoe lang heeft u deze klachten al?
It started three days ago. | Het begon drie dagen geleden.
It's getting worse. | Het wordt erger.
The pain comes and goes. | De pijn komt en gaat.
It's a sharp pain. | Het is een scherpe pijn.
It's a dull ache. | Het is een doffe pijn.
It hurts when I swallow. | Het doet pijn als ik slik.
It hurts when I breathe deeply. | Het doet pijn als ik diep inadem.
I've lost my appetite. | Ik heb geen eetlust meer.
I've been feeling run-down lately. | Ik voel me de laatste tijd uitgeput.
I've had diarrhea since last night. | Ik heb sinds gisteravond diarree.
I feel nauseous. | Ik ben misselijk.
I've got a rash on my arm. | Ik heb uitslag op mijn arm.
My ankle is swollen. | Mijn enkel is gezwollen.
I think I sprained my wrist. | Ik denk dat ik mijn pols verstuikt heb.
I twisted my ankle playing basketball. | Ik heb mijn enkel verzwikt bij het basketballen.
I pulled a muscle at the gym. | Ik heb in de sportschool een spier verrekt.
Are you allergic to any medication? | Bent u allergisch voor medicijnen?
Are you taking any other medication? | Gebruikt u nog andere medicijnen?
Do you have any medical conditions? | Heeft u medische aandoeningen?
I have asthma. | Ik heb astma.
I'm pregnant. | Ik ben zwanger.
Let me check your blood pressure. | Ik meet even uw bloeddruk.
Roll up your sleeve, please. | Wilt u uw mouw opstropen?
Take a deep breath and hold it. | Adem diep in en houd uw adem vast.
We need to do a blood test. | We moeten bloed afnemen.
You'll need an X-ray. | Er moet een röntgenfoto gemaakt worden.
It's nothing serious. | Het is niets ernstigs.
It's just a virus. | Het is gewoon een virus.
It's probably the flu. | Het is waarschijnlijk griep.
You have an ear infection. | U heeft een oorontsteking.
I'll prescribe some antibiotics. | Ik schrijf antibiotica voor.
Finish the whole course of antibiotics. | Maak de hele kuur antibiotica af.
This may make you drowsy. | Hier kunt u slaperig van worden.
Don't drink alcohol with this medicine. | Drink geen alcohol bij dit medicijn.
Take it on an empty stomach. | Neem het op een lege maag in.
Come back if it doesn't get better. | Kom terug als het niet beter wordt.
Get plenty of rest and fluids. | Neem veel rust en drink veel.
Here's your prescription. | Hier is uw recept.
How often should I take this? | Hoe vaak moet ik dit innemen?
Are there any side effects? | Zijn er bijwerkingen?
Can I get this without a prescription? | Kan ik dit zonder recept krijgen?
Do you have something for a cough? | Heeft u iets tegen hoesten?
Do you have anything for hay fever? | Heeft u iets tegen hooikoorts?
I need some eye drops. | Ik heb oogdruppels nodig.
Could I get a doctor's note for work? | Kan ik een doktersverklaring voor mijn werk krijgen?
I'm calling in sick today. | Ik meld me vandaag ziek.
I've been off work for three days. | Ik ben al drie dagen niet aan het werk geweest.
I'm on the mend. | Ik ben aan de beterende hand.
I'm fully recovered. | Ik ben helemaal hersteld.
Is it contagious? | Is het besmettelijk?
You should stay home until the fever is gone. | U moet thuisblijven tot de koorts weg is.
The flu is going around the office. | De griep gaat rond op kantoor.
Have you had your flu shot? | Heeft u uw griepprik gehad?
I need a booster shot. | Ik heb een boosterprik nodig.
My arm is sore from the vaccine. | Mijn arm doet pijn van het vaccin.
I have a check-up next week. | Ik heb volgende week een controle.
My blood pressure is a little high. | Mijn bloeddruk is een beetje hoog.
My cholesterol is borderline. | Mijn cholesterol zit op het randje.
The doctor told me to cut down on salt. | De dokter zei dat ik minder zout moet eten.
I'm trying to lose weight. | Ik probeer af te vallen.
I've gained a few kilos. | Ik ben een paar kilo aangekomen.
I'm trying to eat more fiber. | Ik probeer meer vezels te eten.
I need to drink more water. | Ik moet meer water drinken.
I've been sleeping badly. | Ik slaap slecht.
I've been under a lot of stress. | Ik sta onder veel stress.
Stress gives me headaches. | Van stress krijg ik hoofdpijn.
I get migraines when I'm tired. | Ik krijg migraine als ik moe ben.
Too much screen time hurts my eyes. | Te veel schermtijd is slecht voor mijn ogen.
My eyesight is getting worse. | Mijn ogen worden slechter.
I wear contact lenses. | Ik draag contactlenzen.
My gums bleed when I brush. | Mijn tandvlees bloedt als ik poets.
I need a filling. | Ik heb een vulling nodig.
I'm getting my teeth cleaned. | Ik laat mijn tanden reinigen.
I've got dandruff. | Ik heb roos.
I always get acne before exams. | Ik krijg altijd puistjes voor examens.
I have bad posture from sitting all day. | Ik heb een slechte houding door de hele dag zitten.
Stretch every hour if you sit at a desk. | Rek je elk uur uit als je aan een bureau zit.
I do physical therapy twice a week. | Ik ga twee keer per week naar de fysiotherapeut.
I'm recovering from knee surgery. | Ik herstel van een knieoperatie.
He's in the emergency room. | Hij ligt op de spoedeisende hulp.
She's been admitted to the hospital. | Ze is opgenomen in het ziekenhuis.
Visiting hours are from two to eight. | Het bezoekuur is van twee tot acht.
When can I go home? | Wanneer mag ik naar huis?
I was discharged yesterday. | Ik ben gisteren ontslagen uit het ziekenhuis.
I need to apply ice to reduce the swelling. | Ik moet er ijs op leggen om de zwelling te verminderen.
Keep the wound clean and dry. | Houd de wond schoon en droog.
The stitches come out next week. | De hechtingen gaan er volgende week uit.
I fainted in the heat. | Ik ben flauwgevallen door de hitte.
Stay in the shade and drink water. | Blijf in de schaduw en drink water.
I think I have food poisoning. | Ik denk dat ik voedselvergiftiging heb.
Wash your hands to stop germs spreading. | Was je handen om de verspreiding van bacteriën te stoppen.
Does your insurance cover this? | Dekt uw verzekering dit?
How much is the co-payment? | Hoeveel is de eigen bijdrage?
Health is wealth. | Gezondheid is de grootste rijkdom.
Could you write down the dosage for me? | Kunt u de dosering voor me opschrijven?
Which department should I register for? | Bij welke afdeling moet ik me inschrijven?
I'd like to register for internal medicine. | Ik wil me graag inschrijven bij interne geneeskunde.
For a skin rash, register for dermatology. | Schrijf je bij huiduitslag in bij dermatologie.
For a sore throat or blocked nose, go to ENT. | Ga bij keelpijn of een verstopte neus naar de kno-arts.
Children should see a pediatrician. | Kinderen moeten naar een kinderarts.
For a sprained ankle, go to orthopedics. | Ga bij een verstuikte enkel naar orthopedie.
Is this your first visit or a follow-up? | Is dit uw eerste bezoek of een controle?
Can I register online? | Kan ik me online inschrijven?
Which doctor is seeing patients this afternoon? | Welke dokter heeft vanmiddag spreekuur?
The morning clinic is fully booked. | Het ochtendspreekuur is volgeboekt.
What number is the doctor on now? | Welk nummer is de dokter nu aan het helpen?
Please pay at the cashier, then pick up your medicine. | Betaal eerst bij de kassa en haal dan uw medicijnen op.
When is my follow-up appointment? | Wanneer is mijn controleafspraak?
Could you give me a referral to the hospital? | Kunt u me een verwijzing naar het ziekenhuis geven?
Is my child's growth normal for his age? | Groeit mijn kind normaal voor zijn leeftijd?
He gets sick every time he starts a new term. | Hij wordt ziek telkens als er een nieuw schooljaar begint.
She has a rash all over her body. Is it contagious? | Ze heeft uitslag over haar hele lichaam. Is het besmettelijk?
Should I keep him home from school? | Moet ik hem thuishouden van school?
How can I get my kid to eat more vegetables? | Hoe krijg ik mijn kind zover dat het meer groente eet?
His eyesight got worse this year. | Zijn ogen zijn dit jaar slechter geworden.
My teenager is moody and always tired. | Mijn tiener is humeurig en altijd moe.
I've been under a lot of stress at school. | Ik heb veel stress op school.
I hurt my knee playing basketball. | Ik heb mijn knie bezeerd bij het basketballen.
I can't lose weight like I used to. | Ik kan niet meer zo makkelijk afvallen als vroeger.
My doctor says my cholesterol is too high. | Mijn dokter zegt dat mijn cholesterol te hoog is.
I've started needing reading glasses. | Ik heb tegenwoordig een leesbril nodig.
It's time for my yearly health check. | Het is tijd voor mijn jaarlijkse gezondheidscheck.
My mother keeps forgetting things. | Mijn moeder vergeet steeds dingen.
We're thinking about hiring a caregiver. | We overwegen een verzorger in te huren.
Grandpa takes six different pills a day. | Opa slikt zes verschillende pillen per dag.
Can you put the pills in a weekly pill box? | Kunt u de pillen in een weekdoos doen?
We added grab bars in the bathroom. | We hebben handgrepen in de badkamer geplaatst.
I've had this cough for two weeks. | Ik hoest al twee weken.
Do I need antibiotics? | Heb ik antibiotica nodig?
How long will it take to recover? | Hoe lang duurt het herstel?
The skeleton protects our organs. | Het skelet beschermt onze organen.
An adult has 206 bones. | Een volwassene heeft 206 botten.
Babies are born with more bones than adults. | Baby's worden geboren met meer botten dan volwassenen.
Skin is the body's largest organ. | De huid is het grootste orgaan van het lichaam.
The rib cage protects the heart and lungs. | De borstkas beschermt het hart en de longen.
I think I broke my collarbone. | Ik denk dat ik mijn sleutelbeen gebroken heb.
I have a sharp pain under my shoulder blade. | Ik heb een scherpe pijn onder mijn schouderblad.
He tore a ligament in his knee. | Hij heeft een band in zijn knie gescheurd.
Tendons connect muscle to bone. | Pezen verbinden spieren met botten.
Ligaments connect bone to bone. | Gewrichtsbanden verbinden botten met elkaar.
The cartilage in his knee is wearing away. | Het kraakbeen in zijn knie slijt.
A pinched nerve can make your fingers numb. | Door een beknelde zenuw kunnen je vingers gevoelloos worden.
The nurse couldn't find a vein. | De verpleegkundige kon geen ader vinden.
Arteries carry blood away from the heart, and veins carry it back. | Slagaders voeren bloed van het hart af en aders voeren het terug.
Food goes down the esophagus into the stomach. | Voedsel gaat via de slokdarm naar de maag.
Most digestion happens in the small intestine. | De meeste vertering vindt plaats in de dunne darm.
The small intestine is several meters long. | De dunne darm is enkele meters lang.
The large intestine absorbs water. | De dikke darm neemt water op.
The pain started near my belly button and moved to the lower right. | De pijn begon bij mijn navel en ging naar rechtsonder.
That could be appendicitis. | Dat kan blindedarmontsteking zijn.
The pancreas makes insulin. | De alvleesklier maakt insuline aan.
The liver filters toxins from the blood. | De lever filtert gifstoffen uit het bloed.
The kidneys filter waste and make urine. | De nieren filteren afvalstoffen en maken urine.
I have to go to the toilet a lot. My bladder must be weak. | Ik moet vaak naar de wc. Mijn blaas is vast zwak.
My tonsils are red and swollen. | Mijn amandelen zijn rood en gezwollen.
I have a sinus infection. My face hurts. | Ik heb een bijholteontsteking. Mijn gezicht doet pijn.
The thyroid controls how fast your body uses energy. | De schildklier regelt hoe snel je lichaam energie verbruikt.
Breathe from your diaphragm, not your chest. | Adem vanuit je middenrif, niet vanuit je borst.
The doctor pressed on my abdomen. | De dokter drukte op mijn buik.
Sweat glands help keep you cool. | Zweetklieren helpen je koel te blijven.
Can I buy this over the counter? | Kan ik dit zonder recept kopen?
I'd like to fill this prescription. | Ik wil dit recept graag ophalen.
Take two tablets every six hours. | Neem elke zes uur twee tabletten.
Take it with water after meals. | Neem het na de maaltijd in met water.
I'm allergic to penicillin. | Ik ben allergisch voor penicilline.
Can I take this with my other medicine? | Mag ik dit samen met mijn andere medicijnen innemen?
Do you have this in liquid form? | Heeft u dit ook als drankje?
How long should I take it for? | Hoe lang moet ik het innemen?
See a doctor if it doesn't get better. | Ga naar een dokter als het niet beter wordt.
I think my wound is infected. | Ik denk dat mijn wond ontstoken is.
I think my cut is infected. | Ik denk dat mijn snee ontstoken is.
My wound is infected. | Mijn wond is ontstoken.
My wound is inflamed. | Mijn wond is geïrriteerd en ontstoken.
My wound is red and swollen. | Mijn wond is rood en gezwollen.
The area around my wound is red and swollen. | De huid rond mijn wond is rood en gezwollen.
My wound is getting worse. | Mijn wond wordt erger.
My pain is getting worse. | Mijn pijn wordt erger.
My wound isn't healing properly. | Mijn wond geneest niet goed.
It's painful to touch. | Het is pijnlijk bij aanraking.
The area around the cut is painful to touch. | De huid rond de snee is pijnlijk bij aanraking.
I think it's getting infected. | Ik denk dat het gaat ontsteken.
I feel bloated. | Ik voel me opgeblazen.
I can't stop burping. | Ik moet steeds boeren.
It's a sharp pain, not a dull ache. | Het is een scherpe pijn, geen doffe.
It comes and goes. | Het komt en gaat.
It hurts in my lower abdomen. | Ik heb pijn in mijn onderbuik.
Do you have anything for an upset stomach? | Heeft u iets tegen maagklachten?
It's a stabbing pain. | Het is een stekende pijn.
It's throbbing. | Het klopt.
It's a burning pain. | Het is een brandende pijn.
The pain spreads to my back. | De pijn straalt uit naar mijn rug.
It hurts when I breathe. | Het doet pijn als ik adem.
It hurts when I press here. | Het doet pijn als ik hier druk.
I can't put weight on it. | Ik kan er niet op staan.
It started an hour ago. | Het begon een uur geleden.
It's an 8 out of 10. | Het is een 8 op 10.
It woke me up last night. | Ik werd er vannacht wakker van.
I feel like I'm going to pass out. | Ik heb het gevoel dat ik ga flauwvallen.
I can't stop throwing up. | Ik blijf maar overgeven.
I'm short of breath. | Ik ben kortademig.
I'm on blood thinners. | Ik gebruik bloedverdunners.
I felt a sharp pain in my back. | Ik voelde een scherpe pijn in mijn rug.
I have a dull ache in my shoulder. | Ik heb een doffe pijn in mijn schouder.
I felt a stabbing pain in my stomach. | Ik voelde een stekende pijn in mijn buik.
I have a splitting headache. | Ik heb barstende hoofdpijn.
My legs are sore after the workout. | Mijn benen doen pijn na de training.
My neck feels stiff. | Mijn nek voelt stijf.
My fingers are numb. | Mijn vingers zijn gevoelloos.
My feet are tingling. | Mijn voeten tintelen.
My cut stings when I wash it. | Mijn snee prikt als ik hem was.
I have a burning sensation in my throat. | Ik heb een branderig gevoel in mijn keel.
I got a cramp in my leg. | Ik kreeg kramp in mijn been.
My knee is tender to the touch. | Mijn knie is gevoelig bij aanraking.
I've had a headache on and off all day. | Ik heb de hele dag af en toe hoofdpijn gehad.
On a scale of one to ten, it's about a seven. | Op een schaal van één tot tien is het ongeveer een zeven.
`,
});

// ---------- 高級 Advanced ----------
addDutch("health", {
  words: `
chronic | chronisch | Hij lijdt aan chronische rugpijn.
acute | acuut | Ze werd behandeld voor een acute blindedarmontsteking.
diagnosis | de diagnose | De diagnose werd bevestigd door een scan.
prognosis | de prognose | De prognose is zeer goed.
symptomatic | symptomatisch | Alleen patiënten met klachten werden getest.
asymptomatic | asymptomatisch | Veel dragers hebben geen symptomen.
inflammation | de ontsteking | IJs vermindert ontstekingen.
hypertension | de hypertensie | Hoge bloeddruk wordt de stille moordenaar genoemd.
diabetes | de diabetes | Diabetes hangt samen met voeding en gewicht.
cholesterol | het cholesterol | Haar cholesterol is te hoog.
obesity | het overgewicht; de obesitas | Overgewicht bij kinderen neemt toe.
metabolism | de stofwisseling | De stofwisseling vertraagt met de leeftijd.
cardiovascular | cardiovasculair; hart- en vaat- | Hart- en vaatziekten zijn een belangrijke doodsoorzaak.
respiratory | ademhalings- | Luchtvervuiling veroorzaakt ademhalingsproblemen.
dementia | de dementie | Dementie tast het geheugen en het oordeelsvermogen aan.
Alzheimer's | de ziekte van Alzheimer | Alzheimer is de meest voorkomende vorm van dementie.
stroke | de beroerte | Snelle behandeling na een beroerte redt levens.
cancer | de kanker | Vroege screening helpt kanker op te sporen.
tumor | de tumor | De tumor werd operatief verwijderd.
benign | goedaardig | Gelukkig was het knobbeltje goedaardig.
malignant | kwaadaardig | Uit de biopsie bleek dat het kwaadaardig was.
chemotherapy | de chemotherapie | Ze ondergaat chemotherapie.
remission | de remissie | Hij is al vijf jaar in remissie.
relapse | de terugval | Het risico op een terugval is klein.
terminal | terminaal | Hij kreeg de diagnose van een terminale ziekte.
palliative care | de palliatieve zorg | Palliatieve zorg richt zich op comfort.
hospice | het hospice | Ze bracht haar laatste weken door in een hospice.
anesthesia | de narcose; de anesthesie | De operatie werd onder algehele narcose uitgevoerd.
transplant | de transplantatie | Hij wacht op een niertransplantatie.
donor | de donor | Ze heeft zich als orgaandonor geregistreerd.
MRI | de MRI-scan | De MRI-scan liet een gescheurde band zien.
ultrasound | de echo | De echo liet een gezonde baby zien.
biopsy | de biopsie | De dokter liet een biopsie doen.
screening | de screening | Regelmatige screening spoort problemen vroeg op.
preventive care | de preventieve zorg | Preventieve zorg bespaart op lange termijn geld.
epidemic | de epidemie | Het land kampt met een epidemie van overgewicht.
pandemic | de pandemie | De pandemie veranderde de manier waarop we werken.
outbreak | de uitbraak | Er is een uitbraak van mazelen.
herd immunity | de groepsimmuniteit | Vaccins helpen groepsimmuniteit te bereiken.
booster | de booster | Haal voor de winter een booster.
antibody | het antilichaam | De test zoekt naar antilichamen tegen het virus.
antiviral | het antivirale middel | De dokter schreef een antiviraal middel voor.
placebo | de placebo | De helft van de patiënten kreeg een placebo.
clinical trial | het klinisch onderzoek | Het medicijn wordt klinisch getest.
generic drug | het generieke medicijn | Een generiek medicijn is veel goedkoper.
over-the-counter | zonder recept verkrijgbaar | Dit is zonder recept verkrijgbaar.
dosage | de dosering | Controleer de dosering voor kinderen.
contraindication | de contra-indicatie | Zwangerschap is een contra-indicatie voor dit medicijn.
allergic reaction | de allergische reactie | Ze kreeg een allergische reactie op penicilline.
anaphylaxis | de anafylaxie | Anafylaxie moet onmiddellijk behandeld worden.
autoimmune | auto-immuun | Lupus is een auto-immuunziekte.
genetic | genetisch | De aandoening is genetisch.
hereditary | erfelijk | Hartziekten kunnen erfelijk zijn.
congenital | aangeboren | Hij werd geboren met een aangeboren hartafwijking.
disability | de beperking | Het gebouw is toegankelijk voor mensen met een beperking.
rehabilitation | de revalidatie | Revalidatie na een beroerte duurt maanden.
occupational therapy | de ergotherapie | Ergotherapie helpt bij dagelijkse taken.
mental health | de geestelijke gezondheid | Geestelijke gezondheid is net zo belangrijk als lichamelijke gezondheid.
burnout | de burn-out | Burn-out komt veel voor bij verpleegkundigen.
PTSD | de PTSS | Veel veteranen lijden aan PTSS.
therapist | de therapeut | Ze gaat elke week naar een therapeut.
counseling | de begeleiding | De school biedt gratis begeleiding.
mindfulness | de mindfulness | Mindfulness kan stress verminderen.
resilience | de veerkracht | Sporten bouwt mentale veerkracht op.
sleep apnea | de slaapapneu | Hard snurken kan een teken zijn van slaapapneu.
circadian rhythm | het dag-nachtritme | Nachtdiensten verstoren je dag-nachtritme.
sedentary | zittend | Een zittende leefstijl verhoogt de gezondheidsrisico's.
BMI | de BMI | Je BMI ligt in het gezonde bereik.
life expectancy | de levensverwachting | De levensverwachting in Taiwan is meer dan 80 jaar.
aging population | de vergrijzing | De vergrijzing zet de zorg onder druk.
long-term care | de langdurige zorg | De overheid breidt de langdurige zorg uit.
caregiver | de mantelzorger; de verzorger | Mantelzorgers hebben ook steun nodig.
National Health Insurance | de nationale ziektekostenverzekering | De nationale ziektekostenverzekering dekt bijna iedereen in Taiwan.
out-of-pocket | uit eigen zak | Tandimplantaten betaal je grotendeels uit eigen zak.
co-payment | de eigen bijdrage | De eigen bijdrage voor een bezoek aan de praktijk is klein.
medical tourism | het medisch toerisme | Taiwan trekt medisch toerisme aan.
telemedicine | de telegeneeskunde | Telegeneeskunde helpt mensen op het platteland.
wearable | de wearable | Mijn wearable houdt mijn hartslag bij.
second opinion | de second opinion | Vraag een second opinion voor een operatie.
informed consent | de geïnformeerde toestemming | Voor een operatie is geïnformeerde toestemming nodig.
malpractice | de medische fout | Het ziekenhuis werd aangeklaagd wegens een medische fout.
triage | de triage | Triage bepaalt wie het eerst behandeld wordt.
intensive care | de intensive care | Hij lag drie dagen op de intensive care.
ventilator | de beademingsmachine | De patiënt werd aan de beademing gelegd.
sterile | steriel | De instrumenten moeten steriel zijn.
hygiene | de hygiëne | Goede hygiëne voorkomt infecties.
sanitation | de sanitaire voorzieningen | Schoon water en sanitaire voorzieningen redden levens.
public health | de volksgezondheid | Rookverboden zijn een maatregel voor de volksgezondheid.
traditional Chinese medicine | de traditionele Chinese geneeskunde | Veel mensen in Taiwan gebruiken traditionele Chinese geneeskunde.
acupuncture | de acupunctuur | Acupunctuur hielp tegen mijn rugpijn.
herbal | kruiden- | Ze drinkt kruidenthee voor het slapengaan.
holistic | holistisch | De kliniek kiest een holistische aanpak.
wellness | het welzijn | Het bedrijf heeft een welzijnsprogramma.
detox | de detox | De meeste detoxproducten werken niet.
supplement | het supplement | Vraag je dokter om advies voordat je een supplement neemt.
probiotic | het probioticum | Probiotica kunnen de spijsvertering helpen.
gut health | de darmgezondheid | Vezels zijn goed voor de darmgezondheid.
microbiome | het microbioom | Het darmmicrobioom beïnvloedt je stemming.
hormone | het hormoon | Stress verhoogt het hormoon cortisol.
menopause | de menopauze | De menopauze kan de slaap beïnvloeden.
cardiology | de cardiologie | Hij werd voor pijn op de borst doorverwezen naar cardiologie.
neurology | de neurologie | Frequente migraine moet door de neuroloog onderzocht worden.
neurosurgery | de neurochirurgie | De patiënt werd overgeplaatst naar neurochirurgie.
psychiatry | de psychiatrie | Psychiatrische klinieken zien steeds meer jonge patiënten.
urology | de urologie | Nierstenen worden behandeld op urologie.
gastroenterology | de maag-darm-leverziekten | De afdeling maag-darm-leverziekten behandelt maag- en leverproblemen.
endocrinology | de endocrinologie | Diabetespatiënten gaan meestal naar endocrinologie.
pulmonology | de longziekten | Bij een langdurige hoest is soms de longarts nodig.
nephrology | de nefrologie | Dialysepatiënten worden gevolgd door nefrologie.
oncology | de oncologie | Het oncologieteam plande haar behandeling.
radiology | de radiologie | Radiologie beoordeelt uw scan.
anesthesiology | de anesthesiologie | Anesthesiologie onderzoekt u voor de operatie.
infectious diseases | de infectieziekten | De afdeling infectieziekten behandelt tropische koorts.
plastic surgery | de plastische chirurgie | Brandwondenslachtoffers worden behandeld op plastische chirurgie.
physical medicine and rehabilitation | de revalidatiegeneeskunde | Na de beroerte werd hij behandeld door revalidatiegeneeskunde.
attending physician | de behandelend arts | De behandelend arts zal de uitslagen uitleggen.
resident | de arts-assistent | Een arts-assistent kwam 's nachts bij me kijken.
head nurse | de hoofdverpleegkundige | De hoofdverpleegkundige leidt de afdeling.
medical center | het medisch centrum | Ernstige gevallen worden naar een medisch centrum gestuurd.
regional hospital | het regionaal ziekenhuis | Een regionaal ziekenhuis kan de meeste operaties aan.
tiered healthcare | de getrapte zorg | Getrapte zorg moedigt mensen aan om bij de huisarts te beginnen.
inpatient | de opgenomen patiënt | Opgenomen patiënten kunnen maaltijden bestellen bij de ziekenhuiskeuken.
outpatient | de poliklinische patiënt | De meeste poliklinische patiënten zijn binnen een uur weer weg.
medical history | de medische voorgeschiedenis | De dokter vroeg naar mijn medische voorgeschiedenis.
developmental milestone | de ontwikkelingsmijlpaal | Lopen is een belangrijke mijlpaal in de ontwikkeling.
childhood obesity | het overgewicht bij kinderen | Overgewicht bij kinderen hangt samen met suikerhoudende dranken.
immunization schedule | het vaccinatieschema | Bewaar een kopie van het vaccinatieschema van je kind.
eating disorder | de eetstoornis | Een eetstoornis is moeilijk te herkennen.
peer pressure | de groepsdruk | Groepsdruk kan tieners aan het vapen brengen.
vaping | het vapen | Vapen is geen veilig alternatief voor roken.
fatty liver | de leververvetting | Leververvetting komt veel voor bij mensen die veel drinken.
colonoscopy | de coloscopie; het darmonderzoek | Artsen raden na je vijfenveertigste een coloscopie aan.
Alzheimer's disease | de ziekte van Alzheimer | De ziekte van Alzheimer is de meest voorkomende vorm van dementie.
osteoporosis | de botontkalking | Door botontkalking breken botten snel.
frailty | de kwetsbaarheid | Krachttraining kan kwetsbaarheid helpen voorkomen.
polypharmacy | de polyfarmacie | Polyfarmacie is een veelvoorkomend probleem bij oudere patiënten.
heart attack | de hartaanval | Pijn op de borst kan wijzen op een hartaanval.
cancer screening | het bevolkingsonderzoek naar kanker | Regelmatig bevolkingsonderzoek naar kanker redt levens.
chronic kidney disease | de chronische nierschade | Diabetes is een belangrijke oorzaak van chronische nierschade.
anatomy | de anatomie | Geneeskundestudenten bestuderen de menselijke anatomie.
anatomical | anatomisch | Het model toont elk anatomisch detail.
circulatory system | de bloedsomloop | Het hart is het centrum van de bloedsomloop.
nervous system | het zenuwstelsel | Het zenuwstelsel regelt alles wat we doen.
central nervous system | het centrale zenuwstelsel | De hersenen en het ruggenmerg vormen het centrale zenuwstelsel.
musculoskeletal | van het bewegingsapparaat | Rugpijn is een veelvoorkomende klacht van het bewegingsapparaat.
lymphatic system | het lymfestelsel | Het lymfestelsel helpt infecties te bestrijden.
lymph node | de lymfeklier | De dokter voelde aan de lymfeklieren in mijn hals.
endocrine system | het hormoonstelsel | Het hormoonstelsel regelt de hormonen.
pituitary gland | de hypofyse | De hypofyse wordt soms de meesterklier genoemd.
adrenal gland | de bijnier | De bijnieren maken adrenaline aan.
vertebra | de wervel | Elke wervel beschermt een deel van het ruggenmerg.
spinal cord | het ruggenmerg | Het ruggenmerg geeft signalen door tussen de hersenen en het lichaam.
cerebrum | de grote hersenen | De grote hersenen zijn het grootste deel van het brein.
cerebellum | de kleine hersenen | De kleine hersenen helpen bij het evenwicht.
brainstem | de hersenstam | De hersenstam regelt de ademhaling en de hartslag.
hippocampus | de hippocampus | De hippocampus speelt een sleutelrol bij het geheugen.
femur | het dijbeen | Het dijbeen is het langste bot van het lichaam.
tibia | het scheenbeen | Ze brak haar scheenbeen bij het skiën.
sternum | het borstbeen | Druk bij reanimatie stevig in het midden van het borstbeen.
aorta | de aorta | De aorta is de grootste slagader van het lichaam.
atrium | de boezem | Bloed komt het hart binnen via de rechterboezem.
ventricle | de kamer | De linkerkamer pompt bloed naar het hele lichaam.
heart valve | de hartklep | Een hartklep zorgt dat het bloed in één richting stroomt.
capillary | het haarvat | Zuurstof gaat door de wand van elk haarvat.
red blood cell | de rode bloedcel | Rode bloedcellen vervoeren zuurstof.
white blood cell | de witte bloedcel | Witte bloedcellen bestrijden infecties.
platelet | het bloedplaatje | Bloedplaatjes helpen het bloed te stollen.
plasma | het plasma | Plasma is het vloeibare deel van het bloed.
alveoli | de longblaasjes | De gasuitwisseling vindt plaats in de longblaasjes.
cornea | het hoornvlies | Laserchirurgie verandert de vorm van het hoornvlies.
retina | het netvlies | Het netvlies stuurt beelden naar de hersenen.
cochlea | het slakkenhuis | Het slakkenhuis zet geluid om in zenuwsignalen.
epidermis | de opperhuid | De opperhuid is de buitenste laag van de huid.
dermis | de lederhuid | De lederhuid bevat zenuwen en zweetklieren.
connective tissue | het bindweefsel | Pezen en banden zijn bindweefsel.
prevention is better than cure | voorkomen is beter dan genezen | Voorkomen is beter dan genezen.
a bitter pill to swallow | een bittere pil | Het nieuws was een bittere pil.
alive and kicking | springlevend | Hij is tachtig en nog springlevend.
at death's door | op sterven na dood | Vorig jaar was hij op sterven na dood.
black and blue | bont en blauw | Mijn arm is bont en blauw.
go under the knife | onder het mes gaan | Ze gaat volgende week onder het mes.
on your last legs | op je laatste benen lopen | Je ziet eruit alsof je op je laatste benen loopt.
under the knife | onder het mes | Hij ging onder het mes voor zijn hart.
you are what you eat | je bent wat je eet | Je bent wat je eet.
a taste of your own medicine | een koekje van eigen deeg | Hoe smaakt een koekje van eigen deeg?
take a turn for the worse | een wending ten kwade nemen | Haar gezondheid kan verslechteren.
just what the doctor ordered | precies wat de dokter voorschreef | Een vakantie is precies wat ik nodig heb.
a picture of health | het toonbeeld van gezondheid | Ze is het toonbeeld van gezondheid.
early to bed and early to rise | vroeg naar bed en vroeg weer op | Vroeg naar bed en vroeg weer op maakt een mens gezond.
burn the candle at both ends | de kaars aan twee kanten branden | Brand de kaars niet aan twee kanten.
`,
  phrases: `
Prevention is better than cure. | Voorkomen is beter dan genezen.
Early detection dramatically improves survival rates. | Vroege opsporing verhoogt de overlevingskansen enorm.
Many chronic diseases are linked to lifestyle. | Veel chronische ziekten hangen samen met de leefstijl.
Hypertension often has no symptoms at all. | Hoge bloeddruk geeft vaak helemaal geen klachten.
Regular screening can catch problems before symptoms appear. | Regelmatige screening kan problemen opsporen voordat er klachten zijn.
The diagnosis came as a complete shock. | De diagnose kwam als een totale schok.
The prognosis is better than we expected. | De prognose is beter dan we hadden verwacht.
She's been in remission for three years. | Ze is al drie jaar in remissie.
The treatment has some unpleasant side effects. | De behandeling heeft enkele onaangename bijwerkingen.
Chemotherapy left him exhausted. | De chemotherapie putte hem volledig uit.
We're weighing the risks and benefits of surgery. | We wegen de risico's en voordelen van een operatie af.
I'd like to get a second opinion. | Ik wil graag een second opinion.
Informed consent is a cornerstone of medical ethics. | Geïnformeerde toestemming is een hoeksteen van de medische ethiek.
Patients have the right to refuse treatment. | Patiënten hebben het recht om een behandeling te weigeren.
The doctor explained everything in plain language. | De dokter legde alles in begrijpelijke taal uit.
Medical jargon can be intimidating. | Medisch jargon kan intimiderend zijn.
Antibiotic resistance is a growing global threat. | Antibioticaresistentie is een groeiende wereldwijde bedreiging.
Overprescribing antibiotics makes them less effective. | Te vaak antibiotica voorschrijven maakt ze minder effectief.
Vaccines are one of medicine's greatest achievements. | Vaccins zijn een van de grootste prestaties van de geneeskunde.
Herd immunity protects those who can't be vaccinated. | Groepsimmuniteit beschermt mensen die niet gevaccineerd kunnen worden.
Vaccine hesitancy has led to outbreaks of measles. | Twijfel over vaccinatie heeft geleid tot uitbraken van mazelen.
The pandemic exposed weaknesses in public health systems. | De pandemie legde zwakke plekken in de volksgezondheid bloot.
Hospitals were stretched to breaking point. | Ziekenhuizen zaten aan hun absolute grens.
Healthcare workers face enormous burnout. | Zorgmedewerkers kampen met enorme burn-out.
Taiwan's National Health Insurance covers almost everyone. | De Taiwanese nationale ziektekostenverzekering dekt bijna iedereen.
Universal healthcare keeps costs low for patients. | Een universeel zorgstelsel houdt de kosten voor patiënten laag.
Low fees may encourage overuse of medical services. | Lage kosten kunnen overmatig gebruik van zorg in de hand werken.
Doctors here see an extraordinary number of patients each day. | Artsen hier zien elke dag een buitengewoon groot aantal patiënten.
Short consultations leave little time for questions. | Korte consulten laten weinig tijd over voor vragen.
An aging population will strain the healthcare system. | De vergrijzing zal het zorgstelsel zwaar belasten.
Long-term care is becoming a pressing social issue. | Langdurige zorg wordt een urgent maatschappelijk vraagstuk.
Family caregivers often sacrifice their own health. | Mantelzorgers offeren vaak hun eigen gezondheid op.
Dementia care requires patience and specialized support. | Dementiezorg vraagt geduld en gespecialiseerde ondersteuning.
Mental health is finally being taken seriously. | Geestelijke gezondheid wordt eindelijk serieus genomen.
There's still a stigma around seeking therapy. | Er rust nog steeds een stigma op het zoeken van therapie.
Talking to a counselor helped me put things in perspective. | Praten met een hulpverlener hielp me de dingen in perspectief te zien.
Chronic stress takes a toll on the body. | Chronische stress eist zijn tol van het lichaam.
Sleep is the foundation of good health. | Slaap is de basis van een goede gezondheid.
Sleep deprivation impairs judgment as much as alcohol. | Slaapgebrek tast het oordeelsvermogen net zo aan als alcohol.
Shift work disrupts the body's circadian rhythm. | Ploegendienst verstoort het dag-nachtritme van het lichaam.
A sedentary lifestyle is as harmful as smoking. | Een zittende leefstijl is net zo schadelijk als roken.
Even short bursts of exercise have real benefits. | Zelfs korte momenten van beweging hebben echt voordeel.
Strength training becomes more important as we age. | Krachttraining wordt belangrijker naarmate we ouder worden.
Ultra-processed food is linked to a range of health problems. | Ultrabewerkt voedsel wordt in verband gebracht met allerlei gezondheidsproblemen.
The evidence for many supplements is weak. | Het bewijs voor veel supplementen is zwak.
Be wary of health claims you see on social media. | Wees op je hoede voor gezondheidsclaims op sociale media.
Correlation doesn't prove causation in nutrition studies. | In voedingsonderzoek bewijst correlatie geen oorzakelijk verband.
Diet trends come and go, but the basics stay the same. | Dieettrends komen en gaan, maar de basis blijft hetzelfde.
Moderation is more sustainable than strict dieting. | Matigheid is beter vol te houden dan een streng dieet.
The gut microbiome is a fast-growing area of research. | Het darmmicrobioom is een snel groeiend onderzoeksgebied.
Genetics load the gun, but lifestyle pulls the trigger. | Genen laden het geweer, maar de leefstijl haalt de trekker over.
Some conditions are hereditary, so family history matters. | Sommige aandoeningen zijn erfelijk, dus de familiegeschiedenis is belangrijk.
Genetic testing raises difficult ethical questions. | Genetisch onderzoek roept lastige ethische vragen op.
Personalized medicine tailors treatment to each patient. | Gepersonaliseerde geneeskunde stemt de behandeling af op elke patiënt.
AI is helping doctors read scans more accurately. | AI helpt artsen scans nauwkeuriger te beoordelen.
Telemedicine has made care more accessible in rural areas. | Telegeneeskunde heeft zorg op het platteland toegankelijker gemaakt.
Wearables can flag irregular heart rhythms. | Wearables kunnen een onregelmatig hartritme signaleren.
Health data is highly sensitive and must be protected. | Gezondheidsgegevens zijn zeer gevoelig en moeten beschermd worden.
Clinical trials must include diverse participants. | Klinische studies moeten diverse deelnemers omvatten.
The placebo effect is surprisingly powerful. | Het placebo-effect is verrassend sterk.
Generic drugs work just as well as brand-name ones. | Generieke medicijnen werken net zo goed als merkmedicijnen.
Many people combine Western medicine with traditional Chinese medicine. | Veel mensen combineren westerse geneeskunde met traditionele Chinese geneeskunde.
Acupuncture is widely used for pain relief. | Acupunctuur wordt veel gebruikt tegen pijn.
Always tell your doctor about any herbal remedies you take. | Vertel je dokter altijd welke kruidenmiddelen je gebruikt.
Some herbs can interact with prescription drugs. | Sommige kruiden kunnen een wisselwerking hebben met receptmedicijnen.
Anaphylaxis is a medical emergency. | Anafylaxie is een medisch noodgeval.
Knowing CPR could save someone's life. | Als je kunt reanimeren, kun je iemands leven redden.
Every minute counts when someone has a stroke. | Bij een beroerte telt elke minuut.
Triage ensures the most urgent cases are seen first. | Triage zorgt ervoor dat de meest urgente gevallen eerst geholpen worden.
The emergency room is overcrowded with non-urgent cases. | De spoedeisende hulp loopt over van niet-urgente gevallen.
Medical errors are a leading cause of preventable harm. | Medische fouten zijn een belangrijke oorzaak van vermijdbare schade.
Hospitals need a culture where staff can report mistakes. | Ziekenhuizen hebben een cultuur nodig waarin personeel fouten kan melden.
Doctors are increasingly worried about malpractice lawsuits. | Artsen maken zich steeds meer zorgen over rechtszaken wegens medische fouten.
Defensive medicine drives up costs. | Defensieve geneeskunde drijft de kosten op.
Rehabilitation is just as important as the surgery itself. | Revalidatie is net zo belangrijk als de operatie zelf.
Recovery is rarely a straight line. | Herstel verloopt zelden in een rechte lijn.
Chronic pain affects every aspect of a person's life. | Chronische pijn raakt elk aspect van iemands leven.
Invisible illnesses are often misunderstood. | Onzichtbare ziekten worden vaak niet begrepen.
Accessibility is essential for people with disabilities. | Toegankelijkheid is essentieel voor mensen met een beperking.
End-of-life care should respect the patient's wishes. | Zorg rond het levenseinde moet de wensen van de patiënt respecteren.
An advance directive spares families difficult decisions. | Een wilsverklaring bespaart families moeilijke beslissingen.
Palliative care focuses on quality of life. | Palliatieve zorg richt zich op de kwaliteit van leven.
Organ donation saves thousands of lives every year. | Orgaandonatie redt elk jaar duizenden levens.
Life expectancy has risen, but healthy life expectancy lags behind. | De levensverwachting is gestegen, maar de gezonde levensverwachting blijft achter.
Health inequality mirrors economic inequality. | Gezondheidsongelijkheid weerspiegelt economische ongelijkheid.
Clean water and sanitation do more for health than hospitals. | Schoon water en sanitaire voorzieningen doen meer voor de gezondheid dan ziekenhuizen.
Air pollution is a silent public health crisis. | Luchtvervuiling is een stille crisis voor de volksgezondheid.
Heat waves are a growing threat to vulnerable people. | Hittegolven vormen een groeiende bedreiging voor kwetsbare mensen.
Climate change will reshape global health. | Klimaatverandering zal de wereldwijde gezondheid ingrijpend veranderen.
Public health measures only work if people trust them. | Maatregelen voor de volksgezondheid werken alleen als mensen erop vertrouwen.
Misinformation spreads faster than accurate health advice. | Desinformatie verspreidt zich sneller dan betrouwbaar gezondheidsadvies.
Health literacy empowers patients to make better choices. | Gezondheidsvaardigheden stellen patiënten in staat betere keuzes te maken.
Listen to your body; it usually knows something is wrong. | Luister naar je lichaam; het weet meestal wanneer er iets mis is.
Don't ignore warning signs just because you're busy. | Negeer waarschuwingssignalen niet alleen omdat je het druk hebt.
Self-care isn't selfish; it's necessary. | Zelfzorg is niet egoïstisch; het is noodzakelijk.
Small daily habits add up to big health gains. | Kleine dagelijkse gewoonten leveren samen grote gezondheidswinst op.
Good health is not just the absence of disease. | Goede gezondheid is meer dan de afwezigheid van ziekte.
Physical and mental health are deeply connected. | Lichamelijke en geestelijke gezondheid zijn nauw met elkaar verbonden.
You can't pour from an empty cup. | Je kunt niet schenken uit een lege kan.
Burnout is a warning sign, not a badge of honor. | Een burn-out is een waarschuwingssignaal, geen erekenteken.
In Taiwan, you can usually see a specialist without a referral. | In Taiwan kun je meestal zonder verwijzing naar een specialist.
Tiered healthcare aims to keep minor cases out of medical centers. | Getrapte zorg moet lichte gevallen uit de grote medische centra houden.
Going straight to a big hospital is convenient but overloads it. | Meteen naar een groot ziekenhuis gaan is handig, maar overbelast het.
A referral can lower your co-payment at large hospitals. | Met een verwijzing betaal je in grote ziekenhuizen een lagere eigen bijdrage.
Choosing the right department saves time and a second registration fee. | De juiste afdeling kiezen bespaart tijd en een tweede inschrijfgeld.
If you're unsure which department to choose, ask the information desk. | Weet je niet welke afdeling je moet kiezen, vraag het dan bij de informatiebalie.
Many hospitals let you track the queue number online. | In veel ziekenhuizen kun je het volgnummer online volgen.
The attending physician reviews every case on morning rounds. | De behandelend arts bespreekt elk geval tijdens de ochtendvisite.
Children aren't just small adults; their dosages are based on weight. | Kinderen zijn geen kleine volwassenen; hun dosering hangt af van hun gewicht.
Early screening can catch developmental delays before they become bigger problems. | Vroege screening kan ontwikkelingsachterstanden opsporen voordat ze grotere problemen worden.
Mental health struggles often begin in adolescence. | Psychische problemen beginnen vaak in de puberteit.
Young people tend to think they're invincible, so they skip checkups. | Jongeren denken vaak dat ze onkwetsbaar zijn en slaan controles over.
Middle age is when lifestyle choices start to catch up with you. | Op middelbare leeftijd krijg je de rekening van je leefstijl gepresenteerd.
Being part of the sandwich generation means caring for both your kids and your parents. | Bij de sandwichgeneratie horen betekent dat je voor zowel je kinderen als je ouders zorgt.
Keeping your muscles strong is one of the best ways to stay independent in old age. | Je spieren sterk houden is een van de beste manieren om op hoge leeftijd zelfstandig te blijven.
Falls are a leading cause of injury among older adults. | Vallen is een belangrijke oorzaak van letsel bij ouderen.
Early signs of dementia are easy to mistake for normal aging. | Vroege tekenen van dementie worden makkelijk aangezien voor normaal ouder worden.
Many chronic diseases can be managed, even if they can't be cured. | Veel chronische ziekten zijn onder controle te houden, ook al zijn ze niet te genezen.
High blood pressure is called a silent killer because it often has no symptoms. | Hoge bloeddruk wordt een stille moordenaar genoemd omdat hij vaak geen klachten geeft.
I'd like a second opinion before deciding on surgery. | Ik wil een second opinion voordat ik over een operatie beslis.
The heart has four chambers: two atria and two ventricles. | Het hart heeft vier holtes: twee boezems en twee kamers.
The left ventricle has the thickest wall. | De linkerkamer heeft de dikste wand.
Heart valves keep blood flowing in one direction. | Hartkleppen zorgen dat het bloed in één richting stroomt.
The aorta is the largest artery in the body. | De aorta is de grootste slagader van het lichaam.
Capillaries connect the smallest arteries and veins. | Haarvaten verbinden de kleinste slagaders en aders.
Red blood cells carry oxygen, and white blood cells fight infection. | Rode bloedcellen vervoeren zuurstof en witte bloedcellen bestrijden infecties.
Platelets help your blood clot. | Bloedplaatjes helpen je bloed te stollen.
Bone marrow produces new blood cells. | Beenmerg maakt nieuwe bloedcellen aan.
Oxygen enters the blood through the alveoli in the lungs. | Zuurstof komt via de longblaasjes in het bloed.
The brain and spinal cord make up the central nervous system. | De hersenen en het ruggenmerg vormen het centrale zenuwstelsel.
The cerebellum coordinates balance and movement. | De kleine hersenen coördineren evenwicht en beweging.
The brainstem controls breathing, heart rate and sleep. | De hersenstam regelt ademhaling, hartslag en slaap.
The hippocampus is important for forming new memories. | De hippocampus is belangrijk voor het vormen van nieuwe herinneringen.
Damage to the spinal cord can cause paralysis. | Schade aan het ruggenmerg kan verlamming veroorzaken.
A slipped disc can press on a nerve between two vertebrae. | Een hernia kan tussen twee wervels op een zenuw drukken.
The femur is the longest and strongest bone in the body. | Het dijbeen is het langste en sterkste bot van het lichaam.
The smallest bone in the body is in the middle ear. | Het kleinste bot van het lichaam zit in het middenoor.
The lymph nodes in your neck may swell when you're sick. | De lymfeklieren in je hals kunnen opzwellen als je ziek bent.
The endocrine system uses hormones to send messages. | Het hormoonstelsel gebruikt hormonen om berichten door te geven.
The adrenal glands release adrenaline in a crisis. | De bijnieren geven bij gevaar adrenaline af.
The pituitary gland controls many other glands. | De hypofyse stuurt veel andere klieren aan.
The cornea and lens focus light onto the retina. | Het hoornvlies en de lens bundelen het licht op het netvlies.
The cochlea turns sound waves into nerve signals. | Het slakkenhuis zet geluidsgolven om in zenuwsignalen.
The skin has three main layers: the epidermis, the dermis and the fat layer beneath. | De huid heeft drie hoofdlagen: de opperhuid, de lederhuid en de vetlaag eronder.
Tendons heal slowly because they have a poor blood supply. | Pezen genezen langzaam omdat ze slecht doorbloed zijn.
Musculoskeletal pain is one of the most common reasons people see a doctor. | Pijn aan het bewegingsapparaat is een van de meest voorkomende redenen om naar een dokter te gaan.
Weight-bearing exercise helps keep bones strong. | Gewichtdragende oefeningen helpen de botten sterk te houden.
Bone density starts to decline after middle age. | De botdichtheid begint na de middelbare leeftijd af te nemen.
Understanding basic anatomy helps you describe symptoms clearly. | Basiskennis van de anatomie helpt je klachten duidelijk te beschrijven.
Point to the exact spot, and say whether the pain is sharp, dull or burning. | Wijs de precieze plek aan en zeg of de pijn scherp, dof of brandend is.
`,
});
