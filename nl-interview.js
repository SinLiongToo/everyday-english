// 荷蘭文對照（Nederlands）：面試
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
addDutch("interview", {
  words: `
job | de baan | Ik ben op zoek naar een baan.
interview | het sollicitatiegesprek | Ik heb morgen een sollicitatiegesprek.
part-time | parttime | Ik wil een parttime baan.
full-time | fulltime | Is dit een fulltime baan?
work | werken | Ik wil in een hotel werken.
boss | de baas | De baas is erg aardig.
manager | de manager | De manager voert het gesprek met je.
staff | het personeel | We hebben meer personeel nodig.
team | het team | Je gaat in een klein team werken.
company | het bedrijf | Wat doet jullie bedrijf?
office | het kantoor | Het gesprek is op kantoor.
shop | de winkel | Ik wil in een winkel werken.
café | het café | Het café zoekt een nieuwe medewerker.
restaurant | het restaurant | Vorige zomer werkte ik in een restaurant.
hotel | het hotel | Het hotel neemt mensen aan.
store | de winkel | De winkel is open tot tien uur.
customer | de klant | Wees vriendelijk tegen elke klant.
uniform | het uniform | Personeel moet een uniform dragen.
shift | de dienst | De ochtenddienst begint om zeven uur.
hour | het uur | Hoeveel uur kun je werken?
weekend | het weekend | Kun je in het weekend werken?
weekday | de doordeweekse dag | Ik kan alleen doordeweeks werken.
morning | de ochtend | 's Ochtends ben ik vrij.
evening | de avond | Ik kan 's avonds werken.
start | beginnen | Wanneer kun je beginnen?
finish | eindigen | Hoe laat eindigt de dienst?
pay | het loon | Wat is het loon?
money | het geld | Ik wil geld sparen voor school.
name | de naam | Schrijf hier alsjeblieft je naam.
age | de leeftijd | Je moet ouder zijn dan 18.
phone number | het telefoonnummer | Wat is je telefoonnummer?
email | de e-mail | Stuur me je e-mailadres.
address | het adres | Schrijf je adres op het formulier.
form | het formulier | Vul dit formulier alsjeblieft in.
student | de student | Ik ben student.
school | de school | Ik ga 's ochtends naar school.
teacher | de leraar | Mijn leraar heeft een brief voor me geschreven.
hardworking | hardwerkend | Ik ben hardwerkend en zorgvuldig.
friendly | vriendelijk | Ze is vriendelijk tegen klanten.
polite | beleefd | Wees altijd beleefd.
honest | eerlijk | Ik ben een eerlijk persoon.
helpful | behulpzaam | Hij is erg behulpzaam.
careful | zorgvuldig; voorzichtig | Ik ben voorzichtig met geld.
fast | snel | Ik leer snel.
on time | op tijd | Ik ben altijd op tijd.
late | te laat | Kom niet te laat op het sollicitatiegesprek.
early | vroeg | Kom tien minuten te vroeg.
smile | glimlachen | Glimlach en zeg gedag.
shake hands | handen schudden | Schud de interviewer de hand.
sit down | gaan zitten | Ga alsjeblieft zitten.
ready | klaar | Ben je klaar?
nervous | zenuwachtig | Ik ben een beetje zenuwachtig.
calm | kalm | Blijf kalm en adem rustig.
happy | blij | Ik ben blij dat ik hier ben.
like | leuk vinden | Ik vind het leuk om met mensen te werken.
love | dol zijn op | Ik ben dol op koken.
good at | goed in | Ik ben goed in wiskunde.
learn | leren | Ik wil nieuwe dingen leren.
help | helpen | Ik kan in de keuken helpen.
cook | koken | Kun je koken?
clean | schoonmaken | Ik kan de tafels schoonmaken.
serve | bedienen | Ik bediende klanten bij een kraam op een nachtmarkt.
sell | verkopen | Ik kan drankjes en snacks verkopen.
cash | het contant geld | Kun je met contant geld omgaan?
count | tellen | Tel aan het eind van de dag het geld.
carry | dragen | Kun je zware dozen dragen?
drive | rijden | Kun je op een scooter rijden?
speak | spreken | Ik spreek Engels en Chinees.
English | het Engels | Mijn Engels is goed.
language | de taal | Ik spreek twee talen.
computer | de computer | Ik kan met een computer werken.
phone | de telefoon | Neem alsjeblieft de telefoon op.
question | de vraag | Mag ik een vraag stellen?
answer | beantwoorden | Beantwoord de vragen duidelijk.
ask | vragen | Wees niet bang om te vragen.
listen | luisteren | Luister goed.
think | nadenken | Laat me daar even over nadenken.
know | weten | Ik weet hoe je koffie zet.
try | proberen | Ik zal mijn best doen.
best | het best | Ik doe altijd mijn best.
free | vrij | Wanneer ben je vrij?
busy | druk | Rond lunchtijd is het druk in de winkel.
like to | graag | Ik werk graag met kinderen.
want to | willen | Ik wil hier werken.
can | kunnen | Ik kan op zondag werken.
before | eerder | Heb je hier eerder gewerkt?
next week | volgende week | Kun je volgende week beginnen?
thank you | dank je | Dank je voor je tijd.
call back | terugbellen | We bellen je vrijdag terug.
hire | aannemen | Ze hebben me aangenomen!
worker | de medewerker | Het café zoekt een nieuwe medewerker.
kitchen | de keuken | Ik wil in de keuken werken.
cashier | de kassamedewerker | Ik werkte als kassamedewerker.
waiter | de ober | Hij is ober in een hotel.
clean clothes | de schone kleren | Trek schone kleren aan voor het sollicitatiegesprek.
dream job | de droombaan | Mijn droombaan is piloot worden.
new | nieuw | Dit soort werk is nieuw voor me.
hard | zwaar; moeilijk | Is het werk zwaar?
break | de pauze | Je krijgt een pauze van 30 minuten.
lunch | de lunch | De lunch is gratis voor personeel.
`,
  phrases: `
Hello, I'm here for the interview. | Hallo, ik kom voor het sollicitatiegesprek.
My name is Amy Chen. | Mijn naam is Amy Chen.
Nice to meet you. | Aangenaam kennis te maken.
Thank you for having me. | Bedankt voor de uitnodiging.
Please have a seat. | Gaat u zitten.
Can you tell me about yourself? | Kun je iets over jezelf vertellen?
I'm 20 years old. | Ik ben 20 jaar oud.
I'm a college student. | Ik ben student.
I study English at university. | Ik studeer Engels aan de universiteit.
I live near here. | Ik woon hier in de buurt.
It takes me ten minutes to get here. | Ik ben hier in tien minuten.
Why do you want this job? | Waarom wil je deze baan?
I like working with people. | Ik werk graag met mensen.
I want to get work experience. | Ik wil werkervaring opdoen.
I want to save money for school. | Ik wil geld sparen voor mijn studie.
I love coffee. | Ik ben dol op koffie.
I like this shop. | Ik vind deze winkel leuk.
Have you worked before? | Heb je al eerder gewerkt?
Yes, I worked at a convenience store. | Ja, ik heb in een buurtsuper gewerkt.
No, this is my first job. | Nee, dit is mijn eerste baan.
I worked there for one year. | Ik heb daar een jaar gewerkt.
I helped customers and cleaned the store. | Ik hielp klanten en maakte de winkel schoon.
What are you good at? | Waar ben je goed in?
I'm good at talking to people. | Ik ben goed in praten met mensen.
I'm good with numbers. | Ik ben goed met cijfers.
I learn quickly. | Ik leer snel.
I work hard. | Ik werk hard.
I'm always on time. | Ik ben altijd op tijd.
I'm friendly and polite. | Ik ben vriendelijk en beleefd.
I'm a team player. | Ik ben een teamspeler.
I can speak English and Chinese. | Ik spreek Engels en Chinees.
I can speak a little Japanese. | Ik spreek een beetje Japans.
I can use a computer. | Ik kan met een computer werken.
I can drive a scooter. | Ik kan op een scooter rijden.
When can you work? | Wanneer kun je werken?
I can work on weekends. | Ik kan in het weekend werken.
I'm free every afternoon. | Ik ben elke middag vrij.
I can't work on Monday mornings. | Op maandagochtend kan ik niet werken.
I have class on Tuesday. | Op dinsdag heb ik les.
How many hours can you work a week? | Hoeveel uur per week kun je werken?
I can work about twenty hours a week. | Ik kan ongeveer twintig uur per week werken.
Can you work at night? | Kun je 's nachts werken?
Yes, that's fine. | Ja, dat is prima.
Sorry, I can't work late. | Sorry, ik kan niet laat werken.
When can you start? | Wanneer kun je beginnen?
I can start next week. | Ik kan volgende week beginnen.
I can start right away. | Ik kan meteen beginnen.
How much is the pay? | Hoeveel verdien ik?
The pay is 190 dollars an hour. | Het loon is 190 dollar per uur.
Do I need to wear a uniform? | Moet ik een uniform dragen?
What time does the shift start? | Hoe laat begint de dienst?
Do I get a break? | Krijg ik pauze?
Is there training? | Is er een training?
Who will train me? | Wie gaat me inwerken?
Can I ask a question? | Mag ik een vraag stellen?
Sorry, can you say that again? | Sorry, kunt u dat nog eens zeggen?
Could you speak more slowly, please? | Kunt u alstublieft wat langzamer praten?
I'm sorry, I don't understand. | Sorry, ik begrijp het niet.
Let me think. | Even nadenken.
That's a good question. | Dat is een goede vraag.
I'm a little nervous. | Ik ben een beetje zenuwachtig.
Don't worry. Take your time. | Maak je geen zorgen. Neem de tijd.
I'll do my best. | Ik zal mijn best doen.
I really want this job. | Ik wil deze baan heel graag.
I'm happy to learn new things. | Ik leer graag nieuwe dingen.
I'm not afraid of hard work. | Ik ben niet bang voor hard werken.
I like to keep things clean. | Ik hou de boel graag schoon.
I'm careful with money. | Ik ben voorzichtig met geld.
I'm good with children. | Ik kan goed met kinderen omgaan.
I don't have much experience, but I learn fast. | Ik heb niet veel ervaring, maar ik leer snel.
I'm a quick learner. | Ik leer snel.
I can work well under pressure. | Ik kan goed onder druk werken.
I like busy places. | Ik hou van drukke plekken.
I'm a morning person. | Ik ben een ochtendmens.
Do you have any questions? | Heb je nog vragen?
No, I think that's all. | Nee, ik denk dat dat alles is.
Yes, how many people work here? | Ja, hoeveel mensen werken hier?
We'll call you this week. | We bellen je deze week.
We'll let you know. | We laten het je weten.
Thank you for your time. | Bedankt voor uw tijd.
I look forward to hearing from you. | Ik hoor graag van u.
Have a nice day. | Nog een fijne dag.
You got the job! | Je hebt de baan!
Welcome to the team! | Welkom in het team!
Thank you! I'm so happy. | Dank je! Ik ben zo blij.
Sorry, we chose someone else. | Sorry, we hebben voor iemand anders gekozen.
That's okay. Thank you anyway. | Dat is goed. Toch bedankt.
Bring your ID on the first day. | Neem op de eerste dag je identiteitsbewijs mee.
See you on Monday. | Tot maandag.
Wear clean clothes to the interview. | Trek schone kleren aan voor het gesprek.
Arrive ten minutes early. | Kom tien minuten te vroeg.
Turn off your phone. | Zet je telefoon uit.
Smile and say hello. | Glimlach en zeg gedag.
Look at the interviewer when you talk. | Kijk de interviewer aan als je praat.
Sit up straight. | Zit rechtop.
Speak clearly. | Spreek duidelijk.
Be yourself. | Wees jezelf.
Good luck with your interview! | Succes met je sollicitatiegesprek!
How did the interview go? | Hoe ging het gesprek?
I think it went well. | Ik denk dat het goed ging.
Good morning. I have an interview at ten o'clock. | Goedemorgen. Ik heb om tien uur een sollicitatiegesprek.
Who should I ask for? | Naar wie moet ik vragen?
Where should I wait? | Waar moet ik wachten?
Sorry I'm late. The bus was slow. | Sorry dat ik te laat ben. De bus was traag.
Here is my resume. | Hier is mijn cv.
I brought a copy of my resume. | Ik heb een kopie van mijn cv meegenomen.
I'm 18 and I just finished high school. | Ik ben 18 en ik heb net de middelbare school afgerond.
I'm in my second year of college. | Ik zit in mijn tweede studiejaar.
I study business. | Ik studeer bedrijfskunde.
I'm from Taichung. | Ik kom uit Taichung.
I moved here last year. | Ik ben hier vorig jaar komen wonen.
I saw your sign in the window. | Ik zag uw bordje in het raam.
My friend told me about this job. | Een vriend vertelde me over deze baan.
I saw the job online. | Ik zag de vacature online.
I want to learn new skills. | Ik wil nieuwe vaardigheden leren.
I want to practice my English. | Ik wil mijn Engels oefenen.
I like helping customers. | Ik help graag klanten.
I enjoy working in a team. | Ik werk graag in een team.
I worked at a restaurant last summer. | Vorige zomer werkte ik in een restaurant.
I was a waiter for six months. | Ik was zes maanden ober.
I worked as a cashier. | Ik werkte als kassamedewerker.
I took orders and served food. | Ik nam bestellingen op en serveerde eten.
I stocked the shelves. | Ik vulde de schappen bij.
I've done some babysitting. | Ik heb wat opgepast.
I helped at my family's shop. | Ik hielp in de winkel van mijn familie.
I'm patient. | Ik ben geduldig.
I'm honest. | Ik ben eerlijk.
I'm organized. | Ik ben georganiseerd.
I'm good at making coffee. | Ik ben goed in koffiezetten.
I can type fast. | Ik kan snel typen.
I can use Word and Excel. | Ik kan met Word en Excel werken.
I have a driver's license. | Ik heb een rijbewijs.
I can lift heavy boxes. | Ik kan zware dozen tillen.
I don't mind standing all day. | Ik vind het niet erg om de hele dag te staan.
I can work on holidays. | Ik kan op feestdagen werken.
I can work evenings. | Ik kan 's avonds werken.
I can work full-time in the summer. | In de zomer kan ik fulltime werken.
I'm looking for a part-time job. | Ik zoek een parttime baan.
Is this job full-time or part-time? | Is deze baan fulltime of parttime?
How many days a week is it? | Hoeveel dagen per week is het?
What are the working hours? | Wat zijn de werktijden?
Do you pay weekly or monthly? | Betaalt u per week of per maand?
Is there overtime pay? | Wordt overwerk betaald?
Do I get free meals? | Krijg ik gratis maaltijden?
Is there a staff discount? | Is er personeelskorting?
Where is the job located? | Waar is de werkplek?
Can I change my shifts? | Kan ik mijn diensten ruilen?
What should I wear to work? | Wat moet ik aan naar het werk?
Do I need any experience? | Heb ik ervaring nodig?
Do you have any openings? | Heeft u vacatures?
Are you still hiring? | Zoekt u nog personeel?
Can I fill out an application form? | Mag ik een sollicitatieformulier invullen?
Can you spell your name for me? | Kun je je naam voor me spellen?
Can I have your email address? | Mag ik je e-mailadres?
What's the best time to call you? | Wanneer kan ik je het beste bellen?
Can you come in for a trial shift? | Kun je een proefdienst komen draaien?
Sure, what day works for you? | Natuurlijk, welke dag komt u uit?
Can you come back tomorrow? | Kun je morgen terugkomen?
Sorry, could you repeat the question? | Sorry, kunt u de vraag herhalen?
What does that word mean? | Wat betekent dat woord?
I don't know yet, but I can learn. | Dat weet ik nog niet, maar ik kan het leren.
I've never done that before. | Dat heb ik nog nooit gedaan.
I'm excited about this job. | Ik heb echt zin in deze baan.
I think I'm a good fit. | Ik denk dat ik goed pas.
Thank you for meeting with me. | Bedankt voor het gesprek.
It was nice talking to you. | Het was fijn om met u te praten.
When will I know the result? | Wanneer hoor ik de uitslag?
Please call me if you have any questions. | Bel me gerust als u vragen heeft.
I'll wait for your call. | Ik wacht op uw telefoontje.
They offered me the job! | Ze hebben me de baan aangeboden!
`,
});

