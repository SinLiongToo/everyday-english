// 荷蘭文對照（Nederlands）：軍事國防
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
addDutch("military", {
  words: `
army | het leger | Mijn broer zit in het leger.
navy | de marine | Ze ging bij de marine.
air force | de luchtmacht | Hij vliegt straaljagers bij de luchtmacht.
marines | de mariniers | De mariniers landden op het strand.
soldier | de soldaat | De soldaat stond bij de poort.
sailor | de matroos | De matroos zwaaide vanaf het schip.
pilot | de piloot | De piloot landde veilig.
military | militair | Hij wil een militaire loopbaan.
uniform | het uniform | Hij ziet er netjes uit in zijn uniform.
helmet | de helm | Elke soldaat draagt een helm.
boots | de laarzen | Poets je laarzen.
base | de basis; de kazerne | De basis ligt vlak bij de zee.
camp | het kamp | We bezochten het kamp op zondag.
tank | de tank | Er reed een tank over de weg.
ship | het schip | Het schip verliet de haven.
warship | het oorlogsschip | Er voer een oorlogsschip langs het eiland.
submarine | de onderzeeër | Een onderzeeër kan dagenlang onder water blijven.
jet | de straaljager | De straaljager vloog heel snel.
fighter jet | het gevechtsvliegtuig | Een gevechtsvliegtuig maakt veel lawaai.
helicopter | de helikopter | De helikopter landde op het veld.
gun | het wapen; het pistool | Richt nooit een wapen op iemand.
rifle | het geweer | Hij maakte zijn geweer schoon.
bullet | de kogel | Een kogel is heel klein.
bomb | de bom | De oude bom ging niet af.
war | de oorlog | Oorlog is verschrikkelijk.
peace | de vrede | Iedereen wil vrede.
fight | vechten | Ze moesten vechten.
enemy | de vijand | De vijand is dichtbij.
ally | de bondgenoot | Zij zijn onze bondgenoot.
general | de generaal | De generaal hield een toespraak.
officer | de officier | De officier controleerde onze papieren.
captain | de kapitein | De kapitein is op het schip.
sergeant | de sergeant | De sergeant schreeuwde bevelen.
private | de soldaat; de soldaat tweede klasse | Hij is soldaat in het leger.
salute | salueren | Salueer voor de vlag.
march | marcheren | De soldaten marcheren in de pas.
flag | de vlag | De vlag hangt aan de mast.
order | het bevel | Volg het bevel op.
training | de training | De training begint om zes uur.
drill | de oefening | We deden een oefening in de regen.
guard | de wacht; de bewaker | De wacht stond bij de deur.
barracks | de kazerne | We slapen in de kazerne.
bunk bed | het stapelbed | Ik slaap in een stapelbed.
mess hall | de kantine; de eetzaal | We eten in de eetzaal.
push-up | de opdrukoefening | Doe twintig keer opdrukken!
sit-up | de buikspieroefening | Doe dertig sit-ups.
roll call | het appel | Het appel is om zes uur.
bugle | de signaalhoorn | De signaalhoorn maakt ons wakker.
wake up | wakker worden | We worden om zes uur wakker.
lights out | het licht uit | Om tien uur gaat het licht uit.
leave | het verlof | Ik heb dit weekend verlof.
hero | de held | Hij is een oorlogsheld.
brave | dapper | De soldaten waren dapper.
protect | beschermen | Soldaten beschermen het land.
defend | verdedigen | We moeten ons thuis verdedigen.
attack | aanvallen | De vijand valt misschien 's nachts aan.
safe | veilig | Blijf veilig.
danger | het gevaar | Er is gevaar verderop.
map | de kaart | Lees de kaart zorgvuldig.
compass | het kompas | Gebruik een kompas om het noorden te vinden.
radio | de radio; de portofoon | Roep ze op via de radio.
backpack | de rugzak | Zijn rugzak is zwaar.
tent | de tent | We sliepen in een tent.
truck | de vrachtwagen | De vrachtwagen vervoert soldaten.
jeep | de jeep | Ze reden in een jeep.
parachute | de parachute | Hij sprong met een parachute.
target | het doelwit; het doel | Raak het doel.
aim | richten | Richt zorgvuldig.
shoot | schieten | Niet schieten!
fire | vuur | Klaar, richten, vuur!
knife | het mes | Hij draagt een mes bij zich.
sword | het zwaard | De koning had een zwaard.
shield | het schild | Hij hield zijn schild omhoog.
castle | het kasteel | Het kasteel heeft dikke muren.
fort | het fort | Het oude fort is nu een museum.
cannon | het kanon | Het kanon is heel oud.
medal | de medaille | Hij won een medaille.
parade | de parade; het defilé | We keken naar de parade.
veteran | de veteraan | Mijn opa is veteraan.
medic | de hospik | De hospik hielp hem.
first aid kit | de verbanddoos; de EHBO-doos | Waar is de EHBO-doos?
bandage | het verband | Doe er een verband om.
camouflage | de camouflage | De soldaten dragen camouflage.
hide | zich verstoppen | Verstop je achter de muur.
watch | de wacht | Het is mijn beurt om de wacht te houden.
border | de grens | Soldaten bewaken de grens.
island | het eiland | Kinmen is een eiland.
coast | de kust | Schepen varen langs de kust.
patrol | patrouilleren | Ze patrouilleren 's nachts.
rescue | redden | Het leger hielp na de overstroming mensen te redden.
disaster | de ramp | Soldaten helpen na een ramp.
sandbag | de zandzak | Ze stapelden zandzakken op.
serve | dienen | Hij zal een jaar dienen.
join | gaan bij; zich aansluiten bij | Ze wil bij de luchtmacht.
homesick | heimwee hebben | Ik had heimwee in het leger.
letter | de brief | Schrijf me een brief.
visit | op bezoek komen | Familie mag op zondag op bezoek komen.
haircut | het kapsel; de knipbeurt | Nieuwe soldaten krijgen kort haar.
strong | sterk | Training maakt je sterk.
tired | moe | Ik ben zo moe na de training.
military exercise | de militaire oefening | De militaire oefening duurt vijf dagen.
practice | de oefening | Dit is maar een oefening.
pretend | doen alsof | Soldaten doen alsof de vijand eraan komt.
real | echt | Is het echt of een oefening?
smoke | de rook | Er steeg rook op boven het strand.
explosion | de explosie | We hoorden een explosie in de verte.
boom | boem | Boem! Hoorde je dat?
detour | de omleiding | Neem een omleiding rond de afgesloten weg.
alert | de waarschuwing; het alarm | Mijn telefoon kreeg een waarschuwing.
calm | kalm | Blijf kalm.
go inside | naar binnen gaan | Ga nu naar binnen.
sky | de lucht | Straaljagers vlogen door de lucht.
beach | het strand | Tanks reden het strand op.
reporter | de verslaggever | Een verslaggever filmde de oefening.
schedule | het schema | Het oefenschema is op het nieuws.
noise | het lawaai | Sorry voor het lawaai.
flash | de lichtflits | We zagen een lichtflits in de lucht.
worry | zich zorgen maken | Maak je geen zorgen, het is een oefening.
ready | klaar | Ben je klaar?
open day | de open dag | De basis heeft een open dag.
EDC | EDC (wat je dagelijks bij je draagt) | EDC betekent "everyday carry": wat je elke dag bij je hebt.
everyday carry | de dagelijkse uitrusting | Mijn dagelijkse uitrusting past in één klein etui.
go bag | de noodtas; de vluchttas | Zet een noodtas bij de voordeur.
flashlight | de zaklamp | Ik heb altijd een kleine zaklamp bij me.
whistle | het fluitje | Een fluitje kan reddingswerkers helpen je te vinden.
power bank | de powerbank | Houd je powerbank opgeladen.
cash | het contant geld | Neem wat contant geld mee. Pinapparaten werken misschien niet bij een stroomstoring.
ID card | de identiteitskaart | Heb altijd je identiteitskaart bij je.
health insurance card | de zorgpas | Stop je zorgpas in je noodtas.
bottled water | het flessenwater | Bewaar flessenwater in huis.
canned food | het blikvoer | Blikvoer is jarenlang houdbaar.
energy bar | de energiereep | Pak een paar energierepen in.
spare batteries | de reservebatterijen | Vergeet de reservebatterijen niet.
mask | het mondkapje | Pak een paar mondkapjes in.
work gloves | de werkhandschoenen | Werkhandschoenen beschermen je handen.
raincoat | de regenjas | Een regenjas houdt je droog en warm.
lighter | de aansteker | Een aansteker is klein en handig.
pocket knife | het zakmes | Een zakmes is een klassiek EDC-item.
tape | de tape | Met ducttape repareer je bijna alles.
medicine | de medicijnen | Neem je dagelijkse medicijnen mee.
glasses | de bril | Pak een reservebril in.
phone number | het telefoonnummer | Schrijf belangrijke telefoonnummers op papier.
meeting place | de verzamelplaats | Kies een verzamelplaats voor het gezin.
family plan | het gezinsnoodplan | Maak samen een gezinsnoodplan.
blackout | de stroomstoring | De stroomstoring duurde de hele nacht.
emergency | de noodsituatie | Blijf kalm in een noodsituatie.
`,
  phrases: `
My brother is in the army. | Mijn broer zit in het leger.
When do you go into the army? | Wanneer ga je in dienst?
I go next month. | Ik ga volgende maand.
How long is military service? | Hoe lang duurt de dienstplicht?
It's one year. | Een jaar.
Are you nervous? | Ben je zenuwachtig?
I'm a little scared. | Ik ben een beetje bang.
You'll be fine. | Het komt wel goed.
Good luck in the army! | Succes in het leger!
Take care of yourself. | Pas goed op jezelf.
Which base are you at? | Op welke basis zit je?
Where is your camp? | Waar is je kamp?
My camp is in the south. | Mijn kamp ligt in het zuiden.
We get up at six. | We staan om zes uur op.
We go to bed at ten. | We gaan om tien uur naar bed.
Lights out! | Licht uit!
Wake up, everyone! | Iedereen opstaan!
Line up! | In het gelid!
Stand up straight. | Sta rechtop.
Attention! | Geef acht!
At ease. | Op de plaats rust.
Salute! | Salueren!
Left, right, left, right. | Links, rechts, links, rechts.
Forward, march! | Voorwaarts, mars!
Halt! | Halt!
Turn left! | Linksom!
Turn right! | Rechtsom!
About face! | Rechtsomkeert!
Yes, sir! | Ja, meneer!
Yes, ma'am! | Ja, mevrouw!
Understood. | Begrepen.
Roll call in five minutes. | Appel over vijf minuten.
Here! | Present!
Make your bed. | Maak je bed op.
Fold your blanket neatly. | Vouw je deken netjes op.
Clean your boots. | Poets je laarzen.
Put on your uniform. | Trek je uniform aan.
Wear your helmet. | Zet je helm op.
Hurry up! | Opschieten!
Faster! | Sneller!
Don't be late. | Kom niet te laat.
Do twenty push-ups. | Doe twintig keer opdrukken.
We run every morning. | We rennen elke ochtend.
I'm so tired. | Ik ben zo moe.
My feet hurt. | Mijn voeten doen pijn.
The food is not bad. | Het eten valt mee.
I miss home food. | Ik mis het eten van thuis.
I miss my family. | Ik mis mijn familie.
Can I call home? | Mag ik naar huis bellen?
You can use your phone after dinner. | Na het avondeten mag je je telefoon gebruiken.
When is your next leave? | Wanneer heb je weer verlof?
I have leave this weekend. | Ik heb dit weekend verlof.
I'm coming home on Friday. | Ik kom vrijdag naar huis.
Can we visit you? | Mogen we bij je op bezoek komen?
Visiting hours are on Sunday. | Het bezoekuur is op zondag.
Bring me some snacks. | Neem wat snacks voor me mee.
Write me a letter. | Schrijf me een brief.
I got your letter. | Ik heb je brief gekregen.
I have guard duty tonight. | Ik heb vannacht wachtdienst.
Who goes there? | Wie daar?
Stop right there! | Blijf staan!
Show me your ID. | Laat je identiteitsbewijs zien.
This area is off-limits. | Dit gebied is verboden terrein.
No photos, please. | Geen foto's, alstublieft.
Follow the rules. | Houd je aan de regels.
Listen to your officer. | Luister naar je officier.
Stay with your team. | Blijf bij je team.
Help each other. | Help elkaar.
Are you okay? | Gaat het?
Call the medic! | Roep de hospik!
I need first aid. | Ik heb eerste hulp nodig.
Drink some water. | Drink wat water.
Take a break. | Neem een pauze.
It's very hot today. | Het is erg heet vandaag.
It's raining, but we still train. | Het regent, maar we trainen toch.
Look at that tank! | Kijk naar die tank!
Look at the fighter jets! | Kijk naar de gevechtsvliegtuigen!
The jets are so loud. | De straaljagers maken zoveel lawaai.
The helicopter is landing. | De helikopter landt.
That's a warship. | Dat is een oorlogsschip.
Soldiers help after typhoons. | Soldaten helpen na tyfoons.
The army helped clean up the town. | Het leger hielp de stad op te ruimen.
Thank you for your service. | Bedankt voor uw dienst.
My grandpa was a soldier. | Mijn opa was soldaat.
He served on Kinmen. | Hij diende op Kinmen.
We visited an old fort. | We bezochten een oud fort.
There is a military museum here. | Hier is een militair museum.
We watched a parade. | We keken naar een parade.
War is scary. | Oorlog is eng.
I hope there's never a war. | Ik hoop dat er nooit oorlog komt.
We all want peace. | We willen allemaal vrede.
My last day is next month. | Mijn laatste dag is volgende maand.
Only thirty days left! | Nog maar dertig dagen!
I'm finally out of the army! | Ik ben eindelijk uit dienst!
Welcome home! | Welkom thuis!
You look stronger. | Je ziet er sterker uit.
You got a short haircut. | Je hebt je haar kort laten knippen.
The army taught me a lot. | Het leger heeft me veel geleerd.
I made good friends in the army. | Ik heb in het leger goede vrienden gemaakt.
I'm proud of you. | Ik ben trots op je.
Is this a drill? | Is dit een oefening?
Don't worry, it's only a drill. | Maak je geen zorgen, het is maar een oefening.
Is it real? | Is het echt?
What's that noise? | Wat is dat voor geluid?
The army is practicing today. | Het leger oefent vandaag.
I heard loud booms this morning. | Ik hoorde vanochtend harde knallen.
The jets are flying very low. | De straaljagers vliegen erg laag.
The road is closed today. | De weg is vandaag afgesloten.
We have to take a detour. | We moeten omrijden.
My phone just got an alert. | Mijn telefoon kreeg net een waarschuwing.
Please stay calm. | Blijf alstublieft kalm.
Go inside the nearest building. | Ga het dichtstbijzijnde gebouw binnen.
Follow the police officer's directions. | Volg de aanwijzingen van de politieagent.
The drill ends at two o'clock. | De oefening eindigt om twee uur.
You can go out again after the drill. | Na de oefening mag je weer naar buiten.
Tanks are driving down the street! | Er rijden tanks door de straat!
Let's watch the drill from here. | Laten we de oefening van hieruit bekijken.
Don't fly drones near the drill. | Vlieg geen drones in de buurt van de oefening.
The base has an open day this weekend. | De basis heeft dit weekend een open dag.
Kids can sit in a real tank! | Kinderen mogen in een echte tank zitten!
What's in your EDC? | Wat heb jij elke dag bij je?
I always carry a flashlight and a power bank. | Ik heb altijd een zaklamp en een powerbank bij me.
Do you have a go bag at home? | Heb je thuis een noodtas?
Keep it by the front door. | Zet hem bij de voordeur.
Pack enough water for three days. | Pak genoeg water in voor drie dagen.
Don't forget your medicine. | Vergeet je medicijnen niet.
Bring some cash in small bills. | Neem wat contant geld mee in kleine biljetten.
Put copies of your ID in the bag. | Stop kopieën van je identiteitsbewijs in de tas.
Write down phone numbers on paper. | Schrijf telefoonnummers op papier.
Your phone might die. | Je telefoon kan leeg raken.
Charge your power bank tonight. | Laad vanavond je powerbank op.
Where do we meet if we get separated? | Waar spreken we af als we elkaar kwijtraken?
Let's meet at the school gate. | Laten we bij het schoolhek afspreken.
The power is out. | De stroom is uitgevallen.
Where's the flashlight? | Waar is de zaklamp?
Don't open the fridge too often. | Open de koelkast niet te vaak.
Fill the bathtub with water. | Vul het bad met water.
My phone got an emergency alert. | Mijn telefoon kreeg een noodwaarschuwing.
Is this a drill or real? | Is dit een oefening of echt?
Listen to the radio for news. | Luister naar de radio voor nieuws.
Stay away from the windows. | Blijf uit de buurt van de ramen.
Go to the basement. | Ga naar de kelder.
Help the elderly first. | Help eerst de ouderen.
Check on your neighbors. | Kijk even hoe het met je buren gaat.
Everyone should be ready. | Iedereen moet voorbereid zijn.
Being ready is not being scared. | Voorbereid zijn is niet hetzelfde als bang zijn.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("military", {
  words: `
conscription | de dienstplicht | Taiwan voerde in 2024 de eenjarige dienstplicht opnieuw in.
military service | de militaire dienst | De militaire dienst duurt nu een jaar.
enlist | in dienst gaan | Hij ging na zijn studie in dienst.
draft | oproepen | Hij werd op zijn negentiende opgeroepen.
draft notice | de oproep voor militaire dienst | Mijn oproep voor militaire dienst kwam vandaag.
boot camp | de basisopleiding; het opleidingskamp | Het opleidingskamp was zwaar maar nuttig.
basic training | de basisopleiding | De basisopleiding is zwaar.
recruit | de rekruut | De nieuwe rekruten kwamen maandag aan.
volunteer soldier | de beroepsmilitair | Ze werd beroepsmilitair.
reservist | de reservist | Reservisten trainen om de paar jaar.
reserve training | de reservistentraining | Ik ben opgeroepen voor reservistentraining.
call-up | de oproep | Ik kreeg een oproep.
alternative service | de vervangende dienst | Hij deed vervangende dienst in een ziekenhuis.
discharge | het ontslag uit dienst | Ik zwaai volgende maand af.
rank | de rang | Wat is je rang?
lieutenant | de luitenant | De luitenant leidde het peloton.
colonel | de kolonel | De kolonel inspecteerde de basis.
major | de majoor | De majoor gaf de briefing.
corporal | de korporaal | De korporaal controleerde onze uitrusting.
commander | de commandant | De commandant nam de uiteindelijke beslissing.
platoon | het peloton | Ons peloton telt dertig soldaten.
company | de compagnie | Onze compagnie heeft deze week wachtdienst.
battalion | het bataljon | Het bataljon verplaatste zich naar de kust.
brigade | de brigade | De brigade hield een oefening.
division | de divisie | Hij diende in een pantserdivisie.
unit | de eenheid | Bij welke eenheid zit je?
squad | de groep | Elke groep heeft een leider.
infantry | de infanterie | De infanterie vecht te voet.
artillery | de artillerie | De artillerie vuurde op het doel.
special forces | de speciale eenheden | Speciale eenheden trainen in de bergen.
military police | de marechaussee; de militaire politie | De militaire politie controleerde onze identiteitsbewijzen.
coast guard | de kustwacht | De kustwacht patrouilleert in de Taiwanese wateren.
Ministry of National Defense | het ministerie van Defensie | Het ministerie van Defensie gaf een verklaring uit.
defense budget | het defensiebudget | Het defensiebudget is dit jaar gestegen.
exercise | de oefening | Het leger hield een grote oefening.
Han Kuang exercise | de Han Kuang-oefening | De Han Kuang-oefening wordt elk jaar gehouden.
live-fire | met scherpe munitie | Het was een oefening met scherpe munitie.
air raid drill | de luchtalarmoefening | Tijdens de luchtalarmoefening stond het verkeer stil.
air raid shelter | de schuilkelder | Zoek de dichtstbijzijnde schuilkelder.
siren | de sirene | De sirene ging om half twee af.
evacuate | evacueren | We moesten het gebouw evacueren.
civil defense | de civiele bescherming | Teams van de civiele bescherming helpen burgers.
emergency kit | het noodpakket | Bewaar een noodpakket in huis.
ammunition | de munitie | Munitie wordt op een veilige plek opgeslagen.
bunker | de bunker | We verstopten ons in een bunker.
weapon | het wapen | Maak je wapen schoon.
missile | de raket | De raket raakte het doel.
radar | de radar | De radar ontdekte het vliegtuig.
aircraft carrier | het vliegdekschip | Een vliegdekschip is als een drijvend vliegveld.
destroyer | de torpedobootjager | De torpedobootjager begeleidde het schip.
frigate | het fregat | Taiwanese fregatten patrouilleren in de zeestraat.
drone | de drone | De drone vloog over de basis.
armored vehicle | het pantservoertuig | Er reed een pantservoertuig voorbij.
mine | de mijn | Het schip liep op een mijn.
night vision goggles | de nachtkijker | Met een nachtkijker kunnen soldaten in het donker zien.
bulletproof vest | het kogelwerend vest | Hij droeg een kogelwerend vest.
mission | de missie | De missie was een succes.
operation | de operatie | De operatie begon bij zonsopgang.
strategy | de strategie | Onze strategie is verdediging.
tactics | de tactiek | Ze veranderden hun tactiek.
troops | de troepen | Na de aardbeving werden troepen gestuurd om te helpen.
deploy | inzetten | De troepen werden op de eilanden ingezet.
station | gelegerd zijn | Hij is gelegerd op Penghu.
outlying islands | de buiteneilanden | Hij diende op de buiteneilanden.
front line | de frontlinie | Soldaten aan de frontlinie zijn altijd alert.
retreat | zich terugtrekken | Het leger moest zich terugtrekken.
surrender | zich overgeven | Ze weigerden zich over te geven.
invade | binnenvallen | De vijand probeerde het eiland binnen te vallen.
invasion | de invasie | De oefening simuleert een invasie.
blockade | de blokkade | Een blokkade zou schepen tegenhouden die de haven willen bereiken.
ceasefire | het staakt-het-vuren | Beide kanten stemden in met een staakt-het-vuren.
treaty | het verdrag | Ze ondertekenden een vredesverdrag.
casualty | het slachtoffer | Elk slachtoffer is een tragedie.
wounded | de gewonden | De gewonden werden naar het ziekenhuis gebracht.
prisoner of war | de krijgsgevangene | Hij was krijgsgevangene.
paratrooper | de parachutist | Parachutisten springen uit vliegtuigen.
guard duty | de wachtdienst | Ik heb vannacht wachtdienst.
inspection | de inspectie | We maakten alles schoon voor de inspectie.
discipline | de discipline | Het leger leert je discipline.
obey | gehoorzamen | Soldaten moeten bevelen gehoorzamen.
chain of command | de commandostructuur | Volg de commandostructuur.
headquarters | het hoofdkwartier | Het hoofdkwartier stuurde nieuwe bevelen.
supply | de bevoorrading | De bevoorradingswagens kwamen om twaalf uur aan.
logistics | de logistiek | Goede logistiek houdt een leger in beweging.
canteen | de veldfles | Vul je veldfles voor de mars.
shooting range | de schietbaan | We oefenden op de schietbaan.
marksmanship | de schietvaardigheid | Schietvaardigheid vraagt oefening.
physical fitness test | de conditietest | Ik ben geslaagd voor de conditietest.
oath | de eed | Rekruten leggen een eed af.
military academy | de militaire academie | Ze studeerde aan een militaire academie.
cadet | de cadet | De cadetten marcheerden mee in de parade.
national defense | de landsverdediging | Landsverdediging is ieders taak.
security | de beveiliging | De beveiliging op de basis is streng.
spy | de spion | De spion werd gearresteerd.
intelligence | de inlichtingen | Militaire inlichtingen zijn geheim.
classified | geheim; gerubriceerd | Die informatie is geheim.
cyberattack | de cyberaanval | Een cyberaanval trof overheidswebsites.
disinformation | de desinformatie | Desinformatie kan ook een wapen zijn.
humanitarian aid | de humanitaire hulp | De marine leverde humanitaire hulp.
peacekeeper | de vredeshandhaver | VN-vredeshandhavers beschermen burgers.
joint exercise | de gezamenlijke oefening | De twee marines hielden een gezamenlijke oefening.
annual exercise | de jaarlijkse oefening | Han Kuang is de grootste jaarlijkse oefening van Taiwan.
tabletop exercise | de tafeloefening | De tafeloefening ging vooraf aan de veldoefeningen.
computer-assisted wargame | het computerondersteunde oorlogsspel | Het computerondersteunde oorlogsspel vindt plaats voor de echte oefeningen.
live-fire zone | het schietgebied | Vissersboten moeten het schietgebied mijden.
navigation warning | de scheepvaartwaarschuwing | De marine gaf een scheepvaartwaarschuwing uit.
no-fly zone | de no-flyzone | Tijdens de oefening werd een no-flyzone ingesteld.
urban resilience exercise | de stedelijke weerbaarheidsoefening | De stedelijke weerbaarheidsoefening test de hele stad.
evacuation drill | de ontruimingsoefening | De school hield een ontruimingsoefening.
traffic control | de verkeersregeling | De verkeersregeling begint om half twee 's middags.
red team | het rode team | Het rode team speelde de vijand.
blue team | het blauwe team | Het blauwe team verdedigde het strand.
opposing force | de tegenpartij | De tegenpartij probeerde 's nachts te landen.
simulated attack | de gesimuleerde aanval | De oefening begon met een gesimuleerde aanval.
counter-landing | de landingsafweer | Troepen oefenden landingsafweer.
beach defense | de strandverdediging | De strandverdediging begint bij de waterlijn.
highway landing | de landing op de snelweg | Straaljagers oefenden een landing op de snelweg.
rapid response | de snelle reactie | De oefening testte de snelle reactie.
observe | waarnemen; observeren | Buitenlandse functionarissen kwamen de oefening observeren.
press release | het persbericht | Het ministerie gaf een persbericht uit over de oefening.
scenario | het scenario | Het scenario was een plotselinge blokkade.
debrief | de nabespreking | Na de oefening was er een nabespreking.
lessons learned | de geleerde lessen | Het rapport somde de geleerde lessen op.
decoy | de lokvogel; het nepdoel | Opblaasbare nepdoelen kunnen vijandelijke drones misleiden.
camouflage net | het camouflagenet | Soldaten verborgen de lanceerinrichting onder een camouflagenet.
multitool | de multitool | Een multitool heeft een tang, een mes en schroevendraaiers.
tourniquet | de tourniquet | Leer hoe je een tourniquet gebruikt.
pressure bandage | het drukverband | Leg een drukverband aan om het bloeden te stoppen.
bleeding control | de bloedingscontrole | Bloedingen stelpen redt levens.
crank radio | de slingerradio | Een slingerradio werkt zonder batterijen.
emergency blanket | de reddingsdeken | Een reddingsdeken weegt bijna niets.
water purification tablets | de waterzuiveringstabletten | Pak wat waterzuiveringstabletten in.
72-hour kit | het 72-uurspakket | Stel voor iedereen een 72-uurspakket samen.
non-perishable food | het houdbare voedsel | Sla houdbaar voedsel in.
rotate | rouleren; vervangen | Vervang je voorraad voedsel elke zes maanden.
expiration date | de houdbaarheidsdatum | Controleer de houdbaarheidsdatum op je water.
copies of documents | de kopieën van documenten | Bewaar kopieën van documenten in een waterdichte zak.
waterproof bag | de waterdichte zak | Stop je telefoon in een waterdichte zak.
headlamp | de hoofdlamp | Met een hoofdlamp heb je je handen vrij.
paper map | de papieren kaart | GPS kan uitvallen, dus neem een papieren kaart mee.
landline | de vaste lijn | Vaste lijnen werken misschien nog als mobiele netwerken uitvallen.
cell network | het mobiele netwerk | Het mobiele netwerk viel uit.
communication plan | het communicatieplan | Elk gezin heeft een communicatieplan nodig.
out-of-town contact | de contactpersoon buiten de stad | Kies een contactpersoon buiten de stad.
air raid alert | het luchtalarm | Ga naar een schuilplaats als je het luchtalarm hoort.
shelter sign | het schuilplaatsbord | Zoek het schuilplaatsbord op het gebouw.
underground parking | de ondergrondse parkeergarage | Veel schuilplaatsen zijn ondergrondse parkeergarages.
basement | de kelder | Ga naar de kelder.
MRT station | het metrostation | Sommige metrostations kunnen als schuilplaats dienen.
shelter in place | binnen blijven en schuilen | Als je geen schuilplaats kunt bereiken, schuil dan waar je bent.
interior room | de binnenkamer | Blijf in een binnenkamer, uit de buurt van ramen.
debris | het puin; de brokstukken | Rondvliegende brokstukken kunnen je verwonden.
fuel tank | de brandstoftank | Houd je brandstoftank minstens halfvol.
generator | de generator; het aggregaat | Laat nooit binnenshuis een aggregaat draaien.
misinformation | de onjuiste informatie | Deel geen onjuiste informatie tijdens een crisis.
official sources | de officiële bronnen | Haal je nieuws uit officiële bronnen.
bite the bullet | door de zure appel heen bijten | Ik bijt door de zure appel heen en doe het.
hold the fort | de boel draaiende houden | Kun jij de boel draaiende houden terwijl ik weg ben?
in the trenches | in de frontlinie staan | Leraren staan in de frontlinie.
call the shots | de lakens uitdelen | De coach deelt de lakens uit.
the front line | de frontlinie | Verpleegkundigen staan in de frontlinie.
rank and file | het gewone volk; de achterban | De achterban steunt het plan.
under fire | onder vuur liggen | De minister ligt onder vuur.
stick to your guns | voet bij stuk houden | Houd voet bij stuk.
on the warpath | op oorlogspad | De baas is op oorlogspad.
battle-ready | strijdklaar | Het team is strijdklaar.
close ranks | de gelederen sluiten | De partij zal de gelederen sluiten.
a call to arms | een oproep tot actie | Dit is een oproep tot actie.
pull rank | je rang laten gelden | Laat je rang niet tegenover mij gelden.
lock and load | laden en klaarmaken | Laden en klaarmaken, iedereen!
stand down | de paraatheid opheffen; zich terugtrekken | De troepen kregen het bevel zich terug te trekken.
watch your six | op je rug letten | Blijf dichtbij en let op je rug.
`,
  phrases: `
I got my draft notice. | Ik heb mijn oproep voor militaire dienst gekregen.
When do you report for duty? | Wanneer moet je je melden?
I report to boot camp on Monday. | Ik meld me maandag bij het opleidingskamp.
Did you serve? | Heb jij in dienst gezeten?
I did one year of military service. | Ik heb een jaar militaire dienst gedaan.
I did alternative service instead. | Ik heb in plaats daarvan vervangende dienst gedaan.
I was exempt for medical reasons. | Ik was om medische redenen vrijgesteld.
Are you a volunteer or a conscript? | Ben je beroepsmilitair of dienstplichtige?
She signed up as a volunteer soldier. | Ze heeft zich aangemeld als beroepsmilitair.
What unit were you in? | Bij welke eenheid zat je?
I was in the infantry. | Ik zat bij de infanterie.
I served in the navy. | Ik diende bij de marine.
I was stationed on Penghu. | Ik was gelegerd op Penghu.
I was posted to an outlying island. | Ik werd op een buiteneiland geplaatst.
Boot camp was tough, but I got through it. | Het opleidingskamp was zwaar, maar ik ben erdoor gekomen.
We had a physical fitness test today. | We hadden vandaag een conditietest.
I failed the run and have to retake it. | Ik zakte voor het hardlopen en moet het overdoen.
We practiced at the shooting range. | We oefenden op de schietbaan.
I hit eight out of ten targets. | Ik raakte acht van de tien doelen.
Keep your finger off the trigger. | Houd je vinger van de trekker.
Always treat a weapon as if it's loaded. | Behandel een wapen altijd alsof het geladen is.
Check your gear before you leave. | Controleer je uitrusting voor je vertrekt.
We have a long march tomorrow. | We hebben morgen een lange mars.
Pack light, but bring enough water. | Pak licht in, maar neem genoeg water mee.
We're going on a field exercise. | We gaan op veldoefening.
We slept in tents for three days. | We sliepen drie dagen in tenten.
The inspection is tomorrow morning. | De inspectie is morgenochtend.
Everything has to be spotless. | Alles moet brandschoon zijn.
Our weekend leave was canceled. | Ons weekendverlof is geschrapt.
We're on standby this week. | We staan deze week stand-by.
I'm on night duty. | Ik heb nachtdienst.
Report back to base by 9 p.m. | Meld je om negen uur 's avonds terug op de basis.
Don't break the chain of command. | Ga niet buiten de commandostructuur om.
Orders are orders. | Bevel is bevel.
Request permission to speak. | Verzoek om te mogen spreken.
Permission granted. | Toestemming verleend.
The commander wants to see you. | De commandant wil je spreken.
Our platoon leader is strict but fair. | Onze pelotonscommandant is streng maar rechtvaardig.
The sergeant made us run extra laps. | De sergeant liet ons extra rondjes rennen.
I got promoted to corporal. | Ik ben bevorderd tot korporaal.
How many days until you're discharged? | Hoeveel dagen nog tot je afzwaait?
I got a call-up for reserve training. | Ik ben opgeroepen voor reservistentraining.
My reserve training lasts two weeks. | Mijn reservistentraining duurt twee weken.
Employers must give you leave for reserve training. | Werkgevers moeten je verlof geven voor reservistentraining.
The Han Kuang exercise starts next week. | De Han Kuang-oefening begint volgende week.
Expect road closures during the exercise. | Houd rekening met wegafsluitingen tijdens de oefening.
There's an air raid drill this afternoon. | Vanmiddag is er een luchtalarmoefening.
When the siren sounds, go indoors. | Ga naar binnen als de sirene klinkt.
Where is the nearest air raid shelter? | Waar is de dichtstbijzijnde schuilkelder?
Look for the shelter sign on the building. | Zoek het schuilplaatsbord op het gebouw.
Pull over and turn off your engine. | Stop aan de kant en zet je motor uit.
Stay away from windows. | Blijf uit de buurt van ramen.
Keep an emergency kit ready. | Houd een noodpakket klaar.
Pack water, food, a flashlight and medicine. | Pak water, eten, een zaklamp en medicijnen in.
Know your evacuation route. | Ken je evacuatieroute.
Follow official news, not rumors. | Volg het officiële nieuws, geen geruchten.
Check the facts before you share. | Controleer de feiten voordat je iets deelt.
Civil defense volunteers are needed. | Er zijn vrijwilligers nodig voor de civiele bescherming.
I took a first aid course. | Ik heb een EHBO-cursus gevolgd.
Learn how to stop bleeding. | Leer hoe je een bloeding stopt.
The army helped after the earthquake. | Het leger hielp na de aardbeving.
Troops were sent to the disaster area. | Er werden troepen naar het rampgebied gestuurd.
The navy delivered supplies to the island. | De marine bracht voorraden naar het eiland.
Coast guard ships patrol around the clock. | Kustwachtschepen patrouilleren de klok rond.
Military aircraft were spotted near Taiwan. | Er werden militaire vliegtuigen gezien bij Taiwan.
Our jets took off to monitor them. | Onze straaljagers stegen op om ze in de gaten te houden.
The defense ministry released a statement. | Het ministerie van Defensie gaf een verklaring uit.
The defense budget is up this year. | Het defensiebudget is dit jaar hoger.
They're buying new missiles and drones. | Ze kopen nieuwe raketten en drones.
Taiwan builds its own drones now. | Taiwan bouwt nu zijn eigen drones.
The new submarine is still being tested. | De nieuwe onderzeeër wordt nog getest.
Our military is moving to smaller, mobile units. | Onze krijgsmacht stapt over op kleinere, mobiele eenheden.
Training needs to be more realistic. | De training moet realistischer worden.
Recruitment has become harder. | Werven is moeilijker geworden.
The military raised pay for volunteers. | De krijgsmacht heeft het loon van beroepsmilitairen verhoogd.
She wants to go to a military academy. | Ze wil naar een militaire academie.
Military academy students get free tuition. | Studenten aan de militaire academie betalen geen collegegeld.
He's a career officer. | Hij is beroepsofficier.
After twenty years, he retired from the army. | Na twintig jaar ging hij met pensioen uit het leger.
Veterans get special benefits. | Veteranen krijgen speciale voorzieningen.
Spies were caught leaking secrets. | Spionnen werden betrapt op het lekken van geheimen.
That information is classified. | Die informatie is geheim.
Don't post photos of military bases online. | Zet geen foto's van militaire bases online.
Cyberattacks happen every day. | Cyberaanvallen gebeuren elke dag.
Disinformation spreads quickly online. | Desinformatie verspreidt zich snel online.
Both sides agreed to a ceasefire. | Beide kanten stemden in met een staakt-het-vuren.
Peace talks broke down. | De vredesbesprekingen liepen vast.
The war has lasted more than a year. | De oorlog duurt al meer dan een jaar.
Many civilians fled the fighting. | Veel burgers sloegen op de vlucht voor de gevechten.
Aid is reaching the refugees. | De hulp bereikt de vluchtelingen.
UN peacekeepers are on the ground. | VN-vredeshandhavers zijn ter plaatse.
The enemy is retreating. | De vijand trekt zich terug.
They refused to surrender. | Ze weigerden zich over te geven.
The island was under blockade. | Het eiland was geblokkeerd.
History shows that war is costly for everyone. | De geschiedenis laat zien dat oorlog iedereen duur komt te staan.
Freedom isn't free. | Vrijheid is niet gratis.
Everyone has a role in national defense. | Iedereen heeft een rol in de landsverdediging.
Being prepared doesn't mean wanting war. | Voorbereid zijn betekent niet dat je oorlog wilt.
Learn the sound of the air raid siren. | Leer het geluid van het luchtalarm kennen.
Know where your family will meet in an emergency. | Weet waar je gezin elkaar in een noodgeval treft.
When is this year's Han Kuang exercise? | Wanneer is de Han Kuang-oefening van dit jaar?
It usually takes place in summer. | Die vindt meestal in de zomer plaats.
The computer-assisted wargame comes first. | Eerst komt het computerondersteunde oorlogsspel.
Then come the live drills. | Daarna volgen de echte oefeningen.
The navy issued a navigation warning. | De marine gaf een scheepvaartwaarschuwing uit.
Fishing boats must stay out of the area. | Vissersboten moeten uit het gebied wegblijven.
Some flights were rerouted. | Sommige vluchten werden omgeleid.
Traffic control starts at 1:30 p.m. | De verkeersregeling begint om half twee 's middags.
Cars must pull over during the drill. | Auto's moeten tijdens de oefening aan de kant gaan staan.
Shops will close for thirty minutes. | Winkels gaan dertig minuten dicht.
Everyone should take shelter indoors. | Iedereen moet binnen schuilen.
The metro station serves as a shelter. | Het metrostation dient als schuilplaats.
This year's drill tests the whole city. | De oefening van dit jaar test de hele stad.
Hospitals practiced handling mass casualties. | Ziekenhuizen oefenden met grote aantallen slachtoffers.
Fighter jets landed on a highway. | Gevechtsvliegtuigen landden op een snelweg.
The highway was closed for the landing drill. | De snelweg was afgesloten voor de landingsoefening.
Troops practiced defending the beach. | Troepen oefenden het verdedigen van het strand.
The red team played the enemy. | Het rode team speelde de vijand.
The opposing force landed at night. | De tegenpartij landde 's nachts.
The scenario was a surprise attack. | Het scenario was een verrassingsaanval.
They practiced moving missiles at night. | Ze oefenden het 's nachts verplaatsen van raketten.
Reservists joined the exercise this year. | Dit jaar deden reservisten mee aan de oefening.
Foreign observers watched the drill. | Buitenlandse waarnemers keken naar de oefening.
The drill exposed some problems. | De oefening bracht enkele problemen aan het licht.
Communication broke down during the drill. | Tijdens de oefening viel de communicatie uit.
That's why we practice. | Daarom oefenen we.
Better to make mistakes in a drill than in a real war. | Beter fouten maken in een oefening dan in een echte oorlog.
The two navies held a joint exercise. | De twee marines hielden een gezamenlijke oefening.
Was anyone hurt during the drill? | Is er iemand gewond geraakt tijdens de oefening?
The drill went smoothly. | De oefening verliep soepel.
A good EDC kit is small enough to carry every day. | Een goede EDC-set is klein genoeg om elke dag mee te nemen.
I keep a multitool, a whistle and a small flashlight on my keychain. | Aan mijn sleutelbos hangen een multitool, een fluitje en een kleine zaklamp.
Build a 72-hour kit for every family member. | Stel voor elk gezinslid een 72-uurspakket samen.
Store at least three liters of water per person per day. | Sla minstens drie liter water per persoon per dag op.
Choose non-perishable food that doesn't need cooking. | Kies houdbaar voedsel dat niet gekookt hoeft te worden.
Rotate your stored food every six months. | Vervang je voedselvoorraad elke zes maanden.
Check the expiration dates twice a year. | Controleer twee keer per jaar de houdbaarheidsdata.
Keep copies of documents in a waterproof bag. | Bewaar kopieën van documenten in een waterdichte zak.
A crank radio works even when the batteries die. | Een slingerradio werkt ook als de batterijen leeg zijn.
An emergency blanket can prevent hypothermia. | Een reddingsdeken kan onderkoeling voorkomen.
Learn how to use a tourniquet before you need one. | Leer een tourniquet gebruiken voordat je er een nodig hebt.
Press hard on the wound to stop the bleeding. | Druk hard op de wond om het bloeden te stoppen.
Make a communication plan with your family. | Maak met je gezin een communicatieplan.
Text instead of calling. Texts get through more easily. | Stuur een sms in plaats van te bellen. Berichten komen makkelijker door.
Pick an out-of-town contact everyone can reach. | Kies een contactpersoon buiten de stad die iedereen kan bereiken.
When the air raid alert sounds, go to the nearest shelter. | Ga naar de dichtstbijzijnde schuilplaats als het luchtalarm klinkt.
Look for the shelter sign on buildings. | Zoek het schuilplaatsbord op gebouwen.
You can find nearby shelters with an app. | Met een app kun je schuilplaatsen in de buurt vinden.
Many underground parking lots and MRT stations are shelters. | Veel ondergrondse parkeergarages en metrostations zijn schuilplaatsen.
If you can't get to a shelter, stay in an interior room. | Als je geen schuilplaats kunt bereiken, blijf dan in een binnenkamer.
Keep your fuel tank at least half full. | Houd je brandstoftank minstens halfvol.
Never run a generator indoors. | Laat nooit binnenshuis een aggregaat draaien.
Don't believe everything you see online. | Geloof niet alles wat je online ziet.
Get your news from official sources. | Haal je nieuws uit officiële bronnen.
Don't forward rumors. | Stuur geen geruchten door.
GPS may fail, so carry a paper map. | GPS kan uitvallen, dus neem een papieren kaart mee.
Do you know where the water shutoff is? | Weet je waar de hoofdkraan zit?
Learn basic first aid and CPR. | Leer basis-EHBO en reanimatie.
Take a first aid course with your family. | Volg samen met je gezin een EHBO-cursus.
Preparing is a habit, not a one-time task. | Voorbereiden is een gewoonte, geen eenmalige taak.
`,
});

// ---------- 高級 Advanced ----------
addDutch("military", {
  words: `
deterrence | de afschrikking | Afschrikking is bedoeld om oorlog te voorkomen, niet om hem te winnen.
asymmetric warfare | de asymmetrische oorlogvoering | Taiwan richt zich op asymmetrische oorlogvoering.
porcupine strategy | de stekelvarkenstrategie | De stekelvarkenstrategie maakt een invasie te kostbaar.
anti-ship missile | de antischeepsraket | Mobiele antischeepsraketten zijn moeilijk te treffen.
air defense | de luchtverdediging | Gelaagde luchtverdediging beschermt de steden.
missile defense | de raketverdediging | Geen enkele raketverdediging kan alles tegenhouden.
surface-to-air missile | de grond-luchtraket | Een batterij grond-luchtraketten bewaakt het vliegveld.
hypersonic | hypersonisch | Hypersonische wapens zijn moeilijk te onderscheppen.
intercept | onderscheppen | Het systeem kan inkomende raketten onderscheppen.
ballistic missile | de ballistische raket | Een ballistische raket volgt een boog door de ruimte.
cruise missile | de kruisraket | Een kruisraket vliegt laag om radar te ontwijken.
precision strike | de precisieaanval | Het vermogen tot precisieaanvallen beperkt nevenschade.
amphibious assault | de amfibische aanval | Een amfibische aanval is een van de moeilijkste operaties.
landing craft | het landingsvaartuig | Landingsvaartuigen zijn kwetsbaar bij het naderen van de kust.
littoral | het kustgebied; littoraal | Littorale gevechten vinden dicht bij de kust plaats.
area denial | de gebiedsontzegging | Gebiedsontzegging houdt vijandelijke troepen op afstand.
gray-zone tactics | de grijzezonetactieken | Grijzezonetactieken blijven onder de drempel van oorlog.
coercion | de dwang | Militaire dwang is bedoeld om te intimideren.
escalation | de escalatie | Beide kanten willen escalatie vermijden.
de-escalation | de de-escalatie | Diplomaten drongen aan op de-escalatie.
median line | de middellijn | Vliegtuigen staken opnieuw de middellijn over.
Taiwan Strait | de Straat van Taiwan | De spanningen in de Straat van Taiwan namen toe.
air defense identification zone | de luchtverdedigingsidentificatiezone | Straaljagers kwamen de luchtverdedigingsidentificatiezone van Taiwan binnen.
incursion | de inval; de schending | Schendingen door militaire vliegtuigen worden dagelijks gemeld.
sortie | de vlucht; de uitval | De luchtmacht voerde tientallen vluchten uit.
scramble | met spoed laten opstijgen | Straaljagers stegen met spoed op om de bommenwerpers te volgen.
reconnaissance | de verkenning | Een verkenningsdrone bracht de kustlijn in kaart.
surveillance | de bewaking | Maritieme bewaking volgt elk schip.
early warning | de vroegtijdige waarschuwing | Radar voor vroegtijdige waarschuwing levert kostbare minuten op.
command and control | de commandovoering | De commandovoering moet de eerste aanval overleven.
interoperability | de interoperabiliteit | Bondgenoten trainen samen om de interoperabiliteit te verbeteren.
joint operations | de gezamenlijke operaties | Gezamenlijke operaties combineren land-, zee- en luchtstrijdkrachten.
combined arms | de verbonden wapens | Bij verbonden wapens werken infanterie, pantser en artillerie samen.
mobilization | de mobilisatie | De mobilisatie van reservisten vraagt een zorgvuldige planning.
all-out defense | de totale verdediging | Totale verdediging betrekt zowel burgers als soldaten.
whole-of-society resilience | de weerbaarheid van de hele samenleving | De weerbaarheid van de hele samenleving bereidt mensen voor op rampen en oorlog.
resilience | de weerbaarheid | Weerbaarheid is een vorm van afschrikking.
critical infrastructure | de vitale infrastructuur | Elektriciteitsnetten zijn vitale infrastructuur.
undersea cable | de onderzeese kabel | Een doorgesneden onderzeese kabel kan een eiland isoleren.
energy security | de energiezekerheid | Energiezekerheid is belangrijk voor een eiland dat de meeste brandstof importeert.
stockpile | de voorraad | De regering houdt een voorraad brandstof en voedsel aan.
arms sale | de wapenverkoop | De VS keurde een nieuwe wapenverkoop goed.
arms race | de wapenwedloop | Een wapenwedloop maakt iedereen minder veilig.
arms control | de wapenbeheersing | Verdragen over wapenbeheersing beperken kernwapens.
nonproliferation | de non-proliferatie | Het non-proliferatieverdrag beperkt de verspreiding van kernwapens.
nuclear deterrent | het nucleaire afschrikmiddel | Een nucleair afschrikmiddel is bedoeld om nooit te worden gebruikt.
mutually assured destruction | de wederzijds verzekerde vernietiging | Wederzijds verzekerde vernietiging hield de Koude Oorlog koud.
alliance | het bondgenootschap | De NAVO is het grootste militaire bondgenootschap.
collective defense | de collectieve verdediging | De NAVO is gebouwd op collectieve verdediging.
security guarantee | de veiligheidsgarantie | Sommige landen vertrouwen op een veiligheidsgarantie van een bondgenoot.
strategic ambiguity | de strategische ambiguïteit | Strategische ambiguïteit laat de reactie bewust onduidelijk.
Taiwan Relations Act | de Taiwan Relations Act | De Taiwan Relations Act werd in 1979 aangenomen.
status quo | de status quo | De meeste mensen willen de status quo behouden.
first island chain | de eerste eilandenketen | Taiwan ligt midden in de eerste eilandenketen.
sovereignty | de soevereiniteit | Soevereiniteit vormt de kern van het geschil.
territorial waters | de territoriale wateren | Territoriale wateren reiken tot 12 zeemijl uit de kust.
exclusive economic zone | de exclusieve economische zone | Vissersboten voeren de exclusieve economische zone binnen.
freedom of navigation | de vrijheid van navigatie | Marines varen door de zeestraat om de vrijheid van navigatie te bevestigen.
geopolitics | de geopolitiek | Geopolitiek bepaalt toeleveringsketens.
hybrid warfare | de hybride oorlogvoering | Hybride oorlogvoering combineert militaire, economische en informatiedruk.
cognitive warfare | de cognitieve oorlogvoering | Cognitieve oorlogvoering richt zich op wat mensen geloven.
information warfare | de informatieoorlog | Informatieoorlogvoering zaait online verwarring.
electronic warfare | de elektronische oorlogvoering | Elektronische oorlogvoering kan radar verblinden.
jamming | het storen | Het storen van GPS verstoorde de navigatie.
cyber defense | de cyberverdediging | Cyberverdediging is nu een eigen krijgsmachtonderdeel.
unmanned systems | de onbemande systemen | Onbemande systemen veranderen de oorlogvoering op zee.
loitering munition | de rondhangende munitie; de kamikazedrone | Een kamikazedrone cirkelt rond tot hij een doel vindt.
swarm | de zwerm | Een dronezwerm kan de verdediging overweldigen.
autonomous weapon | het autonome wapen | Wie is verantwoordelijk als een autonoom wapen een fout maakt?
kill chain | de aanvalsketen | Het doorbreken van de aanvalsketen van de vijand beschermt je troepen.
situational awareness | het situationele bewustzijn | Situationeel bewustzijn hangt af van gedeelde gegevens.
fog of war | de mist van de oorlog | De mist van de oorlog maakt elke beslissing onzeker.
attrition | de uitputting | Een uitputtingsoorlog put beide kanten uit.
sustainment | de instandhouding | Instandhouding bepaalt hoe lang troepen kunnen vechten.
force posture | de krijgsmachtopstelling | De nieuwe opstelling plaatst meer eenheden op de eilanden.
readiness | de gereedheid | De gereedheid daalt als materieel niet wordt onderhouden.
procurement | de aanschaf; de verwerving | Defensieaanschaffingen kunnen jaren duren.
indigenous submarine | de zelfgebouwde onderzeeër | Taiwan liet in 2023 zijn eerste zelfgebouwde onderzeeër te water.
defense industry | de defensie-industrie | De defensie-industrie schept hightechbanen.
dual-use | voor tweeërlei gebruik | Drones zijn een klassiek voorbeeld van technologie voor tweeërlei gebruik.
export controls | de exportcontroles | Exportcontroles beperken de verkoop van geavanceerde chips.
sanctions | de sancties | Na de invasie werden sancties opgelegd.
quarantine | de quarantaine | Een quarantaine van het eiland zou het internationaal recht op de proef stellen.
wargame | het oorlogsspel | Analisten speelden een oorlogsspel van een conflict in de Straat van Taiwan.
contingency | de noodsituatie; het scenario | Voor elk scenario is een plan nodig.
rules of engagement | de geweldsinstructie | De geweldsinstructie bepaalt wanneer soldaten mogen vuren.
proportionality | de proportionaliteit | Proportionaliteit beperkt het gebruik van geweld.
Geneva Conventions | de Verdragen van Genève | De Verdragen van Genève beschermen gevangenen en burgers.
war crime | de oorlogsmisdaad | Ziekenhuizen aanvallen is een oorlogsmisdaad.
conscientious objector | de gewetensbezwaarde | Een gewetensbezwaarde mag in plaats daarvan vervangende dienst doen.
civilian control | het civiele gezag | Civiel gezag over de krijgsmacht is essentieel in een democratie.
martial law | de staat van beleg | Taiwan hief in 1987 de staat van beleg op.
Battle of Guningtou | de Slag bij Guningtou | De Slag bij Guningtou werd in 1949 op Kinmen uitgevochten.
Second Taiwan Strait Crisis | de Tweede Crisis in de Straat van Taiwan | De Tweede Crisis in de Straat van Taiwan begon in 1958.
Third Taiwan Strait Crisis | de Derde Crisis in de Straat van Taiwan | De Derde Crisis in de Straat van Taiwan vond plaats in 1995 en 1996.
doctrine | de doctrine | De nieuwe doctrine legt de nadruk op mobiliteit en spreiding.
force multiplier | de krachtvermenigvuldiger | Goede training is een krachtvermenigvuldiger.
dispersal | de spreiding | Spreiding maakt troepen moeilijker te vernietigen.
civilian casualties | de burgerslachtoffers | Precisiewapens moeten burgerslachtoffers beperken.
defense spending | de defensie-uitgaven | Veel landen verhogen hun defensie-uitgaven.
encirclement | de omsingeling | De oefeningen simuleerden een omsingeling van het eiland.
Joint Sword | Joint Sword | Joint Sword-2024A volgde op de presidentiële inauguratie.
Strait Thunder | Strait Thunder | Strait Thunder-2025A werd in april 2025 gehouden.
Eastern Theater Command | het Oostelijk Operatiecommando | Het Oostelijk Operatiecommando kondigde de oefeningen aan.
combat readiness patrol | de gevechtsgereedheidspatrouille | Het Volksbevrijdingsleger kondigde een gezamenlijke gevechtsgereedheidspatrouille bij Taiwan aan.
rocket force | de raketstrijdkrachten | De raketstrijdkrachten vuurden raketten af in zee.
show of force | het machtsvertoon | De oefeningen waren een machtsvertoon.
signaling | het signaleren | Militaire oefeningen zijn een vorm van politiek signaleren.
intimidation | de intimidatie | Het doel was intimidatie, geen invasie.
rehearsal | de generale repetitie | Sommige analisten zien de oefeningen als een generale repetitie voor een blokkade.
normalization | de normalisering | De normalisering van oefeningen maakt waarschuwen moeilijker.
warning time | de waarschuwingstijd | Frequente oefeningen kunnen de waarschuwingstijd verkorten.
snap drill | de onaangekondigde oefening | Er werd zonder waarschuwing een oefening afgekondigd.
exclusion zone | de verboden zone | Schepen meden de verboden zone.
unscripted | zonder draaiboek | Han Kuang omvat nu oefeningen zonder draaiboek.
round-the-clock | de klok rond | De oefeningen van 2025 liepen tien dagen de klok rond.
multinational exercise | de multinationale oefening | RIMPAC is een grote multinationale oefening bij Hawaï.
Balikatan | Balikatan | Balikatan is een jaarlijkse Amerikaans-Filipijnse oefening.
freedom of navigation operation | de operatie voor vrijheid van navigatie | Een operatie voor vrijheid van navigatie betwist buitensporige maritieme claims.
transit | de doorvaart | Een Amerikaanse torpedobootjager voer door de Straat van Taiwan.
carrier strike group | de vliegdekschipgroep | Een vliegdekschipgroep sloot zich aan bij de oefening.
anti-submarine warfare | de onderzeebootbestrijding | De oefening richtte zich op onderzeebootbestrijding.
mine countermeasures | de mijnenbestrijding | Mijnenbestrijding is traag en gevaarlijk werk.
force projection | de machtsprojectie | Vliegdekschipgroepen maken machtsprojectie ver van huis mogelijk.
escalation ladder | de escalatieladder | Elke oefening is een stap hoger op de escalatieladder.
after-action review | de evaluatie achteraf | De evaluatie achteraf bracht hiaten in de communicatie aan het licht.
civil defense handbook | het handboek civiele bescherming | De regering publiceerde een handboek civiele bescherming.
continuity of operations | de bedrijfscontinuïteit | Ziekenhuizen hebben plannen voor bedrijfscontinuïteit nodig.
grid failure | de uitval van het stroomnet | Een uitval van het stroomnet kan weken duren.
satellite internet | het satellietinternet | Satellietinternet kan kapotte kabels opvangen.
LNG reserves | de lng-reserves | De lng-reserves van Taiwan zouden dagen meegaan, geen maanden.
food self-sufficiency | de zelfvoorziening in voedsel | De zelfvoorziening in voedsel van Taiwan is maar zo'n 30 procent.
rationing | de rantsoenering | Bij een lange crisis kan rantsoenering beginnen.
hoarding | het hamsteren | Paniekhamsteren maakt de schappen leeg.
panic buying | de paniekaankopen | De paniekaankopen begonnen voor de tyfoon.
trauma kit | de traumakit | Leg een traumakit in je auto.
hemorrhage | de bloeding | Een massale bloeding kan binnen minuten dodelijk zijn.
hemostatic gauze | het hemostatische gaas | Vul de wond op met hemostatisch gaas.
wound packing | het opvullen van wonden | Het opvullen van wonden stopt diepe bloedingen.
chest seal | de borstpleister | Met een borstpleister behandel je een open borstwond.
gray man | de grijze man (niet opvallen) | Probeer in een crisis niet op te vallen.
bug-out bag | de vluchttas | Een vluchttas bevat voorraden voor 72 uur.
bug in | thuis blijven | De meeste experts zeggen thuis te blijven, tenzij je huis onveilig is.
self-reliance | de zelfredzaamheid | Zelfredzaamheid levert tijd op tot er hulp komt.
neighborhood mutual aid | de burenhulp | Burenhulp redt levens na rampen.
village chief | het dorpshoofd | Het dorpshoofd weet wie hulp nodig heeft.
vulnerable groups | de kwetsbare groepen | Kijk hoe het gaat met kwetsbare groepen zoals ouderen.
civil defense volunteer | de vrijwilliger civiele bescherming | Ze werd opgeleid tot vrijwilliger civiele bescherming.
redundancy | de redundantie | Redundantie betekent een reserve hebben voor elk onmisbaar hulpmiddel.
two is one, one is none | twee is één, één is geen | Twee is één, één is geen.
a war of words | een woordenoorlog | Er brak een woordenoorlog uit.
bury the hatchet | de strijdbijl begraven | Laten we de strijdbijl begraven.
the big guns | het zware geschut | Ze brachten het zware geschut in stelling.
a battle royal | een heftige strijd | Het was een heftige strijd.
lose the battle but win the war | de slag verliezen maar de oorlog winnen | We verliezen misschien de slag, maar winnen de oorlog.
a scorched earth policy | een tactiek van de verschroeide aarde | Ze pasten de tactiek van de verschroeide aarde toe.
fall on his sword | de eer aan zichzelf houden | De directeur moest de eer aan zichzelf houden.
a war chest | een oorlogskas | De campagne heeft een oorlogskas van miljoenen.
the fog of war | de mist van de oorlog | In de mist van de oorlog worden fouten gemaakt.
a Pyrrhic victory | een Pyrrusoverwinning | Het was een Pyrrusoverwinning.
cross swords | de degens kruisen | Ze kruisen vaak de degens in vergaderingen.
in the line of fire | in de vuurlinie | Verslaggevers staan in de vuurlinie.
take no prisoners | geen genade kennen | Ze kent geen genade.
a loose cannon | een ongeleid projectiel | Hij is een ongeleid projectiel.
all is fair in love and war | in liefde en oorlog is alles geoorloofd | In liefde en oorlog is alles geoorloofd.
`,
  phrases: `
Deterrence works only if it's credible. | Afschrikking werkt alleen als ze geloofwaardig is.
The aim is to make an attack too costly to try. | Het doel is een aanval te duur te maken om te proberen.
Asymmetric warfare uses many small, cheap systems. | Asymmetrische oorlogvoering gebruikt veel kleine, goedkope systemen.
Mobile launchers are harder to find and destroy. | Mobiele lanceerinrichtingen zijn moeilijker te vinden en te vernietigen.
Sea mines could slow down a landing force. | Zeemijnen kunnen een landingsmacht vertragen.
An amphibious invasion is extremely difficult. | Een amfibische invasie is uiterst moeilijk.
The weather in the strait limits landing windows. | Het weer in de zeestraat beperkt de momenten om te landen.
Only a few beaches are suitable for a landing. | Slechts een paar stranden zijn geschikt voor een landing.
A blockade may be more likely than an invasion. | Een blokkade is misschien waarschijnlijker dan een invasie.
A quarantine could be framed as law enforcement. | Een quarantaine kan worden voorgesteld als rechtshandhaving.
Gray-zone pressure stays just below the threshold of war. | Druk in de grijze zone blijft net onder de drempel van oorlog.
The goal is to wear down the other side over time. | Het doel is de andere kant na verloop van tijd uit te putten.
Daily incursions test our response. | Dagelijkse schendingen testen onze reactie.
Scrambling jets every day is expensive. | Elke dag straaljagers laten opstijgen is duur.
Aircraft crossed the median line again. | Vliegtuigen staken opnieuw de middellijn over.
Coast guard vessels entered restricted waters. | Kustwachtschepen voeren verboden wateren binnen.
Undersea cables to the outlying islands were cut. | Onderzeese kabels naar de buiteneilanden werden doorgesneden.
Was it an accident or sabotage? | Was het een ongeluk of sabotage?
Critical infrastructure must be protected. | Vitale infrastructuur moet beschermd worden.
Taiwan imports most of its energy. | Taiwan importeert het grootste deel van zijn energie.
How long could the island hold out under blockade? | Hoe lang zou het eiland een blokkade kunnen doorstaan?
Energy stockpiles are a strategic issue. | Energievoorraden zijn een strategische kwestie.
Resilience is a form of deterrence. | Weerbaarheid is een vorm van afschrikking.
Whole-of-society resilience means everyone is prepared. | Weerbaarheid van de hele samenleving betekent dat iedereen voorbereid is.
Civil defense can save lives in the first hours. | Civiele bescherming kan in de eerste uren levens redden.
Mobilization plans must be tested, not just written. | Mobilisatieplannen moeten worden getest, niet alleen opgeschreven.
Reserve forces need more realistic training. | Reservetroepen hebben realistischere training nodig.
Conscription alone doesn't guarantee readiness. | Dienstplicht alleen garandeert geen gereedheid.
Training quality matters more than headcount. | De kwaliteit van de training telt meer dan het aantal mensen.
The military is shifting toward dispersed, mobile units. | De krijgsmacht stapt over op verspreide, mobiele eenheden.
Big platforms make big targets. | Grote platforms zijn grote doelwitten.
Fighter jets are useless if the runways are destroyed. | Gevechtsvliegtuigen zijn nutteloos als de startbanen vernietigd zijn.
Survivability should drive procurement. | Overlevingsvermogen moet de aanschaf bepalen.
Drones have changed the modern battlefield. | Drones hebben het moderne slagveld veranderd.
Cheap drones can destroy expensive tanks. | Goedkope drones kunnen dure tanks vernietigen.
Electronic warfare can jam drone signals. | Elektronische oorlogvoering kan dronesignalen storen.
The war in Ukraine offers hard lessons. | De oorlog in Oekraïne biedt harde lessen.
Ammunition production can't keep up with demand. | De munitieproductie kan de vraag niet bijhouden.
Wars are won by logistics, not just firepower. | Oorlogen worden gewonnen met logistiek, niet alleen met vuurkracht.
Command and control must survive the first strike. | De commandovoering moet de eerste aanval overleven.
Decentralized command lets units act on their own. | Gedecentraliseerde commandovoering laat eenheden zelfstandig optreden.
Situational awareness depends on secure communications. | Situationeel bewustzijn hangt af van beveiligde communicatie.
Satellite internet keeps units connected. | Satellietinternet houdt eenheden verbonden.
The fog of war makes every decision uncertain. | De mist van de oorlog maakt elke beslissing onzeker.
Wargames help planners find weak points. | Oorlogsspellen helpen planners zwakke plekken te vinden.
Most wargames show heavy losses on all sides. | De meeste oorlogsspellen laten zware verliezen aan alle kanten zien.
No one wins a war like this. | Niemand wint zo'n oorlog.
Cognitive warfare targets what people believe. | Cognitieve oorlogvoering richt zich op wat mensen geloven.
The aim is to divide society and erode trust. | Het doel is de samenleving te verdelen en het vertrouwen aan te tasten.
Media literacy is part of national security. | Mediawijsheid is onderdeel van de nationale veiligheid.
Fact-checking organizations play an important role. | Factcheckorganisaties spelen een belangrijke rol.
Cyber defense is now a front line of its own. | Cyberverdediging is nu een eigen frontlinie.
The US sells arms to Taiwan under the Taiwan Relations Act. | De VS verkoopt wapens aan Taiwan op grond van de Taiwan Relations Act.
There's a backlog of arms already paid for. | Er is een achterstand van al betaalde wapens.
Delivery delays create capability gaps. | Leveringsvertragingen veroorzaken hiaten in de capaciteit.
Strategic ambiguity is meant to deter both sides. | Strategische ambiguïteit is bedoeld om beide kanten af te schrikken.
Critics say it invites miscalculation. | Critici zeggen dat het tot misrekeningen uitnodigt.
Allies want Taiwan to spend more on defense. | Bondgenoten willen dat Taiwan meer aan defensie uitgeeft.
Defense spending is rising across the region. | De defensie-uitgaven stijgen in de hele regio.
Japan is acquiring a counterstrike capability. | Japan verwerft een vermogen tot tegenaanvallen.
The Philippines has expanded access for US forces. | De Filipijnen hebben Amerikaanse troepen meer toegang gegeven.
Regional tensions affect global supply chains. | Regionale spanningen raken wereldwijde toeleveringsketens.
A conflict would disrupt chip supplies worldwide. | Een conflict zou de chiplevering wereldwijd verstoren.
Shipping insurance rates would spike. | De premies voor scheepvaartverzekeringen zouden omhoogschieten.
Sanctions only work if major economies join in. | Sancties werken alleen als grote economieën meedoen.
Escalation can spiral out of control. | Escalatie kan uit de hand lopen.
Hotlines exist to prevent accidents from becoming wars. | Hotlines bestaan om te voorkomen dat ongelukken uitmonden in oorlogen.
Military-to-military dialogue reduces risk. | Dialoog tussen krijgsmachten vermindert het risico.
Both sides need off-ramps. | Beide kanten hebben een uitweg nodig.
Diplomacy and deterrence go hand in hand. | Diplomatie en afschrikking gaan hand in hand.
Peace through strength is an old idea. | Vrede door kracht is een oud idee.
Nuclear weapons raise the stakes of any conflict. | Kernwapens verhogen de inzet van elk conflict.
Arms control has weakened in recent years. | De wapenbeheersing is de laatste jaren verzwakt.
Autonomous weapons raise serious ethical questions. | Autonome wapens roepen ernstige ethische vragen op.
Who is accountable when an algorithm makes a mistake? | Wie is verantwoordelijk als een algoritme een fout maakt?
Humans must stay in the loop. | Mensen moeten betrokken blijven bij de beslissing.
The laws of war still apply. | Het oorlogsrecht blijft van toepassing.
Targeting civilians is a war crime. | Burgers als doelwit nemen is een oorlogsmisdaad.
Proportionality limits the use of force. | Proportionaliteit beperkt het gebruik van geweld.
Civilian control of the military is a pillar of democracy. | Civiel gezag over de krijgsmacht is een pijler van de democratie.
Taiwan lifted martial law in 1987. | Taiwan hief in 1987 de staat van beleg op.
The military became politically neutral. | De krijgsmacht werd politiek neutraal.
Kinmen was shelled for years during the Cold War. | Kinmen werd tijdens de Koude Oorlog jarenlang beschoten.
Old tunnels and bunkers are tourist sites now. | Oude tunnels en bunkers zijn nu toeristische trekpleisters.
The 1995–96 crisis led to missile tests near Taiwan. | De crisis van 1995-96 leidde tot rakettests bij Taiwan.
The US sent two carrier groups in response. | De VS stuurde als reactie twee vliegdekschipgroepen.
History shapes how each side sees the threat. | De geschiedenis bepaalt hoe elke kant de dreiging ziet.
Defense reform takes political courage. | Defensiehervorming vraagt politieke moed.
Public support is essential for any defense policy. | Publieke steun is essentieel voor elk defensiebeleid.
Polls show most people want to defend their country. | Peilingen laten zien dat de meeste mensen hun land willen verdedigen.
Willingness to fight is hard to measure. | Strijdbereidheid is moeilijk te meten.
A society that is united is hard to defeat. | Een samenleving die eensgezind is, is moeilijk te verslaan.
Preparation reduces panic in a crisis. | Voorbereiding vermindert paniek in een crisis.
Every household should have a plan. | Elk huishouden hoort een plan te hebben.
Deterrence fails quietly, then suddenly. | Afschrikking faalt eerst stilletjes en dan ineens.
The best war is the one never fought. | De beste oorlog is de oorlog die nooit wordt gevoerd.
Preparing for war is the surest way to prevent it. | Je voorbereiden op oorlog is de zekerste manier om hem te voorkomen.
Freedom has to be defended by each generation. | Vrijheid moet door elke generatie verdedigd worden.
Peace is not the absence of threats, but the ability to manage them. | Vrede is niet de afwezigheid van dreigingen, maar het vermogen ermee om te gaan.
Security is built in peacetime, not in a crisis. | Veiligheid bouw je in vredestijd, niet in een crisis.
China announced large-scale drills around Taiwan. | China kondigde grootschalige oefeningen rond Taiwan aan.
The Eastern Theater Command named the drills Strait Thunder. | Het Oostelijk Operatiecommando noemde de oefeningen Strait Thunder.
The drills simulated a blockade of major ports. | De oefeningen simuleerden een blokkade van grote havens.
Coast guard ships practiced boarding and inspection. | Kustwachtschepen oefenden met enteren en inspecteren.
In 2022, missiles were fired over Taiwan. | In 2022 werden raketten over Taiwan heen afgevuurd.
Some missiles landed in Japan's exclusive economic zone. | Sommige raketten kwamen neer in de exclusieve economische zone van Japan.
The drills followed the president's inauguration. | De oefeningen volgden op de inauguratie van de president.
Large-scale drills are becoming routine. | Grootschalige oefeningen worden routine.
Routine drills shorten warning time. | Routineoefeningen verkorten de waarschuwingstijd.
An exercise could turn into an attack with little warning. | Een oefening kan zonder veel waarschuwing omslaan in een aanval.
Intelligence agencies watch for unusual signs. | Inlichtingendiensten letten op ongebruikelijke signalen.
The drills are a form of political signaling. | De oefeningen zijn een vorm van politiek signaleren.
The message is aimed at both Taipei and Washington. | De boodschap is gericht aan zowel Taipei als Washington.
Taiwan responded calmly and monitored the situation. | Taiwan reageerde kalm en hield de situatie in de gaten.
The defense ministry set up a response center. | Het ministerie van Defensie richtte een responscentrum op.
Our ships shadowed their warships. | Onze schepen volgden hun oorlogsschepen op de voet.
Han Kuang now includes unscripted drills. | Han Kuang omvat nu oefeningen zonder draaiboek.
In 2025, Han Kuang ran for ten days, around the clock. | In 2025 duurde Han Kuang tien dagen, de klok rond.
Realistic training reveals real weaknesses. | Realistische training brengt echte zwakke punten aan het licht.
The after-action review matters as much as the drill itself. | De evaluatie achteraf is net zo belangrijk als de oefening zelf.
RIMPAC is held every two years near Hawaii. | RIMPAC wordt elke twee jaar bij Hawaï gehouden.
Taiwan has not been invited to RIMPAC. | Taiwan is niet uitgenodigd voor RIMPAC.
Multinational exercises build trust among allies. | Multinationale oefeningen bouwen vertrouwen op tussen bondgenoten.
Allied navies sail through the strait from time to time. | Geallieerde marines varen af en toe door de zeestraat.
Joint drills send a message of deterrence. | Gezamenlijke oefeningen zenden een boodschap van afschrikking uit.
Exercises are diplomacy by other means. | Oefeningen zijn diplomatie met andere middelen.
Each side watches the other's drills closely. | Elke kant volgt de oefeningen van de ander op de voet.
A miscalculation during a drill could be dangerous. | Een misrekening tijdens een oefening kan gevaarlijk zijn.
Close encounters at sea raise the risk of accidents. | Bijna-aanvaringen op zee vergroten het risico op ongelukken.
Clear communication channels help prevent a crisis. | Duidelijke communicatiekanalen helpen een crisis te voorkomen.
Taiwan's civil defense handbook tells people how to prepare for disasters and military threats. | Het handboek civiele bescherming van Taiwan legt uit hoe je je voorbereidt op rampen en militaire dreigingen.
Whole-of-society resilience means every citizen has a role. | Weerbaarheid van de hele samenleving betekent dat elke burger een rol heeft.
The urban resilience exercise combines air raid drills with disaster response. | De stedelijke weerbaarheidsoefening combineert luchtalarmoefeningen met rampenbestrijding.
An attack on critical infrastructure could cause a grid failure. | Een aanval op vitale infrastructuur kan het stroomnet doen uitvallen.
In 2023, cut undersea cables left Matsu with slow internet for weeks. | In 2023 had Matsu door doorgesneden onderzeese kabels wekenlang traag internet.
Satellite internet can serve as a backup for communications. | Satellietinternet kan dienen als reserve voor communicatie.
Taiwan imports almost all of its energy. | Taiwan importeert bijna al zijn energie.
LNG reserves would run out quickly in a blockade. | Bij een blokkade zouden de lng-reserves snel opraken.
Food self-sufficiency is a national security issue. | Zelfvoorziening in voedsel is een kwestie van nationale veiligheid.
Panic buying makes shortages worse. | Paniekaankopen maken tekorten erger.
Buy a little extra each week instead of hoarding. | Koop elke week een beetje extra in plaats van te hamsteren.
Cognitive warfare aims to make people give up before a fight. | Cognitieve oorlogvoering wil mensen laten opgeven voordat er gevochten wordt.
Calm, informed citizens are hard to manipulate. | Kalme, goed geïnformeerde burgers zijn moeilijk te manipuleren.
Situational awareness is the most important thing you carry. | Situationeel bewustzijn is het belangrijkste wat je bij je draagt.
Massive bleeding can kill in minutes, before an ambulance arrives. | Een massale bloeding kan binnen minuten dodelijk zijn, nog voor er een ambulance is.
Apply a tourniquet high and tight on the limb. | Leg een tourniquet hoog en strak om de ledemaat.
Pack deep wounds with hemostatic gauze. | Vul diepe wonden op met hemostatisch gaas.
A chest seal treats an open chest wound. | Met een borstpleister behandel je een open borstwond.
Keep a trauma kit in your car and at work. | Bewaar een traumakit in je auto en op je werk.
Most experts say to bug in unless your home is unsafe. | De meeste experts zeggen thuis te blijven, tenzij je huis onveilig is.
Your bug-out bag should be light enough to carry for hours. | Je vluchttas moet licht genoeg zijn om urenlang te dragen.
Two is one, one is none. Always have a backup. | Twee is één, één is geen. Zorg altijd voor een reserve.
Redundancy matters most for light, water and communication. | Redundantie is het belangrijkst voor licht, water en communicatie.
Neighborhood mutual aid is faster than any government response. | Burenhulp is sneller dan welke overheidsreactie ook.
The village chief keeps a list of residents who need help. | Het dorpshoofd houdt een lijst bij van bewoners die hulp nodig hebben.
Check on vulnerable groups, such as the elderly and people with disabilities. | Kijk hoe het gaat met kwetsbare groepen, zoals ouderen en mensen met een beperking.
Civil defense volunteers help run shelters and distribute supplies. | Vrijwilligers van de civiele bescherming helpen schuilplaatsen te runnen en voorraden te verdelen.
Businesses need continuity of operations plans. | Bedrijven hebben plannen voor bedrijfscontinuïteit nodig.
Self-reliance buys time until help arrives. | Zelfredzaamheid levert tijd op tot er hulp komt.
Preparation is a form of deterrence. | Voorbereiding is een vorm van afschrikking.
`,
});
