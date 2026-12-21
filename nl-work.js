// 荷蘭文對照（Nederlands）：工作職場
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
addDutch("work", {
  words: `
job | de baan | Ik heb een nieuwe baan.
office | het kantoor | Mijn kantoor is op de vijfde verdieping.
boss | de baas | Mijn baas heeft het erg druk.
meeting | de vergadering | We hebben om tien uur een vergadering.
email | de e-mail | Ik stuur je een e-mail.
work | werken | Ik werk van negen tot zes.
company | het bedrijf | Ik werk voor een groot bedrijf.
manager | de manager | De manager zit in een vergadering.
computer | de computer | Mijn computer is vandaag erg traag.
phone | de telefoon | Neem alsjeblieft de telefoon op.
lunch break | de lunchpauze | We hebben een lunchpauze van een uur.
start | beginnen | We beginnen om negen uur met werken.
finish | afmaken | Ik moet dit rapport vandaag afmaken.
doctor | de arts | Mijn zus is arts.
nurse | de verpleegkundige | De verpleegkundige werkt 's nachts.
engineer | de ingenieur | Hij is software-ingenieur.
driver | de chauffeur | De buschauffeur is erg vriendelijk.
chef | de chef-kok | De chef-kok maakt geweldige pasta.
farmer | de boer | Mijn opa was boer.
police officer | de politieagent | De politieagent hielp me de weg te vinden.
clerk | de verkoper; de medewerker | De verkoper hielp me de juiste maat te vinden.
customer | de klant | De klant is koning.
money | het geld | Ik wil meer geld sparen.
printer | de printer | De printer heeft geen papier meer.
file | het bestand | Stuur me alsjeblieft het bestand.
task | de taak | Ik moet vandaag drie taken afmaken.
staff | het personeel | Het personeel is erg behulpzaam.
factory | de fabriek | Mijn oom werkt in een fabriek.
store | de winkel | Ze werkt in een kledingwinkel.
day off | de vrije dag | Morgen is mijn vrije dag.
hard-working | hardwerkend | Mijn ouders zijn erg hardwerkend.
copy | kopiëren | Kun je deze pagina voor me kopiëren?
worker | de arbeider | De arbeiders leggen een nieuwe weg aan.
plan | het plan | Wat is het plan voor vandaag?
lawyer | de advocaat | Mijn neef is advocaat.
pilot | de piloot | De piloot vliegt elke week naar Tokio.
scientist | de wetenschapper | Ze is wetenschapper in een lab.
artist | de kunstenaar | Hij is een kunstenaar die muurschilderingen maakt.
secretary | de secretaresse | De secretaresse neemt de telefoon op.
mechanic | de monteur | De monteur heeft mijn auto gerepareerd.
builder | de bouwvakker | De bouwvakkers werken aan de nieuwe school.
salesperson | de verkoper | De verkoper was erg behulpzaam.
businessperson | de zakenvrouw; de zakenman | Ze is een succesvolle zakenvrouw.
dentist | de tandarts | Ik ga twee keer per jaar naar de tandarts.
vet | de dierenarts | Breng de hond naar de dierenarts.
desk | het bureau | Leg de dossiers alsjeblieft op mijn bureau.
laptop | de laptop | Ik neem mijn laptop mee naar het werk.
password | het wachtwoord | Ik ben mijn wachtwoord vergeten.
office worker | de kantoormedewerker | Veel kantoormedewerkers lunchen aan hun bureau.
team | het team | Ons team bestaat uit zes mensen.
work hard | hard werken | Je moet hard werken om promotie te maken.
earn | verdienen | Hoeveel verdien je?
save | sparen | Ik spaar elke maand wat geld.
spend | uitgeven | Geef niet je hele salaris uit.
sell | verkopen | Wij verkopen computers.
break | de pauze | Laten we even pauze nemen.
weekday | de werkdag; de doordeweekse dag | Ik werk doordeweeks.
Monday | maandag | Ik heb een hekel aan maandagen.
name card | het visitekaartje | Hier is mijn visitekaartje.
sign | tekenen | Teken hier alsjeblieft.
meeting room | de vergaderruimte | De vergaderruimte is gereserveerd.
coffee break | de koffiepauze | Laten we tijdens de koffiepauze bijpraten.
warehouse | het magazijn | De dozen staan in het magazijn.
on time | op tijd | Wees alsjeblieft op tijd.
absent | afwezig | Tom is vandaag afwezig.
tool | het gereedschap | Neem morgen je gereedschap mee.
phone call | het telefoongesprek | Ik heb om drie uur een telefoongesprek.
job title | de functietitel | Wat is je functietitel?
teacher | de leraar; de lerares | Mijn moeder is lerares.
cook | de kok | De kok werkt in een hotel.
cashier | de caissière; de kassamedewerker | De caissière gaf me mijn wisselgeld.
waiter | de ober | De ober bracht ons eten.
hairdresser | de kapper | Mijn kapper heeft mijn haar kort geknipt.
photographer | de fotograaf | De fotograaf maakte trouwfoto's.
designer | de ontwerper | Ze is modeontwerper.
writer | de schrijver | Hij is schrijver van kinderboeken.
singer | de zanger; de zangeres | Ze wil zangeres worden.
actor | de acteur | De acteur is erg beroemd.
soldier | de soldaat | Mijn oom is soldaat.
firefighter | de brandweerman | De brandweerman redde de kat.
mail carrier | de postbode | De postbode komt om tien uur.
cleaner | de schoonmaker | De schoonmaker komt elke avond.
baker | de bakker | De bakker begint om vier uur 's ochtends.
pay | het loon | Het loon is goed.
busy | druk | Ik heb het vandaag erg druk.
free | vrij | Ben je om drie uur vrij?
help | helpen | Kun je me hiermee helpen?
call | bellen | Bel de klant alsjeblieft terug.
write | schrijven | Schrijf de datum bovenaan.
read | lezen | Lees dit rapport alsjeblieft.
late | te laat | Kom niet te laat op de vergadering.
early | vroeg | Ik begin vroeg met werken.
uniform | het uniform | Verpleegkundigen dragen een uniform.
badge | de badge; het pasje | Laat je pasje zien bij de deur.
chair | de stoel | Mijn bureaustoel is kapot.
pen | de pen | Teken met een blauwe pen.
paper | het papier | De printer heeft papier nodig.
shop | de winkel | Ze werkt in een winkel.
hospital | het ziekenhuis | Mijn zus werkt in een ziekenhuis.
bank | de bank | Hij werkt bij een bank.
private | privé | Sorry, dat is privé.
privacy | de privacy | Respecteer alsjeblieft mijn privacy.
personal | persoonlijk | Ik praat op het werk niet over persoonlijke dingen.
secret | het geheim | Kun je een geheim bewaren?
gossip | roddelen | Roddel niet over je collega's.
rumor | het gerucht | Ik hoorde een gerucht, maar ik geloof het niet.
side | de kant | Ik sta aan niemands kant.
neutral | neutraal | Ik wil neutraal blijven.
opinion | de mening | Iedereen heeft een andere mening.
agree | het eens zijn | Op dit punt ben ik het met je eens.
disagree | het oneens zijn | Het is oké om het oneens te zijn.
argue | ruziemaken | Ze maken elke dag ruzie.
fight | de ruzie | Ik wil niet betrokken raken bij hun ruzie.
careful | voorzichtig | Let op wat je zegt.
trust | vertrouwen | Wie kun je op het werk vertrouwen?
lock | vergrendelen | Vergrendel je computer als je weggaat.
screen | het scherm | Zet je scherm uit als je bij je bureau weggaat.
post | posten | Post geen foto's van het kantoor online.
social media | de sociale media | Ik voeg collega's niet toe op sociale media.
address | het adres | Ik geef mijn huisadres niet aan klanten.
phone number | het telefoonnummer | Deel mijn telefoonnummer alsjeblieft niet.
relationship | de relatie | Mijn relatie is privé.
quiet | stil | Hou het alsjeblieft stil.
listen | luisteren | Luister gewoon en kies geen partij.
nod | knikken | Ik knikte alleen en zei niets.
politics | de politiek | Ik praat op het werk niet over politiek.
topic | het onderwerp | Laten we van onderwerp veranderen.
both | allebei | Ik werk goed samen met hen allebei.
fair | eerlijk | Ik wil eerlijk zijn tegenover jullie allebei.
blame | de schuld geven | Geef anderen niet de schuld van je fouten.
drama | het drama | Ik hou niet van drama op kantoor.
by all means | zeker; ga je gang | Ga je gang en gebruik mijn bureau gerust als ik weg ben.
take the lead | de leiding nemen | Rachel neemt de leiding bij de productlancering.
at the end of the day | uiteindelijk | Uiteindelijk is klanttevredenheid het belangrijkst.
slack off | de kantjes ervan aflopen | Loop niet de kantjes ervan af alleen omdat de baas weg is.
slacker | de lijntrekker | Niemand wil met een lijntrekker samenwerken.
take credit for | met de eer strijken | Hij probeerde met de eer van mijn idee te strijken.
miss the point | de kern missen | Volgens mij mis je de kern. Het gaat om veiligheid, niet om kosten.
get straight to the point | direct ter zake komen | Ik kom direct ter zake: we zitten boven het budget.
`,
  phrases: `
What do you do? | Wat doe je voor werk?
I work in marketing. | Ik werk in de marketing.
Nice to work with you. | Leuk om met je samen te werken.
Where do you work? | Waar werk je?
I work at a bank. | Ik werk bij een bank.
I'm a nurse. | Ik ben verpleegkundige.
What time do you start work? | Hoe laat begin je met werken?
I start work at nine. | Ik begin om negen uur.
I finish work at six. | Ik ben om zes uur klaar met werken.
I'm at work. | Ik ben op mijn werk.
I'm going to work. | Ik ga naar mijn werk.
I'm off today. | Ik ben vandaag vrij.
I work from Monday to Friday. | Ik werk van maandag tot en met vrijdag.
I work on weekends. | Ik werk in het weekend.
Good morning, everyone. | Goedemorgen allemaal.
This is my desk. | Dit is mijn bureau.
Where is the meeting room? | Waar is de vergaderruimte?
The meeting is at ten. | De vergadering is om tien uur.
I'm in a meeting. | Ik zit in een vergadering.
Can I call you back? | Kan ik je terugbellen?
Please send me an email. | Stuur me alsjeblieft een e-mail.
I'll send it to you now. | Ik stuur het je nu.
Did you get my email? | Heb je mijn e-mail ontvangen?
Can you help me? | Kun je me helpen?
I need your help. | Ik heb je hulp nodig.
I'm busy right now. | Ik heb het nu druk.
I have a lot of work today. | Ik heb vandaag veel werk.
I'm almost done. | Ik ben bijna klaar.
I'm done! | Ik ben klaar!
Is it finished? | Is het af?
Not yet. | Nog niet.
Let's take a break. | Laten we pauze nemen.
It's lunchtime. | Het is lunchtijd.
Let's have lunch together. | Laten we samen lunchen.
My boss is nice. | Mijn baas is aardig.
My coworkers are friendly. | Mijn collega's zijn vriendelijk.
This is my manager. | Dit is mijn manager.
I have a new job. | Ik heb een nieuwe baan.
I like my job. | Ik vind mijn werk leuk.
My job is hard. | Mijn werk is zwaar.
I'm tired after work. | Ik ben moe na het werk.
I work long hours. | Ik maak lange dagen.
I'm late for work. | Ik ben te laat voor mijn werk.
Sorry, I'm late. The bus was late. | Sorry dat ik te laat ben. De bus had vertraging.
I'm sick today. | Ik ben vandaag ziek.
I can't come to work today. | Ik kan vandaag niet komen werken.
I need a day off. | Ik heb een vrije dag nodig.
I'm on vacation next week. | Ik ben volgende week op vakantie.
The printer is broken. | De printer is kapot.
Where are the pens? | Waar zijn de pennen?
Can I use your computer? | Mag ik je computer gebruiken?
What's the Wi-Fi password? | Wat is het wifi-wachtwoord?
Please sign here. | Teken hier alsjeblieft.
Here is my business card. | Hier is mijn visitekaartje.
Welcome to the team. | Welkom in het team.
Thank you for your hard work. | Bedankt voor jullie harde werk.
Good job, everyone! | Goed gedaan, allemaal!
See you tomorrow. | Tot morgen.
Have a good weekend. | Fijn weekend.
I get paid every month. | Ik word elke maand betaald.
Payday is on Friday. | Vrijdag is betaaldag.
I want a better job. | Ik wil een betere baan.
I'm looking for a job. | Ik ben op zoek naar een baan.
I have a job interview tomorrow. | Ik heb morgen een sollicitatiegesprek.
I got the job! | Ik heb de baan!
I work part-time. | Ik werk parttime.
I work full-time. | Ik werk fulltime.
I work in an office. | Ik werk op een kantoor.
I work from home. | Ik werk thuis.
I'm a teacher. | Ik ben leraar.
She's an engineer. | Zij is ingenieur.
He's a cook. | Hij is kok.
What's your job? | Wat is je beroep?
How long have you worked here? | Hoe lang werk je hier al?
I've worked here for two years. | Ik werk hier al twee jaar.
Who is in charge? | Wie heeft hier de leiding?
Ask the manager. | Vraag het aan de manager.
Please call the customer. | Bel de klant alsjeblieft.
The customer is waiting. | De klant wacht.
Can I help you? | Kan ik u helpen?
One moment, please. | Een moment, alstublieft.
I'll check. | Ik kijk het even na.
Let me ask my boss. | Ik vraag het even aan mijn baas.
Please wait here. | Wacht hier alstublieft.
The office is on the third floor. | Het kantoor is op de derde verdieping.
I have to work late tonight. | Ik moet vanavond overwerken.
I'm going home now. | Ik ga nu naar huis.
Don't work too hard. | Werk niet te hard.
Is the report ready? | Is het rapport klaar?
Please print this for me. | Kun je dit voor me printen?
Make two copies, please. | Maak alsjeblieft twee kopieën.
Write it down. | Schrijf het op.
What's the date today? | Wat is de datum vandaag?
The deadline is Friday. | De deadline is vrijdag.
Let's start. | Laten we beginnen.
Any questions? | Zijn er vragen?
That's all for today. | Dat was het voor vandaag.
I'm learning a lot at work. | Ik leer veel op mijn werk.
Can you show me how to do this? | Kun je me laten zien hoe dit moet?
I'll do it right away. | Ik doe het meteen.
Sorry, that's private. | Sorry, dat is privé.
I'd rather not talk about that. | Daar praat ik liever niet over.
I keep work and home separate. | Ik houd werk en thuis gescheiden.
Please don't tell anyone. | Vertel het alsjeblieft aan niemand.
I won't tell anyone. | Ik vertel het aan niemand.
I don't know anything about it. | Ik weet er niets van.
I'm not on anyone's side. | Ik sta aan niemands kant.
I want to stay neutral. | Ik wil neutraal blijven.
I like you both. | Ik mag jullie allebei.
Please don't ask me to choose. | Vraag me alsjeblieft niet om te kiezen.
That's between you two. | Dat is iets tussen jullie twee.
Can you talk to each other? | Kunnen jullie met elkaar praten?
Let's not talk about other people. | Laten we niet over andere mensen praten.
I don't like gossip. | Ik hou niet van roddels.
Is that true, or is it just a rumor? | Is dat waar, of is het maar een gerucht?
I'll wait and see. | Ik wacht het af.
Let's talk about something else. | Laten we over iets anders praten.
I don't talk about politics at work. | Ik praat op het werk niet over politiek.
I'm not sure. I'd better not say. | Ik weet het niet zeker. Ik kan beter niets zeggen.
That's a good question. Ask the manager. | Goede vraag. Vraag het aan de manager.
Lock your computer when you leave. | Vergrendel je computer als je weggaat.
Don't leave papers on your desk. | Laat geen papieren op je bureau liggen.
Don't share your password. | Deel je wachtwoord niet.
I don't add coworkers on social media. | Ik voeg collega's niet toe op sociale media.
Please don't post that photo. | Post die foto alsjeblieft niet.
Please don't give out my phone number. | Geef mijn telefoonnummer alsjeblieft niet door.
Let's keep it professional. | Laten we het professioneel houden.
It's nothing personal. | Het is niet persoonlijk bedoeld.
I just want to do my job. | Ik wil gewoon mijn werk doen.
Let's focus on the work. | Laten we ons op het werk concentreren.
By all means, feel free to use my desk while I'm away. | Ga je gang en gebruik mijn bureau gerust als ik weg ben.
By all means, go ahead. | Ga gerust je gang.
Just wanted to give you a heads-up that the schedule might change. | Even een seintje dat het schema misschien verandert.
Thanks for the heads-up. | Bedankt voor het seintje.
Rachel will take the lead on the product launch. | Rachel neemt de leiding bij de productlancering.
Can you take the lead on this one? | Kun jij hierbij de leiding nemen?
At the end of the day, customer satisfaction is what matters most. | Uiteindelijk is klanttevredenheid het belangrijkst.
Stop slacking off and get back to work. | Hou op met lanterfanten en ga weer aan het werk.
He slacks off whenever the boss isn't looking. | Hij loopt de kantjes ervan af zodra de baas niet kijkt.
She took credit for the whole team's work. | Ze streek met de eer van het werk van het hele team.
I don't care who takes the credit. I just want it done. | Het maakt me niet uit wie de eer krijgt. Ik wil gewoon dat het af is.
I think you're missing the point. | Volgens mij mis je de kern.
Let's get straight to the point. | Laten we direct ter zake komen.
I'll get straight to the point: we need more time. | Ik kom direct ter zake: we hebben meer tijd nodig.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("work", {
  words: `
colleague | de collega | Mijn collega hielp me met het rapport.
schedule | inplannen | Laten we een vergadering inplannen voor maandag.
interview | het sollicitatiegesprek | Ik heb morgen een sollicitatiegesprek.
salary | het salaris | Het salaris is beter dan bij mijn vorige baan.
overtime | het overwerk | Ik moest gisteravond overwerken.
promotion | de promotie | Ze heeft vorige maand promotie gemaakt.
resume | het cv | Stuur je cv alsjeblieft per e-mail.
apply | solliciteren | Ik ga op die baan solliciteren.
hire | aannemen | Het bedrijf is van plan tien ingenieurs aan te nemen.
fire | ontslaan | Hij werd ontslagen omdat hij elke dag te laat kwam.
quit | stoppen; ontslag nemen | Ze nam ontslag om een eigen bedrijf te beginnen.
part-time | parttime | Ik heb een parttime baan in een café.
full-time | fulltime | Dit is een fulltime functie.
employee | de werknemer | Het bedrijf heeft 500 werknemers.
employer | de werkgever | Mijn werkgever betaalt mijn opleiding.
client | de klant; de cliënt | Ik heb om twee uur een afspraak met een klant.
department | de afdeling | Op welke afdeling werk je?
project | het project | Dit project moet volgende maand af zijn.
report | het rapport | Ik schrijf een verkooprapport.
budget | het budget | We zitten dit kwartaal boven het budget.
goal | het doel | Ons doel is de omzet te verdubbelen.
feedback | de feedback | Bedankt voor de feedback op mijn presentatie.
training | de opleiding; de training | Nieuw personeel krijgt twee weken training.
benefits | de secundaire arbeidsvoorwaarden | De arbeidsvoorwaarden omvatten een zorgverzekering.
bonus | de bonus | We krijgen in januari een eindejaarsbonus.
contract | het contract | Teken alsjeblieft het contract.
shift | de dienst | Ik draai de nachtdienst.
retire | met pensioen gaan | Mijn vader gaat volgend jaar met pensioen.
teamwork | het teamwerk | Goed teamwerk maakt het werk makkelijker.
experience | de ervaring | Heb je verkoopervaring?
qualified | gekwalificeerd | Ze is zeer gekwalificeerd voor de functie.
position | de functie | Ik solliciteer naar de functie van manager.
workload | de werkdruk | Mijn werkdruk is deze maand verdubbeld.
job fair | de banenbeurs | Ik vond mijn baan op een banenbeurs.
cover letter | de sollicitatiebrief | Schrijf een korte sollicitatiebrief.
reference | de referentie | Wil jij mijn referentie zijn?
trial period | de proeftijd | De proeftijd is drie maanden.
annual leave | het jaarlijks verlof; de vakantiedagen | Ik heb veertien vakantiedagen.
sick leave | het ziekteverlof | Ik ben vandaag ziek thuis.
pay raise | de loonsverhoging | Ik heb om loonsverhoging gevraagd.
deadline | de deadline | We hebben de deadline gemist.
agenda | de agenda | Wat staat er vandaag op de agenda?
minutes | de notulen | Wie maakt de notulen?
follow up | opvolgen; navragen | Ik neem morgen nog contact op met de klant.
cc | in cc zetten | Zet me alsjeblieft in cc bij die e-mail.
attachment | de bijlage | Zie de bijlage.
spreadsheet | de spreadsheet | Ik heb de cijfers in een spreadsheet gezet.
slides | de dia's | Ik ben nog bezig met mijn dia's.
conference call | het telefonisch overleg | We hebben om negen uur een telefonisch overleg met Tokio.
business trip | de zakenreis | Ik ga op zakenreis naar Japan.
expense | de onkosten | Bewaar je bonnetjes voor de onkostendeclaratie.
reimburse | vergoeden | Het bedrijf vergoedt je taxikosten.
supervisor | de leidinggevende | Mijn leidinggevende heeft mijn verlof goedgekeurd.
intern | de stagiair | De stagiair leert snel.
headquarters | het hoofdkantoor | Ons hoofdkantoor is in Hsinchu.
branch | het filiaal; de vestiging | Het bedrijf heeft een vestiging in Kaohsiung.
sales | de verkoop | De verkoop was deze maand sterk.
marketing | de marketing | Ze werkt in de marketing.
customer service | de klantenservice | Bel de klantenservice voor hulp.
complaint | de klacht | We hebben een klacht van een klant ontvangen.
deal | de deal | We hebben de deal gisteren gesloten.
proposal | het voorstel | Stuur me je voorstel uiterlijk vrijdag.
brainstorm | brainstormen | Laten we wat ideeën brainstormen.
multitask | multitasken | Ik ben niet goed in multitasken.
flexible hours | de flexibele werktijden | Mijn bedrijf biedt flexibele werktijden.
resign | ontslag nemen | Hij heeft vorige maand ontslag genomen.
job description | de functieomschrijving | Lees de functieomschrijving zorgvuldig.
vacancy | de vacature | Er is een vacature in het verkoopteam.
candidate | de kandidaat | We hebben vijf kandidaten gesproken.
shortlist | de shortlist | Ik sta op de shortlist voor de baan.
offer letter | het aanbod; de aanbiedingsbrief | Ik heb gisteren het schriftelijke aanbod gekregen.
notice period | de opzegtermijn | Mijn opzegtermijn is een maand.
probation | de proeftijd | Ik zit nog in mijn proeftijd.
payroll | de salarisadministratie | De salarissen worden op de 25e verwerkt.
tax deduction | de belastinginhouding | Controleer de belastinginhouding op je loonstrook.
commission | de commissie; de provisie | Verkopers verdienen provisie op elke verkoop.
incentive | de stimulans | De bonus is een stimulans om harder te werken.
appraisal | het beoordelingsgesprek | Mijn jaarlijkse beoordelingsgesprek is volgende week.
target | het doel; de target | We hebben deze maand onze verkoopdoelstelling gehaald.
invoice | de factuur | Stuur ons alsjeblieft een factuur.
quotation | de offerte | De leverancier heeft een offerte gestuurd.
purchase order | de inkooporder | We hebben een inkooporder nodig voordat we iets kopen.
supplier | de leverancier | We zijn van leverancier veranderd.
vendor | de leverancier | De leverancier heeft de laptops geleverd.
inventory | de voorraad | We controleren elke vrijdag de voorraad.
shipment | de zending | De zending komt maandag aan.
trade show | de vakbeurs | We hadden een stand op de vakbeurs.
pitch | de pitch | Ik heb een pitch voor de klant gehouden.
presentation | de presentatie | Mijn presentatie ging goed.
dress code | de kledingvoorschriften | De kledingvoorschriften op kantoor zijn business casual.
work from home | thuiswerken | Ik werk op vrijdag thuis.
hybrid | hybride | We werken volgens een hybride rooster.
coworking space | de flexwerkplek | Freelancers huren vaak een flexwerkplek.
time sheet | de urenstaat | Vul elke week je urenstaat in.
clock in | inklokken | Ik klok om negen uur in.
clock out | uitklokken | Vergeet niet uit te klokken.
lunch meeting | de lunchafspraak | We hebben een lunchafspraak met de klant.
team building | de teambuilding | Het teambuildinguitje was leuk.
office party | het kantoorfeest | Het kantoorfeest is op vrijdag.
workplace | de werkplek | Veiligheid op de werkplek is belangrijk.
confidential | vertrouwelijk | Deze informatie is vertrouwelijk.
overshare | te veel delen | Probeer niet te veel te delen met nieuwe collega's.
office gossip | de kantoorroddel | Ik blijf weg van kantoorroddels.
take sides | partij kiezen | Ik wil geen partij kiezen.
stay out of it | erbuiten blijven | Ik blijf erbuiten.
mind your own business | je met je eigen zaken bemoeien | Soms is het het beste om je met je eigen zaken te bemoeien.
impartial | onpartijdig | Een goede manager is onpartijdig.
objective | objectief | Laten we proberen objectief te blijven.
professional | professioneel | Hou het professioneel.
boundary | de grens | Het is belangrijk een grens te trekken tussen werk en thuis.
clique | de kliek | Er is een kliek op onze afdeling.
office politics | de kantoorpolitiek | Ik probeer kantoorpolitiek te vermijden.
backstab | een mes in de rug steken | Hij stak me een mes in de rug om promotie te maken.
vent | stoom afblazen | Let op bij wie je stoom afblaast.
complain | klagen | Klaag tijdens de lunch niet over je baas.
spread | verspreiden | Verspreid geen geruchten.
two-faced | onoprecht; met twee gezichten | Pas op. Hij is een beetje onoprecht.
tactfully | tactvol | Beantwoord de vraag tactvol.
sensitive information | de gevoelige informatie | Bespreek geen gevoelige informatie in de lift.
need-to-know basis | alleen wie het moet weten | We delen dit alleen met wie het moet weten.
personal data | de persoonsgegevens | HR moet je persoonsgegevens beschermen.
privacy settings | de privacyinstellingen | Controleer je privacyinstellingen.
screen lock | de schermvergrendeling | Zet de schermvergrendeling op je telefoon aan.
work phone | de werktelefoon | Gebruik je werktelefoon voor klanten.
personal phone | de privételefoon | Ik geef mijn privénummer niet uit.
group chat | de groepschat | Klaag niet in de groepschat van het werk.
screenshot | de screenshot | Van alles wat je schrijft kan een screenshot worden gemaakt.
off the record | onofficieel; off the record | Niets is ooit echt off the record.
keep it to yourself | het voor je houden | Hou het alsjeblieft voor je.
low profile | op de achtergrond | Ik probeer op de achtergrond te blijven.
no comment | geen commentaar | Geen commentaar.
mediator | de bemiddelaar | HR kan als bemiddelaar optreden.
conflict | het conflict | Ik wil niet betrokken raken bij hun conflict.
HR | HR; personeelszaken | Praat met HR als het ernstig wordt.
favoritism | het voortrekken | Voortrekken schaadt het teammoreel.
on the safe side | voor de zekerheid | De presentatie is klaar, maar ik sla voor de zekerheid nog een kopie op.
take it offline | het apart bespreken | Laten we het apart bespreken en de details later uitwerken.
back to square one | terug bij af | Het systeem crashte voordat we iets hadden opgeslagen, dus we zijn terug bij af.
by the book | volgens het boekje | Tijdens de audit moeten we alles volgens het boekje doen.
moving parts | de vele onderdelen | Deze lancering heeft veel onderdelen, dus we moeten goed coördineren.
pass the buck | de verantwoordelijkheid afschuiven | Schuif de verantwoordelijkheid niet af. Dit is jouw project.
shift the blame | de schuld afschuiven | Ze probeert altijd de schuld op de nieuwe collega af te schuiven.
clean up someone's mess | andermans rommel opruimen | Ik ben het zat om elke week andermans rommel op te ruimen.
dump work on someone | werk op iemand afschuiven | Het is niet eerlijk om werk op iemand af te schuiven alleen omdat die nooit nee zegt.
work for nothing | voor niets werken | Laten we eerst een contract tekenen. Ik wil niet voor niets werken.
beat around the bush | om de hete brij heen draaien | Draai niet om de hete brij heen. Vertel me wat er gebeurd is.
pay lip service | lippendienst bewijzen | Veel bedrijven bewijzen lippendienst aan de balans tussen werk en privé.
give credit where credit is due | eer geven aan wie eer toekomt | Ere wie ere toekomt: Amy heeft het meeste werk gedaan.
pick up the slack | het werk overnemen | Als hij met verlof is, nemen wij de rest van het werk over.
free rider | de meelifter | Elk groepsproject lijkt een meelifter te hebben.
call it a day | het voor gezien houden | Laten we het voor vandaag voor gezien houden.
on the same page | op één lijn | Zitten we allemaal op één lijn?
back to the drawing board | terug naar de tekentafel | De klant zei nee, dus terug naar de tekentafel.
get the ball rolling | de bal aan het rollen brengen | Laten we de bal aan het rollen brengen.
think outside the box | out of the box denken | We moeten out of the box denken.
up to my ears | tot over mijn oren | Ik zit tot over mijn oren in het werk.
a heads-up | het seintje | Bedankt voor het seintje.
the bottom line | waar het op neerkomt | Waar het op neerkomt, is dat we meer moeten verkopen.
learn the ropes | het klappen van de zweep leren | Het duurt een maand om het klappen van de zweep te leren.
burn out | opbranden | Neem pauzes, anders brand je op.
keep me in the loop | houd me op de hoogte | Houd me alsjeblieft op de hoogte.
touch base | even contact hebben | Laten we volgende week even contact hebben.
in the long run | op de lange termijn | Op de lange termijn bespaart het geld.
work your fingers to the bone | je uit de naad werken | Werk je niet uit de naad.
pull your weight | je steentje bijdragen | Je moet je steentje bijdragen.
drag me into this | me erbij betrekken | Betrek mij er niet bij. Ik had er niets mee te maken.
leave me out of it | laat mij erbuiten | Wat je ook van plan bent, laat mij erbuiten.
knotty | netelig | Het team besprak urenlang het netelige probleem.
overhead | de overheadkosten | Thuiswerken verlaagde onze kantoorkosten.
administrative overhead | de administratieve lasten | Te veel administratieve lasten remmen het team af.
direct cost | de directe kosten | Materiaal en arbeid zijn directe kosten.
monetize | te gelde maken | Veel makers verdienen geld aan hun video's met advertenties.
monetization | het verdienmodel | Het verdienmodel van de app draait om abonnementen.
demonetize | demonetiseren | YouTube kan video's demonetiseren die de regels overtreden.
revenue stream | de inkomstenbron | Onlinecursussen werden haar tweede inkomstenbron.
ad revenue | de advertentie-inkomsten | De meeste gratis websites leven van advertentie-inkomsten.
belabor the point | er lang over doorgaan | Ik wil er niet te lang over doorgaan, maar we lopen al twee weken achter.
`,
  phrases: `
Let me get back to you on that. | Ik kom daar nog bij je op terug.
Could you walk me through the process? | Kun je me door het proces heen loodsen?
I'm swamped with work this week. | Ik word deze week bedolven onder het werk.
I'm swamped this week. | Ik zit deze week tot over mijn oren in het werk.
I'm working on a tight deadline. | Ik werk met een krappe deadline.
Can we push the deadline back a few days? | Kunnen we de deadline een paar dagen opschuiven?
I'll get back to you by the end of the day. | Ik laat het je vóór het eind van de dag weten.
Let me look into it and get back to you. | Ik zoek het uit en kom bij je terug.
Could you send me the file again? | Kun je me het bestand nog een keer sturen?
I've attached the report. | Ik heb het rapport bijgevoegd.
Please find the slides attached. | In de bijlage vind je de dia's.
Sorry for the late reply. | Sorry voor de late reactie.
I'll keep you posted. | Ik hou je op de hoogte.
Let's schedule a meeting to discuss this. | Laten we een vergadering plannen om dit te bespreken.
Does Thursday afternoon work for you? | Komt donderdagmiddag je uit?
I'm afraid I have a conflict at that time. | Helaas heb ik dan al iets anders.
Let's go over the agenda. | Laten we de agenda doornemen.
Let's get started, shall we? | Zullen we beginnen?
Could you take the minutes? | Kun jij de notulen maken?
Can everyone see my screen? | Kan iedereen mijn scherm zien?
You're on mute. | Je microfoon staat uit.
Sorry, you cut out for a second. | Sorry, je viel even weg.
Let's circle back to that later. | Laten we daar later op terugkomen.
I'd like to add something to that. | Ik wil daar graag iets aan toevoegen.
Could you elaborate on that? | Kun je daar wat meer over vertellen?
That's a fair point. | Dat is een terecht punt.
I see where you're coming from, but… | Ik begrijp wat je bedoelt, maar…
Let's take this offline. | Laten we dit apart bespreken.
What are the next steps? | Wat zijn de volgende stappen?
Who's responsible for this? | Wie is hiervoor verantwoordelijk?
I'll take care of it. | Ik regel het.
Let's touch base next week. | Laten we volgende week even bijpraten.
I'm working from home today. | Ik werk vandaag thuis.
Our team works in a hybrid model. | Ons team werkt hybride.
I'm putting together a proposal. | Ik ben een voorstel aan het opstellen.
The client wants some changes. | De klant wil een paar wijzigingen.
We need to stay within budget. | We moeten binnen het budget blijven.
We're behind schedule. | We lopen achter op schema.
We're on track to finish on time. | We liggen op koers om op tijd klaar te zijn.
I need to prioritize my tasks. | Ik moet prioriteiten stellen in mijn taken.
I'm juggling too many projects. | Ik jongleer met te veel projecten.
Could you give me a hand with this? | Kun je me hiermee een handje helpen?
I'll cover for you while you're away. | Ik neem je werk over zolang je weg bent.
I'm taking annual leave next week. | Ik neem volgende week vakantie.
I need to request a day off. | Ik moet een vrije dag aanvragen.
I'm calling in sick today. | Ik meld me vandaag ziek.
I've been working overtime all month. | Ik heb de hele maand overgewerkt.
Do we get paid for overtime? | Wordt overwerk betaald?
I'm hoping for a raise this year. | Ik hoop dit jaar op loonsverhoging.
I got promoted to team leader. | Ik ben gepromoveerd tot teamleider.
Congratulations on your promotion! | Gefeliciteerd met je promotie!
I have my performance review next week. | Ik heb volgende week mijn beoordelingsgesprek.
My manager gave me some good feedback. | Mijn manager gaf me goede feedback.
I'm thinking about changing jobs. | Ik denk erover van baan te veranderen.
I handed in my resignation. | Ik heb mijn ontslag ingediend.
My last day is next Friday. | Mijn laatste dag is volgende week vrijdag.
I'm updating my résumé. | Ik ben mijn cv aan het bijwerken.
Could you tell me a bit about yourself? | Kun je iets over jezelf vertellen?
What are your strengths and weaknesses? | Wat zijn je sterke en zwakke punten?
Why do you want to work here? | Waarom wil je hier werken?
Where do you see yourself in five years? | Waar zie je jezelf over vijf jaar?
What are your salary expectations? | Wat zijn je salariswensen?
When can you start? | Wanneer kun je beginnen?
We'll be in touch. | We nemen contact met je op.
I'm still on probation. | Ik zit nog in mijn proeftijd.
The onboarding process takes two weeks. | Het inwerktraject duurt twee weken.
I'm still learning the ropes. | Ik ben nog aan het inwerken.
Who should I ask about this? | Aan wie moet ik dit vragen?
Our office has a flexible schedule. | Op ons kantoor zijn de werktijden flexibel.
The commute is killing me. | Het woon-werkverkeer slooft me helemaal uit.
I'm burned out. | Ik ben opgebrand.
I need to take some time off. | Ik moet even vrij nemen.
I love the people I work with. | Ik vind mijn collega's geweldig.
There's a lot of office politics. | Er is veel kantoorpolitiek.
My boss is a micromanager. | Mijn baas is een micromanager.
I have to stay late to finish this. | Ik moet langer blijven om dit af te maken.
Let's grab lunch and talk it over. | Laten we samen lunchen en het bespreken.
I'm meeting a client this afternoon. | Ik heb vanmiddag een afspraak met een klant.
I'm going on a business trip next week. | Ik ga volgende week op zakenreis.
Could you sign off on this? | Kun je dit goedkeuren?
I need your approval before I go ahead. | Ik heb je goedkeuring nodig voordat ik verderga.
We're hiring a new marketing manager. | We nemen een nieuwe marketingmanager aan.
Our company is restructuring. | Ons bedrijf wordt gereorganiseerd.
There are rumors of layoffs. | Er gaan geruchten over ontslagen.
The company is doing well this year. | Het bedrijf doet het dit jaar goed.
We hit our sales target. | We hebben onze verkoopdoelstelling gehaald.
Let's celebrate the launch. | Laten we de lancering vieren.
Thanks for your patience. | Bedankt voor je geduld.
I apologize for the inconvenience. | Mijn excuses voor het ongemak.
I'll look into the problem right away. | Ik ga het probleem meteen bekijken.
Let me check with the team. | Ik overleg even met het team.
I'm out of the office until Monday. | Ik ben tot maandag afwezig.
Can we keep this short? | Kunnen we het kort houden?
That meeting could have been an email. | Die vergadering had ook een e-mail kunnen zijn.
I'm not sure that's within my job description. | Ik weet niet zeker of dat binnen mijn functieomschrijving valt.
I need to set clearer boundaries at work. | Ik moet op het werk duidelijkere grenzen stellen.
I don't check emails after work. | Na werktijd lees ik geen e-mails.
I'm proud of what our team achieved. | Ik ben trots op wat ons team heeft bereikt.
Teamwork makes the dream work. | Samen bereik je meer.
Could you walk me through the new system? | Kun je me het nieuwe systeem uitleggen?
I'd rather not take sides. | Ik kies liever geen partij.
I'm going to stay out of this one. | Hier blijf ik buiten.
I can see both points of view. | Ik begrijp beide standpunten.
I think you should talk to her directly. | Ik vind dat je rechtstreeks met haar moet praten.
I'm not the right person to ask. | Ik ben niet de juiste persoon om dat te vragen.
I'd prefer to hear it from him. | Ik hoor het liever van hem zelf.
I don't want to get involved. | Ik wil er niet bij betrokken raken.
Let's not jump to conclusions. | Laten we geen overhaaste conclusies trekken.
I'd take that rumor with a grain of salt. | Ik zou dat gerucht met een korreltje zout nemen.
Who told you that? | Wie heeft je dat verteld?
I'd rather not comment on that. | Daar geef ik liever geen commentaar op.
Let's keep personal opinions out of the meeting. | Laten we persoonlijke meningen buiten de vergadering houden.
Can we stick to the facts? | Kunnen we bij de feiten blijven?
I keep my private life private. | Mijn privéleven hou ik privé.
I'm a pretty private person. | Ik ben nogal op mezelf.
My weekend was good, thanks. Nothing special. | Mijn weekend was goed, dank je. Niets bijzonders.
That's a bit personal, don't you think? | Dat is een beetje persoonlijk, vind je niet?
I'm not comfortable sharing that. | Dat deel ik liever niet.
Please keep this to yourself for now. | Hou dit voorlopig alsjeblieft voor je.
Is this confidential? | Is dit vertrouwelijk?
This is on a need-to-know basis. | Dit delen we alleen met wie het moet weten.
Don't discuss clients in the elevator. | Bespreek geen klanten in de lift.
Be careful what you write in the group chat. | Let op wat je in de groepschat schrijft.
Assume anything you write could be screenshotted. | Ga ervan uit dat van alles wat je schrijft een screenshot kan worden gemaakt.
I don't check work messages on my personal phone. | Ik lees geen werkberichten op mijn privételefoon.
Turn on the screen lock before you leave. | Zet de schermvergrendeling aan voordat je weggaat.
Check your privacy settings on social media. | Controleer je privacyinstellingen op sociale media.
I don't vent about work online. | Ik klaag online niet over mijn werk.
Don't overshare in your first few weeks. | Deel niet te veel in je eerste weken.
I try to keep a low profile at work. | Ik probeer op het werk op de achtergrond te blijven.
I'm friendly with everyone, but I don't join cliques. | Ik ben vriendelijk tegen iedereen, maar ik sluit me niet aan bij kliekjes.
If it gets serious, talk to HR. | Als het ernstig wordt, praat dan met HR.
Favoritism makes the whole team unhappy. | Voortrekken maakt het hele team ontevreden.
I treat everyone the same. | Ik behandel iedereen hetzelfde.
Let's agree to disagree and move on. | Laten we het erover eens zijn dat we het oneens zijn, en verdergaan.
The presentation is ready, but I'll save another copy to be on the safe side. | De presentatie is klaar, maar ik sla voor de zekerheid nog een kopie op.
Let's add an extra day, just to be on the safe side. | Laten we voor de zekerheid een extra dag inplannen.
Let's take this offline and work out the details separately. | Laten we dit apart bespreken en de details later uitwerken.
The first design didn't meet the requirements, so we're going back to the drawing board. | Het eerste ontwerp voldeed niet aan de eisen, dus we gaan terug naar de tekentafel.
The system crashed before we saved anything, so we're back to square one. | Het systeem crashte voordat we iets hadden opgeslagen, dus we zijn terug bij af.
Can we touch base tomorrow afternoon about the new campaign? | Kunnen we morgenmiddag even overleggen over de nieuwe campagne?
Let's get the ball rolling by assigning tasks to each team member. | Laten we beginnen door elk teamlid taken toe te wijzen.
Before we proceed, let's make sure everyone is on the same page. | Laten we, voordat we verdergaan, zorgen dat iedereen op één lijn zit.
We have to do everything by the book during the audit. | Tijdens de audit moeten we alles volgens het boekje doen.
This launch has a lot of moving parts, so we need to coordinate carefully. | Bij deze lancering komt veel kijken, dus we moeten goed coördineren.
Nobody wants to take responsibility. Everyone's just passing the buck. | Niemand wil verantwoordelijkheid nemen. Iedereen schuift het gewoon door.
Don't try to shift the blame onto me. | Probeer de schuld niet op mij af te schuiven.
Why am I always the one cleaning up your mess? | Waarom moet ik altijd jouw rommel opruimen?
I spent the whole weekend cleaning up someone else's mess. | Ik heb het hele weekend andermans rommel opgeruimd.
He keeps dumping his work on me. | Hij schuift steeds zijn werk op mij af.
Please don't dump this on me at five o'clock on a Friday. | Schuif dit alsjeblieft niet op vrijdag om vijf uur op mij af.
They changed the requirements again. All that work was for nothing. | Ze hebben de eisen weer veranderd. Al dat werk was voor niets.
Please don't beat around the bush. Just tell me. | Draai alsjeblieft niet om de hete brij heen. Zeg het gewoon.
They pay lip service to safety, but nothing ever changes. | Ze bewijzen lippendienst aan veiligheid, maar er verandert nooit iets.
Let's give credit where credit is due. | Ere wie ere toekomt.
Thanks for picking up the slack while I was out. | Bedankt dat je mijn werk overnam toen ik weg was.
I'm not going to do everything while he takes the credit. | Ik ga niet alles doen terwijl hij met de eer strijkt.
Don't drag me into this. I had nothing to do with it. | Betrek mij er niet bij. Ik had er niets mee te maken.
Whatever you're planning, leave me out of it. | Wat je ook van plan bent, laat mij erbuiten.
He messed up and tried to throw me under the bus. | Hij verknoeide het en probeerde mij voor de bus te gooien.
The team spent hours discussing the knotty problem. | Het team besprak urenlang het netelige probleem.
This is a knotty issue with no easy answer. | Dit is een netelige kwestie zonder eenvoudig antwoord.
Let's sleep on this knotty question and decide tomorrow. | Laten we een nachtje slapen over deze netelige vraag en morgen beslissen.
Pricing is always a knotty subject. | Prijsstelling is altijd een netelig onderwerp.
She untangled a knotty legal problem for us. | Ze ontwarde een netelig juridisch probleem voor ons.
The administrative overhead is becoming too much. | De administratieve lasten worden te veel.
There's too much overhead in this process. | Er zit te veel overbodige ballast in dit proces.
Rent and utilities are part of our overhead. | Huur en nutsvoorzieningen horen bij onze vaste lasten.
We need to keep overhead low to stay profitable. | We moeten de vaste lasten laag houden om winstgevend te blijven.
Can we cut some of the overhead and just get it done? | Kunnen we wat ballast schrappen en het gewoon afmaken?
How do you plan to monetize your channel? | Hoe wil je geld verdienen met je kanaal?
My channel just got monetized! | Mijn kanaal is net gemonetiseerd!
We have lots of users, but we haven't figured out how to monetize them. | We hebben veel gebruikers, maar we weten nog niet hoe we er geld aan kunnen verdienen.
The video was demonetized because of copyrighted music. | De video werd gedemonetiseerd vanwege auteursrechtelijk beschermde muziek.
Ads are only one way to monetize a blog. | Advertenties zijn maar één manier om geld te verdienen met een blog.
Let's not belabor this. We all agree, so let's move on. | Laten we hier niet te lang bij stilstaan. We zijn het allemaal eens, dus laten we verdergaan.
Sorry to belabor the point, but the deadline really matters. | Sorry dat ik erop blijf hameren, maar de deadline is echt belangrijk.
He kept belaboring the same issue for half an hour. | Hij bleef een half uur over hetzelfde punt doorgaan.
`,
});

// ---------- 高級 Advanced ----------
addDutch("work", {
  words: `
negotiate | onderhandelen | We moeten over een beter contract onderhandelen.
stakeholder | de belanghebbende | We moeten elke belanghebbende op de hoogte houden.
burnout | de burn-out | Lange werkdagen kunnen tot een burn-out leiden.
leverage | benutten | We kunnen onze data benutten om de verkoop te verbeteren.
remote work | het werken op afstand | Werken op afstand is de norm geworden in de techsector.
deliverable | het op te leveren resultaat | Het belangrijkste op te leveren resultaat is een werkend prototype.
KPI | de KPI | Elk team heeft zijn eigen KPI.
quarterly | driemaandelijks; kwartaal- | De kwartaalresultaten overtroffen de verwachtingen.
revenue | de omzet | De omzet groeide met twintig procent.
profit margin | de winstmarge | We moeten onze winstmarge verbeteren.
scalable | schaalbaar | Het platform moet schaalbaar zijn.
synergy | de synergie | De fusie zou echte synergie moeten opleveren.
onboarding | het inwerken; de onboarding | Ons inwerktraject duurt twee weken.
performance review | het beoordelingsgesprek | Mijn beoordelingsgesprek is volgende week vrijdag.
layoff | het ontslag | Het bedrijf kondigde vorige week ontslagen aan.
restructuring | de reorganisatie | De reorganisatie raakte elke afdeling.
entrepreneur | de ondernemer | Ze is een serieondernemer.
startup | de start-up | Hij verliet een groot bedrijf om bij een start-up te gaan werken.
venture capital | het durfkapitaal | De start-up haalde vorig jaar durfkapitaal op.
delegate | delegeren | Een goede manager weet hoe hij moet delegeren.
micromanage | micromanagen | Micromanage je team alsjeblieft niet.
productivity | de productiviteit | Werken op afstand verhoogde onze productiviteit.
workflow | de workflow | De nieuwe tool stroomlijnde onze workflow.
outsourcing | de uitbesteding | Uitbesteding verlaagde de kosten maar schaadde de kwaliteit.
compliance | de naleving | Naleving van privacywetgeving is verplicht.
headhunter | de headhunter | Een headhunter nam via LinkedIn contact met me op.
networking | het netwerken | Netwerkevenementen kunnen tot nieuwe kansen leiden.
severance | de ontslagvergoeding | Hij kreeg drie maanden ontslagvergoeding.
work ethic | het arbeidsethos | Ze heeft een ongelooflijk arbeidsethos.
gig economy | de kluseconomie | De kluseconomie biedt flexibiliteit maar weinig zekerheid.
upskill | bijscholen | Bedrijven moeten werknemers bijscholen voor AI.
proactive | proactief | Wees proactief in plaats van op instructies te wachten.
initiative | het initiatief | Ze nam het initiatief om het probleem op te lossen.
leadership | het leiderschap | Sterk leiderschap hield het team bij elkaar.
accountability | de verantwoordingsplicht | We hebben meer verantwoordelijkheid nodig bij dit project.
benchmark | vergelijken; benchmarken | We vergelijken onze prijzen met die van concurrenten.
ROI | het rendement; de ROI | Wat is de ROI van deze campagne?
market share | het marktaandeel | We hebben marktaandeel gewonnen in Japan.
competitive advantage | het concurrentievoordeel | Snelheid is ons concurrentievoordeel.
value proposition | de waardepropositie | Onze waardepropositie moet duidelijk zijn.
pivot | van koers veranderen | De start-up moest van koers veranderen om te overleven.
disrupt | ontwrichten | AI zal veel sectoren ontwrichten.
bottom line | het bedrijfsresultaat | Het nieuwe beleid schaadde ons bedrijfsresultaat.
cost-cutting | de bezuiniging | Bezuinigingen leidden tot minder extraatjes.
merger | de fusie | De fusie creëerde de grootste chipfabrikant van Azië.
acquisition | de overname | De overname was twee miljard dollar waard.
due diligence | het boekenonderzoek; de due diligence | Doe je onderzoek voordat je investeert.
fiscal year | het boekjaar | Ons boekjaar eindigt in maart.
projection | de prognose | Onze verkoopprognose was te optimistisch.
shareholder | de aandeelhouder | Aandeelhouders stemden tegen het plan.
board of directors | de raad van bestuur | De raad van bestuur keurde het budget goed.
CEO | de CEO; de directeur | De CEO kondigde haar vertrek aan.
C-suite | de topdirectie | Weinig vrouwen bereiken de topdirectie.
succession planning | de opvolgingsplanning | Opvolgingsplanning is essentieel voor familiebedrijven.
corporate culture | de bedrijfscultuur | Hun bedrijfscultuur hecht meer waarde aan snelheid dan aan procedures.
diversity and inclusion | diversiteit en inclusie | Het bedrijf nam een hoofd diversiteit en inclusie aan.
psychological safety | de psychologische veiligheid | Psychologische veiligheid helpt teams risico's te nemen.
quiet quitting | het stille stoppen | Stil stoppen weerspiegelt een diep gebrek aan betrokkenheid.
disengagement | de gebrekkige betrokkenheid | Gebrekkige betrokkenheid van werknemers kost bedrijven miljarden.
four-day week | de vierdaagse werkweek | Sommige bedrijven testen een vierdaagse werkweek.
automation | de automatisering | Automatisering vervangt routinebanen.
reskill | omscholen | Werknemers moeten zich omscholen als hun banen veranderen.
intrapreneur | de intrapreneur | Google moedigt intrapreneurs aan om nieuwe producten te bouwen.
OKR | de OKR | We stellen elk kwartaal OKR's op.
cross-functional | multidisciplinair | We hebben een multidisciplinair team gevormd.
buy-in | het draagvlak | We hebben draagvlak nodig bij het hoger management.
corporate governance | het ondernemingsbestuur | Beleggers eisen goed ondernemingsbestuur.
fiduciary duty | de zorgplicht | Bestuurders hebben een zorgplicht tegenover aandeelhouders.
insider trading | de handel met voorkennis | Hij kreeg een gevangenisstraf voor handel met voorkennis.
conflict of interest | het belangenconflict | Meld eventuele belangenconflicten.
whistleblower | de klokkenluider | De klokkenluider bracht de fraude aan het licht.
harassment | de intimidatie | Het bedrijf hanteert een nultolerantiebeleid voor intimidatie.
grievance | de klacht | Ze diende een klacht in bij HR.
collective bargaining | de cao-onderhandelingen | Cao-onderhandelingen leidden tot hogere lonen.
labor union | de vakbond | De vakbond riep een vergadering bijeen.
strike | de staking | De piloten gingen in staking.
minimum wage | het minimumloon | Het minimumloon stijgt elk jaar.
living wage | het leefbaar loon | Een leefbaar loon dekt de basisbehoeften.
pay gap | de loonkloof | De loonkloof tussen mannen en vrouwen wordt langzaam kleiner.
pay transparency | de salaristransparantie | Salaristransparantie helpt ongelijkheid te verminderen.
equity compensation | de beloning in aandelen | Start-ups bieden vaak een beloning in aandelen.
stock options | de aandelenopties | Zijn aandelenopties maakten hem rijk.
vesting | de vesting; het verkrijgen van rechten | De aandelen hebben een vestingschema van vier jaar.
retention | het behoud van personeel | Personeel behouden is goedkoper dan werven.
turnover | het personeelsverloop | Het personeelsverloop in de detailhandel is erg hoog.
talent pipeline | de talentenpijplijn | Stages bouwen een talentenpijplijn op.
employer branding | de employer branding | Sterke employer branding trekt talent aan.
career ladder | de carrièreladder | Ze klom snel op de carrièreladder.
lateral move | de horizontale overstap | Een horizontale overstap kan nieuwe kansen bieden.
sabbatical | de sabbatical | Hij nam een sabbatical van zes maanden.
presenteeism | het presenteïsme | Presenteïsme verlaagt de productiviteit.
right to disconnect | het recht om onbereikbaar te zijn | De wet geeft werknemers het recht om onbereikbaar te zijn.
hustle culture | de hustlecultuur | De hustlecultuur verheerlijkt overwerk.
side hustle | de bijbaan | Ze runt een webwinkel als bijbaan.
portfolio career | de portfoliocarrière | Een portfoliocarrière combineert meerdere banen.
freelancer | de freelancer; de zzp'er | Als zzp'er bepaal ik mijn eigen werktijden.
independent contractor | de zelfstandige | Zelfstandigen krijgen geen betaald verlof.
zero-hours contract | het nulurencontract | Een nulurencontract biedt geen gegarandeerde uren.
asynchronous | asynchroon | Ons team vertrouwt op asynchrone communicatie.
deep work | het geconcentreerde werk | Ik reserveer mijn ochtenden voor geconcentreerd werk.
discretion | de discretie | Ik vertrouw op je discretie.
discreet | discreet | Wees hier alsjeblieft discreet over.
nondisclosure agreement | de geheimhoudingsovereenkomst | Ik heb een geheimhoudingsovereenkomst getekend.
NDA | de NDA | Dat valt onder mijn NDA.
data protection | de gegevensbescherming | Wetten voor gegevensbescherming gelden ook voor personeelsdossiers.
consent | de toestemming | Ze hebben je toestemming nodig om je gegevens te delen.
monitoring | het toezicht; de monitoring | Bekijk het bedrijfsbeleid over het monitoren van e-mail.
digital footprint | de digitale voetafdruk | Denk aan je digitale voetafdruk.
phishing | de phishing | Die e-mail lijkt op phishing.
social engineering | de social engineering | Met social engineering worden mensen verleid hun wachtwoord af te geven.
shoulder surfing | het meekijken over de schouder | Een privacyfilter voorkomt dat mensen over je schouder meekijken.
privacy screen | het privacyfilter | Ik heb een privacyfilter op mijn laptop gezet.
compartmentalize | gescheiden houden | Ik houd werk en privé gescheiden.
impartiality | de onpartijdigheid | HR moet onpartijdigheid tonen.
even-handed | evenwichtig; onpartijdig | Wees onpartijdig tegenover beide teams.
stay above the fray | boven het gekrakeel staan | Ze weet boven het gekrakeel te blijven staan.
caught in the crossfire | tussen twee vuren | Ik wil niet tussen twee vuren terechtkomen.
fence-sitter | de twijfelaar | Neutraal blijven betekent niet dat je een twijfelaar bent.
political capital | het politieke kapitaal | Verspil geen politiek kapitaal aan kleine conflicten.
alliance | het bondgenootschap | Wees voorzichtig met het sluiten van bondgenootschappen.
faction | het kamp; de factie | Het kantoor splitste zich in twee kampen.
power struggle | de machtsstrijd | Er is een machtsstrijd aan de top.
hearsay | het horen zeggen | Dat is alleen van horen zeggen.
grapevine | de geruchtenmolen | Ik hoorde het via de geruchtenmolen.
confidante | de vertrouweling | Kies je vertrouwelingen zorgvuldig.
TMI | te veel informatie | Sorry, dat was te veel informatie.
professional distance | de professionele afstand | Bewaar een professionele afstand tot klanten.
reputation | de reputatie | Je reputatie volgt je overal.
paper trail | het papieren spoor | Leg elke beslissing schriftelijk vast.
document | vastleggen; documenteren | Leg alles schriftelijk vast.
escalate | escaleren | Escaleer het naar HR als het doorgaat.
retaliation | de vergelding; de represaille | Je kunt het melden zonder angst voor represailles.
loose lips sink ships | loslippigheid kost schepen | Onthoud: een loslippig woord kan veel schade doen.
walls have ears | de muren hebben oren | Pas op. De muren hebben oren.
Switzerland | Zwitserland; neutraal | Ik ben hierin Zwitserland.
bite your tongue | op je tong bijten | Soms moet je gewoon op je tong bijten.
keep your head down | je gedeisd houden | Hou je gedeisd en lever goed werk.
stay in your lane | je bij je eigen zaken houden | Hou je bij je eigen zaken en laat hen het uitzoeken.
not my circus, not my monkeys | niet mijn circus, niet mijn apen | Niet mijn circus, niet mijn apen.
throw someone under the bus | iemand voor de bus gooien | Gooi nooit iemand voor de bus om jezelf te beschermen.
act first and ask permission later | eerst doen, later toestemming vragen | Hij doet het liefst eerst en vraagt later toestemming.
ask forgiveness, not permission | vraag vergeving, geen toestemming | Zijn motto is "vraag vergeving, geen toestemming."
do the heavy lifting | het zware werk doen | De stagiairs doen het zware werk en de managers strijken met de eer.
all talk and no action | veel praatjes, weinig daden | De nieuwe manager heeft veel praatjes maar weinig daden.
climb the corporate ladder | carrière maken | Hij wil carrière maken.
a foot in the door | een voet tussen de deur | Deze stage is een voet tussen de deur.
cut corners | de kantjes ervan aflopen | Loop bij veiligheid niet de kantjes ervan af.
go the extra mile | een stapje extra zetten | Zet altijd een stapje extra.
get the axe | ontslagen worden | Drie mensen worden vandaag misschien ontslagen.
glass ceiling | het glazen plafond | Ze doorbrak het glazen plafond in haar bedrijf.
red tape | de bureaucratie | Er is te veel bureaucratie.
a rat race | de ratrace | Het stadsleven is een ratrace.
jump ship | overstappen; het schip verlaten | Twee ingenieurs willen overstappen naar een concurrent.
low-hanging fruit | het laaghangend fruit | Laten we beginnen met het laaghangend fruit.
move the needle | echt verschil maken | Deze advertentie maakt geen echt verschil.
corner office | het hoekkantoor | Ze kreeg eindelijk het hoekkantoor.
a sweetheart deal | een vriendjesdeal | Critici noemden het een vriendjesdeal.
the buck stops here | de verantwoordelijkheid ligt hier | Ik ben de manager; de verantwoordelijkheid ligt bij mij.
put out fires | brandjes blussen | Ik ben de hele dag brandjes aan het blussen.
`,
  phrases: `
Let's circle back to this after the meeting. | Laten we hier na de vergadering op terugkomen.
We need to align on priorities before moving forward. | We moeten het eens worden over de prioriteiten voordat we verdergaan.
I'd like to push back on that timeline. | Ik heb bezwaar tegen die planning.
Remote work has blurred the line between work and home. | Werken op afstand heeft de grens tussen werk en thuis vervaagd.
The right to disconnect is being written into law. | Het recht om onbereikbaar te zijn wordt in de wet vastgelegd.
Always-on culture is a fast track to burnout. | Een cultuur van altijd bereikbaar zijn leidt snel tot een burn-out.
Presenteeism is as damaging as absenteeism. | Presenteïsme is net zo schadelijk als verzuim.
Long hours don't necessarily mean higher productivity. | Lange werkdagen betekenen niet per se een hogere productiviteit.
A four-day week has shown promising results in trials. | De vierdaagse werkweek heeft in proeven veelbelovende resultaten opgeleverd.
Quiet quitting reflects a deeper disengagement. | Stil stoppen weerspiegelt een dieper gebrek aan betrokkenheid.
Employees want purpose, not just a paycheck. | Werknemers willen zingeving, niet alleen een salaris.
Company culture is shaped by what leaders do, not what they say. | Bedrijfscultuur wordt gevormd door wat leiders doen, niet door wat ze zeggen.
Psychological safety allows teams to take risks. | Psychologische veiligheid stelt teams in staat risico's te nemen.
People don't leave companies; they leave managers. | Mensen verlaten geen bedrijven; ze verlaten managers.
Toxic workplaces drive away top talent. | Giftige werkplekken jagen toptalent weg.
Retention is cheaper than recruitment. | Personeel behouden is goedkoper dan werven.
The war for talent has intensified. | De strijd om talent is heviger geworden.
Skills shortages are holding back growth. | Tekorten aan vaardigheden remmen de groei.
Upskilling is no longer optional. | Bijscholing is niet langer vrijblijvend.
AI will reshape far more jobs than it replaces. | AI zal veel meer banen veranderen dan vervangen.
Automation tends to eliminate routine tasks first. | Automatisering schrapt meestal eerst routinetaken.
The gig economy offers flexibility but little security. | De kluseconomie biedt flexibiliteit maar weinig zekerheid.
Gig workers often lack basic labor protections. | Klussers missen vaak basale arbeidsbescherming.
Wage stagnation has eroded the middle class. | Stagnerende lonen hebben de middenklasse uitgehold.
The minimum wage barely covers living costs. | Het minimumloon dekt nauwelijks de kosten van levensonderhoud.
Pay transparency could help close the gender gap. | Salaristransparantie kan helpen de loonkloof tussen mannen en vrouwen te dichten.
Women are still underrepresented in senior leadership. | Vrouwen zijn nog steeds ondervertegenwoordigd in de top.
Diversity initiatives must go beyond box-ticking. | Diversiteitsinitiatieven moeten verder gaan dan het afvinken van lijstjes.
Unconscious bias affects hiring decisions. | Onbewuste vooroordelen beïnvloeden aannamebeslissingen.
Structured interviews reduce bias in recruitment. | Gestructureerde gesprekken verminderen vooroordelen bij werving.
Networking is often more effective than applying online. | Netwerken is vaak effectiever dan online solliciteren.
Many jobs are filled before they're even advertised. | Veel banen worden ingevuld voordat ze zelfs maar worden geadverteerd.
I'm negotiating my salary package. | Ik onderhandel over mijn arbeidsvoorwaarden.
Always negotiate; the first offer is rarely the best. | Onderhandel altijd; het eerste aanbod is zelden het beste.
Equity can be worth more than a higher salary. | Aandelen kunnen meer waard zijn dan een hoger salaris.
Non-compete clauses restrict where you can work next. | Concurrentiebedingen beperken waar je hierna kunt werken.
Read your employment contract carefully. | Lees je arbeidscontract zorgvuldig.
Job hopping is no longer seen as a red flag. | Vaak van baan wisselen wordt niet langer als alarmsignaal gezien.
Loyalty to one company rarely pays off anymore. | Loyaliteit aan één bedrijf loont tegenwoordig zelden nog.
Portfolio careers combine several part-time roles. | Portfoliocarrières combineren meerdere parttimefuncties.
Side hustles have become the norm for young workers. | Bijbaantjes zijn de norm geworden voor jonge werkenden.
A career change in your forties is entirely possible. | Een carrièreswitch in je veertiger jaren is heel goed mogelijk.
Transferable skills make career pivots easier. | Overdraagbare vaardigheden maken een carrièreswitch makkelijker.
Soft skills are increasingly valued by employers. | Werkgevers waarderen soft skills steeds meer.
Emotional intelligence is a key leadership trait. | Emotionele intelligentie is een belangrijke leiderschapseigenschap.
Good managers give credit and take the blame. | Goede managers geven anderen de eer en nemen zelf de schuld.
Delegating effectively is a skill many managers lack. | Effectief delegeren is een vaardigheid die veel managers missen.
Micromanagement signals a lack of trust. | Micromanagement wijst op een gebrek aan vertrouwen.
Clear expectations prevent a lot of conflict. | Duidelijke verwachtingen voorkomen veel conflicten.
Feedback should be specific, timely and actionable. | Feedback moet specifiek, tijdig en bruikbaar zijn.
Annual reviews are being replaced by ongoing check-ins. | Jaarlijkse beoordelingen worden vervangen door doorlopende gesprekken.
Performance metrics can encourage short-term thinking. | Prestatie-indicatoren kunnen kortetermijndenken aanmoedigen.
What gets measured gets managed. | Wat gemeten wordt, wordt gestuurd.
Meetings without a clear purpose waste everyone's time. | Vergaderingen zonder duidelijk doel verspillen ieders tijd.
Deep work requires long stretches without interruption. | Geconcentreerd werk vereist lange periodes zonder onderbreking.
Open-plan offices are bad for concentration. | Kantoortuinen zijn slecht voor de concentratie.
Hybrid work requires deliberate coordination. | Hybride werken vraagt om bewuste coördinatie.
Return-to-office mandates have met fierce resistance. | Verplichtingen om terug naar kantoor te komen stuiten op fel verzet.
Proximity bias favors those who are physically present. | Nabijheidsbias bevoordeelt wie fysiek aanwezig is.
Remote teams need to over-communicate. | Teams op afstand moeten extra veel communiceren.
Asynchronous communication works across time zones. | Asynchrone communicatie werkt over tijdzones heen.
Workplace harassment must be taken seriously. | Intimidatie op de werkvloer moet serieus worden genomen.
Whistleblowers need robust legal protection. | Klokkenluiders hebben sterke wettelijke bescherming nodig.
Labor unions are regaining momentum in some sectors. | Vakbonden winnen in sommige sectoren weer terrein.
Collective bargaining gives workers more leverage. | Collectieve onderhandelingen geven werknemers meer onderhandelingsmacht.
The strike disrupted operations for weeks. | De staking verstoorde de bedrijfsvoering wekenlang.
Layoffs have hit the tech sector hard. | Ontslagen hebben de techsector hard getroffen.
The company announced a hiring freeze. | Het bedrijf kondigde een vacaturestop aan.
Severance packages vary widely. | Ontslagregelingen lopen sterk uiteen.
Being laid off isn't a reflection of your worth. | Ontslagen worden zegt niets over je waarde.
Burnout is an occupational phenomenon, not a personal failing. | Een burn-out is een beroepsgerelateerd verschijnsel, geen persoonlijk falen.
Employers have a duty of care for staff well-being. | Werkgevers hebben een zorgplicht voor het welzijn van personeel.
Mental health days should be normalized. | Dagen voor mentale gezondheid zouden normaal moeten worden.
Overwork culture is deeply rooted in some industries. | Een cultuur van overwerk is in sommige sectoren diep geworteld.
Death from overwork is a recognized problem in East Asia. | Sterven door overwerk is een erkend probleem in Oost-Azië.
Productivity has risen, but wages haven't kept pace. | De productiviteit is gestegen, maar de lonen hebben geen gelijke tred gehouden.
Executive pay has soared relative to average wages. | De beloning van bestuurders is enorm gestegen ten opzichte van het gemiddelde loon.
Stock buybacks benefit shareholders more than workers. | Inkoop van eigen aandelen bevoordeelt aandeelhouders meer dan werknemers.
Stakeholder capitalism considers more than just profit. | Stakeholderkapitalisme kijkt naar meer dan alleen winst.
ESG commitments are often more talk than action. | ESG-toezeggingen zijn vaak meer woorden dan daden.
A strong employer brand attracts better candidates. | Een sterk werkgeversmerk trekt betere kandidaten aan.
Glassdoor reviews can make or break a company's reputation. | Reviews op Glassdoor kunnen de reputatie van een bedrijf maken of breken.
Exit interviews reveal what really drives turnover. | Exitgesprekken laten zien wat het verloop echt veroorzaakt.
High turnover is costly and demoralizing. | Een hoog verloop is duur en demotiverend.
Mentorship programs help retain junior staff. | Mentorprogramma's helpen junior personeel te behouden.
Career ladders need to be clearly defined. | Carrièrepaden moeten duidelijk zijn vastgelegd.
Not everyone wants to move into management. | Niet iedereen wil manager worden.
Dual career tracks reward technical experts too. | Dubbele carrièrepaden belonen ook technische experts.
Intrapreneurship encourages innovation within large firms. | Intrapreneurschap stimuleert innovatie binnen grote bedrijven.
Startups offer autonomy but come with high risk. | Start-ups bieden autonomie, maar brengen een hoog risico met zich mee.
Most startups fail within five years. | De meeste start-ups mislukken binnen vijf jaar.
Failure is treated as a learning experience in Silicon Valley. | In Silicon Valley wordt falen als leerervaring gezien.
A culture of blame stifles innovation. | Een cultuur van schuld zoeken smoort innovatie.
Cross-functional teams break down silos. | Multidisciplinaire teams doorbreken eilandjes.
Clear decision-making rights avoid endless debate. | Duidelijke beslissingsbevoegdheden voorkomen eindeloze discussies.
Disagree and commit is a useful principle. | Het oneens zijn en je toch committeren is een nuttig principe.
Ambiguity is part of most senior roles. | Onduidelijkheid hoort bij de meeste seniorfuncties.
Leadership is about making others better. | Leiderschap draait om anderen beter maken.
I'd rather be respected than liked as a manager. | Als manager word ik liever gerespecteerd dan aardig gevonden.
Work should be part of a good life, not the whole of it. | Werk hoort een deel van een goed leven te zijn, niet het hele leven.
I appreciate you telling me, but I'd rather not get involved. | Fijn dat je het me vertelt, maar ik wil er liever niet bij betrokken raken.
I'm Switzerland on this one. | Hierin ben ik Zwitserland.
I value my relationships with both of you. | Ik waardeer mijn band met jullie allebei.
I don't want to be caught in the crossfire. | Ik wil niet tussen twee vuren terechtkomen.
I'm not comfortable discussing a colleague who isn't here. | Ik praat liever niet over een collega die er niet bij is.
If you have concerns, raise them with him directly. | Als je zorgen hebt, bespreek ze dan rechtstreeks met hem.
I'll leave that to the people involved. | Dat laat ik over aan de betrokkenen.
Staying neutral doesn't mean having no opinion. | Neutraal blijven betekent niet dat je geen mening hebt.
Neutral doesn't mean silent when something is wrong. | Neutraal betekent niet zwijgen als er iets mis is.
If it's harassment, I won't stay neutral. I'll report it. | Als het om intimidatie gaat, blijf ik niet neutraal. Dan meld ik het.
Be even-handed when you deal with competing teams. | Wees onpartijdig als je met concurrerende teams te maken hebt.
Don't let office politics affect your work. | Laat kantoorpolitiek je werk niet beïnvloeden.
Factions come and go, but your reputation stays. | Kampen komen en gaan, maar je reputatie blijft.
Avoid forming alliances in a power struggle. | Sluit geen bondgenootschappen in een machtsstrijd.
What you hear through the grapevine is often wrong. | Wat je via de geruchtenmolen hoort, klopt vaak niet.
Don't act on hearsay. | Handel niet op basis van horen zeggen.
Remember, the walls have ears. | Onthoud: de muren hebben oren.
Loose lips sink ships. | Loslippigheid kan veel schade aanrichten.
Sometimes it's wiser to bite your tongue. | Soms is het verstandiger om op je tong te bijten.
Keep a professional distance from clients and vendors. | Bewaar een professionele afstand tot klanten en leveranciers.
I trust your discretion on this. | Ik reken hierbij op je discretie.
Please be discreet. Nothing has been announced yet. | Wees alsjeblieft discreet. Er is nog niets aangekondigd.
This is covered by a nondisclosure agreement. | Dit valt onder een geheimhoudingsovereenkomst.
Don't let anyone look over your shoulder at your screen. | Laat niemand over je schouder op je scherm meekijken.
A privacy screen helps on trains and in cafés. | Een privacyfilter helpt in de trein en in cafés.
That email looks like phishing. Don't click the link. | Die e-mail lijkt op phishing. Klik niet op de link.
Never give your password to someone who calls claiming to be IT. | Geef je wachtwoord nooit aan iemand die belt en zegt van IT te zijn.
Find out what the company's monitoring policy is. | Zoek uit wat het monitoringbeleid van het bedrijf is.
Assume your work email isn't private. | Ga ervan uit dat je werkmail niet privé is.
Your employer needs a legitimate reason to collect your personal data. | Je werkgever heeft een gegronde reden nodig om je persoonsgegevens te verzamelen.
Think twice before you post anything about work online. | Denk twee keer na voordat je iets over je werk online zet.
Keep a paper trail if a conflict starts to escalate. | Leg alles schriftelijk vast als een conflict begint te escaleren.
Document what happened, when and who was there. | Leg vast wat er gebeurde, wanneer, en wie erbij was.
Employees should be able to report problems without fear of retaliation. | Werknemers moeten problemen kunnen melden zonder angst voor represailles.
Not my circus, not my monkeys. | Niet mijn circus, niet mijn apen.
Keep your head down and let your work speak for itself. | Hou je gedeisd en laat je werk voor zich spreken.
If you're ever in London, by all means visit the museums. | Als je ooit in Londen bent, ga dan zeker naar de musea.
He threw his teammate under the bus to avoid taking responsibility. | Hij gooide zijn teamgenoot voor de bus om geen verantwoordelijkheid te hoeven nemen.
The new pricing strategy could really move the needle on sales. | De nieuwe prijsstrategie kan echt verschil maken voor de verkoop.
Will this move the needle? | Gaat dit echt verschil maken?
Being on the same page doesn't always mean everyone agrees. | Op één lijn zitten betekent niet altijd dat iedereen het eens is.
Back to the drawing board means rethinking the plan; back to square one means losing our progress. | Terug naar de tekentafel betekent het plan herzien; terug bij af betekent onze voortgang kwijtraken.
He acted first and asked permission later, and the boss was furious. | Hij deed het eerst en vroeg later toestemming, en de baas was woedend.
Sometimes it's easier to ask forgiveness than permission. | Soms is het makkelijker om vergeving te vragen dan toestemming.
Passing the buck only makes the problem worse. | De verantwoordelijkheid afschuiven maakt het probleem alleen maar erger.
A good leader takes the blame and shares the credit. | Een goede leider neemt de schuld op zich en deelt de eer.
If you keep cleaning up his mess, he'll never learn. | Als je zijn rommel blijft opruimen, leert hij het nooit.
If you're dumping work on people, at least explain why. | Als je werk op mensen afschuift, leg dan in elk geval uit waarom.
Saying yes in the meeting and doing nothing afterward is just paying lip service. | Ja zeggen in de vergadering en daarna niets doen is gewoon lippendienst bewijzen.
`,
});

// Filling in for someone / filling someone in
addDutch("work", {
  words: `
fill in for | invallen voor | Kun jij vrijdag voor mij invallen?
`,
  phrases: `
Can you fill in for me on Friday? | Kun jij vrijdag voor mij invallen?
Thanks for filling in for me. | Bedankt dat je voor me bent ingevallen.
Who's filling in for Amy while she's on leave? | Wie valt in voor Amy terwijl ze met verlof is?
I'm filling in for Tom today. | Ik val vandaag in voor Tom.
I missed the meeting. Can someone fill me in? | Ik heb de vergadering gemist. Kan iemand me bijpraten?
`,
});
