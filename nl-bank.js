// 荷蘭文對照（Nederlands）：銀行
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
addDutch("bank", {
  words: `
bank | de bank | De bank gaat om negen uur open.
bank account | de bankrekening | Ik wil een bankrekening openen.
money | het geld | Ik heb wat geld nodig.
cash | het contant geld | Heb je contant geld?
coin | de munt | Ik heb veel munten.
bill | het bankbiljet | Kun je een biljet van 1.000 dollar wisselen?
change | het kleingeld | Heb je kleingeld voor de bus?
ATM | de geldautomaat | Is er hier een geldautomaat in de buurt?
card | de pas | Steek je pas in de automaat.
debit card | de betaalpas | Ik betaal met mijn betaalpas.
credit card | de creditcard | Kan ik met een creditcard betalen?
PIN | de pincode | Voer je pincode in.
password | het wachtwoord | Ik ben mijn wachtwoord vergeten.
deposit | storten | Ik wil wat geld storten.
withdraw | opnemen | Ik moet 3.000 dollar opnemen.
save | sparen | Ik spaar elke maand geld.
savings | het spaargeld | Mijn spaargeld staat op de bank.
savings account | de spaarrekening | Ik heb een spaarrekening geopend.
balance | het saldo | Ik controleer even mijn saldo.
teller | de baliemedewerker | De baliemedewerker telde het geld.
counter | de balie | Ga alstublieft naar balie 3.
number ticket | het volgnummer | Neem een volgnummer en wacht.
queue | de rij | De rij is vandaag erg lang.
form | het formulier | Vul dit formulier alstublieft in.
sign | tekenen | Teken hier, alstublieft.
signature | de handtekening | Uw handtekening komt niet overeen.
ID card | de identiteitskaart | Laat me alstublieft uw identiteitskaart zien.
passport | het paspoort | Buitenlanders hebben een paspoort nodig om een rekening te openen.
passbook | het spaarboekje | Kunt u mijn spaarboekje bijwerken?
seal | het naamstempel | In Taiwan gebruiken veel mensen een naamstempel bij de bank.
account number | het rekeningnummer | Wat is je rekeningnummer?
transfer | overmaken | Ik wil geld overmaken naar mijn moeder.
fee | de kosten | Zijn er kosten aan verbonden?
free | gratis | Overboekingen zijn gratis met deze app.
interest | de rente | De bank betaalt een beetje rente.
loan | de lening | Ik heb een lening nodig voor een auto.
borrow | lenen | Ik wil wat geld lenen.
lend | uitlenen | Banken lenen geld uit aan mensen.
pay | betalen | Ik betaal mijn huur op de eerste.
payment | de betaling | Je betaling is gelukt.
salary | het salaris | Mijn salaris wordt op deze rekening gestort.
receipt | het bonnetje | Wilt u een bonnetje?
statement | het rekeningafschrift | Mijn rekeningafschrift is vandaag gekomen.
open an account | een rekening openen | Ik wil graag een rekening openen.
close an account | een rekening opheffen | Ik wil een rekening opheffen die ik niet gebruik.
branch | het filiaal | Bij welk filiaal heb je je rekening geopend?
open | open | Is de bank op zaterdag open?
closed | gesloten | De bank is vandaag gesloten.
opening hours | de openingstijden | Wat zijn uw openingstijden?
holiday | de feestdag | Op feestdagen zijn banken gesloten.
dollar | de dollar | Het kost vijftig dollar.
NT dollar | de Taiwanese dollar | Ik wil Amerikaanse dollars omwisselen in Taiwanese dollars.
currency | de valuta | Welke valuta heeft u nodig?
exchange | wisselen | Ik wil wat yen wisselen.
exchange rate | de wisselkoers | Wat is de wisselkoers vandaag?
foreign currency | de vreemde valuta | Koopt u vreemde valuta?
count | tellen | Tel het geld alstublieft.
amount | het bedrag | Schrijf hier het bedrag.
total | het totaal | Het totaal is 5.000 dollar.
rich | rijk | Je hoeft niet rijk te zijn om te sparen.
poor | arm | Slechte gewoonten kunnen je arm houden.
spend | uitgeven | Geef niet al je geld uit.
piggy bank | het spaarvarken | Mijn zoon doet munten in zijn spaarvarken.
wallet | de portemonnee | Ik heb mijn portemonnee thuis laten liggen.
lost | kwijt | Mijn pas is kwijt.
stolen | gestolen | Mijn portemonnee is gestolen.
block | blokkeren | Blokkeer alstublieft mijn pas.
new card | de nieuwe pas | Wanneer komt mijn nieuwe pas?
app | de app | Ik gebruik de bankapp elke dag.
online banking | het internetbankieren | Internetbankieren bespaart tijd.
log in | inloggen | Ik kan niet inloggen in de app.
code | de code | Voer de code uit het sms'je in.
phone number | het telefoonnummer | Werk alstublieft uw telefoonnummer bij.
address | het adres | Ik ben verhuisd, dus ik moet mijn adres wijzigen.
security guard | de bewaker | De bewaker deed de deur open.
safe | de kluis | Het geld wordt in een kluis bewaard.
help desk | de informatiebalie | Vraag het bij de informatiebalie.
customer | de klant | De bank heeft veel klanten.
staff | het personeel | Het personeel was erg vriendelijk.
wait | wachten | Wacht alstublieft op uw nummer.
next | volgende | Volgende, alstublieft!
number | het nummer | Mijn nummer is 25.
machine | de automaat | De automaat heeft mijn pas ingeslikt.
out of order | buiten werking | Deze geldautomaat is buiten werking.
slot | de gleuf | Steek de pas in de gleuf.
screen | het scherm | Volg de stappen op het scherm.
button | de knop | Druk op de groene knop.
cancel | annuleren | Druk op annuleren om te stoppen.
confirm | bevestigen | Bevestig alstublieft het bedrag.
enough | genoeg | Ik heb niet genoeg geld.
cheap | goedkoop | Dit abonnement is goedkoop.
expensive | duur | Geld naar het buitenland sturen is duur.
budget | het budget | Ik heb een budget voor deze maand gemaakt.
owe | schuldig zijn | Ik ben de bank geld schuldig.
pay back | terugbetalen | Ik betaal de lening in twee jaar terug.
red envelope | de rode envelop | Ik heb het geld uit mijn rode envelop op de bank gezet.
gold | het goud | Sommige banken verkopen goud.
bank card | de bankpas | Ik ben mijn bankpas kwijt.
bank clerk | de bankmedewerker | Mijn tante is bankmedewerker.
contactless | contactloos | Deze pas is contactloos.
tap | tikken | Tik hier gewoon met je pas.
cash back | het cashback | Deze kaart geeft twee procent cashback.
limit | de limiet | Mijn kaart heeft een lage limiet.
daily limit | de daglimiet | De geldautomaat heeft een daglimiet.
mobile payment | de mobiele betaling | In de winkel betaal ik mobiel.
`,
  phrases: `
I'd like to open an account. | Ik wil graag een rekening openen.
What do I need to open an account? | Wat heb ik nodig om een rekening te openen?
Where is the nearest ATM? | Waar is de dichtstbijzijnde geldautomaat?
I want to withdraw some cash. | Ik wil wat contant geld opnemen.
I'd like to deposit this money. | Ik wil dit geld graag storten.
How much is the fee? | Hoeveel zijn de kosten?
Can I check my balance? | Kan ik mijn saldo bekijken?
Which counter should I go to? | Naar welke balie moet ik gaan?
Can I see your ID, please? | Mag ik uw identiteitsbewijs zien?
I forgot my PIN. | Ik ben mijn pincode vergeten.
The ATM ate my card. | De geldautomaat heeft mijn pas ingeslikt.
My card doesn't work. | Mijn pas werkt niet.
I lost my debit card. | Ik ben mijn betaalpas kwijt.
Please cancel my card. | Blokkeer alstublieft mijn pas.
I want to transfer money to this account. | Ik wil geld overmaken naar deze rekening.
How long does a transfer take? | Hoe lang duurt een overboeking?
Can I change money here? | Kan ik hier geld wisselen?
I'd like to change US dollars into NT dollars. | Ik wil graag Amerikaanse dollars omwisselen in Taiwanese dollars.
What's today's exchange rate? | Wat is de wisselkoers van vandaag?
Can I have small bills, please? | Mag ik kleine biljetten, alstublieft?
Can you break this bill? | Kunt u dit biljet wisselen?
What time does the bank open? | Hoe laat gaat de bank open?
What time does the bank close? | Hoe laat gaat de bank dicht?
Is the bank open on weekends? | Is de bank in het weekend open?
The bank closes at 3:30. | De bank sluit om half vier.
I need a receipt. | Ik heb een bonnetje nodig.
Would you like a receipt? | Wilt u een bonnetje?
How much do you want to withdraw? | Hoeveel wilt u opnemen?
I'd like to withdraw 10,000 dollars. | Ik wil graag 10.000 dollar opnemen.
How would you like your cash? | In welke biljetten wilt u het?
All in thousands, please. | Allemaal in biljetten van duizend, alstublieft.
Please count it. | Telt u het alstublieft na.
Is there a fee for this? | Zijn hier kosten aan verbonden?
It's free of charge. | Het is gratis.
I want to update my passbook. | Ik wil mijn spaarboekje bijwerken.
The passbook machine is over there. | De automaat voor spaarboekjes staat daar.
Did you bring your seal? | Heeft u uw naamstempel meegenomen?
I don't have a seal. Can I sign instead? | Ik heb geen naamstempel. Mag ik in plaats daarvan tekenen?
Can you write down your account number? | Kunt u uw rekeningnummer opschrijven?
I'm a foreigner. Can I open an account? | Ik ben buitenlander. Kan ik een rekening openen?
You need your passport and your ARC. | U heeft uw paspoort en uw verblijfsvergunning nodig.
Do you have a phone number in Taiwan? | Heeft u een Taiwanees telefoonnummer?
My company pays my salary into this account. | Mijn bedrijf stort mijn salaris op deze rekening.
I want to save more money this year. | Ik wil dit jaar meer geld sparen.
How much interest do I get? | Hoeveel rente krijg ik?
The interest is very low. | De rente is erg laag.
I want to pay my credit card bill. | Ik wil mijn creditcardrekening betalen.
Can I pay my bills here? | Kan ik hier mijn rekeningen betalen?
Please enter your PIN. | Voer alstublieft uw pincode in.
Take your card and cash. | Neem uw pas en uw geld.
Don't forget your card. | Vergeet uw pas niet.
The ATM is out of cash. | De geldautomaat is leeg.
The ATM isn't working. | De geldautomaat werkt niet.
Is there another ATM nearby? | Is er nog een geldautomaat in de buurt?
Can I use a foreign card here? | Kan ik hier een buitenlandse pas gebruiken?
There's an ATM in the convenience store across the street. | Er is een geldautomaat in de buurtsuper aan de overkant.
I need some coins. | Ik heb wat munten nodig.
Can I change these coins into bills? | Kan ik deze munten omwisselen voor biljetten?
Number 25, please go to counter 4. | Nummer 25, gaat u alstublieft naar balie 4.
Sorry, the system is down. | Sorry, het systeem ligt plat.
Please come back tomorrow. | Komt u morgen alstublieft terug.
How can I help you today? | Waarmee kan ik u vandaag helpen?
I have a question about my account. | Ik heb een vraag over mijn rekening.
I want to change my address. | Ik wil mijn adres wijzigen.
I changed my phone number. | Ik heb een nieuw telefoonnummer.
I can't log in to my bank app. | Ik kan niet inloggen in mijn bankapp.
I didn't get the code. | Ik heb de code niet ontvangen.
Can you send the code again? | Kunt u de code opnieuw sturen?
I want to reset my password. | Ik wil mijn wachtwoord opnieuw instellen.
Someone stole my wallet. | Iemand heeft mijn portemonnee gestolen.
Please block my card right away. | Blokkeer mijn pas alstublieft meteen.
When will I get my new card? | Wanneer krijg ik mijn nieuwe pas?
Do you take mobile payment? | Accepteert u mobiel betalen?
I'm saving for a new phone. | Ik spaar voor een nieuwe telefoon.
I put a little money in the bank every month. | Ik zet elke maand een beetje geld op de bank.
I don't have enough money in my account. | Ik heb niet genoeg geld op mijn rekening.
My account is empty. | Mijn rekening is leeg.
Payday is on the fifth. | Betaaldag is op de vijfde.
I just got paid. | Ik ben net betaald.
I'm broke until payday. | Ik ben blut tot betaaldag.
Can you lend me 500 dollars? | Kun je me 500 dollar lenen?
I'll pay you back tomorrow. | Ik betaal je morgen terug.
I want to get a loan. | Ik wil een lening afsluiten.
I put my red envelope money in a savings account. | Ik heb het geld uit mijn rode envelop op een spaarrekening gezet.
Let's open an account for our son. | Laten we een rekening openen voor onze zoon.
Can a child open an account? | Kan een kind een rekening openen?
A parent must come with the child. | Een ouder moet met het kind meekomen.
Where do I sign? | Waar moet ik tekenen?
Is this the right form? | Is dit het juiste formulier?
Can you help me fill this out? | Kunt u me helpen dit in te vullen?
Is there an English form? | Is er een Engels formulier?
The line is too long. I'll come back later. | De rij is te lang. Ik kom later terug.
I want to send money to my family. | Ik wil geld naar mijn familie sturen.
Keep your PIN secret. | Houd je pincode geheim.
Cover the keypad when you type your PIN. | Scherm het toetsenbord af als je je pincode intoetst.
How much money is in my account? | Hoeveel geld staat er op mijn rekening?
I'd like a new passbook. | Ik wil graag een nieuw spaarboekje.
My passbook is full. | Mijn spaarboekje is vol.
Is there a bank in this mall? | Is er een bank in dit winkelcentrum?
Can I use the ATM inside? | Kan ik de geldautomaat binnen gebruiken?
Can I deposit coins at the ATM? | Kan ik munten storten bij de geldautomaat?
The bank is on the second floor. | De bank is op de tweede verdieping.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("bank", {
  words: `
checking account | de betaalrekening | In de VS betalen mensen rekeningen van een betaalrekening.
time deposit | het termijndeposito | Een termijndeposito levert meer rente op.
interest rate | de rente | De rente is 1,7 procent.
minimum balance | het minimumsaldo | Houd een minimumsaldo aan om kosten te vermijden.
annual fee | de jaarlijkse bijdrage | Deze kaart heeft geen jaarlijkse bijdrage.
mortgage | de hypotheek | We hebben een hypotheek van 30 jaar afgesloten.
down payment | de aanbetaling | We hebben vijf jaar gespaard voor de aanbetaling.
installment | de termijn | Ik heb de laptop in twaalf termijnen betaald.
monthly payment | de maandelijkse aflossing | Mijn maandelijkse aflossing is 25.000 dollar.
credit limit | de kredietlimiet | Kan ik mijn kredietlimiet verhogen?
credit score | de kredietscore | Op tijd betalen helpt je kredietscore.
credit history | de kredietgeschiedenis | Nieuwkomers hebben geen kredietgeschiedenis.
overdraft | het rood staan | Ik stond per ongeluk rood.
overdue | achterstallig | Uw betaling is achterstallig.
late fee | de boete wegens te late betaling | Ik betaalde een boete omdat ik het vergeten was.
minimum payment | de minimale aflossing | Alleen de minimale aflossing betalen kost je meer.
due date | de vervaldatum | De vervaldatum is de 15e.
wire transfer | de bankoverschrijving | Ik heb geld overgemaakt naar Japan.
remittance | de geldovermaking | Overmakingen uit het buitenland duren een paar dagen.
SWIFT code | de SWIFT-code | Voor internationale overboekingen heb je de SWIFT-code nodig.
bank code | de bankcode | Voer de bankcode en het rekeningnummer in.
recipient | de ontvanger | Controleer de naam van de ontvanger voordat je verstuurt.
handling fee | de administratiekosten | De administratiekosten zijn 30 dollar.
service charge | de servicekosten | Voor papieren afschriften worden servicekosten gerekend.
e-statement | het digitale afschrift | Stap over op digitale afschriften om papier te besparen.
direct debit | de automatische incasso | Mijn telefoonrekening wordt automatisch geïncasseerd.
automatic payment | de automatische betaling | Stel automatische betaling in zodat je nooit een rekening mist.
standing order | de periodieke overboeking | Ik heb een periodieke overboeking voor mijn huur.
transaction | de transactie | Ik herken deze transactie niet.
pending | in behandeling | De betaling is nog in behandeling.
refund | de terugbetaling | De terugbetaling verschijnt binnen vijf dagen.
dispute | betwisten | Ik wil deze afschrijving betwisten.
charge | de afschrijving | Er staat een afschrijving die ik niet heb gedaan.
unauthorized | ongeautoriseerd | Ik zie een ongeautoriseerde betaling.
fraud | de fraude | Bel meteen de bank als je fraude vermoedt.
scam | de oplichting | Het was telefonische oplichting.
phishing | de phishing | Die e-mail is een phishingpoging.
one-time password | de eenmalige code | Deel je eenmalige code nooit.
verify | verifiëren | We moeten uw identiteit verifiëren.
identity | de identiteit | Neem alstublieft een identiteitsbewijs mee.
proof of address | het adresbewijs | Een energierekening geldt als adresbewijs.
Alien Resident Certificate | de verblijfsvergunning | Buitenlanders hebben een verblijfsvergunning nodig om een rekening te openen.
joint account | de gezamenlijke rekening | Mijn vrouw en ik hebben een gezamenlijke rekening.
account holder | de rekeninghouder | Alleen de rekeninghouder kan hem opheffen.
dormant account | de slapende rekening | Mijn oude rekening is een slapende rekening geworden.
digital bank | de digitale bank | Digitale banken hebben geen filialen.
mobile banking | het mobiel bankieren | Met mobiel bankieren betaal ik rekeningen in de bus.
QR code payment | de betaling met QR-code | Veel nachtmarkten accepteren betaling met een QR-code.
e-wallet | de digitale portemonnee | Ik heb wat geld in mijn digitale portemonnee.
top up | opwaarderen | Ik moet mijn kaart opwaarderen.
cash advance | het contante voorschot | Een contant voorschot op een creditcard is erg duur.
revolving credit | het doorlopend krediet | Doorlopend krediet kan je in de schulden laten belanden.
debt | de schuld | Ik wil uit de schulden komen.
borrower | de lener | De lener moet op tijd betalen.
lender | de kredietverstrekker | De kredietverstrekker controleerde mijn inkomen.
personal loan | de persoonlijke lening | Hij sloot een persoonlijke lening af om zijn bruiloft te betalen.
car loan | de autolening | Mijn autolening loopt volgend jaar af.
student loan | de studielening | Ik ben mijn studielening nog aan het aflossen.
pay off | aflossen | Het kostte me drie jaar om mijn auto af te lossen.
principal | de hoofdsom | Een deel van elke betaling gaat naar de hoofdsom.
loan term | de looptijd | De looptijd van de lening is zeven jaar.
fixed rate | de vaste rente | Ik heb gekozen voor een vaste rente.
variable rate | de variabele rente | Een variabele rente kan stijgen.
grace period | de aflossingsvrije periode | De hypotheek heeft een aflossingsvrije periode van twee jaar.
collateral | het onderpand | Het huis is het onderpand voor de lening.
guarantor | de borg | Mijn vader stond borg voor mij.
apply | aanvragen | Ik wil een creditcard aanvragen.
application | de aanvraag | Uw aanvraag is goedgekeurd.
approve | goedkeuren | De bank keurt de lening binnen een week goed.
reject | afwijzen | Ze kunnen je aanvraag afwijzen.
income | het inkomen | Je hebt een inkomensbewijs nodig.
pay slip | de loonstrook | Neem je laatste drie loonstroken mee.
financial advisor | de financieel adviseur | Mijn financieel adviseur raadde een fonds aan.
wealth management | het vermogensbeheer | De bank heeft een team voor vermogensbeheer.
fund | het fonds | Dit fonds belegt in Azië.
insurance | de verzekering | De baliemedewerker probeerde me een verzekering te verkopen.
foreign currency account | de vreemde-valutarekening | Ik bewaar Amerikaanse dollars op een vreemde-valutarekening.
buying rate | de aankoopkoers | De aankoopkoers van de bank is lager.
selling rate | de verkoopkoers | Controleer de verkoopkoers voordat je yen koopt.
spread | de spread; het koersverschil | Het koersverschil bij contant wisselen is groot.
traveler's check | de reischeque | Bijna niemand gebruikt nog reischeques.
check | de cheque | Ik kreeg een cheque van mijn bedrijf.
cash a check | een cheque verzilveren | Kan ik hier een cheque verzilveren?
bounce | ongedekt zijn | Zijn cheque was ongedekt.
safe deposit box | de kluis | Ik bewaar mijn goud in een bankkluis.
vault | de kluisruimte | Het geld ligt opgesloten in de kluisruimte.
appointment | de afspraak | Maak een afspraak voor een hypotheek.
customer service | de klantenservice | Ik heb de klantenservice gebeld over mijn pas.
hotline | de hulplijn | De hulplijn is 24 uur per dag bereikbaar.
report a lost card | een verloren pas melden | Bel nu om een verloren pas te melden.
replacement card | de vervangende pas | Een vervangende pas kost 100 dollar.
expiry date | de vervaldatum | Controleer de vervaldatum op je pas.
activate | activeren | Activeer je pas voordat je hem gebruikt.
reward points | de spaarpunten | Ik heb mijn vlucht met spaarpunten betaald.
bank holiday | de officiële feestdag | Maandag is in het VK een officiële feestdag.
business day | de werkdag | De overboeking duurt twee werkdagen.
cutoff time | het uiterste tijdstip | Het uiterste tijdstip voor overboekingen op dezelfde dag is 15.30 uur.
deposit slip | het stortingsformulier | Vul eerst een stortingsformulier in.
withdrawal slip | het opnameformulier | Teken het opnameformulier, alstublieft.
cash machine | de geldautomaat | De geldautomaat is om de hoek.
cardless withdrawal | het opnemen zonder pas | Opnemen zonder pas werkt met de app.
cross-bank | bij een andere bank | Opnemen bij een andere bank kost vijf dollar.
emergency fund | de noodbuffer | Houd zes maanden aan uitgaven aan als noodbuffer.
compound interest | de rente op rente | Rente op rente laat je spaargeld in de loop der tijd groeien.
save up | sparen voor | Ik wil sparen voor een reis naar Japan.
frozen | bevroren | Mijn rekening is bevroren.
`,
  phrases: `
I'd like to open a time deposit. | Ik wil graag een termijndeposito openen.
What's the interest rate for a one-year time deposit? | Wat is de rente op een termijndeposito van een jaar?
Can I break the time deposit early? | Kan ik het termijndeposito vervroegd opzeggen?
You'll lose some of the interest if you break it early. | Als u het vervroegd opzegt, verliest u een deel van de rente.
Is there a minimum balance? | Is er een minimumsaldo?
There's a monthly fee if your balance falls below 10,000. | Als uw saldo onder de 10.000 komt, betaalt u maandelijkse kosten.
I'd like to apply for a credit card. | Ik wil graag een creditcard aanvragen.
Does this card have an annual fee? | Heeft deze kaart een jaarlijkse bijdrage?
The annual fee is waived if you use it six times a year. | De jaarlijkse bijdrage vervalt als u hem zes keer per jaar gebruikt.
What's my credit limit? | Wat is mijn kredietlimiet?
Can I raise my credit limit temporarily? | Kan ik mijn kredietlimiet tijdelijk verhogen?
Will my card work overseas? | Werkt mijn kaart in het buitenland?
There's a 1.5% foreign transaction fee. | Er zijn kosten van 1,5% voor buitenlandse transacties.
I don't recognize this charge. | Ik herken deze afschrijving niet.
I think my card has been skimmed. | Ik denk dat mijn pas is geskimd.
I'd like to dispute a transaction. | Ik wil een transactie betwisten.
We'll freeze the card and send you a new one. | We blokkeren de kaart en sturen u een nieuwe.
The refund should appear within seven business days. | De terugbetaling zou binnen zeven werkdagen zichtbaar moeten zijn.
I paid twice by mistake. | Ik heb per ongeluk twee keer betaald.
Can I split this into installments? | Kan ik dit in termijnen betalen?
Is it interest-free? | Is het renteloos?
Twelve installments with zero interest. | Twaalf termijnen zonder rente.
I'll pay the full amount this month. | Ik betaal deze maand het volledige bedrag.
Never pay only the minimum. | Betaal nooit alleen het minimum.
I missed the due date. | Ik heb de vervaldatum gemist.
Can you waive the late fee? | Kunt u de boete wegens te late betaling kwijtschelden?
Set up auto-pay so you don't forget. | Stel automatisch betalen in zodat je het niet vergeet.
I'd like to send a wire transfer to the US. | Ik wil graag geld overmaken naar de VS.
What information do you need for an international transfer? | Welke gegevens heeft u nodig voor een internationale overboeking?
I need the recipient's name, bank, account number and SWIFT code. | Ik heb de naam van de ontvanger nodig, de bank, het rekeningnummer en de SWIFT-code.
What's the purpose of this remittance? | Wat is het doel van deze overmaking?
It's for my daughter's tuition. | Het is voor het collegegeld van mijn dochter.
The money hasn't arrived yet. | Het geld is nog niet aangekomen.
Can you trace the transfer? | Kunt u de overboeking nagaan?
The intermediary bank took a fee. | De tussenliggende bank heeft kosten ingehouden.
Transfers after 3:30 will be processed the next business day. | Overboekingen na half vier worden de volgende werkdag verwerkt.
I sent money to the wrong account. | Ik heb geld naar de verkeerde rekening gestuurd.
Can you reverse it? | Kunt u het terugdraaien?
We need the other bank's consent to return the money. | We hebben toestemming van de andere bank nodig om het geld terug te storten.
I want to buy some Japanese yen. | Ik wil wat Japanse yen kopen.
The rate is better if you buy online. | De koers is beter als je online koopt.
You can pick up the cash at the airport branch. | U kunt het geld ophalen bij het filiaal op het vliegveld.
The yen is cheap right now. | De yen is nu goedkoop.
I'd like to open a US dollar account. | Ik wil graag een rekening in Amerikaanse dollars openen.
We're thinking about buying an apartment. | We denken erover een appartement te kopen.
How much can we borrow? | Hoeveel kunnen we lenen?
Usually up to 80 percent of the price. | Meestal tot 80 procent van de prijs.
How much is the down payment? | Hoe hoog is de aanbetaling?
Is the mortgage rate fixed or variable? | Is de hypotheekrente vast of variabel?
Most mortgages in Taiwan have a variable rate. | De meeste hypotheken in Taiwan hebben een variabele rente.
Can I get a grace period? | Kan ik een aflossingsvrije periode krijgen?
During the grace period, you only pay interest. | Tijdens de aflossingsvrije periode betaalt u alleen rente.
What documents do I need for a loan? | Welke documenten heb ik nodig voor een lening?
Please bring your tax return and pay slips. | Neem alstublieft uw belastingaangifte en loonstroken mee.
How long will the approval take? | Hoe lang duurt de goedkeuring?
Your loan has been approved. | Uw lening is goedgekeurd.
Unfortunately, your application was declined. | Helaas is uw aanvraag afgewezen.
Could you tell me why? | Kunt u me vertellen waarom?
I want to pay off my loan early. | Ik wil mijn lening vervroegd aflossen.
Is there a penalty for paying early? | Is er een boete voor vervroegd aflossen?
I'd like to make an appointment with a loan officer. | Ik wil graag een afspraak maken met een kredietadviseur.
My account has been frozen. Why? | Mijn rekening is bevroren. Waarom?
Your account was flagged as a possible scam account. | Uw rekening is gemarkeerd als mogelijke fraudeurrekening.
I got a text saying my account is locked. | Ik kreeg een sms dat mijn rekening geblokkeerd is.
Banks never ask for your password by phone. | Banken vragen nooit telefonisch om je wachtwoord.
Don't click links in text messages. | Klik niet op links in sms'jes.
Hang up and call 165. | Hang op en bel 165.
Someone asked me to go to an ATM to cancel an installment plan. | Iemand vroeg me naar een geldautomaat te gaan om een betalingsregeling te annuleren.
That's a classic scam. | Dat is een klassieke oplichtingstruc.
The teller stopped me from sending money to a scammer. | De baliemedewerker hield me tegen toen ik geld naar een oplichter wilde sturen.
May I ask what this withdrawal is for? | Mag ik vragen waarvoor deze opname is?
For large cash withdrawals, we need to ask a few questions. | Bij grote contante opnames moeten we een paar vragen stellen.
Please call ahead for withdrawals over 500,000 dollars. | Bel alstublieft vooraf voor opnames boven 500.000 dollar.
I'd like to switch to e-statements. | Ik wil graag overstappen op digitale afschriften.
Can I get a statement for the last three months? | Kan ik een afschrift van de afgelopen drie maanden krijgen?
I need a bank reference letter for my visa. | Ik heb een bankverklaring nodig voor mijn visum.
Can you issue a proof of deposit in English? | Kunt u een saldoverklaring in het Engels afgeven?
I'd like to set up a standing order for my rent. | Ik wil graag een periodieke overboeking instellen voor mijn huur.
I want to add a payee in the app. | Ik wil een begunstigde toevoegen in de app.
The daily limit for transfers to new accounts is 50,000. | De daglimiet voor overboekingen naar nieuwe rekeningen is 50.000.
Can I raise my transfer limit? | Kan ik mijn overboekingslimiet verhogen?
I'd like to withdraw cash without my card. | Ik wil graag geld opnemen zonder pas.
Using another bank's ATM costs a small fee. | Een geldautomaat van een andere bank gebruiken kost een klein bedrag.
My financial advisor keeps pushing insurance products. | Mijn financieel adviseur blijft verzekeringsproducten aanprijzen.
I'm not interested in that fund, thanks. | Ik heb geen interesse in dat fonds, dank u.
What are the fees on this fund? | Wat zijn de kosten van dit fonds?
Can I take the brochure home and think about it? | Mag ik de brochure meenemen en erover nadenken?
I'd like to close my account. | Ik wil graag mijn rekening opheffen.
Why do you want to close it? | Waarom wilt u hem opheffen?
I'm moving back to my country. | Ik verhuis terug naar mijn land.
My account has been dormant for years. | Mijn rekening is al jaren slapend.
Can my wife access my account? | Kan mijn vrouw bij mijn rekening?
Only if it's a joint account. | Alleen als het een gezamenlijke rekening is.
I'd like to rent a safe deposit box. | Ik wil graag een bankkluis huren.
Do you have any boxes available? | Heeft u nog kluizen beschikbaar?
My card expires next month. | Mijn pas verloopt volgende maand.
How do I activate my new card? | Hoe activeer ik mijn nieuwe pas?
I want to redeem my reward points. | Ik wil mijn spaarpunten inwisselen.
Which card gives the best cash back? | Welke kaart geeft de beste cashback?
I'd rather use a debit card so I don't overspend. | Ik gebruik liever een betaalpas zodat ik niet te veel uitgeef.
My credit score went up after I paid off my card. | Mijn kredietscore ging omhoog nadat ik mijn kaart had afgelost.
As a foreigner, it's hard to get a credit card at first. | Als buitenlander is het in het begin moeilijk een creditcard te krijgen.
Start with a secured card to build credit. | Begin met een kaart met onderpand om krediet op te bouwen.
I'm putting aside 20 percent of my salary. | Ik zet 20 procent van mijn salaris opzij.
How many months of expenses should I keep in savings? | Hoeveel maanden aan uitgaven moet ik als spaargeld aanhouden?
I keep my emergency fund in a high-interest account. | Ik houd mijn noodbuffer op een rekening met hoge rente.
Digital banks often offer higher rates on savings. | Digitale banken bieden vaak een hogere spaarrente.
Your transfer is still being processed. | Uw overboeking wordt nog verwerkt.
The money should arrive in two to three business days. | Het geld zou binnen twee tot drie werkdagen moeten aankomen.
`,
});

// ---------- 高級 Advanced ----------
addDutch("bank", {
  words: `
central bank | de centrale bank | De centrale bank verhoogde de rente met een kwart procentpunt.
monetary policy | het monetair beleid | Monetair beleid beïnvloedt de hypotheekrente.
inflation | de inflatie | Inflatie vreet aan je spaargeld.
real interest rate | de reële rente | Bij 3% inflatie is de reële rente negatief.
rate hike | de renteverhoging | Nog een renteverhoging zou leners schaden.
rate cut | de renteverlaging | De markten verwachten in juni een renteverlaging.
basis point | het basispunt | De rente steeg met 25 basispunten.
liquidity | de liquiditeit | De bank heeft ruim voldoende liquiditeit.
bank run | de bankrun | Geruchten op internet leidden tot een bankrun.
deposit insurance | het depositogarantiestelsel | Het depositogarantiestelsel dekt tot drie miljoen dollar.
solvency | de solvabiliteit | Toezichthouders twijfelden aan de solvabiliteit van de bank.
insolvent | insolvent | De kredietverstrekker werd insolvent.
bailout | de reddingsoperatie | De belastingbetaler betaalde voor de reddingsoperatie.
capital requirement | de kapitaaleis | Strengere kapitaaleisen maken banken veiliger.
regulator | de toezichthouder | De toezichthouder legde de bank een boete op.
Financial Supervisory Commission | de Financiële Toezichtcommissie | De Financiële Toezichtcommissie houdt toezicht op de banken in Taiwan.
compliance | de compliance | Ze werkt bij compliance bij een grote bank.
money laundering | het witwassen | Banken moeten vermoedelijk witwassen melden.
anti-money laundering | de witwasbestrijding | Door de regels tegen witwassen duurt een rekening openen langer.
KYC | het klantonderzoek | De bank vroeg om meer documenten voor het klantonderzoek.
due diligence | het boekenonderzoek; het grondig onderzoek | De bank deed grondig onderzoek naar het bedrijf.
source of funds | de herkomst van het geld | Licht alstublieft de herkomst van het geld voor deze storting toe.
suspicious transaction | de verdachte transactie | De baliemedewerker markeerde een verdachte transactie.
money mule | de geldezel | Leen je rekening aan niemand uit; je zou een geldezel kunnen worden.
shell company | de brievenbusfirma | Het geld liep via een brievenbusfirma.
offshore account | de offshorerekening | Hij verborg geld op een offshorerekening.
sanctions | de sancties | De bank kreeg een boete voor het overtreden van sancties.
creditworthiness | de kredietwaardigheid | Ze beoordelen je kredietwaardigheid voordat ze geld lenen.
debt-to-income ratio | de schuld-inkomenverhouding | Je schuld-inkomenverhouding is te hoog.
loan-to-value ratio | de loan-to-value-ratio | De loan-to-value-ratio is begrensd op 80 procent.
underwriting | de kredietbeoordeling | De kredietbeoordeling duurde drie weken.
appraisal | de taxatie | De taxatie viel lager uit dan de prijs.
refinance | herfinancieren | We hebben geherfinancierd om een lagere rente te krijgen.
prepayment penalty | de boeterente | Controleer of er boeterente is voordat je vervroegd aflost.
amortization | de aflossing | Het aflossingsschema toont elke betaling.
default | in gebreke blijven | Als je in gebreke blijft, kan de bank het huis afnemen.
foreclosure | de executieverkoop | Het huis werd executoriaal verkocht.
bad debt | de oninbare vordering | De bank schreef de oninbare vordering af.
non-performing loan | de probleemlening | Het aantal probleemleningen steeg vorig jaar.
write off | afschrijven | Ze moesten miljoenen afschrijven.
debt collector | de incassomedewerker | Een incassobureau bleef hem bellen.
debt consolidation | de schuldconsolidatie | Door schuldconsolidatie werd haar maandbedrag lager.
bankruptcy | het faillissement | Hij vroeg zijn faillissement aan.
net interest margin | de netto rentemarge | Een hogere rente vergroot de netto rentemarge.
retail banking | het particulier bankieren | Particulier bankieren bedient gewone klanten.
investment banking | het zakenbankieren | Zakenbankieren regelt fusies en beursgangen.
private banking | het private banking | Private banking is voor zeer vermogende klanten.
high-net-worth | vermogend | Vermogende klanten krijgen een persoonlijke bankier.
relationship manager | de relatiebeheerder | Mijn relatiebeheerder belt me elk kwartaal.
fintech | de fintech | Fintech-apps veranderen hoe we betalen.
open banking | het open bankieren | Met open bankieren kunnen apps met jouw toestemming je rekeninggegevens zien.
cross-border payment | de grensoverschrijdende betaling | Grensoverschrijdende betalingen worden sneller.
correspondent bank | de correspondentbank | De overboeking ging via een correspondentbank.
intermediary fee | de tussenbankkosten | Er werden tussenbankkosten van mijn overboeking ingehouden.
IBAN | het IBAN | Europese banken vragen om een IBAN.
letter of credit | het remboursakkreditief | De exporteur vroeg om een remboursakkreditief.
trade finance | de handelsfinanciering | Taiwanese exporteurs zijn afhankelijk van handelsfinanciering.
hedge | afdekken | Het bedrijf dekt zijn valutarisico af.
currency risk | het valutarisico | Amerikaanse dollars aanhouden brengt valutarisico met zich mee.
depreciate | in waarde dalen | De yen daalde sterk in waarde.
appreciate | in waarde stijgen | De Taiwanese dollar steeg in waarde ten opzichte van de Amerikaanse dollar.
structured product | het gestructureerd product | Gestructureerde producten kunnen moeilijk te begrijpen zijn.
mis-selling | de misleidende verkoop | De bank kreeg een boete voor misleidende verkoop.
risk tolerance | de risicobereidheid | De adviseur vroeg naar mijn risicobereidheid.
suitability | de geschiktheid | Voordat je een fonds koopt, is een geschiktheidstest verplicht.
fiduciary duty | de zorgplicht | Adviseurs hebben een zorgplicht tegenover hun klanten.
trust account | de derdenrekening | Het geld staat op een derdenrekening.
escrow | de geblokkeerde rekening; de escrow | De aanbetaling staat op een geblokkeerde rekening tot de overdracht.
power of attorney | de volmacht | Mijn zoon heeft een volmacht over mijn rekeningen.
beneficiary | de begunstigde | Wijs een begunstigde aan voor deze rekening.
inheritance | de erfenis | Banken bevriezen rekeningen tot de erfenis is afgehandeld.
estate | de nalatenschap | De nalatenschap werd verdeeld onder drie kinderen.
negative interest rate | de negatieve rente | Bij een negatieve rente betaal je om geld op de bank te houden.
quantitative easing | de kwantitatieve versoepeling | Kwantitatieve versoepeling drukte de langetermijnrente.
reserve requirement | de reserveverplichting | De centrale bank verhoogde de reserveverplichting.
interbank rate | de interbancaire rente | De interbancaire rente schoot 's nachts omhoog.
yield | het rendement | De obligatierendementen stegen na de aankondiging.
stress test | de stresstest | Elke grote bank doorstond de stresstest.
systemic risk | het systeemrisico | Het omvallen van één bank kan systeemrisico veroorzaken.
too big to fail | te groot om te falen | Sommige banken worden gezien als te groot om te falen.
moral hazard | het moreel risico | Reddingsoperaties veroorzaken moreel risico.
contagion | de besmetting | Toezichthouders grepen snel in om besmetting te voorkomen.
bank failure | het bankfaillissement | Het was het grootste bankfaillissement sinds 2008.
asset | het actief | Leningen zijn activa voor een bank.
liability | de verplichting; het passief | Een deposito is een verplichting voor een bank.
balance sheet | de balans | De balans van de bank ziet er sterk uit.
provision | de voorziening | De bank legde een voorziening aan voor slechte leningen.
credit rating | de kredietbeoordeling | De kredietbeoordeling van de bank werd verlaagd.
downgrade | de verlaging | Een verlaging verhoogt de financieringskosten.
syndicated loan | de gesyndiceerde lening | Tien banken namen deel aan de gesyndiceerde lening.
credit line | de kredietlijn | Het bedrijf deed een beroep op zijn kredietlijn.
working capital | het werkkapitaal | Kleine bedrijven hebben leningen nodig voor werkkapitaal.
SME loan | de mkb-lening | De overheid staat garant voor een deel van elke mkb-lening.
credit guarantee | de kredietgarantie | Een kredietgarantie hielp de start-up aan een lening.
microloan | het microkrediet | Een microkrediet hielp haar een eetkraam te openen.
predatory lending | de woekerkredietverlening | Woekerkredietverlening richt zich op mensen in nood.
loan shark | de woekeraar | Leen nooit van een woekeraar.
usury | de woeker | 60% rente rekenen is woeker.
annual percentage rate | het jaarlijks kostenpercentage | Vergelijk het jaarlijks kostenpercentage, niet alleen het maandbedrag.
fine print | de kleine lettertjes | Lees de kleine lettertjes voordat je tekent.
hidden fees | de verborgen kosten | Pas op voor verborgen kosten.
cashless society | de kasloze samenleving | Gaat Taiwan richting een kasloze samenleving?
digital currency | de digitale munt | Verschillende landen testen een digitale munt van de centrale bank.
two-factor authentication | de tweestapsverificatie | Zet tweestapsverificatie aan voor je bankapp.
account takeover | de accountovername | Fraude met accountovername neemt toe.
chargeback | de terugboeking | Ik heb een terugboeking aangevraagd bij mijn kaartuitgever.
card issuer | de kaartuitgever | Bel je kaartuitgever als je naar het buitenland reist.
`,
  phrases: `
The central bank surprised markets with a rate hike. | De centrale bank verraste de markten met een renteverhoging.
Higher rates are good for savers but bad for borrowers. | Een hogere rente is goed voor spaarders maar slecht voor leners.
With inflation at 3%, cash in the bank is losing value. | Bij een inflatie van 3% verliest geld op de bank aan waarde.
My mortgage payment jumped after the last hike. | Mijn hypotheeklasten schoten omhoog na de laatste renteverhoging.
Should I lock in a fixed rate now? | Moet ik nu een vaste rente vastleggen?
It depends on where you think rates are heading. | Dat hangt ervan af welke kant je denkt dat de rente op gaat.
Taiwan's central bank tightened rules on mortgages for second homes. | De Taiwanese centrale bank verscherpte de regels voor hypotheken op tweede woningen.
The loan-to-value cap for a second home is lower. | De maximale loan-to-value voor een tweede woning is lager.
Banks are rationing mortgage lending this quarter. | Banken rantsoeneren dit kwartaal hun hypotheekverstrekking.
There's a queue for mortgage approvals. | Er is een wachtrij voor hypotheekgoedkeuringen.
Your debt-to-income ratio is above our limit. | Uw schuld-inkomenverhouding ligt boven onze grens.
The appraisal came in below the purchase price. | De taxatie viel lager uit dan de koopprijs.
So you'll need to cover the gap yourself. | Dus u moet het verschil zelf bijleggen.
Refinancing could save you 200,000 over the life of the loan. | Herfinancieren kan u over de looptijd van de lening 200.000 besparen.
Factor in the prepayment penalty and appraisal fee before you switch. | Houd rekening met de boeterente en taxatiekosten voordat je overstapt.
Read the fine print on that zero-interest offer. | Lees de kleine lettertjes van dat renteloze aanbod.
The zero-interest deal comes with a hefty handling fee. | Bij de renteloze deal horen forse administratiekosten.
Compare the APR, not the advertised rate. | Vergelijk het jaarlijks kostenpercentage, niet de geadverteerde rente.
Revolving interest on credit cards can reach 15 percent. | De rente op doorlopend krediet bij creditcards kan oplopen tot 15 procent.
He fell behind on payments and the debt snowballed. | Hij raakte achter met betalen en de schuld groeide als een sneeuwbal.
She's negotiating a repayment plan with the bank. | Ze onderhandelt met de bank over een aflossingsregeling.
Debt negotiation can lower your interest and stretch out the term. | Schuldonderhandeling kan je rente verlagen en de looptijd verlengen.
It will hurt your credit for years. | Het schaadt je kredietwaardigheid jarenlang.
If the borrower defaults, the guarantor is on the hook. | Als de lener in gebreke blijft, draait de borg ervoor op.
Never act as a guarantor for someone you don't fully trust. | Sta nooit borg voor iemand die je niet volledig vertrouwt.
Non-performing loans are still low in Taiwan. | Het aantal probleemleningen is in Taiwan nog laag.
Several regional banks collapsed after a run on deposits. | Verschillende regionale banken gingen onderuit na een bankrun.
Depositors pulled billions out in a single day. | Spaarders haalden op één dag miljarden weg.
Social media made the bank run faster than ever. | Door sociale media verliep de bankrun sneller dan ooit.
The government stepped in to guarantee all deposits. | De overheid greep in en stond garant voor alle deposito's.
In Taiwan, deposits are insured up to three million dollars per bank. | In Taiwan zijn deposito's verzekerd tot drie miljoen dollar per bank.
Spread your money across banks if you have more than that. | Spreid je geld over meerdere banken als je meer hebt.
Bailouts reward risky behavior. | Reddingsoperaties belonen riskant gedrag.
Regulators want banks to hold more capital. | Toezichthouders willen dat banken meer kapitaal aanhouden.
The bank was fined for weak anti-money laundering controls. | De bank kreeg een boete voor zwakke controles op witwassen.
We're required to ask about the source of these funds. | We zijn verplicht te vragen naar de herkomst van dit geld.
Could you provide documents showing where this money came from? | Kunt u documenten overleggen waaruit blijkt waar dit geld vandaan komt?
It's from the sale of my apartment. | Het komt van de verkoop van mijn appartement.
Opening an account as a foreigner involves a lot of paperwork. | Als buitenlander een rekening openen brengt veel papierwerk met zich mee.
Banks have become stricter because of scam accounts. | Banken zijn strenger geworden vanwege fraudeursrekeningen.
Selling or renting your account to anyone is a crime. | Je rekening aan iemand verkopen of verhuren is een misdrijf.
He was charged as a money mule after lending his bank card. | Hij werd als geldezel aangeklaagd nadat hij zijn bankpas had uitgeleend.
Scammers often pose as bank staff or police. | Oplichters doen zich vaak voor als bankmedewerkers of politie.
Banks in Taiwan now check on elderly customers making large withdrawals. | Banken in Taiwan controleren nu oudere klanten die grote bedragen opnemen.
The teller's questions may feel nosy, but they stop a lot of fraud. | De vragen van de baliemedewerker voelen misschien bemoeizuchtig, maar ze voorkomen veel fraude.
Turn on two-factor authentication and transaction alerts. | Zet tweestapsverificatie en transactiemeldingen aan.
I got a login alert from a device I don't recognize. | Ik kreeg een inlogmelding van een apparaat dat ik niet ken.
Freeze the account first, then change all your passwords. | Bevries eerst de rekening en wijzig dan al je wachtwoorden.
The merchant refused to refund me, so I filed a chargeback. | De verkoper weigerde mijn geld terug te geven, dus ik vroeg een terugboeking aan.
Keep all receipts and messages as evidence. | Bewaar alle bonnetjes en berichten als bewijs.
The NT dollar has strengthened against the US dollar. | De Taiwanese dollar is sterker geworden ten opzichte van de Amerikaanse dollar.
A stronger NT dollar hurts exporters. | Een sterkere Taiwanese dollar schaadt exporteurs.
Exporters hedge with forward contracts. | Exporteurs dekken zich in met termijncontracten.
Holding US dollar deposits for the interest means taking on currency risk. | Deposito's in Amerikaanse dollars aanhouden voor de rente betekent valutarisico nemen.
A high rate means nothing if the currency drops 5 percent. | Een hoge rente betekent niets als de valuta 5 procent daalt.
Buy foreign currency in stages instead of all at once. | Koop vreemde valuta in stappen in plaats van in één keer.
International transfers still take days and pass through several banks. | Internationale overboekingen duren nog steeds dagen en gaan via meerdere banken.
Each intermediary bank takes a cut. | Elke tussenliggende bank houdt een deel in.
Ask the sender to choose OUR so the recipient pays no fees. | Vraag de afzender voor OUR te kiezen, zodat de ontvanger geen kosten betaalt.
Fintech apps often offer better exchange rates than traditional banks. | Fintech-apps bieden vaak betere wisselkoersen dan traditionele banken.
Are digital banks as safe as traditional ones? | Zijn digitale banken net zo veilig als traditionele?
They're licensed and covered by deposit insurance too. | Ze hebben een vergunning en vallen ook onder het depositogarantiestelsel.
Branch visits are falling as more people bank on their phones. | Bezoeken aan filialen nemen af nu meer mensen via hun telefoon bankieren.
Older customers still prefer to talk to a teller. | Oudere klanten praten nog steeds liever met een baliemedewerker.
Is Taiwan ready to go cashless? | Is Taiwan klaar om kasloos te worden?
Night markets and temples still run mostly on cash. | Nachtmarkten en tempels draaien nog grotendeels op contant geld.
A central bank digital currency could change how we pay. | Een digitale munt van de centrale bank kan veranderen hoe we betalen.
Privacy is the biggest concern with a digital currency. | Privacy is de grootste zorg bij een digitale munt.
The advisor recommended a structured product I didn't understand. | De adviseur raadde een gestructureerd product aan dat ik niet begreep.
If you can't explain it, don't buy it. | Als je het niet kunt uitleggen, koop het dan niet.
What happens to my principal if the market falls? | Wat gebeurt er met mijn inleg als de markt daalt?
This product is not principal-protected. | Bij dit product is je inleg niet beschermd.
Many retirees lost money on products that were mis-sold to them. | Veel gepensioneerden verloren geld op producten die hun misleidend waren verkocht.
The bank has to assess your risk tolerance first. | De bank moet eerst je risicobereidheid beoordelen.
Who earns the commission on this product? | Wie verdient de provisie op dit product?
Ask whether your advisor is paid by commission or by fee. | Vraag of je adviseur via provisie of via een vast honorarium wordt betaald.
We set up a trust to manage my mother's money. | We hebben een trust opgezet om het geld van mijn moeder te beheren.
A trust protects older people from scams and family disputes. | Een trust beschermt ouderen tegen oplichting en familieruzies.
After he passed away, the bank froze his accounts. | Na zijn overlijden bevroor de bank zijn rekeningen.
The heirs must agree before the money can be released. | De erfgenamen moeten instemmen voordat het geld kan worden vrijgegeven.
You'll need a power of attorney to act on his behalf. | Je hebt een volmacht nodig om namens hem te handelen.
Small businesses struggle to get loans without collateral. | Kleine bedrijven krijgen moeilijk leningen zonder onderpand.
The credit guarantee fund covers up to 80 percent of the loan. | Het kredietgarantiefonds dekt tot 80 procent van de lening.
We drew down our credit line to pay suppliers. | We deden een beroep op onze kredietlijn om leveranciers te betalen.
The bank called in the loan when sales dropped. | De bank zegde de lening op toen de omzet daalde.
Banks lend you an umbrella when it's sunny and take it back when it rains. | Banken lenen je een paraplu als de zon schijnt en nemen hem terug als het regent.
Ten banks formed a syndicate to finance the new fab. | Tien banken vormden een syndicaat om de nieuwe chipfabriek te financieren.
Banks earn most of their profit from the gap between lending and deposit rates. | Banken verdienen het grootste deel van hun winst aan het verschil tussen leen- en spaarrente.
Rate cuts squeeze banks' margins. | Renteverlagingen drukken de marges van banken.
The bank set aside more provisions for bad loans. | De bank legde meer voorzieningen aan voor slechte leningen.
Is your bank too big to fail, or just too big? | Is je bank te groot om te falen, of gewoon te groot?
Never borrow from loan sharks, no matter how desperate you are. | Leen nooit van woekeraars, hoe wanhopig je ook bent.
Online lending apps can charge outrageous fees. | Online leenapps kunnen schandalige kosten rekenen.
Can you walk me through all the fees? | Kunt u alle kosten met me doorlopen?
I'd like that in writing, please. | Ik wil dat graag op schrift.
I'm going to shop around before I commit. | Ik ga eerst rondkijken voordat ik me vastleg.
Another bank offered me a lower rate. Can you match it? | Een andere bank bood me een lagere rente. Kunt u daaraan tippen?
As a long-standing customer, I'd expect better terms. | Als trouwe klant zou ik betere voorwaarden verwachten.
I'd like to escalate this complaint. | Ik wil deze klacht hogerop leggen.
If the bank won't help, you can go to the Financial Ombudsman Institution. | Als de bank niet helpt, kun je naar de Financiële Ombudsman stappen.
Keep a record of every call: the date, the time and the staff member's name. | Houd elk gesprek bij: de datum, de tijd en de naam van de medewerker.
Compound interest works for you when you save and against you when you borrow. | Rente op rente werkt in je voordeel als je spaart en in je nadeel als je leent.
Pay yourself first: save before you spend. | Betaal jezelf eerst: spaar voordat je uitgeeft.
Don't keep all your money in one bank. | Houd niet al je geld bij één bank.
The loan officer asked for two years of tax returns. | De kredietadviseur vroeg om belastingaangiften van twee jaar.
Self-employed borrowers face tougher checks. | Zelfstandige leners krijgen te maken met strengere controles.
The bank flagged the transfer and asked me to come in person. | De bank markeerde de overboeking en vroeg me persoonlijk langs te komen.
Interest income above a certain amount is taxable. | Rente-inkomsten boven een bepaald bedrag zijn belastbaar.
`,
});

addDutch("bank", {
  words: `
save money | geld besparen | Je kunt geld besparen door thuis te koken.
make a deposit | geld storten | Ik wil graag geld storten.
withdrawal | de opname | Ik wil graag een opname doen.
take out money | geld pinnen | Ik moet even geld pinnen bij de geldautomaat.
`,
  phrases: `
I'm trying to save money for a trip to Japan. | Ik probeer te sparen voor een reis naar Japan.
I'd like to deposit some money into my account. | Ik wil graag wat geld op mijn rekening storten.
I'd like to make a deposit. | Ik wil graag geld storten.
I need to take some money out of the ATM. | Ik moet even geld pinnen bij de geldautomaat.
I'd like to make a withdrawal, please. | Ik wil graag geld opnemen.
You need your PIN to withdraw money from an ATM. | Je hebt je pincode nodig om geld op te nemen bij een geldautomaat.
The hotel requires a deposit. | Het hotel vraagt een borg.
How much can I withdraw per day? | Hoeveel kan ik per dag opnemen?
`,
});
