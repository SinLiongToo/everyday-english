// 荷蘭文對照（Nederlands）：海外工作（試做）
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
addDutch("overseas", {
  words: `
visa | het visum | Ik heb een visum nodig om in Japan te werken.
passport | het paspoort | Vergeet je paspoort niet.
abroad | in het buitenland | Ik wil in het buitenland werken.
foreign | buitenlands | Ze werkt voor een buitenlands bedrijf.
language | de taal | De taal leren helpt veel.
homesick | heimwee hebben | Ik heb soms heimwee.
suitcase | de koffer | Mijn koffer is te zwaar.
flight | de vlucht | Mijn vlucht vertrekt om middernacht.
arrive | aankomen | Wanneer ben je in Tokio aangekomen?
leave | vertrekken | Ik vertrek volgende maand naar Canada.
move | verhuizen | We verhuizen volgend jaar naar Australië.
overseas | in het buitenland; overzee | Hij werkt in het buitenland.
local | lokaal | Ik eet graag in lokale restaurants.
bank | de bank | Ik moet een bank bij mijn kantoor vinden.
address | het adres | Wat is je nieuwe adres?
SIM card | de simkaart | Ik heb op het vliegveld een lokale simkaart gekocht.
lonely | eenzaam | Ik voelde me eenzaam in mijn eerste week.
friendly | vriendelijk | Mijn nieuwe collega's zijn heel vriendelijk.
different | anders | Het eten hier is heel anders.
culture | de cultuur | Ik vind het leuk om over de cultuur te leren.
weather | het weer | Het weer hier is koud en regenachtig.
coworker | de collega | Mijn collega hielp me een appartement te vinden.
accent | het accent | Ik versta zijn accent niet.
understand | begrijpen | Sorry, ik begrijp het niet.
speak | spreken | Spreek je Engels?
translate | vertalen | Kun je dit voor me vertalen?
video call | het videogesprek | Ik heb elke zondag een videogesprek met mijn familie.
nervous | zenuwachtig | Ik ben zenuwachtig voor mijn eerste dag.
excited | enthousiast | Ik heb er zin in om aan mijn nieuwe baan te beginnen.
stranger | de vreemde | In het begin is iedereen een vreemde.
country | het land | In welk land wil je werken?
cash | het contant geld | Nemen ze hier contant geld aan?
pack | inpakken | Ik moet vanavond mijn koffer inpakken.
home | thuis; naar huis | Ik ga één keer per jaar naar huis.
airport | het vliegveld | Mijn baas haalde me op van het vliegveld.
map | de kaart | Ik gebruik elke dag een kaart-app.
city | de stad | Tokio is een enorme stad.
food | het eten | Ik mis Taiwanees eten.
apartment | het appartement | Ik heb een klein appartement dicht bij mijn werk gevonden.
rent | de huur | De huur is duur in Singapore.
job | de baan | Ik heb een baan in Duitsland gekregen.
office | het kantoor | Mijn kantoor is in het centrum.
boss | de baas | Mijn baas komt uit Australië.
English | het Engels | Op het werk gebruiken we Engels.
Japanese | het Japans | Ik leer Japans.
help | helpen | Kun je me helpen?
lost | verdwaald | Ik ben op mijn eerste dag verdwaald.
thank you | dank je wel | Dank je wel voor je hulp!
excuse me | pardon | Pardon, waar is het station?
phone | de telefoon | Mijn telefoon werkt hier niet.
internet | het internet | Is er internet in het appartement?
money | het geld | Ik stuur geld naar mijn ouders.
post office | het postkantoor | Waar is het dichtstbijzijnde postkantoor?
doctor | de dokter | Ik moet naar de dokter.
pharmacy | de apotheek | Is er een apotheek in de buurt?
safe | veilig | Deze buurt is heel veilig.
snow | sneeuwen | Het sneeuwt veel in Canada.
winter | de winter | De winter in Korea is heel koud.
summer | de zomer | De zomer in Dubai is extreem heet.
family | de familie; het gezin | Ik bel mijn familie elke week.
parents | de ouders | Mijn ouders komen elk jaar bij me op bezoek.
friend | de vriend | Ik heb op het werk een nieuwe vriend gemaakt.
neighbor | de buurman; de buurvrouw | Mijn buurman spreekt Spaans.
visit | op bezoek komen | Mijn zus komt in mei bij me op bezoek.
return | terugkeren | Ik ga elk Chinees Nieuwjaar terug naar Taiwan.
miss | missen | Ik mis het eten van mijn moeder.
tired | moe | Ik ben moe na de lange vlucht.
welcome | welkom | Welkom in Singapore!
ticket | het ticket; het kaartje | Ik heb een vliegticket gekocht.
bus | de bus | Ik neem de bus naar mijn werk.
train | de trein | De trein is snel en schoon.
taxi | de taxi | Laten we een taxi nemen.
hotel | het hotel | Ik heb een week in een hotel gelogeerd.
room | de kamer | Mijn kamer is klein.
key | de sleutel | Ik ben mijn kamersleutel kwijt.
bag | de tas | Mijn tas is zwaar.
clothes | de kleren | Ik heb warme kleren nodig.
coat | de jas | Koop een jas voor de winter.
umbrella | de paraplu | Het regent hier veel. Neem een paraplu mee.
rain | regenen | Het gaat vandaag regenen.
hot | heet; warm | Het is erg warm in de zomer.
cold | koud | Het is zo koud hier!
hungry | honger hebben | Ik heb honger. Laten we eten.
eat | eten | Wat eten de mensen hier?
drink | drinken | Ik drink elke dag thee.
shop | de winkel | De winkel gaat om zes uur dicht.
supermarket | de supermarkt | Ik koop eten in de supermarkt.
price | de prijs | Wat is de prijs?
expensive | duur | Eten is hier duur.
cheap | goedkoop | De bus is goedkoop.
work | werken | Ik werk in een hotel.
school | de school | Ik ga naar een taalschool.
class | de les | Mijn Engelse les is om negen uur.
teacher | de leraar; de lerares | Mijn lerares is heel aardig.
learn | leren | Ik leer elke dag nieuwe woorden.
write | schrijven | Ik schrijf elke week naar mijn familie.
read | lezen | Ik kan de borden nog niet lezen.
photo | de foto | Ik stuur foto's naar mijn moeder.
letter | de brief | Ik heb een brief van thuis gekregen.
gift | het cadeau | Ik heb een cadeau uit Taiwan meegenomen.
`,
  phrases: `
Where are you from? | Waar kom je vandaan?
I'm here on a work visa. | Ik ben hier met een werkvisum.
Could you speak more slowly, please? | Kunt u alstublieft wat langzamer praten?
I work in another country. | Ik werk in een ander land.
I'm moving abroad next month. | Ik verhuis volgende maand naar het buitenland.
I got a job in Australia. | Ik heb een baan in Australië gekregen.
I live in Japan now. | Ik woon nu in Japan.
I'm from Taiwan. | Ik kom uit Taiwan.
I'm new here. | Ik ben hier nieuw.
I don't speak the language well. | Ik spreek de taal niet goed.
Can you speak English? | Kunt u Engels spreken?
Please speak slowly. | Praat alstublieft langzaam.
Can you help me? | Kunt u me helpen?
I need a visa. | Ik heb een visum nodig.
Where is the embassy? | Waar is de ambassade?
Here is my passport. | Hier is mijn paspoort.
I have a work visa. | Ik heb een werkvisum.
I need to open a bank account. | Ik moet een bankrekening openen.
I need a phone number. | Ik heb een telefoonnummer nodig.
Where can I buy a SIM card? | Waar kan ik een simkaart kopen?
I'm looking for an apartment. | Ik zoek een appartement.
How much is the rent? | Hoeveel is de huur?
I miss my family. | Ik mis mijn familie.
I miss home. | Ik heb heimwee.
I miss Taiwanese food. | Ik mis Taiwanees eten.
I call my family every week. | Ik bel mijn familie elke week.
The food here is different. | Het eten hier is anders.
The weather here is cold. | Het weer hier is koud.
It's very hot here. | Het is hier erg warm.
Everything is expensive here. | Alles is hier duur.
Where is the supermarket? | Waar is de supermarkt?
Where can I buy Asian food? | Waar kan ik Aziatisch eten kopen?
I'm learning the language. | Ik leer de taal.
I go to language class. | Ik ga naar taalles.
My English is getting better. | Mijn Engels wordt beter.
I have new friends here. | Ik heb hier nieuwe vrienden.
My coworkers are from many countries. | Mijn collega's komen uit veel verschillende landen.
How long have you been here? | Hoe lang ben je hier al?
I've been here for six months. | Ik ben hier al zes maanden.
How long will you stay? | Hoe lang blijf je?
I'll stay for two years. | Ik blijf twee jaar.
I like living here. | Ik woon hier graag.
It's hard at first. | In het begin is het moeilijk.
I'm lonely sometimes. | Ik ben soms eenzaam.
I'm getting used to it. | Ik raak eraan gewend.
Everything is new to me. | Alles is nieuw voor me.
What's the time difference? | Wat is het tijdsverschil?
It's eight hours ahead. | Het is acht uur later.
It's midnight in Taiwan now. | Het is nu middernacht in Taiwan.
I go home once a year. | Ik ga één keer per jaar naar huis.
I'm going home for Lunar New Year. | Ik ga naar huis voor Chinees Nieuwjaar.
I send money to my family. | Ik stuur geld naar mijn familie.
Where can I send money? | Waar kan ik geld versturen?
I need to see a doctor. | Ik moet naar een dokter.
Where is the hospital? | Waar is het ziekenhuis?
Do I need insurance? | Heb ik een verzekering nodig?
I have health insurance. | Ik heb een zorgverzekering.
I pay taxes here. | Ik betaal hier belasting.
I'm working on a farm. | Ik werk op een boerderij.
I work in a factory. | Ik werk in een fabriek.
I work in a restaurant. | Ik werk in een restaurant.
I'm on a working holiday. | Ik ben op een working holiday.
I work and travel. | Ik werk en reis.
What's the minimum wage here? | Wat is het minimumloon hier?
I get paid every two weeks. | Ik word elke twee weken betaald.
I share a house with other workers. | Ik deel een huis met andere werknemers.
My roommate is from Korea. | Mijn huisgenoot komt uit Korea.
I take the bus to work. | Ik neem de bus naar mijn werk.
I need a driver's license. | Ik heb een rijbewijs nodig.
Is it safe here? | Is het hier veilig?
Be careful at night. | Wees 's nachts voorzichtig.
Where is the police station? | Waar is het politiebureau?
I lost my passport. | Ik ben mijn paspoort kwijt.
Please call this number. | Bel alstublieft dit nummer.
What's this in English? | Wat is dit in het Engels?
How do you say this? | Hoe zeg je dit?
I don't understand. Can you write it down? | Ik begrijp het niet. Kunt u het opschrijven?
Thank you for your help. | Bedankt voor uw hulp.
People here are very friendly. | De mensen hier zijn heel vriendelijk.
I want to travel around the country. | Ik wil door het land reizen.
I'll visit you in Taiwan. | Ik kom je in Taiwan opzoeken.
Come visit me here! | Kom me hier opzoeken!
Welcome to our country. | Welkom in ons land.
Do you like it here? | Vind je het hier leuk?
Yes, I love it. | Ja, ik vind het geweldig.
It's a beautiful country. | Het is een prachtig land.
I want to stay longer. | Ik wil langer blijven.
My visa expires soon. | Mijn visum verloopt binnenkort.
I need to renew my visa. | Ik moet mijn visum verlengen.
I'm going back to Taiwan. | Ik ga terug naar Taiwan.
I'll miss this place. | Ik ga deze plek missen.
I learned so much here. | Ik heb hier zoveel geleerd.
This was a great experience. | Dit was een geweldige ervaring.
Keep in touch! | Laten we contact houden!
I'm proud of myself. | Ik ben trots op mezelf.
What do I need to bring? | Wat moet ik meenemen?
Where is the nearest bank? | Waar is de dichtstbijzijnde bank?
I don't have a car here. | Ik heb hier geen auto.
My boss speaks English. | Mijn baas spreekt Engels.
I work with people from many places. | Ik werk met mensen van overal.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("overseas", {
  words: `
work permit | de werkvergunning | Mijn werkvergunning is twee jaar geldig.
relocate | overplaatsen | Het bedrijf gaat me naar Singapore overplaatsen.
culture shock | de cultuurschok | Ik had een cultuurschok in mijn eerste maand.
adapt | zich aanpassen | Het duurde even voordat ik me aan het weer had aangepast.
cost of living | de kosten van levensonderhoud | De kosten van levensonderhoud in Londen zijn erg hoog.
residence | het verblijf | Ik heb een verblijfskaart aangevraagd.
embassy | de ambassade | Ik heb een afspraak op de ambassade.
sponsor | sponsoren; garant staan | Het bedrijf staat garant voor mijn visum.
application | de aanvraag | Mijn visumaanvraag is goedgekeurd.
immigration office | het immigratiekantoor | Ik ging naar het immigratiekantoor om mijn vergunning te verlengen.
currency | de munteenheid | Welke munteenheid gebruiken ze in Vietnam?
exchange rate | de wisselkoers | De wisselkoers is nu gunstig.
bank account | de bankrekening | Ik heb op mijn eerste dag een bankrekening geopend.
health insurance | de zorgverzekering | Hoort er een zorgverzekering bij de baan?
settle in | wennen; zich thuis voelen | Het duurde drie maanden voordat ik gewend was.
time zone | de tijdzone | Mijn familie zit in een andere tijdzone.
job offer | het baanaanbod | Ik kreeg een baanaanbod van een bedrijf in Singapore.
recruiter | de recruiter | Een recruiter benaderde me over een baan in Dubai.
probation | de proeftijd | Er is een proeftijd van drie maanden.
housing allowance | de woonvergoeding | Het bedrijf geeft me een woonvergoeding.
language barrier | de taalbarrière | De taalbarrière was in het begin moeilijk.
etiquette | de etiquette | Leer de zakelijke etiquette voor je eerste vergadering.
tradition | de traditie | Fooi geven is geen traditie in Japan.
working holiday | de working holiday | Ik heb een working holiday in Australië gedaan.
homestay | het verblijf bij een gastgezin | Mijn eerste maand woonde ik bij een gastgezin.
foreigner | de buitenlander | Als buitenlander had ik extra documenten nodig.
paperwork | het papierwerk | Er komt veel papierwerk kijken bij verhuizen naar het buitenland.
translator | de vertaler | We hebben een vertaler ingehuurd voor het contract.
document | het document | Neem al je documenten mee naar het gesprek.
branch office | het filiaal; de vestiging | Ik werk bij de vestiging in Tokio.
local hire | de lokaal aangenomen werknemer | Als lokaal aangenomen werknemer krijg ik geen expatvoordelen.
network | het netwerk | Een netwerk opbouwen kost tijd in een nieuw land.
head office | het hoofdkantoor | Het hoofdkantoor is in Taipei.
visa extension | de visumverlenging | Ik heb een visumverlenging aangevraagd.
renewal | de verlenging | Het verlengen van mijn paspoort duurde twee weken.
ID card | de identiteitskaart | Buitenlanders moeten een identiteitskaart bij zich hebben.
ARC | de ARC (verblijfskaart in Taiwan) | In Taiwan krijgen buitenlanders een ARC.
tax return | de belastingaangifte | Ik heb mijn eerste belastingaangifte in het buitenland gedaan.
pension | het pensioen | Kan ik mijn pensioen meenemen als ik vertrek?
social security | de sociale zekerheid | Sociale premies worden van mijn salaris ingehouden.
payslip | de loonstrook | Controleer elke maand je loonstrook.
international school | de internationale school | Mijn kinderen gaan naar een internationale school.
moving company | het verhuisbedrijf | We hebben een verhuisbedrijf ingehuurd voor de grote verhuizing.
storage unit | de opslagruimte | Ik heb mijn meubels in een opslagruimte gezet.
international driving permit | het internationaal rijbewijs | Neem een internationaal rijbewijs mee.
public holiday | de feestdag | Er zijn veel feestdagen in Japan.
work culture | de werkcultuur | De werkcultuur hier is erg ontspannen.
hierarchy | de hiërarchie | Koreaanse kantoren hebben een strikte hiërarchie.
punctuality | de stiptheid | Stiptheid is belangrijk in Zwitserland.
directness | de directheid | De Nederlandse directheid verraste me.
body language | de lichaamstaal | Lichaamstaal verschilt per cultuur.
gesture | het gebaar | Dat gebaar is in sommige landen onbeleefd.
taboo | het taboe | Over salaris praten is hier taboe.
stereotype | het stereotype | Niet elk stereotype klopt.
adjust | wennen; zich aanpassen | Het duurde maanden voordat ik gewend was.
expat | de expat | Er is een grote expatgemeenschap in Bangkok.
international | internationaal | Ik werk voor een internationaal bedrijf.
global | wereldwijd | Ons team is wereldwijd.
remote team | het team op afstand | Ik leid een team op afstand in vijf landen.
time difference | het tijdsverschil | Het tijdsverschil met Taiwan is zeven uur.
overtime pay | de overwerkvergoeding | Een overwerkvergoeding is wettelijk verplicht.
union | de vakbond | Veel werknemers hier zijn lid van een vakbond.
commute | het woon-werkverkeer | Mijn reis naar het werk duurt maar een kwartier met de fiets.
deposit | de borg | De borg was drie maanden huur.
lease | het huurcontract | Mijn huurcontract loopt in augustus af.
interpreter | de tolk | We hadden een tolk nodig in het ziekenhuis.
orientation | de introductie | Het bedrijf organiseerde een introductie voor nieuwe medewerkers.
induction | het inwerkprogramma | Mijn inwerkprogramma duurde twee dagen.
buddy system | het buddysysteem | Een buddysysteem helpt nieuwe medewerkers te wennen.
mentor | de mentor | Mijn mentor liet me zien hoe het hier werkt.
landlord | de verhuurder | Mijn verhuurder woont boven.
utilities | de gas, water en licht | Gas, water en licht zijn inbegrepen in de huur.
furnished | gemeubileerd | Ik heb een gemeubileerd appartement gehuurd.
roommate | de huisgenoot | Mijn huisgenoot komt uit Brazilië.
flatshare | het gedeelde appartement | Een appartement delen is goedkoper dan alleen wonen.
grocery | de boodschappen | De prijzen van boodschappen zijn hier hoog.
public transport | het openbaar vervoer | Het openbaar vervoer is uitstekend in deze stad.
driving license | het rijbewijs | Ik moet mijn rijbewijs laten omwisselen.
medical check | de medische keuring | Voor het visum is een medische keuring nodig.
vaccination | de vaccinatie | Laat je vaccinatiebewijs zien.
certificate | het certificaat; de akte | Ik heb een geboorteakte nodig.
notarize | notarieel laten bekrachtigen | Je moet deze documenten notarieel laten bekrachtigen.
apostille | de apostille | Mijn diploma heeft een apostille nodig.
translation | de vertaling | Ik heb een officiële vertaling van mijn diploma nodig.
visa interview | het visumgesprek | Mijn visumgesprek is op dinsdag.
biometrics | de biometrische gegevens | Ik ging naar het centrum om mijn biometrische gegevens te laten vastleggen.
appointment | de afspraak | Ik heb online een afspraak gemaakt.
queue number | het volgnummer | Trek een volgnummer en wacht.
bank transfer | de bankoverschrijving | Mijn salaris komt per bankoverschrijving.
wire transfer | de overboeking | Ik stuur geld naar huis via een overboeking.
debit card | de betaalpas | Mijn betaalpas kwam met de post.
credit history | de kredietgeschiedenis | Zonder kredietgeschiedenis is huren moeilijk.
phone plan | het telefoonabonnement | Ik heb een goedkoop telefoonabonnement gekozen.
contract | het contract | Lees je arbeidscontract goed door.
language school | de taalschool | Ik studeer 's avonds aan een taalschool.
conversation partner | de taalpartner | Mijn taalpartner helpt me oefenen.
meetup | de meetup | Ik ging zaterdag naar een expat-meetup.
community center | het buurthuis | Het buurthuis biedt gratis lessen aan.
consulate | het consulaat | Ik heb mijn paspoort op het consulaat verlengd.
emergency contact | de contactpersoon voor noodgevallen | Wie is je contactpersoon voor noodgevallen?
when in Rome, do as the Romans do | 's lands wijs, 's lands eer | 's Lands wijs, 's lands eer.
a fish out of water | als een vis op het droge | In het begin voelde ik me als een vis op het droge.
lost in translation | verloren gegaan in de vertaling | De grap ging verloren in de vertaling.
find your feet | je draai vinden | Je vindt je draai snel.
start from scratch | helemaal opnieuw beginnen | Ik moest in het buitenland helemaal opnieuw beginnen.
the grass is always greener | het gras is altijd groener bij de buren | Het gras is altijd groener bij de buren.
far from home | ver van huis | Het is moeilijk om ver van huis te zijn.
pack your bags | je koffers pakken | Pak je koffers; we verhuizen naar Canada.
make friends | vrienden maken | Het is niet makkelijk om in het buitenland vrienden te maken.
see the world | de wereld zien | Ik wil de wereld zien.
learn the ropes | het klappen van de zweep leren | Collega's leerden me het klappen van de zweep.
put down roots | wortel schieten | We hebben wortel geschoten in Australië.
work visa | het werkvisum | Het duurde zes weken om mijn werkvisum te krijgen.
visa application | de visumaanvraag | De HR-afdeling van het bedrijf hielp met mijn visumaanvraag.
employer-sponsored | door de werkgever gesponsord | Dit is een visum gesponsord door de werkgever, dus het is aan de baan gekoppeld.
relocation assistance | de verhuisbegeleiding | De verhuisbegeleiding omvatte een verhuisbedrijf en twee weken in een hotel.
relocation allowance | de verhuisvergoeding | Ik kreeg een verhuisvergoeding van 100.000 Taiwanese dollar.
tax resident | de fiscaal inwoner | Als je 183 dagen per jaar blijft, word je meestal fiscaal inwoner.
183-day rule | de 183-dagenregel | Door de 183-dagenregel werd mijn eerste jaar anders belast.
worldwide income | het wereldinkomen | Sommige landen belasten inwoners over hun wereldinkomen.
foreign tax credit | de verrekening van buitenlandse belasting | Door verrekening van buitenlandse belasting betaal je niet twee keer belasting over hetzelfde inkomen.
tax equalization | de belastingegalisatie | Met belastingegalisatie betaal ik evenveel belasting als wanneer ik thuis was gebleven.
tax clearance | de fiscale verklaring bij vertrek | Misschien heb je een fiscale verklaring nodig voordat je het land definitief verlaat.
immigration lawyer | de immigratieadvocaat | Het bedrijf betaalde een immigratieadvocaat voor mijn dossier.
security deposit | de borg | De borg is één maand huur, en je krijgt hem terug als je verhuist.
rental application | de huuraanvraag | Ik heb de huuraanvraag online ingevuld.
application fee | de aanvraagkosten | De meeste appartementen rekenen ongeveer 50 dollar aanvraagkosten.
proof of income | het inkomensbewijs | Zonder Amerikaanse kredietgeschiedenis vroegen ze om een inkomensbewijs.
renters insurance | de inboedelverzekering voor huurders | Volgens het huurcontract heb je een inboedelverzekering nodig voordat je erin trekt.
prorated rent | de naar rato berekende huur | Ik trok er op de 20e in, dus betaalde ik de eerste maand huur naar rato.
walk-through | de inspectie bij oplevering | Maak foto's tijdens de inspectie, zodat je je borg terugkrijgt.
routing number | het bankcodenummer (routing number) | De salarisadministratie heeft je routing number en rekeningnummer nodig voor de storting.
monthly maintenance fee | de maandelijkse rekeningkosten | Je vermijdt de maandelijkse rekeningkosten door je salaris direct te laten storten.
secured credit card | de creditcard met borg | Een creditcard met borg is een goede manier om in de VS krediet op te bouwen.
Zelle | Zelle | Ik heb mijn huisgenoot terugbetaald met Zelle.
cashier's check | de bankcheque | De verhuurder wil de eerste maand huur per bankcheque.
DMV | de DMV (Amerikaanse RDW) | Ik was twee uur bij de DMV voor mijn rijbewijs.
knowledge test | het theorie-examen | Je kunt het theorie-examen op een computer bij de DMV doen.
road test | het praktijkexamen | Ik zakte voor mijn eerste praktijkexamen omdat ik niet helemaal stopte bij een stopbord.
learner's permit | het leerrijbewijs | Met een leerrijbewijs moet je rijden met een volwassene die een rijbewijs heeft.
four-way stop | het kruispunt met vier stopborden | Bij een kruispunt met vier stopborden mag de auto die het eerst stopt het eerst rijden.
right on red | rechtsaf bij rood | Rechtsaf bij rood mag in de meeste staten, tenzij een bord iets anders zegt.
dealership | de autodealer | De autodealer bood me een goede prijs voor het model van vorig jaar.
sticker price | de vraagprijs | Niemand betaalt de vraagprijs; je kunt altijd onderhandelen.
certified pre-owned | gecertificeerde occasion | Een gecertificeerde occasion heeft een extra garantie.
vehicle history report | het voertuighistorierapport | Vraag altijd een voertuighistorierapport voordat je een tweedehands auto koopt.
APR | het jaarlijkse kostenpercentage (JKP) | Zonder Amerikaanse kredietgeschiedenis was het JKP op mijn autolening hoog.
out-the-door price | de totaalprijs (alles inbegrepen) | Vraag naar de totaalprijs, niet alleen naar het maandbedrag.
full coverage | de allriskverzekering | De bank eist een allriskverzekering als je de auto financiert.
`,
  phrases: `
How long does it take to process the visa? | Hoe lang duurt het om het visum te verwerken?
Do I need to open a local bank account? | Moet ik een lokale bankrekening openen?
I'm still getting used to the work culture here. | Ik moet nog wennen aan de werkcultuur hier.
I've been transferred to our Singapore office. | Ik ben overgeplaatst naar ons kantoor in Singapore.
I'm on a two-year assignment in Germany. | Ik ben voor twee jaar uitgezonden naar Duitsland.
The company is sponsoring my visa. | Het bedrijf staat garant voor mijn visum.
How long does the visa application take? | Hoe lang duurt de visumaanvraag?
I need to get my documents translated and certified. | Ik moet mijn documenten laten vertalen en waarmerken.
I have an appointment at the immigration office. | Ik heb een afspraak bij het immigratiekantoor.
I need to register my address with the local authorities. | Ik moet mijn adres laten registreren bij de gemeente.
My residence permit is valid for three years. | Mijn verblijfsvergunning is drie jaar geldig.
Do I need to pay taxes in both countries? | Moet ik in beide landen belasting betalen?
There's a tax agreement between the two countries. | Er is een belastingverdrag tussen de twee landen.
The relocation package covers the first month's rent. | Het verhuispakket dekt de huur van de eerste maand.
The company helped me find an apartment. | Het bedrijf hielp me een appartement te vinden.
I'm still dealing with a lot of paperwork. | Ik ben nog bezig met veel papierwerk.
Opening a bank account here was a nightmare. | Een bankrekening openen was hier een nachtmerrie.
You need a local address to get a phone contract. | Je hebt een lokaal adres nodig voor een telefoonabonnement.
My foreign degree isn't recognized here. | Mijn buitenlandse diploma wordt hier niet erkend.
I had to get my qualifications assessed. | Ik moest mijn diploma's laten waarderen.
People here are much more direct. | De mensen hier zijn veel directer.
Meetings here are very punctual. | Vergaderingen beginnen hier heel stipt.
Nobody works overtime here. | Niemand werkt hier over.
They take work-life balance very seriously. | Ze nemen de balans tussen werk en privé heel serieus.
I was surprised by how informal everyone is. | Het verraste me hoe informeel iedereen is.
Everyone calls the boss by their first name. | Iedereen noemt de baas bij de voornaam.
It's normal to disagree with your manager here. | Het is hier normaal om het oneens te zijn met je manager.
I'm learning to speak up in meetings. | Ik leer om in vergaderingen van me te laten horen.
I sometimes miss the subtle meanings. | Ik mis soms de subtiele betekenissen.
I'm working on my accent. | Ik werk aan mijn accent.
I can understand them, but they speak too fast. | Ik kan ze verstaan, maar ze praten te snel.
I still have to think in Chinese first. | Ik moet nog steeds eerst in het Chinees denken.
I've started dreaming in English. | Ik ben in het Engels gaan dromen.
Small talk was hard for me at first. | Small talk vond ik in het begin moeilijk.
I'm experiencing culture shock. | Ik heb een cultuurschok.
The first few months were the hardest. | De eerste paar maanden waren het zwaarst.
I felt really homesick at the beginning. | In het begin had ik echt heimwee.
It took me a while to settle in. | Het duurde even voordat ik gewend was.
I've joined a community group for Taiwanese people. | Ik ben lid geworden van een groep voor Taiwanezen.
It's nice to speak my own language sometimes. | Het is fijn om soms mijn eigen taal te spreken.
I've made friends from all over the world. | Ik heb vrienden van over de hele wereld gemaakt.
I try not to only hang out with other expats. | Ik probeer niet alleen met andere expats om te gaan.
I'm trying to integrate into the local community. | Ik probeer te integreren in de lokale gemeenschap.
The cost of living here is much higher. | De kosten van levensonderhoud zijn hier veel hoger.
My salary is higher, but so are my expenses. | Mijn salaris is hoger, maar mijn uitgaven ook.
I'm saving most of what I earn. | Ik spaar het grootste deel van wat ik verdien.
I transfer money home every month. | Ik maak elke maand geld over naar huis.
The exchange rate makes a big difference. | De wisselkoers maakt veel verschil.
Healthcare here works differently. | De gezondheidszorg werkt hier anders.
I had to register with a local doctor. | Ik moest me inschrijven bij een huisarts.
I keep in touch with my family through video calls. | Ik houd contact met mijn familie via videogesprekken.
The time difference makes it hard to call home. | Door het tijdsverschil is het moeilijk om naar huis te bellen.
My parents are worried about me living alone. | Mijn ouders maken zich zorgen dat ik alleen woon.
I'm thinking about extending my contract. | Ik denk erover mijn contract te verlengen.
I'm considering applying for permanent residency. | Ik overweeg een permanente verblijfsvergunning aan te vragen.
You need to have lived here for five years. | Je moet hier vijf jaar gewoond hebben.
My partner is joining me next year. | Mijn partner komt volgend jaar ook.
Can my spouse work here too? | Mag mijn echtgenoot hier ook werken?
The kids go to an international school. | De kinderen gaan naar een internationale school.
International schools are very expensive. | Internationale scholen zijn erg duur.
The working holiday visa lets you work for a year. | Met het working holiday-visum mag je een jaar werken.
I picked fruit on a farm for three months. | Ik heb drie maanden fruit geplukt op een boerderij.
The work was hard, but the pay was good. | Het werk was zwaar, maar het betaalde goed.
Make sure your employer pays you legally. | Zorg dat je werkgever je legaal betaalt.
Some employers take advantage of foreign workers. | Sommige werkgevers maken misbruik van buitenlandse werknemers.
Know your rights as a worker. | Ken je rechten als werknemer.
I keep copies of all my documents. | Ik bewaar kopieën van al mijn documenten.
My contract says I get four weeks of annual leave. | Volgens mijn contract krijg ik vier weken vakantie per jaar.
I'm entitled to the same rights as local workers. | Ik heb recht op dezelfde rechten als lokale werknemers.
Do I need a local driving license? | Heb ik een lokaal rijbewijs nodig?
I had to retake my driving test here. | Ik moest hier opnieuw rijexamen doen.
I'm still getting used to the food. | Ik moet nog wennen aan het eten.
I found a great Asian grocery store. | Ik heb een geweldige Aziatische supermarkt gevonden.
I cook Taiwanese food when I'm homesick. | Ik kook Taiwanees eten als ik heimwee heb.
The winters here are long and dark. | De winters hier zijn lang en donker.
I'm taking vitamin D supplements. | Ik neem vitamine D-supplementen.
Public holidays are different here. | De feestdagen zijn hier anders.
I spent Lunar New Year at work. | Ik heb Chinees Nieuwjaar op mijn werk doorgebracht.
My colleagues threw me a farewell party. | Mijn collega's gaven een afscheidsfeestje voor me.
I'm going to miss everyone here. | Ik ga iedereen hier missen.
Coming back home was a bit of a reverse culture shock. | Terugkomen was een beetje een omgekeerde cultuurschok.
My time abroad changed the way I see things. | Mijn tijd in het buitenland heeft mijn kijk op dingen veranderd.
Working abroad looks great on your résumé. | Werken in het buitenland staat goed op je cv.
It's made me much more independent. | Het heeft me veel zelfstandiger gemaakt.
I've learned to adapt to new situations. | Ik heb geleerd me aan te passen aan nieuwe situaties.
My English improved so much. | Mijn Engels is zo veel beter geworden.
I'd recommend it to anyone. | Ik zou het iedereen aanraden.
Do your research before you go. | Doe je onderzoek voordat je gaat.
Make sure you have some savings first. | Zorg eerst voor wat spaargeld.
Be prepared for things to go wrong. | Wees erop voorbereid dat er dingen misgaan.
Don't be afraid to ask for help. | Wees niet bang om hulp te vragen.
It's okay to feel lost sometimes. | Het is oké om je soms verloren te voelen.
Every day is a learning experience. | Elke dag is een leerervaring.
I've grown so much since I moved here. | Ik ben zo gegroeid sinds ik hier woon.
I'm thinking about going home for good. | Ik denk erover voorgoed terug naar huis te gaan.
I don't know where home is anymore. | Ik weet niet meer waar thuis is.
Part of me will always belong here. | Een deel van mij zal altijd hier thuishoren.
How do I apply for a tax number? | Hoe vraag ik een fiscaal nummer aan?
I'm still waiting for my work permit. | Ik wacht nog op mijn werkvergunning.
Could you recommend a good area to live in? | Kunt u een goede buurt aanraden om te wonen?
What documents do I need for the work visa application? | Welke documenten heb ik nodig voor de aanvraag van het werkvisum?
Will the company handle my work permit application? | Regelt het bedrijf de aanvraag van mijn werkvergunning?
Do I need to get the visa before I arrive? | Moet ik het visum hebben voordat ik aankom?
I need my degree certificate and a police clearance certificate. | Ik heb mijn diploma en een verklaring omtrent het gedrag nodig.
Can my spouse come with me on a dependent visa? | Kan mijn echtgenoot mee met een visum voor gezinsleden?
Is my work permit tied to this employer? | Is mijn werkvergunning gekoppeld aan deze werkgever?
I have to apply for a residence permit within 30 days of arrival. | Ik moet binnen 30 dagen na aankomst een verblijfsvergunning aanvragen.
I'm going to the immigration office to pick up my ARC. | Ik ga naar het immigratiekantoor om mijn ARC op te halen.
My residence permit has to be renewed every year. | Mijn verblijfsvergunning moet elk jaar verlengd worden.
Can I leave and re-enter the country with my residence permit? | Kan ik met mijn verblijfsvergunning het land uit en weer in?
Which country will I pay income tax in? | In welk land betaal ik inkomstenbelasting?
Will I be a tax resident here if I stay more than 183 days? | Word ik hier fiscaal inwoner als ik langer dan 183 dagen blijf?
Do I still need to file a tax return in Taiwan? | Moet ik nog steeds belastingaangifte doen in Taiwan?
Can I claim a foreign tax credit for the tax I paid abroad? | Kan ik de belasting die ik in het buitenland heb betaald laten verrekenen?
Keep your pay slips and tax certificates from both countries. | Bewaar je loonstroken en belastingoverzichten uit beide landen.
Does the company provide visa sponsorship? | Biedt het bedrijf visumsponsoring aan?
Is there any relocation assistance? | Is er verhuisbegeleiding?
Does the company cover the visa and work permit fees? | Betaalt het bedrijf de kosten voor het visum en de werkvergunning?
Will the company provide a tax advisor to help with my tax return? | Regelt het bedrijf een belastingadviseur voor mijn aangifte?
Is there a tax equalization policy for overseas staff? | Is er een regeling voor belastingegalisatie voor uitgezonden personeel?
Does the package include housing and flights home? | Zijn huisvesting en vluchten naar huis inbegrepen in het pakket?
I'm looking for a one-bedroom apartment near the office. | Ik zoek een appartement met één slaapkamer dicht bij kantoor.
Is the apartment still available? | Is het appartement nog beschikbaar?
Can I schedule a viewing this weekend? | Kan ik dit weekend een bezichtiging plannen?
Are utilities included, or do I pay them separately? | Zijn gas, water en licht inbegrepen, of betaal ik die apart?
I just moved here, so I don't have a US credit history yet. | Ik ben hier net komen wonen, dus ik heb nog geen Amerikaanse kredietgeschiedenis.
I can show my offer letter and recent pay slips as proof of income. | Ik kan mijn aanbiedingsbrief en recente loonstroken laten zien als inkomensbewijs.
Would a larger deposit help since I don't have a credit score? | Zou een hogere borg helpen, omdat ik geen kredietscore heb?
My company will act as a guarantor for the lease. | Mijn bedrijf staat borg voor het huurcontract.
Is there a penalty for breaking the lease early? | Is er een boete als ik het huurcontract vroegtijdig opzeg?
Are pets allowed, and is there a pet deposit? | Zijn huisdieren toegestaan, en is er een borg voor huisdieren?
Who do I call if something needs to be repaired? | Wie bel ik als er iets gerepareerd moet worden?
I'd like to open a checking account. | Ik wil graag een betaalrekening openen.
Can I open an account without a Social Security number? | Kan ik een rekening openen zonder burgerservicenummer van de VS (SSN)?
I have my passport, visa and a copy of my lease. | Ik heb mijn paspoort, visum en een kopie van mijn huurcontract.
Is there a monthly fee, and how can I avoid it? | Zijn er maandelijkse kosten, en hoe kan ik die vermijden?
I'd like to set up direct deposit for my paycheck. | Ik wil mijn salaris graag rechtstreeks laten storten.
Can I get a debit card today? | Kan ik vandaag een betaalpas krijgen?
How much does it cost to send money to Taiwan? | Wat kost het om geld naar Taiwan te sturen?
How can I start building my credit score? | Hoe kan ik beginnen met het opbouwen van een kredietscore?
Can I drive in the US with my Taiwanese license? | Mag ik in de VS rijden met mijn Taiwanese rijbewijs?
How long is my international driving permit valid here? | Hoe lang is mijn internationaal rijbewijs hier geldig?
Once you become a resident, you usually need a local license. | Zodra je inwoner bent, heb je meestal een lokaal rijbewijs nodig.
I need to make an appointment at the DMV. | Ik moet een afspraak maken bij de DMV.
What documents do I need to bring for a driver's license? | Welke documenten moet ik meenemen voor een rijbewijs?
You'll need your passport, I-94, Social Security number and two proofs of address. | Je hebt je paspoort, I-94, SSN en twee adresbewijzen nodig.
Can I take the knowledge test in Chinese? | Kan ik het theorie-examen in het Chinees doen?
Can I use my own car for the road test? | Mag ik mijn eigen auto gebruiken voor het praktijkexamen?
I passed the road test on my first try! | Ik ben in één keer geslaagd voor het praktijkexamen!
Always stop for a school bus with its red lights flashing. | Stop altijd voor een schoolbus met knipperende rode lichten.
Should I buy a new car or a used one? | Moet ik een nieuwe of een tweedehands auto kopen?
Can I take it for a test drive? | Mag ik een proefrit maken?
How many miles are on it? | Hoeveel mijl staat er op de teller?
Has this car ever been in an accident? | Is deze auto ooit bij een ongeluk betrokken geweest?
Can I have a mechanic inspect it before I buy it? | Mag ik hem door een monteur laten keuren voordat ik hem koop?
What's the out-the-door price, including tax and fees? | Wat is de totaalprijs, inclusief belasting en kosten?
I don't need the extended warranty, thanks. | Ik heb de verlengde garantie niet nodig, dank u.
I'm going to pay cash, so I don't need financing. | Ik betaal contant, dus ik heb geen financiering nodig.
I need car insurance before I can drive it off the lot. | Ik heb een autoverzekering nodig voordat ik ermee weg kan rijden.
Car insurance is expensive because I have no US driving record. | De autoverzekering is duur omdat ik geen Amerikaanse rijgeschiedenis heb.
`,
});

// ---------- 高級 Advanced ----------
addDutch("overseas", {
  words: `
expatriate | de expat | De expatgemeenschap hier is erg actief.
cross-cultural | intercultureel | Interculturele communicatie vraagt oefening.
assimilate | assimileren | Sommige nieuwkomers assimileren sneller dan anderen.
global mobility | de internationale mobiliteit | Ons team voor internationale mobiliteit regelt verhuizingen.
tax residency | de fiscale woonplaats | Controleer je fiscale woonplaats voordat je verhuist.
repatriation | de repatriëring | Terugkeren kan moeilijker zijn dan vertrekken.
overseas assignment | de uitzending naar het buitenland | Ze accepteerde een uitzending van drie jaar naar het buitenland.
relocation package | het verhuispakket | Het verhuispakket dekt vluchten en huisvesting.
dual citizenship | de dubbele nationaliteit | Ze heeft de dubbele nationaliteit van Canada en Taiwan.
permanent residency | de permanente verblijfsvergunning | Hij vroeg na vijf jaar een permanente verblijfsvergunning aan.
credential | de kwalificatie; het diploma | Mijn verpleegkundige diploma's werden niet erkend.
brain drain | de braindrain | Lage salarissen veroorzaken een braindrain.
talent shortage | het tekort aan talent | Duitsland kampt met een tekort aan IT-talent.
diaspora | de diaspora | De Taiwanese diaspora is actief in Californië.
remittance | de geldovermaking naar huis | Veel arbeidsmigranten sturen geld naar huis.
integration | de integratie | Taallessen helpen bij de integratie.
xenophobia | de vreemdelingenhaat | Vreemdelingenhaat maakt het leven moeilijker voor migranten.
discrimination | de discriminatie | Discriminatie op het werk is verboden.
acculturation | de acculturatie | Acculturatie is een geleidelijk proces.
third culture kid | het third culture kid | Als third culture kid voelt ze zich overal thuis.
reverse culture shock | de omgekeerde cultuurschok | De omgekeerde cultuurschok verraste me toen ik thuiskwam.
digital nomad | de digitale nomade | Digitale nomaden werken vaak vanuit Bali of Chiang Mai.
double taxation | de dubbele belasting | Het verdrag voorkomt dubbele belasting.
labor law | het arbeidsrecht | Het arbeidsrecht verschilt per land.
non-compete | het concurrentiebeding | Ik heb een concurrentiebeding getekend.
multinational | de multinational | Hij werkt voor een multinational in Shanghai.
localization | de lokalisatie | Lokalisatie betekent producten aanpassen aan lokale markten.
hardship posting | de standplaats met moeilijke omstandigheden | Een standplaats met moeilijke omstandigheden levert extra loon op.
cultural intelligence | de culturele intelligentie | Culturele intelligentie is essentieel voor internationale leiders.
glass ceiling | het glazen plafond | Buitenlandse medewerkers stuiten soms op een glazen plafond.
migrant worker | de arbeidsmigrant | Arbeidsmigranten zijn onmisbaar voor de fabrieken in Taiwan.
bureaucracy | de bureaucratie | Omgaan met bureaucratie in het buitenland vraagt geduld.
host country | het gastland | Respecteer de wetten van je gastland.
expat bubble | de expatbubbel | Het is makkelijk om in een expatbubbel te leven.
code-switching | het codewisselen | Codewisselen is vanzelfsprekend voor tweetalige medewerkers.
cultural humility | de culturele bescheidenheid | Culturele bescheidenheid betekent bereid zijn om te leren.
high-context culture | de hoge-contextcultuur | Japan is een hoge-contextcultuur.
low-context culture | de lage-contextcultuur | Duitsland is een lage-contextcultuur.
saving face | gezichtsverlies voorkomen | Gezichtsverlies voorkomen is belangrijk op veel Aziatische werkplekken.
power distance | de machtsafstand | Grote machtsafstand betekent dat werknemers hun baas zelden tegenspreken.
culture fit | de culturele match | Ze wezen hem af vanwege een slechte culturele match.
global citizen | de wereldburger | Door in het buitenland te wonen werd ik een wereldburger.
identity crisis | de identiteitscrisis | Veel terugkeerders maken een identiteitscrisis door.
belonging | het gevoel ergens bij te horen | Het duurde jaren voordat ik het gevoel had ergens bij te horen.
naturalization | de naturalisatie | Voor naturalisatie moet je jaren in het land wonen.
asylum | het asiel | Ze vroegen asiel aan nadat ze de oorlog waren ontvlucht.
refugee | de vluchteling | De vluchtelingencrisis zette de Europese grenzen onder druk.
deportation | de uitzetting | Langer blijven dan je visum toestaat kan tot uitzetting leiden.
overstay | te lang blijven | Blijf niet langer dan je visum toestaat.
undocumented | ongedocumenteerd | Ongedocumenteerde werknemers hebben weinig bescherming.
quota | het quotum | Er is een quotum voor buitenlandse werknemers.
points-based | op punten gebaseerd | Canada heeft een op punten gebaseerd immigratiesysteem.
skilled worker | de geschoolde werknemer | Het visum is bedoeld voor geschoolde werknemers.
Gold Card | de Gold Card (Taiwanese werkvergunning voor talent) | De Taiwanese Gold Card trekt buitenlandse professionals aan.
offshoring | het offshoren | Door offshoren verhuisden fabrieken naar Zuidoost-Azië.
nearshoring | het nearshoren | Nearshoren brengt de productie dichter bij huis.
cost-of-living adjustment | de toeslag voor levensonderhoud | Expats krijgen een toeslag voor de kosten van levensonderhoud.
hardship allowance | de toeslag voor moeilijke omstandigheden | De toeslag voor moeilijke omstandigheden is twintig procent van het salaris.
tax treaty | het belastingverdrag | Het belastingverdrag voorkomt dat je twee keer belasting betaalt.
social integration | de sociale integratie | Sociale integratie vraagt meer dan taalvaardigheid.
transnational | transnationaal | Veel gezinnen leiden nu een transnationaal leven.
circular migration | de circulaire migratie | Circulaire migratie is gunstig voor beide landen.
return migration | de terugkeermigratie | Terugkeermigratie neemt toe onder jonge Taiwanezen.
soft skills | de soft skills | Soft skills zijn in het buitenland nog belangrijker.
global mindset | de internationale blik | Werkgevers waarderen een internationale blik.
language proficiency | de taalvaardigheid | Taalvaardigheid beïnvloedt de kans op promotie.
integration course | de inburgeringscursus | Nieuwe inwoners moeten een inburgeringscursus volgen.
residence permit | de verblijfsvergunning | Mijn verblijfsvergunning is twee jaar geldig.
family reunification | de gezinshereniging | Visa voor gezinshereniging duren maanden.
dependent visa | het visum voor gezinsleden | Mijn kinderen kwamen met een visum voor gezinsleden.
spousal visa | het partnervisum | Ze vroeg een partnervisum aan.
sponsorship | de sponsoring | Voor deze functie is visumsponsoring nodig.
labor market test | de arbeidsmarkttoets | Werkgevers moeten eerst een arbeidsmarkttoets doorstaan.
credential recognition | de diplomawaardering | Diplomawaardering kan een jaar duren.
underemployment | de onderbenutting | Onderbenutting komt vaak voor bij hoogopgeleide migranten.
deskilling | de dekwalificatie | Dekwalificatie treedt op als migranten hun opleiding niet kunnen gebruiken.
exploitation | de uitbuiting | Arbeidswetten beschermen werknemers tegen uitbuiting.
debt bondage | de schuldslavernij | Hoge kosten kunnen tot schuldslavernij leiden.
recruitment fee | de wervingskosten | Werknemers betalen vaak enorme wervingskosten.
human trafficking | de mensenhandel | Mensenhandel is een ernstig misdrijf.
forced labor | de dwangarbeid | Dwangarbeid bestaat nog steeds in sommige sectoren.
ethical recruitment | de ethische werving | Ethische werving betekent geen kosten voor werknemers.
migrant rights | de rechten van migranten | Ngo's voeren campagne voor de rechten van migranten.
trailing spouse | de meeverhuizende partner | Haar man werd een meeverhuizende partner.
dual-career couple | het tweeverdienersstel met carrières | Naar het buitenland verhuizen is moeilijk voor een stel waarin beiden carrière maken.
expat package | het expatpakket | Zijn expatpakket dekt het schoolgeld.
local-plus | lokaal-plus | Ze werd aangenomen met een lokaal-pluscontract.
cost-of-living index | de index van de kosten van levensonderhoud | De stad scoort hoog op de index van de kosten van levensonderhoud.
home leave | het thuisverlof | Expats krijgen één keer per jaar thuisverlof.
rotation | de rotatie | Het programma omvat een rotatie door drie landen.
secondment | de detachering | Ze is zes maanden gedetacheerd in Londen.
global talent | het internationale talent | Landen concurreren om internationaal talent.
talent visa | het talentvisum | Hij kreeg een talentvisum voor AI-onderzoekers.
startup visa | het startupvisum | Het startupvisum trekt buitenlandse oprichters aan.
nomad visa | het nomadenvisum | Portugal biedt een nomadenvisum voor werknemers op afstand.
tax haven | het belastingparadijs | Hij verplaatste zijn bedrijf naar een belastingparadijs.
foreign income | het buitenlands inkomen | Moet je buitenlands inkomen aangeven?
pension portability | de overdraagbaarheid van pensioen | De overdraagbaarheid van pensioen is belangrijk voor mobiele werknemers.
heritage language | de erfgoedtaal | Haar kinderen verliezen hun erfgoedtaal.
hybrid identity | de hybride identiteit | Door in het buitenland te wonen kreeg ze een hybride identiteit.
go native | helemaal inburgeren | Na vijf jaar begon hij helemaal in te burgeren.
a stranger in a strange land | een vreemdeling in een vreemd land | Ik was een vreemdeling in een vreemd land.
there's no place like home | oost west, thuis best | Oost west, thuis best.
out of your element | niet in je element | In het begin voel je je misschien niet in je element.
burn your bridges | je schepen achter je verbranden | Verbrand je schepen thuis niet achter je.
the land of opportunity | het land van de onbegrensde mogelijkheden | Ze zien het als het land van de onbegrensde mogelijkheden.
a leap in the dark | een sprong in het diepe | Naar het buitenland verhuizen was een sprong in het diepe.
uproot | ontwortelen | Het is moeilijk om je gezin te ontwortelen.
greener pastures | groenere weiden | Hij vertrok naar groenere weiden.
a melting pot | een smeltkroes | Toronto is een smeltkroes.
a home away from home | een tweede thuis | Dit café is een tweede thuis.
lose touch | het contact verliezen | Verlies het contact met vrienden thuis niet.
cut the cord | de navelstreng doorknippen | Door naar het buitenland te verhuizen kon ik de navelstreng doorknippen.
L-1 visa | het L-1-visum | Mijn bedrijf plaatst me met een L-1-visum over naar het kantoor in de VS.
H-1B | het H-1B-visum | Voor het H-1B-visum is er elk jaar een loting, dus er is geen garantie.
E-2 visa | het E-2-visum | Als sleutelwerknemer van een Taiwanees bedrijf kreeg hij een E-2-visum.
AIT | het AIT (Amerikaanse vertegenwoordiging in Taiwan) | Mijn visumgesprek is volgende dinsdag bij het AIT in Taipei.
I-94 | het I-94 (inreisregistratie) | Controleer je I-94 online om te zien hoe lang je mag blijven.
SSN | het Amerikaanse burgerservicenummer (SSN) | Je hebt een SSN nodig voordat je salaris kunt ontvangen.
ITIN | het ITIN (fiscaal nummer zonder SSN) | Mijn vrouw mag hier niet werken, dus ze vroeg een ITIN aan voor onze gezamenlijke aangifte.
substantial presence test | de toets van wezenlijke aanwezigheid | Als je aan de toets van wezenlijke aanwezigheid voldoet, behandelt de IRS je als inwoner.
1040-NR | het aangifteformulier 1040-NR | Als niet-inwoner vult hij formulier 1040-NR in in plaats van het gewone 1040.
dual-status | de dubbele status | In het jaar van aankomst moet je misschien aangifte doen met een dubbele status.
state income tax | de inkomstenbelasting van de staat | Texas heft geen inkomstenbelasting van de staat, Californië wel.
FICA | de FICA-premies | De FICA-premies dekken Social Security en Medicare.
W-4 | het formulier W-4 | Vul op je eerste dag een W-4 in, zodat er genoeg belasting wordt ingehouden.
FBAR | de FBAR-melding | Als je buitenlandse rekeningen samen meer dan 10.000 dollar bevatten, moet je een FBAR indienen.
health plan | de zorgverzekering | Het bedrijf biedt drie zorgverzekeringen om uit te kiezen.
open enrollment | de periode om te wisselen | Je kunt je zorgverzekering alleen in de jaarlijkse wisselperiode aanpassen.
copay | de vaste eigen bijdrage | Mijn vaste eigen bijdrage voor een doktersbezoek is 25 dollar.
coinsurance | de procentuele eigen bijdrage | Na het eigen risico betaal ik een eigen bijdrage van 20 procent.
out-of-pocket maximum | het maximale eigen risico per jaar | Zodra je het maximale eigen risico bereikt, betaalt de verzekering alles.
in-network | binnen het netwerk | Zorg dat de dokter binnen het netwerk valt, anders kost het veel meer.
out-of-network | buiten het netwerk | Zorg buiten het netwerk wordt vaak helemaal niet vergoed.
HMO | de HMO (verzekering met verwijzing) | Met een HMO heb je een verwijzing nodig voor een specialist.
PPO | de PPO (verzekering met vrije artsenkeuze) | Een PPO is duurder, maar je kunt zonder verwijzing naar een specialist.
primary care physician | de huisarts | Je eerste stap is een huisarts kiezen.
urgent care | de spoedpost | Ga met een verstuikte enkel naar de spoedpost in plaats van naar de spoedeisende hulp.
HSA | de zorgspaarrekening (HSA) | Ik stort bruto geld op mijn zorgspaarrekening om medische rekeningen te betalen.
explanation of benefits | het vergoedingsoverzicht | Het vergoedingsoverzicht laat zien wat de verzekering heeft betaald.
telehealth | het consult op afstand | Ik had een consult op afstand voor mijn keelpijn en kreeg dezelfde dag een recept.
pre-approval | de voorlopige hypotheekgoedkeuring | Zorg voor een voorlopige hypotheekgoedkeuring voordat je huizen gaat bekijken.
loan officer | de hypotheekadviseur | Onze hypotheekadviseur zei dat we binnen 45 dagen konden passeren.
fixed-rate mortgage | de hypotheek met vaste rente | Met een hypotheek met 30 jaar vaste rente blijft je maandlast elke maand gelijk.
adjustable-rate mortgage | de hypotheek met variabele rente | Een hypotheek met variabele rente begint lager, maar kan later stijgen.
PMI | de hypotheekverzekering (PMI) | Als je minder dan 20 procent inbrengt, betaal je meestal PMI.
jumbo loan | de jumbohypotheek | Huizen hier zijn zo duur dat de meeste kopers een jumbohypotheek nodig hebben.
earnest money | het waarborggeld | We stortten 5.000 dollar waarborggeld bij ons bod.
home inspection | de bouwkundige keuring | Bij de bouwkundige keuring werd een lek in het dak gevonden.
inspection contingency | de ontbindende voorwaarde voor keuring | Ons bod had een ontbindende voorwaarde voor de keuring, dus we konden afhaken.
title insurance | de eigendomsverzekering | Een eigendomsverzekering beschermt je als iemand anders het pand opeist.
homeowners insurance | de opstalverzekering | De geldverstrekker sluit de lening niet af zonder opstalverzekering.
HOA fee | de VvE-bijdrage | De VvE-bijdrage is 300 dollar per maand en dekt het zwembad.
`,
  phrases: `
My credentials aren't recognized here, so I had to get recertified. | Mijn diploma's worden hier niet erkend, dus ik moest opnieuw gecertificeerd worden.
Working abroad has broadened my perspective. | Werken in het buitenland heeft mijn blik verruimd.
Reverse culture shock hit me harder than I expected. | De omgekeerde cultuurschok kwam harder aan dan ik had verwacht.
Moving abroad forces you to question assumptions you never knew you had. | Naar het buitenland verhuizen dwingt je aannames in twijfel te trekken waarvan je niet wist dat je ze had.
Cultural adaptation tends to follow a predictable curve. | Culturele aanpassing volgt meestal een voorspelbare curve.
The honeymoon phase rarely lasts more than a few months. | De wittebroodsweken duren zelden langer dan een paar maanden.
Reverse culture shock can be harder than the original move. | Een omgekeerde cultuurschok kan zwaarder zijn dan de oorspronkelijke verhuizing.
Third culture kids often struggle to answer where they're from. | Third culture kids weten vaak niet goed te zeggen waar ze vandaan komen.
Living between two cultures can feel like belonging to neither. | Leven tussen twee culturen kan voelen alsof je bij geen van beide hoort.
Language proficiency shapes how much of yourself you can express. | Je taalvaardigheid bepaalt hoeveel van jezelf je kunt uiten.
I feel like a slightly different person in each language. | In elke taal voel ik me een iets ander persoon.
Humor is the last thing to translate across cultures. | Humor is het laatste wat zich tussen culturen laat vertalen.
High-context and low-context cultures communicate very differently. | Hoge- en lage-contextculturen communiceren heel verschillend.
Saving face matters a great deal in some workplaces. | Gezichtsverlies voorkomen is op sommige werkplekken heel belangrijk.
Directness can be mistaken for rudeness, and vice versa. | Directheid kan worden aangezien voor onbeleefdheid, en andersom.
Feedback styles vary enormously across cultures. | De manier van feedback geven verschilt enorm per cultuur.
Hierarchy is far flatter in Scandinavian companies. | De hiërarchie is veel platter in Scandinavische bedrijven.
Decision-making by consensus can be frustratingly slow. | Besluitvorming op basis van consensus kan frustrerend traag zijn.
Building trust takes longer in relationship-based cultures. | Vertrouwen opbouwen duurt langer in culturen die op relaties gebaseerd zijn.
Understanding unwritten rules is key to fitting in. | De ongeschreven regels begrijpen is essentieel om erbij te horen.
Expats often live in a bubble that limits real integration. | Expats leven vaak in een bubbel die echte integratie beperkt.
Integration is a two-way process. | Integratie is een proces van twee kanten.
Host societies need to make newcomers feel welcome. | De ontvangende samenleving moet nieuwkomers welkom laten voelen.
Foreign workers often face subtle discrimination. | Buitenlandse werknemers krijgen vaak te maken met subtiele discriminatie.
A foreign accent can unfairly affect how competent you seem. | Een buitenlands accent kan oneerlijk beïnvloeden hoe bekwaam je overkomt.
The glass ceiling can be even thicker for immigrants. | Het glazen plafond kan voor immigranten nog dikker zijn.
Credential recognition remains a major barrier for skilled migrants. | Diplomaerkenning blijft een groot obstakel voor hoogopgeleide migranten.
Many highly qualified immigrants end up underemployed. | Veel hoogopgeleide immigranten werken uiteindelijk onder hun niveau.
Brain drain deprives developing countries of talent. | Braindrain ontneemt ontwikkelingslanden hun talent.
Brain circulation can benefit both home and host countries. | Talentcirculatie kan gunstig zijn voor zowel het thuisland als het gastland.
Remittances are a lifeline for many economies. | Geldovermakingen van migranten zijn een levenslijn voor veel economieën.
Migrant workers are the backbone of many industries. | Arbeidsmigranten zijn de ruggengraat van veel sectoren.
Recruitment agencies sometimes charge exploitative fees. | Wervingsbureaus rekenen soms uitbuitende tarieven.
Debt bondage traps workers in abusive situations. | Schuldslavernij houdt werknemers vast in misbruiksituaties.
Tying visas to a single employer creates a power imbalance. | Visa koppelen aan één werkgever zorgt voor een machtsongelijkheid.
Labor protections for domestic workers are often weak. | De arbeidsbescherming van huishoudelijk personeel is vaak zwak.
Language barriers make it harder to report abuse. | Taalbarrières maken het moeilijker om misbruik te melden.
NGOs play a vital role in supporting migrant workers. | Ngo's spelen een cruciale rol bij het ondersteunen van arbeidsmigranten.
Immigration policy is increasingly politicized. | Immigratiebeleid wordt steeds meer gepolitiseerd.
Aging societies will need more foreign workers. | Vergrijzende samenlevingen zullen meer buitenlandse werknemers nodig hebben.
Points-based systems favor highly skilled applicants. | Puntensystemen bevoordelen hoogopgeleide aanvragers.
Digital nomad visas are attracting remote workers. | Visa voor digitale nomaden trekken werknemers op afstand aan.
Remote work lets you earn a foreign salary from anywhere. | Door op afstand te werken kun je overal een buitenlands salaris verdienen.
Tax residency rules can get complicated for nomads. | De regels voor fiscale woonplaats kunnen ingewikkeld worden voor nomaden.
Double taxation agreements prevent you from paying twice. | Verdragen ter voorkoming van dubbele belasting zorgen dat je niet twee keer betaalt.
Pension rights may not transfer between countries. | Pensioenrechten zijn misschien niet overdraagbaar tussen landen.
Social security agreements protect mobile workers. | Socialezekerheidsverdragen beschermen mobiele werknemers.
Expat packages have become far less generous. | Expatpakketten zijn veel minder royaal geworden.
Local-plus contracts are replacing full expat packages. | Lokaal-pluscontracten vervangen volledige expatpakketten.
Trailing spouses often sacrifice their own careers. | Meeverhuizende partners offeren vaak hun eigen carrière op.
Dual-career couples face hard choices about relocation. | Stellen waarin beiden carrière maken staan voor moeilijke keuzes bij een verhuizing.
Assignments often fail because the family can't adjust. | Uitzendingen mislukken vaak doordat het gezin niet kan wennen.
Cross-cultural training should be offered before departure. | Interculturele training zou vóór vertrek aangeboden moeten worden.
Repatriation is often poorly managed by employers. | Repatriëring wordt door werkgevers vaak slecht begeleid.
Returnees often feel their overseas experience isn't valued. | Terugkeerders hebben vaak het gevoel dat hun buitenlandervaring niet gewaardeerd wordt.
Many returnees leave their company within a year. | Veel terugkeerders verlaten hun bedrijf binnen een jaar.
Global mobility is a strategic priority for multinationals. | Internationale mobiliteit is een strategische prioriteit voor multinationals.
Working across time zones demands flexibility from everyone. | Werken over tijdzones heen vraagt flexibiliteit van iedereen.
Global teams need a shared working language. | Internationale teams hebben een gemeenschappelijke werktaal nodig.
Non-native speakers often contribute less in meetings. | Niet-moedertaalsprekers dragen vaak minder bij in vergaderingen.
Native speakers should slow down and avoid idioms. | Moedertaalsprekers moeten langzamer praten en uitdrukkingen vermijden.
Global English is not the same as native English. | Internationaal Engels is niet hetzelfde als het Engels van moedertaalsprekers.
Intelligibility matters more than a native-like accent. | Verstaanbaarheid is belangrijker dan een accent als een moedertaalspreker.
Code-switching between languages becomes second nature. | Wisselen tussen talen wordt een tweede natuur.
Maintaining your mother tongue abroad takes deliberate effort. | Je moedertaal onderhouden in het buitenland vraagt bewuste inspanning.
Children of migrants often lose their heritage language. | Kinderen van migranten verliezen vaak hun erfgoedtaal.
Diaspora communities preserve traditions far from home. | Diasporagemeenschappen bewaren tradities ver van huis.
Food is often the strongest link to home. | Eten is vaak de sterkste band met thuis.
Homesickness tends to hit hardest during holidays. | Heimwee slaat meestal het hardst toe tijdens de feestdagen.
Loneliness is one of the most underestimated risks of moving abroad. | Eenzaamheid is een van de meest onderschatte risico's van emigreren.
Building a support network should be a priority. | Een steunnetwerk opbouwen zou een prioriteit moeten zijn.
Mental health services in a foreign language can be hard to access. | Geestelijke gezondheidszorg in een vreemde taal kan moeilijk toegankelijk zijn.
Navigating bureaucracy in a foreign language is exhausting. | Je weg vinden in de bureaucratie in een vreemde taal is uitputtend.
Patience is the most important skill for living abroad. | Geduld is de belangrijkste vaardigheid om in het buitenland te wonen.
You have to be comfortable with not understanding everything. | Je moet het oké vinden dat je niet alles begrijpt.
Being an outsider gives you a fresh perspective. | Een buitenstaander zijn geeft je een frisse blik.
Living abroad makes you more aware of your own culture. | In het buitenland wonen maakt je bewuster van je eigen cultuur.
You start to see your home country through foreign eyes. | Je gaat je thuisland door buitenlandse ogen zien.
Global experience is highly valued in senior roles. | Internationale ervaring wordt zeer gewaardeerd in hogere functies.
Cultural intelligence is a genuine competitive advantage. | Culturele intelligentie is een echt concurrentievoordeel.
Overseas experience teaches resilience like nothing else. | Buitenlandervaring leert je veerkracht als niets anders.
Every move involves leaving something behind. | Bij elke verhuizing laat je iets achter.
Saying goodbye becomes a regular part of expat life. | Afscheid nemen wordt een vast onderdeel van het expatleven.
Friendships abroad are intense but often short-lived. | Vriendschappen in het buitenland zijn intens, maar vaak van korte duur.
Home becomes less a place than a feeling. | Thuis wordt minder een plek en meer een gevoel.
I've built a life here that I never expected. | Ik heb hier een leven opgebouwd dat ik nooit had verwacht.
Deciding whether to stay or return is never simple. | Beslissen of je blijft of teruggaat is nooit eenvoudig.
Ageing parents back home weigh heavily on many expats. | Ouder wordende ouders thuis wegen zwaar voor veel expats.
Citizenship rules determine whether you can ever truly settle. | Regels voor het staatsburgerschap bepalen of je je ooit echt kunt vestigen.
Dual nationality is not permitted in every country. | Een dubbele nationaliteit is niet in elk land toegestaan.
Visa uncertainty makes it hard to plan for the future. | Onzekerheid over je visum maakt het moeilijk om voor de toekomst te plannen.
Policy changes can upend migrants' lives overnight. | Beleidswijzigingen kunnen het leven van migranten van de ene op de andere dag op zijn kop zetten.
Migration has shaped every society in history. | Migratie heeft elke samenleving in de geschiedenis gevormd.
Diversity brings both richness and friction. | Diversiteit brengt zowel rijkdom als wrijving.
Immigrants contribute far more than they're often given credit for. | Immigranten dragen veel meer bij dan vaak wordt erkend.
Openness to other cultures is a learned skill. | Openheid voor andere culturen is een aangeleerde vaardigheid.
The world feels smaller after you've lived in it. | De wereld voelt kleiner als je erin hebt gewoond.
Going abroad was the best decision I ever made. | Naar het buitenland gaan was de beste beslissing die ik ooit heb genomen.
Employers must not confiscate workers' passports. | Werkgevers mogen de paspoorten van werknemers niet innemen.
Ethical recruitment means workers pay no fees to get a job. | Ethische werving betekent dat werknemers niets betalen om een baan te krijgen.
My company is sending me to the US office for two years. | Mijn bedrijf zendt me voor twee jaar uit naar het kantoor in de VS.
Which visa will I be on, an L-1 or an H-1B? | Met welk visum ga ik, een L-1 of een H-1B?
To qualify for an L-1, you need at least one year with the company outside the US. | Voor een L-1 moet je minstens een jaar buiten de VS voor het bedrijf hebben gewerkt.
The H-1B lottery is in March, and the job can't start until October. | De H-1B-loting is in maart, en de baan kan pas in oktober beginnen.
I need to book a visa interview at AIT. | Ik moet een visumgesprek bij het AIT inplannen.
Can my family get L-2 visas to come with me? | Kan mijn gezin een L-2-visum krijgen om mee te gaan?
Will the company pay the visa and legal fees? | Betaalt het bedrijf de visum- en advocaatkosten?
After I land, I have to apply for a Social Security number. | Na aankomst moet ik een Social Security-nummer aanvragen.
Make sure the dates on your I-94 match your visa. | Zorg dat de data op je I-94 overeenkomen met je visum.
Will I be a US tax resident in my first year? | Ben ik in mijn eerste jaar fiscaal inwoner van de VS?
Residents for tax purposes are taxed on their worldwide income. | Fiscale inwoners worden belast over hun wereldinkomen.
US tax returns are due on April 15. | De Amerikaanse belastingaangifte moet uiterlijk 15 april binnen zijn.
I have to file both a federal and a state tax return. | Ik moet zowel een federale aangifte als een aangifte voor de staat indienen.
Do I still have to pay Social Security tax on an L-1? | Moet ik met een L-1 nog steeds Social Security-premie betalen?
Do I need to report my bank accounts in Taiwan? | Moet ik mijn bankrekeningen in Taiwan opgeven?
Will I still be a Taiwan tax resident while I'm in the US? | Blijf ik fiscaal inwoner van Taiwan terwijl ik in de VS ben?
In Taiwan, overseas income over one million NT dollars counts toward the basic income tax. | In Taiwan telt buitenlands inkomen boven één miljoen Taiwanese dollar mee voor de minimumbelasting.
Will the company pay for a tax firm to prepare my US returns? | Betaalt het bedrijf een belastingkantoor om mijn Amerikaanse aangiftes te verzorgen?
Is the housing allowance taxable in the US? | Is de woonvergoeding in de VS belast?
Will my US salary be grossed up to cover the extra tax? | Wordt mijn Amerikaanse salaris verhoogd om de extra belasting te dekken?
Which health plan should I choose, the HMO or the PPO? | Welke zorgverzekering moet ik kiezen, de HMO of de PPO?
How much is the monthly premium, and how much does the company pay? | Hoe hoog is de maandpremie, en hoeveel betaalt het bedrijf?
What's the deductible on this plan? | Wat is het eigen risico van deze verzekering?
Can I add my wife and son to my health plan? | Kan ik mijn vrouw en zoon aan mijn zorgverzekering toevoegen?
When does my coverage start? | Wanneer gaat mijn dekking in?
Does this plan cover dental and vision? | Dekt deze verzekering tandarts en oogzorg?
I'd like to make an appointment with a primary care physician. | Ik wil graag een afspraak maken met een huisarts.
Are you accepting new patients? | Neemt u nieuwe patiënten aan?
Is this clinic in-network for my insurance? | Valt deze kliniek binnen het netwerk van mijn verzekering?
The earliest appointment is in three weeks. | De eerste afspraak is over drie weken.
I'm a new patient, so I need to fill out some forms first. | Ik ben een nieuwe patiënt, dus ik moet eerst wat formulieren invullen.
How much will I have to pay for this visit? | Hoeveel moet ik voor dit consult betalen?
Should I go to urgent care or the emergency room? | Moet ik naar de spoedpost of naar de spoedeisende hulp?
Can you send the prescription to the pharmacy near my home? | Kunt u het recept naar de apotheek bij mij in de buurt sturen?
Is there a cheaper generic version of this medicine? | Is er een goedkopere generieke versie van dit medicijn?
I got a bill, but I think the insurance should have covered it. | Ik kreeg een rekening, maar ik denk dat de verzekering die had moeten betalen.
Don't pay a medical bill until you've checked the explanation of benefits. | Betaal een medische rekening pas als je het vergoedingsoverzicht hebt gecontroleerd.
Can I set up a payment plan for this bill? | Kan ik voor deze rekening een betalingsregeling treffen?
Medical care in the US is much more expensive than in Taiwan. | Medische zorg is in de VS veel duurder dan in Taiwan.
We're thinking about buying a house instead of renting. | We denken erover een huis te kopen in plaats van te huren.
Can I get a mortgage on an L-1 visa? | Kan ik met een L-1-visum een hypotheek krijgen?
I don't have much US credit history. Will that be a problem? | Ik heb weinig Amerikaanse kredietgeschiedenis. Is dat een probleem?
How much of a down payment do I need? | Hoeveel eigen geld moet ik inbrengen?
What's your current rate on a 30-year fixed? | Wat is uw huidige rente voor 30 jaar vast?
How much house can I afford with my income? | Hoe duur mag een huis zijn met mijn inkomen?
Our real estate agent sent us five new listings. | Onze makelaar heeft ons vijf nieuwe woningen gestuurd.
How long has the house been on the market? | Hoe lang staat het huis al te koop?
How much are the property taxes each year? | Hoeveel onroerendezaakbelasting betaal je per jaar?
Is the neighborhood in a good school district? | Ligt de buurt in een goed schooldistrict?
We'd like to make an offer below the asking price. | We willen graag een bod onder de vraagprijs doen.
The sellers accepted our offer! | De verkopers hebben ons bod geaccepteerd!
Can we ask the sellers to fix the roof before closing? | Kunnen we de verkopers vragen het dak te repareren vóór de overdracht?
The appraisal came in lower than the price. | De taxatie viel lager uit dan de prijs.
How much should I budget for closing costs? | Hoeveel moet ik reserveren voor de kosten koper?
When is the closing date? | Wanneer is de overdrachtsdatum?
Can I lock in the interest rate now? | Kan ik de rente nu vastzetten?
Should we sell the house when my assignment ends, or rent it out? | Moeten we het huis verkopen als mijn uitzending afloopt, of het verhuren?
`,
});
