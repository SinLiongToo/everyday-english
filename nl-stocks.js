// 荷蘭文對照（Nederlands）：股市投資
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
addDutch("stocks", {
  words: `
stock | het aandeel | Ik heb een aandeel gekocht.
share | het aandeel | Ik heb tien aandelen.
stock market | de aandelenmarkt | De aandelenmarkt ging vandaag omhoog.
buy | kopen | Koop laag.
sell | verkopen | Verkoop hoog.
price | de prijs; de koers | De koers stijgt.
up | omhoog | De aandelen staan vandaag hoger.
down | omlaag | De markt staat lager.
rise | stijgen | Koersen stijgen en dalen.
fall | dalen | Aandelen kunnen snel dalen.
money | het geld | Beleg geen geld dat je binnenkort nodig hebt.
invest | beleggen | Ik wil beleggen.
investor | de belegger | Ze is een slimme belegger.
savings | het spaargeld | Houd wat spaargeld op de bank.
bank | de bank | Mijn geld staat op de bank.
company | het bedrijf | Koop aandelen van een goed bedrijf.
profit | de winst | Ik heb winst gemaakt.
loss | het verlies | Ik heb verlies geleden.
earn | verdienen | Hoeveel heb je verdiend?
lose | verliezen | Je kunt geld verliezen.
risk | het risico | Elk aandeel heeft risico.
safe | veilig | Obligaties zijn veiliger dan aandelen.
rich | rijk | Je wordt niet snel rijk.
goal | het doel | Wat is je doel?
plan | het plan | Maak een plan.
long-term | op de lange termijn | Denk op de lange termijn.
short-term | op de korte termijn | Kortetermijnbewegingen zijn moeilijk te voorspellen.
chart | de grafiek | Kijk naar de grafiek.
red | rood | In Taiwan betekent rood dat de koers stijgt.
green | groen | In Taiwan betekent groen dat de koers daalt.
app | de app | Ik handel met een app.
account | de rekening | Open een rekening.
broker | de broker; de effectenmakelaar | Kies een goede broker.
fee | de transactiekosten | Controleer de kosten voordat je handelt.
cheap | goedkoop | Het aandeel lijkt nu goedkoop.
expensive | duur | Dat aandeel is duur.
news | het nieuws | Goed nieuws stuwde het aandeel omhoog.
rumor | het gerucht | Koop niet op basis van een gerucht.
tip | de tip | Mijn oom gaf me een aandelentip.
guess | raden | Niemand kan de markt voorspellen.
luck | het geluk | Geluk is geen strategie.
patient | geduldig | Wees geduldig.
calm | kalm | Blijf kalm als de koersen dalen.
panic | in paniek raken | Raak niet in paniek.
afraid | bang | Ik ben bang om geld te verliezen.
greedy | hebzuchtig | Wees niet hebzuchtig.
learn | leren | Leer eerst voordat je belegt.
read | lezen | Lees het jaarverslag van het bedrijf.
report | het verslag | Het verslag komt vandaag uit.
open | opengaan | De beurs gaat om negen uur open.
close | sluiten | De beurs sluit om half twee.
week | de week | Het was een goede week voor aandelen.
gold | het goud | Goud is een veilige belegging.
dollar | de dollar | De dollar is sterk.
currency | de valuta | Wisselkoersen veranderen elke dag.
exchange rate | de wisselkoers | De wisselkoers beïnvloedt exporteurs.
fund | het fonds | Ik heb een fonds gekocht.
bond | de obligatie | Een obligatie keert rente uit.
interest | de rente | De bank betaalt rente.
dividend | het dividend | Dit aandeel keert dividend uit.
cash | het contant geld | Houd wat contant geld aan.
debt | de schuld | Los eerst je schulden af.
loan | de lening | Beleg niet met geleend geld.
pocket money | het zakgeld | Ik heb mijn zakgeld gespaard.
piggy bank | het spaarvarken | Mijn spaarvarken is vol.
wallet | de portemonnee | Mijn portemonnee is leeg.
spend | uitgeven | Geef minder uit dan je verdient.
budget | het budget | Houd je aan je budget.
win | winnen | Je kunt niet altijd winnen.
trade | handelen | Ik handel in aandelen op mijn telefoon.
order | de order | Plaats een order.
market | de markt | Het is vandaag druk op de markt.
famous | beroemd | TSMC is een beroemd bedrijf.
chip | de chip | Chipaandelen zijn populair.
tech | de tech | Techaandelen stegen.
boom | de hausse | De markt beleeft een hausse.
crash | de beurskrach | De markt crashte in 2008.
bubble | de zeepbel | Is dit een zeepbel?
bull | de stier; de haussier | Stieren denken dat de koersen zullen stijgen.
bear | de beer; de baissier | Beren denken dat de koersen zullen dalen.
high | de top; het hoogtepunt | Het aandeel bereikte een nieuwe top.
low | het dieptepunt | Het aandeel zakte naar een nieuw dieptepunt.
record | het record | De index bereikte een record.
index | de index | De index steeg 1%.
percent | het procent | Het steeg twee procent.
point | het punt | De index daalde 100 punten.
value | de waarde | De waarde van mijn aandelen steeg.
worth | waard | Hoeveel is het waard?
own | bezitten | Ik bezit aandelen Apple.
owner | de eigenaar | Aandeelhouders zijn mede-eigenaar van een bedrijf.
young | jong | Begin met beleggen als je jong bent.
early | vroeg | Begin vroeg.
habit | de gewoonte | Sparen is een goede gewoonte.
monthly | maandelijks | Ik beleg maandelijks een klein bedrag.
grow | groeien | Laat je geld groeien.
wait | wachten | Soms is wachten de beste zet.
check | controleren | Ik controleer mijn aandelen elke dag.
forget | vergeten | Koop goede fondsen en vergeet ze.
rule | de regel | Mijn regel is: nooit lenen om te beleggen.
drop | dalen | Koersen dalen soms.
`,
  phrases: `
Do you invest in stocks? | Beleg je in aandelen?
I just started investing. | Ik ben net begonnen met beleggen.
I don't know anything about stocks. | Ik weet niets van aandelen.
How do I start? | Hoe begin ik?
First, open an account. | Open eerst een rekening.
You can open an account online. | Je kunt online een rekening openen.
Which broker do you use? | Welke broker gebruik je?
I use an app. | Ik gebruik een app.
How much money do I need? | Hoeveel geld heb ik nodig?
You can start with a little money. | Je kunt met een klein bedrag beginnen.
Start small. | Begin klein.
Only invest money you don't need. | Beleg alleen geld dat je niet nodig hebt.
Don't borrow money to invest. | Leen geen geld om te beleggen.
Stocks can go up or down. | Aandelen kunnen stijgen of dalen.
The market is up today. | De markt staat vandaag hoger.
The market is down today. | De markt staat vandaag lager.
Stocks went up a lot. | Aandelen zijn flink gestegen.
Stocks fell sharply. | Aandelen zijn sterk gedaald.
My stock went up! | Mijn aandeel is gestegen!
My stock went down. | Mijn aandeel is gedaald.
I made money. | Ik heb geld verdiend.
I lost money. | Ik heb geld verloren.
I lost a lot. | Ik heb veel verloren.
How much did you make? | Hoeveel heb je verdiend?
Don't tell anyone. | Vertel het aan niemand.
What should I buy? | Wat moet ik kopen?
I can't tell you what to buy. | Ik kan je niet vertellen wat je moet kopen.
Do your own research. | Doe je eigen onderzoek.
Buy what you understand. | Koop wat je begrijpt.
Is it a good time to buy? | Is het een goed moment om te kopen?
No one knows. | Niemand weet het.
Buy low, sell high. | Koop laag, verkoop hoog.
It's easier said than done. | Dat is makkelijker gezegd dan gedaan.
Red means up in Taiwan. | In Taiwan betekent rood omhoog.
Green means down. | Groen betekent omlaag.
It's the opposite in the US. | In de VS is het andersom.
The market opens at nine. | De beurs gaat om negen uur open.
The market closes at one thirty. | De beurs sluit om half twee.
The market is closed on weekends. | In het weekend is de beurs gesloten.
The market is closed for the holiday. | De beurs is gesloten vanwege de feestdag.
Check the price before you buy. | Controleer de koers voordat je koopt.
How much is one share? | Hoeveel kost één aandeel?
It's too expensive for me. | Het is te duur voor mij.
You can buy just a few shares. | Je kunt ook maar een paar aandelen kopen.
I bought my first stock today. | Ik heb vandaag mijn eerste aandeel gekocht.
Congratulations! | Gefeliciteerd!
I bought an ETF. | Ik heb een ETF gekocht.
An ETF is a basket of stocks. | Een ETF is een mandje aandelen.
It's a good way to start. | Het is een goede manier om te beginnen.
I invest a little every month. | Ik beleg elke maand een klein bedrag.
That's a good habit. | Dat is een goede gewoonte.
Be patient. | Wees geduldig.
Don't check your stocks every minute. | Kijk niet elke minuut naar je aandelen.
I can't stop looking at my app. | Ik kan niet ophouden met naar mijn app kijken.
Stay calm. | Blijf kalm.
Don't panic when prices drop. | Raak niet in paniek als de koersen dalen.
Don't be greedy. | Wees niet hebzuchtig.
Don't follow the crowd. | Volg de massa niet.
My friend gave me a hot tip. | Een vriend gaf me een hete tip.
Be careful with stock tips. | Wees voorzichtig met aandelentips.
That sounds too good to be true. | Dat klinkt te mooi om waar te zijn.
It's probably a scam. | Het is waarschijnlijk oplichting.
Never give your password to anyone. | Geef je wachtwoord nooit aan iemand.
This stock pays a dividend. | Dit aandeel keert dividend uit.
I got my dividend today. | Ik heb vandaag mijn dividend ontvangen.
Dividends are paid once a year. | Dividend wordt één keer per jaar uitgekeerd.
Some companies pay every quarter. | Sommige bedrijven keren elk kwartaal uit.
Is TSMC expensive now? | Is TSMC nu duur?
Everyone is talking about TSMC. | Iedereen heeft het over TSMC.
Chip stocks are hot right now. | Chipaandelen zijn nu populair.
Tech stocks went up today. | Techaandelen zijn vandaag gestegen.
The index hit a new record. | De index bereikte een nieuw record.
It's a bull market. | Het is een stierenmarkt.
It's a bear market. | Het is een berenmarkt.
Is this a bubble? | Is dit een zeepbel?
The market crashed. | De markt is gecrasht.
It will come back. | Het komt wel weer terug.
It may take years. | Het kan jaren duren.
Think long-term. | Denk op de lange termijn.
Time in the market beats timing the market. | Lang in de markt blijven is beter dan de markt proberen te timen.
Save first, then invest. | Eerst sparen, dan beleggen.
Keep some cash for emergencies. | Houd wat geld achter de hand voor noodgevallen.
Don't put all your eggs in one basket. | Leg niet al je eieren in één mand.
Stocks are riskier than savings accounts. | Aandelen zijn riskanter dan spaarrekeningen.
Bonds are safer but pay less. | Obligaties zijn veiliger maar leveren minder op.
Gold is going up. | Goud stijgt.
The dollar is getting stronger. | De dollar wordt sterker.
My parents don't trust the stock market. | Mijn ouders vertrouwen de aandelenmarkt niet.
My grandpa still buys stocks. | Mijn opa koopt nog steeds aandelen.
Learn before you invest. | Leer eerst voordat je belegt.
Read books about investing. | Lees boeken over beleggen.
I'm learning from YouTube. | Ik leer via YouTube.
Not everything online is true. | Niet alles wat online staat, is waar.
Start investing when you're young. | Begin met beleggen als je jong bent.
I wish I had started earlier. | Ik wou dat ik eerder was begonnen.
It's never too late to start. | Het is nooit te laat om te beginnen.
Money doesn't grow on trees. | Het geld groeit me niet op de rug.
Investing is a marathon, not a sprint. | Beleggen is een marathon, geen sprint.
Slow and steady wins the race. | Langzaam maar zeker wint de race.
Let's talk about something else. | Laten we over iets anders praten.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("stocks", {
  words: `
Taiwan Stock Exchange | de Taiwanese effectenbeurs | De Taiwanese effectenbeurs gaat om 9 uur 's ochtends open.
TAIEX | de TAIEX | De TAIEX sloot vandaag hoger.
OTC market | de OTC-markt | Kleinere bedrijven worden verhandeld op de OTC-markt.
brokerage account | de beleggingsrekening | Ik heb online een beleggingsrekening geopend.
settlement account | de afwikkelingsrekening | Houd genoeg geld op je afwikkelingsrekening.
settlement | de afwikkeling | De afwikkeling duurt twee werkdagen.
settlement default | het betalingsverzuim bij afwikkeling | Betalingsverzuim bij afwikkeling kan je kredietwaardigheid ruïneren.
commission | de provisie | De standaardprovisie is 0,1425%.
discount | de korting | Onlinebrokers bieden korting op de provisie.
ticker | de tickercode | De tickercode van TSMC in Taiwan is 2330.
ETF | de ETF; het indexfonds | 0050 is de bekendste ETF van Taiwan.
index fund | het indexfonds | Een indexfonds volgt de markt.
high-dividend ETF | de hoogdividend-ETF | Hoogdividend-ETF's zijn populair bij gepensioneerden.
dollar-cost averaging | het periodiek beleggen | Periodiek beleggen vermindert het timingrisico.
odd lot | het oneven lot | Je kunt tijdens handelsuren oneven loten kopen.
board lot | het handelslot | Eén handelslot is 1.000 aandelen.
limit up | de bovengrens | Het aandeel bereikte vanochtend de bovengrens.
limit down | de ondergrens | Het sloot op de ondergrens.
price limit | de koerslimiet | De dagelijkse koerslimiet in Taiwan is 10%.
ex-dividend | ex-dividend | Het aandeel gaat morgen ex-dividend.
ex-rights | ex-claim | Veel ex-claimdata vallen in de zomer.
dividend yield | het dividendrendement | Het dividendrendement is ongeveer 5%.
cash dividend | het contant dividend | Ik heb liever contant dividend.
stock dividend | het stockdividend | Een stockdividend geeft je meer aandelen.
shareholder | de aandeelhouder | Aandeelhouders stemmen op de vergadering.
shareholders' meeting | de aandeelhoudersvergadering | De aandeelhoudersvergadering is in juni.
souvenir | het aandeelhoudersgeschenk | Sommige beleggers kopen één aandeel alleen voor het geschenk.
annual report | het jaarverslag | Lees het jaarverslag.
earnings | de winst | De winst overtrof de verwachtingen.
earnings call | de winstpresentatie | De CEO sprak tijdens de winstpresentatie.
revenue | de omzet | De maandomzet steeg met 30%.
EPS | de winst per aandeel | De winst per aandeel steeg naar 12 dollar.
P/E ratio | de koers-winstverhouding | De koers-winstverhouding is ongeveer 20.
valuation | de waardering | De waardering lijkt hoog.
market cap | de beurswaarde | TSMC heeft de grootste beurswaarde van Taiwan.
blue chip | het blue-chipaandeel | Blue-chipaandelen zijn meestal stabiel.
growth stock | het groeiaandeel | Groeiaandelen zijn volatiel.
value stock | het waardeaandeel | Waardeaandelen lijken goedkoop.
sector | de sector | De techsector leidde de stijging.
semiconductor | de halfgeleider | Halfgeleideraandelen domineren de TAIEX.
AI | AI | De vraag naar AI stuwde serverbouwers omhoog.
foreign investors | de buitenlandse beleggers | Buitenlandse beleggers verkochten vandaag fors.
institutional investors | de institutionele beleggers | Institutionele beleggers kochten techaandelen.
retail investor | de particuliere belegger | Particuliere beleggers stapten massaal in.
investment trust | de beleggingsmaatschappij | Beleggingsmaatschappijen kochten vóór het einde van het kwartaal.
dealer | de handelaar voor eigen rekening | Handelaren voor eigen rekening handelen met hun eigen geld.
margin trading | de handel op marge | Handel op marge verhoogt het risico.
short selling | het shorten | Shorten is een gok dat de koers zal dalen.
day trading | de daghandel | Daghandel is erg riskant.
margin call | de margin call | Ik kreeg een margin call.
stop-loss | de stop-loss | Stel een stop-loss in.
take profit | winst nemen | Ik neem winst bij 20%.
diversify | spreiden | Spreid je portefeuille.
portfolio | de portefeuille | Mijn portefeuille bestaat vooral uit ETF's.
asset allocation | de vermogensverdeling | Vermogensverdeling is het belangrijkst.
rebalance | herbalanceren | Herbalanceer één keer per jaar.
volatility | de volatiliteit | Volatiliteit is normaal.
correction | de correctie | Een daling van 10% heet een correctie.
bear market | de berenmarkt | Een berenmarkt is een daling van 20% of meer.
bull market | de stierenmarkt | De stierenmarkt duurde jaren.
rally | de opleving | De opleving duurde een week.
sell-off | de verkoopgolf | Er was een grote verkoopgolf.
rebound | het herstel | Aandelen herstelden in de middag.
trading volume | het handelsvolume | Het handelsvolume was groot.
liquidity | de liquiditeit | Kleine aandelen hebben een lage liquiditeit.
IPO | de beursgang | De beursgang van het bedrijf was een succes.
listed company | het beursgenoteerde bedrijf | Het werd vorig jaar een beursgenoteerd bedrijf.
delisted | van de beurs gehaald | Het aandeel werd van de beurs gehaald.
capital reduction | de kapitaalvermindering | Het bedrijf kondigde een kapitaalvermindering aan.
stock split | de aandelensplitsing | Na de aandelensplitsing kost elk aandeel minder.
buyback | de inkoop van eigen aandelen | Het bedrijf kondigde een inkoop van eigen aandelen aan.
insider trading | de handel met voorkennis | Handel met voorkennis is illegaal.
financial statement | de jaarrekening | Leer een jaarrekening te lezen.
balance sheet | de balans | Controleer de balans.
cash flow | de kasstroom | Kasstroom is koning.
gross margin | de brutomarge | De brutomarge verbeterde dit kwartaal.
guidance | de prognose; de vooruitzichten | Het bedrijf verhoogde zijn prognose.
analyst | de analist | Analisten verwachten sterke groei.
target price | het koersdoel | Het koersdoel is 1.500 dollar.
upgrade | opwaarderen | De bank verhoogde het advies voor het aandeel.
downgrade | de adviesverlaging | Een adviesverlaging raakte de aandelen.
compound interest | de rente op rente | Rente op rente laat vermogen eerst langzaam en dan snel groeien.
inflation | de inflatie | Inflatie vreet aan je spaargeld.
interest rate | de rente | Een hogere rente kan aandelen schaden.
central bank | de centrale bank | De centrale bank verhoogde de rente.
Fed | de Fed | Iedereen let op de Fed.
Nasdaq | de Nasdaq | De Nasdaq zit vol techaandelen.
S&P 500 | de S&P 500 | De S&P 500 bereikte een record.
ADR | het ADR | Het ADR van TSMC wordt in New York verhandeld.
mutual fund | het beleggingsfonds | Een beleggingsfonds wordt beheerd door een fondsbeheerder.
management fee | de beheervergoeding | Controleer de beheervergoeding.
emergency fund | de noodbuffer | Bouw eerst een noodbuffer op.
financial literacy | de financiële geletterdheid | Financiële geletterdheid zou op school onderwezen moeten worden.
scam | de oplichting | Beleggingsoplichting is overal.
investment group | de beleggingsgroep | Nep-beleggingsgroepen op LINE zijn oplichting.
Financial Supervisory Commission | de Financiële Toezichtcommissie | De Financiële Toezichtcommissie houdt toezicht op brokers.
dividend reinvestment | de herbelegging van dividend | Herbelegging van dividend versnelt de groei.
quarterly | per kwartaal | Winsten worden per kwartaal gerapporteerd.
candlestick chart | de candlestickgrafiek | Een candlestickgrafiek toont de dagelijkse hoogste en laagste koersen.
moving average | het voortschrijdend gemiddelde | De koers brak door het 60-daags voortschrijdend gemiddelde.
don't put all your eggs in one basket | leg niet al je eieren in één mand | Leg niet al je eieren in één mand.
buy the dip | bijkopen bij een dip | Veel mensen kopen bij een dip.
to the moon | naar de maan | Dit aandeel gaat naar de maan!
cash cow | de melkkoe | Dat product is de melkkoe van het bedrijf.
get rich quick | snel rijk worden | Er is geen manier om snel rijk te worden.
easy come, easy go | zo gewonnen, zo geronnen | Ik ben alles kwijt. Zo gewonnen, zo geronnen.
hit rock bottom | het dieptepunt bereiken | De koers bereikte een dieptepunt.
cut your losses | je verlies nemen | Verkoop nu en neem je verlies.
a safe bet | een veilige gok | Indexfondsen zijn een veilige keuze.
in the long run | op de lange termijn | Op de lange termijn stijgen aandelen.
a gold mine | een goudmijn | Die app is een goudmijn.
skyrocket | omhoogschieten | De aandelen schoten omhoog na het nieuws.
bullish | optimistisch; bullish | De meeste analisten zijn optimistisch over chipaandelen.
bearish | pessimistisch; bearish | Na de zwakke winstcijfers werd hij pessimistisch.
go long | long gaan | Beleggers die long gaan, hopen dat de koers stijgt.
short | shorten | Sommige fondsen shorten aandelen die ze overgewaardeerd vinden.
long position | de longpositie | Ze heeft een longpositie in TSMC.
short position | de shortpositie | Een shortpositie sluiten betekent de aandelen terugkopen.
buy on margin | op marge kopen | Als je op marge koopt, kunnen je verliezen verdubbelen.
short covering | het indekken van shortposities | Het indekken van shortposities stuwde het aandeel 8% omhoog.
cover | indekken | Shortsellers haastten zich om hun posities in te dekken.
bull trap | de stierenval | Die uitbraak bleek een stierenval.
bear trap | de berenval | Verkopen op het dieptepunt was een berenval; het aandeel veerde meteen terug.
overbought | overgekocht | De RSI laat zien dat het aandeel overgekocht is.
oversold | oververkocht | Na een daling van 30% lijkt het aandeel oververkocht.
support level | het steunniveau | De index bleef boven zijn steunniveau.
resistance level | het weerstandsniveau | Het aandeel slaagde er niet in door zijn weerstandsniveau te breken.
breakout | de uitbraak | Handelaren kochten bij de uitbraak boven $100.
range-bound | zijwaarts bewegend | De markt beweegt al weken zijwaarts.
bottom out | de bodem bereiken | Velen denken dat de markt de bodem begint te bereiken.
profit-taking | de winstneming | De dip was gewoon winstneming na een grote opleving.
panic selling | de paniekverkopen | Paniekverkopen veegden een jaar aan winst weg.
net seller | de nettoverkoper | Buitenlandse beleggers waren vijf dagen lang nettoverkoper.
buy and hold | kopen en vasthouden | Kopen en vasthouden werkt het best met goede bedrijven.
`,
  phrases: `
I opened a brokerage account last week. | Ik heb vorige week een beleggingsrekening geopend.
You also need a settlement account. | Je hebt ook een afwikkelingsrekening nodig.
Make sure you have enough money for settlement. | Zorg dat je genoeg geld hebt voor de afwikkeling.
Settlement is two days after the trade. | De afwikkeling is twee dagen na de transactie.
Never default on settlement. | Laat het bij de afwikkeling nooit op betalingsverzuim aankomen.
What's the commission? | Hoeveel is de provisie?
My broker gives a 60% discount online. | Mijn broker geeft online 60% korting.
There's also a securities transaction tax when you sell. | Bij verkoop betaal je ook effectentransactiebelasting.
I buy odd lots every month. | Ik koop elke maand oneven loten.
One board lot is a thousand shares. | Eén handelslot is duizend aandelen.
I can't afford a full lot of TSMC. | Een heel lot TSMC kan ik niet betalen.
Odd lots make it possible. | Met oneven loten kan het wel.
I set up dollar-cost averaging. | Ik heb periodiek beleggen ingesteld.
It runs automatically on the 6th of each month. | Het gebeurt automatisch op de 6e van elke maand.
0050 tracks the top 50 companies in Taiwan. | 0050 volgt de 50 grootste bedrijven van Taiwan.
High-dividend ETFs are very popular in Taiwan. | Hoogdividend-ETF's zijn erg populair in Taiwan.
A high yield isn't always a good sign. | Een hoog rendement is niet altijd een goed teken.
Check the total return, not just the dividend. | Kijk naar het totale rendement, niet alleen naar het dividend.
The stock goes ex-dividend next week. | Het aandeel gaat volgende week ex-dividend.
Did it recover its dividend yet? | Heeft het het dividend al goedgemaakt?
It recovered the dividend in three days. | Het had het dividend in drie dagen goedgemaakt.
I'm going to the shareholders' meeting. | Ik ga naar de aandeelhoudersvergadering.
I'm only going for the souvenir. | Ik ga alleen voor het geschenkje.
TSMC hit a new high today. | TSMC bereikte vandaag een nieuwe top.
The stock hit limit up. | Het aandeel bereikte de bovengrens.
It opened limit down. | Het opende op de ondergrens.
Taiwan's daily limit is 10%. | De dagelijkse limiet in Taiwan is 10%.
Foreign investors sold heavily today. | Buitenlandse beleggers verkochten vandaag fors.
Investment trusts were net buyers. | Beleggingsmaatschappijen waren nettokopers.
Retail investors are piling in. | Particuliere beleggers stappen massaal in.
Margin balances are rising. | De margeposities nemen toe.
That's usually a warning sign. | Dat is meestal een waarschuwingssignaal.
Day trading is not for beginners. | Daghandel is niets voor beginners.
I got a margin call. | Ik kreeg een margin call.
Set a stop-loss before you buy. | Stel een stop-loss in voordat je koopt.
I sold half to take profit. | Ik heb de helft verkocht om winst te nemen.
What's the P/E ratio? | Wat is de koers-winstverhouding?
That valuation looks stretched. | Die waardering lijkt opgerekt.
Earnings beat expectations. | De winst overtrof de verwachtingen.
Revenue missed estimates. | De omzet bleef achter bij de schattingen.
Monthly revenue is out on the 10th. | De maandomzet wordt op de 10e bekendgemaakt.
Did you listen to the earnings call? | Heb je naar de winstpresentatie geluisterd?
The company raised its guidance. | Het bedrijf verhoogde zijn prognose.
The stock jumped after the news. | Het aandeel sprong omhoog na het nieuws.
Analysts raised their target price. | Analisten verhoogden hun koersdoel.
A downgrade sent the shares lower. | Een adviesverlaging drukte de aandelen lager.
Don't trade on headlines alone. | Handel niet alleen op basis van krantenkoppen.
Read the financial statements. | Lees de jaarrekening.
Check the cash flow, not just profit. | Kijk naar de kasstroom, niet alleen naar de winst.
Debt levels matter. | De schuldpositie is belangrijk.
Semiconductors are a big part of the TAIEX. | Halfgeleiders vormen een groot deel van de TAIEX.
AI demand is driving the rally. | De vraag naar AI drijft de opleving.
Server makers have done very well. | Serverbouwers hebben het erg goed gedaan.
Shipping stocks are cyclical. | Scheepvaartaandelen zijn cyclisch.
Financial stocks are good for dividends. | Financiële aandelen zijn goed voor dividend.
Diversify across sectors. | Spreid over sectoren.
Diversify across countries, too. | Spreid ook over landen.
I hold US stocks through an ETF. | Ik bezit Amerikaanse aandelen via een ETF.
The S&P 500 hit a record. | De S&P 500 bereikte een record.
The Nasdaq fell 2% overnight. | De Nasdaq daalde vannacht 2%.
Taiwan stocks often follow the US. | Taiwanese aandelen volgen vaak de VS.
Everyone is waiting for the Fed. | Iedereen wacht op de Fed.
A rate cut would help stocks. | Een renteverlaging zou aandelen helpen.
Inflation came in hotter than expected. | De inflatie viel hoger uit dan verwacht.
Bond yields jumped. | De obligatierentes sprongen omhoog.
The Taiwan dollar strengthened today. | De Taiwanese dollar werd vandaag sterker.
That hurts exporters' earnings. | Dat schaadt de winst van exporteurs.
What's your asset allocation? | Hoe is je vermogen verdeeld?
About 70% stocks and 30% bonds. | Ongeveer 70% aandelen en 30% obligaties.
I rebalance once a year. | Ik herbalanceer één keer per jaar.
Volatility is the price of higher returns. | Volatiliteit is de prijs van hogere rendementen.
A 10% correction is normal. | Een correctie van 10% is normaal.
Bear markets don't last forever. | Berenmarkten duren niet eeuwig.
The market rebounded in the afternoon. | De markt herstelde in de middag.
Trading volume was very light. | Het handelsvolume was erg laag.
The IPO was oversubscribed. | De beursgang was overtekend.
I entered the IPO lottery. | Ik deed mee aan de loting voor de beursgang.
I won the lottery for the new listing! | Ik ben ingeloot voor de nieuwe notering!
The company announced a buyback. | Het bedrijf kondigde een inkoop van eigen aandelen aan.
A capital reduction isn't always bad news. | Een kapitaalvermindering is niet altijd slecht nieuws.
Insider trading is a crime. | Handel met voorkennis is een misdrijf.
Beware of fake investment groups on LINE. | Pas op voor nep-beleggingsgroepen op LINE.
No real advisor guarantees returns. | Geen echte adviseur garandeert rendement.
Check if the company is licensed. | Controleer of het bedrijf een vergunning heeft.
Report scams to 165. | Meld oplichting bij 165.
Build an emergency fund before you invest. | Bouw een noodbuffer op voordat je belegt.
Six months of expenses is a good target. | Zes maanden aan uitgaven is een goed doel.
Compound interest takes time to work. | Rente op rente heeft tijd nodig.
Fees eat into your returns. | Kosten vreten aan je rendement.
Index funds have low fees. | Indexfondsen hebben lage kosten.
Most active funds don't beat the index. | De meeste actieve fondsen verslaan de index niet.
Keep a trading journal. | Houd een handelsdagboek bij.
Write down why you bought. | Schrijf op waarom je hebt gekocht.
Sell when the reason is gone. | Verkoop als de reden is verdwenen.
Don't fall in love with a stock. | Word niet verliefd op een aandeel.
Cut your losses early. | Neem je verlies vroeg.
Let your winners run. | Laat je winnaars doorlopen.
I'm staying on the sidelines for now. | Ik blijf voorlopig aan de zijlijn.
Cash is also a position. | Contant geld is ook een positie.
Review your portfolio once a quarter. | Bekijk je portefeuille één keer per kwartaal.
I'm bullish on tech stocks this year. | Ik ben dit jaar optimistisch over techaandelen.
The market is turning bearish. | De markt wordt pessimistisch.
Bulls expect prices to rise; bears expect them to fall. | Stieren verwachten dat de koersen stijgen; beren verwachten dat ze dalen.
Are you long or short on this stock? | Zit je long of short in dit aandeel?
He went long on gold. | Hij ging long in goud.
She's shorting the stock because she thinks it's overpriced. | Ze short het aandeel omdat ze denkt dat het overgewaardeerd is.
Short sellers lose money when the price goes up. | Shortsellers verliezen geld als de koers stijgt.
Foreign investors are net short on index futures. | Buitenlandse beleggers zitten netto short in indexfutures.
Short covering sparked a sharp rally. | Het indekken van shortposities leidde tot een scherpe opleving.
Don't get caught in a bull trap. | Trap niet in een stierenval.
The stock is overbought, so a pullback wouldn't surprise me. | Het aandeel is overgekocht, dus een terugval zou me niet verbazen.
It's oversold, but that doesn't mean it can't fall further. | Het is oververkocht, maar dat betekent niet dat het niet verder kan dalen.
If it breaks below support, I'm selling. | Als het onder de steun zakt, verkoop ik.
The index is stuck below resistance. | De index blijft hangen onder de weerstand.
Foreign investors were net sellers today. | Buitenlandse beleggers waren vandaag nettoverkopers.
Foreign investors were net buyers today. | Buitenlandse beleggers waren vandaag nettokopers.
I think the market has bottomed out. | Ik denk dat de markt de bodem heeft bereikt.
The bears are in control right now. | De beren hebben nu de overhand.
The bulls are back. | De stieren zijn terug.
I'm not shorting this market. It's too risky. | Ik ga deze markt niet shorten. Het is te riskant.
He bought on margin and got a margin call. | Hij kocht op marge en kreeg een margin call.
`,
});

// ---------- 高級 Advanced ----------
addDutch("stocks", {
  words: `
market efficiency | de marktefficiëntie | Door marktefficiëntie is het moeilijk de index te verslaan.
efficient market hypothesis | de efficiëntemarkthypothese | Volgens de efficiëntemarkthypothese weerspiegelen koersen alle informatie.
passive investing | het passief beleggen | Passief beleggen houdt de kosten laag.
active management | het actief beheer | Actief beheer verslaat de index na kosten zelden.
alpha | de alfa | Weinig beheerders behalen consequent alfa.
beta | de bèta | Een aandeel met een hoge bèta beweegt sterker dan de markt.
benchmark | de benchmark | Vergelijk je rendement met een benchmark.
tracking error | de tracking error | Een goede ETF heeft een kleine tracking error.
expense ratio | de lopende kosten | Lage lopende kosten maken over decennia verschil.
risk-adjusted return | het risicogecorrigeerd rendement | Kijk naar het risicogecorrigeerd rendement, niet alleen naar het rendement.
Sharpe ratio | de Sharpe-ratio | Een hogere Sharpe-ratio betekent meer rendement per eenheid risico.
drawdown | de terugval | De maximale terugval van het fonds was 30%.
mean reversion | de terugkeer naar het gemiddelde | Terugkeer naar het gemiddelde suggereert dat uitersten niet blijven.
momentum | het momentum | Momentumaandelen blijven stijgen, tot ze dat niet meer doen.
behavioral finance | de gedragseconomie | Gedragseconomie bestudeert de psychologie van beleggers.
loss aversion | de verliesaversie | Door verliesaversie voelen verliezen twee keer zo pijnlijk.
herd behavior | het kuddegedrag | Kuddegedrag voedt zeepbellen.
FOMO | de angst om iets te missen | Angst om iets te missen zet mensen aan tot kopen op de top.
confirmation bias | de bevestigingsbias | Door bevestigingsbias negeren we slecht nieuws.
overconfidence | de overmoed | Overmoed leidt tot te vaak handelen.
recency bias | de recentheidsbias | Door recentheidsbias lijken recente trends blijvend.
disposition effect | het dispositie-effect | Door het dispositie-effect verkopen mensen winnaars te vroeg.
survivorship bias | de overlevingsbias | Overlevingsbias verbergt de fondsen die zijn gesloten.
leverage | de hefboom | Een hefboom vergroot winsten en verliezen.
leveraged ETF | de hefboom-ETF | Hefboom-ETF's verliezen waarde in grillige markten.
inverse ETF | de inverse ETF | Een inverse ETF stijgt als de markt daalt.
derivative | het derivaat | Derivaten kunnen risico afdekken of vergroten.
futures | de futures | Taiwanese indexfutures worden ook 's nachts verhandeld.
options | de opties | Opties geven het recht, niet de plicht, om te handelen.
warrant | de warrant | Warrants zijn populair bij Taiwanese handelaren.
hedge | afdekken | Exporteurs dekken zich in tegen valutaschommelingen.
call option | de calloptie | Een calloptie levert winst op als de koersen stijgen.
put option | de putoptie | Een putoptie werkt als een verzekering.
implied volatility | de impliciete volatiliteit | De impliciete volatiliteit schiet omhoog vóór de winstcijfers.
VIX | de VIX | De VIX schoot omhoog tijdens de crash.
short squeeze | de short squeeze | Een short squeeze joeg het aandeel omhoog.
open interest | de openstaande posities | Het aantal openstaande posities steeg naar een record.
yield curve | de rentecurve | Let op de rentecurve.
inverted yield curve | de omgekeerde rentecurve | Een omgekeerde rentecurve gaat vaak vooraf aan een recessie.
recession | de recessie | Aandelen dalen meestal vóór een recessie.
soft landing | de zachte landing | De centrale bank hoopt op een zachte landing.
rate cut | de renteverlaging | De markten juichten de renteverlaging toe.
quantitative easing | de kwantitatieve versoepeling | Kwantitatieve versoepeling dreef de prijzen van activa op.
risk appetite | de risicobereidheid | De risicobereidheid keerde terug na de renteverlaging.
safe haven | de veilige haven | Goud is een klassieke veilige haven.
capital flows | de kapitaalstromen | Kapitaalstromen bewegen de Nieuwe Taiwanese dollar.
hot money | het vluchtige kapitaal | Vluchtig kapitaal kan net zo snel vertrekken als het kwam.
New Taiwan dollar | de Nieuwe Taiwanese dollar | Een sterkere Nieuwe Taiwanese dollar schaadt exporteurs.
market maker | de market maker | Een market maker zorgt voor soepele handel.
bid-ask spread | de bied-laatspread | Weinig verhandelde aandelen hebben een brede bied-laatspread.
order book | het orderboek | Het orderboek toont kopers en verkopers.
limit order | de limietorder | Gebruik een limietorder om je prijs te bepalen.
market order | de marktorder | Een marktorder wordt tegen elke prijs uitgevoerd.
after-hours trading | de nabeurshandel | De nabeurshandel is dun.
circuit breaker | de handelsstop | De handelsstop legde de handel stil.
flash crash | de flitscrash | Een flitscrash vaagde in enkele minuten miljarden weg.
algorithmic trading | de algoritmische handel | Algoritmische handel domineert het volume.
high-frequency trading | de hoogfrequente handel | Hoogfrequente handel gebeurt in microseconden.
dark pool | de dark pool | Grote orders gaan soms via een dark pool.
free cash flow | de vrije kasstroom | De vrije kasstroom financiert de dividenden.
return on equity | het rendement op eigen vermogen | Een hoog rendement op eigen vermogen wijst op efficiëntie.
discounted cash flow | de verdisconteerde kasstroom | Een model met verdisconteerde kasstromen schat de waarde.
intrinsic value | de intrinsieke waarde | Koop onder de intrinsieke waarde.
margin of safety | de veiligheidsmarge | Houd altijd een veiligheidsmarge aan.
moat | de slotgracht; het concurrentievoordeel | Het concurrentievoordeel van TSMC is zijn procestechnologie.
pricing power | de prijszettingsmacht | Prijszettingsmacht beschermt de marges.
cyclical | cyclisch | Aandelen van geheugenchips zijn cyclisch.
inventory cycle | de voorraadcyclus | De voorraadcyclus bepaalt de chipprijzen.
supply chain | de toeleveringsketen | De AI-toeleveringsketen loopt via Taiwan.
concentration risk | het concentratierisico | Eén gigantisch aandeel in een index zorgt voor concentratierisico.
market-cap weighting | de weging naar beurswaarde | Weging naar beurswaarde bevoordeelt de grootste bedrijven.
corporate governance | het ondernemingsbestuur | Goed ondernemingsbestuur beschermt minderheidsaandeelhouders.
ESG | ESG | ESG-fondsen screenen bedrijven op duurzaamheid.
proxy | de volmacht | Aandeelhouders kunnen bij volmacht stemmen.
activist investor | de activistische belegger | Een activistische belegger eiste zetels in het bestuur.
hostile takeover | de vijandige overname | Het bestuur sloeg een vijandige overname af.
merger | de fusie | De fusie creëerde een reus in de sector.
acquisition | de overname | De overname werd contant betaald.
spin-off | de afsplitsing | De afsplitsing ontsloot verborgen waarde.
dilution | de verwatering | Nieuwe aandelen zorgen voor verwatering.
convertible bond | de converteerbare obligatie | Een converteerbare obligatie kan in aandelen worden omgezet.
stock-based compensation | de beloning in aandelen | Beloning in aandelen is een echte kostenpost.
lock-up period | de lock-upperiode | Insiders mogen tijdens de lock-upperiode niet verkopen.
underwriter | de underwriter; de begeleidende bank | De begeleidende bank bepaalde de prijs van de beursgang.
prospectus | het prospectus | Lees het prospectus voordat je koopt.
disclosure | de openbaarmaking | Tijdige openbaarmaking is wettelijk verplicht.
market manipulation | de marktmanipulatie | Marktmanipulatie is een ernstig misdrijf.
pump and dump | de pump-and-dump | Een pump-and-dump laat late kopers met verliezen achter.
pig butchering scam | de varkensslachtersfraude | Bij varkensslachtersfraude wordt eerst vertrouwen opgebouwd en dan spaargeld gestolen.
fiduciary duty | de zorgplicht | Adviseurs hebben een zorgplicht tegenover hun klanten.
robo-advisor | de robotadviseur | Een robotadviseur herbalanceert automatisch.
financial independence | de financiële onafhankelijkheid | Financiële onafhankelijkheid betekent dat werken optioneel wordt.
withdrawal rate | het onttrekkingspercentage | Een onttrekkingspercentage van 4% is een gangbare vuistregel.
total return | het totaalrendement | Het totaalrendement omvat dividenden.
reinvest | herbeleggen | Herbeleg je dividenden.
index inclusion | de opname in een index | Opname in een index zorgt voor automatische aankopen.
MSCI | MSCI | Wijzigingen in de MSCI-index bewegen buitenlands geld.
sovereign wealth fund | het staatsinvesteringsfonds | Een staatsinvesteringsfonds belegt nationale besparingen.
risk premium | de risicopremie | Aandelen leveren een risicopremie op ten opzichte van obligaties.
black swan | de zwarte zwaan | Een zwarte-zwaangebeurtenis is zeldzaam maar extreem.
buy low, sell high | koop laag, verkoop hoog | De regel is: koop laag, verkoop hoog.
the trend is your friend | de trend is je vriend | Onthoud: de trend is je vriend.
catch a falling knife | een vallend mes vangen | Probeer geen vallend mes te vangen.
dead cat bounce | de dodekattensprong | Die stijging was gewoon een dodekattensprong.
paper hands | de papieren handen | Hij heeft papieren handen.
diamond hands | de diamanten handen | Diamanten handen, nooit verkopen!
a bubble | een zeepbel | Is deze markt een zeepbel?
the bottom fell out | de bodem viel eruit | De bodem viel uit de markt.
throw good money after bad | goed geld naar kwaad geld gooien | Gooi geen goed geld naar kwaad geld.
time in the market beats timing the market | tijd in de markt verslaat timing van de markt | Tijd in de markt verslaat het timen van de markt.
be fearful when others are greedy | wees angstig als anderen hebzuchtig zijn | Wees angstig als anderen hebzuchtig zijn.
ride it out | het uitzitten | Zit het gewoon uit.
take a bath | een flinke strop hebben | Je kunt een flinke strop hebben aan techaandelen.
dry powder | het droog kruit | Houd wat droog kruit achter de hand voor een crash.
`,
  phrases: `
Concentration risk is a real concern in Taiwan. | Concentratierisico is in Taiwan een reëel probleem.
One company makes up a huge share of the index. | Eén bedrijf vormt een enorm deel van de index.
Market-cap weighting amplifies that effect. | Weging naar beurswaarde versterkt dat effect.
Owning the index means betting heavily on chips. | De index bezitten betekent zwaar inzetten op chips.
Global diversification reduces home bias. | Wereldwijde spreiding vermindert de thuismarktvoorkeur.
Currency risk matters for overseas holdings. | Valutarisico speelt mee bij buitenlandse beleggingen.
A strong Taiwan dollar cuts your foreign returns. | Een sterke Taiwanese dollar verlaagt je buitenlandse rendement.
Life insurers' currency hedging can move the market. | Valuta-afdekking door levensverzekeraars kan de markt bewegen.
Foreign capital flows drive short-term moves. | Buitenlandse kapitaalstromen bepalen kortetermijnbewegingen.
Hot money can leave just as quickly. | Vluchtig kapitaal kan net zo snel weer vertrekken.
MSCI weight changes trigger passive flows. | Wijzigingen in MSCI-wegingen zetten passieve geldstromen in gang.
Index inclusion often lifts a stock temporarily. | Opname in een index tilt een aandeel vaak tijdelijk op.
Passive investing now dominates fund flows. | Passief beleggen domineert nu de fondsstromen.
Does passive investing distort prices? | Verstoort passief beleggen de prijzen?
Markets are efficient, but not perfectly. | Markten zijn efficiënt, maar niet perfect.
Few managers beat the index after fees. | Weinig beheerders verslaan de index na kosten.
Survivorship bias flatters fund statistics. | Overlevingsbias flatteert fondsstatistieken.
Look at risk-adjusted returns. | Kijk naar risicogecorrigeerde rendementen.
A high Sharpe ratio means better reward for the risk. | Een hoge Sharpe-ratio betekent een betere beloning voor het risico.
Maximum drawdown tells you how much pain to expect. | De maximale terugval vertelt je hoeveel pijn je kunt verwachten.
Can you hold on through a 50% drop? | Kun je een daling van 50% uitzitten?
Your risk tolerance is lower than you think. | Je risicobereidheid is lager dan je denkt.
Loss aversion makes losses hurt twice as much. | Door verliesaversie doen verliezen twee keer zoveel pijn.
Investors tend to sell winners too early. | Beleggers verkopen winnaars vaak te vroeg.
And hold losers far too long. | En houden verliezers veel te lang vast.
Herd behavior turns rallies into bubbles. | Kuddegedrag maakt van oplevingen zeepbellen.
FOMO is the enemy of discipline. | De angst om iets te missen is de vijand van discipline.
Recency bias makes trends feel permanent. | Door recentheidsbias voelen trends blijvend aan.
Overconfidence leads to overtrading. | Overmoed leidt tot te vaak handelen.
The best investors control their emotions. | De beste beleggers beheersen hun emoties.
Leverage works both ways. | Een hefboom werkt twee kanten op.
Leveraged ETFs are designed for short-term trading. | Hefboom-ETF's zijn bedoeld voor kortetermijnhandel.
Daily rebalancing causes decay in choppy markets. | Dagelijks herbalanceren zorgt in grillige markten voor waardeverlies.
Inverse ETFs are not a long-term hedge. | Inverse ETF's zijn geen afdekking voor de lange termijn.
Futures let you hedge a whole portfolio. | Met futures kun je een hele portefeuille afdekken.
Warrants are popular but complex. | Warrants zijn populair maar ingewikkeld.
Options are a tool, not a lottery ticket. | Opties zijn een hulpmiddel, geen loterijbriefje.
Buying puts is like buying insurance. | Puts kopen is als een verzekering kopen.
Insurance isn't free. | Een verzekering is niet gratis.
Implied volatility spikes before earnings. | De impliciete volatiliteit schiet omhoog vóór de winstcijfers.
The VIX is sometimes called the fear index. | De VIX wordt soms de angstindex genoemd.
A short squeeze can push prices to absurd levels. | Een short squeeze kan koersen naar absurde niveaus drijven.
The yield curve inverted last year. | De rentecurve werd vorig jaar omgekeerd.
An inverted curve has often signaled recession. | Een omgekeerde curve heeft vaak een recessie aangekondigd.
But timing the recession is nearly impossible. | Maar de recessie timen is bijna onmogelijk.
Markets hope for a soft landing. | De markten hopen op een zachte landing.
Rate cuts usually boost risk appetite. | Renteverlagingen vergroten meestal de risicobereidheid.
Quantitative easing inflated asset prices. | Kwantitatieve versoepeling blies de prijzen van activa op.
Liquidity drives markets in the short run. | Op korte termijn drijft liquiditeit de markten.
Earnings drive markets in the long run. | Op lange termijn drijven winsten de markten.
In the short run, the market is a voting machine. | Op korte termijn is de markt een stemmachine.
In the long run, it's a weighing machine. | Op lange termijn is het een weegschaal.
Estimate intrinsic value before you buy. | Schat de intrinsieke waarde voordat je koopt.
Always demand a margin of safety. | Eis altijd een veiligheidsmarge.
A discounted cash flow model is only as good as its assumptions. | Een model met verdisconteerde kasstromen is maar zo goed als zijn aannames.
Small changes in the discount rate change everything. | Kleine wijzigingen in de disconteringsvoet veranderen alles.
Look for companies with a durable moat. | Zoek bedrijven met een duurzaam concurrentievoordeel.
Pricing power protects margins during inflation. | Prijszettingsmacht beschermt marges tijdens inflatie.
Return on equity shows how well capital is used. | Het rendement op eigen vermogen laat zien hoe goed kapitaal wordt ingezet.
Free cash flow is harder to fake than earnings. | Vrije kasstroom is moeilijker te vervalsen dan winst.
Watch out for aggressive accounting. | Pas op voor agressieve boekhouding.
Stock-based compensation dilutes shareholders. | Beloning in aandelen verwatert aandeelhouders.
Convertible bonds can mean future dilution. | Converteerbare obligaties kunnen toekomstige verwatering betekenen.
Memory chips are a deeply cyclical business. | Geheugenchips zijn een sterk cyclische business.
The inventory cycle drives chip prices. | De voorraadcyclus bepaalt de chipprijzen.
Buy cyclicals when the news is worst. | Koop cyclische aandelen als het nieuws het slechtst is.
The AI supply chain runs through Taiwan. | De AI-toeleveringsketen loopt via Taiwan.
Geopolitical risk is priced in, at least partly. | Geopolitiek risico is, in elk geval deels, ingeprijsd.
A crisis in the strait would hit every asset. | Een crisis in de Straat zou alle activa raken.
Diversification is the only free lunch in investing. | Spreiding is de enige gratis lunch bij beleggen.
Corporate governance has improved in Taiwan. | Het ondernemingsbestuur in Taiwan is verbeterd.
Minority shareholders deserve better protection. | Minderheidsaandeelhouders verdienen betere bescherming.
Activist investors are rare in Asia. | Activistische beleggers zijn zeldzaam in Azië.
ESG ratings vary widely between providers. | ESG-scores verschillen sterk per aanbieder.
Beware of greenwashing. | Pas op voor greenwashing.
Read the prospectus, especially the risk section. | Lees het prospectus, vooral het deel over risico's.
Lock-up expiry can pressure a new stock. | Het aflopen van de lock-up kan een nieuw aandeel onder druk zetten.
Market manipulation still happens in small caps. | Marktmanipulatie komt nog steeds voor bij kleine fondsen.
Pump-and-dump schemes target beginners. | Pump-and-dumpconstructies richten zich op beginners.
Pig butchering scams have cost victims fortunes. | Varkensslachtersfraude heeft slachtoffers fortuinen gekost.
If they promise guaranteed returns, walk away. | Als ze gegarandeerd rendement beloven, loop dan weg.
High-frequency traders profit from tiny spreads. | Hoogfrequente handelaren verdienen aan minieme spreads.
Use limit orders in illiquid stocks. | Gebruik limietorders bij weinig verhandelde aandelen.
A market order can fill at a terrible price. | Een marktorder kan tegen een vreselijke prijs worden uitgevoerd.
Circuit breakers exist to stop panic. | Handelsstops bestaan om paniek te stoppen.
Flash crashes recover quickly, but not always. | Flitscrashes herstellen snel, maar niet altijd.
A robo-advisor can automate rebalancing. | Een robotadviseur kan het herbalanceren automatiseren.
An advisor with fiduciary duty must put you first. | Een adviseur met zorgplicht moet jouw belang voorop zetten.
Ask how your advisor gets paid. | Vraag hoe je adviseur betaald wordt.
The 4% rule is a starting point, not a guarantee. | De 4%-regel is een uitgangspunt, geen garantie.
Sequence risk matters most near retirement. | Volgorderisico speelt het meest rond je pensioen.
Reinvesting dividends drives long-term returns. | Dividend herbeleggen stuwt het rendement op lange termijn.
Total return is what really matters. | Het totaalrendement is waar het echt om gaat.
Your savings rate matters more than your returns at first. | In het begin is je spaarquote belangrijker dan je rendement.
Financial independence is about choices, not luxury. | Financiële onafhankelijkheid draait om keuzes, niet om luxe.
Black swans are rare, but they do happen. | Zwarte zwanen zijn zeldzaam, maar ze komen voor.
Survive first, then thrive. | Eerst overleven, dan floreren.
The market can stay irrational longer than you can stay solvent. | De markt kan langer irrationeel blijven dan jij solvabel kunt blijven.
Be fearful when others are greedy, and greedy when others are fearful. | Wees angstig als anderen hebzuchtig zijn, en hebzuchtig als anderen angstig zijn.
The biggest risk is not knowing what you own. | Het grootste risico is niet weten wat je bezit.
`,
});