// ---------- 中級 Intermediate ----------
addDutch("interview", {
  words: `
resume | het cv | Stuur ons alsjeblieft je cv.
cover letter | de sollicitatiebrief | Schrijf een korte sollicitatiebrief.
job posting | de vacature | Ik zag de vacature online.
job description | de functieomschrijving | Lees de functieomschrijving zorgvuldig.
qualifications | de kwalificaties | Heb je de juiste kwalificaties?
requirements | de vereisten | Wat zijn de vereisten voor deze baan?
experience | de ervaring | Ik heb twee jaar ervaring.
skills | de vaardigheden | Welke vaardigheden heb je?
strengths | de sterke punten | Wat zijn je sterke punten?
weaknesses | de zwakke punten | Iedereen heeft zwakke punten.
achievement | de prestatie | Wat is je grootste prestatie?
responsibilities | de verantwoordelijkheden | Wat waren je belangrijkste taken?
references | de referenties | Kun je twee referenties opgeven?
recruiter | de recruiter | Een recruiter nam via LinkedIn contact met me op.
HR | HR; personeelszaken | HR belt je over de volgende stap.
hiring manager | de aannemende manager | Daarna spreek je de manager die de beslissing neemt.
interviewer | de interviewer | De interviewer vroeg naar mijn stage.
candidate | de kandidaat | Er zijn tien kandidaten voor de baan.
applicant | de sollicitant | Elke sollicitant doet een korte test.
apply | solliciteren | Je kunt online solliciteren.
application | de sollicitatie | We hebben je sollicitatie ontvangen.
position | de functie | Ik solliciteer naar de functie in de verkoop.
opening | de vacature | Heeft u vacatures?
first round | de eerste ronde | Ik ben door de eerste ronde.
final round | de laatste ronde | De laatste ronde is met de directeur.
phone interview | het telefonische gesprek | Het telefonische gesprek duurde twintig minuten.
video interview | het videogesprek | Test je camera voor een videogesprek.
panel interview | het panelgesprek | Er zaten vier mensen bij het panelgesprek.
group interview | het groepsgesprek | Tijdens het groepsgesprek losten we samen een probleem op.
in-person | persoonlijk; op locatie | Het tweede gesprek is op locatie.
background | de achtergrond | Vertel eens over je achtergrond.
degree | het diploma; de graad | Ik heb een diploma in financiën.
major | als hoofdvak hebben | Ik had Engels als hoofdvak.
internship | de stage | Ik heb stage gelopen bij een bank.
part-time job | de bijbaan | Ik had een bijbaan in een boekwinkel.
volunteer work | het vrijwilligerswerk | Vrijwilligerswerk leerde me samenwerken.
certificate | het certificaat | Ik heb een TOEIC-certificaat.
teamwork | het teamwerk | Teamwerk is hier belangrijk.
communication skills | de communicatieve vaardigheden | Goede communicatieve vaardigheden zijn essentieel.
problem-solving | het probleemoplossend vermogen | Geef een voorbeeld van je probleemoplossend vermogen.
leadership | het leiderschap | Als voorzitter van de club toonde ik leiderschap.
time management | de timemanagement | Goed timemanagement helpt me deadlines te halen.
deadline | de deadline | Ik heb nog nooit een deadline gemist.
pressure | de druk | Hoe ga je om met druk?
multitask | multitasken | Ik kan multitasken in een druk restaurant.
motivated | gemotiveerd | Ik ben zeer gemotiveerd om te leren.
reliable | betrouwbaar | Mijn manager zei dat ik erg betrouwbaar ben.
detail-oriented | nauwkeurig; detailgericht | Ik ben detailgericht en nauwkeurig.
flexible | flexibel | Mijn rooster is flexibel.
adaptable | aanpassingsvermogen hebbend | Ik pas me makkelijk aan nieuwe situaties aan.
punctual | punctueel | Punctueel zijn maakt een goede indruk.
professional | professioneel | Kleed je professioneel.
dress code | de kledingvoorschriften | Zijn er kledingvoorschriften voor het gesprek?
business casual | zakelijk casual | Zakelijk casual is prima voor dit gesprek.
eye contact | het oogcontact | Maak goed oogcontact.
body language | de lichaamstaal | Positieve lichaamstaal toont zelfvertrouwen.
first impression | de eerste indruk | Je krijgt maar één kans op een eerste indruk.
confident | zelfverzekerd | Spreek met een zelfverzekerde stem.
prepare | voorbereiden | Bereid antwoorden op veelgestelde vragen voor.
practice | oefenen | Oefen met een vriend.
research | onderzoeken | Verdiep je vóór het gesprek in het bedrijf.
mission | de missie | Ik deel de missie van jullie bedrijf.
values | de waarden | Onze waarden zijn eerlijkheid en teamwerk.
company culture | de bedrijfscultuur | Ik vind jullie bedrijfscultuur aantrekkelijk.
salary | het salaris | Welk salaris verwacht je?
benefits | de secundaire arbeidsvoorwaarden | Welke secundaire arbeidsvoorwaarden bieden jullie?
bonus | de bonus | Er is een eindejaarsbonus.
annual leave | de vakantiedagen | Hoeveel vakantiedagen krijg ik?
probation | de proeftijd | De proeftijd is drie maanden.
start date | de startdatum | Wat is je gewenste startdatum?
notice period | de opzegtermijn | Mijn opzegtermijn is een maand.
job offer | het baanaanbod | Ik heb een baanaanbod gekregen!
accept | accepteren | Ik wil het aanbod graag accepteren.
decline | afslaan | Ik moest het aanbod afslaan.
rejection | de afwijzing | Laat één afwijzing je niet tegenhouden.
follow up | navragen; opvolgen | Vraag een week na het gesprek na hoe het ervoor staat.
thank-you email | de bedankmail | Stuur dezelfde dag een bedankmail.
feedback | de feedback | Kunt u me wat feedback geven?
career goal | het carrièredoel | Mijn carrièredoel is ontwerper worden.
promotion | de promotie | Zijn er doorgroeimogelijkheden?
training | de opleiding; de training | Nieuw personeel krijgt twee weken training.
overtime | het overwerk | Is overwerk verplicht?
commute | het woon-werkverkeer | De reistijd is ongeveer veertig minuten.
relocate | verhuizen | Ben je bereid te verhuizen?
remote | op afstand | Is dit een functie op afstand?
hybrid | hybride | De baan is hybride: drie dagen op kantoor.
contract | het contract | Lees het contract zorgvuldig.
career change | de carrièreswitch | Ik maak een carrièreswitch naar de tech.
employment gap | het gat in het cv | Wees klaar om een gat in je cv uit te leggen.
self-introduction | de zelfintroductie | Oefen hoe je jezelf voorstelt.
portfolio | het portfolio | Neem alsjeblieft je portfolio mee.
LinkedIn profile | het LinkedIn-profiel | Werk je LinkedIn-profiel bij.
job fair | de banenbeurs | Ik ontmoette de recruiter op een banenbeurs.
headhunter | de headhunter | Een headhunter belde me over een nieuwe functie.
second interview | het tweede gesprek | Ze nodigden me uit voor een tweede gesprek.
assessment | de toets; het assessment | Er is een korte schriftelijke toets.
dress shoes | de nette schoenen | Draag nette schoenen bij je pak.
handshake | de handdruk | Geef een stevige handdruk.
shortlisted | op de shortlist | Ik stond op de shortlist voor de baan.
work experience | de werkervaring | Heb je werkervaring?
put your best foot forward | je van je beste kant laten zien | Laat je in het gesprek van je beste kant zien.
sell yourself | jezelf verkopen | Je moet jezelf verkopen.
first impressions count | de eerste indruk telt | Kleed je goed; de eerste indruk telt.
fingers crossed | duimen | Ik duim voor je gesprek!
nail the interview | het gesprek glansrijk doorstaan | Jij doorstaat het gesprek glansrijk.
a good fit | een goede match | Ik denk dat ik een goede match ben voor deze functie.
on the spot | ter plekke | Ze vroegen me ter plekke te antwoorden.
think on your feet | snel schakelen | Sollicitatiegesprekken testen hoe snel je kunt schakelen.
break the ice | het ijs breken | Een glimlach helpt het ijs te breken.
a long shot | een kleine kans | De kans op de baan is klein, maar ik solliciteer toch.
hear back | iets terug horen | Wanneer hoor ik iets terug?
get your foot in the door | een voet tussen de deur krijgen | Met elke baan kun je een voet tussen de deur krijgen.
the right stuff | wat ervoor nodig is | Ze heeft wat ervoor nodig is.
cold feet | koudwatervrees | Ik kreeg koudwatervrees voor het gesprek.
on paper | op papier | Op papier ziet hij er geweldig uit.
business model | het bedrijfsmodel | Kun je me door ons bedrijfsmodel loodsen?
conversion rate | de conversieratio | Ik verhoogde de conversieratio van 2% naar 3,5%.
freemium | freemium | Een freemium-app verdient geld aan een kleine groep betalende gebruikers.
results-driven | resultaatgericht | Ik ben een resultaatgerichte marketeer die van data houdt.
user acquisition | de gebruikerswerving | Ik beheerde een budget voor gebruikerswerving van twee miljoen dollar.
salary expectations | de salarisverwachting | Vermeld je salarisverwachting in TWD.
reason for leaving | de reden van vertrek | Bij reden van vertrek schreef ik "carrièregroei".
date of availability | de beschikbaarheidsdatum | Ik ben beschikbaar vanaf 1 maart.
marital status | de burgerlijke staat | Sommige formulieren in Azië vragen nog naar je burgerlijke staat.
highest level of education | het hoogst behaalde opleidingsniveau | Kies je hoogst behaalde opleidingsniveau uit de lijst.
field of study | de studierichting | Mijn studierichting was elektrotechniek.
minor | de minor; het bijvak | Ik had financiën als hoofdvak met een minor Frans.
alma mater | de alma mater | De Nationale Taiwan Universiteit is mijn alma mater.
cum laude | cum laude | Ze studeerde in 2020 cum laude af.
gap year | het tussenjaar | Ik nam een tussenjaar om door Europa te reizen.
employment history | de werkervaring; het arbeidsverleden | Vermeld je werkervaring, te beginnen met de meest recente baan.
current employer | de huidige werkgever | Mogen we contact opnemen met je huidige werkgever?
professional summary | het profiel; de samenvatting | Houd je profieltekst op drie of vier regels.
hard skills | de harde vaardigheden | Python en Excel zijn harde vaardigheden.
proficient | bedreven | Ik ben bedreven in Python en SQL.
mother tongue | de moedertaal | Mijn moedertaal is Mandarijn.
native speaker | de moedertaalspreker | Ik ben moedertaalspreker van Taiwanees en Mandarijn.
conversational | op gespreksniveau | Mijn Japans is op gespreksniveau.
certification | de certificering | Ik heb een PMP-certificering.
willing to relocate | bereid te verhuizen | Ben je bereid naar Hsinchu te verhuizen?
work authorization | de werkvergunning | Heb je een werkvergunning in dit land?
visa sponsorship | de visumsponsoring | Heb je nu of in de toekomst visumsponsoring nodig?
criminal record | het strafblad | Heb je een strafblad?
mandatory field | het verplichte veld | Velden met een sterretje zijn verplicht.
declaration | de verklaring | Lees de verklaring voordat je het formulier ondertekent.
nationality | de nationaliteit | Vul je nationaliteit in zoals die in je paspoort staat.
religion | de religie | De meeste sollicitatieformulieren vragen niet naar religie.
prefer not to say | zeg ik liever niet | Bij religie koos ik "zeg ik liever niet".
non-compete agreement | het concurrentiebeding | Mijn concurrentiebeding geldt een jaar.
training bond | het studiekostenbeding | Volgens het studiekostenbeding moet ik na de cursus twee jaar blijven.
service agreement | de dienstverbandovereenkomst | Ik heb een overeenkomst voor drie jaar dienstverband getekend.
penalty for early departure | de boete bij vroegtijdig vertrek | Is er een boete bij vroegtijdig vertrek?
annual salary | het jaarsalaris | Mijn huidige jaarsalaris is 1,2 miljoen NT-dollar.
monthly salary | het maandsalaris | Het maandsalaris staat vast, maar de bonussen variëren.
salary structure | de salarisopbouw | Kunt u de salarisopbouw uitleggen?
compensation package | het arbeidsvoorwaardenpakket | Het arbeidsvoorwaardenpakket omvat aandelen en een zorgverzekering.
guaranteed bonus | de gegarandeerde bonus | We bieden een gegarandeerde bonus van twee maandsalarissen.
performance bonus | de prestatiebonus | De prestatiebonus hangt af van je jaarbeoordeling.
profit sharing | de winstdeling | De winstdeling wordt eens per jaar uitbetaald.
RSU | de RSU; de voorwaardelijke aandelen | Een deel van mijn loon bestaat uit RSU's die in vier jaar worden toegekend.
gross salary | het brutosalaris | Is dat het brutosalaris of het nettoloon?
skill set | het vaardighedenpakket | Mijn vaardigheden omvatten data-analyse en projectmanagement.
job level | het functieniveau | Welk functieniveau heeft deze functie?
job grade | de functieschaal | Deze functie valt bij ons in schaal 8.
pay grade | de salarisschaal | Elke salarisschaal heeft een minimum- en een maximumsalaris.
salary band | de salarisrange | De salarisrange voor dit niveau is 60.000 tot 80.000 per maand.
midpoint | het midden | De meeste nieuwe medewerkers beginnen onder het midden van de range.
entry-level | instap- | Dit is een instapfunctie, dus ervaring is niet vereist.
mid-level | medior | We zoeken een medior engineer met drie tot vijf jaar ervaring.
senior-level | senior | Een seniorfunctie heeft een hogere salarisrange.
individual contributor | de specialist zonder leidinggevende taken | Ik wil groeien als specialist, niet als manager.
people manager | de leidinggevende | Als leidinggevende stuur je een team van zes aan.
merit increase | de prestatieverhoging | Prestatieverhogingen zijn gebaseerd op je jaarbeoordeling.
title bump | de titelpromotie | Ik kreeg de titel senior analist, maar slechts een kleine loonsverhoging.
level up | een niveau hoger komen | Om naar schaal 9 te gaan, moet je een volledig project leiden.
next steps | de volgende stappen | Kunt u me iets vertellen over de volgende stappen?
hiring timeline | de tijdlijn van de procedure | Hoe ziet de tijdlijn van de procedure eruit?
follow-up email | de vervolgmail | Ik stuurde een week later een korte vervolgmail.
thank-you note | het bedankbericht | Stuur binnen 24 uur na het gesprek een bedankbericht.
subject line | de onderwerpregel | Houd de onderwerpregel kort: Dank u – gesprek procesingenieur.
reiterate | herhalen | Gebruik de laatste alinea om je interesse in de functie te herhalen.
sign-off | de afsluiting | "Met vriendelijke groet" is een veilige afsluiting voor een bedankmail.
Best regards | met vriendelijke groet | Met vriendelijke groet, Kevin Lin
enthusiasm | het enthousiasme | Toon enthousiasme, maar hou het bericht kort en professioneel.
unique selling point | het unieke verkoopargument | Mijn unieke verkoopargument is dat ik zowel met ingenieurs als met klanten kan praten.
self-promotion | de zelfpromotie | Een beetje zelfpromotie wordt verwacht in een sollicitatiegesprek.
go-to person | de vraagbaak | Zij is de vraagbaak voor elk Excelprobleem.
bring to the table | inbrengen | Wat kun jij inbrengen dat andere kandidaten niet kunnen?
humblebrag | de verkapte opschepperij | "Mijn enige zwakte is dat ik te hard werk" klinkt als verkapte opschepperij.
`,
  phrases: `
Thanks for coming in today. | Bedankt dat je vandaag gekomen bent.
Did you find us okay? | Kon je ons makkelijk vinden?
Could you walk me through your resume? | Kun je me door je cv heen loodsen?
Tell me a little about yourself. | Vertel eens iets over jezelf.
I graduated with a degree in business administration. | Ik ben afgestudeerd in bedrijfskunde.
I've worked in customer service for three years. | Ik werk al drie jaar in de klantenservice.
In my current role, I handle about fifty customer calls a day. | In mijn huidige functie handel ik ongeveer vijftig klantgesprekken per dag af.
Why are you interested in this position? | Waarom ben je geïnteresseerd in deze functie?
Why do you want to work for our company? | Waarom wil je voor ons bedrijf werken?
I've followed your company for years and I admire your products. | Ik volg jullie bedrijf al jaren en ik bewonder jullie producten.
This role is a good match for my skills and experience. | Deze functie past goed bij mijn vaardigheden en ervaring.
I'm looking for a role where I can grow. | Ik zoek een functie waarin ik kan groeien.
Why are you leaving your current job? | Waarom ga je weg bij je huidige baan?
I'm looking for new challenges. | Ik ben op zoek naar nieuwe uitdagingen.
There's limited room for growth in my current company. | Bij mijn huidige bedrijf zijn de doorgroeimogelijkheden beperkt.
I'd like to use my English more at work. | Ik wil mijn Engels meer gebruiken op het werk.
What are your greatest strengths? | Wat zijn je grootste sterke punten?
I'm very organized and I meet deadlines. | Ik ben erg georganiseerd en haal mijn deadlines.
I'm a good listener, so customers trust me. | Ik kan goed luisteren, dus klanten vertrouwen me.
I stay calm under pressure. | Ik blijf kalm onder druk.
What's your greatest weakness? | Wat is je grootste zwakke punt?
I sometimes spend too long on details, so I now set time limits. | Ik besteed soms te veel tijd aan details, dus nu stel ik tijdslimieten.
I used to find it hard to say no, but I'm learning to prioritize. | Vroeger vond ik het moeilijk om nee te zeggen, maar ik leer prioriteiten te stellen.
Public speaking used to make me nervous, so I took a course. | Spreken in het openbaar maakte me vroeger zenuwachtig, dus heb ik een cursus gevolgd.
Tell me about a challenge you faced at work. | Vertel eens over een uitdaging die je op het werk tegenkwam.
How did you handle it? | Hoe heb je dat aangepakt?
I stayed calm, listened to the customer, and found a solution. | Ik bleef kalm, luisterde naar de klant en vond een oplossing.
Tell me about a time you worked in a team. | Vertel eens over een keer dat je in een team werkte.
I led a group project at school, and we won first prize. | Ik leidde op school een groepsproject en we wonnen de eerste prijs.
How do you handle stress? | Hoe ga je om met stress?
I make a to-do list and take things one step at a time. | Ik maak een takenlijst en doe alles stap voor stap.
How do you deal with a difficult customer? | Hoe ga je om met een lastige klant?
How do you prioritize your work? | Hoe stel je prioriteiten in je werk?
I start with the most urgent tasks. | Ik begin met de dringendste taken.
Where do you see yourself in five years? | Waar zie je jezelf over vijf jaar?
I'd like to be in a leadership role. | Ik zou graag een leidinggevende functie hebben.
I hope to become an expert in this field. | Ik hoop een expert te worden op dit gebied.
What do you know about our company? | Wat weet je over ons bedrijf?
I know you recently opened an office in Singapore. | Ik weet dat jullie onlangs een kantoor in Singapore hebben geopend.
Why should we hire you? | Waarom zouden we jou aannemen?
I have the right skills, and I'm eager to learn. | Ik heb de juiste vaardigheden en ik ben leergierig.
I can start contributing from day one. | Ik kan vanaf de eerste dag een bijdrage leveren.
What are your salary expectations? | Wat zijn je salariswensen?
I'm looking for around 40,000 a month. | Ik denk aan ongeveer 40.000 per maand.
I'm flexible, depending on the overall package. | Ik ben flexibel, afhankelijk van het totale pakket.
When would you be able to start? | Wanneer zou je kunnen beginnen?
I need to give one month's notice. | Ik heb een opzegtermijn van een maand.
Are you willing to work overtime? | Ben je bereid over te werken?
Occasionally, yes, if the project needs it. | Af en toe wel, als het project dat vraagt.
Are you willing to travel for work? | Ben je bereid voor je werk te reizen?
Do you have any questions for us? | Heb je nog vragen voor ons?
What does a typical day look like in this role? | Hoe ziet een gemiddelde dag in deze functie eruit?
What are the next steps in the process? | Wat zijn de volgende stappen in de procedure?
How will my performance be measured? | Hoe worden mijn prestaties gemeten?
What do you like most about working here? | Wat vindt u het leukst aan werken hier?
Is there training for new employees? | Is er een training voor nieuwe medewerkers?
How big is the team? | Hoe groot is het team?
Who would I be reporting to? | Aan wie zou ik rapporteren?
Is this a new position? | Is dit een nieuwe functie?
When can I expect to hear back? | Wanneer kan ik iets terug verwachten?
Thank you for the opportunity. | Bedankt voor de kans.
I really enjoyed our conversation. | Ik vond ons gesprek erg prettig.
I'm very interested in the position. | Ik ben zeer geïnteresseerd in de functie.
I'm sending my resume as an attachment. | Ik stuur mijn cv als bijlage mee.
I'm writing to apply for the marketing assistant position. | Hierbij solliciteer ik naar de functie van marketingassistent.
I saw your job posting on LinkedIn. | Ik zag uw vacature op LinkedIn.
I'd like to follow up on my application. | Ik wil graag navragen hoe het met mijn sollicitatie staat.
Thank you for interviewing me yesterday. | Bedankt voor het gesprek van gisteren.
I'm pleased to accept your offer. | Ik neem uw aanbod graag aan.
Could I have a few days to think about the offer? | Mag ik een paar dagen bedenktijd voor het aanbod?
Unfortunately, I have to decline the offer. | Helaas moet ik het aanbod afslaan.
Could you give me some feedback on my interview? | Kunt u me wat feedback geven op mijn gesprek?
I have two years of experience in sales. | Ik heb twee jaar ervaring in de verkoop.
I'm proficient in Excel and PowerPoint. | Ik ben bedreven in Excel en PowerPoint.
My TOEIC score is 850. | Mijn TOEIC-score is 850.
I'm comfortable speaking English with clients. | Ik spreek met gemak Engels met klanten.
I did an internship at an advertising agency. | Ik heb stage gelopen bij een reclamebureau.
I managed our club's social media accounts. | Ik beheerde de sociale-mediakanalen van onze club.
I increased our followers by thirty percent. | Ik liet ons aantal volgers met dertig procent groeien.
I'm good at working with people from different backgrounds. | Ik werk goed samen met mensen met verschillende achtergronden.
I'm detail-oriented and accurate. | Ik ben detailgericht en nauwkeurig.
I enjoy solving problems. | Ik los graag problemen op.
I'm a fast learner and very adaptable. | Ik leer snel en pas me makkelijk aan.
I'm comfortable working independently or in a team. | Ik werk graag zelfstandig of in een team.
Let me give you an example. | Ik geef u een voorbeeld.
To be honest, I don't have experience with that software. | Eerlijk gezegd heb ik geen ervaring met die software.
But I'm a quick learner, and I'd be happy to take a course. | Maar ik leer snel en volg graag een cursus.
Could you clarify the question? | Kunt u de vraag verduidelijken?
That's a great question. Let me think for a moment. | Dat is een goede vraag. Laat me even nadenken.
I took a year off to care for a family member. | Ik heb een jaar vrij genomen om voor een familielid te zorgen.
During that time, I also took an online course. | In die tijd heb ik ook een onlinecursus gevolgd.
The interview is in three rounds. | De sollicitatieprocedure bestaat uit drie rondes.
The first round is a phone interview. | De eerste ronde is een telefonisch gesprek.
Make sure your camera and microphone work before a video interview. | Zorg vóór een videogesprek dat je camera en microfoon werken.
Dress one level more formal than the company's daily style. | Kleed je een niveau formeler dan de dagelijkse stijl van het bedrijf.
Research the company before the interview. | Verdiep je vóór het gesprek in het bedrijf.
Prepare three questions to ask the interviewer. | Bereid drie vragen voor de interviewer voor.
Send a thank-you email within 24 hours. | Stuur binnen 24 uur een bedankmail.
Don't speak badly about your previous employer. | Spreek niet slecht over je vorige werkgever.
Keep your answers short and to the point. | Houd je antwoorden kort en to the point.
How did you hear about this position? | Hoe heb je over deze functie gehoord?
A former colleague referred me. | Een oud-collega heeft me aangedragen.
I came across the opening on your website. | Ik kwam de vacature tegen op jullie website.
What attracted you to this role? | Wat trok je aan in deze functie?
I'm drawn to your focus on sustainability. | Ik voel me aangetrokken tot jullie focus op duurzaamheid.
I've been using your app for years. | Ik gebruik jullie app al jaren.
How would your colleagues describe you? | Hoe zouden je collega's je omschrijven?
They'd say I'm reliable and easy to work with. | Ze zouden zeggen dat ik betrouwbaar ben en dat het makkelijk met me samenwerken is.
What motivates you at work? | Wat motiveert je op het werk?
I'm motivated by solving real problems for customers. | Ik word gemotiveerd door echte problemen voor klanten op te lossen.
What are you most proud of in your career? | Waar ben je het meest trots op in je loopbaan?
I'm most proud of training five new hires last year. | Ik ben het meest trots op het inwerken van vijf nieuwe collega's vorig jaar.
Tell me about a mistake you made at work. | Vertel eens over een fout die je op het werk hebt gemaakt.
I once sent a report with the wrong figures. | Ik heb ooit een rapport met verkeerde cijfers verstuurd.
I told my manager right away and corrected it the same day. | Ik vertelde het meteen aan mijn manager en verbeterde het dezelfde dag.
Now I always double-check my numbers. | Nu controleer ik mijn cijfers altijd dubbel.
How do you handle criticism? | Hoe ga je om met kritiek?
I see feedback as a chance to improve. | Ik zie feedback als een kans om te verbeteren.
How do you handle tight deadlines? | Hoe ga je om met krappe deadlines?
I break big tasks into smaller steps. | Ik deel grote taken op in kleinere stappen.
Tell me about a time you helped a coworker. | Vertel eens over een keer dat je een collega hielp.
Have you ever had a conflict with a coworker? | Heb je ooit een conflict met een collega gehad?
We talked it through privately and found a compromise. | We hebben het onder vier ogen uitgepraat en een compromis gevonden.
Do you prefer working alone or in a team? | Werk je liever alleen of in een team?
I enjoy both, depending on the task. | Ik vind allebei leuk, afhankelijk van de taak.
What kind of manager do you work best with? | Met wat voor manager werk je het best samen?
I work best with a manager who gives clear goals. | Ik werk het best met een manager die duidelijke doelen stelt.
What do you do in your free time? | Wat doe je in je vrije tijd?
I run three times a week; it helps me stay focused. | Ik loop drie keer per week hard; dat helpt me gefocust te blijven.
Are you applying to other companies? | Solliciteer je ook bij andere bedrijven?
Yes, but this role is my top choice. | Ja, maar deze functie heeft mijn voorkeur.
What was your biggest achievement in your last job? | Wat was je grootste prestatie in je vorige baan?
I reduced customer complaints by 25 percent. | Ik heb het aantal klachten van klanten met 25 procent verminderd.
What did you like least about your last job? | Wat vond je het minst leuk aan je vorige baan?
I wanted more chances to work with overseas clients. | Ik wilde meer kansen om met buitenlandse klanten te werken.
Can you explain this gap in your resume? | Kun je dit gat in je cv uitleggen?
I took six months off to travel and study English. | Ik heb zes maanden vrij genomen om te reizen en Engels te studeren.
How soon could you join us? | Hoe snel zou je bij ons kunnen beginnen?
I could start in two weeks. | Ik zou over twee weken kunnen beginnen.
How do you keep your skills up to date? | Hoe houd je je vaardigheden op peil?
I take online courses and read industry news. | Ik volg onlinecursussen en lees vakgerelateerd nieuws.
What would you do in your first week here? | Wat zou je in je eerste week hier doen?
I'd get to know the team and learn how things work. | Ik zou het team leren kennen en leren hoe alles werkt.
Are you comfortable with shift work? | Vind je ploegendienst geen probleem?
How much notice do you need to give? | Hoe lang is je opzegtermijn?
What's your current salary? | Wat is je huidige salaris?
I'd rather focus on the value I can bring to this role. | Ik richt me liever op de waarde die ik in deze functie kan toevoegen.
Is the salary negotiable? | Is er over het salaris te onderhandelen?
What benefits do you offer? | Welke secundaire arbeidsvoorwaarden bieden jullie?
How many days of annual leave do I get? | Hoeveel vakantiedagen krijg ik?
Is there a probation period? | Is er een proeftijd?
Are there opportunities for promotion? | Zijn er doorgroeimogelijkheden?
What's the dress code here? | Wat zijn hier de kledingvoorschriften?
Is hybrid work possible? | Is hybride werken mogelijk?
What tools does the team use? | Welke tools gebruikt het team?
What's the biggest challenge for someone in this role? | Wat is de grootste uitdaging voor iemand in deze functie?
How would you describe the company culture? | Hoe zou u de bedrijfscultuur omschrijven?
Is there anything else you'd like to know about me? | Wilt u nog iets anders over mij weten?
I'm sorry, the connection dropped. Could you repeat that? | Sorry, de verbinding viel weg. Kunt u dat herhalen?
Can you hear me clearly? | Kunt u me goed horen?
I'll send you my portfolio after the interview. | Ik stuur u na het gesprek mijn portfolio.
Here are my references. | Hier zijn mijn referenties.
My former manager is happy to give a reference. | Mijn vorige manager wil graag als referentie optreden.
We'd like to invite you to a second interview. | We willen je graag uitnodigen voor een tweede gesprek.
Does Thursday at 2 p.m. work for you? | Komt donderdag om 14.00 uur je uit?
Could we reschedule the interview? | Kunnen we het gesprek verzetten?
I'm writing to confirm my interview on Monday. | Hierbij bevestig ik mijn gesprek op maandag.
I'm still very interested in the role. | Ik ben nog steeds zeer geïnteresseerd in de functie.
We'd like to offer you the position. | We willen je de functie graag aanbieden.
Thank you for considering me. | Bedankt dat u mij in overweging neemt.
How would you monetize this product? | Hoe zou je geld verdienen aan dit product?
I'd start with a freemium model and add a paid tier later. | Ik zou beginnen met een freemiummodel en later een betaalde versie toevoegen.
In my last role, I helped launch a new revenue stream. | In mijn vorige functie hielp ik een nieuwe inkomstenbron op te zetten.
Our ad revenue grew by forty percent in one year. | Onze advertentie-inkomsten groeiden in één jaar met veertig procent.
I improved the conversion rate by testing different landing pages. | Ik verbeterde de conversieratio door verschillende landingspagina's te testen.
Can you give me a number? How much revenue did that bring in? | Kun je een getal noemen? Hoeveel omzet leverde dat op?
What metrics did you use to measure success? | Welke maatstaven gebruikte je om succes te meten?
We balanced growth and user experience, so we didn't add too many ads. | We zochten een balans tussen groei en gebruikerservaring, dus we voegden niet te veel advertenties toe.
I'd look at what users already pay for before choosing a pricing model. | Ik zou kijken waarvoor gebruikers al betalen voordat ik een prijsmodel kies.
How does this company make money? | Hoe verdient dit bedrijf geld?
Tell us about yourself in 200 words or less. | Vertel in maximaal 200 woorden iets over jezelf.
My expected salary is negotiable. | Over mijn salarisverwachting valt te onderhandelen.
When is the earliest you can start? | Wanneer kun je op zijn vroegst beginnen?
I can start two weeks after receiving an offer. | Ik kan twee weken na ontvangst van een aanbod beginnen.
What is your reason for leaving your current job? | Wat is je reden om je huidige baan te verlaten?
I'm looking for more room to grow. | Ik zoek meer ruimte om te groeien.
Please list two professional references. | Vermeld twee professionele referenties.
Are you legally authorized to work in this country? | Mag je wettelijk in dit land werken?
Please rate your English: basic, conversational, fluent, or native. | Beoordeel je Engels: basis, gespreksniveau, vloeiend of moedertaal.
Please explain any gaps in your employment history. | Licht eventuele gaten in je werkervaring toe.
Briefly describe your greatest professional achievement. | Beschrijf kort je grootste professionele prestatie.
Why do you want to work for us? | Waarom wil je bij ons werken?
Is there anything else you would like us to know? | Is er nog iets dat je ons wilt laten weten?
I certify that the information above is true and complete. | Ik verklaar dat de bovenstaande informatie juist en volledig is.
Hi, I'm Kevin Lin. I'm from Kaohsiung, Taiwan. | Hallo, ik ben Kevin Lin. Ik kom uit Kaohsiung, Taiwan.
I'm Taiwanese, and I don't need a work visa here. | Ik ben Taiwanees en ik heb hier geen werkvisum nodig.
I have five years of experience in semiconductor testing. | Ik heb vijf jaar ervaring in het testen van halfgeleiders.
I'm currently a process engineer at a chip company. | Ik ben momenteel procesingenieur bij een chipbedrijf.
My key skills are data analysis, Python and problem-solving. | Mijn belangrijkste vaardigheden zijn data-analyse, Python en probleemoplossing.
I speak Mandarin and Taiwanese natively, and my English is fluent. | Mandarijn en Taiwanees zijn mijn moedertalen, en ik spreek vloeiend Engels.
I'm known for being detail-oriented and reliable. | Ik sta bekend als nauwkeurig en betrouwbaar.
I'd prefer not to share my religion. | Mijn religie deel ik liever niet.
I'm not bound by any non-compete agreement. | Ik ben niet gebonden aan een concurrentiebeding.
I have a service agreement until next June. | Ik heb een dienstverbandovereenkomst tot juni volgend jaar.
If I leave early, I have to pay back the training costs. | Als ik eerder vertrek, moet ik de opleidingskosten terugbetalen.
My current annual salary is about 1.2 million NT dollars. | Mijn huidige jaarsalaris is ongeveer 1,2 miljoen NT-dollar.
That's fourteen months of base pay plus a performance bonus. | Dat is veertien maanden basissalaris plus een prestatiebonus.
Could you break down the salary structure for me? | Kunt u de salarisopbouw voor me uitsplitsen?
How much of the package is fixed and how much is variable? | Welk deel van het pakket is vast en welk deel variabel?
Is the year-end bonus guaranteed? | Is de eindejaarsbonus gegarandeerd?
I'm looking for a total package of around 1.5 million a year. | Ik denk aan een totaalpakket van ongeveer 1,5 miljoen per jaar.
My goal is to grow into a team lead role within three years. | Mijn doel is binnen drie jaar door te groeien naar teamleider.
What job level would I be hired at? | Op welk functieniveau zou ik worden aangenomen?
Which grade is this position in your system? | In welke schaal valt deze functie bij jullie?
What's the salary band for this level? | Wat is de salarisrange voor dit niveau?
Where in the band would my offer fall? | Waar in de range zou mijn aanbod vallen?
Given my experience, I believe I'm closer to a senior level. | Gezien mijn ervaring denk ik dat ik dichter bij seniorniveau zit.
If the level is fixed, could we revisit it after six months? | Als het niveau vaststaat, kunnen we er dan na zes maanden opnieuw naar kijken?
How long does it usually take to move up a level? | Hoe lang duurt het meestal om een niveau hoger te komen?
Is there a separate track for individual contributors? | Is er een apart carrièrepad voor specialisten?
I'm flexible on the number if the level and growth are right. | Ik ben flexibel over het bedrag als het niveau en de groei goed zijn.
I'd rather start at the right level than get a higher number at a lower one. | Ik begin liever op het juiste niveau dan met een hoger bedrag op een lager niveau.
My range is 65,000 to 70,000 a month, depending on the full package. | Mijn range is 65.000 tot 70.000 per maand, afhankelijk van het totale pakket.
I'd like to learn more about the role before we talk numbers. | Ik wil graag meer over de functie weten voordat we over bedragen praten.
Is there anything else I can provide to help with your decision? | Kan ik nog iets aanleveren om u te helpen bij uw beslissing?
How many more rounds are there? | Hoeveel rondes volgen er nog?
Who would I be meeting in the next round? | Met wie zou ik in de volgende ronde praten?
When do you hope to make a final decision? | Wanneer hoopt u een definitieve beslissing te nemen?
Is it all right if I follow up if I haven't heard back by then? | Is het goed als ik contact opneem als ik dan nog niets heb gehoord?
Who should I contact if I have any questions? | Met wie kan ik contact opnemen als ik vragen heb?
Do you have any concerns about my fit for the role? | Heeft u twijfels over of ik bij de functie pas?
Thank you for your time today. I really enjoyed our conversation. | Bedankt voor uw tijd vandaag. Ik vond ons gesprek erg prettig.
Subject: Thank you – Process Engineer interview | Onderwerp: Dank u – gesprek procesingenieur
Dear Ms. Chen, | Geachte mevrouw Chen,
Thank you for taking the time to meet with me yesterday about the Process Engineer position. | Hartelijk dank dat u gisteren de tijd nam om met mij te praten over de functie van procesingenieur.
I enjoyed learning about your team's plans to expand the testing line. | Ik vond het interessant om te horen over de plannen van uw team om de testlijn uit te breiden.
Our conversation about yield improvement made me even more excited about this role. | Ons gesprek over opbrengstverbetering maakte me nog enthousiaster over deze functie.
I believe my five years in semiconductor testing would help your team reach its goals. | Ik ben ervan overtuigd dat mijn vijf jaar ervaring in het testen van halfgeleiders uw team kan helpen zijn doelen te bereiken.
Please let me know if there is any other information I can provide. | Laat het me gerust weten als ik nog andere informatie kan aanleveren.
I look forward to hearing from you about the next steps. | Ik zie uw bericht over de volgende stappen met belangstelling tegemoet.
Best regards, Kevin Lin | Met vriendelijke groet, Kevin Lin
It was a pleasure to speak with you and the team today. | Het was een genoegen om vandaag met u en het team te spreken.
I especially enjoyed hearing about how your team works together. | Ik vond het vooral interessant om te horen hoe uw team samenwerkt.
After our conversation, I'm even more confident that I'd be a good fit. | Na ons gesprek ben ik er nog meer van overtuigd dat ik goed zou passen.
I forgot to mention that I also hold a Six Sigma Green Belt. | Ik vergat te vermelden dat ik ook een Six Sigma Green Belt heb.
I'd be happy to send work samples if they would be helpful. | Ik stuur graag voorbeelden van mijn werk als dat helpt.
Please pass on my thanks to everyone on the panel. | Wilt u mijn dank overbrengen aan iedereen in het panel?
Thank you again for your time and consideration. | Nogmaals dank voor uw tijd en aandacht.
What sets me apart is that I understand both the engineering and the customer side. | Wat mij onderscheidt, is dat ik zowel de technische als de klantkant begrijp.
I'm the go-to person on my team for test program issues. | In mijn team ben ik de vraagbaak voor problemen met testprogramma's.
In my last role, I cut test time by 30 percent and saved about two million NT dollars a year. | In mijn vorige functie verkortte ik de testtijd met 30 procent en bespaarde ik zo'n twee miljoen NT-dollar per jaar.
I bring a mix of technical depth and strong communication skills. | Ik breng een combinatie van technische diepgang en sterke communicatieve vaardigheden mee.
I don't just fix problems; I find out why they happened so they don't come back. | Ik los problemen niet alleen op; ik zoek uit waarom ze ontstonden, zodat ze niet terugkomen.
My manager often asks me to train new hires. | Mijn manager vraagt me vaak nieuwe collega's in te werken.
I've been promoted twice in four years. | Ik ben in vier jaar twee keer gepromoveerd.
I learn fast. I picked up Python in three months and automated our daily reports. | Ik leer snel. Ik leerde Python in drie maanden en automatiseerde onze dagelijkse rapporten.
I already know your tools, so I can hit the ground running. | Ik ken jullie tools al, dus ik kan meteen aan de slag.
I take ownership of my work from start to finish. | Ik neem van begin tot eind verantwoordelijkheid voor mijn werk.
Customers trust me because I always follow through on my promises. | Klanten vertrouwen me omdat ik mijn beloften altijd nakom.
I do my best work under pressure, especially during product launches. | Ik presteer het best onder druk, vooral tijdens productlanceringen.
I'd love to bring the same results to your team. | Ik zou graag dezelfde resultaten voor uw team behalen.
In short, I combine experience, proven results and a strong work ethic. | Kortom, ik combineer ervaring, bewezen resultaten en een sterk arbeidsethos.
Back up every claim with a number or an example. | Onderbouw elke bewering met een getal of een voorbeeld.
Talk about results, not just responsibilities. | Praat over resultaten, niet alleen over verantwoordelijkheden.
`,
});

