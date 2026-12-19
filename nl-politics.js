// 荷蘭文對照（Nederlands）：政治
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
addDutch("politics", {
  words: `
vote | stemmen | Ik ga zaterdag stemmen.
president | de president | De president hield een toespraak.
government | de regering; de overheid | De overheid heeft een nieuw park aangelegd.
law | de wet | Iedereen moet zich aan de wet houden.
country | het land | Mijn land heeft veel bergen.
election | de verkiezing | De verkiezing is volgende maand.
people | het volk; de mensen | De mensen willen een beter leven.
leader | de leider | Zij is een sterke leider.
mayor | de burgemeester | De burgemeester opende de nieuwe bibliotheek.
city | de stad | Onze stad groeit snel.
flag | de vlag | Op de nationale feestdag hangen veel huizen de vlag uit.
freedom | de vrijheid | Vrijheid van meningsuiting is belangrijk.
rights | de rechten | Iedereen heeft gelijke rechten.
safe | veilig | We willen veilige straten.
army | het leger | Hij heeft een jaar in het leger gediend.
war | de oorlog | Niemand wil oorlog.
peace | de vrede | We hopen allemaal op vrede.
world | de wereld | De wereld verandert snel.
choose | kiezen | Kiezers kiezen hun leiders.
agree | het eens zijn | Ik ben het met je eens.
idea | het idee | Dat is een geweldig idee.
public | openbaar | De openbare bibliotheek is gratis.
citizen | de burger | Elke burger mag vanaf achttien jaar stemmen.
power | de macht | De president heeft veel macht.
fair | eerlijk | De verkiezing was vrij en eerlijk.
problem | het probleem | Het verkeer is een groot probleem in onze stad.
speech | de toespraak | De burgemeester hield een korte toespraak.
poor | arm | We moeten arme gezinnen helpen.
rich | rijk | Moeten rijke mensen meer belasting betalen?
change | de verandering | We hebben verandering nodig.
member | het lid | Zij is lid van de gemeenteraad.
promise | de belofte | Politici doen veel beloftes.
against | tegen | Veel mensen zijn tegen de nieuwe weg.
community | de gemeenschap; de buurt | We maken samen het buurtpark schoon.
king | de koning | De koning woont in een paleis.
queen | de koningin | De koningin zwaaide naar de menigte.
police | de politie | De politie zorgt voor onze veiligheid.
court | de rechtbank | De zaak kwam voor de rechtbank.
judge | de rechter | De rechter nam een eerlijke beslissing.
rule | de regel | Wie maakt de regels?
help | helpen | De overheid moet boeren helpen.
jobs | de banen | Mensen willen meer banen.
health | de gezondheid | Gezondheidszorg is belangrijk.
free | gratis | De schoollunch is hier gratis.
equal | gelijk | Alle mensen zijn gelijk.
voter | de kiezer | Elke kiezer heeft één stem.
win | winnen | Wie gaat de verkiezing winnen?
lose | verliezen | De burgemeester verliest deze keer misschien.
yes | ja | Ik stem ja op deze vraag.
no | nee | Veel mensen stemden nee.
group | de groep | Een kleine groep mensen bracht de verandering op gang.
talk | praten | De twee leiders praten morgen met elkaar.
listen | luisteren | Leiders moeten naar het volk luisteren.
nation | de natie | De natie viert vandaag feest.
border | de grens | De grens is gesloten.
soldier | de soldaat | De soldaat beschermt het land.
enemy | de vijand | Maak hem niet tot je vijand.
danger | het gevaar | De stad is in gevaar.
protect | beschermen | De wet beschermt kinderen.
pay | betalen | We betalen elk jaar belasting.
clean | schoon | We willen schone lucht.
build | bouwen | De stad gaat een nieuwe brug bouwen.
meet | ontmoeten | De twee presidenten ontmoeten elkaar in Parijs.
fight | vechten | Ze vechten voor vrijheid.
hope | hopen | We hopen op een betere toekomst.
office | het kantoor | Het kantoor van de burgemeester is op de bovenste verdieping.
national | nationaal | Vandaag is een nationale feestdag.
capital | de hoofdstad | Tokio is de hoofdstad van Japan.
prime minister | de premier; de minister-president | De premier bezocht de school.
governor | de gouverneur | De gouverneur hield een toespraak.
ballot box | de stembus | Doe je stem in de stembus.
ID card | de identiteitskaart | Neem je identiteitskaart mee om te stemmen.
poster | de poster; de affiche | Er hangen overal verkiezingsposters.
news | het nieuws | Ik kijk elke avond naar het nieuws.
TV | de tv | De president is op tv.
map | de kaart | Zoek ons land op de kaart.
island | het eiland | Taiwan is een eiland.
state | de staat | Elke staat heeft zijn eigen wetten.
city hall | het stadhuis | De burgemeester werkt op het stadhuis.
money | het geld | De overheid gebruikt belastinggeld.
school | de school | De stad heeft een nieuwe school gebouwd.
park | het park | We hebben meer parken nodig.
road | de weg | De overheid heeft de weg gerepareerd.
bridge | de brug | Ze hebben een nieuwe brug gebouwd.
hospital | het ziekenhuis | De stad heeft een ziekenhuis nodig.
plan | het plan | Wat is het plan van de burgemeester?
decide | beslissen | Het volk beslist.
lead | leiden | Wie gaat het land leiden?
follow | volgen; zich houden aan | Iedereen moet zich aan de wet houden.
ask | vragen | Verslaggevers stellen de president vragen.
answer | antwoorden | Hij gaf geen antwoord op de vraag.
true | waar | Is dat verhaal waar?
false | onwaar | Die bewering is onwaar.
right | het recht | Stemmen is je recht.
wrong | verkeerd; onrechtvaardig | Die wet is onrechtvaardig.
honest | eerlijk | We willen een eerlijke leider.
strong | sterk | We hebben een sterke economie nodig.
weak | zwak | De economie is zwak.
angry | boos | Mensen zijn boos over de prijzen.
happy | blij | Haar aanhangers zijn blij.
`,
  phrases: `
Are you going to vote? | Ga je stemmen?
I think it's a good idea. | Ik denk dat het een goed idee is.
I don't agree. | Ik ben het er niet mee eens.
Who is the president? | Wie is de president?
Who is the mayor of this city? | Wie is de burgemeester van deze stad?
The election is next month. | De verkiezing is volgende maand.
When is the election? | Wanneer is de verkiezing?
Did you vote? | Heb je gestemd?
I voted today. | Ik heb vandaag gestemd.
Where do I vote? | Waar moet ik stemmen?
I'm old enough to vote now. | Ik ben nu oud genoeg om te stemmen.
Everyone should vote. | Iedereen zou moeten stemmen.
Who will you vote for? | Op wie ga je stemmen?
That's a secret. | Dat is geheim.
Who won the election? | Wie heeft de verkiezing gewonnen?
She won the election. | Zij heeft de verkiezing gewonnen.
He lost the election. | Hij heeft de verkiezing verloren.
The votes are being counted. | De stemmen worden geteld.
This is a new law. | Dit is een nieuwe wet.
The government is building a new road. | De overheid legt een nieuwe weg aan.
Taxes are going up. | De belastingen gaan omhoog.
I pay my taxes. | Ik betaal mijn belasting.
The mayor gave a speech. | De burgemeester hield een toespraak.
The president is on TV. | De president is op tv.
I don't like politics. | Ik hou niet van politiek.
I'm interested in politics. | Ik ben geïnteresseerd in politiek.
Politics is complicated. | Politiek is ingewikkeld.
What do you think? | Wat vind jij?
I agree with you. | Ik ben het met je eens.
That's a good idea. | Dat is een goed idee.
That's not fair. | Dat is niet eerlijk.
Everyone has the right to speak. | Iedereen heeft het recht om te spreken.
People are protesting. | Mensen protesteren.
There's a protest downtown. | Er is een protest in het centrum.
They want change. | Ze willen verandering.
The police are here. | De politie is hier.
We live in a democracy. | We leven in een democratie.
Freedom is important. | Vrijheid is belangrijk.
Every vote counts. | Elke stem telt.
The country has a new leader. | Het land heeft een nieuwe leider.
The leaders had a meeting. | De leiders hadden een overleg.
The two countries are friends. | De twee landen zijn bevriend.
They signed an agreement. | Ze hebben een overeenkomst getekend.
I want peace. | Ik wil vrede.
War is terrible. | Oorlog is verschrikkelijk.
The army protects the country. | Het leger beschermt het land.
Taiwan is an island. | Taiwan is een eiland.
What's the capital city? | Wat is de hoofdstad?
This is the flag of our country. | Dit is de vlag van ons land.
I'm proud of my country. | Ik ben trots op mijn land.
The government helps poor people. | De overheid helpt arme mensen.
Schools are free here. | Scholen zijn hier gratis.
Healthcare is important. | Gezondheidszorg is belangrijk.
Prices are too high. | De prijzen zijn te hoog.
We need more jobs. | We hebben meer banen nodig.
We need cleaner air. | We hebben schonere lucht nodig.
Young people want a better future. | Jongeren willen een betere toekomst.
The candidates are on TV tonight. | De kandidaten zijn vanavond op tv.
Let's watch the debate. | Laten we naar het debat kijken.
What did he promise? | Wat heeft hij beloofd?
He promised lower taxes. | Hij beloofde lagere belastingen.
I don't trust him. | Ik vertrouw hem niet.
She is honest. | Zij is eerlijk.
The law says you can't do that. | Volgens de wet mag je dat niet doen.
Follow the rules. | Houd je aan de regels.
That's against the law. | Dat is tegen de wet.
The court made a decision. | De rechtbank heeft een beslissing genomen.
The judge is fair. | De rechter is eerlijk.
The city has a new park. | De stad heeft een nieuw park.
The city council meets on Monday. | De gemeenteraad vergadert op maandag.
Write to your representative. | Schrijf naar je volksvertegenwoordiger.
Join the meeting and share your ideas. | Kom naar de bijeenkomst en deel je ideeën.
I signed a petition. | Ik heb een petitie ondertekend.
Our school had a class election. | Onze school hield klassenverkiezingen.
I was elected class leader. | Ik ben gekozen tot klassenvertegenwoordiger.
Let's take a vote. | Laten we stemmen.
Raise your hand if you agree. | Steek je hand op als je het ermee eens bent.
Most people said yes. | De meeste mensen zeiden ja.
The majority wins. | De meerderheid wint.
Everyone is equal. | Iedereen is gelijk.
Men and women have the same rights. | Mannen en vrouwen hebben dezelfde rechten.
Be kind to everyone. | Wees aardig tegen iedereen.
People have different opinions. | Mensen hebben verschillende meningen.
It's okay to disagree. | Het is niet erg om het oneens te zijn.
Let's talk about it calmly. | Laten we er rustig over praten.
Don't fight about politics. | Maak geen ruzie over politiek.
Read the news every day. | Lees elke dag het nieuws.
Who makes the laws? | Wie maakt de wetten?
The parliament makes the laws. | Het parlement maakt de wetten.
The prime minister is visiting Japan. | De premier brengt een bezoek aan Japan.
The minister resigned. | De minister is afgetreden.
There's a holiday on election day. | Op verkiezingsdag is het een vrije dag.
Bring your ID card to vote. | Neem je identiteitskaart mee om te stemmen.
Polling stations open at eight. | De stembureaus gaan om acht uur open.
Put your ballot in the box. | Doe je stembiljet in de bus.
The results come out tonight. | De uitslag komt vanavond.
Who do you think will win? | Wie denk jij dat er wint?
Politics affects everyone. | Politiek raakt iedereen.
The government should listen to the people. | De overheid moet naar het volk luisteren.
I want a good leader. | Ik wil een goede leider.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("politics", {
  words: `
candidate | de kandidaat | Welke kandidaat steun jij?
policy | het beleid | Het nieuwe beleid helpt jonge gezinnen.
tax | de belasting | De regering wil de belastingen verhogen.
campaign | de campagne | De campagne begint in juli.
debate | het debat | Heb je gisteravond het debat gezien?
protest | het protest | Duizenden mensen deden mee aan het protest.
democracy | de democratie | Taiwan is een levendige democratie.
legislature | het parlement; de wetgevende macht | Het parlement keurde de begroting goed.
political party | de politieke partij | Welke politieke partij steun jij?
opposition | de oppositie | De oppositie bekritiseerde het plan.
ruling party | de regeringspartij | De regeringspartij verloor verschillende zetels.
minister | de minister | De minister van Volksgezondheid hield een persconferentie.
cabinet | het kabinet | Het kabinet vergadert elke donderdag.
constitution | de grondwet | De grondwet beschermt de vrijheid van meningsuiting.
referendum | het referendum | Het referendum werd niet aangenomen.
poll | de peiling | De laatste peiling laat een nek-aan-nekrace zien.
majority | de meerderheid | Het wetsvoorstel heeft een meerderheid nodig.
minority | de minderheid | Minderheidsgroepen hebben ook een stem nodig.
reform | de hervorming | Pensioenhervorming is een heet hangijzer.
corruption | de corruptie | De burgemeester werd gearresteerd wegens corruptie.
scandal | het schandaal | Het schandaal maakte een einde aan zijn carrière.
welfare | de sociale voorzieningen | Sociale voorzieningen helpen gezinnen met een laag inkomen.
immigration | de immigratie | Er wordt gedebatteerd over het immigratiebeleid.
economy | de economie | De economie is de grootste zorg van de kiezers.
unemployment | de werkloosheid | De jeugdwerkloosheid stijgt.
inflation | de inflatie | Door inflatie wordt alles duurder.
diplomacy | de diplomatie | Diplomatie is beter dan conflict.
ballot | het stembiljet | Vul je stembiljet duidelijk in.
turnout | de opkomst | De opkomst was meer dan zeventig procent.
spokesperson | de woordvoerder | Een regeringswoordvoerder ontkende het bericht.
approval rating | de populariteitscijfers | De populariteitscijfers van de president daalden.
lobby | lobbyen | Bedrijven lobbyen bij wetgevers voor gunstige regels.
term | de ambtstermijn | De president heeft een ambtstermijn van vier jaar.
council | de raad | De gemeenteraad vergadert op maandag.
councilor | het raadslid | Ons raadslid beantwoordde elke e-mail.
lawmaker | de wetgever; het parlementslid | Parlementsleden keurden de nieuwe wet goed.
bill | het wetsvoorstel | Het wetsvoorstel kwam door de eerste lezing.
amendment | het amendement; de wijziging | De wijziging heeft de steun van twee derde nodig.
recount | de hertelling | De kandidaat eiste een hertelling.
polling station | het stembureau | Het stembureau gaat om acht uur open.
absentee voting | het stemmen op afstand | Sommige landen staan stemmen op afstand toe.
platform | het verkiezingsprogramma | Zijn verkiezingsprogramma richt zich op huisvesting.
slogan | de slogan | Elke campagne heeft een pakkende slogan nodig.
rally | de bijeenkomst; de manifestatie | Duizenden mensen woonden de bijeenkomst bij.
supporter | de aanhanger | Aanhangers zwaaiden de hele nacht met vlaggen.
public opinion | de publieke opinie | De publieke opinie heeft zich tegen het plan gekeerd.
press release | het persbericht | De partij gaf een persbericht uit.
policymaker | de beleidsmaker | Beleidsmakers moeten iets doen aan klimaatverandering.
regulation | de regelgeving | Nieuwe regelgeving richt zich op online platforms.
subsidy | de subsidie | Boeren krijgen subsidie van de overheid.
pension | het pensioen | De pensioenhervorming leidde tot protesten.
minimum wage | het minimumloon | Het minimumloon is dit jaar gestegen.
human rights | de mensenrechten | Mensenrechten moeten beschermd worden.
equality | de gelijkheid | Gelijkheid in het huwelijk werd in 2019 wet.
justice | de rechtvaardigheid | Mensen marcheerden voor rechtvaardigheid.
national defense | de landsverdediging | De uitgaven voor landsverdediging stegen.
treaty | het verdrag | De twee landen ondertekenden een verdrag.
alliance | het bondgenootschap | Het bondgenootschap heeft dertig leden.
summit | de top | Wereldleiders kwamen bijeen op de top.
recall | de terugroepprocedure | Kiezers startten een terugroepprocedure tegen de burgemeester.
term limit | de termijnbeperking | De president mag maximaal twee termijnen dienen.
resignation | het ontslag; het aftreden | De minister bood zijn ontslag aan.
bribery | de omkoping | Hij werd aangeklaagd wegens omkoping.
budget deficit | het begrotingstekort | Het begrotingstekort blijft groeien.
public spending | de overheidsuitgaven | De overheidsuitgaven aan gezondheidszorg stegen.
civil servant | de ambtenaar | Mijn moeder is ambtenaar.
vice president | de vicepresident | De vicepresident ontving buitenlandse gasten.
premier | de premier | De premier kondigde een nieuwe begroting aan.
legislator | het parlementslid | Het parlementslid diende een nieuw wetsvoorstel in.
speaker | de voorzitter | De voorzitter opende de vergadering.
mayoral race | de burgemeestersverkiezing | De burgemeestersverkiezing is erg spannend.
primary | de voorverkiezing | Ze won de voorverkiezing van de partij.
nominee | de kandidaat | Hij is de presidentskandidaat van de partij.
running mate | de kandidaat voor het vicepresidentschap | Ze koos een jonge kandidaat voor het vicepresidentschap.
exit poll | de exitpoll | Exitpolls laten een spannende race zien.
vote count | de stemmentelling | De stemmentelling duurde de hele nacht.
concede | zijn nederlaag erkennen | Hij erkende om middernacht zijn nederlaag.
inauguration | de inauguratie; de beëdiging | De inauguratie is op 20 mei.
swearing-in | de beëdiging | De beëdigingsceremonie werd live uitgezonden.
transition | de machtsoverdracht | De machtsoverdracht verliep soepel.
press secretary | de woordvoerder | De woordvoerder beantwoordde vragen van journalisten.
interpellation | de interpellatie | De minister werd stevig geïnterpelleerd.
hearing | de hoorzitting | De commissie hield een hoorzitting over voedselveiligheid.
motion | de motie | De motie werd met een grote meerderheid aangenomen.
quorum | het quorum | De vergadering had geen quorum.
session | de zitting | De parlementaire zitting eindigt in mei.
agenda | de agenda | Huisvesting staat hoog op de agenda.
public hearing | de openbare hoorzitting | Bewoners spraken op de openbare hoorzitting.
petition | de petitie | Duizenden mensen ondertekenden de petitie.
sit-in | de sit-in | Studenten hielden een sit-in.
march | de mars | De mars trok door het stadscentrum.
riot police | de oproerpolitie; de ME | De ME stond langs de straat.
tear gas | het traangas | De politie gebruikte traangas tegen de menigte.
curfew | de avondklok | De stad stelde een avondklok in.
freedom of speech | de vrijheid van meningsuiting | De vrijheid van meningsuiting wordt door de wet beschermd.
free press | de vrije pers | Een vrije pers houdt leiders verantwoordelijk.
independence | de onafhankelijkheid | Het land vierde zijn onafhankelijkheid.
unification | de eenwording | Sommige partijen steunen eenwording, andere zijn ertegen.
cross-strait | over de Straat van Taiwan | De betrekkingen over de Straat van Taiwan beïnvloeden de handel.
foreign aid | de buitenlandse hulp | Het land stuurt buitenlandse hulp naar bondgenoten.
a political football | een politieke speelbal | Gezondheidszorg werd een politieke speelbal.
toe the line | in het gareel lopen | Leden moeten in het gareel lopen.
flip-flop | draaien; van standpunt veranderen | De senator draaide over belastingen.
mudslinging | het moddergooien | De campagne zat vol moddergooierij.
on the fence | twijfelend | Veel kiezers twijfelen nog.
throw your hat in the ring | je kandidaat stellen | Waarom stel je je niet kandidaat?
cross the aisle | samenwerken met de andere partij | Hij is bereid samen te werken met de andere partij.
red tape | de bureaucratie | Schaf de bureaucratie af.
smoke-filled room | de achterkamertjes | Het werd in de achterkamertjes beslist.
a hot potato | een heet hangijzer | Immigratie is een heet hangijzer.
spin doctor | de spindoctor | De spindoctors hebben het druk.
bite the bullet | door de zure appel heen bijten | De regering moet door de zure appel heen bijten.
landslide victory | de verpletterende overwinning | De kandidaat behaalde een verpletterende verkiezingsoverwinning.
overwhelming victory | de overweldigende overwinning | Het was een overweldigende overwinning voor de regeringspartij.
crushing victory | de klinkende overwinning | Ze behaalde een klinkende overwinning op haar rivaal.
`,
  phrases: `
What's your stance on this issue? | Wat is jouw standpunt over deze kwestie?
It's a controversial topic. | Het is een omstreden onderwerp.
I see your point, but... | Ik begrijp wat je bedoelt, maar...
Voter turnout was higher than expected. | De opkomst was hoger dan verwacht.
The polls suggest it's going to be a close race. | Volgens de peilingen wordt het een nek-aan-nekrace.
The ruling party lost its majority. | De regeringspartij is haar meerderheid kwijt.
The opposition has gained a lot of support. | De oppositie heeft veel steun gewonnen.
She's running for mayor. | Ze is kandidaat voor het burgemeesterschap.
He announced his candidacy yesterday. | Hij maakte gisteren zijn kandidatuur bekend.
The campaign is getting really negative. | De campagne wordt echt negatief.
They're spending millions on advertising. | Ze geven miljoenen uit aan reclame.
What's their position on immigration? | Wat is hun standpunt over immigratie?
I don't think they'll keep their promises. | Ik denk niet dat ze hun beloftes nakomen.
Politicians always say one thing and do another. | Politici zeggen altijd het een en doen het ander.
I'm undecided about who to vote for. | Ik weet nog niet op wie ik ga stemmen.
I usually vote for the same party. | Ik stem meestal op dezelfde partij.
I'm a swing voter. | Ik ben een zwevende kiezer.
Young people are more politically engaged than before. | Jongeren zijn politiek meer betrokken dan vroeger.
I watched the presidential debate last night. | Ik heb gisteravond het presidentsdebat gekeken.
Neither candidate really answered the question. | Geen van beide kandidaten beantwoordde de vraag echt.
He dodged the question about corruption. | Hij ontweek de vraag over corruptie.
The scandal could cost him the election. | Het schandaal kan hem de verkiezing kosten.
There have been calls for him to resign. | Er is opgeroepen tot zijn aftreden.
The minister has been accused of corruption. | De minister wordt beschuldigd van corruptie.
The investigation is still ongoing. | Het onderzoek loopt nog.
The bill was passed by a narrow margin. | Het wetsvoorstel werd met een kleine meerderheid aangenomen.
The new law takes effect next year. | De nieuwe wet treedt volgend jaar in werking.
The government has announced a new policy on housing. | De regering heeft nieuw woonbeleid aangekondigd.
The budget includes more spending on defense. | De begroting bevat meer uitgaven aan defensie.
They're raising the minimum wage. | Ze verhogen het minimumloon.
The pension reform was very controversial. | De pensioenhervorming was zeer omstreden.
Opinion is divided on the issue. | De meningen over deze kwestie zijn verdeeld.
There's a referendum next month. | Volgende maand is er een referendum.
I'm not sure how I'll vote on the referendum. | Ik weet niet zeker hoe ik ga stemmen bij het referendum.
Thousands of people took to the streets. | Duizenden mensen gingen de straat op.
The protest was peaceful. | Het protest verliep vreedzaam.
Freedom of speech is protected by the constitution. | De vrijheid van meningsuiting wordt beschermd door de grondwet.
The courts are independent of the government. | De rechtbanken zijn onafhankelijk van de regering.
The president has a four-year term. | De president heeft een ambtstermijn van vier jaar.
She's serving her second term. | Ze zit in haar tweede ambtstermijn.
The cabinet was reshuffled. | Het kabinet werd geherstructureerd.
He was appointed foreign minister. | Hij werd benoemd tot minister van Buitenlandse Zaken.
The legislature is in session. | Het parlement is in zitting.
The debate in parliament got heated. | Het debat in het parlement liep hoog op.
The two parties are deeply divided. | De twee partijen zijn sterk verdeeld.
They need to find common ground. | Ze moeten een gemeenschappelijke basis vinden.
The coalition government collapsed. | De coalitieregering is gevallen.
A snap election has been called. | Er zijn vervroegde verkiezingen uitgeschreven.
Local elections often focus on everyday issues. | Lokale verkiezingen draaien vaak om alledaagse kwesties.
The city is investing in public transport. | De stad investeert in het openbaar vervoer.
Taxpayers' money should be spent wisely. | Belastinggeld moet verstandig worden besteed.
The government needs to be more transparent. | De regering moet transparanter zijn.
Lobbyists have too much influence. | Lobbyisten hebben te veel invloed.
The media plays an important role in a democracy. | De media spelen een belangrijke rol in een democratie.
I try to read news from different sources. | Ik probeer nieuws uit verschillende bronnen te lezen.
Social media has changed how campaigns are run. | Sociale media hebben de manier waarop campagnes worden gevoerd veranderd.
There's a lot of misinformation going around. | Er gaat veel desinformatie rond.
The two leaders met to discuss trade. | De twee leiders kwamen bijeen om over handel te praten.
They agreed to cooperate on climate change. | Ze spraken af samen te werken op het gebied van klimaatverandering.
The talks ended without an agreement. | De besprekingen eindigden zonder akkoord.
Tensions between the two countries are rising. | De spanningen tussen de twee landen lopen op.
The government condemned the attack. | De regering veroordeelde de aanval.
Sanctions have been imposed on the country. | Er zijn sancties opgelegd aan het land.
The embassy has issued a travel warning. | De ambassade heeft een reiswaarschuwing uitgegeven.
Taiwan's international space is limited. | De internationale ruimte van Taiwan is beperkt.
Cross-strait relations are a key issue in every election. | De betrekkingen over de Straat van Taiwan zijn bij elke verkiezing een kernthema.
Many people want to maintain the status quo. | Veel mensen willen de status quo handhaven.
Human rights should be respected everywhere. | Mensenrechten moeten overal worden gerespecteerd.
Women are still underrepresented in politics. | Vrouwen zijn nog steeds ondervertegenwoordigd in de politiek.
I think we need more young politicians. | Ik vind dat we meer jonge politici nodig hebben.
I've never been very political. | Ik ben nooit erg politiek geweest.
I avoid talking about politics with my family. | Ik vermijd het om met mijn familie over politiek te praten.
We agreed to disagree. | We zijn het erover eens dat we het oneens zijn.
It's important to listen to the other side. | Het is belangrijk om naar de andere kant te luisteren.
Everyone is entitled to their own opinion. | Iedereen heeft recht op een eigen mening.
That's a matter of opinion. | Dat is een kwestie van smaak.
I'm not convinced by their argument. | Hun argument overtuigt me niet.
They make a good point, though. | Toch hebben ze een punt.
What's the government doing about housing prices? | Wat doet de regering aan de huizenprijzen?
The cost of living is the biggest issue for most voters. | De kosten van levensonderhoud zijn voor de meeste kiezers het belangrijkste thema.
The economy will decide this election. | De economie gaat deze verkiezing beslissen.
Unemployment has fallen this year. | De werkloosheid is dit jaar gedaald.
Inflation is hurting ordinary families. | De inflatie treft gewone gezinnen.
They promised to cut red tape for small businesses. | Ze beloofden de bureaucratie voor kleine bedrijven te verminderen.
The policy is popular with older voters. | Het beleid is populair bij oudere kiezers.
The policy has been criticized by environmental groups. | Het beleid is bekritiseerd door milieugroepen.
Public opinion has shifted on this issue. | De publieke opinie over deze kwestie is veranderd.
The government's approval rating has dropped. | De populariteit van de regering is gedaald.
He conceded defeat last night. | Hij erkende gisteravond zijn nederlaag.
She thanked her supporters in her victory speech. | Ze bedankte haar aanhangers in haar overwinningstoespraak.
The new government will be sworn in next month. | De nieuwe regering wordt volgende maand beëdigd.
There will be a peaceful transfer of power. | Er komt een vreedzame machtsoverdracht.
Democracy takes work to protect. | Democratie beschermen kost moeite.
Change takes time. | Verandering kost tijd.
I hope things get better. | Ik hoop dat het beter wordt.
It's our responsibility as citizens to stay informed. | Het is onze verantwoordelijkheid als burgers om op de hoogte te blijven.
Get involved in your community. | Zet je in voor je gemeenschap.
Make your voice heard. | Laat je stem horen.
The recall vote failed to reach the threshold. | De terugroepstemming haalde de drempel niet.
Both parties claim to represent the middle class. | Beide partijen zeggen de middenklasse te vertegenwoordigen.
The candidate won a landslide victory in the election. | De kandidaat behaalde een verpletterende verkiezingsoverwinning.
`,
});

// ---------- 高級 Advanced ----------
addDutch("politics", {
  words: `
legislation | de wetgeving | Nieuwe wetgeving zal de online privacy beschermen.
bipartisan | partijoverschrijdend | Het klimaatwetsvoorstel kreeg partijoverschrijdende steun.
polarization | de polarisatie | Politieke polarisatie maakt compromissen moeilijk.
accountability | de verantwoording | Kiezers eisen verantwoording van hun leiders.
grassroots | van onderop; de achterban | Het begon als een beweging van onderop.
sovereignty | de soevereiniteit | Het verdrag respecteert de soevereiniteit van elk land.
populism | het populisme | Populisme is wereldwijd in opkomst.
ideology | de ideologie | Hun ideologie bepaalt elk beleid.
partisan | partijdig | Het debat werd bitter partijdig.
gerrymandering | het manipuleren van kiesdistricten | Het manipuleren van kiesdistricten vertekent verkiezingsuitslagen.
filibuster | de filibuster | De senator begon een filibuster om het wetsvoorstel te blokkeren.
coalition | de coalitie | De partijen vormden een coalitieregering.
mandate | het mandaat | De verpletterende zege gaf haar een duidelijk mandaat.
incumbent | de zittende bestuurder | De zittende bestuurder won een tweede termijn.
constituency | het kiesdistrict; de achterban | Hij luistert altijd naar zijn achterban.
checks and balances | het systeem van checks and balances | Checks and balances voorkomen machtsmisbruik.
separation of powers | de scheiding der machten | De scheiding der machten staat in de grondwet.
judicial independence | de rechterlijke onafhankelijkheid | Rechterlijke onafhankelijkheid is essentieel voor de democratie.
civil liberties | de burgerlijke vrijheden | De nieuwe wet riep zorgen op over burgerlijke vrijheden.
authoritarian | autoritair | Autoritaire regimes leggen de pers vaak het zwijgen op.
geopolitics | de geopolitiek | Halfgeleiders staan nu centraal in de geopolitiek.
sanctions | de sancties | De VN legde het regime sancties op.
soft power | de soft power | Popcultuur is een bron van soft power.
transparency | de transparantie | Kiezers willen meer transparantie in de uitgaven.
rhetoric | de retoriek | Zijn retoriek was verdeeldheid zaaiend.
propaganda | de propaganda | Staatsmedia verspreidden propaganda tijdens de oorlog.
landslide | de verpletterende overwinning | Ze won met een verpletterende overwinning.
swing voter | de zwevende kiezer | Kandidaten richten zich in de laatste week op zwevende kiezers.
lame duck | de lameduck; de vertrekkende bestuurder | Een vertrekkende president heeft weinig invloed.
veto | het veto | De president kan een veto uitspreken over het wetsvoorstel.
impeachment | de afzettingsprocedure | De stemming over de afzetting mislukte.
electorate | het electoraat | Het electoraat is sterk verdeeld.
consensus | de consensus | De commissie bereikte consensus.
technocrat | de technocraat | Het kabinet zit vol technocraten.
demagogue | de demagoog | De demagoog speelde in op de angsten van kiezers.
nationalism | het nationalisme | Opkomend nationalisme baart de buurlanden zorgen.
isolationism | het isolationisme | Isolationisme wint aan steun.
multilateralism | het multilateralisme | De VN is afhankelijk van multilateralisme.
deterrence | de afschrikking | Afschrikking is bedoeld om oorlog te voorkomen.
escalation | de escalatie | Beide kanten willen escalatie vermijden.
de-escalation | de de-escalatie | Diplomaten drongen aan op de-escalatie.
status quo | de status quo | De meeste mensen geven de voorkeur aan de status quo.
self-determination | het zelfbeschikkingsrecht | Het volk heeft recht op zelfbeschikking.
rule of law | de rechtsstaat | De rechtsstaat beschermt iedereen.
due process | het eerlijk proces | Iedereen verdient een eerlijk proces.
oversight | het toezicht | Het parlement houdt toezicht op de uitgaven.
pork barrel | de cliëntelistische uitgaven | Critici noemden de uitgaven cliëntelistische politiek.
patronage | het cliëntelisme; de vriendjespolitiek | Benoemingen uit vriendjespolitiek ondermijnen het vertrouwen.
cronyism | de vriendjespolitiek | Vriendjespolitiek tiert welig op het ministerie.
kleptocracy | de kleptocratie | Het regime was een kleptocratie.
regime change | de regimewisseling | Een regimewisseling brengt zelden stabiliteit.
coup | de staatsgreep | Het leger pleegde een staatsgreep.
martial law | de staat van beleg | Taiwan hief in 1987 de staat van beleg op.
transitional justice | de overgangsjustitie | Overgangsjustitie pakt misstanden uit het verleden aan.
civil society | het maatschappelijk middenveld | Een sterk maatschappelijk middenveld houdt regeringen verantwoordelijk.
think tank | de denktank | Een denktank publiceerde het beleidsrapport.
fiscal policy | het begrotingsbeleid | Het begrotingsbeleid bepaalt de economische groei.
austerity | de bezuinigingen | Bezuinigingsmaatregelen snijden in de publieke diensten.
welfare state | de verzorgingsstaat | De Scandinavische landen zijn klassieke verzorgingsstaten.
redistribution | de herverdeling | Belastingen maken herverdeling van welvaart mogelijk.
electoral reform | de kiesstelselhervorming | Een hervorming van het kiesstelsel kan kleine partijen helpen.
proportional representation | de evenredige vertegenwoordiging | Evenredige vertegenwoordiging geeft kleine partijen zetels.
hung parliament | het parlement zonder meerderheid | De verkiezing leverde een parlement zonder meerderheid op.
caretaker government | de demissionaire regering | Een demissionaire regering bestuurt het land tot de verkiezingen.
realpolitik | de realpolitik | Realpolitik wint het vaak van idealen.
hawkish | havikachtig | De minister nam een havikachtig standpunt in.
polity | de staatsgemeenschap | Taiwan is een levendige democratische staatsgemeenschap.
suffrage | het kiesrecht | Vrouwen kregen in de twintigste eeuw kiesrecht.
enfranchise | kiesrecht geven | De hervorming geeft achttienjarigen kiesrecht.
disenfranchise | het kiesrecht ontnemen | Strenge identificatieregels kunnen kiezers in feite hun stemrecht ontnemen.
voter suppression | de kiezersonderdrukking | Critici noemen de nieuwe regels kiezersonderdrukking.
electoral fraud | de verkiezingsfraude | Er was geen bewijs van verkiezingsfraude.
foreign interference | de buitenlandse inmenging | Buitenlandse inmenging in verkiezingen is een groeiende dreiging.
cognitive warfare | de cognitieve oorlogvoering | Cognitieve oorlogvoering richt zich op de publieke opinie.
information warfare | de informatieoorlog | Informatieoorlogvoering zaait online verwarring.
gray zone | de grijze zone | Grijzezonetactieken blijven net onder open oorlog.
strategic ambiguity | de strategische ambiguïteit | Het beleid van strategische ambiguïteit bestaat al decennia.
balance of power | het machtsevenwicht | Het machtsevenwicht in Azië verschuift.
containment | de indamming | Indamming was de strategie van de Koude Oorlog.
hegemony | de hegemonie | De opkomende macht daagde de Amerikaanse hegemonie uit.
multipolar | multipolair | We gaan een multipolaire wereld binnen.
nonproliferation | de non-proliferatie | Het non-proliferatieverdrag beperkt kernwapens.
arms race | de wapenwedloop | In de regio is een wapenwedloop gaande.
rapprochement | de toenadering | De twee rivalen bereikten toenadering.
summitry | de topdiplomatie | Persoonlijke topdiplomatie lost diepe geschillen zelden op.
back channel | het informele kanaal | De gesprekken gingen via een informeel kanaal door.
bilateral | bilateraal | Ze ondertekenden een bilateraal handelsakkoord.
trade war | de handelsoorlog | De handelsoorlog trof boeren aan beide kanten.
tariff | het importtarief | De regering verhoogde de importtarieven op staal.
embargo | het embargo | Het wapenembargo is nog steeds van kracht.
decoupling | de ontkoppeling | Economische ontkoppeling zou erg duur zijn.
de-risking | de risicovermindering | Bedrijven verminderen de risico's in hun toeleveringsketens.
friend-shoring | het friend-shoring | Bij friend-shoring verhuizen fabrieken naar bevriende landen.
plebiscite | de volksstemming | De volksstemming besliste over de grenskwestie.
constitutional court | het constitutioneel hof | Het constitutioneel hof vernietigde de wet.
judicial review | de rechterlijke toetsing | Rechterlijke toetsing controleert de macht van de regering.
executive order | het presidentieel decreet | De president ondertekende een presidentieel decreet.
emergency powers | de noodbevoegdheden | Noodbevoegdheden moeten in tijd beperkt zijn.
democratic backsliding | de democratische achteruitgang | Experts waarschuwen wereldwijd voor democratische achteruitgang.
deliberative democracy | de deliberatieve democratie | Deliberatieve democratie nodigt burgers uit om over beleid te praten.
dark horse | de outsider | Zij is de outsider in de race.
a straw poll | een opiniepeiling; een proefstemming | Een proefstemming liet zien dat hij voorligt.
the silent majority | de zwijgende meerderheid | De zwijgende meerderheid heeft gestemd.
political capital | het politieke kapitaal | Hij heeft zijn politieke kapitaal opgebruikt.
dog whistle | de verborgen boodschap | Dat was een verborgen boodschap aan zijn achterban.
float a trial balloon | een proefballonnetje oplaten | Politici laten vaak een proefballonnetje op.
throw someone under the bus | iemand voor de bus gooien | Leiders horen niemand voor de bus te gooien.
a slippery slope | een hellend vlak | Het is een hellend vlak.
move the needle | verschil maken | Het debat maakte geen verschil.
the corridors of power | de wandelgangen van de macht | Beslissingen worden genomen in de wandelgangen van de macht.
a power grab | een machtsgreep | Critici noemden het een machtsgreep.
horse-trading | de koehandel | Er werd veel koehandel gedreven.
an October surprise | een oktoberverrassing | Was het een oktoberverrassing?
`,
  phrases: `
The bill was watered down to win more votes. | Het wetsvoorstel werd afgezwakt om meer stemmen te winnen.
Both sides need to find common ground. | Beide kanten moeten een gemeenschappelijke basis vinden.
That argument is a slippery slope. | Dat argument is een hellend vlak.
Polarization has made compromise almost impossible. | Polarisatie heeft compromissen bijna onmogelijk gemaakt.
Partisan loyalty often trumps policy substance. | Partijloyaliteit wint het vaak van de inhoud van het beleid.
Identity politics has reshaped the political landscape. | Identiteitspolitiek heeft het politieke landschap veranderd.
Populism thrives on distrust of the establishment. | Populisme gedijt op wantrouwen tegenover de gevestigde orde.
Populist leaders often pit "the people" against "the elite". | Populistische leiders zetten "het volk" vaak op tegen "de elite".
Democratic backsliding is a global concern. | Democratische achteruitgang is een wereldwijde zorg.
Checks and balances are essential to prevent abuse of power. | Checks and balances zijn essentieel om machtsmisbruik te voorkomen.
An independent judiciary is the cornerstone of the rule of law. | Een onafhankelijke rechtspraak is de hoeksteen van de rechtsstaat.
Press freedom is under threat in many countries. | De persvrijheid staat in veel landen onder druk.
Civil society acts as a watchdog on government. | Het maatschappelijk middenveld fungeert als waakhond van de regering.
Transparency and accountability build public trust. | Transparantie en verantwoording wekken vertrouwen bij het publiek.
Trust in institutions has been steadily declining. | Het vertrouwen in instellingen neemt gestaag af.
Political apathy is widespread among young voters. | Politieke onverschilligheid is wijdverbreid onder jonge kiezers.
Low turnout undermines the legitimacy of the result. | Een lage opkomst ondermijnt de legitimiteit van de uitslag.
Electoral systems shape the kind of politics a country gets. | Kiesstelsels bepalen wat voor politiek een land krijgt.
Proportional representation gives smaller parties a voice. | Evenredige vertegenwoordiging geeft kleinere partijen een stem.
First-past-the-post tends to favor a two-party system. | Het meerderheidsstelsel bevordert meestal een tweepartijensysteem.
Gerrymandering distorts the will of voters. | Het manipuleren van kiesdistricten vervormt de wil van de kiezers.
Campaign finance reform is long overdue. | Een hervorming van de campagnefinanciering is al lang nodig.
Dark money flows through opaque channels. | Anoniem geld stroomt via ondoorzichtige kanalen.
Foreign interference in elections is a growing threat. | Buitenlandse inmenging in verkiezingen is een groeiende dreiging.
Disinformation campaigns aim to sow division. | Desinformatiecampagnes willen verdeeldheid zaaien.
Cognitive warfare targets public perception rather than territory. | Cognitieve oorlogvoering richt zich op de publieke perceptie in plaats van op grondgebied.
Fact-checking alone can't stem the tide of falsehoods. | Factchecken alleen kan de stroom van onwaarheden niet stoppen.
Echo chambers reinforce existing beliefs. | Echokamers versterken bestaande overtuigingen.
Algorithms reward outrage over nuance. | Algoritmes belonen verontwaardiging boven nuance.
The government faces a crisis of legitimacy. | De regering kampt met een legitimiteitscrisis.
The administration has been accused of overreach. | De regering wordt ervan beschuldigd haar boekje te buiten te gaan.
Emergency powers must have clear limits. | Noodbevoegdheden moeten duidelijke grenzen hebben.
The constitutional court struck down the law. | Het constitutioneel hof heeft de wet vernietigd.
A constitutional amendment requires a supermajority. | Een grondwetswijziging vereist een gekwalificeerde meerderheid.
The legislature has the power of the purse. | Het parlement heeft het budgetrecht.
The opposition is boycotting the session. | De oppositie boycot de zitting.
A filibuster delayed the vote for days. | Een filibuster vertraagde de stemming dagenlang.
Divided government often leads to gridlock. | Een verdeelde regering leidt vaak tot een impasse.
The bill was watered down to win enough votes. | Het wetsvoorstel werd afgezwakt om genoeg stemmen te krijgen.
Backroom deals undermine public confidence. | Achterkamertjesdeals ondermijnen het vertrouwen van het publiek.
The reform was gutted by special interests. | De hervorming werd door belangengroepen uitgehold.
Regulatory capture serves industries, not the public. | Als toezichthouders ingepalmd worden, dient dat de industrie en niet het publiek.
The revolving door between government and industry raises concerns. | De draaideur tussen overheid en bedrijfsleven baart zorgen.
Conflicts of interest must be disclosed. | Belangenconflicten moeten worden gemeld.
Whistleblowers expose wrongdoing at great personal risk. | Klokkenluiders brengen misstanden aan het licht met groot persoonlijk risico.
The scandal has dented the party's credibility. | Het schandaal heeft de geloofwaardigheid van de partij aangetast.
The leader is clinging to power despite mounting pressure. | De leider klampt zich vast aan de macht ondanks de toenemende druk.
A vote of no confidence was narrowly defeated. | Een motie van wantrouwen werd nipt verworpen.
The policy U-turn was seen as a sign of weakness. | De beleidsommezwaai werd gezien als een teken van zwakte.
Political capital is quickly spent. | Politiek kapitaal is snel opgebruikt.
The honeymoon period is over for the new administration. | De wittebroodsweken van de nieuwe regering zijn voorbij.
Midterm elections are often a referendum on the government. | Tussentijdse verkiezingen zijn vaak een referendum over de regering.
Incumbents enjoy a significant advantage. | Zittende bestuurders hebben een flink voordeel.
Grassroots movements can upend established parties. | Bewegingen van onderop kunnen gevestigde partijen omverwerpen.
Civil disobedience has a long history in democratic struggles. | Burgerlijke ongehoorzaamheid heeft een lange geschiedenis in democratische strijd.
The protest movement forced the government to back down. | De protestbeweging dwong de regering om bakzeil te halen.
Taiwan's democratization was achieved without a revolution. | De democratisering van Taiwan kwam tot stand zonder revolutie.
Transitional justice remains an unfinished project. | Overgangsjustitie blijft een onvoltooid project.
Reconciling historical grievances requires honest dialogue. | Verzoening over historisch onrecht vraagt om een eerlijke dialoog.
National identity is a deeply contested issue. | Nationale identiteit is een zeer omstreden kwestie.
Geopolitics shapes domestic politics more than ever. | Geopolitiek bepaalt de binnenlandse politiek meer dan ooit.
The balance of power in the region is shifting. | Het machtsevenwicht in de regio verschuift.
Strategic ambiguity has long defined the policy. | Strategische ambiguïteit kenmerkt het beleid al lang.
Deterrence depends on credibility. | Afschrikking hangt af van geloofwaardigheid.
Diplomacy is the art of the possible. | Diplomatie is de kunst van het mogelijke.
Soft power can be as influential as military strength. | Soft power kan net zo invloedrijk zijn als militaire kracht.
Economic interdependence complicates foreign policy. | Economische onderlinge afhankelijkheid maakt buitenlands beleid ingewikkeld.
Trade has become a tool of geopolitical leverage. | Handel is een geopolitiek drukmiddel geworden.
Multilateral institutions are struggling to stay relevant. | Multilaterale instellingen hebben moeite om relevant te blijven.
Sanctions rarely achieve regime change on their own. | Sancties leiden zelden op zichzelf tot een regimewisseling.
Alliances are built on shared interests as well as shared values. | Bondgenootschappen berusten op gedeelde belangen én gedeelde waarden.
Public diplomacy shapes how a country is perceived abroad. | Publieksdiplomatie bepaalt hoe een land in het buitenland wordt gezien.
Climate policy has become a central political battleground. | Klimaatbeleid is een centraal politiek strijdtoneel geworden.
Policies that impose short-term costs are hard to sell to voters. | Beleid met kosten op korte termijn is moeilijk aan kiezers te verkopen.
Long-term planning clashes with short electoral cycles. | Langetermijnplanning botst met korte verkiezingscycli.
Intergenerational fairness is rarely on the agenda. | Rechtvaardigheid tussen generaties staat zelden op de agenda.
Pension reform is politically toxic. | Pensioenhervorming is politiek giftig.
Demographic decline will strain public finances. | Demografische krimp zal de overheidsfinanciën onder druk zetten.
Fiscal discipline often loses out to popular spending. | Begrotingsdiscipline legt het vaak af tegen populaire uitgaven.
Tax reform is always a fierce political fight. | Belastinghervorming is altijd een felle politieke strijd.
Inequality is fueling resentment and instability. | Ongelijkheid voedt wrok en instabiliteit.
Evidence-based policy should be the norm, not the exception. | Onderbouwd beleid hoort de norm te zijn, niet de uitzondering.
Policy is often shaped more by anecdotes than data. | Beleid wordt vaak meer door anekdotes dan door gegevens bepaald.
Technocrats are often accused of being out of touch. | Technocraten worden vaak verweten dat ze wereldvreemd zijn.
Deliberative democracy invites citizens into decision-making. | Deliberatieve democratie betrekt burgers bij de besluitvorming.
Citizens' assemblies have tackled divisive issues successfully. | Burgerberaden hebben verdeeldheid zaaiende kwesties met succes aangepakt.
Digital democracy tools can increase participation. | Digitale democratie-instrumenten kunnen de deelname vergroten.
Taiwan is often cited as a pioneer in digital democracy. | Taiwan wordt vaak genoemd als pionier in digitale democratie.
Local governments are often more responsive than national ones. | Lokale overheden reageren vaak beter dan nationale.
Decentralization brings decisions closer to the people. | Decentralisatie brengt beslissingen dichter bij de mensen.
Political discourse has become increasingly coarse. | Het politieke debat is steeds grover geworden.
Civility in politics seems to be a thing of the past. | Beleefdheid in de politiek lijkt iets uit het verleden.
Demonizing opponents erodes democratic norms. | Het demoniseren van tegenstanders tast democratische normen aan.
Democracy depends on accepting the results of elections. | Democratie hangt af van het aanvaarden van verkiezingsuitslagen.
Peaceful transfers of power should never be taken for granted. | Vreedzame machtsoverdrachten mogen nooit als vanzelfsprekend worden beschouwd.
Freedom, once lost, is very hard to regain. | Vrijheid die eenmaal verloren is, is heel moeilijk terug te winnen.
An informed citizenry is democracy's best defense. | Goed geïnformeerde burgers zijn de beste verdediging van de democratie.
Politics is too important to be left to politicians. | Politiek is te belangrijk om aan politici over te laten.
Change usually comes from the bottom up. | Verandering komt meestal van onderop.
Democracy is messy, but it beats the alternatives. | Democratie is rommelig, maar beter dan de alternatieven.
`,
});
