// 荷蘭文對照（Nederlands）：新聞時事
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
addDutch("news", {
  words: `
news | het nieuws | Ik kijk elke avond naar het nieuws.
weather | het weer | Morgen wordt het zonnig weer.
typhoon | de tyfoon | Dit weekend komt er een tyfoon.
happen | gebeuren | Wat is er gebeurd?
fire | de brand | Er was gisteravond brand in het centrum.
earthquake | de aardbeving | Heb je de aardbeving gevoeld?
newspaper | de krant | Mijn opa leest elke ochtend de krant.
radio | de radio | Ik luister in de auto naar de radio.
TV | de tv | Het nieuws is om zeven uur op tv.
rain | regenen | Vanmiddag gaat het regenen.
sunny | zonnig | Het is vandaag zonnig en warm.
hot | heet; warm | Het is vandaag erg heet.
cold | koud | Dit weekend wordt het koud.
wind | de wind | De wind is erg sterk.
storm | de storm | Een zware storm trof de kust.
flood | de overstroming | Door de overstroming werden veel wegen afgesloten.
police | de politie | De politie zoekt de dief.
hospital | het ziekenhuis | Twee mensen gingen naar het ziekenhuis.
hurt | gewond | Niemand raakte gewond.
today | vandaag | Wat is er vandaag in het nieuws?
yesterday | gisteren | Gisteren was er een ongeluk.
tomorrow | morgen | De scholen zijn morgen dicht.
event | het evenement | Het evenement werd afgelast vanwege de regen.
price | de prijs | De prijs van eieren is gestegen.
true | waar | Is dit verhaal waar?
famous | beroemd | Een beroemde zanger komt naar Taipei.
important | belangrijk | Dit is belangrijk nieuws.
temperature | de temperatuur | De temperatuur daalt vannacht.
thief | de dief | De dief stal een fiets.
lost | verdwaald; vermist | De politie vond het vermiste kind.
rescue | redden | Brandweerlieden redden een kat uit een boom.
firefighter | de brandweerman | De brandweerlieden blusten de brand.
announce | aankondigen | De burgemeester kondigt het plan vandaag aan.
warning | de waarschuwing | Er geldt een tyfoonwaarschuwing voor Taipei.
cloudy | bewolkt | Het is vanochtend bewolkt.
windy | winderig | Het is erg winderig vandaag.
snow | sneeuwen | Het heeft gesneeuwd op de berg Hehuan.
thunder | de donder | Ik hoorde vannacht onweer.
lightning | de bliksem | De bliksem sloeg in een boom.
rainbow | de regenboog | Kijk! Een regenboog!
heavy rain | de hevige regen | Door hevige regen werden de wegen afgesloten.
crash | de botsing | Er was een botsing op de snelweg.
help | de hulp | Ze riepen om hulp.
safe | veilig | Iedereen is veilig.
die | sterven; omkomen | Twee mensen kwamen om bij de brand.
win | winnen | Wie gaat de wedstrijd winnen?
game | de wedstrijd | Heb je gisteravond de wedstrijd gezien?
election | de verkiezing | De verkiezing is op zaterdag.
new | nieuw | Er is een nieuwe metrolijn.
open | openen | Vandaag is er een nieuwe bibliotheek geopend.
close | sluiten | De weg gaat om tien uur dicht.
cancel | afzeggen; afgelasten | Het concert werd afgelast.
rise | stijgen | De prijzen blijven stijgen.
fall | dalen | De temperatuur daalt vannacht.
big | groot | Er komt een grote storm aan.
small | klein | Een kleine aardbeving deed Hualien schudden.
people | de mensen | Er waren veel mensen bij de parade.
parade | de parade; de optocht | De optocht begint om twaalf uur.
school | de school | De school is vandaag dicht.
traffic | het verkeer | Het is druk in het verkeer in het centrum.
ambulance | de ambulance | Er was snel een ambulance.
phone | de telefoon | Bekijk het nieuws op je telefoon.
online | online | Ik lees het nieuws online.
photo | de foto | De foto toont de schade.
video | de video | Heb je de video gezien?
story | het verhaal; het bericht | Dit verhaal is triest.
sad | triest; verdrietig | Het is heel triest nieuws.
good news | het goede nieuws | Ik heb goed nieuws!
weather report | het weerbericht | Volgens het weerbericht gaat het regenen.
news app | de nieuwsapp | Ik lees elke ochtend de nieuwsapp.
page | de pagina | Het bericht staat op pagina twee.
front page | de voorpagina | De aardbeving staat op de voorpagina.
picture | de foto; de afbeelding | Kijk naar deze foto van de overstroming.
map | de kaart | De kaart laat zien waar de tyfoon is.
car | de auto | Een auto reed tegen een boom.
accident | het ongeluk | Er was een ongeluk op de snelweg.
bus | de bus | De bus was te laat door de regen.
train | de trein | De trein stopte vanwege de storm.
road | de weg | De weg is afgesloten.
bridge | de brug | De brug werd beschadigd.
city | de stad | De stad ruimt op.
town | het stadje | Het stadje had een feest.
world | de wereld | Dit is nieuws uit de hele wereld.
country | het land | Het land heeft een nieuwe leider.
team | het team | Ons team won de wedstrijd.
player | de speler | De speler brak een record.
singer | de zanger | De zanger komt naar Taipei.
movie star | de filmster | Een filmster bezocht de nachtmarkt.
zoo | de dierentuin | De dierentuin heeft een nieuw olifantje.
baby panda | het pandajong | Er is een pandajong geboren in de dierentuin.
festival | het festival; het feest | Het lantaarnfestival begint vanavond.
money | het geld | Mensen gaven geld om te helpen.
shop | de winkel | Er is een nieuwe winkel in het centrum geopend.
fog | de mist | Dichte mist legde het vliegveld plat.
hail | de hagel | Hagel beschadigde de auto's.
heat | de hitte | De hitte is gevaarlijk voor ouderen.
smoke | de rook | Er kwam zwarte rook uit het gebouw.
danger | het gevaar | Er is gevaar voor aardverschuivingen.
message | het bericht | De regering stuurde een waarschuwingsbericht.
share | delen | Deel geen nieuws dat je niet hebt gecontroleerd.
`,
  phrases: `
Did you hear the news? | Heb je het nieuws gehoord?
What happened? | Wat is er gebeurd?
Schools are closed because of the typhoon. | De scholen zijn dicht vanwege de tyfoon.
Did you see the news? | Heb je het nieuws gezien?
What's in the news today? | Wat is er vandaag in het nieuws?
I read the news every morning. | Ik lees elke ochtend het nieuws.
I watch the news on TV. | Ik kijk naar het nieuws op tv.
I read the news on my phone. | Ik lees het nieuws op mijn telefoon.
There was a big earthquake. | Er was een zware aardbeving.
Is everyone okay? | Is iedereen in orde?
There's a typhoon coming. | Er komt een tyfoon aan.
School is closed tomorrow. | De school is morgen dicht.
Work is cancelled because of the typhoon. | Het werk gaat niet door vanwege de tyfoon.
The weather report says it will rain. | Volgens het weerbericht gaat het regenen.
It will be sunny tomorrow. | Morgen wordt het zonnig.
There was a fire downtown. | Er was brand in het centrum.
There was a car accident. | Er was een auto-ongeluk.
Nobody was hurt. | Niemand raakte gewond.
Two people were hurt. | Twee mensen raakten gewond.
The road is closed. | De weg is afgesloten.
The police are looking for him. | De politie zoekt hem.
The thief was caught. | De dief is gepakt.
That's good news! | Dat is goed nieuws!
That's bad news. | Dat is slecht nieuws.
That's terrible. | Dat is verschrikkelijk.
That's amazing! | Dat is geweldig!
I can't believe it. | Ik kan het niet geloven.
Is it true? | Is het waar?
Where did you hear that? | Waar heb je dat gehoord?
I saw it online. | Ik zag het online.
It's on the front page. | Het staat op de voorpagina.
Here is the newspaper. | Hier is de krant.
I like the sports news. | Ik hou van het sportnieuws.
I read the business news. | Ik lees het economisch nieuws.
The news is on at seven. | Het nieuws begint om zeven uur.
Turn on the news. | Zet het nieuws aan.
When did it happen? | Wanneer is het gebeurd?
Where did it happen? | Waar is het gebeurd?
It happened last night. | Het gebeurde gisteravond.
It happened in Taipei. | Het gebeurde in Taipei.
Prices are going up. | De prijzen stijgen.
Gas prices are high. | De benzineprijzen zijn hoog.
A new store is opening. | Er gaat een nieuwe winkel open.
The new MRT line is open. | De nieuwe metrolijn is open.
The city has a new mayor. | De stad heeft een nieuwe burgemeester.
There is a new president. | Er is een nieuwe president.
The team won the championship. | Het team werd kampioen.
A famous singer is coming to Taiwan. | Een beroemde zanger komt naar Taiwan.
There's a big festival this weekend. | Er is dit weekend een groot festival.
Many people are sick with the flu. | Veel mensen hebben de griep.
Wear a mask. | Draag een mondkapje.
Wash your hands often. | Was vaak je handen.
The air is bad today. | De lucht is vandaag slecht.
Stay inside today. | Blijf vandaag binnen.
It's very hot today. | Het is vandaag erg heet.
Drink lots of water. | Drink veel water.
There's a heat warning. | Er geldt een hittewaarschuwing.
The rain caused flooding. | De regen zorgde voor overstromingen.
Many houses are under water. | Veel huizen staan onder water.
People are helping each other. | Mensen helpen elkaar.
They need help. | Ze hebben hulp nodig.
You can give money to help. | Je kunt geld geven om te helpen.
I saw it on social media. | Ik zag het op sociale media.
This video is everywhere. | Deze video is overal.
Don't believe everything you read. | Geloof niet alles wat je leest.
Is this news real? | Is dit nieuws echt?
I think it's fake. | Ik denk dat het nep is.
Check the facts. | Controleer de feiten.
Let me look it up. | Ik zoek het even op.
The reporter is on TV. | De verslaggever is op tv.
She's a news reporter. | Ze is nieuwsverslaggever.
He works for a newspaper. | Hij werkt voor een krant.
Have you heard? | Heb je het gehoord?
Did you hear about the earthquake? | Heb je over de aardbeving gehoord?
Yes, I felt it too. | Ja, ik heb hem ook gevoeld.
My house shook. | Mijn huis schudde.
I was scared. | Ik was bang.
Breaking news! | Laatste nieuws!
Here's the latest news. | Hier is het laatste nieuws.
Stay safe! | Blijf veilig!
Prices of eggs went up. | De prijzen van eieren zijn gestegen.
There's a strike today. | Er is vandaag een staking.
The trains are not running. | De treinen rijden niet.
The airport is closed. | Het vliegveld is dicht.
Flights are cancelled. | Vluchten zijn geannuleerd.
They found the missing child. | Ze hebben het vermiste kind gevonden.
The family is very happy. | De familie is heel blij.
A baby panda was born at the zoo. | Er is een pandajong geboren in de dierentuin.
What a cute story! | Wat een schattig verhaal!
The story is sad. | Het verhaal is triest.
Read this article. | Lees dit artikel.
This article is interesting. | Dit artikel is interessant.
I share news with my friends. | Ik deel nieuws met mijn vrienden.
I don't watch the news much. | Ik kijk niet veel naar het nieuws.
The news makes me sad. | Het nieuws maakt me verdrietig.
I like good news. | Ik hou van goed nieuws.
Tell me the news. | Vertel me het nieuws.
The bridge is closed today. | De brug is vandaag dicht.
There's a lot of traffic because of the accident. | Het is erg druk op de weg door het ongeluk.
The new museum opens today. | Het nieuwe museum gaat vandaag open.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("news", {
  words: `
headline | de kop; de krantenkop | Het verhaal haalde wereldwijd de krantenkoppen.
according to | volgens | Volgens de politie raakte niemand gewond.
reporter | de verslaggever | Een verslaggever interviewde de burgemeester.
breaking news | het laatste nieuws | Zojuist binnen: laatste nieuws uit Hualien.
source | de bron | Controleer altijd de bron van een bericht.
update | de update | Hier is de laatste update over de storm.
article | het artikel | Ik las een interessant artikel over AI.
journalist | de journalist | Zij is een bekroonde journalist.
interview | het interview | Het interview wordt vanavond uitgezonden.
press conference | de persconferentie | De minister hield een persconferentie.
anchor | de nieuwslezer | De nieuwslezer leest de koppen voor.
editor | de redacteur | De redacteur herschreef de titel.
column | de column | Hij schrijft een wekelijkse column over politiek.
opinion | de mening; het opiniestuk | Dit is een opiniestuk, geen nieuwsbericht.
fake news | het nepnieuws | Deel geen nepnieuws.
viral | viraal | De video ging van de ene op de andere dag viraal.
trending | trending | Wat is er vandaag trending op sociale media?
investigation | het onderzoek | De politie is een onderzoek gestart.
witness | de getuige | Een getuige zag de auto wegscheuren.
suspect | de verdachte | De verdachte werd op het vliegveld gearresteerd.
victim | het slachtoffer | De slachtoffers kregen hulp van de stad.
evacuate | evacueren | Bewoners werd gevraagd te evacueren.
disaster | de ramp | De aardbeving was een verschrikkelijke ramp.
stock market | de aandelenmarkt; de beurs | De beurs daalde vandaag sterk.
statement | de verklaring | Het bedrijf gaf een verklaring uit.
coverage | de berichtgeving | De berichtgeving over de verkiezing was non-stop.
local | lokaal | Ik lees liever lokaal nieuws.
international | internationaal | Het internationale nieuws staat op pagina vijf.
live | live | We schakelen live over naar onze verslaggever.
media | de media | De media richtten zich op het schandaal.
survey | de enquête; het onderzoek | Een nieuw onderzoek laat stijgende prijzen zien.
exclusive | exclusief | De krant publiceerde een exclusief interview.
forecast | de weersverwachting | Volgens de weersverwachting gaat het regenen.
aftershock | de naschok | Er volgden verschillende naschokken op de beving.
landslide | de aardverschuiving | Een aardverschuiving blokkeerde de bergweg.
power outage | de stroomstoring | Een stroomstoring trof het noorden van Taiwan.
heat wave | de hittegolf | De hittegolf brak records.
air quality | de luchtkwaliteit | De luchtkwaliteit is vandaag slecht.
drought | de droogte | De droogte leidde tot waterbeperkingen.
injured | gewond | Drie mensen raakten gewond.
missing | vermist | Twee wandelaars worden nog vermist.
search and rescue | de opsporing en redding | Zoek- en reddingsteams zijn ter plaatse.
emergency | de noodsituatie | Bel 119 in een noodsituatie.
shelter | de opvang; de noodopvang | Gezinnen bleven 's nachts in de noodopvang.
donation | de donatie; de gift | Na de aardbeving stroomden de giften binnen.
arrest | arresteren | De politie arresteerde de verdachte.
scam | de oplichting | Pas op voor telefonische oplichting.
fraud | de fraude | Hij werd aangeklaagd wegens fraude.
court case | de rechtszaak | De rechtszaak duurde twee jaar.
verdict | het vonnis; de uitspraak | De uitspraak werd vandaag bekendgemaakt.
sentence | de straf | Hij kreeg een straf van tien jaar.
demonstration | de demonstratie | Er was een demonstratie buiten het parlement.
strike | de staking | Door de staking bij de luchtvaartmaatschappij werden honderden vluchten geannuleerd.
price hike | de prijsverhoging | In april gaat er een prijsverhoging voor elektriciteit in.
export | de export | De chipexport bereikte een recordhoogte.
GDP | het bbp | Het bbp groeide met drie procent.
recession | de recessie | Experts vrezen een recessie.
census | de volkstelling | Bij de volkstelling wordt elke inwoner geteld.
official | de functionaris | Een functionaris bevestigde het nieuws.
sources say | volgens bronnen | Volgens bronnen is de deal bijna rond.
report | het rapport; het bericht | Het rapport werd vandaag gepubliceerd.
celebrity | de beroemdheid | De beroemdheid ontkende de geruchten.
obituary | het overlijdensbericht; het in memoriam | Het in memoriam beschreef zijn lange carrière.
tsunami | de tsunami | Er werd een tsunamiwaarschuwing afgegeven.
wildfire | de natuurbrand | De natuurbrand woedde wekenlang.
pandemic | de pandemie | De pandemie veranderde hoe we werken.
eyewitness | de ooggetuige | Een ooggetuige filmde de botsing.
footage | de beelden | Beveiligingsbeelden tonen de verdachte.
broadcast | uitzenden | De toespraak werd live uitgezonden.
news alert | de nieuwsmelding | Ik kreeg een nieuwsmelding over de aardbeving.
push notification | de pushmelding | Pushmeldingen onderbreken mijn werk.
podcast | de podcast | Ik luister elke ochtend naar een nieuwspodcast.
newsletter | de nieuwsbrief | Ik heb een abonnement op een dagelijkse nieuwsbrief.
subscription | het abonnement | Mijn krantenabonnement kost 10 dollar per maand.
tabloid | de roddelkrant | Roddelkranten zijn dol op schandalen rond beroemdheden.
gossip | de roddels | Het tijdschrift staat vol roddels.
rumor | het gerucht | Het gerucht bleek onwaar te zijn.
hashtag | de hashtag | De hashtag was de hele dag trending.
influencer | de influencer | Een influencer deelde de video.
comment section | de reacties | Lees nooit de reacties.
public figure | de publieke figuur | Publieke figuren liggen voortdurend onder een vergrootglas.
spokesperson | de woordvoerder | Een woordvoerder van het bedrijf ontkende het bericht.
no comment | geen commentaar | De minister zei "geen commentaar".
official statement | de officiële verklaring | De politie gaf een officiële verklaring uit.
death toll | het dodental | Het dodental is opgelopen tot twintig.
survivor | de overlevende | Reddingswerkers vonden een overlevende onder het puin.
relief effort | de hulpoperatie | De hulpoperatie is op gang gekomen.
aid | de hulp | Er komt hulp aan in het overstroomde gebied.
volunteer | de vrijwilliger | Honderden vrijwilligers hielpen met opruimen.
fundraiser | de inzamelingsactie | De inzamelingsactie bracht een miljoen dollar op.
inflation | de inflatie | De inflatie bereikte het hoogste niveau in twee jaar.
interest rate | de rente | De centrale bank verhoogde de rente.
layoffs | de ontslagen | Het bedrijf kondigde ontslagen aan.
unemployment rate | het werkloosheidscijfer | Het werkloosheidscijfer is vorige maand gedaald.
housing prices | de huizenprijzen | De huizenprijzen blijven stijgen.
recall | de terugroepactie | Het bedrijf kondigde een terugroepactie voor de auto's aan.
outbreak | de uitbraak | Er is griep uitgebroken op de school.
quarantine | in quarantaine gaan | Reizigers moesten een week in quarantaine.
vaccine | het vaccin | Het nieuwe vaccin is goedgekeurd.
cold front | het koufront | Dit weekend komt er een koufront.
hot off the press | vers van de pers | Dit komt vers van de pers.
make headlines | de krantenkoppen halen | Dit verhaal gaat de krantenkoppen halen.
no news is good news | geen nieuws is goed nieuws | Geen nieuws is goed nieuws.
hear it through the grapevine | het van horen zeggen hebben | Heb je het van horen zeggen?
the talk of the town | het gesprek van de dag | Het nieuwe winkelcentrum is het gesprek van de dag.
go viral | viraal gaan | Haar video kan viraal gaan.
straight from the horse's mouth | uit de eerste hand | Ik heb het uit de eerste hand.
spread the word | het doorvertellen | Vertel het alsjeblieft door.
bad news travels fast | slecht nieuws verspreidt zich snel | Slecht nieuws verspreidt zich snel.
in the spotlight | in de schijnwerpers | De burgemeester staat in de schijnwerpers.
a hot topic | een actueel onderwerp | AI is een actueel onderwerp.
stay tuned | blijf kijken; blijf luisteren | Blijf kijken voor meer.
warm front | het warmtefront | Een warmtefront brengt regen en zachtere temperaturen.
cold air | de koude lucht | Koude lucht uit het noorden laat de temperatuur vannacht dalen.
rock-solid evidence | het ijzersterke bewijs | De politie heeft ijzersterk bewijs tegen de verdachte.
rock solid | ijzersterk | Haar alibi is ijzersterk.
get to the bottom of | tot op de bodem uitzoeken | De politie beloofde de aanval tot op de bodem uit te zoeken.
sentiment | het sentiment | Het beleggerssentiment verbeterde na de renteverlaging.
public sentiment | de publieke stemming | De publieke stemming over het bedrijf is veranderd.
consumer sentiment | het consumentenvertrouwen | Het consumentenvertrouwen is verzwakt door stijgende prijzen.
nationalist sentiment | de nationalistische gevoelens | Het grensgeschil wakkerde nationalistische gevoelens aan.
backlash | de tegenreactie | De aankondiging van het bedrijf lokte een publieke tegenreactie uit.
opinion poll | de opiniepeiling | De uitslag van de opiniepeiling verraste iedereen.
shape public opinion | de publieke opinie vormen | De campagne is bedoeld om de publieke opinie te vormen.
the tide of public opinion | het tij van de publieke opinie | Het tij van de publieke opinie begint te keren.
`,
  phrases: `
I read it online, but I'm not sure if it's true. | Ik las het online, maar ik weet niet zeker of het waar is.
It's all over the news. | Het is overal in het nieuws.
Let's fact-check that first. | Laten we dat eerst controleren.
Have you been following the story? | Heb je het verhaal gevolgd?
It's been all over the news. | Het is overal in het nieuws geweest.
It made headlines around the world. | Het haalde wereldwijd de krantenkoppen.
The story broke last night. | Het nieuws kwam gisteravond naar buiten.
According to the report, the company knew about the problem. | Volgens het rapport wist het bedrijf van het probleem.
Sources say the minister will resign. | Volgens bronnen treedt de minister af.
The police have released a statement. | De politie heeft een verklaring uitgegeven.
The government has denied the reports. | De regering heeft de berichten ontkend.
The company declined to comment. | Het bedrijf wilde geen commentaar geven.
An investigation is under way. | Er loopt een onderzoek.
More details are expected later today. | Later vandaag worden meer details verwacht.
The death toll has risen to twelve. | Het dodental is opgelopen tot twaalf.
Rescue teams are searching for survivors. | Reddingsteams zoeken naar overlevenden.
Thousands of people have been evacuated. | Duizenden mensen zijn geëvacueerd.
The typhoon has caused widespread damage. | De tyfoon heeft grote schade aangericht.
Power has been restored to most homes. | De stroom is in de meeste huizen hersteld.
The earthquake measured 6.5 on the Richter scale. | De aardbeving had een kracht van 6,5 op de schaal van Richter.
There's no tsunami warning. | Er is geen tsunamiwaarschuwing.
Experts warn of aftershocks. | Experts waarschuwen voor naschokken.
The suspect was arrested this morning. | De verdachte is vanochtend gearresteerd.
He's been charged with fraud. | Hij is aangeklaagd wegens fraude.
The trial starts next month. | Het proces begint volgende maand.
She was found not guilty. | Ze werd onschuldig bevonden.
He was sentenced to five years in prison. | Hij werd veroordeeld tot vijf jaar gevangenisstraf.
The stock market fell sharply today. | De beurs daalde vandaag sterk.
The central bank raised interest rates. | De centrale bank verhoogde de rente.
Inflation hit a two-year high. | De inflatie bereikte het hoogste niveau in twee jaar.
The company announced record profits. | Het bedrijf maakte recordwinsten bekend.
The company is laying off a thousand workers. | Het bedrijf ontslaat duizend werknemers.
Housing prices continue to rise. | De huizenprijzen blijven stijgen.
The unemployment rate is at its lowest in years. | Het werkloosheidscijfer is het laagst in jaren.
The new policy has sparked a lot of debate. | Het nieuwe beleid heeft veel discussie losgemaakt.
There's been a lot of criticism of the plan. | Er is veel kritiek op het plan.
Public reaction has been mixed. | De reacties van het publiek zijn gemengd.
Many people are angry about the decision. | Veel mensen zijn boos over de beslissing.
The protest drew thousands of people. | Het protest trok duizenden mensen.
The two leaders held talks in Tokyo. | De twee leiders voerden gesprekken in Tokio.
The summit ended with a joint statement. | De top eindigde met een gezamenlijke verklaring.
The ceasefire appears to be holding. | Het staakt-het-vuren lijkt stand te houden.
Aid is finally reaching the area. | De hulp bereikt eindelijk het gebied.
The refugees urgently need food and shelter. | De vluchtelingen hebben dringend voedsel en onderdak nodig.
Scientists have made an important discovery. | Wetenschappers hebben een belangrijke ontdekking gedaan.
A new study shows that coffee may be good for you. | Een nieuw onderzoek laat zien dat koffie misschien goed voor je is.
The study was based on a small sample. | Het onderzoek was gebaseerd op een kleine steekproef.
I'd take that with a grain of salt. | Ik zou dat met een korreltje zout nemen.
That headline is a bit misleading. | Die kop is een beetje misleidend.
It's just clickbait. | Het is gewoon clickbait.
Don't just read the headline. | Lees niet alleen de kop.
I always try to check the source. | Ik probeer altijd de bron te controleren.
That story turned out to be fake. | Dat verhaal bleek nep te zijn.
The video was taken out of context. | De video werd uit zijn verband gerukt.
It's been debunked by fact-checkers. | Factcheckers hebben het ontkracht.
My uncle keeps sharing fake news. | Mijn oom blijft nepnieuws delen.
Which news sources do you trust? | Welke nieuwsbronnen vertrouw jij?
I get most of my news from podcasts. | Ik haal het meeste nieuws uit podcasts.
I subscribe to a few newsletters. | Ik heb een abonnement op een paar nieuwsbrieven.
I hit the paywall again. | Ik stuit weer op de betaalmuur.
Good journalism costs money. | Goede journalistiek kost geld.
I signed up for a digital subscription. | Ik heb een digitaal abonnement genomen.
The news is so depressing these days. | Het nieuws is tegenwoordig zo deprimerend.
I've been avoiding the news lately. | Ik vermijd het nieuws de laatste tijd.
I just read the headlines. | Ik lees alleen de koppen.
I check the news first thing in the morning. | Het eerste wat ik 's ochtends doe is het nieuws checken.
I get news alerts on my phone. | Ik krijg nieuwsmeldingen op mijn telefoon.
The news was trending on social media. | Het nieuws was trending op sociale media.
The hashtag went viral overnight. | De hashtag ging van de ene op de andere dag viraal.
The interview was broadcast live. | Het interview werd live uitgezonden.
The press conference is at three o'clock. | De persconferentie is om drie uur.
The reporter asked a tough question. | De verslaggever stelde een lastige vraag.
He gave a vague answer. | Hij gaf een vaag antwoord.
The anchor read the breaking news. | De nieuwslezer las het laatste nieuws voor.
She's a foreign correspondent in Tokyo. | Ze is buitenlandcorrespondent in Tokio.
The journalist was injured while covering the story. | De journalist raakte gewond tijdens de verslaggeving.
Journalists should be free to report. | Journalisten moeten vrij verslag kunnen doen.
The editorial criticized the government. | Het hoofdredactioneel commentaar bekritiseerde de regering.
I don't agree with this opinion piece. | Ik ben het niet eens met dit opiniestuk.
The paper has a political bias. | De krant is politiek gekleurd.
Every outlet has its own angle. | Elk medium heeft zijn eigen invalshoek.
Let's compare how different papers covered it. | Laten we vergelijken hoe verschillende kranten erover berichtten.
The local news covers what's happening in our town. | Het lokale nieuws gaat over wat er in onze stad gebeurt.
There was a feel-good story about a lost dog. | Er was een hartverwarmend verhaal over een verdwaalde hond.
The weather forecast was wrong again. | De weersverwachting klopte weer niet.
A cold front is moving in this weekend. | Dit weekend trekt er een koufront binnen.
The typhoon is expected to make landfall tomorrow. | De tyfoon komt naar verwachting morgen aan land.
Stay away from the coast during the storm. | Blijf tijdens de storm uit de buurt van de kust.
The air quality is unhealthy today. | De luchtkwaliteit is vandaag ongezond.
There's been a recall of a popular snack. | Er is een populaire snack teruggeroepen.
Check if your car is affected by the recall. | Controleer of je auto onder de terugroepactie valt.
Tickets for the concert sold out in minutes. | De kaartjes voor het concert waren binnen enkele minuten uitverkocht.
The election results will be announced tonight. | De verkiezingsuitslag wordt vanavond bekendgemaakt.
It's too early to call the race. | Het is te vroeg om een winnaar aan te wijzen.
The exit polls suggest a close result. | De exitpolls wijzen op een nipte uitslag.
That's the top story tonight. | Dat is het belangrijkste nieuws van vanavond.
We'll bring you more as the story develops. | We houden u op de hoogte naarmate het verhaal zich ontwikkelt.
Stay tuned for more updates. | Blijf kijken voor meer updates.
The company has issued an apology. | Het bedrijf heeft excuses aangeboden.
Officials are urging people to stay calm. | Functionarissen roepen mensen op kalm te blijven.
A cold front is moving across the country. | Er trekt een koufront over het land.
A warm front is expected to arrive tomorrow. | Morgen wordt een warmtefront verwacht.
Cold air will follow behind the cold front. | Achter het koufront volgt koude lucht.
Do you have any rock-solid evidence? | Heb je ijzersterk bewijs?
Without rock-solid evidence, the case won't stand up in court. | Zonder ijzersterk bewijs houdt de zaak in de rechtbank geen stand.
The video footage is rock-solid evidence. | De videobeelden zijn ijzersterk bewijs.
His argument is rock solid. | Zijn argument is ijzersterk.
We'll get to the bottom of this. | We gaan dit tot op de bodem uitzoeken.
I'm going to get to the bottom of this, no matter how long it takes. | Ik ga dit tot op de bodem uitzoeken, hoe lang het ook duurt.
Investigators are trying to get to the bottom of what caused the crash. | Onderzoekers proberen te achterhalen wat de crash veroorzaakte.
The minister promised to get to the bottom of the scandal. | De minister beloofde het schandaal tot op de bodem uit te zoeken.
Did you ever get to the bottom of why the bill was so high? | Heb je ooit uitgezocht waarom de rekening zo hoog was?
Let's get to the bottom of it before we blame anyone. | Laten we het uitzoeken voordat we iemand de schuld geven.
Public opinion is divided over the proposed changes. | De publieke opinie is verdeeld over de voorgestelde wijzigingen.
The mayor needs to consider public opinion before making a decision. | De burgemeester moet rekening houden met de publieke opinie voordat hij een besluit neemt.
He may win the legal battle, but the court of public opinion is another matter. | Hij wint misschien de juridische strijd, maar het oordeel van de publieke opinie is een ander verhaal.
There is a growing consensus that education needs to change. | Er is een groeiende consensus dat het onderwijs moet veranderen.
The team reached a consensus after a long discussion. | Het team bereikte na een lange discussie consensus.
`,
});

// ---------- 高級 Advanced ----------
addDutch("news", {
  words: `
misinformation | de onjuiste informatie; de misinformatie | Misinformatie verspreidt zich sneller dan de waarheid.
bias | de vooringenomenheid | Elk medium is in zekere mate vooringenomen.
credible | geloofwaardig | Is dit een geloofwaardige bron?
clickbait | de clickbait | Die kop is pure clickbait.
echo chamber | de echokamer | Sociale media kunnen ons opsluiten in een echokamer.
unprecedented | ongekend | De storm richtte ongekende schade aan.
journalism | de journalistiek | Onderzoeksjournalistiek houdt de macht verantwoordelijk.
editorial | het hoofdredactioneel commentaar | Het hoofdredactioneel commentaar bekritiseerde de nieuwe belasting.
objectivity | de objectiviteit | Objectiviteit is een kernprincipe van verslaggeving.
sensationalism | de sensatiezucht | Sensatiezucht verkoopt, maar misleidt lezers.
press freedom | de persvrijheid | De persvrijheid neemt in veel landen af.
censorship | de censuur | Censuur beperkt wat burgers te weten kunnen komen.
whistleblower | de klokkenluider | De klokkenluider bracht de fraude aan het licht.
allegation | de beschuldiging | Hij ontkende alle beschuldigingen.
verify | verifiëren; controleren | Journalisten moeten elke bewering controleren.
fact-checker | de factchecker | Een factchecker markeerde de bewering als onwaar.
deepfake | de deepfake | De deepfake misleidde miljoenen kijkers.
algorithm | het algoritme | Het algoritme bepaalt wat je ziet.
polarizing | polariserend | Het was een polariserende beslissing.
narrative | het narratief | Elke kant dreef zijn eigen narratief door.
framing | de framing | De framing van een verhaal vormt de publieke opinie.
spin | de spin; de draai | De woordvoerder probeerde een positieve draai aan het nieuws te geven.
op-ed | het opiniestuk | Ze schreef een opiniestuk over de huizenprijzen.
paywall | de betaalmuur | Het artikel zit achter een betaalmuur.
watchdog | de waakhond | De pers fungeert als waakhond van de regering.
scoop | de primeur | De krant had de primeur voor alle anderen.
anonymous source | de anonieme bron | Een anonieme bron bevestigde de deal.
retraction | de rectificatie | De krant plaatste een rectificatie.
media literacy | de mediawijsheid | Scholen zouden mediawijsheid moeten onderwijzen.
escalate | escaleren | De spanningen in de regio blijven escaleren.
aftermath | de nasleep | Vrijwilligers hielpen in de nasleep van de beving.
embargo | het embargo | Er rust een embargo op het rapport tot maandag.
in-depth | diepgaand | Het tijdschrift publiceerde een diepgaand verslag over armoede.
investigative | onderzoeks- | Onderzoeksjournalisten werkten een jaar aan het verhaal.
gatekeeping | de poortwachtersfunctie | Redacteuren hadden ooit de poortwachtersfunctie in handen.
agenda-setting | de agendering | Agendering betekent dat de media bepalen wat belangrijk is.
newsworthy | nieuwswaardig | Is dit echt nieuwswaardig?
fearmongering | het angst zaaien | Het artikel werd beschuldigd van angst zaaien.
alarmist | alarmistisch | Sommigen noemden het rapport alarmistisch.
corroborate | bevestigen; staven | Twee bronnen bevestigden het verhaal.
debunk | ontkrachten | Factcheckers ontkrachtten de virale bewering.
hoax | de hoax; de nepmelding | De video bleek een hoax te zijn.
conspiracy theory | de complottheorie | De complottheorie verspreidde zich op sociale media.
infodemic | de infodemie | De pandemie ging gepaard met een infodemie.
disinformation | de desinformatie | Buitenlandse desinformatie richt zich op verkiezingen.
state media | de staatsmedia | De staatsmedia ontkenden de berichten.
slant | de kleuring | De berichtgeving had een duidelijke kleuring.
impartial | onpartijdig | Publieke omroepen streven ernaar onpartijdig te zijn.
sourcing | het bronnengebruik | Zorgvuldig bronnengebruik wekt vertrouwen.
off the record | off the record | Hij sprak off the record.
on the record | officieel; on the record | Wil je dat officieel zeggen?
libel | de smaad | De krant werd aangeklaagd wegens smaad.
defamation | de laster | Ze spande een rechtszaak aan wegens laster.
press pass | de perskaart | Verslaggevers hebben een perskaart nodig om binnen te komen.
newsroom | de nieuwsredactie | Op de nieuwsredactie was het de hele nacht druk.
news cycle | de nieuwscyclus | De 24-uursnieuwscyclus stopt nooit.
citizen journalism | de burgerjournalistiek | Burgerjournalistiek vulde het gat tijdens de protesten.
legacy media | de traditionele media | De traditionele media verliezen adverteerders.
subscription model | het abonnementsmodel | De krant stapte over op een abonnementsmodel.
filter bubble | de filterbubbel | Algoritmes creëren een filterbubbel.
doxxing | het doxen | Doxen is op veel plaatsen illegaal.
geopolitical | geopolitiek | De geopolitieke spanningen in de regio namen toe.
humanitarian crisis | de humanitaire crisis | De oorlog veroorzaakte een humanitaire crisis.
casualty | het slachtoffer | Het aantal slachtoffers loopt nog op.
ceasefire | het staakt-het-vuren | Beide kanten stemden in met een staakt-het-vuren.
embedded journalist | de embedded journalist | De embedded journalist reisde met de troepen mee.
fourth estate | de vierde macht | De pers wordt vaak de vierde macht genoemd.
public interest | het algemeen belang | Het verhaal werd in het algemeen belang gepubliceerd.
right to privacy | het recht op privacy | Het recht op privacy beperkt wat verslaggevers mogen publiceren.
source protection | de bronbescherming | Bronbescherming is essentieel voor onderzoeksjournalistiek.
leak | het lek | Het lek onthulde geheime onderhandelingen.
SLAPP | de SLAPP (intimidatieprocedure) | De SLAPP was bedoeld om critici het zwijgen op te leggen.
self-censorship | de zelfcensuur | Zelfcensuur komt veel voor onder druk.
media ownership | het media-eigendom | Het media-eigendom is sterk geconcentreerd.
advertorial | de advertorial | Het artikel was eigenlijk een advertorial.
native advertising | de native advertising | Native advertising lijkt op echt nieuws.
sponsored content | de gesponsorde inhoud | Gesponsorde inhoud moet duidelijk gemarkeerd zijn.
press release | het persbericht | Veel berichten zijn herschreven persberichten.
spin doctor | de spindoctor | De spindoctor probeerde het verhaal te veranderen.
talking points | de kernboodschappen | De minister hield zich aan zijn kernboodschappen.
soundbite | de soundbite | De soundbite werd de hele dag uitgezonden.
news desert | de nieuwswoestijn | Het stadje werd een nieuwswoestijn toen de krant ophield.
public broadcaster | de publieke omroep | De publieke omroep wordt met belastinggeld betaald.
foreign correspondent | de buitenlandcorrespondent | Ze is buitenlandcorrespondent in Tokio.
parachute journalism | de parachutejournalistiek | Parachutejournalistiek mist vaak de lokale context.
data journalism | de datajournalistiek | Datajournalistiek vertelt verhalen met grafieken.
explainer | het uitlegstuk | Het uitlegstuk hielp lezers de crisis te begrijpen.
long-form | de longread | In het weekend lees ik graag longreads.
slow news | het slow news | Slow news richt zich op diepgang, niet op snelheid.
news fatigue | de nieuwsmoeheid | Na een lange crisis is nieuwsmoeheid wijdverbreid.
news avoidance | de nieuwsvermijding | Nieuwsvermijding neemt toe onder jongeren.
doomscrolling | het doomscrollen | Doomscrollen voor het slapengaan verpest mijn nachtrust.
compassion fatigue | de compassiemoeheid | Voortdurende rampenberichtgeving kan compassiemoeheid veroorzaken.
false balance | het valse evenwicht | Een vals evenwicht geeft randstandpunten te veel gewicht.
both-sidesism | het doorgeschoten hoor en wederhoor | Overdreven hoor en wederhoor kan de feiten vertekenen.
prebunking | de prebunking | Prebunking waarschuwt mensen vooraf voor trucs.
lateral reading | het lateraal lezen | Lateraal lezen betekent andere bronnen raadplegen.
reverse image search | de omgekeerde afbeeldingszoekopdracht | Een omgekeerde afbeeldingszoekopdracht liet zien dat de foto oud was.
synthetic media | de synthetische media | Met synthetische media zijn nepvideo's makkelijk te maken.
provenance | de herkomst | Controleer de herkomst van een foto voordat je hem deelt.
if it bleeds, it leads | bloed scoort | Tv-nieuws volgt de regel: bloed scoort.
the fourth estate | de vierde macht | De vierde macht houdt de macht verantwoordelijk.
a smoking gun | een rokend pistool; het doorslaggevende bewijs | Verslaggevers vonden het doorslaggevende bewijs.
a media circus | een mediacircus | Het proces werd een mediacircus.
damage control | de schadebeperking | Het bedrijf is bezig met schadebeperking.
with a pinch of salt | met een korreltje zout | Neem dat rapport met een korreltje zout.
sit on a story | een verhaal achterhouden | Redacteuren houden een verhaal soms een week achter.
break the story | het nieuws als eerste brengen | Wie brengt het nieuws als eerste?
a puff piece | een lofartikel | Dat artikel is een lofartikel.
yesterday's news | oud nieuws | Dat schandaal is oud nieuws.
the court of public opinion | het oordeel van de publieke opinie | Hij verloor in het oordeel van de publieke opinie.
a news cycle | een nieuwscyclus | Binnen een nieuwscyclus is het vergeten.
spill the tea | de roddels vertellen | Kom op, vertel de roddels!
a leak | een lek | Er was een lek in het Witte Huis.
read all about it | lees er alles over | Extra editie! Lees er alles over!
`,
  phrases: `
The quote was taken out of context. | Het citaat werd uit zijn verband gerukt.
Reports remain unconfirmed at this time. | De berichten zijn op dit moment nog niet bevestigd.
It's important to read news from a variety of sources. | Het is belangrijk om nieuws uit verschillende bronnen te lezen.
The news cycle moves at a relentless pace. | De nieuwscyclus gaat in een meedogenloos tempo.
The 24-hour news cycle rewards speed over accuracy. | De 24-uursnieuwscyclus beloont snelheid boven nauwkeurigheid.
Breaking news is often incomplete or wrong. | Het laatste nieuws is vaak onvolledig of onjuist.
Early reports should be treated with caution. | Eerste berichten moeten met voorzichtigheid worden behandeld.
Corrections rarely get the same attention as the original story. | Correcties krijgen zelden evenveel aandacht als het oorspronkelijke bericht.
Sensationalism sells, but it erodes trust. | Sensatiezucht verkoopt, maar ondermijnt het vertrouwen.
If it bleeds, it leads. | Bloed scoort.
Negativity bias makes bad news more compelling. | Door de negativiteitsbias trekt slecht nieuws meer aandacht.
Constructive journalism focuses on solutions as well as problems. | Constructieve journalistiek richt zich op oplossingen én problemen.
Investigative journalism holds the powerful to account. | Onderzoeksjournalistiek houdt de machtigen verantwoordelijk.
Investigative reporting is expensive and slow. | Onderzoeksjournalistiek is duur en traag.
Local newspapers are closing at an alarming rate. | Lokale kranten verdwijnen in een alarmerend tempo.
News deserts leave communities uninformed. | Nieuwswoestijnen laten gemeenschappen ongeïnformeerd.
Advertising revenue has migrated to tech platforms. | Advertentie-inkomsten zijn naar techplatforms verhuisd.
The business model for journalism is broken. | Het verdienmodel van de journalistiek is kapot.
Paywalls risk making quality news a luxury. | Betaalmuren dreigen kwaliteitsnieuws tot een luxe te maken.
Public broadcasters play a vital role in an informed society. | Publieke omroepen spelen een essentiële rol in een geïnformeerde samenleving.
Media ownership is increasingly concentrated. | Media-eigendom raakt steeds meer geconcentreerd.
Owners' political interests can shape editorial lines. | De politieke belangen van eigenaren kunnen de redactionele lijn bepalen.
Editorial independence must be protected. | Redactionele onafhankelijkheid moet beschermd worden.
Self-censorship is often more insidious than direct censorship. | Zelfcensuur is vaak verraderlijker dan directe censuur.
Foreign-funded media can be a vehicle for propaganda. | Media met buitenlandse financiering kunnen een voertuig voor propaganda zijn.
State media blurs the line between news and propaganda. | Staatsmedia vervagen de grens tussen nieuws en propaganda.
Press freedom rankings reflect deep differences between countries. | Ranglijsten van persvrijheid tonen grote verschillen tussen landen.
Journalists face harassment, lawsuits and even violence. | Journalisten krijgen te maken met intimidatie, rechtszaken en zelfs geweld.
Strategic lawsuits are used to silence critics. | Strategische rechtszaken worden gebruikt om critici het zwijgen op te leggen.
Protecting sources is a fundamental principle of journalism. | Bronbescherming is een fundamenteel principe van de journalistiek.
Anonymous sources must be used sparingly. | Anonieme bronnen moeten spaarzaam worden gebruikt.
Leaks have exposed serious abuses of power. | Lekken hebben ernstig machtsmisbruik aan het licht gebracht.
The public interest must be weighed against privacy. | Het algemeen belang moet worden afgewogen tegen privacy.
Tabloids routinely intrude on people's private lives. | Roddelbladen dringen stelselmatig binnen in het privéleven van mensen.
Victims of tragedies deserve to be treated with dignity. | Slachtoffers van tragedies verdienen een waardige behandeling.
Graphic images can inform, but they can also exploit. | Schokkende beelden kunnen informeren, maar ook uitbuiten.
False balance gives fringe views undue credibility. | Een vals evenwicht geeft randstandpunten onterechte geloofwaardigheid.
Objectivity is an ideal, not a guarantee. | Objectiviteit is een ideaal, geen garantie.
Every story involves choices about what to include. | Bij elk verhaal moet je kiezen wat je erin opneemt.
Framing shapes how audiences interpret events. | Framing bepaalt hoe het publiek gebeurtenissen interpreteert.
Word choice can subtly signal a political stance. | Woordkeuze kan subtiel een politiek standpunt verraden.
Agenda-setting determines what people think about. | Agendering bepaalt waar mensen over nadenken.
What isn't reported can be as revealing as what is. | Wat niet wordt gemeld, kan net zo veelzeggend zijn als wat wel wordt gemeld.
Media literacy is essential in the age of misinformation. | Mediawijsheid is essentieel in het tijdperk van misinformatie.
Disinformation is designed to spread faster than the truth. | Desinformatie is ontworpen om zich sneller te verspreiden dan de waarheid.
False stories travel further and faster than true ones online. | Online gaan valse verhalen verder en sneller dan ware.
Bad actors exploit breaking news to spread rumors. | Kwaadwillenden misbruiken het laatste nieuws om geruchten te verspreiden.
Lateral reading means checking what other sources say. | Lateraal lezen betekent nagaan wat andere bronnen zeggen.
Reverse image searches can expose doctored photos. | Omgekeerd zoeken op afbeeldingen kan bewerkte foto's ontmaskeren.
AI-generated images have made verification harder. | AI-afbeeldingen hebben verificatie moeilijker gemaakt.
Synthetic voices can impersonate public figures convincingly. | Synthetische stemmen kunnen publieke figuren overtuigend nadoen.
Seeing is no longer believing. | Zien is niet langer geloven.
Conspiracy theories flourish when trust in institutions collapses. | Complottheorieën gedijen als het vertrouwen in instellingen instort.
Debunking can inadvertently spread the original falsehood. | Ontkrachten kan onbedoeld de oorspronkelijke onwaarheid verder verspreiden.
Prebunking warns people about manipulation techniques in advance. | Prebunking waarschuwt mensen vooraf voor manipulatietechnieken.
Platforms profit from engagement, regardless of accuracy. | Platforms verdienen aan betrokkenheid, ongeacht de juistheid.
Algorithms decide which stories most people see. | Algoritmes bepalen welke verhalen de meeste mensen zien.
Personalized feeds fragment our shared reality. | Gepersonaliseerde feeds versplinteren onze gedeelde werkelijkheid.
Filter bubbles narrow the range of views we encounter. | Filterbubbels beperken de standpunten waarmee we in aanraking komen.
News avoidance is on the rise. | Nieuwsvermijding neemt toe.
Many people feel overwhelmed by the volume of bad news. | Veel mensen voelen zich overweldigd door de hoeveelheid slecht nieuws.
Doomscrolling takes a toll on mental health. | Doomscrollen eist een tol van de mentale gezondheid.
Compassion fatigue sets in after constant exposure to tragedy. | Compassiemoeheid treedt op na voortdurende blootstelling aan tragedies.
Younger audiences get news mainly from social video. | Jongere kijkers halen hun nieuws vooral uit video's op sociale media.
Influencers increasingly act as news gatekeepers. | Influencers treden steeds vaker op als poortwachters van het nieuws.
Citizen journalism has democratized news gathering. | Burgerjournalistiek heeft nieuwsgaring gedemocratiseerd.
Eyewitness footage is now central to breaking news. | Beelden van ooggetuigen staan nu centraal in het laatste nieuws.
Verification is the essence of journalism. | Verificatie is de kern van de journalistiek.
Data journalism reveals patterns that anecdotes can't. | Datajournalistiek laat patronen zien die anekdotes niet laten zien.
Visualizations can clarify or mislead, depending on design. | Visualisaties kunnen verhelderen of misleiden, afhankelijk van het ontwerp.
Statistics without context can be deeply misleading. | Statistieken zonder context kunnen zeer misleidend zijn.
Correlation is not the same as causation. | Correlatie is niet hetzelfde als causaliteit.
A single study rarely settles a scientific question. | Eén onderzoek beslecht zelden een wetenschappelijke vraag.
Science reporting often overstates preliminary findings. | Wetenschapsjournalistiek overdrijft vaak voorlopige resultaten.
Press releases are frequently recycled as news. | Persberichten worden vaak als nieuws hergebruikt.
Native advertising blurs the line between news and ads. | Native advertising vervaagt de grens tussen nieuws en reclame.
Sponsored content should be clearly labeled. | Gesponsorde inhoud moet duidelijk gemarkeerd zijn.
Access journalism can compromise independence. | Journalistiek die draait om toegang kan de onafhankelijkheid aantasten.
Spin doctors try to shape the narrative. | Spindoctors proberen het narratief te sturen.
The government is trying to control the narrative. | De regering probeert het narratief in handen te houden.
The story was buried on page twelve. | Het bericht werd weggestopt op pagina twaalf.
A late Friday announcement is often a sign of bad news. | Een aankondiging laat op vrijdag is vaak een teken van slecht nieuws.
The leak was clearly a trial balloon. | Het lek was duidelijk een proefballonnetje.
The minister's comments were taken out of context. | De opmerkingen van de minister werden uit hun verband gerukt.
The outlet issued a retraction and an apology. | Het medium plaatste een rectificatie en bood excuses aan.
Trust, once lost, is hard to rebuild. | Vertrouwen dat eenmaal verloren is, is moeilijk te herstellen.
Transparency about methods builds credibility. | Transparantie over werkwijzen schept geloofwaardigheid.
Diverse newsrooms produce more representative coverage. | Diverse redacties leveren representatievere berichtgeving.
Some communities are routinely ignored by mainstream media. | Sommige gemeenschappen worden stelselmatig genegeerd door de reguliere media.
International news coverage has shrunk dramatically. | De internationale berichtgeving is drastisch gekrompen.
Foreign bureaus are expensive to maintain. | Buitenlandse bureaus zijn duur in stand te houden.
Parachute journalism lacks local knowledge. | Parachutejournalistiek mist lokale kennis.
Taiwan receives more international coverage than ever before. | Taiwan krijgt meer internationale aandacht dan ooit.
Coverage tends to spike during crises and then fade. | De berichtgeving piekt meestal tijdens crises en ebt daarna weg.
Podcasts have opened up new forms of storytelling. | Podcasts hebben nieuwe vormen van verhalen vertellen mogelijk gemaakt.
Newsletters let journalists build direct relationships with readers. | Met nieuwsbrieven bouwen journalisten een directe band op met lezers.
Reader-funded models are proving surprisingly resilient. | Modellen die door lezers worden gefinancierd, blijken verrassend veerkrachtig.
Quality journalism is a public good. | Kwaliteitsjournalistiek is een publiek goed.
A free press is the oxygen of democracy. | Een vrije pers is de zuurstof van de democratie.
Read widely, think critically and question everything. | Lees breed, denk kritisch en stel alles ter discussie.
`,
});