// ---------- 高級 Advanced ----------
addDutch("interview", {
  words: `
behavioral interview | het competentiegericht interview | Een competentiegericht interview vraagt naar situaties uit het verleden.
STAR method | de STAR-methode | Gebruik de STAR-methode om je antwoorden te structureren.
situation | de situatie | Begin met het beschrijven van de situatie.
task | de taak | Leg daarna je taak uit.
action | de actie | Richt je op de actie die je ondernam.
result | het resultaat | Eindig met een meetbaar resultaat.
competency | de competentie | Elke vraag test één kerncompetentie.
case interview | het case-interview | Adviesbureaus gebruiken het case-interview.
assessment center | het assessmentcenter | Het assessmentcenter duurde een hele dag.
aptitude test | de capaciteitentest | Ik heb online een capaciteitentest gedaan.
personality test | de persoonlijkheidstest | De persoonlijkheidstest had 120 vragen.
track record | de staat van dienst | Ze heeft een sterke staat van dienst in de verkoop.
quantifiable | meetbaar | Geef waar mogelijk meetbare resultaten.
impact | de impact | Welke impact had je project?
stakeholder management | het stakeholdermanagement | De functie vereist sterk stakeholdermanagement.
cross-functional | multidisciplinair | Ik leidde een multidisciplinair team van twaalf mensen.
leadership style | de leiderschapsstijl | Hoe zou je je leiderschapsstijl omschrijven?
conflict resolution | de conflictoplossing | Vertel over je aanpak van conflictoplossing.
delegation | het delegeren | Effectief delegeren maakt tijd vrij voor strategie.
decision-making | de besluitvorming | Neem me mee in je besluitvormingsproces.
strategic thinking | het strategisch denken | De functie vraagt om strategisch denken.
initiative | het initiatief | Ik nam het initiatief om het proces te verbeteren.
ownership | het eigenaarschap | Ik neem verantwoordelijkheid voor mijn fouten.
accountability | de verantwoordingsplicht | Verantwoordelijkheid nemen staat centraal in onze cultuur.
resilience | de veerkracht | De baan vraagt veerkracht onder druk.
adaptability | het aanpassingsvermogen | Aanpassingsvermogen is belangrijk in een snel veranderende sector.
growth mindset | de groeimindset | We nemen mensen aan met een groeimindset.
self-awareness | het zelfinzicht | Zelfinzicht helpt je de vraag over je zwakke punten te beantwoorden.
emotional intelligence | de emotionele intelligentie | Emotionele intelligentie is essentieel voor managers.
cultural fit | de culturele match | Ze beoordelen zowel de culturele match als de vaardigheden.
culture add | de culturele aanvulling | Veel bedrijven zoeken nu een culturele aanvulling, niet alleen een match.
red flag | het alarmsignaal | Slecht praten over een vorige baas is een alarmsignaal.
transferable skills | de overdraagbare vaardigheden | Benadruk je overdraagbare vaardigheden.
career trajectory | het carrièreverloop | Je carrièreverloop laat gestage groei zien.
career pivot | de carrièreswitch | Leg je carrièreswitch uit als een bewuste keuze.
overqualified | overgekwalificeerd | Ze waren bang dat ik overgekwalificeerd was voor de functie.
underqualified | ondergekwalificeerd | Ga er niet van uit dat je ondergekwalificeerd bent; solliciteer toch.
sabbatical | de sabbatical | Ik nam een sabbatical om voor mijn vader te zorgen.
redundancy | het boventalligheidsontslag | Boventalligheid zegt niets over je prestaties.
counteroffer | het tegenbod | Mijn bedrijf deed een tegenbod om me te houden.
negotiation | de onderhandeling | Onderhandelen over salaris wordt verwacht.
salary range | de salarisrange | Wat is de salarisrange voor deze functie?
base salary | het basissalaris | Het basissalaris is lager, maar de bonus is royaal.
total compensation | de totale beloning | Kijk naar de totale beloning, niet alleen naar het salaris.
equity | de aandelen; het aandelenbelang | De start-up bood aandelen in plaats van geld.
stock options | de aandelenopties | Het pakket omvat aandelenopties.
signing bonus | de tekenbonus | Ze voegden een tekenbonus toe om de deal rond te krijgen.
relocation package | de verhuisregeling | De verhuisregeling dekt vluchten en huisvesting.
benefits package | het pakket secundaire arbeidsvoorwaarden | Het pakket arbeidsvoorwaarden omvat een extra zorgverzekering.
perks | de extraatjes | Extraatjes zijn onder meer gratis lunch en een sportschool.
non-compete | het concurrentiebeding | Lees het concurrentiebeding voordat je tekent.
background check | de antecedentencontrole | Het aanbod hangt af van een antecedentencontrole.
reference check | de referentiecheck | HR doet mijn referentiecheck.
executive search | de executive search | Een executive-searchbureau vond de nieuwe CEO.
talent acquisition | de werving en selectie | De afdeling werving en selectie regelt alle aannames.
employer branding | de employer branding | Sterke employer branding trekt toptalent aan.
onboarding | het inwerken | Het inwerken duurt ongeveer twee weken.
30-60-90 day plan | het 30-60-90-dagenplan | Ik heb een 30-60-90-dagenplan voor de functie gemaakt.
elevator pitch | de elevator pitch | Zorg dat je een elevator pitch van 30 seconden klaar hebt.
personal brand | het persoonlijk merk | Je persoonlijk merk begint bij je profiel.
networking | het netwerken | De meeste banen worden via netwerken gevonden.
informational interview | het oriënterend gesprek | Een oriënterend gesprek helpt je een vakgebied te leren kennen.
hiring freeze | de vacaturestop | Het bedrijf kondigde een vacaturestop aan.
hiring process | de sollicitatieprocedure | De sollicitatieprocedure heeft vier fasen.
ghosting | het ghosten | Kandidaten ghosten schaadt de reputatie van een bedrijf.
rescind | intrekken | Ze trokken het aanbod in na bezuinigingen.
verbal offer | het mondelinge aanbod | Ik kreeg telefonisch een mondeling aanbod.
written offer | het schriftelijke aanbod | Wacht op het schriftelijke aanbod voordat je ontslag neemt.
contingent | afhankelijk; voorwaardelijk | Het aanbod is afhankelijk van een medische keuring.
garden leave | het tuinverlof; de vrijstelling van werk | Hij was een maand vrijgesteld van werk voordat hij begon.
exit interview | het exitgesprek | Ik was eerlijk in mijn exitgesprek.
salary history | het salarisverleden | Op sommige plaatsen zijn vragen over je salarisverleden verboden.
pay transparency | de salaristransparantie | Wetten op salaristransparantie verplichten tot het vermelden van salarisranges.
market rate | het marktconforme salaris | Zoek het marktconforme salaris uit voordat je onderhandelt.
lowball | een te laag bod doen | Accepteer niet uit angst een te laag bod.
anchor | het ankerpunt | Het eerste getal dient vaak als ankerpunt in de onderhandeling.
leverage | de onderhandelingspositie | Een concurrerend aanbod geeft je een sterkere onderhandelingspositie.
competing offer | het concurrerende aanbod | Ik heb een concurrerend aanbod met een deadline op vrijdag.
walk away | weglopen; afhaken | Weet wanneer je moet afhaken.
probationary period | de proeftijd | Aan het eind van de proeftijd worden je prestaties beoordeeld.
KPI | de KPI | Hoe worden mijn KPI's gemeten?
deliverables | de op te leveren resultaten | Wat zijn de belangrijkste op te leveren resultaten in het eerste jaar?
scope | de reikwijdte | De reikwijdte van de functie is breder dan in de vacature stond.
seniority | de senioriteit | De titel past niet bij mijn senioriteit.
reporting line | de rapportagelijn | Wat is de rapportagelijn voor deze functie?
direct reports | de directe ondergeschikten | Hoeveel mensen zouden direct aan mij rapporteren?
headcount | de formatieplaats | We hebben formatie voor nog twee ingenieurs.
turnover | het verloop | Waarom is het verloop in dit team hoog?
psychological safety | de psychologische veiligheid | Psychologische veiligheid helpt teams zich uit te spreken.
work-life balance | de balans tussen werk en privé | Hoe bewaakt het team de balans tussen werk en privé?
remote-first | remote-first | Het is een remote-first bedrijf.
upskilling | de bijscholing | Het bedrijf investeert in bijscholing.
mentorship | het mentorschap | Is er formeel mentorschap voor nieuwe managers?
succession planning | de opvolgingsplanning | De functie maakt deel uit van de opvolgingsplanning.
fiduciary | fiduciair; toezichthoudend | Bestuursfuncties brengen een zorgplicht met zich mee.
due diligence | het grondige onderzoek | Doe grondig onderzoek naar de financiën van het bedrijf.
Glassdoor reviews | de Glassdoor-reviews | Glassdoor-reviews kunnen problemen vroeg aan het licht brengen.
up-front | open; eerlijk vooraf | Wees vooraf open over je opzegtermijn.
underperform | ondermaats presteren | Hoe ga je om met iemand die ondermaats presteert?
retention | het behoud | Wat is je strategie om toppresteerders te behouden?
blow your own trumpet | je eigen lof zingen | Het is oké om een beetje je eigen lof te zingen.
a tough act to follow | moeilijk te overtreffen | De vorige kandidaat is moeilijk te overtreffen.
cut to the chase | ter zake komen | Ik kom maar meteen ter zake.
hit the ground running | meteen aan de slag kunnen | Ik kan meteen aan de slag.
bring something to the table | iets inbrengen | Iedereen moet iets inbrengen.
a team player | een teamspeler | Ik ben een teamspeler.
a quick learner | iemand die snel leert | Ik leer snel.
go above and beyond | meer doen dan verwacht | Ik doe altijd meer dan verwacht.
fly under the radar | onopgemerkt blijven | Je zwakke punten blijven niet onopgemerkt.
in the running | nog in de race | Je bent nog in de race.
make the cut | door de selectie komen | Slechts vijf mensen komen door de selectie.
a perfect match | een perfecte match | Het is een perfecte match voor mijn vaardigheden.
throw a curveball | een onverwachte vraag stellen | Interviewers stellen graag een onverwachte vraag.
talk the talk and walk the walk | niet alleen praten maar ook doen | Je moet niet alleen praten, maar het ook waarmaken.
land the job | de baan binnenhalen | Ik hoop dat je de baan binnenhaalt!
brain teaser | de breinbreker | Sommige techbedrijven stellen nog een breinbreker tijdens gesprekken.
stress interview | het stressinterview | In een stressinterview testen ze hoe je onder druk reageert.
trick question | de strikvraag | Pas op, dat kan een strikvraag zijn.
hypothetical question | de hypothetische vraag | Beantwoord een hypothetische vraag zo mogelijk met een echt voorbeeld.
buy time | tijd rekken | Door de vraag te herhalen win je tijd.
follow-up question | de vervolgvraag | De vervolgvraag was nog moeilijker.
take-home assignment | de thuisopdracht | Ze gaven me een thuisopdracht die ik in drie dagen moest afmaken.
elaborate | uitweiden | Kun je meer vertellen over dat project?
composure | de kalmte | Ze bewaarde haar kalmte tijdens het panelgesprek.
`,
  phrases: `
Tell me about a time you had to influence someone without authority. | Vertel eens over een keer dat je iemand moest beïnvloeden zonder dat je zeggenschap over hem had.
Walk me through a decision you made with incomplete information. | Neem me mee in een beslissing die je nam met onvolledige informatie.
Describe a project that failed and what you learned from it. | Beschrijf een project dat mislukte en wat je ervan leerde.
Tell me about a time you disagreed with your manager. | Vertel eens over een keer dat je het oneens was met je manager.
How do you handle an underperforming team member? | Hoe ga je om met een teamlid dat ondermaats presteert?
Give me an example of how you've driven change in an organization. | Geef een voorbeeld van hoe je verandering in een organisatie hebt doorgevoerd.
How do you balance competing priorities from different stakeholders? | Hoe breng je tegenstrijdige prioriteiten van verschillende belanghebbenden in balans?
Let me use the STAR method to answer that. | Ik beantwoord dat aan de hand van de STAR-methode.
The situation was a product launch that was three weeks behind schedule. | De situatie was een productlancering die drie weken achterliep op schema.
My task was to get it back on track without cutting quality. | Mijn taak was het weer op schema te krijgen zonder in te leveren op kwaliteit.
I reprioritized the backlog and negotiated a phased release. | Ik herzag de prioriteiten van de backlog en onderhandelde over een gefaseerde release.
As a result, we launched on time and exceeded our first-quarter target by 15 percent. | Daardoor lanceerden we op tijd en overtroffen we ons doel voor het eerste kwartaal met 15 procent.
I took full ownership of the mistake and fixed the process so it wouldn't happen again. | Ik nam de volle verantwoordelijkheid voor de fout en verbeterde het proces zodat het niet opnieuw zou gebeuren.
In hindsight, I would have involved the client much earlier. | Achteraf gezien had ik de klant veel eerder moeten betrekken.
I'd rather make a timely decision and adjust than wait for perfect data. | Ik neem liever tijdig een beslissing en stuur bij dan dat ik op perfecte data wacht.
My leadership style is collaborative, but I'm not afraid to make the final call. | Mijn leiderschapsstijl is gericht op samenwerking, maar ik durf de knoop door te hakken.
I believe in giving people autonomy while holding them accountable. | Ik geloof in mensen autonomie geven en ze tegelijk verantwoordelijk houden.
I invest heavily in developing the people on my team. | Ik investeer veel in de ontwikkeling van de mensen in mijn team.
Two of my direct reports have since been promoted to managers. | Twee van mijn directe medewerkers zijn inmiddels gepromoveerd tot manager.
I build trust by being transparent about the reasons behind decisions. | Ik bouw vertrouwen op door open te zijn over de redenen achter beslissingen.
I address conflict early, before it becomes personal. | Ik pak conflicten vroeg aan, voordat ze persoonlijk worden.
I'm known for turning around struggling teams. | Ik sta erom bekend dat ik worstelende teams weer op de rails krijg.
My track record speaks for itself. | Mijn staat van dienst spreekt voor zich.
I've consistently exceeded my targets for the past three years. | De afgelopen drie jaar heb ik mijn doelen steeds overtroffen.
I cut operating costs by 20 percent without any layoffs. | Ik verlaagde de bedrijfskosten met 20 procent zonder ontslagen.
My background in engineering gives me a different perspective on product decisions. | Mijn technische achtergrond geeft me een andere kijk op productbeslissingen.
I made a deliberate career pivot from finance to tech. | Ik heb bewust de overstap gemaakt van financiën naar tech.
The skills are highly transferable: analysis, communication and managing risk. | De vaardigheden zijn goed overdraagbaar: analyse, communicatie en risicobeheer.
I'm aware I may seem overqualified, but this role aligns with my long-term goals. | Ik weet dat ik misschien overgekwalificeerd lijk, maar deze functie past bij mijn langetermijndoelen.
The gap on my resume was a planned sabbatical to care for my father. | Het gat in mijn cv was een geplande sabbatical om voor mijn vader te zorgen.
My previous role was made redundant in a restructuring. | Mijn vorige functie is bij een reorganisatie komen te vervallen.
I left because the company's direction no longer matched my values. | Ik ben vertrokken omdat de koers van het bedrijf niet meer bij mijn waarden paste.
What would success look like in this role after the first year? | Hoe ziet succes in deze functie eruit na het eerste jaar?
What are the biggest challenges facing the team right now? | Voor welke grote uitdagingen staat het team op dit moment?
How does this role contribute to the company's strategy? | Hoe draagt deze functie bij aan de strategie van het bedrijf?
Why is this position open? | Waarom is deze functie vacant?
How would you describe the leadership culture here? | Hoe zou u de leiderschapscultuur hier omschrijven?
How does the company support professional development? | Hoe ondersteunt het bedrijf professionele ontwikkeling?
What's the reporting line, and how much autonomy would I have? | Wat is de rapportagelijn, en hoeveel autonomie zou ik hebben?
Is there anything in my background that gives you pause? | Is er iets in mijn achtergrond waarover u twijfelt?
I'd welcome the chance to address any concerns you might have. | Ik ga graag in op eventuele bedenkingen die u heeft.
I've prepared a 30-60-90 day plan for the role. | Ik heb een 30-60-90-dagenplan voor de functie opgesteld.
In my first month, I'd focus on listening and understanding the business. | In mijn eerste maand zou ik me richten op luisteren en het bedrijf leren begrijpen.
Before we discuss numbers, could you share the salary range for this role? | Kunt u, voordat we over bedragen praten, de salarisrange voor deze functie delen?
Based on my research and the scope of the role, I'm looking for 1.5 to 1.7 million a year. | Op basis van mijn onderzoek en de reikwijdte van de functie denk ik aan 1,5 tot 1,7 miljoen per jaar.
I'd prefer to discuss total compensation rather than base salary alone. | Ik bespreek liever de totale beloning dan alleen het basissalaris.
I'm very excited about the role, but the offer is below the market rate. | Ik ben erg enthousiast over de functie, maar het aanbod ligt onder het marktconforme niveau.
Is there any flexibility on the base salary? | Is er enige ruimte in het basissalaris?
If the base salary is fixed, could we look at a signing bonus instead? | Als het basissalaris vaststaat, kunnen we dan kijken naar een tekenbonus?
I have a competing offer, but your company is my first choice. | Ik heb een ander aanbod, maar uw bedrijf heeft mijn voorkeur.
Could you extend the deadline until Friday? | Kunt u de deadline verlengen tot vrijdag?
I'd like to see the full offer in writing before I resign. | Ik wil het volledige aanbod graag op schrift zien voordat ik ontslag neem.
Could you clarify the terms of the non-compete clause? | Kunt u de voorwaarden van het concurrentiebeding toelichten?
How is the performance bonus calculated? | Hoe wordt de prestatiebonus berekend?
What's the vesting schedule for the stock options? | Wat is het vestingschema voor de aandelenopties?
Is remote work an option, or is the role fully on-site? | Is werken op afstand mogelijk, of is de functie volledig op locatie?
My current employer made a counteroffer, but my decision is about growth, not money. | Mijn huidige werkgever deed een tegenbod, maar mijn beslissing draait om groei, niet om geld.
I appreciate the offer, and I'm delighted to accept. | Ik waardeer het aanbod en neem het met veel plezier aan.
After careful consideration, I've decided to pursue another opportunity. | Na zorgvuldige overweging heb ik besloten voor een andere kans te gaan.
I hope our paths cross again in the future. | Ik hoop dat onze wegen elkaar in de toekomst weer kruisen.
Behavioral questions assume that past behavior predicts future performance. | Competentievragen gaan ervan uit dat gedrag uit het verleden toekomstige prestaties voorspelt.
Quantify your achievements wherever possible. | Maak je prestaties waar mogelijk meetbaar.
Interviewers listen for "I", not just "we", to see your own contribution. | Interviewers letten op "ik", niet alleen "wij", om je eigen bijdrage te zien.
Never badmouth a former employer, however justified it feels. | Spreek nooit kwaad over een vorige werkgever, hoe terecht het ook voelt.
The interview is a two-way street: you're assessing them too. | Het gesprek werkt twee kanten op: jij beoordeelt hen ook.
Pay attention to red flags, like vague answers about turnover. | Let op alarmsignalen, zoals vage antwoorden over personeelsverloop.
Culture fit can become an excuse for hiring people just like ourselves. | Culturele match kan een excuus worden om mensen aan te nemen die precies op onszelf lijken.
Structured interviews reduce bias and are better predictors of performance. | Gestructureerde gesprekken verminderen vooroordelen en voorspellen prestaties beter.
Panel interviews spread the decision across several people. | Bij panelgesprekken wordt de beslissing over meerdere mensen verdeeld.
Case interviews test how you structure an ambiguous problem. | Case-interviews testen hoe je een onduidelijk probleem structureert.
Think out loud so the interviewer can follow your reasoning. | Denk hardop zodat de interviewer je redenering kan volgen.
It's fine to ask for a moment to think before answering. | Het is prima om even bedenktijd te vragen voordat je antwoordt.
Silence is better than rambling. | Stilte is beter dan maar wat doorpraten.
Tailor your examples to the competencies in the job description. | Stem je voorbeelden af op de competenties in de functieomschrijving.
Most offers are negotiable, but few candidates negotiate. | Over de meeste aanbiedingen valt te onderhandelen, maar weinig kandidaten doen dat.
Anchoring high gives you room to compromise. | Hoog inzetten geeft je ruimte om toe te geven.
Never accept an offer on the spot; ask for time to review it. | Accepteer een aanbod nooit ter plekke; vraag tijd om het te bekijken.
A verbal offer isn't final until it's in writing. | Een mondeling aanbod is pas definitief als het op schrift staat.
Offers can be rescinded, so don't resign until everything is confirmed. | Aanbiedingen kunnen worden ingetrokken, dus neem pas ontslag als alles bevestigd is.
Background and reference checks are standard for senior roles. | Antecedenten- en referentiechecks zijn standaard voor seniorfuncties.
Let your references know they may be contacted. | Laat je referenties weten dat ze benaderd kunnen worden.
Ghosting candidates after a final interview is unprofessional. | Kandidaten ghosten na een laatste gesprek is onprofessioneel.
Pay transparency laws are changing how salary negotiations work. | Wetten op salaristransparantie veranderen hoe salarisonderhandelingen verlopen.
Some places now ban employers from asking about salary history. | Op sommige plaatsen mogen werkgevers niet meer vragen naar je salarisverleden.
AI tools now screen many resumes before a human ever sees them. | AI-tools screenen nu veel cv's voordat een mens ze ooit ziet.
Use keywords from the job description so your resume isn't filtered out. | Gebruik trefwoorden uit de functieomschrijving zodat je cv niet wordt weggefilterd.
Networking opens doors that applications alone can't. | Netwerken opent deuren die sollicitaties alleen niet kunnen openen.
An informational interview is a low-pressure way to learn about a company. | Een oriënterend gesprek is een ontspannen manier om een bedrijf te leren kennen.
Your online presence is part of your first impression. | Je online aanwezigheid is onderdeel van je eerste indruk.
Rejection is rarely personal; it's often about timing or fit. | Afwijzing is zelden persoonlijk; het gaat vaak om timing of de match.
Ask for feedback, even when you don't get the job. | Vraag om feedback, ook als je de baan niet krijgt.
Every interview is practice for the next one. | Elk gesprek is oefening voor het volgende.
The best candidates come across as curious, not desperate. | De beste kandidaten komen nieuwsgierig over, niet wanhopig.
Confidence comes from preparation. | Zelfvertrouwen komt voort uit voorbereiding.
Be honest; inconsistencies tend to come out in reference checks. | Wees eerlijk; tegenstrijdigheden komen meestal aan het licht bij referentiechecks.
I'm confident I can add real value to your team. | Ik ben ervan overtuigd dat ik echte waarde kan toevoegen aan uw team.
I'd welcome the opportunity to take this conversation further. | Ik zou het gesprek graag voortzetten.
How many direct reports would I have? | Hoeveel mensen zouden direct aan mij rapporteren?
What is the budget and headcount for the team? | Wat zijn het budget en de formatie van het team?
How has the role evolved since it was created? | Hoe heeft de functie zich ontwikkeld sinds ze werd gecreëerd?
What's a professional risk you took, and how did it turn out? | Welk professioneel risico heb je genomen, en hoe pakte dat uit?
Tell me about a time you had to deliver bad news to a client. | Vertel eens over een keer dat je slecht nieuws aan een klant moest brengen.
How do you make decisions when the data is conflicting? | Hoe neem je beslissingen als de data elkaar tegenspreken?
Describe a time you pushed back on a senior leader. | Beschrijf een keer dat je tegengas gaf aan een hogere leidinggevende.
How do you build credibility with a new team? | Hoe bouw je geloofwaardigheid op bij een nieuw team?
What's the hardest feedback you've ever received? | Wat is de moeilijkste feedback die je ooit hebt gekregen?
How do you decide what not to do? | Hoe bepaal je wat je níet doet?
Tell me about a time you had to let someone go. | Vertel eens over een keer dat je iemand moest ontslaan.
How do you manage a team across different time zones? | Hoe leid je een team in verschillende tijdzones?
What would your harshest critic say about you? | Wat zou je strengste criticus over je zeggen?
I tend to set the bar high, and I've learned to adjust it for each person. | Ik leg de lat vaak hoog, en ik heb geleerd die per persoon aan te passen.
I don't shy away from difficult conversations. | Ik ga moeilijke gesprekken niet uit de weg.
I escalated the issue only after exhausting other options. | Ik escaleerde het probleem pas nadat ik alle andere opties had geprobeerd.
I aligned the stakeholders around a shared goal. | Ik bracht de belanghebbenden op één lijn rond een gemeenschappelijk doel.
I brought data to the discussion instead of opinions. | Ik bracht data in de discussie in plaats van meningen.
We scaled the team from five to thirty people in eighteen months. | We breidden het team in achttien maanden uit van vijf naar dertig mensen.
I owned the P&L for a 20-million-dollar business unit. | Ik was verantwoordelijk voor de winst-en-verliesrekening van een bedrijfsonderdeel van 20 miljoen dollar.
I championed the move to a data-driven culture. | Ik was de drijvende kracht achter de overstap naar een datagedreven cultuur.
I mentored junior staff through a formal program. | Ik begeleidde junior medewerkers via een formeel mentorprogramma.
The key lesson was to communicate early and often. | De belangrijkste les was: communiceer vroeg en vaak.
Looking back, I underestimated how much change people can absorb. | Achteraf gezien onderschatte ik hoeveel verandering mensen aankunnen.
I'd frame it as a learning experience rather than a failure. | Ik zou het eerder een leerervaring dan een mislukking noemen.
My philosophy is to hire people smarter than me. | Mijn filosofie is mensen aan te nemen die slimmer zijn dan ik.
I measure success by the team's results, not my own. | Ik meet succes aan de resultaten van het team, niet aan de mijne.
I'm drawn to roles where I can build something from the ground up. | Ik voel me aangetrokken tot functies waarin ik iets van de grond af kan opbouwen.
This role sits right at the intersection of my experience and interests. | Deze functie ligt precies op het snijvlak van mijn ervaring en interesses.
I've reached a ceiling in my current organization. | Ik ben in mijn huidige organisatie tegen een plafond aangelopen.
I'm looking for a mission I can fully stand behind. | Ik zoek een missie waar ik volledig achter kan staan.
How does the company measure the impact of this role? | Hoe meet het bedrijf de impact van deze functie?
What keeps you up at night about this business? | Waar ligt u wakker van als het om dit bedrijf gaat?
Where did the last person in this role succeed or struggle? | Waar was mijn voorganger succesvol en waar had die het moeilijk?
How are decisions made between product and engineering? | Hoe worden beslissingen genomen tussen product en engineering?
What's the company's runway, and when is the next funding round? | Hoe lang kan het bedrijf vooruit met het huidige geld, en wanneer is de volgende financieringsronde?
How has the team handled the recent reorganization? | Hoe is het team omgegaan met de recente reorganisatie?
What does career progression look like from this role? | Hoe ziet het carrièrepad vanuit deze functie eruit?
How do you see the team evolving over the next two years? | Hoe ziet u het team de komende twee jaar evolueren?
What would make you hesitate to hire me? | Wat zou u doen aarzelen om mij aan te nemen?
I'd like to clarify a point I made earlier. | Ik wil graag een punt verduidelijken dat ik eerder maakte.
To put it in context, the market shrank by 30 percent that year. | Ter context: de markt kromp dat jaar met 30 procent.
I'd rather not speculate, but here's how I'd approach it. | Ik speculeer liever niet, maar zo zou ik het aanpakken.
I don't have direct experience with that, but here's something comparable. | Daar heb ik geen directe ervaring mee, maar hier is iets vergelijkbaars.
I'd need to understand the constraints before giving a firm answer. | Ik moet de beperkingen begrijpen voordat ik een definitief antwoord kan geven.
I'm open to discussing a lower base with a higher bonus. | Ik sta open voor een lager basissalaris met een hogere bonus.
Could the title be revisited given the scope of the role? | Kan er gezien de reikwijdte van de functie opnieuw naar de titel worden gekeken?
I'd like to negotiate an extra week of vacation. | Ik wil graag onderhandelen over een extra week vakantie.
Would the company cover relocation expenses? | Zou het bedrijf de verhuiskosten vergoeden?
Is there a guaranteed salary review after six months? | Is er na zes maanden een gegarandeerde salarisherziening?
Could we agree on a start date that allows a proper handover? | Kunnen we een startdatum afspreken die een goede overdracht mogelijk maakt?
I'd like some time to discuss the offer with my family. | Ik wil graag wat tijd om het aanbod met mijn familie te bespreken.
Thank you for your patience while I considered the offer. | Bedankt voor uw geduld terwijl ik het aanbod overwoog.
I've received the written offer and everything looks in order. | Ik heb het schriftelijke aanbod ontvangen en alles lijkt in orde.
A good interview feels more like a conversation than an interrogation. | Een goed sollicitatiegesprek voelt meer als een gesprek dan als een verhoor.
Prepare stories, not scripts. | Bereid verhalen voor, geen scripts.
Mirror the interviewer's tone without copying it. | Spiegel de toon van de interviewer zonder die te kopiëren.
The last question often matters more than you think. | De laatste vraag is vaak belangrijker dan je denkt.
Research your interviewers on LinkedIn beforehand. | Zoek je interviewers vooraf op LinkedIn op.
Close the interview by restating why you're a strong fit. | Sluit het gesprek af door te herhalen waarom je goed bij de functie past.
A thoughtful follow-up email can set you apart. | Een doordachte vervolgmail kan je onderscheiden.
Silence after an offer is a negotiation tool. | Stilte na een aanbod is een onderhandelingsmiddel.
Know your walk-away number before you negotiate. | Weet je ondergrens voordat je onderhandelt.
Why shouldn't we hire you? | Waarom zouden we jou niet aannemen?
If you were me, would you hire you? | Als jij mij was, zou je jezelf dan aannemen?
Sell me this pen. | Verkoop me deze pen.
How many gas stations are there in Taiwan? | Hoeveel tankstations zijn er in Taiwan?
I'd estimate it step by step, starting with the number of cars. | Ik zou het stap voor stap schatten, te beginnen met het aantal auto's.
Why have you changed jobs so often? | Waarom ben je zo vaak van baan gewisseld?
Each move was a deliberate step toward the role I want now. | Elke overstap was een bewuste stap naar de functie die ik nu wil.
Why were you fired? | Waarom ben je ontslagen?
It wasn't the right fit, and I learned a lot about what I need to succeed. | Het was geen goede match, en ik heb veel geleerd over wat ik nodig heb om te slagen.
You seem overqualified for this position. | Je lijkt overgekwalificeerd voor deze functie.
You don't have the experience we're looking for. | Je hebt niet de ervaring die we zoeken.
What I lack in experience, I make up for with fast learning and fresh ideas. | Wat ik aan ervaring mis, maak ik goed met snel leren en frisse ideeën.
What would you do if you disagreed with a company policy? | Wat zou je doen als je het oneens was met een bedrijfsbeleid?
What would you do if your manager asked you to do something unethical? | Wat zou je doen als je manager je vroeg iets onethisch te doen?
I'd raise my concerns and, if needed, take it to HR or compliance. | Ik zou mijn zorgen uiten en het zo nodig voorleggen aan HR of compliance.
Tell me something that's not on your resume. | Vertel me iets wat niet op je cv staat.
How would you explain your job to a ten-year-old? | Hoe zou je je werk uitleggen aan een tienjarige?
What's something you believe that most people disagree with? | Waar geloof jij in waar de meeste mensen het niet mee eens zijn?
What's the biggest misconception people have about you? | Wat is het grootste misverstand dat mensen over je hebben?
How do you respond when you don't know the answer? | Hoe reageer je als je het antwoord niet weet?
I'd be honest that I don't know, then explain how I'd find out. | Ik zou eerlijk zeggen dat ik het niet weet en dan uitleggen hoe ik het zou uitzoeken.
Could you give me a moment to gather my thoughts? | Mag ik even mijn gedachten ordenen?
Just to make sure I understand, are you asking how I'd handle the budget? | Even om zeker te zijn dat ik het goed begrijp: vraagt u hoe ik met het budget zou omgaan?
That's a tough one. Let me think about it. | Dat is een lastige. Laat me erover nadenken.
Can I come back to that question at the end? | Mag ik aan het eind op die vraag terugkomen?
Let me answer that in two parts. | Ik beantwoord dat in twee delen.
Rate yourself from 1 to 10 as a leader. | Geef jezelf als leider een cijfer van 1 tot 10.
I'd say a seven; there's always room to grow. | Ik zou zeggen een zeven; er is altijd ruimte om te groeien.
What will you do if you don't get this job? | Wat ga je doen als je deze baan niet krijgt?
How do you handle a manager who micromanages? | Hoe ga je om met een manager die micromanaget?
Tell me about a time you failed to meet a deadline. | Vertel eens over een keer dat je een deadline niet haalde.
Tell me about a decision you regret. | Vertel eens over een beslissing waar je spijt van hebt.
How would you handle three urgent tasks due at the same time? | Hoe zou je omgaan met drie dringende taken die tegelijk af moeten?
Why is there a two-year gap on your resume? | Waarom zit er een gat van twee jaar in je cv?
What's the lowest salary you'd accept? | Wat is het laagste salaris dat je zou accepteren?
I'm more focused on finding the right fit than on a minimum number. | Ik ben meer gericht op de juiste match dan op een minimumbedrag.
We can't match your salary expectations. | We kunnen niet aan je salariswensen voldoen.
Then could we discuss other parts of the package? | Kunnen we dan andere onderdelen van het pakket bespreken?
Is there anything about this role that worries you? | Is er iets aan deze functie waar je je zorgen over maakt?
Stay calm; a tough question often tests composure, not knowledge. | Blijf kalm; een moeilijke vraag test vaak je zelfbeheersing, niet je kennis.
`,
});
