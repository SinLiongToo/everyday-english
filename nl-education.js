// 荷蘭文對照（Nederlands）：育・教育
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
addDutch("education", {
  words: `
teacher | de leraar / de lerares | Mijn lerares is heel aardig.
homework | het huiswerk | Ik maak mijn huiswerk na het eten.
class | de les | De Engelse les begint om acht uur.
learn | leren | Ik wil Engels leren.
test | de toets | We hebben morgen een wiskundetoets.
library | de bibliotheek | Laten we in de bibliotheek studeren.
school | de school | Ik loop naar school.
student | de leerling | Ze is een goede leerling.
classroom | het klaslokaal | Ons klaslokaal is op de tweede verdieping.
book | het boek | Sla je boek open op bladzijde tien.
pen | de pen | Mag ik een pen lenen?
pencil | het potlood | Schrijf je naam met potlood.
desk | de tafel; het bureau | Mijn tafel staat naast het raam.
notebook | het schrift | Schrijf de nieuwe woorden in je schrift.
question | de vraag | Mag ik een vraag stellen?
answer | het antwoord | Wat is het antwoord op vraag drie?
read | lezen | Ik lees elke avond een verhaal.
write | schrijven | Schrijf hier alsjeblieft je naam.
study | studeren; leren | Ik leer elke dag Engels.
easy | makkelijk | Deze toets is makkelijk.
difficult | moeilijk | Wiskunde is moeilijk voor mij.
math | de wiskunde; het rekenen | Op maandag heb ik wiskunde.
science | de natuurwetenschappen | We doen proefjes bij natuurkunde.
history | de geschiedenis | Op school leren we over geschiedenis.
art | de tekenles; de kunst | We maakten tekeningen bij tekenen.
lesson | de les | De les van vandaag gaat over dieren.
page | de bladzijde | Sla bladzijde twintig op, alsjeblieft.
word | het woord | Hoe zeg je dit woord?
sentence | de zin | Maak een zin met dit woord.
eraser | de gum | Mag ik je gum gebruiken?
backpack | de rugzak; de schooltas | Mijn schooltas is heel zwaar.
ruler | de liniaal | Gebruik een liniaal om een lijn te trekken.
grade | de groep; de klas | Ik zit in groep zeven.
subject | het vak | Wat is je favoriete vak?
English | het Engels | Ik spreek een beetje Engels.
Chinese | het Chinees | Chinees is moeilijk om te schrijven.
PE | de gym | Bij gym spelen we basketbal.
geography | de aardrijkskunde | Ik hou van kaarten, dus ik vind aardrijkskunde geweldig.
spell | spellen | Hoe spel je je naam?
count | tellen | Kun je in het Engels tot tien tellen?
listen | luisteren | Luister naar de leraar.
speak | spreken | Spreek langzaam, alsjeblieft.
repeat | herhalen; nazeggen | Zeg me alsjeblieft na.
know | weten | Ik weet het antwoord niet.
think | denken | Even denken.
remember | onthouden; zich herinneren | Ik kan me het woord niet herinneren.
forget | vergeten | Vergeet je huiswerk niet.
ask | vragen | Vraag het me als je vragen hebt.
raise your hand | je vinger opsteken | Steek je vinger op als je iets wilt zeggen.
board | het bord | Kijk naar het bord.
chalk | het krijt | De leraar schrijft met krijt.
glue | de lijm | Ik heb lijm nodig voor mijn werkstuk.
scissors | de schaar | Knip het papier met een schaar.
paper | het papier | Mag ik een vel papier?
crayon | het waskrijtje | De kinderen kleurden met waskrijtjes.
dictionary | het woordenboek | Zoek het op in het woordenboek.
pass | halen; slagen | Ik hoop dat ik de toets haal.
fail | zakken | Maak je geen zorgen als je een keer zakt.
score | de score; het cijfer | Wat was je score?
correct | goed; juist | Je antwoord is goed.
wrong | fout | Sorry, dat is fout.
break | de pauze | We hebben tien minuten pauze.
bell | de bel | De bel gaat om twaalf uur.
principal | de directeur | De directeur hield een toespraak.
kindergarten | de kleuterschool | Mijn zusje gaat naar de kleuterschool.
elementary school | de basisschool | Ik zat op de basisschool in Tainan.
high school | de middelbare school | Mijn broer zit op de middelbare school.
letter | de letter | Het Engels heeft 26 letters.
pencil case | het etui | Mijn etui is blauw.
marker | de stift | Schrijf op het bord met een stift.
paper clip | de paperclip | Houd de bladzijden bij elkaar met een paperclip.
stapler | de nietmachine | Mag ik je nietmachine gebruiken?
map | de kaart | Zoek Taiwan op de kaart.
globe | de wereldbol | Er staat een wereldbol in ons klaslokaal.
computer | de computer | We gebruiken een computer in de les.
music | de muziek | Op maandag hebben we muziekles.
lunchbox | de broodtrommel | Ik ben mijn broodtrommel vergeten.
uniform | het uniform | We dragen een uniform op school.
friend | de vriend / de vriendin | Zij is mijn vriendin op school.
name | de naam | Schrijf je naam op het papier.
number | het aantal; het getal | Tel het aantal leerlingen.
color | de kleur | Welke kleur is het?
shape | de vorm | Een cirkel is een vorm.
story | het verhaal | De leraar las ons een verhaal voor.
song | het liedje | Laten we een liedje zingen.
game | het spel | We deden een spel in de Engelse les.
play | spelen | In de pauze spelen we buiten.
draw | tekenen | Teken een kat.
paint | schilderen | We schilderen bij tekenen.
cut | knippen | Knip het papier doormidden.
explain | uitleggen | Kun je dit woord uitleggen?
help | helpen | Kun je me helpen?
try | proberen | Probeer het nog eens!
practice | oefenen | Oefen elke dag je spelling.
mistake | de fout | Het is niet erg om een fout te maken.
quiet | stil | Wees alsjeblieft stil in de bibliotheek.
late | te laat | Kom niet te laat op school.
absent | afwezig | Tom is vandaag afwezig.
present | aanwezig | Iedereen is aanwezig.
playground | het schoolplein | We spelen op het schoolplein.
bookstore | de boekwinkel | Laten we na de lunch bij de boekwinkel afspreken.
bookshelf | de boekenplank | De stripboeken staan op de onderste plank.
novel | de roman | Ik zoek een goede roman om te lezen.
comic book | het stripboek | Mijn broer koopt elke week een stripboek.
magazine | het tijdschrift | Dit tijdschrift komt elke maand uit.
author | de schrijver | Wie is de schrijver van dit boek?
title | de titel | Ik ben de titel van het boek vergeten.
cover | de omslag; de kaft | Ik vind de omslag van dit boek prachtig.
price | de prijs | Wat is de prijs van dit boek?
cashier | de kassa | Betaal alstublieft bij de kassa.
receipt | de bon | Mag ik een bon, alstublieft?
bag | de tas | Heeft u een tas nodig voor uw boeken?
bookmark | de boekenlegger | Ik kreeg een gratis boekenlegger bij mijn boek.
`,
  phrases: `
Can you say that again, please? | Kunt u dat nog eens zeggen, alstublieft?
What does this word mean? | Wat betekent dit woord?
How do you spell it? | Hoe spel je het?
Good morning, teacher. | Goedemorgen, juf.
Open your books, please. | Sla je boeken open, alsjeblieft.
Turn to page ten. | Ga naar bladzijde tien.
Close your books. | Doe je boeken dicht.
Listen carefully. | Luister goed.
Repeat after me. | Zeg me na.
Read it out loud. | Lees het hardop voor.
Can you say that again? | Kun je dat nog eens zeggen?
Please speak slowly. | Spreek alsjeblieft langzaam.
I don't understand. | Ik begrijp het niet.
I have a question. | Ik heb een vraag.
Can I ask a question? | Mag ik een vraag stellen?
How do you say this in English? | Hoe zeg je dit in het Engels?
Raise your hand. | Steek je vinger op.
Sit down, please. | Ga zitten, alsjeblieft.
Stand up, please. | Sta op, alsjeblieft.
Be quiet, please. | Stil, alsjeblieft.
Work in pairs. | Werk in tweetallen.
Work in groups of four. | Werk in groepjes van vier.
Write your name here. | Schrijf hier je naam.
Take out a pen. | Pak een pen.
Can I borrow a pencil? | Mag ik een potlood lenen?
I forgot my book. | Ik ben mijn boek vergeten.
Where is my homework? | Waar is mijn huiswerk?
I finished my homework. | Ik ben klaar met mijn huiswerk.
I didn't do my homework. | Ik heb mijn huiswerk niet gemaakt.
Hand in your homework. | Lever je huiswerk in.
The test is on Friday. | De toets is op vrijdag.
I have a test tomorrow. | Ik heb morgen een toets.
I need to study tonight. | Ik moet vanavond leren.
I passed the test! | Ik heb de toets gehaald!
I failed the test. | Ik ben gezakt voor de toets.
I got a good grade. | Ik heb een goed cijfer gehaald.
What did you get? | Wat had jij?
Let's study together. | Laten we samen leren.
Can you help me with this? | Kun je me hiermee helpen?
Is this right? | Is dit goed?
That's correct. | Dat klopt.
That's wrong. Try again. | Dat is fout. Probeer het nog eens.
Good job! | Goed gedaan!
Well done! | Prima gedaan!
What's the answer? | Wat is het antwoord?
I know the answer. | Ik weet het antwoord.
I don't know. | Ik weet het niet.
Let me think. | Even denken.
Look at the board. | Kijk naar het bord.
Copy this down. | Schrijf dit over.
Can I go to the bathroom? | Mag ik naar de wc?
Class starts at eight. | De les begint om acht uur.
Don't be late for class. | Kom niet te laat in de les.
Sorry I'm late. | Sorry dat ik te laat ben.
It's time for lunch. | Het is tijd voor de lunch.
School is over. | De school is uit.
See you tomorrow. | Tot morgen.
What's your favorite subject? | Wat is je lievelingsvak?
I like math. | Ik vind wiskunde leuk.
English is fun. | Engels is leuk.
Science is hard for me. | Natuurkunde vind ik moeilijk.
I go to school by bus. | Ik ga met de bus naar school.
My school is big. | Mijn school is groot.
I'm in grade five. | Ik zit in groep zeven.
Who is your teacher? | Wie is je leraar?
My teacher is very kind. | Mijn leraar is heel aardig.
I have many friends at school. | Ik heb veel vrienden op school.
Where is the library? | Waar is de bibliotheek?
I want to borrow this book. | Ik wil dit boek lenen.
Return the book next week. | Breng het boek volgende week terug.
Let's go to the playground. | Laten we naar het schoolplein gaan.
We have PE today. | We hebben vandaag gym.
I'm good at drawing. | Ik ben goed in tekenen.
Practice makes perfect. | Oefening baart kunst.
Write a short story. | Schrijf een kort verhaal.
Draw a picture. | Maak een tekening.
Use a ruler. | Gebruik een liniaal.
Erase it. | Gum het uit.
Check your spelling. | Controleer je spelling.
Count to ten. | Tel tot tien.
Two plus two is four. | Twee plus twee is vier.
What time is it now? | Hoe laat is het nu?
Read this page. | Lees deze bladzijde.
Learn these words. | Leer deze woorden.
Do your best. | Doe je best.
Don't give up. | Geef niet op.
I'm learning English. | Ik leer Engels.
I want to speak English well. | Ik wil goed Engels spreken.
English is useful. | Engels is nuttig.
I study every day. | Ik leer elke dag.
My bag is heavy. | Mijn tas is zwaar.
I have three classes today. | Ik heb vandaag drie lessen.
Is there school tomorrow? | Is er morgen school?
Summer vacation starts next week. | De zomervakantie begint volgende week.
I like my school. | Ik vind mijn school leuk.
Thank you, teacher. | Dank je wel, juf.
Please write it on the board. | Schrijf het alsjeblieft op het bord.
I can't see the board. | Ik kan het bord niet zien.
Let's check the answers. | Laten we de antwoorden nakijken.
Can I sit here? | Mag ik hier zitten?
Is there a bookstore near here? | Is er hier een boekwinkel in de buurt?
I'm looking for a book. | Ik zoek een boek.
Where are the children's books? | Waar zijn de kinderboeken?
Where can I find English books? | Waar vind ik Engelse boeken?
Do you have this book? | Heeft u dit boek?
How much is this book? | Hoeveel kost dit boek?
Can I read it here? | Mag ik het hier lezen?
I'm just looking, thanks. | Ik kijk alleen even, dank u.
I'll take this one. | Ik neem deze.
Can I pay by card? | Kan ik met de kaart betalen?
Do you have a bag? | Heeft u een tas?
This book looks interesting. | Dit boek ziet er interessant uit.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("education", {
  words: `
major | het hoofdvak; de studierichting | Mijn studierichting is informatica.
scholarship | de beurs | Ze kreeg een beurs om in het buitenland te studeren.
deadline | de deadline | De deadline voor het verslag is vrijdag.
semester | het semester | Dit semester volg ik vijf vakken.
tuition | het collegegeld | Het collegegeld wordt elk jaar duurder.
graduate | afstuderen | Ik studeer volgend jaar juni af.
assignment | de opdracht | De opdracht moet volgende maandag af zijn.
essay | het essay | Ik moet een essay van 1.000 woorden schrijven.
presentation | de presentatie | Ik ben zenuwachtig voor mijn presentatie morgen.
research | het onderzoek | Ze doet onderzoek naar plastic in de oceaan.
lecture | het college | Het college was lang maar interessant.
professor | de professor; de hoogleraar | Mijn professor gaf ons extra leesstof.
campus | de campus | De campus is prachtig in de lente.
dormitory | het studentenhuis | Ik woon in een studentenhuis op de campus.
credit | het studiepunt | Dit vak is drie studiepunten waard.
textbook | het studieboek | Het studieboek kost bijna tweeduizend dollar.
midterm | het tussentijdse tentamen | Hoe ging je tussentijdse tentamen?
attendance | de aanwezigheid | Aanwezigheid telt voor tien procent van het cijfer.
cheat | spieken | Studenten die spieken, zakken voor het vak.
tutor | de bijlesdocent | Ik heb twee keer per week bijles wiskunde.
cram school | het bijlesinstituut | Veel Taiwanese leerlingen gaan na school naar een bijlesinstituut.
enroll | zich inschrijven | Ik wil me inschrijven voor een cursus Japans.
degree | het diploma; de graad | Ze heeft een diploma in economie.
bachelor's | de bachelor | Hij rondde zijn bachelor in vier jaar af.
master's | de master | Ik solliciteer voor een master in design.
internship | de stage | Ik loop deze zomer stage.
extracurricular | buitenschools | Buitenschoolse activiteiten staan goed op aanmeldingen.
study abroad | in het buitenland studeren | Ik hoop in Canada te studeren.
review | herhalen | Laten we de woordenschat herhalen voor de toets.
memorize | uit het hoofd leren | Ik leer elke dag tien nieuwe woorden uit mijn hoofd.
skip class | spijbelen | Spijbel niet vlak voor het tentamen.
group project | het groepsproject | Ons groepsproject moet volgende week af zijn.
handout | de hand-out | Pak een hand-out en geef de rest door.
pop quiz | de overhoring | We hadden vandaag een onverwachte overhoring.
GPA | het gemiddelde cijfer | Mijn gemiddelde cijfer is dit semester gedaald.
transcript | de cijferlijst | Voeg alstublieft uw cijferlijst bij.
diploma | het diploma | Ik kreeg mijn diploma in juni.
certificate | het certificaat | Ik heb een certificaat Japans gehaald.
elective | het keuzevak | Ik volg een keuzevak film.
required course | het verplichte vak | Calculus is een verplicht vak.
prerequisite | de toelatingseis | Statistiek is een toelatingseis voor dit vak.
office hours | het spreekuur | Ga naar het spreekuur als je het niet snapt.
teaching assistant | de studentassistent | De studentassistent beoordeelt onze practica.
lab | het practicum | Op donderdag hebben we scheikundepracticum.
seminar | het werkcollege | Het werkcollege heeft maar twaalf studenten.
club | de club; de vereniging | Ik ben lid geworden van de fotografieclub.
student council | de leerlingenraad | Ze is gekozen in de leerlingenraad.
exchange student | de uitwisselingsstudent | We hebben een uitwisselingsstudent uit Frankrijk.
entrance exam | het toelatingsexamen | Het toelatingsexamen is in juli.
college | de universiteit; de hogeschool | Waar wil je gaan studeren?
university | de universiteit | De Nationale Taiwan Universiteit staat in Taipei.
online course | de onlinecursus | Ik volg een onlinecursus Python.
due | moeten worden ingeleverd | Het verslag moet vrijdag worden ingeleverd.
submit | inleveren | Lever je huiswerk online in.
proofread | nalezen | Lees je essay altijd na.
outline | de opzet | Maak een opzet voordat je begint.
draft | het concept; de eerste versie | Dit is nog maar mijn eerste versie.
take notes | aantekeningen maken | Ik maak aantekeningen op mijn laptop.
attend | bijwonen | Je moet elke les bijwonen.
retake | herkansen; overdoen | Ik moet scheikunde overdoen.
dropout | de voortijdige schoolverlater | Hij werd op zijn zestiende een voortijdige schoolverlater.
graduate school | de vervolgopleiding (master/promotie) | Ze meldt zich aan voor een vervolgopleiding.
student loan | de studielening | Ik betaal mijn studielening nog steeds af.
motivation | de motivatie | Na de tussentijdse tentamens verloor ik mijn motivatie.
concentrate | zich concentreren | Ik kan me niet concentreren met muziek aan.
strict | streng | Onze leraar is streng maar rechtvaardig.
course | de cursus; het vak | Ik volg een cursus marketing.
module | de module | Deze module gaat over grammatica.
quiz | de overhoring | Vrijdag hebben we een woordjesoverhoring.
final exam | het eindexamen | Het eindexamen telt voor de helft van het cijfer.
report card | het rapport | Mijn ouders waren blij met mijn rapport.
parent-teacher meeting | de ouderavond | De ouderavond is op donderdag.
field trip | de excursie | We gingen op excursie naar het museum.
graduation | de diploma-uitreiking | Mijn diploma-uitreiking is in juni.
ceremony | de ceremonie | De ceremonie begint om tien uur.
classmate | de klasgenoot | Ze was mijn klasgenoot op de middelbare school.
senior | de vierdejaars; de eindexamenkandidaat | Hij is dit jaar vierdejaars.
freshman | de eerstejaars | Elke eerstejaars woont in de studentenhuizen.
sophomore | de tweedejaars | Ik ben tweedejaars en studeer biologie.
junior | de derdejaars | Ze is derdejaars aan de Nationale Taiwan Universiteit.
library card | de bibliotheekpas | Je hebt een bibliotheekpas nodig om boeken te lenen.
study group | de studiegroep | Onze studiegroep komt elke woensdag bij elkaar.
extension | het uitstel | Kan ik uitstel krijgen voor mijn essay?
recommendation letter | de aanbevelingsbrief | Mijn professor schreef een aanbevelingsbrief voor me.
personal statement | de motivatiebrief | Ik werk nog aan mijn motivatiebrief.
application | de aanmelding | Ik heb mijn aanmelding online ingediend.
acceptance letter | de toelatingsbrief | Ik heb vandaag mijn toelatingsbrief gekregen!
waiting list | de wachtlijst | Ik sta op de wachtlijst voor dat vak.
interview | het gesprek | De school nodigde me uit voor een gesprek.
part-time job | de bijbaan | Ik heb een bijbaan in een café.
language exchange | de taaluitwisseling | Ik heb een partner gevonden voor taaluitwisseling.
proficiency | de taalvaardigheid | Je hebt een bewijs van Engelse taalvaardigheid nodig.
fluent | vloeiend | Ze spreekt drie talen vloeiend.
vocabulary | de woordenschat | Lezen helpt je woordenschat uit te breiden.
grammar | de grammatica | De Engelse grammatica kan lastig zijn.
pronunciation | de uitspraak | Haar uitspraak is heel duidelijk.
accent | het accent | Hij heeft een licht Brits accent.
procrastinate | uitstellen | Ik stel voor tentamens altijd alles uit.
cram | stampen | Ik moest stampen voor de toets.
all-nighter | de nacht doorhalen | Ik heb de nacht doorgehaald om mijn paper af te maken.
bestseller | de bestseller | Van deze bestseller zijn een miljoen exemplaren verkocht.
paperback | de paperback | De paperback is goedkoper en lichter.
hardcover | de gebonden uitgave | Ik kocht de gebonden uitgave als cadeau.
edition | de editie | Is dit de nieuwste editie?
in stock | op voorraad | Heeft u dit boek op voorraad?
out of stock | uitverkocht | Sorry, die titel is uitverkocht.
order in | bestellen | We kunnen een exemplaar voor u bestellen.
genre | het genre | Detectives zijn mijn favoriete genre.
section | de afdeling | Waar is de afdeling reizen?
browse | rondneuzen | In het weekend neus ik graag rond tussen de boekenkasten.
blurb | de flaptekst | Door de flaptekst op de achterkant wilde ik het lezen.
gift wrap | inpakken als cadeau | Kunt u dit boek als cadeau inpakken?
membership card | de klantenpas | Leden krijgen tien procent korting met een klantenpas.
secondhand bookstore | het antiquariaat | Ik vond een zeldzaam boek in een antiquariaat.
book signing | de signeersessie | De schrijver houdt zaterdag een signeersessie.
hit the books | blokken | Ik moet vanavond blokken.
by heart | uit het hoofd | Leer deze woorden uit je hoofd.
teacher's pet | het lievelingetje van de leraar | Iedereen noemt hem het lievelingetje van de leraar.
pass with flying colors | met vlag en wimpel slagen | Ik hoop met vlag en wimpel te slagen.
copycat | de na-aper | Wees geen na-aper.
brainstorm | brainstormen | Laten we wat ideeën brainstormen.
bookworm | de boekenwurm | Mijn zus is een boekenwurm.
cut class | spijbelen | Hij spijbelde om games te spelen.
school of thought | de denkrichting | Volgens één denkrichting helpt huiswerk.
know the ropes | de weg weten | Vraag het Amy; zij weet de weg.
show of hands | handopsteken | Laten we het met handopsteken doen.
by the book | volgens het boekje | Onze leraar doet alles volgens het boekje.
draw a blank | niet op iets kunnen komen | Ik kan nooit op namen komen.
crack the books | de boeken induiken | Tijd om de boeken in te duiken.
`,
  phrases: `
I'm cramming for my final exam. | Ik zit te blokken voor mijn eindexamen.
Could I get an extension on the assignment? | Kan ik uitstel krijgen voor de opdracht?
What are you planning to do after you graduate? | Wat ben je van plan na je afstuderen?
I'm majoring in economics. | Ik studeer economie als hoofdvak.
What are you studying at university? | Wat studeer je aan de universiteit?
I'm in my second year. | Ik zit in mijn tweede jaar.
I'm minoring in Japanese. | Ik heb Japans als bijvak.
When is the deadline for the assignment? | Wanneer is de deadline voor de opdracht?
Can I get an extension on my essay? | Kan ik uitstel krijgen voor mijn essay?
I pulled an all-nighter to finish my paper. | Ik heb de nacht doorgehaald om mijn paper af te maken.
I'm cramming for my finals. | Ik zit te blokken voor mijn tentamens.
The midterm was harder than I expected. | Het tussentijdse tentamen was moeilijker dan ik had verwacht.
I think I did pretty well on the exam. | Ik denk dat het tentamen best goed ging.
I need to retake the course. | Ik moet het vak overdoen.
Attendance counts for 10 percent of the grade. | Aanwezigheid telt voor 10 procent van het cijfer.
The professor is really strict about plagiarism. | De professor is heel streng op plagiaat.
Make sure you cite your sources. | Zorg dat je je bronnen vermeldt.
Could you explain that part again? | Kunt u dat stuk nog eens uitleggen?
I'm not sure I follow. | Ik weet niet zeker of ik het kan volgen.
Could you give an example? | Kunt u een voorbeeld geven?
What's the difference between these two? | Wat is het verschil tussen deze twee?
I take notes on my laptop. | Ik maak aantekeningen op mijn laptop.
Can I borrow your notes from last week? | Mag ik je aantekeningen van vorige week lenen?
We have a group project due next Monday. | Ons groepsproject moet volgende maandag af zijn.
Let's divide up the work. | Laten we het werk verdelen.
One person isn't pulling their weight. | Eén persoon doet zijn deel niet.
I'm giving a presentation tomorrow. | Ik geef morgen een presentatie.
I get nervous speaking in front of the class. | Ik word zenuwachtig als ik voor de klas moet spreken.
Let's form a study group. | Laten we een studiegroep vormen.
The library is open until midnight during exams. | Tijdens de tentamens is de bibliotheek tot middernacht open.
I study better in a quiet place. | Ik studeer beter op een rustige plek.
I'm applying for a scholarship. | Ik vraag een beurs aan.
The tuition fees are very high. | Het collegegeld is erg hoog.
I took out a student loan. | Ik heb een studielening afgesloten.
I work part-time to pay for school. | Ik werk parttime om mijn studie te betalen.
I'm thinking about studying abroad. | Ik denk erover om in het buitenland te studeren.
What do I need to apply? | Wat heb ik nodig om me aan te melden?
You need a recommendation letter. | Je hebt een aanbevelingsbrief nodig.
I'm writing my personal statement. | Ik schrijf mijn motivatiebrief.
I got accepted to my first-choice school! | Ik ben toegelaten tot de school van mijn eerste keus!
I didn't get in. | Ik ben niet toegelaten.
I'm on the waiting list. | Ik sta op de wachtlijst.
What's the entry requirement for this program? | Wat is de toelatingseis voor deze opleiding?
I need to take an English proficiency test. | Ik moet een Engelse taaltoets doen.
My IELTS score wasn't high enough. | Mijn IELTS-score was niet hoog genoeg.
I'm taking an online course in data science. | Ik volg een onlinecursus datawetenschap.
Online classes require a lot of self-discipline. | Online lessen vragen veel zelfdiscipline.
I learn best by doing. | Ik leer het best door te doen.
Some students learn better visually. | Sommige leerlingen leren beter visueel.
I can't concentrate for more than an hour. | Ik kan me niet langer dan een uur concentreren.
Take regular breaks when you study. | Neem regelmatig pauze als je studeert.
I've been procrastinating all week. | Ik heb de hele week alles uitgesteld.
I need to manage my time better. | Ik moet mijn tijd beter indelen.
My kids go to cram school after class. | Mijn kinderen gaan na school naar bijles.
Homework takes up their whole evening. | Huiswerk neemt hun hele avond in beslag.
There's too much pressure on students. | Er staat te veel druk op leerlingen.
Parents' night is next Thursday. | De ouderavond is volgende donderdag.
The teacher said he's doing well. | De leraar zei dat het goed met hem gaat.
She needs some extra help with math. | Ze heeft wat extra hulp nodig bij wiskunde.
We hired a tutor for him. | We hebben een bijlesdocent voor hem ingehuurd.
Which elective are you taking? | Welk keuzevak volg je?
The course is fully booked. | Het vak zit vol.
I dropped the class. | Ik ben met het vak gestopt.
The lecture was really interesting. | Het college was echt interessant.
The professor's lectures are a bit dry. | De colleges van de professor zijn een beetje droog.
I fell asleep in class. | Ik viel in slaap tijdens de les.
Office hours are on Wednesday afternoon. | Het spreekuur is op woensdagmiddag.
I emailed my professor about my grade. | Ik heb mijn professor gemaild over mijn cijfer.
My thesis is due in June. | Mijn scriptie moet in juni af zijn.
My supervisor gave me some useful feedback. | Mijn begeleider gaf me nuttige feedback.
I'm graduating next summer. | Ik studeer volgende zomer af.
Congratulations on your graduation! | Gefeliciteerd met je afstuderen!
What are you going to do after graduation? | Wat ga je doen na je afstuderen?
I want to go on to graduate school. | Ik wil doorstuderen.
I'm taking a gap year. | Ik neem een tussenjaar.
Learning a language takes time. | Een taal leren kost tijd.
I practice speaking with a language partner. | Ik oefen spreken met een taalpartner.
I watch movies with English subtitles. | Ik kijk films met Engelse ondertiteling.
My listening is better than my speaking. | Mijn luistervaardigheid is beter dan mijn spreekvaardigheid.
Grammar is my weak point. | Grammatica is mijn zwakke punt.
I keep a vocabulary notebook. | Ik houd een woordenschrift bij.
Spaced repetition really helps me remember words. | Gespreide herhaling helpt me echt om woorden te onthouden.
Don't be afraid to make mistakes. | Wees niet bang om fouten te maken.
It's never too late to learn. | Het is nooit te laat om te leren.
I'm taking an evening class in photography. | Ik volg een avondcursus fotografie.
The school has excellent facilities. | De school heeft uitstekende voorzieningen.
Class sizes are getting smaller. | De klassen worden kleiner.
The school is known for its science program. | De school staat bekend om haar bètaprogramma.
Students have to wear uniforms. | Leerlingen moeten een uniform dragen.
The school year starts in September. | Het schooljaar begint in september.
We have a field trip next week. | Volgende week gaan we op excursie.
The exam results come out next month. | De examenuitslagen komen volgende maand.
I'm proud of how much I've improved. | Ik ben trots op hoeveel ik vooruit ben gegaan.
I want to get a certificate in this field. | Ik wil een certificaat halen in dit vakgebied.
Education opens doors. | Onderwijs opent deuren.
I learned more from my mistakes than from textbooks. | Ik heb meer geleerd van mijn fouten dan van studieboeken.
Good teachers can change your life. | Goede leraren kunnen je leven veranderen.
I still keep in touch with my old teacher. | Ik heb nog steeds contact met mijn oude leraar.
Could you look over my essay before I hand it in? | Kun je mijn essay doorlezen voordat ik het inlever?
The reading list for this course is huge. | De literatuurlijst voor dit vak is enorm.
Could you help me find a book? I only know the author's name. | Kunt u me helpen een boek te vinden? Ik weet alleen de naam van de schrijver.
Do you have this in paperback? | Heeft u dit als paperback?
Is this the newest edition? | Is dit de nieuwste editie?
When will it be back in stock? | Wanneer is het weer op voorraad?
Could you order it in for me? | Kunt u het voor me bestellen?
Can you call me when it arrives? | Kunt u me bellen als het binnen is?
Can I return it if it's a gift? | Kan ik het ruilen als het een cadeau is?
Could you gift wrap it, please? | Kunt u het als cadeau inpakken, alstublieft?
Do members get a discount? | Krijgen leden korting?
What are your best sellers this month? | Wat zijn uw bestsellers van deze maand?
Can you recommend a good mystery novel? | Kunt u een goede detectiveroman aanraden?
Is there a café inside the bookstore? | Is er een café in de boekwinkel?
`,
});

// ---------- 高級 Advanced ----------
addDutch("education", {
  words: `
curriculum | het curriculum; het leerplan | Het nieuwe curriculum legt de nadruk op kritisch denken.
rote learning | het stampen; het uit het hoofd leren | Alleen stampen levert geen echt begrip op.
dissertation | het proefschrift | Hij schrijft zijn proefschrift over klimaatbeleid.
lifelong learning | het levenslang leren | Levenslang leren is onmisbaar in een veranderende economie.
equity | de kansengelijkheid | Kansengelijkheid in het onderwijs blijft een grote uitdaging.
pedagogy | de pedagogiek; de didactiek | Haar didactiek richt zich op projectonderwijs.
academia | de academische wereld | Ze verliet de academische wereld om in het bedrijfsleven te werken.
thesis | de scriptie | Mijn masterscriptie gaat over hitte-eilanden in de stad.
peer review | de peerreview | Het artikel ligt momenteel ter beoordeling bij vakgenoten.
plagiarism | het plagiaat | Voor plagiaat kun je van school worden gestuurd.
citation | de bronvermelding | Elke bronvermelding moet de APA-stijl volgen.
methodology | de methodologie | Je methodologie moet duidelijker.
hypothesis | de hypothese | De gegevens ondersteunden onze hypothese niet.
empirical | empirisch | We hebben meer empirisch bewijs nodig.
literacy | de geletterdheid | Digitale geletterdheid is net zo belangrijk als lezen.
vocational | beroeps- | Beroepsopleidingen leiden leerlingen op voor specifieke beroepen.
tertiary | tertiair; hoger | Het hoger onderwijs groeit in heel Azië.
meritocracy | de meritocratie | Sommigen vinden dat examens een valse indruk van meritocratie geven.
admissions | de toelating | De toelating tot universiteiten is zeer competitief.
accreditation | de accreditatie | De opleiding kreeg internationale accreditatie.
tenure | de vaste aanstelling | Ze kreeg na zeven jaar een vaste aanstelling.
faculty | het docentenkorps; de faculteit | Het docentenkorps stemde over het nieuwe beleid.
alumni | de alumni | Alumni doneerden geld voor een nieuwe bibliotheek.
endowment | het vermogen; het fonds | Harvard heeft het grootste vermogen van alle universiteiten.
holistic | holistisch | Ze hanteren een holistische benadering van onderwijs.
bilingual | tweetalig | Taiwan zet in op tweetalig onderwijs.
inclusive | inclusief | Inclusieve klassen ondersteunen leerlingen met een beperking.
cognitive | cognitief | Slaap beïnvloedt de cognitieve prestaties.
metacognition | de metacognitie | Metacognitie betekent nadenken over je eigen denken.
autonomy | de autonomie | Leraren willen meer autonomie in de klas.
assessment | de toetsing | Toetsing moet verder gaan dan meerkeuzevragen.
syllabus | de studiehandleiding | Kijk in de studiehandleiding voor de literatuurlijst.
mentor | de mentor | Een goede mentor kan je loopbaan veranderen.
flipped classroom | de flipped classroom | In een flipped classroom kijken leerlingen de uitleg thuis.
blended learning | het blended learning | Blended learning combineert online lessen met lessen in de klas.
differentiated instruction | het gedifferentieerd lesgeven | Gedifferentieerd lesgeven komt tegemoet aan wat elke leerling nodig heeft.
formative assessment | de formatieve toetsing | Formatieve toetsing stuurt het lesgeven tijdens het semester.
rubric | de beoordelingsrubric | De beoordelingsrubric legt uit hoe essays worden beoordeeld.
scaffolding | de ondersteuning (scaffolding) | Scaffolding helpt leerlingen complexe taken aan te pakken.
inquiry-based | onderzoekend | Onderzoekend leren begint met vragen.
STEM | de bètavakken | Meisjes zijn ondervertegenwoordigd in de bètavakken.
humanities | de geesteswetenschappen | Het geld voor de geesteswetenschappen slinkt.
liberal arts | de liberal arts | Een opleiding in de liberal arts leert breed denken.
interdisciplinary | interdisciplinair | De opleiding is interdisciplinair.
attainment | het opleidingsniveau | Het inkomen van ouders voorspelt het opleidingsniveau.
achievement gap | de prestatiekloof | De prestatiekloof werd tijdens de pandemie groter.
dropout rate | de uitval | De uitval is dit jaar gedaald.
grade inflation | de cijferinflatie | Door cijferinflatie zeggen cijferlijsten minder.
standardized testing | de gestandaardiseerde toetsing | Critici zeggen dat gestandaardiseerde toetsing het curriculum versmalt.
cram culture | de bijlescultuur | De bijlescultuur legt enorme druk op tieners.
academic pressure | de prestatiedruk | Prestatiedruk beïnvloedt de geestelijke gezondheid van leerlingen.
gifted | hoogbegaafd | Ze zit in een programma voor hoogbegaafde leerlingen.
special education | het speciaal onderwijs | Er is een tekort aan leraren in het speciaal onderwijs.
EdTech | de onderwijstechnologie | Onderwijstechnologiestart-ups trokken enorme investeringen aan.
MOOC | de MOOC | Ik heb een MOOC van MIT afgerond.
credentialism | de diplomacultus | De diplomacultus drijft de functie-eisen op.
research grant | de onderzoekssubsidie | Ze won een onderzoekssubsidie om koraalriffen te bestuderen.
postdoc | de postdoc | Hij is postdoc in de neurowetenschappen.
publish or perish | publiceren of verdwijnen | Jonge wetenschappers leven volgens "publiceren of verdwijnen".
journal | het vakblad; het tijdschrift | Het onderzoek is gepubliceerd in een toonaangevend vakblad.
abstract | de samenvatting | Lees de samenvatting voor het volledige artikel.
literature review | het literatuuronderzoek | Mijn literatuuronderzoek omvat vijftig studies.
qualitative | kwalitatief | We gebruikten kwalitatieve interviews.
quantitative | kwantitatief | De kwantitatieve gegevens ondersteunen onze bewering.
intellectual curiosity | de intellectuele nieuwsgierigheid | Goede leraren wekken intellectuele nieuwsgierigheid.
critical thinking | het kritisch denken | De cursus traint kritisch denken.
learning outcome | het leerresultaat | Elk vak noemt zijn leerresultaten.
competency | de competentie | Digitale competentie maakt deel uit van het nieuwe curriculum.
benchmark | de maatstaf | Landelijke toetsen dienen als maatstaf.
league table | de ranglijst | Scholen worden beoordeeld op ranglijsten.
ranking | de ranking | De universiteit steeg in de wereldranking.
prestige | het prestige | Ouders worden aangetrokken door het prestige van de school.
elitism | het elitarisme | Critici beschuldigen het programma van elitarisme.
social mobility | de sociale mobiliteit | Onderwijs is een belangrijke motor van sociale mobiliteit.
digital divide | de digitale kloof | De pandemie legde de digitale kloof bloot.
remote learning | het afstandsonderwijs | Afstandsonderwijs was moeilijk voor jongere kinderen.
hybrid learning | het hybride onderwijs | De hogeschool biedt nu hybride onderwijs aan.
learning management system | de elektronische leeromgeving | Opdrachten worden ingeleverd via de elektronische leeromgeving.
academic integrity | de academische integriteit | AI-tools roepen nieuwe vragen op over academische integriteit.
AI detector | de AI-detector | AI-detectoren geven vaak vals-positieve resultaten.
growth mindset | de groeimindset | Een groeimindset helpt leerlingen volhouden.
intrinsic motivation | de intrinsieke motivatie | Intrinsieke motivatie houdt langer stand dan beloningen.
retrieval practice | het ophaaloefenen | Ophaaloefenen versterkt het geheugen.
spaced repetition | de gespreide herhaling | Gespreide herhaling is ideaal voor woordenschat.
cognitive load | de cognitieve belasting | Te veel dia's verhogen de cognitieve belasting.
learning disability | de leerstoornis | Vroege ondersteuning helpt kinderen met een leerstoornis.
dyslexia | de dyslexie | Leerlingen met dyslexie hebben misschien extra tijd nodig.
neurodiversity | de neurodiversiteit | De school omarmt neurodiversiteit.
mainstreaming | het inclusief onderwijs; de integratie | Bij inclusief onderwijs zitten leerlingen met speciale behoeften in gewone klassen.
tracking | het niveaudenken; de niveaugroepen | Indeling in niveaugroepen blijft omstreden.
teacher burnout | de burn-out bij leraren | Burn-out bij leraren jaagt mensen uit het vak.
class size | de klassengrootte | Kleinere klassen verbeteren de resultaten.
student-teacher ratio | de leerling-leraarratio | De leerling-leraarratio is hier heel laag.
apprenticeship | de leerwerkplek; het leerlingwezen | Hij leerde het vak via een leerwerkplek.
upskilling | de bijscholing | Bijscholing helpt werknemers de technologie bij te houden.
reskilling | de omscholing | Omscholingsprogramma's richten zich op werknemers die door automatisering hun baan verloren.
continuing education | de nascholing | Ze volgt 's avonds nascholingscursussen.
adult learner | de volwassen lerende | Volwassen lerenden combineren studie vaak met werk.
civic education | het burgerschapsonderwijs | Burgerschapsonderwijs bereidt leerlingen voor op stemmen.
media literacy | de mediawijsheid | Mediawijsheid helpt leerlingen nepnieuws te herkennen.
independent bookstore | de onafhankelijke boekhandel | Onafhankelijke boekhandels organiseren vaak buurtactiviteiten.
first edition | de eerste druk | Een gesigneerde eerste druk kan een fortuin waard zijn.
out of print | uitverkocht bij de uitgever | Dat studieboek is al jaren niet meer leverbaar.
staff pick | de tip van de boekhandelaar | De plank met tips van de boekhandelaar staat vol verborgen pareltjes.
translation | de vertaling | Is er een Chinese vertaling van deze roman?
curate | samenstellen | De eigenaar stelt elk boek in de schappen zelf samen.
page-turner | de pageturner | De thriller was echt een pageturner.
backlist | de backlist | Uitgevers rekenen op hun backlist voor vaste verkoop.
pre-order | vooruitbestellen | Je kunt het vervolg online vooruitbestellen.
reading nook | het leeshoekje | De boekwinkel heeft boven een gezellig leeshoekje.
learn the ropes | het klappen van de zweep leren kennen | Het kost tijd om het klappen van de zweep te leren kennen.
the school of hard knocks | de school van het leven | Hij leerde het in de school van het leven.
a quick study | iemand die snel leert | Zij leert snel.
an old hand | een oude rot | Hij is een oude rot in het onderwijs.
make the grade | aan de eisen voldoen | Maar de helft van de leerlingen voldoet aan de eisen.
a steep learning curve | een steile leercurve | Programmeren heeft een steile leercurve.
know something inside out | iets door en door kennen | Je moet iets door en door kennen voordat je het onderwijst.
read between the lines | tussen de regels door lezen | Leer tussen de regels door te lezen.
think outside the box | buiten de gebaande paden denken | Probeer buiten de gebaande paden te denken.
put on your thinking cap | je hersens laten kraken | Laat je hersens kraken voor deze puzzel.
the three Rs | lezen, schrijven en rekenen | Jonge kinderen hebben lezen, schrijven en rekenen nodig.
ivory tower | de ivoren toren | Professoren moeten niet in een ivoren toren leven.
burn the midnight oil | tot diep in de nacht doorwerken | Studenten werken voor de tentamens tot diep in de nacht door.
it's never too late to learn | het is nooit te laat om te leren | Oma zegt dat het nooit te laat is om te leren.
`,
  phrases: `
The system places too much emphasis on standardized testing. | Het systeem legt te veel nadruk op gestandaardiseerde toetsen.
Students should be taught how to think, not what to think. | Leerlingen moeten leren hoe ze moeten denken, niet wat ze moeten denken.
There's a growing gap between what schools teach and what employers need. | Er groeit een kloof tussen wat scholen leren en wat werkgevers nodig hebben.
Rote learning is still deeply entrenched in the system. | Stampen zit nog diep in het systeem verankerd.
The curriculum places too much emphasis on exams. | Het curriculum legt te veel nadruk op examens.
Teaching to the test stifles creativity. | Lesgeven gericht op de toets smoort creativiteit.
Critical thinking should be at the heart of education. | Kritisch denken zou de kern van het onderwijs moeten zijn.
Students need to learn how to learn. | Leerlingen moeten leren hoe ze moeten leren.
The education system was designed for an industrial age. | Het onderwijssysteem is ontworpen voor een industrieel tijdperk.
Standardized testing has its merits, but it's a blunt instrument. | Gestandaardiseerde toetsen hebben hun verdiensten, maar het is een bot instrument.
Grade inflation has made top marks almost meaningless. | Door cijferinflatie zeggen topcijfers bijna niets meer.
The cram school industry thrives on parental anxiety. | De bijlesindustrie drijft op de angst van ouders.
Private tutoring widens the gap between rich and poor. | Particuliere bijles vergroot de kloof tussen arm en rijk.
Access to quality education is still a postcode lottery. | Toegang tot goed onderwijs hangt nog steeds af van je postcode.
Rural schools struggle to recruit and retain teachers. | Plattelandsscholen hebben moeite leraren te werven en te behouden.
Teachers are overworked and underpaid. | Leraren zijn overwerkt en onderbetaald.
Teachers spend too much time on paperwork. | Leraren besteden te veel tijd aan papierwerk.
Class sizes have a significant impact on outcomes. | De klassengrootte heeft een aanzienlijke invloed op de resultaten.
Early childhood education has lifelong benefits. | Voorschoolse educatie heeft levenslange voordelen.
Bilingual education is a national policy goal. | Tweetalig onderwijs is een nationaal beleidsdoel.
Critics say the bilingual policy was rushed. | Critici zeggen dat het tweetaligheidsbeleid overhaast is ingevoerd.
Immersion is the most effective way to learn a language. | Onderdompeling is de doeltreffendste manier om een taal te leren.
Motivation matters more than talent in language learning. | Bij het leren van een taal is motivatie belangrijker dan talent.
Fluency is less about grammar than about confidence. | Vloeiend spreken draait minder om grammatica dan om zelfvertrouwen.
I've hit a plateau in my English. | Ik ben met mijn Engels op een plateau beland.
Language anxiety holds many learners back. | Spreekangst houdt veel leerders tegen.
Learners should be exposed to a variety of accents. | Leerders moeten kennismaken met verschillende accenten.
Native-speaker teachers aren't necessarily better teachers. | Moedertaalsprekers zijn niet per se betere leraren.
Academic writing has its own conventions. | Academisch schrijven heeft zijn eigen conventies.
Your argument needs more supporting evidence. | Je betoog heeft meer onderbouwing nodig.
The thesis statement should be clear and arguable. | De centrale stelling moet duidelijk en bediscussieerbaar zijn.
The literature review sets your research in context. | Het literatuuronderzoek plaatst je onderzoek in een context.
Peer review is the cornerstone of academic publishing. | Peerreview is de hoeksteen van academisch publiceren.
Publish or perish culture puts huge pressure on researchers. | De publicatiedruk legt een enorme druk op onderzoekers.
Research funding is increasingly tied to industry. | Onderzoeksgeld is steeds vaker gekoppeld aan het bedrijfsleven.
Universities are increasingly run like businesses. | Universiteiten worden steeds meer als bedrijven geleid.
Tuition has outpaced inflation for decades. | Het collegegeld stijgt al decennia sneller dan de inflatie.
Student debt shapes graduates' life choices. | Studieschuld bepaalt de levenskeuzes van afgestudeerden.
Is a degree still worth the cost? | Is een diploma de kosten nog waard?
Employers increasingly value skills over credentials. | Werkgevers waarderen vaardigheden steeds meer dan diploma's.
Vocational education deserves more respect. | Beroepsonderwijs verdient meer respect.
Apprenticeships combine learning with paid work. | Leerwerktrajecten combineren leren met betaald werk.
Lifelong learning is essential in a fast-changing economy. | Levenslang leren is onmisbaar in een snel veranderende economie.
Reskilling programs help workers adapt to automation. | Omscholingsprogramma's helpen werknemers zich aan te passen aan automatisering.
Online courses have democratized access to knowledge. | Onlinecursussen hebben kennis voor iedereen toegankelijk gemaakt.
Completion rates for online courses are notoriously low. | Het percentage dat onlinecursussen afrondt, is berucht laag.
Remote learning exposed the digital divide. | Afstandsonderwijs legde de digitale kloof bloot.
AI tools are forcing schools to rethink assessment. | AI-tools dwingen scholen om toetsing te herzien.
Banning AI outright is neither realistic nor desirable. | AI volledig verbieden is realistisch noch wenselijk.
Students need to learn to use AI responsibly. | Leerlingen moeten leren AI verantwoord te gebruiken.
Academic integrity is harder to police than ever. | Academische integriteit is moeilijker te bewaken dan ooit.
Personalized learning adapts to each student's pace. | Gepersonaliseerd leren past zich aan het tempo van elke leerling aan.
Formative assessment gives feedback during learning, not just at the end. | Formatieve toetsing geeft feedback tijdens het leren, niet alleen aan het einde.
Mistakes should be treated as part of the learning process. | Fouten moeten worden gezien als onderdeel van het leerproces.
A growth mindset helps students persevere. | Een groeimindset helpt leerlingen volhouden.
Praise effort rather than intelligence. | Prijs inzet in plaats van intelligentie.
Intrinsic motivation is more durable than rewards. | Intrinsieke motivatie houdt langer stand dan beloningen.
Play is an essential part of how children learn. | Spelen is een wezenlijk onderdeel van hoe kinderen leren.
Too much homework can be counterproductive. | Te veel huiswerk kan averechts werken.
Students are chronically sleep-deprived. | Leerlingen hebben chronisch slaaptekort.
Mental health support in schools is woefully inadequate. | Ondersteuning voor geestelijke gezondheid op scholen schiet ernstig tekort.
Bullying can leave lasting scars. | Pesten kan blijvende littekens achterlaten.
Schools need clear policies on cyberbullying. | Scholen hebben duidelijk beleid nodig tegen cyberpesten.
Inclusive education benefits all students, not just those with special needs. | Inclusief onderwijs is goed voor alle leerlingen, niet alleen voor wie speciale behoeften heeft.
Gifted programs can reinforce social inequality. | Programma's voor hoogbegaafden kunnen sociale ongelijkheid versterken.
Streaming students by ability is a contentious practice. | Leerlingen indelen naar niveau is een omstreden praktijk.
Civic education is crucial for a healthy democracy. | Burgerschapsonderwijs is cruciaal voor een gezonde democratie.
Media literacy should be taught from an early age. | Mediawijsheid zou al op jonge leeftijd onderwezen moeten worden.
History textbooks are often politically contested. | Geschiedenisboeken zijn vaak politiek omstreden.
The curriculum reform sparked a heated debate. | De herziening van het curriculum leidde tot een verhit debat.
Parents want a say in what their children are taught. | Ouders willen inspraak in wat hun kinderen leren.
Declining birth rates are forcing schools to merge or close. | Dalende geboortecijfers dwingen scholen te fuseren of te sluiten.
Universities are competing fiercely for international students. | Universiteiten concurreren fel om internationale studenten.
League tables encourage universities to game the metrics. | Ranglijsten verleiden universiteiten ertoe met de cijfers te spelen.
Prestige doesn't always reflect the quality of teaching. | Prestige zegt niet altijd iets over de kwaliteit van het onderwijs.
Interdisciplinary study prepares students for complex problems. | Interdisciplinair studeren bereidt studenten voor op complexe problemen.
The humanities are being squeezed by STEM priorities. | De geesteswetenschappen worden weggedrukt door de voorrang voor bètavakken.
A liberal arts education teaches you how to think. | Een brede liberal-artsopleiding leert je denken.
Learning for its own sake is undervalued. | Leren omwille van het leren wordt ondergewaardeerd.
Curiosity is the engine of learning. | Nieuwsgierigheid is de motor van het leren.
The best teachers inspire rather than instruct. | De beste leraren inspireren in plaats van te onderwijzen.
Mentorship can be just as valuable as formal teaching. | Mentorschap kan net zo waardevol zijn als formeel onderwijs.
Learning outside the classroom is often more memorable. | Leren buiten de klas blijft vaak beter hangen.
Experiential learning bridges theory and practice. | Ervaringsleren slaat een brug tussen theorie en praktijk.
Students retain more when they teach others. | Leerlingen onthouden meer als ze anderen iets uitleggen.
Reflection consolidates what you've learned. | Reflectie verankert wat je hebt geleerd.
Spaced practice beats cramming every time. | Gespreid oefenen wint het altijd van stampen.
Retrieval practice strengthens long-term memory. | Ophaaloefenen versterkt het langetermijngeheugen.
Multitasking undermines deep learning. | Multitasken ondermijnt diep leren.
Phones in classrooms are a constant distraction. | Telefoons in de klas leiden voortdurend af.
Several countries have banned phones in schools. | Verschillende landen hebben telefoons op scholen verboden.
Teacher autonomy is essential for good teaching. | Autonomie van leraren is essentieel voor goed onderwijs.
Education policy changes too often to take root. | Het onderwijsbeleid verandert te vaak om wortel te schieten.
Reforms need buy-in from teachers to succeed. | Hervormingen hebben draagvlak bij leraren nodig om te slagen.
Education is the most powerful tool for social mobility. | Onderwijs is het krachtigste middel voor sociale mobiliteit.
Family background still predicts academic success. | Gezinsachtergrond voorspelt nog steeds schoolsucces.
Free school meals improve both health and learning. | Gratis schoolmaaltijden verbeteren zowel de gezondheid als het leren.
Libraries remain vital community spaces. | Bibliotheken blijven essentiële ontmoetingsplekken.
Education doesn't end when you leave school. | Onderwijs houdt niet op als je van school gaat.
The goal of education is to create independent thinkers. | Het doel van onderwijs is zelfstandige denkers te vormen.
I'm after something light for a long flight. | Ik zoek iets lichts voor een lange vlucht.
Are any of these signed copies? | Zijn er gesigneerde exemplaren bij?
This one's been out of print for ages; do you know where I might find a copy? | Deze is al jaren niet meer leverbaar; weet u waar ik een exemplaar kan vinden?
I always check the staff picks; they rarely disappoint. | Ik kijk altijd naar de tips van de boekhandelaar; die stellen zelden teleur.
Independent bookstores have a charm that online shops can't match. | Onafhankelijke boekhandels hebben een charme die webwinkels niet kunnen evenaren.
I tend to judge a book by its first page, not its cover. | Ik beoordeel een boek meestal op de eerste bladzijde, niet op de omslag.
`,
});
