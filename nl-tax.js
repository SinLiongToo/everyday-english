// 荷蘭文對照（Nederlands）：報稅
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
addDutch("tax", {
  words: `
tax | de belasting | We betalen allemaal belasting.
income | het inkomen | Mijn inkomen is niet erg hoog.
salary | het salaris | Mijn salaris gaat volgend jaar omhoog.
pay | betalen | Ik betaal mijn rekeningen online.
money | het geld | Ik moet geld sparen.
bill | de rekening | De telefoonrekening is vandaag gekomen.
receipt | het bonnetje | Bewaar het bonnetje.
form | het formulier | Vul dit formulier in.
fill in | invullen | Vul alsjeblieft je naam in.
sign | tekenen | Teken hier, alstublieft.
deadline | de deadline | De deadline is 31 mei.
file | indienen; aangifte doen | Ik doe elk jaar in mei belastingaangifte.
tax return | de belastingaangifte | Heb je je belastingaangifte af?
refund | de teruggave | Ik heb belasting terug gekregen!
owe | verschuldigd zijn | Ik moet dit jaar meer belasting betalen.
bank | de bank | Ga naar de bank.
bank account | de bankrekening | De teruggave komt op mijn bankrekening.
transfer | overmaken | Ik maak het geld over.
credit card | de creditcard | Je kunt met een creditcard betalen.
cash | het contant geld | Ik heb contant betaald.
ID card | de identiteitskaart | Neem je identiteitskaart mee.
health insurance card | de zorgpas | Je kunt inloggen met je zorgpas.
password | het wachtwoord | Vergeet je wachtwoord niet.
app | de app | Er is een app om belastingaangifte te doen.
phone | de telefoon | Je kunt belastingaangifte doen op je telefoon.
computer | de computer | Ik doe aangifte op mijn computer.
help | helpen | Kun je me helpen met mijn belastingen?
easy | makkelijk | Online aangifte doen is makkelijk.
hard | moeilijk | Belastingen zijn moeilijk te begrijpen.
number | het getal | Controleer de getallen nog eens.
total | het totaal | Wat is het totaal?
add | optellen | Tel deze getallen op.
check | controleren | Controleer je formulier.
mistake | de fout | Ik heb een fout gemaakt op het formulier.
correct | juist | Klopt dit?
family | het gezin | Ik doe aangifte samen met mijn gezin.
husband | de man | Mijn man doet onze belastingen.
wife | de vrouw | Mijn vrouw beheert ons geld.
parents | de ouders | Ik onderhoud mijn ouders.
child | het kind | Elk kind verlaagt je belasting.
job | de baan | Ik ben vorig jaar van baan veranderd.
boss | de baas | Mijn baas gaf me een belastingformulier.
company | het bedrijf | Mijn bedrijf stuurt me elk jaar een formulier.
part-time | parttime | Ik heb een parttime baan.
rent | de huur | Ik betaal elke maand huur.
house | het huis | Ze hebben een huis gekocht.
gift | de schenking; het cadeau | Wordt een grote schenking belast?
price | de prijs | In Taiwan zijn prijzen inclusief belasting.
sales tax | de omzetbelasting; de btw | Is de btw inbegrepen?
tip | de fooi | Betaal ik belasting over fooien?
save | sparen | Ik spaar elke maand wat geld.
spend | uitgeven | Ik geef te veel uit.
budget | het budget | Maak een budget.
cost | de kosten | Wat zijn de kosten?
free | gratis | Online aangifte doen is gratis.
fee | de vergoeding; de kosten | Er zijn geen kosten.
government | de overheid | Belastingen gaan naar de overheid.
tax office | het belastingkantoor | Het belastingkantoor is vlak bij het station.
road | de weg | Belastingen betalen voor wegen.
school | de school | Belastingen helpen scholen te betalen.
public | openbaar | Belastingen betalen voor openbare voorzieningen.
fair | eerlijk | Is het belastingstelsel eerlijk?
rich | rijk | De rijken betalen meer belasting.
poor | arm | Arme gezinnen betalen minder.
year | het jaar | Vorig jaar verdiende ik meer.
month | de maand | Mei is in Taiwan de belastingmaand.
May | mei | We doen in mei belastingaangifte.
April | april | Amerikanen doen meestal uiterlijk 15 april belastingaangifte.
late | te laat | Doe niet te laat aangifte.
early | vroeg | Ik heb dit jaar vroeg aangifte gedaan.
on time | op tijd | Betaal op tijd.
penalty | de boete | Bij te late aangifte kun je een boete krijgen.
letter | de brief | Ik kreeg een brief van de belastingdienst.
email | de e-mail | Kijk in je e-mail voor het ontvangstbewijs.
print | afdrukken | Druk het formulier af.
copy | de kopie | Bewaar een kopie.
paper | het papier | Mijn opa doet nog steeds aangifte op papier.
document | het document | Bewaar al je documenten.
folder | de map | Doe je bonnetjes in een map.
count | tellen | Tel je geld.
calculator | de rekenmachine | Gebruik een rekenmachine.
worry | zich zorgen maken | Maak je geen zorgen over belastingen.
question | de vraag | Ik heb een vraag over mijn belastingen.
answer | beantwoorden | Het belastingkantoor kan je vraag beantwoorden.
call | bellen | Bel de belastingtelefoon.
hotline | de hulplijn | De belastingtelefoon is in gesprek.
line | de rij | Er staat een lange rij bij het belastingkantoor.
wait | wachten | Wacht op je beurt.
lottery | de loterij | Loterijprijzen worden belast.
receipt lottery | de bonnetjesloterij | Ik heb de bonnetjesloterij gewonnen!
prize | de prijs | Grote prijzen worden belast.
win | winnen | Heb je gewonnen?
work | werken | Ik werk fulltime.
earn | verdienen | Hoeveel heb je vorig jaar verdiend?
keep | bewaren | Bewaar je bonnetjes vijf jaar.
send | sturen | Stuur het formulier per post.
confirm | bevestigen | Druk op bevestigen om af te ronden.
log in | inloggen | Log in met je telefoonnummer.
change | het wisselgeld | Hier is uw wisselgeld.
list | de lijst | Maak een lijst van je inkomsten.
`,
  phrases: `
Did you do your taxes? | Heb je je belastingaangifte al gedaan?
Not yet. | Nog niet.
I already filed. | Ik heb al aangifte gedaan.
When is the tax deadline? | Wanneer is de deadline voor de belastingaangifte?
The deadline is May 31. | De deadline is 31 mei.
Don't miss the deadline. | Mis de deadline niet.
Tax season is here again. | Het is weer belastingtijd.
I hate doing taxes. | Ik heb een hekel aan belastingaangifte doen.
It only took ten minutes. | Het duurde maar tien minuten.
It's easier than I thought. | Het is makkelijker dan ik dacht.
Can you help me file my taxes? | Kun je me helpen met mijn belastingaangifte?
How do I file my taxes? | Hoe doe ik belastingaangifte?
You can file online. | Je kunt online aangifte doen.
You can file on your phone. | Je kunt aangifte doen op je telefoon.
Download the app first. | Download eerst de app.
Log in with your ID number. | Log in met je identiteitsnummer.
Use your health insurance card to log in. | Gebruik je zorgpas om in te loggen.
I forgot my password. | Ik ben mijn wachtwoord vergeten.
Enter your phone number. | Voer je telefoonnummer in.
Check the numbers carefully. | Controleer de getallen zorgvuldig.
Is this number right? | Klopt dit getal?
I think there's a mistake. | Ik denk dat er een fout in zit.
Press confirm. | Druk op bevestigen.
That's it! You're done. | Dat was het! Je bent klaar.
Did you get a refund? | Heb je geld terug gekregen?
I got a refund! | Ik heb geld terug gekregen!
How much did you get back? | Hoeveel heb je terug gekregen?
I got 3,000 dollars back. | Ik kreeg 3.000 dollar terug.
When will I get my refund? | Wanneer krijg ik mijn teruggave?
The refund goes to your bank account. | De teruggave wordt op je bankrekening gestort.
I have to pay more this year. | Ik moet dit jaar meer betalen.
How much do I owe? | Hoeveel moet ik betalen?
I owe 5,000 dollars. | Ik moet 5.000 dollar betalen.
How can I pay? | Hoe kan ik betalen?
You can pay by credit card. | Je kunt met een creditcard betalen.
You can pay at a convenience store. | Je kunt in een buurtsuper betalen.
Can I pay later? | Kan ik later betalen?
Pay on time to avoid a penalty. | Betaal op tijd om een boete te voorkomen.
Keep your receipts. | Bewaar je bonnetjes.
Put all your papers in one folder. | Doe al je papieren in één map.
Where is my tax form? | Waar is mijn belastingformulier?
My company sent me a tax form. | Mijn bedrijf heeft me een belastingformulier gestuurd.
I changed jobs last year. | Ik ben vorig jaar van baan veranderd.
I had two jobs last year. | Ik had vorig jaar twee banen.
I only work part-time. | Ik werk alleen parttime.
Do students pay tax? | Betalen studenten belasting?
I didn't earn much last year. | Ik heb vorig jaar niet veel verdiend.
You may not need to pay any tax. | Misschien hoef je helemaal geen belasting te betalen.
Do I need to file? | Moet ik aangifte doen?
Everyone with income should check. | Iedereen met een inkomen moet het nagaan.
My parents do their taxes together. | Mijn ouders doen samen hun belastingaangifte.
My dad helps me with my taxes. | Mijn vader helpt me met mijn belastingaangifte.
Ask your parents for help. | Vraag je ouders om hulp.
I support my parents. | Ik onderhoud mijn ouders.
Kids can lower your taxes. | Kinderen kunnen je belasting verlagen.
Taxes pay for roads and schools. | Belastingen betalen voor wegen en scholen.
Taxes pay for our health care. | Belastingen betalen voor onze gezondheidszorg.
Everyone has to pay taxes. | Iedereen moet belasting betalen.
Is tax included in the price? | Is de belasting bij de prijs inbegrepen?
Yes, tax is included. | Ja, de belasting is inbegrepen.
Prices don't include tax in the US. | In de VS zijn prijzen exclusief belasting.
Add tax at the counter. | Aan de kassa komt er belasting bij.
Can I have a receipt? | Mag ik een bonnetje?
Do you need a receipt? | Wilt u een bonnetje?
Keep the receipt for the lottery. | Bewaar het bonnetje voor de loterij.
I won 200 dollars in the receipt lottery! | Ik heb 200 dollar gewonnen in de bonnetjesloterij!
I check my receipts every two months. | Ik controleer mijn bonnetjes elke twee maanden.
Lottery prizes are taxed. | Loterijprijzen worden belast.
Is there a fee? | Zijn er kosten?
Filing online is free. | Online aangifte doen is gratis.
I'll call the tax hotline. | Ik bel de belastingtelefoon.
The line is busy. | De lijn is in gesprek.
There's a long line at the tax office. | Er staat een lange rij bij het belastingkantoor.
Bring your ID card. | Neem je identiteitskaart mee.
Bring a copy, too. | Neem ook een kopie mee.
Sign at the bottom. | Teken onderaan.
Fill in this part. | Vul dit deel in.
Write your name here. | Schrijf hier je naam.
Print it out. | Druk het af.
Save a copy on your computer. | Sla een kopie op je computer op.
I got a letter from the tax office. | Ik kreeg een brief van de belastingdienst.
Don't worry, it's just a notice. | Maak je geen zorgen, het is maar een kennisgeving.
Open it and read it carefully. | Maak hem open en lees hem zorgvuldig.
I don't understand this. | Ik begrijp dit niet.
Let me take a look. | Laat me even kijken.
It's not that hard. | Het is niet zo moeilijk.
Take your time. | Neem de tijd.
Do it early. | Doe het op tijd.
I'll do it this weekend. | Ik doe het dit weekend.
Don't leave it to the last day. | Wacht niet tot de laatste dag.
The website is slow on the last day. | Op de laatste dag is de website traag.
I filed early this year. | Ik heb dit jaar vroeg aangifte gedaan.
Good job! | Goed gedaan!
Finally, it's done! | Eindelijk, het is klaar!
Let's celebrate with the refund. | Laten we het vieren met de teruggave.
I'm going to save my refund. | Ik ga mijn teruggave sparen.
Taxes are part of life. | Belastingen horen bij het leven.
Nothing is certain except death and taxes. | Niets is zeker behalve de dood en belastingen.
See you next tax season! | Tot de volgende belastingtijd!
Thank you for your help. | Bedankt voor je hulp.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("tax", {
  words: `
income tax | de inkomstenbelasting | De inkomstenbelasting moet eind mei betaald zijn.
taxable income | het belastbaar inkomen | Na aftrekposten is je belastbaar inkomen lager.
deduction | de aftrekpost | Kies de aftrekpost die voor jou het gunstigst is.
standard deduction | de standaardaftrek | De meeste mensen kiezen de standaardaftrek.
itemized deduction | de gespecificeerde aftrek | Voor gespecificeerde aftrek heb je bonnetjes nodig.
exemption | de vrijstelling | Elke ten laste komende persoon geeft een extra vrijstelling.
dependent | de persoon ten laste | Kan ik mijn moeder opgeven als persoon ten laste?
claim | aftrekken; opvoeren | Je kunt medische kosten aftrekken.
special deduction | de bijzondere aftrek | Er is een bijzondere aftrek voor inkomen uit loon.
tax bracket | de belastingschijf | Ik ben in een hogere belastingschijf terechtgekomen.
tax rate | het belastingtarief | Het hoogste belastingtarief in Taiwan is 40%.
withholding | de inhouding | Bij elke loonbetaling wordt belasting ingehouden.
withholding statement | de jaaropgave | Je werkgever verstrekt een jaaropgave.
paycheck | de loonstrook; het salaris | Controleer je loonstrook zorgvuldig.
gross income | het bruto-inkomen | Bruto-inkomen is je inkomen vóór belasting.
net income | het netto-inkomen | Netto-inkomen is wat er na belasting overblijft.
take-home pay | het nettoloon | Mijn nettoloon is lager dan ik dacht.
tax estimate notice | de vooraf ingevulde aangifte | Als je het eens bent met de vooraf ingevulde aangifte, bevestig je die gewoon.
e-filing | de elektronische aangifte | Elektronische aangifte bespaart veel tijd.
citizen digital certificate | het digitale burgercertificaat | Je kunt inloggen met een digitaal burgercertificaat.
mobile verification | de verificatie via mobiel | Verificatie via je mobiel is de makkelijkste manier om in te loggen.
tax software | de aangiftesoftware | Download eerst de aangiftesoftware.
amend | wijzigen; corrigeren | Je kunt je aangifte later corrigeren.
audit | de belastingcontrole | Ik hoop dat ik geen belastingcontrole krijg.
tax evasion | de belastingontduiking | Belastingontduiking is illegaal.
tax avoidance | de belastingontwijking | Belastingontwijking is legaal; ontduiking niet.
loophole | de maas in de wet | Ze hebben de maas in de belastingwet gedicht.
tax credit | de heffingskorting | Een heffingskorting verlaagt de belasting die je verschuldigd bent.
dividend | het dividend | Dividenden tellen als inkomen.
interest income | de rente-inkomsten | Rente-inkomsten zijn belastbaar.
rental income | de huurinkomsten | Huurinkomsten moeten worden opgegeven.
freelancer | de freelancer; de zzp'er | Zzp'ers moeten al hun inkomsten opgeven.
self-employed | zelfstandig | Zelfstandigen betalen zelf hun belasting.
business tax | de bedrijfsbelasting | Winkels innen bedrijfsbelasting.
VAT | de btw | De btw is bij de prijs inbegrepen.
property tax | de onroerendezaakbelasting | De onroerendezaakbelasting op woningen moet in mei betaald worden.
land value tax | de grondwaardebelasting | De grondwaardebelasting moet in november betaald worden.
license tax | de motorrijtuigenbelasting | De motorrijtuigenbelasting moet in april betaald worden.
estate tax | de erfbelasting | Erfbelasting wordt betaald over wat iemand nalaat.
gift tax | de schenkbelasting | Over grote schenkingen kan schenkbelasting verschuldigd zijn.
inheritance | de erfenis | Ze kreeg een erfenis van haar opa.
donation | de gift; de donatie | Giften aan goede doelen zijn aftrekbaar.
charity | het goede doel | Geef aan een geregistreerd goed doel.
deductible | aftrekbaar | Medische rekeningen zijn aftrekbaar.
medical expenses | de medische kosten | Bewaar bonnetjes van medische kosten.
insurance premium | de verzekeringspremie | Verzekeringspremies zijn gedeeltelijk aftrekbaar.
mortgage interest | de hypotheekrente | Hypotheekrente kan worden afgetrokken.
rent deduction | de huuraftrek | Huurders kunnen huuraftrek toepassen.
tuition | het collegegeld | Collegegeld is mogelijk aftrekbaar.
childcare | de kinderopvang | De aftrek voor kinderopvang helpt jonge ouders.
long-term care | de langdurige zorg | Er is een aftrekpost voor langdurige zorg.
elderly | bejaard; oudere | Bejaarde ouders kunnen als persoon ten laste worden opgegeven.
spouse | de echtgenoot; de echtgenote | Je doet samen met je partner aangifte.
file jointly | gezamenlijk aangifte doen | Getrouwde stellen doen in Taiwan gezamenlijk aangifte.
separate | apart | Het salaris van elke partner kan apart worden belast.
tax payment | de belastingbetaling | Betaal je belasting vóór de deadline.
installment | de termijn | Je kunt in termijnen betalen.
direct debit | de automatische incasso | Betaal via automatische incasso van je bankrekening.
refund check | de teruggavecheque | De cheque met de teruggave kwam met de post.
additional tax | de naheffing | Ik moest extra belasting bijbetalen.
late fee | de boete wegens te late betaling | Als je te laat betaalt, krijg je een boete.
fine | de boete | Hij kreeg een boete omdat hij geen aangifte had gedaan.
uniform invoice | de uniforme factuur | Vraag altijd om een uniforme factuur.
e-invoice | de e-factuur | Sla de e-factuur op je telefoon op.
carrier | de drager | Gebruik je telefoon als drager voor e-facturen.
company tax ID | het fiscaal nummer van het bedrijf | Heb je het fiscaal nummer van het bedrijf op de bon nodig?
expense | de uitgave | Houd elke uitgave bij.
reimbursement | de vergoeding | Lever je bonnetjes in voor vergoeding.
accountant | de accountant; de boekhouder | Ik heb een boekhouder ingehuurd.
tax advisor | de belastingadviseur | Vraag het aan een belastingadviseur.
bookkeeping | de boekhouding | Een goede boekhouding maakt de belastingtijd makkelijk.
record | de administratie | Houd een goede administratie bij.
year-end bonus | de eindejaarsbonus | Ook mijn eindejaarsbonus wordt belast.
overtime pay | de overwerkvergoeding | Een deel van de overwerkvergoeding is belastingvrij.
pension | het pensioen | Vrijwillige pensioenbijdragen kunnen je belasting verlagen.
labor insurance | de werknemersverzekering | De premie werknemersverzekeringen wordt van je salaris ingehouden.
National Health Insurance | de nationale ziektekostenverzekering | De nationale ziektekostenverzekering dekt iedereen in Taiwan.
supplementary premium | de aanvullende premie | Over grote dividenden geldt een aanvullende premie.
residency | de fiscale woonplaats | Je fiscale woonplaats hangt af van hoe lang je verblijft.
resident | de ingezetene | Ingezetenen mogen aftrekposten gebruiken.
non-resident | de niet-ingezetene | Niet-ingezetenen betalen een vast tarief.
foreign income | het buitenlands inkomen | Buitenlands inkomen moet mogelijk worden opgegeven.
IRS | de IRS; de Amerikaanse belastingdienst | De IRS heeft me een brief gestuurd.
W-2 | het W-2-formulier | Je werkgever stuurt in januari een W-2-formulier.
tax season | de belastingtijd | De belastingtijd is stressvol.
extension | het uitstel | Je kunt uitstel aanvragen.
payroll | de salarisadministratie | De salarisadministratie regelt onze belastingformulieren.
bonus | de bonus | Bonussen worden net als salaris belast.
side job | de bijbaan | Ook inkomen uit een bijbaan moet worden opgegeven.
cash payment | de contante betaling | Contante betalingen zijn ook belastbaar.
tax-free | belastingvrij | Sommige beurzen zijn belastingvrij.
taxpayer | de belastingbetaler | Belastingbetalers willen zien waar het geld naartoe gaat.
annual | jaarlijks | Aangifte doen is een jaarlijks klusje.
basic exemption | de basisvrijstelling | De basisvrijstelling stijgt mee met de inflatie.
payment slip | het betaalformulier | Neem het betaalformulier mee naar een buurtsuper.
convenience store | de buurtsuper | Sommige belastingen kun je in een buurtsuper betalen.
tax law | de belastingwet | De belastingwet verandert bijna elk jaar.
deposit | storten | De teruggave wordt volgende maand gestort.
proof | het bewijs | Bewaar het betalingsbewijs.
household | het huishouden | Elk huishouden dient één aangifte in.
nothing is certain but death and taxes | niets is zeker behalve de dood en belastingen | Niets is zeker behalve de dood en belastingen.
pay through the nose | de hoofdprijs betalen | We betalen ons blauw aan belastingen.
a pretty penny | een flinke duit | De accountant kostte een flinke duit.
cost an arm and a leg | een fortuin kosten | Boetes wegens te late betaling kunnen een fortuin kosten.
penny-pincher | de krent | Hij is een echte krent.
in the red | in de rode cijfers | Het bedrijf staat in de rode cijfers.
in the black | in de zwarte cijfers | We staan eindelijk in de zwarte cijfers.
make ends meet | de eindjes aan elkaar knopen | Door de belastingen is het moeilijk de eindjes aan elkaar te knopen.
money doesn't grow on trees | het geld groeit me niet op de rug | Het geld groeit me niet op de rug.
tighten your belt | de broekriem aanhalen | Als de prijzen stijgen, haal je de broekriem aan.
save for a rainy day | een appeltje voor de dorst bewaren | Bewaar altijd een appeltje voor de dorst.
by the book | volgens het boekje | Doe je belastingaangifte volgens het boekje.
a paper trail | een papieren spoor | Bewaar een papieren spoor van je bonnetjes.
foot the bill | de rekening betalen | Wie gaat de rekening betalen?
`,
  phrases: `
Should I take the standard deduction or itemize? | Moet ik de standaardaftrek nemen of de kosten specificeren?
Add up your receipts first. | Tel eerst je bonnetjes op.
The standard deduction is higher for me. | Voor mij is de standaardaftrek hoger.
Itemizing saves me more money. | Specificeren levert me meer op.
Can I claim my mother as a dependent? | Kan ik mijn moeder opgeven als persoon ten laste?
She has to be over sixty or unable to work. | Ze moet ouder dan zestig zijn of niet kunnen werken.
Each dependent adds an exemption. | Elke persoon ten laste geeft een extra vrijstelling.
Only one sibling can claim a parent. | Slechts één broer of zus kan een ouder opgeven.
We need to decide who claims Mom this year. | We moeten beslissen wie mama dit jaar opgeeft.
Insurance premiums are deductible up to a limit. | Verzekeringspremies zijn tot een bepaald maximum aftrekbaar.
Medical expenses are fully deductible. | Medische kosten zijn volledig aftrekbaar.
Keep receipts from the hospital. | Bewaar de bonnetjes van het ziekenhuis.
Donations to registered charities count. | Giften aan geregistreerde goede doelen tellen mee.
Can I deduct my rent? | Kan ik mijn huur aftrekken?
Renters can now take a special rent deduction. | Huurders kunnen nu een speciale huuraftrek toepassen.
You'll need your lease and proof of payment. | Je hebt je huurcontract en betalingsbewijs nodig.
Mortgage interest is deductible. | Hypotheekrente is aftrekbaar.
There's a deduction for preschool children. | Er is een aftrekpost voor kinderen onder de schoolleeftijd.
College tuition can be deducted. | Collegegeld kan worden afgetrokken.
There's a deduction for long-term care. | Er is een aftrekpost voor langdurige zorg.
Check your tax estimate notice. | Controleer je vooraf ingevulde aangifte.
If it's correct, just confirm it. | Als die klopt, bevestig je hem gewoon.
If you have new deductions, file normally. | Als je nieuwe aftrekposten hebt, doe je gewoon aangifte.
Download the tax software from the website. | Download de aangiftesoftware van de website.
You can log in with mobile verification. | Je kunt inloggen met verificatie via je mobiel.
I use my citizen digital certificate. | Ik gebruik mijn digitale burgercertificaat.
The system pulls in your income data. | Het systeem haalt je inkomensgegevens op.
Some income isn't in the system. | Sommige inkomsten staan niet in het systeem.
You have to add it yourself. | Die moet je zelf toevoegen.
Did you report your freelance income? | Heb je je inkomsten als freelancer opgegeven?
Income from side jobs must be reported. | Inkomsten uit bijbanen moeten worden opgegeven.
Rental income is taxable. | Huurinkomsten zijn belastbaar.
Up to 270,000 dollars of bank interest can be deducted. | Tot 270.000 dollar aan bankrente kan worden afgetrokken.
Dividends are part of your income. | Dividenden horen bij je inkomen.
You can choose how dividends are taxed. | Je kunt kiezen hoe dividenden worden belast.
My withholding was too high. | Er werd te veel belasting ingehouden.
That's why I get a refund. | Daarom krijg ik geld terug.
My employer didn't withhold enough. | Mijn werkgever heeft te weinig ingehouden.
So I have to pay additional tax. | Dus moet ik belasting bijbetalen.
Can I pay in installments? | Kan ik in termijnen betalen?
Large amounts can be paid in installments. | Grote bedragen kunnen in termijnen worden betaald.
Set up direct debit from your bank account. | Stel een automatische incasso van je bankrekening in.
The refund will arrive in August. | De teruggave komt in augustus.
Your refund will be deposited automatically. | Je teruggave wordt automatisch gestort.
Married couples must file together. | Getrouwde stellen moeten samen aangifte doen.
Salaries can be calculated separately. | Salarissen kunnen apart worden berekend.
That usually lowers the tax. | Dat verlaagt meestal de belasting.
The system picks the best option for you. | Het systeem kiest de gunstigste optie voor je.
Which tax bracket are you in? | In welke belastingschijf zit je?
I'm in the 12% bracket. | Ik zit in de schijf van 12%.
A raise won't push all your income into a higher bracket. | Door een loonsverhoging komt niet je hele inkomen in een hogere schijf.
Only the extra amount is taxed at the higher rate. | Alleen het extra bedrag wordt tegen het hogere tarief belast.
My year-end bonus is taxed too. | Mijn eindejaarsbonus wordt ook belast.
Overtime pay within the legal limit is tax-free. | Overwerkvergoeding binnen de wettelijke grens is belastingvrij.
Voluntary pension contributions lower your taxable income. | Vrijwillige pensioenbijdragen verlagen je belastbaar inkomen.
What's the difference between gross and net income? | Wat is het verschil tussen bruto- en netto-inkomen?
My take-home pay is about 80% of my salary. | Mijn nettoloon is ongeveer 80% van mijn salaris.
Labor insurance and health insurance are deducted. | De premies voor werknemersverzekering en ziektekostenverzekering worden ingehouden.
I paid a supplementary premium on my dividends. | Ik heb een aanvullende premie over mijn dividenden betaald.
Ask for a uniform invoice. | Vraag om een uniforme factuur.
Save the e-invoice to your phone carrier. | Sla de e-factuur op in de drager op je telefoon.
Do you need a company tax ID on that? | Moet het fiscaal nummer van het bedrijf erop?
Yes, please put our company tax ID on it. | Ja, zet alstublieft ons fiscaal nummer erop.
Keep receipts for business expenses. | Bewaar bonnetjes van zakelijke uitgaven.
Submit your receipts for reimbursement. | Lever je bonnetjes in voor vergoeding.
Foreigners who stay 183 days are tax residents. | Buitenlanders die 183 dagen verblijven, zijn fiscaal ingezetene.
Non-residents are taxed at a flat rate. | Niet-ingezetenen worden tegen een vast tarief belast.
I need to file before I leave Taiwan. | Ik moet aangifte doen voordat ik Taiwan verlaat.
Do I need to report foreign income? | Moet ik buitenlands inkomen opgeven?
Foreign income over a certain amount is included. | Buitenlands inkomen boven een bepaald bedrag telt mee.
I hired an accountant this year. | Ik heb dit jaar een boekhouder ingehuurd.
Ask a tax advisor if you're not sure. | Vraag het een belastingadviseur als je het niet zeker weet.
The tax office has free help desks in May. | Het belastingkantoor heeft in mei gratis hulpbalies.
You can amend your return if you made a mistake. | Je kunt je aangifte corrigeren als je een fout hebt gemaakt.
What happens if I'm audited? | Wat gebeurt er als ik een belastingcontrole krijg?
Just show them your records. | Laat ze gewoon je administratie zien.
That's why I keep everything. | Daarom bewaar ik alles.
House tax is due in May. | De woningbelasting moet in mei betaald worden.
Land value tax is due in November. | De grondwaardebelasting moet in november betaald worden.
Vehicle license tax is due in April. | De motorrijtuigenbelasting moet in april betaald worden.
I got the bill in the mail. | Ik kreeg de aanslag met de post.
Tax avoidance is legal; tax evasion is not. | Belastingontwijking is legaal; belastingontduiking niet.
Don't hide income. | Verzwijg geen inkomsten.
The fines can be heavy. | De boetes kunnen fors zijn.
The government closed that loophole. | De overheid heeft die maas in de wet gedicht.
Americans file their taxes by mid-April. | Amerikanen doen uiterlijk half april belastingaangifte.
I got my W-2 from my employer. | Ik heb mijn W-2-formulier van mijn werkgever gekregen.
I filed for an extension. | Ik heb uitstel aangevraagd.
An extension to file is not an extension to pay. | Uitstel voor de aangifte is geen uitstel van betaling.
Expats may have to file in two countries. | Expats moeten soms in twee landen aangifte doen.
Is that scholarship taxable? | Is die beurs belast?
Big gifts may be subject to gift tax. | Over grote schenkingen kan schenkbelasting verschuldigd zijn.
Parents can give their children a certain amount tax-free each year. | Ouders kunnen hun kinderen elk jaar een bepaald bedrag belastingvrij schenken.
Estate tax is due after someone passes away. | Erfbelasting is verschuldigd nadat iemand is overleden.
Inheritance can be complicated. | Een erfenis kan ingewikkeld zijn.
I always wait until the last week. | Ik wacht altijd tot de laatste week.
The deadline was extended this year. | De deadline is dit jaar verlengd.
Make a checklist for next year. | Maak een checklist voor volgend jaar.
Good records make tax time easy. | Een goede administratie maakt de belastingtijd makkelijk.
I'll use the same method next year. | Volgend jaar gebruik ik dezelfde methode.
`,
});

// ---------- 高級 Advanced ----------
addDutch("tax", {
  words: `
progressive tax | de progressieve belasting | Taiwan heeft een progressief belastingstelsel.
flat tax | de vlaktaks | Sommige landen hanteren een vlaktaks.
regressive | regressief | Omzetbelastingen zijn regressief.
marginal tax rate | het marginale belastingtarief | Je marginale tarief geldt alleen voor de laatst verdiende dollar.
effective tax rate | het effectieve belastingtarief | Haar effectieve belastingtarief is veel lager dan haar schijf.
tax base | de belastinggrondslag | Economen willen de belastinggrondslag verbreden.
tax burden | de belastingdruk | Wie draagt eigenlijk de belastingdruk?
tax revenue | de belastinginkomsten | De belastinginkomsten bereikten een recordhoogte.
fiscal | fiscaal | Het Taiwanese begrotingsjaar valt samen met het kalenderjaar.
surplus | het overschot | De overheid had een groot begrotingsoverschot.
deficit | het tekort | Het begrotingstekort blijft groeien.
public debt | de staatsschuld | De staatsschuld beperkt toekomstige uitgaven.
tax cut | de belastingverlaging | De belastingverlaging hielp werkende gezinnen.
tax hike | de belastingverhoging | Niemand houdt van een belastingverhoging.
tax reform | de belastinghervorming | De belastinghervorming van 2018 veranderde hoe dividenden worden belast.
capital gains | de vermogenswinst | Vermogenswinst van particulieren op Taiwanese aandelen wordt niet belast.
securities transaction tax | de effectentransactiebelasting | De effectentransactiebelasting op de verkoop van aandelen is 0,3%.
consolidated housing and land tax | de gecombineerde woning- en grondbelasting | De gecombineerde woning- en grondbelasting is gericht op snel doorverkopen.
speculation | de speculatie | Hogere belastingen ontmoedigen vastgoedspeculatie.
alternative minimum tax | de alternatieve minimumbelasting | De alternatieve minimumbelasting zorgt dat hoge inkomens toch iets betalen.
tax haven | het belastingparadijs | Sommige bedrijven verschuiven winst naar een belastingparadijs.
offshore | offshore | Offshorerekeningen worden strenger gecontroleerd.
transfer pricing | de verrekenprijzen | Regels voor verrekenprijzen voorkomen winstverschuiving.
profit shifting | de winstverschuiving | Winstverschuiving ondermijnt de belastinggrondslag.
global minimum tax | de wereldwijde minimumbelasting | De wereldwijde minimumbelasting legt een ondergrens van 15% vast.
corporate tax | de vennootschapsbelasting | Het Taiwanese tarief voor vennootschapsbelasting is 20%.
double taxation | de dubbele belasting | Belastingverdragen voorkomen dubbele belasting.
tax treaty | het belastingverdrag | Een belastingverdrag bepaalt welk land wat belast.
withholding tax | de bronbelasting | Op dividend aan buitenlanders wordt bronbelasting geheven.
dividend tax credit | het dividendbelastingkrediet | Het dividendbelastingkrediet is begrensd op NT$80.000.
separate taxation | de afzonderlijke belasting | Bij afzonderlijke belasting van dividenden geldt een tarief van 28%.
tax planning | de fiscale planning | Goede fiscale planning is volkomen legaal.
tax-efficient | fiscaal efficiënt | Indexfondsen kunnen fiscaal efficiënt zijn.
tax-exempt | belastingvrij | Sommige obligaties zijn belastingvrij.
tax-deferred | met uitgestelde belasting | Een 401(k) is een regeling met uitgestelde belasting.
retirement account | de pensioenrekening | Begin vroeg met inleggen op een pensioenrekening.
Roth IRA | de Roth IRA | Een Roth IRA groeit belastingvrij.
depreciation | de afschrijving | Afschrijving verlaagt de belastbare winst.
amortization | de amortisatie | Amortisatie spreidt een kostenpost over meerdere jaren.
write-off | de aftrekbare kostenpost | Een zakenlunch kan een aftrekbare kostenpost zijn.
compliance | de naleving | Naleving van belastingregels kost tijd en geld.
enforcement | de handhaving | Strengere handhaving verhoogt de inkomsten.
tax authority | de belastingdienst | De belastingdienst kan de bezittingen van wanbetalers bevriezen.
statute of limitations | de verjaringstermijn | De verjaringstermijn voor de meeste belastingzaken is vijf jaar.
back taxes | de achterstallige belasting | Hij had jaren aan achterstallige belasting.
garnish | beslag leggen op | De rechtbank kan beslag leggen op je loon.
lien | het pandrecht; het beslag | De overheid legde beslag op het pand.
tax fraud | de belastingfraude | Belastingfraude is een misdrijf.
whistleblower | de klokkenluider | Een klokkenluider meldde de constructie.
shell company | de brievenbusfirma | Het geld liep via een brievenbusfirma.
money laundering | het witwassen | Witwassen verhult illegaal inkomen.
transparency | de transparantie | Fiscale transparantie bouwt publiek vertrouwen op.
Common Reporting Standard | de Common Reporting Standard | Via de Common Reporting Standard delen landen bankgegevens.
FATCA | FATCA | FATCA verplicht buitenlandse banken Amerikaanse rekeninghouders te melden.
expatriate | de expat | De belastingregels voor expats zijn ingewikkeld.
digital services tax | de digitaledienstenbelasting | Sommige landen heffen een digitaledienstenbelasting.
carbon tax | de koolstofbelasting | Een koolstofbelasting geeft vervuiling een prijs.
carbon fee | de CO2-heffing | De Taiwanese CO2-heffing is gericht op grote uitstoters.
excise tax | de accijns | Accijns geldt voor auto's en dranken.
tobacco tax | de tabaksaccijns | Tabaksaccijns ontmoedigt roken.
sin tax | de zondebelasting | Een zondebelasting richt zich op ongezonde gewoonten.
tariff | het invoertarief | Invoertarieven verhogen de prijzen van importgoederen.
customs duty | het invoerrecht | Op onlinebestellingen kun je invoerrechten moeten betalen.
stamp duty | het zegelrecht | Voor sommige contracten moet zegelrecht worden betaald.
wealth tax | de vermogensbelasting | Een vermogensbelasting is moeilijk te handhaven.
redistribution | de herverdeling | Belastingen maken herverdeling van inkomen mogelijk.
Gini coefficient | de Gini-coëfficiënt | De Gini-coëfficiënt meet ongelijkheid.
inequality | de ongelijkheid | Belastingbeleid beïnvloedt de ongelijkheid.
social security | de sociale zekerheid | Sociale zekerheid wordt gefinancierd met loonheffingen.
payroll tax | de loonheffing | In veel landen financiert een loonheffing de pensioenen.
tax incentive | de belastingprikkel | Belastingprikkels trekken investeringen aan.
R&D tax credit | de belastingkorting voor R&D | De belastingkorting voor R&D helpt chipfabrikanten.
tax holiday | de belastingvakantie | De nieuwe fabriek kreeg vijf jaar belastingvrijstelling.
fiscal policy | het begrotingsbeleid | Begrotingsbeleid kan de groei stimuleren.
stimulus | het stimuleringspakket | Het stimuleringspakket omvatte geld voor elke burger.
cash handout | de geldelijke uitkering | In 2023 gaf Taiwan een uitkering van NT$6.000.
austerity | de bezuinigingen | Bezuinigen betekent snijden in overheidsuitgaven.
tax morale | de belastingmoraal | Een hoge belastingmoraal betekent dat mensen bereidwillig betalen.
pay-as-you-earn | de loonbelasting via inhouding | Inhouding via het loon spreidt de belasting over het jaar.
bracket creep | de schijvenkruip | Inflatie veroorzaakt schijvenkruip.
indexation | de indexering | Indexering past de schijven aan voor inflatie.
basic living expenses | de basiskosten van levensonderhoud | In Taiwan worden de basiskosten van levensonderhoud niet belast.
passive income | het passief inkomen | Passief inkomen komt uit beleggingen.
tax residency certificate | de verklaring van fiscale woonplaats | Vraag een verklaring van fiscale woonplaats aan om een verdrag te gebruiken.
gig economy | de kluseconomie | De kluseconomie maakt belastinginning moeilijker.
cryptocurrency | de cryptovaluta | Winsten op cryptovaluta kunnen belast zijn.
tax wedge | de wig | De wig is het verschil tussen loonkosten en nettoloon.
deadweight loss | het welvaartsverlies | Hoge belastingen kunnen welvaartsverlies veroorzaken.
Laffer curve | de Laffercurve | De Laffercurve suggereert dat tarieven te hoog kunnen zijn.
incidence | de belastingincidentie | Belastingincidentie laat zien wie werkelijk betaalt.
earmarked | geoormerkt | Sommige belastingen zijn geoormerkt voor langdurige zorg.
general revenue | de algemene middelen | De meeste uitgaven komen uit de algemene middelen.
tax expenditure | de fiscale regeling | Elke aftrekpost is een fiscale uitgave.
broad-based | met een brede grondslag | Een belasting met een brede grondslag en lage tarieven is efficiënt.
horizontal equity | de horizontale gelijkheid | Horizontale gelijkheid betekent dat gelijke inkomens gelijke belasting betalen.
vertical equity | de verticale gelijkheid | Verticale gelijkheid betekent dat hogere inkomens meer betalen.
ability to pay | het draagkrachtbeginsel | Het draagkrachtbeginsel is een kernprincipe van belastingheffing.
tax compliance cost | de nalevingskosten | Eenvoudigere regels verlagen de nalevingskosten.
underground economy | de schaduweconomie | De schaduweconomie ontwijkt belasting volledig.
tax arbitrage | de fiscale arbitrage | Fiscale arbitrage benut verschillen tussen landen.
the taxman cometh | de fiscus komt eraan | Het is april; de fiscus komt eraan.
cook the books | de boeken vervalsen | Vervals nooit de boeken.
under the table | zwart | Hij werd zwart betaald.
off the books | zwart; buiten de boeken | Zwart werken is illegaal.
a loophole | een maas in de wet | Ze gebruikten een maas in de wet om minder belasting te betalen.
bleed someone dry | iemand uitkleden | Hoge belastingen kunnen iemand helemaal uitkleden.
a windfall | een meevaller | De belastingteruggave was een meevaller.
nickel-and-dime | met kleine bedragen uitmelken | De kosten melken klanten met kleine bedragen uit.
a slush fund | een zwarte kas | De minister had een zwarte kas.
the lion's share | het leeuwendeel | Belastingen nemen het leeuwendeel van mijn bonus.
balance the books | de begroting sluitend maken | De stad moet de begroting sluitend maken.
the long arm of the law | de lange arm der wet | Je ontkomt niet aan de lange arm der wet.
dot the i's and cross the t's | de puntjes op de i zetten | Zet de puntjes op de i bij je aangifte.
go Dutch | ieder voor zich betalen | Laten we ieder voor ons eigen eten betalen.
a fool and his money are soon parted | een dwaas en zijn geld zijn snel gescheiden | Een dwaas en zijn geld zijn snel gescheiden.
`,
  phrases: `
Taiwan has a progressive income tax system. | Taiwan heeft een progressief stelsel van inkomstenbelasting.
The top marginal rate is 40%. | Het hoogste marginale tarief is 40%.
Most people's effective tax rate is much lower. | Het effectieve belastingtarief van de meeste mensen is veel lager.
Deductions narrow the tax base. | Aftrekposten versmallen de belastinggrondslag.
Every deduction is a hidden form of spending. | Elke aftrekpost is een verborgen vorm van overheidsuitgaven.
The tax burden falls heavily on salaried workers. | De belastingdruk rust zwaar op werknemers in loondienst.
Salary income is easy to track. | Looninkomen is makkelijk te volgen.
Capital income is much harder to tax. | Inkomen uit vermogen is veel moeilijker te belasten.
Stock gains are not taxed for individuals. | Koerswinsten van particulieren worden niet belast.
The 2012 capital gains tax debate shook the market. | Het debat over vermogenswinstbelasting in 2012 schudde de markt op.
It was eventually repealed. | Die werd uiteindelijk afgeschaft.
The securities transaction tax is charged on every sale. | De effectentransactiebelasting wordt bij elke verkoop geheven.
Day trading enjoys a reduced rate. | Daghandel geniet een verlaagd tarief.
The consolidated housing and land tax curbs speculation. | De gecombineerde woning- en grondbelasting remt speculatie af.
Short-term property sales face the highest rates. | Op snelle doorverkoop van vastgoed gelden de hoogste tarieven.
Tax policy is also housing policy. | Belastingbeleid is ook woonbeleid.
The government has run large tax surpluses. | De overheid heeft grote belastingoverschotten geboekt.
Should surpluses be returned to taxpayers? | Moeten overschotten worden teruggegeven aan belastingbetalers?
Cash handouts are popular but short-lived. | Geldelijke uitkeringen zijn populair maar van korte duur.
Some argue for permanent tax cuts instead. | Sommigen pleiten in plaats daarvan voor blijvende belastingverlagingen.
Others want to fund long-term care and defense. | Anderen willen langdurige zorg en defensie financieren.
Fiscal discipline matters for future generations. | Begrotingsdiscipline is belangrijk voor toekomstige generaties.
An aging society will need more revenue. | Een vergrijzende samenleving heeft meer inkomsten nodig.
Who will pay for pensions and health care? | Wie gaat de pensioenen en de zorg betalen?
The 2018 reform lowered the top rate from 45% to 40%. | De hervorming van 2018 verlaagde het toptarief van 45% naar 40%.
It also changed how dividends are taxed. | Ze veranderde ook hoe dividenden worden belast.
High earners usually choose separate taxation at 28%. | Hoge inkomens kiezen meestal voor afzonderlijke belasting tegen 28%.
Others combine dividends with income and claim a credit. | Anderen tellen dividenden op bij hun inkomen en vragen een belastingkrediet aan.
The alternative minimum tax catches some high earners. | De alternatieve minimumbelasting vangt een aantal hoge inkomens.
Taiwan's corporate tax rate is 20%. | Het Taiwanese tarief voor vennootschapsbelasting is 20%.
Undistributed earnings face an additional 5% tax. | Op niet-uitgekeerde winst wordt 5% extra belasting geheven.
The global minimum tax is reshaping incentives. | De wereldwijde minimumbelasting verandert de prikkels.
Tax havens are losing their appeal. | Belastingparadijzen verliezen hun aantrekkingskracht.
Profit shifting costs governments billions. | Winstverschuiving kost overheden miljarden.
Transfer pricing is a major audit risk. | Verrekenprijzen vormen een groot controlerisico.
Tax treaties prevent double taxation. | Belastingverdragen voorkomen dubbele belasting.
Taiwan's tax agreements help local firms abroad. | De belastingovereenkomsten van Taiwan helpen lokale bedrijven in het buitenland.
Banks now share account data across borders. | Banken delen nu rekeninggegevens over de grens.
Hiding money offshore is much harder than before. | Geld offshore verbergen is veel moeilijker dan vroeger.
Tax transparency builds public trust. | Fiscale transparantie bouwt publiek vertrouwen op.
Simple tax rules improve compliance. | Eenvoudige belastingregels verbeteren de naleving.
Complexity favors those who can afford advisors. | Complexiteit bevoordeelt wie zich adviseurs kan veroorloven.
Pre-filled returns have made filing much easier. | Vooraf ingevulde aangiften hebben aangifte doen veel makkelijker gemaakt.
Most people just confirm and they're done. | De meeste mensen bevestigen gewoon en zijn klaar.
Digital filing has transformed tax administration. | Digitale aangifte heeft de belastingadministratie veranderd.
The gig economy makes enforcement harder. | De kluseconomie maakt handhaving moeilijker.
Platforms may have to report sellers' income. | Platforms moeten mogelijk de inkomsten van verkopers melden.
Cross-border e-commerce raises new tax questions. | Grensoverschrijdende e-commerce roept nieuwe belastingvragen op.
Foreign digital platforms now pay business tax in Taiwan. | Buitenlandse digitale platforms betalen nu bedrijfsbelasting in Taiwan.
Cryptocurrency gains are a gray area for many people. | Winsten op cryptovaluta zijn voor veel mensen een grijs gebied.
Taxes shape behavior, not just revenue. | Belastingen sturen gedrag, niet alleen inkomsten.
Tobacco taxes reduce smoking. | Tabaksaccijns vermindert het roken.
A carbon fee puts a price on emissions. | Een CO2-heffing geeft uitstoot een prijs.
Green taxes can fund the energy transition. | Groene belastingen kunnen de energietransitie financieren.
Tariffs are ultimately paid by consumers. | Invoertarieven worden uiteindelijk door consumenten betaald.
Tax incidence is not always obvious. | Wie een belasting werkelijk draagt, is niet altijd duidelijk.
Sales taxes hit lower-income families harder. | Omzetbelastingen treffen gezinnen met lagere inkomens harder.
That's why basic necessities are often exempt. | Daarom zijn eerste levensbehoeften vaak vrijgesteld.
A wealth tax sounds fair but is hard to enforce. | Een vermogensbelasting klinkt eerlijk, maar is moeilijk te handhaven.
Capital can move faster than tax collectors. | Kapitaal beweegt sneller dan belastinginners.
Inequality is shaped by both taxes and transfers. | Ongelijkheid wordt bepaald door zowel belastingen als uitkeringen.
Redistribution is a political choice. | Herverdeling is een politieke keuze.
Tax incentives helped build the chip industry. | Belastingprikkels hielpen de chipindustrie op te bouwen.
Critics say incentives mainly benefit big firms. | Critici zeggen dat prikkels vooral grote bedrijven ten goede komen.
Every tax break needs a sunset clause. | Elk belastingvoordeel heeft een horizonbepaling nodig.
Bracket creep raises taxes without a vote. | Schijvenkruip verhoogt belastingen zonder stemming.
Taiwan adjusts brackets when inflation passes a threshold. | Taiwan past de schijven aan als de inflatie een drempel overschrijdt.
Basic living expenses should never be taxed. | De basiskosten van levensonderhoud zouden nooit belast moeten worden.
The ability-to-pay principle guides tax design. | Het draagkrachtbeginsel stuurt de vormgeving van belastingen.
Equal incomes should pay equal tax. | Gelijke inkomens zouden gelijke belasting moeten betalen.
Tax morale depends on trust in government. | Belastingmoraal hangt af van vertrouwen in de overheid.
People pay more willingly when they see results. | Mensen betalen bereidwilliger als ze resultaten zien.
Waste in public spending erodes that trust. | Verspilling van overheidsgeld ondermijnt dat vertrouwen.
The underground economy escapes taxation entirely. | De schaduweconomie ontsnapt volledig aan belasting.
Cash-only businesses are a classic audit target. | Bedrijven die alleen contant geld aannemen, zijn een klassiek controledoelwit.
The tax authority can freeze assets of people who won't pay. | De belastingdienst kan de bezittingen bevriezen van mensen die niet willen betalen.
Large tax debtors may be banned from leaving the country. | Grote belastingschuldenaren kan een uitreisverbod worden opgelegd.
The statute of limitations is usually five years. | De verjaringstermijn is meestal vijf jaar.
Fraud extends it to seven years. | Bij fraude wordt die verlengd tot zeven jaar.
Keep records at least that long. | Bewaar je administratie minstens zo lang.
Good tax planning starts early in the year. | Goede fiscale planning begint vroeg in het jaar.
Retirement accounts offer tax advantages. | Pensioenrekeningen bieden belastingvoordelen.
Tax-deferred growth compounds faster. | Groei met uitgestelde belasting rendeert sneller.
Know the difference between deferral and exemption. | Ken het verschil tussen uitstel en vrijstelling.
Never let taxes alone drive an investment decision. | Laat een beleggingsbeslissing nooit alleen door belastingen bepalen.
The Laffer curve is often misused in debates. | De Laffercurve wordt in debatten vaak misbruikt.
Cutting rates doesn't always raise revenue. | Tarieven verlagen levert niet altijd meer inkomsten op.
Tax reform always creates winners and losers. | Belastinghervorming levert altijd winnaars en verliezers op.
That's why reform is politically difficult. | Daarom is hervorming politiek lastig.
Lobbyists fight hard to keep their tax breaks. | Lobbyisten vechten hard om hun belastingvoordelen te behouden.
A broad base with low rates is the textbook ideal. | Een brede grondslag met lage tarieven is het schoolboekideaal.
Reality is always messier. | De werkelijkheid is altijd rommeliger.
Taxes are the price we pay for a civilized society. | Belastingen zijn de prijs die we betalen voor een beschaafde samenleving.
The question is who pays and how much. | De vraag is wie betaalt en hoeveel.
A fair tax system is one people believe in. | Een eerlijk belastingstelsel is er een waarin mensen geloven.
Tax policy reflects a society's values. | Belastingbeleid weerspiegelt de waarden van een samenleving.
Read the budget to see a government's priorities. | Lees de begroting om de prioriteiten van een regering te zien.
Every tax is ultimately paid by people. | Elke belasting wordt uiteindelijk door mensen betaald.
Understanding taxes makes you a better citizen. | Wie belastingen begrijpt, is een betere burger.
The debate over taxes will never end. | Het debat over belastingen zal nooit eindigen.
`,
});
