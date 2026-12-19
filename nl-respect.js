// 荷蘭文對照（Nederlands）：婉拒與文化尊重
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
addDutch("respect", {
  words: `
no | nee | Nee, dank je.
yes | ja | Ja, graag.
please | alsjeblieft | Ga alsjeblieft zitten.
thank you | dank je | Dank je dat je het vraagt.
sorry | sorry | Sorry, ik kan niet komen.
excuse me | pardon | Pardon, mag ik iets vragen?
maybe | misschien | Misschien een volgende keer.
next time | de volgende keer | Laten we het de volgende keer doen.
another time | een andere keer | Kunnen we een andere keer afspreken?
busy | druk | Ik heb het vanavond druk.
tired | moe | Ik ben vandaag een beetje moe.
full | vol | Ik zit vol, dank je.
enough | genoeg | Dat is genoeg voor mij.
kind | aardig | Dat is heel aardig van je.
nice | aardig; leuk | Leuk dat je het vraagt.
offer | het aanbod | Bedankt voor het aanbod.
invite | uitnodigen | Bedankt, maar ik kan niet komen. Nodig me de volgende keer uit!
invitation | de uitnodiging | Bedankt voor de uitnodiging.
can't | niet kunnen | Sorry, ik kan niet.
plan | het plan | Ik heb al plannen.
free | vrij | Zondag ben ik niet vrij.
time | de tijd | Ik heb vandaag geen tijd.
help | helpen | Ik zou graag helpen, maar ik kan niet.
understand | begrijpen | Ik begrijp het.
okay | oké | Het is oké. Maak je geen zorgen.
fine | prima | Dat is prima.
polite | beleefd | Het is beleefd om dank je te zeggen.
rude | onbeleefd | Het is onbeleefd om naar mensen te wijzen.
respect | respecteren | We respecteren elkaar.
different | verschillend | We komen van verschillende plekken.
same | hetzelfde | We zijn niet allemaal hetzelfde.
country | het land | Uit welk land kom je?
city | de stad | Ik ben opgegroeid in een grote stad.
hometown | de geboorteplaats | Mijn geboorteplaats ligt in het zuiden.
from | uit; van | Waar kom je vandaan?
language | de taal | Hoeveel talen spreek je?
accent | het accent | Ze heeft een zuidelijk accent.
culture | de cultuur | Ik leer graag over andere culturen.
custom | de gewoonte; het gebruik | Elk land heeft zijn eigen gebruiken.
food | het eten | Is er iets wat je niet eet?
eat | eten | Ik eet geen vlees.
meat | het vlees | Zit hier vlees in?
pork | het varkensvlees | Ik eet geen varkensvlees.
beef | het rundvlees | Sommige mensen eten geen rundvlees.
fish | de vis | Is vis goed voor jou?
vegetarian | vegetarisch; de vegetariër | Ik ben vegetariër.
vegan | veganistisch; de veganist | Ze is veganist, dus geen eieren of melk.
alcohol | de alcohol | Ik drink geen alcohol.
drink | het drankje | Ik neem gewoon een frisdrankje.
juice | het sap | Sap is prima voor mij.
tea | de thee | Wil je liever thee?
religion | de religie; de godsdienst | Op het werk praten we niet over religie.
faith | het geloof | Het geloof is heel belangrijk voor haar.
believe | geloven | Iedereen mag geloven wat hij wil.
pray | bidden | Hij bidt vijf keer per dag.
church | de kerk | Ze gaat op zondag naar de kerk.
temple | de tempel | Laten we de tempel bezoeken.
mosque | de moskee | Er staat een moskee bij het station.
God | God | Veel mensen geloven in God.
holiday | de feestdag | Wat is je favoriete feestdag?
festival | het feest; het festival | Het lantaarnfeest is prachtig.
Christmas | de kerst | Vrolijk kerstfeest!
New Year | het nieuwjaar | Gelukkig nieuwjaar!
gift | het cadeau | Bedankt voor het cadeau.
shoes | de schoenen | Doe je schoenen uit, alsjeblieft.
hat | de hoed; de pet | Mag ik mijn pet ophouden?
photo | de foto | Mag ik een foto maken?
quiet | stil | Wees binnen alsjeblieft stil.
hand | de hand | Gebruik je rechterhand om dingen aan te geven.
shake hands | een hand geven | Is het oké om een hand te geven?
bow | buigen | In Japan buigen mensen vaak.
hug | de knuffel | Mag ik je een knuffel geven?
smile | de glimlach | Een glimlach is in elke taal hetzelfde.
friendly | vriendelijk | De mensen hier zijn heel vriendelijk.
welcome | welkom | Je bent hier altijd welkom.
guest | de gast | Je bent onze gast.
host | de gastheer; de gastvrouw | Bedank de gastheer voordat je vertrekt.
share | delen | Mag ik een verhaal uit mijn land delen?
ask | vragen | Mag ik je iets vragen?
question | de vraag | Is dat een onbeleefde vraag?
answer | antwoorden | Je hoeft niet te antwoorden.
private | privé | Dat is een beetje privé.
age | de leeftijd | Vraag niet naar haar leeftijd.
money | het geld | Veel mensen praten niet graag over geld.
joke | de grap | Die grap is niet grappig.
funny | grappig | Hij is echt grappig.
feel | voelen; vinden | Wat vind jij daarvan?
mind | het erg vinden | Vind je het erg als ik hier ga zitten?
idea | het idee | Dat is een goed idee, maar nee, dank je.
choice | de keuze | Het is jouw keuze.
other | ander | Heb je nog andere ideeën?
again | opnieuw | Kun je het me later nog eens vragen?
later | later | Ik vertel het je later.
right now | nu | Ik kan nu niet praten.
really | echt | Ik kan echt niet, sorry.
honest | eerlijk | Eerlijk gezegd vind ik het niet mooi.
learn | leren | Ik wil meer leren over jouw cultuur.
teach | leren; onderwijzen | Kun je me een woord in jouw taal leren?
neighbor | de buurman; de buurvrouw | Onze nieuwe buurman komt uit India.
world | de wereld | Mensen komen hier van over de hele wereld.
`,
  phrases: `
No, thank you. | Nee, dank je.
No, thanks. I'm good. | Nee, dank je. Het is goed zo.
Thanks, but I can't. | Bedankt, maar ik kan niet.
Sorry, I can't come today. | Sorry, ik kan vandaag niet komen.
Maybe next time. | Misschien een volgende keer.
Can we do it another day? | Kunnen we het op een andere dag doen?
I'm busy tonight, sorry. | Ik heb het vanavond druk, sorry.
I already have plans. | Ik heb al plannen.
I'm full, thank you. | Ik zit vol, dank je.
It looks delicious, but I'm full. | Het ziet er heerlijk uit, maar ik zit vol.
Just a little, please. | Een klein beetje maar, graag.
That's enough, thank you. | Dat is genoeg, dank je.
I don't drink, but thank you. | Ik drink niet, maar dank je.
Can I have juice instead? | Mag ik in plaats daarvan sap?
Water is fine for me. | Water is prima voor mij.
I don't eat pork. | Ik eet geen varkensvlees.
I don't eat meat. | Ik eet geen vlees.
I'm vegetarian. Is there anything without meat? | Ik ben vegetariër. Is er iets zonder vlees?
Is there pork in this? | Zit hier varkensvlees in?
Does this have beef in it? | Zit hier rundvlees in?
Thank you for asking me. | Dank je dat je het me vraagt.
It's very kind of you. | Het is heel aardig van je.
I'd love to, but I can't. | Ik zou graag willen, maar ik kan niet.
I'm sorry, not this time. | Het spijt me, deze keer niet.
Please don't worry about it. | Maak je er alsjeblieft geen zorgen over.
It's okay. Don't worry. | Het is oké. Maak je geen zorgen.
That's fine. | Dat is prima.
I'll think about it. | Ik denk erover na.
Let me check and tell you later. | Ik kijk het even na en laat het je later weten.
Can I tell you tomorrow? | Mag ik het je morgen laten weten?
I'm not sure. Let me ask my family. | Ik weet het niet zeker. Ik vraag het even aan mijn familie.
I don't really like it, sorry. | Ik vind het niet echt lekker, sorry.
Not right now, thank you. | Nu even niet, dank je.
I can't help you today, sorry. | Ik kan je vandaag niet helpen, sorry.
Can someone else help you? | Kan iemand anders je helpen?
Thanks for understanding. | Bedankt voor je begrip.
Thanks anyway! | Toch bedankt!
No problem. | Geen probleem.
That sounds fun, but I can't. | Dat klinkt leuk, maar ik kan niet.
Where are you from? | Waar kom je vandaan?
Which part of the country are you from? | Uit welk deel van het land kom je?
What's your hometown like? | Hoe is je geboorteplaats?
How do you say "thank you" in your language? | Hoe zeg je "dank je" in jouw taal?
Can you teach me some words? | Kun je me een paar woorden leren?
How do you say your name? | Hoe spreek je je naam uit?
Did I say your name right? | Sprak ik je naam goed uit?
Sorry, can you say that again? | Sorry, kun je dat nog eens zeggen?
What's a popular food in your country? | Wat is een populair gerecht in jouw land?
I'd like to try food from your country. | Ik zou graag eten uit jouw land proberen.
What do people do for New Year in your country? | Wat doen mensen met Nieuwjaar in jouw land?
Is it the same in your country? | Is het in jouw land hetzelfde?
In my country, we do it like this. | In mijn land doen we het zo.
That's interesting! | Wat interessant!
I didn't know that. | Dat wist ik niet.
Thank you for telling me. | Bedankt dat je het me vertelt.
I want to learn about your culture. | Ik wil meer leren over jouw cultuur.
Can you show me how? | Kun je me laten zien hoe?
Is there anything you don't eat? | Is er iets wat je niet eet?
What can you eat? | Wat mag je eten?
Is this food okay for you? | Is dit eten goed voor jou?
Let's eat together. | Laten we samen eten.
Do you need a quiet place? | Heb je een rustige plek nodig?
Should I take off my shoes? | Moet ik mijn schoenen uitdoen?
Please take off your shoes. | Doe je schoenen uit, alsjeblieft.
Can I take a photo here? | Mag ik hier een foto maken?
Please don't take photos here. | Maak hier alsjeblieft geen foto's.
Please be quiet inside. | Wees binnen alsjeblieft stil.
Is it okay to come in? | Mag ik binnenkomen?
Can I sit here? | Mag ik hier zitten?
Do you celebrate Christmas? | Vier jij kerst?
Merry Christmas! | Vrolijk kerstfeest!
Happy New Year! | Gelukkig nieuwjaar!
Happy holidays! | Fijne feestdagen!
Enjoy your holiday! | Geniet van je vakantie!
What are you celebrating? | Wat vier je?
Is today a special day for you? | Is vandaag een bijzondere dag voor jou?
Thank you for inviting me. | Bedankt voor de uitnodiging.
Thank you for having me. | Bedankt voor je gastvrijheid.
You're welcome here anytime. | Je bent hier altijd welkom.
We're happy you're here. | We zijn blij dat je er bent.
Please make yourself at home. | Voel je alsjeblieft thuis.
Everyone is welcome. | Iedereen is welkom.
We're all different, and that's okay. | We zijn allemaal verschillend, en dat is oké.
I respect that. | Dat respecteer ik.
That's okay with me. | Dat is goed wat mij betreft.
Sorry, I didn't know. | Sorry, dat wist ik niet.
Sorry, I didn't mean that. | Sorry, zo bedoelde ik het niet.
I hope that's not rude. | Ik hoop dat dat niet onbeleefd is.
Is that a rude question? | Is dat een onbeleefde vraag?
You don't have to answer. | Je hoeft niet te antwoorden.
Sorry, that's private. | Sorry, dat is privé.
I'd rather not say. | Dat zeg ik liever niet.
Let's talk about something else. | Laten we over iets anders praten.
Please don't call him "the foreigner." | Noem hem alsjeblieft niet "de buitenlander".
Everyone has a name. | Iedereen heeft een naam.
A smile works in every language. | Een glimlach werkt in elke taal.
See you next time! | Tot de volgende keer!
Have a nice day! | Fijne dag!
Let's be friends. | Laten we vrienden zijn.
Thank you for being so kind. | Bedankt dat je zo aardig bent.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("respect", {
  words: `
turn down | afslaan | Ik moest de baan afslaan.
decline | afslaan; beleefd weigeren | Ze sloeg de uitnodiging beleefd af.
refuse | weigeren | Hij weigerde te antwoorden.
rain check | iets tegoed houden | Mag ik het tegoed houden?
pass | overslaan | Ik denk dat ik deze keer oversla.
not for me | niets voor mij | Bedankt, maar het is niets voor mij.
appreciate | waarderen | Ik waardeer het aanbod.
flattered | gevleid | Ik voel me gevleid, maar ik moet nee zeggen.
unfortunately | helaas | Helaas kan ik vrijdag niet komen.
make it | het halen; erbij kunnen zijn | Ik kan er helaas niet bij zijn.
I'm afraid | helaas | Ik heb het die dag helaas druk.
prior commitment | de eerdere afspraak | Ik heb al een eerdere afspraak.
schedule | de agenda | Mijn agenda zit deze week vol.
overloaded | overbelast | Ik ben op dit moment overbelast met werk.
bandwidth | de ruimte; de capaciteit | Ik heb geen ruimte voor nog een project.
boundary | de grens | Nee zeggen is een manier om een grens te stellen.
pressure | de druk | Voel je niet onder druk gezet om ja te zeggen.
guilty | schuldig | Voel je niet schuldig als je nee zegt.
excuse | het excuus; de smoes | Ik wil geen smoes verzinnen.
white lie | het leugentje om bestwil | Soms vertellen mensen een leugentje om bestwil om beleefd te zijn.
alternative | het alternatief | Mag ik een alternatief voorstellen?
instead | in plaats daarvan | Wat dacht je van koffie in plaats daarvan?
compromise | het compromis | Laten we een compromis zoeken.
suggestion | de suggestie | Bedankt voor de suggestie.
considerate | attent | Het was attent van je om het te vragen.
politely | beleefd | Ze zei beleefd nee.
firmly | vastberaden; stellig | Zeg vriendelijk maar stellig nee.
hesitate | aarzelen | Aarzel niet om nee te zeggen.
honestly | eerlijk gezegd | Eerlijk gezegd ben ik niet geïnteresseerd.
interested | geïnteresseerd | Bedankt, maar ik ben niet geïnteresseerd.
pushy | opdringerig | Sorry als ik opdringerig was.
sensitive | gevoelig | Dit is voor sommige mensen een gevoelig onderwerp.
offend | beledigen | Het was niet mijn bedoeling je te beledigen.
offensive | beledigend; kwetsend | Dat woord is kwetsend.
awkward | ongemakkelijk | Dat was een beetje ongemakkelijk.
misunderstanding | het misverstand | Ik denk dat er een misverstand is.
apologize | zich verontschuldigen | Mijn excuses als ik je van streek heb gemaakt.
background | de achtergrond | We hebben verschillende achtergronden.
region | de regio | Gebruiken verschillen van regio tot regio.
regional | regionaal | Dat is een regionaal gerecht.
local | de plaatselijke bewoner | Vraag een plaatselijke bewoner om advies.
dialect | het dialect | Mijn oma spreekt een plaatselijk dialect.
tradition | de traditie | Het is een familietraditie.
traditional | traditioneel | Ze droegen traditionele kleding.
etiquette | de etiquette | De tafeletiquette is in elk land anders.
gesture | het gebaar | Dat gebaar is in sommige landen onbeleefd.
eye contact | het oogcontact | In sommige culturen voelt te veel oogcontact onbeleefd.
personal space | de persoonlijke ruimte | Geef mensen wat persoonlijke ruimte.
stereotype | het stereotype | Dat is gewoon een stereotype.
assume | aannemen | Neem niet aan dat iedereen kerst viert.
generalize | generaliseren | Het is oneerlijk om over een heel land te generaliseren.
open-minded | ruimdenkend | Probeer ruimdenkend te zijn.
curious | nieuwsgierig | Ik ben nieuwsgierig naar jouw cultuur.
diverse | divers | Ons team is heel divers.
diversity | de diversiteit | We vieren diversiteit.
multicultural | multicultureel | Het is een multiculturele stad.
immigrant | de immigrant | Mijn ouders waren immigranten.
expat | de expat | Veel expats wonen in deze buurt.
religious | religieus; gelovig | Is hij gelovig?
believer | de gelovige | Ze is een overtuigd gelovige.
Christian | de christen | Hij is christen.
Catholic | katholiek | Haar familie is katholiek.
Muslim | de moslim | Veel van mijn collega's zijn moslim.
Buddhist | de boeddhist | Mijn oma is boeddhist.
Hindu | de hindoe | Het grootste deel van zijn familie is hindoe.
Jewish | joods | Haar familie is joods.
Sikh | de sikh | Veel sikhmannen dragen een tulband.
Taoist | taoïstisch | Dit is een taoïstische tempel.
atheist | de atheïst | Hij is atheïst, en dat is prima.
halal | halal | Is dit restaurant halal?
kosher | koosjer | Ze eten alleen koosjer eten.
Ramadan | de ramadan | Tijdens de ramadan vasten veel moslims van zonsopgang tot zonsondergang.
fast | vasten | Ze vast vandaag.
prayer | het gebed | Hij heeft een rustige plek nodig om te bidden.
prayer room | de gebedsruimte | Het vliegveld heeft een gebedsruimte.
headscarf | de hoofddoek | Ze draagt een hoofddoek.
turban | de tulband | Hij draagt een tulband.
dress code | de kledingvoorschriften | De tempel heeft kledingvoorschriften.
cover up | bedekken | Bedek binnen alsjeblieft je schouders.
Lunar New Year | het Chinees Nieuwjaar | Met Chinees Nieuwjaar gaan we bij familie langs.
Diwali | Divali | Divali is het lichtjesfeest.
Eid | het Suikerfeest | Eid Mubarak! Fijn Suikerfeest!
Hanukkah | Chanoeka | Ze steken kaarsjes aan voor Chanoeka.
Easter | Pasen | Met Pasen hebben we een uitgebreide lunch.
Sabbath | de sabbat | Hij werkt niet op de sabbat.
incense | de wierook | Mensen branden wierook in de tempel.
ancestor | de voorouder | We eren onze voorouders.
belief | de overtuiging; het geloof | Ik respecteer je overtuigingen.
spiritual | spiritueel | Ik ben spiritueel, maar niet religieus.
respectful | respectvol | Wees alsjeblieft respectvol in de tempel.
appropriate | gepast | Is het gepast om wijn mee te nemen?
inappropriate | ongepast | Die grap was ongepast.
taboo | het taboe | Is het taboe om hierover te praten?
superstition | het bijgeloof | Het is een oud bijgeloof.
accommodate | rekening houden met | We kunnen rekening houden met speciale diëten.
dietary restriction | het dieetvoorschrift | Heb je dieetwensen?
allergic | allergisch | Ik ben allergisch voor noten.
gently | voorzichtig; zacht | Zeg het voorzichtig, maar zeg het duidelijk.
worldview | het wereldbeeld | We hebben heel verschillende wereldbeelden.
foreigner | de buitenlander | Hij wil niet "de buitenlander" genoemd worden.
`,
  phrases: `
Thanks for asking, but I'll have to pass. | Bedankt voor de vraag, maar ik moet het helaas overslaan.
Can I take a rain check? | Mag ik het tegoed houden?
I'm afraid I can't make it on Friday. | Ik kan vrijdag helaas niet.
I have a prior commitment that day. | Ik heb die dag al een andere afspraak.
I appreciate the offer, but I'm going to say no. | Ik waardeer het aanbod, maar ik ga nee zeggen.
That sounds great, but it's not for me. | Dat klinkt geweldig, maar het is niets voor mij.
I'd love to help, but my schedule is full this week. | Ik zou graag helpen, maar mijn agenda zit deze week vol.
I can't take on anything else right now. | Ik kan er op dit moment niets meer bij hebben.
Let me check my calendar and get back to you. | Ik kijk even in mijn agenda en laat het je weten.
Can I let you know by tomorrow? | Mag ik het je morgen laten weten?
I'm not comfortable with that. | Daar voel ik me niet prettig bij.
I'd prefer not to. | Ik doe het liever niet.
I'm going to sit this one out. | Deze keer doe ik niet mee.
Not this time, but please ask me again. | Deze keer niet, maar vraag het me alsjeblieft nog eens.
How about coffee next week instead? | Wat dacht je van koffie volgende week?
I can't come to dinner, but I can join you for dessert. | Ik kan niet komen eten, maar ik kan wel aanschuiven voor het toetje.
I can't do all of it, but I can do part of it. | Ik kan niet alles doen, maar wel een deel.
I can help on Monday, but not today. | Ik kan maandag helpen, maar vandaag niet.
Unfortunately, I'm not available that day. | Helaas ben ik die dag niet beschikbaar.
I'm flattered, but I'm not interested. | Ik voel me gevleid, maar ik ben niet geïnteresseerd.
No, really, I'm fine. Thank you. | Nee, echt, het is goed zo. Dank je.
I've already eaten, thank you. | Ik heb al gegeten, dank je.
Thank you, but I don't drink alcohol. | Dank je, maar ik drink geen alcohol.
I'll just have a soft drink, thanks. | Ik neem gewoon een frisdrankje, dank je.
I'm driving, so no alcohol for me. | Ik moet rijden, dus geen alcohol voor mij.
I don't drink for religious reasons. | Ik drink niet vanwege mijn geloof.
I'm fasting today, but please go ahead and eat. | Ik vast vandaag, maar eet gerust.
Please don't feel bad. Enjoy your meal. | Voel je alsjeblieft niet bezwaard. Eet smakelijk.
Do you have any dietary restrictions? | Heb je dieetwensen?
I'm allergic to peanuts. Is there any in this? | Ik ben allergisch voor pinda's. Zitten die hierin?
Is this restaurant halal? | Is dit restaurant halal?
Is there a vegetarian option? | Is er een vegetarische optie?
We can order something without pork. | We kunnen iets zonder varkensvlees bestellen.
Is there a prayer room in the building? | Is er een gebedsruimte in het gebouw?
Do you need some time for prayer? | Heb je even tijd nodig om te bidden?
Let me know if you need a quiet room. | Laat het me weten als je een rustige ruimte nodig hebt.
When does Ramadan start this year? | Wanneer begint de ramadan dit jaar?
Would you like to join us for dinner after sunset? | Wil je na zonsondergang met ons mee-eten?
Should I wear anything special? | Moet ik iets speciaals aantrekken?
Is there a dress code at the temple? | Zijn er kledingvoorschriften in de tempel?
Please cover your shoulders and knees. | Bedek alsjeblieft je schouders en knieën.
In many mosques, women cover their hair. | In veel moskeeën bedekken vrouwen hun haar.
Is it okay to bring wine as a gift? | Is het gepast om wijn als cadeau mee te nemen?
What's a good gift for this festival? | Wat is een goed cadeau voor dit feest?
How do you celebrate Diwali? | Hoe vier je Divali?
Happy Diwali! | Fijne Divali!
Eid Mubarak! | Eid Mubarak! Fijn Suikerfeest!
Happy Lunar New Year! | Gelukkig Chinees Nieuwjaar!
Happy Hanukkah! | Fijne Chanoeka!
I'm not religious, but I'd love to see the temple. | Ik ben niet religieus, maar ik zou de tempel graag zien.
I respect your beliefs, even if I don't share them. | Ik respecteer je overtuigingen, ook al deel ik ze niet.
Different people believe different things. | Verschillende mensen geloven verschillende dingen.
I didn't mean to offend you. | Het was niet mijn bedoeling je te beledigen.
I'm sorry if that came out wrong. | Sorry als dat verkeerd overkwam.
I think there's been a misunderstanding. | Ik denk dat er een misverstand is.
Let me say that another way. | Laat me het op een andere manier zeggen.
What's the polite way to say this? | Hoe zeg je dit op een beleefde manier?
Is it rude to do this in your culture? | Is het onbeleefd om dit te doen in jouw cultuur?
How do people greet each other in your country? | Hoe begroeten mensen elkaar in jouw land?
Do people shake hands or bow? | Geven mensen elkaar een hand of buigen ze?
Is it okay to hug? | Is het oké om te knuffelen?
In some cultures, too much eye contact is rude. | In sommige culturen is te veel oogcontact onbeleefd.
That gesture means something else here. | Dat gebaar betekent hier iets anders.
Please don't point at people. | Wijs alsjeblieft niet naar mensen.
In Japan, people give business cards with both hands. | In Japan geven mensen visitekaartjes met twee handen aan.
Customs are different in the north and the south. | De gebruiken verschillen in het noorden en het zuiden.
Every region has its own dialect. | Elke regio heeft zijn eigen dialect.
My grandparents speak Taiwanese at home. | Mijn grootouders spreken thuis Taiwanees.
Where did you grow up? | Waar ben je opgegroeid?
What do you miss most about home? | Wat mis je het meest van thuis?
How long have you lived here? | Hoe lang woon je hier al?
It must be hard living so far from home. | Het moet moeilijk zijn om zo ver van huis te wonen.
Don't assume everyone celebrates Christmas. | Neem niet aan dat iedereen kerst viert.
That's a stereotype. | Dat is een stereotype.
Not everyone from that country is the same. | Niet iedereen uit dat land is hetzelfde.
We shouldn't generalize. | We moeten niet generaliseren.
Let's keep an open mind. | Laten we een open blik houden.
I'm curious. Can I ask about your culture? | Ik ben nieuwsgierig. Mag ik je iets over je cultuur vragen?
Feel free to say no if you don't want to answer. | Zeg gerust nee als je niet wilt antwoorden.
Sorry if I'm being too personal. | Sorry als ik te persoonlijk ben.
I'd rather not talk about religion at work. | Ik praat op het werk liever niet over religie.
Let's keep politics out of this. | Laten we de politiek hierbuiten houden.
I don't want to make a big deal of it. | Ik wil er geen groot punt van maken.
It's not a big deal. Don't worry. | Het is niet erg. Maak je geen zorgen.
That joke was a bit inappropriate. | Die grap was een beetje ongepast.
Some words can be really offensive. | Sommige woorden kunnen echt kwetsend zijn.
Please don't feel pressure to say yes. | Voel je alsjeblieft niet verplicht om ja te zeggen.
You don't need to give a reason. | Je hoeft geen reden te geven.
Saying no doesn't make you a bad person. | Nee zeggen maakt je geen slecht mens.
Don't feel guilty about it. | Voel je er niet schuldig over.
I'd rather say no now than let you down later. | Ik zeg liever nu nee dan dat ik je later teleurstel.
I was being too pushy. Sorry. | Ik was te opdringerig. Sorry.
Thanks for respecting my decision. | Bedankt dat je mijn beslissing respecteert.
Thanks for being so understanding. | Bedankt voor je begrip.
I'm happy to help, just not this week. | Ik help graag, alleen niet deze week.
I'll have to say no to this one. | Hier moet ik helaas nee tegen zeggen.
Let me sleep on it. | Ik slaap er een nachtje over.
That's not really my thing. | Dat is niet echt mijn ding.
I'm trying to cut back, so I'll skip dessert. | Ik probeer te minderen, dus ik sla het toetje over.
Thanks for thinking of me, though. | Toch bedankt dat je aan me dacht.
`,
});

// ---------- 高級 Advanced ----------
addDutch("respect", {
  words: `
diplomatic | diplomatiek | Ze gaf een diplomatiek antwoord.
tactful | tactvol | Wees tactvol als je nee zegt.
tact | de tact | Hij handelde het met tact af.
graciously | hoffelijk | Ze sloeg het hoffelijk af.
cushion | verzachten | Verzacht het nee met een bedankje.
soften the blow | de klap verzachten | Begin met iets positiefs om de klap te verzachten.
hedge | eromheen draaien | Draai er niet te veel omheen, anders weten mensen je antwoord niet.
noncommittal | vrijblijvend; ontwijkend | Hij gaf een ontwijkend antwoord.
assertive | assertief | Assertief zijn is niet hetzelfde als onbeleefd zijn.
passive-aggressive | passief-agressief | Die opmerking klonk passief-agressief.
people-pleaser | de pleaser | Ik ben een pleaser, dus nee zeggen is moeilijk.
overcommit | te veel hooi op je vork nemen | Ik neem vaak te veel hooi op mijn vork.
spread too thin | te veel tegelijk doen | Ik doe op dit moment te veel tegelijk.
reciprocate | iets terugdoen | Ik zou graag een andere keer iets terugdoen.
counteroffer | het tegenvoorstel | Mag ik een tegenvoorstel doen?
non-negotiable | niet onderhandelbaar | Gebedstijd is voor hem niet onderhandelbaar.
face | het gezicht; de eer | In veel Aziatische culturen is gezichtsbehoud heel belangrijk.
save face | gezichtsverlies voorkomen | Geef hem een manier om gezichtsverlies te voorkomen.
lose face | gezichtsverlies lijden | Niemand wil in het openbaar gezichtsverlies lijden.
high-context culture | de hoge-contextcultuur | In een hoge-contextcultuur geven mensen een nee vaak indirect aan.
low-context culture | de lage-contextcultuur | In een lage-contextcultuur zeggen mensen precies wat ze bedoelen.
indirect | indirect | Een indirect nee kan klinken als misschien.
direct | direct | Sommige culturen geven de voorkeur aan een direct antwoord.
read between the lines | tussen de regels door lezen | Je moet tussen de regels door lezen.
nuance | de nuance | Let op de nuance.
cultural sensitivity | de culturele sensitiviteit | Culturele sensitiviteit is essentieel in internationale teams.
cultural awareness | het cultureel bewustzijn | De training vergrootte ons cultureel bewustzijn.
intercultural | intercultureel | Interculturele communicatie vraagt oefening.
cross-cultural | intercultureel | Interculturele misverstanden komen vaak voor.
culture shock | de cultuurschok | Ik had een cultuurschok in mijn eerste maand.
ethnocentric | etnocentrisch | Probeer niet etnocentrisch te zijn.
unconscious bias | het onbewuste vooroordeel | Iedereen heeft wel onbewuste vooroordelen.
microaggression | de microagressie | "Waar kom je echt vandaan?" kan als een microagressie voelen.
prejudice | het vooroordeel | Vooroordelen komen vaak voort uit angst.
discrimination | de discriminatie | Religieuze discriminatie is in veel landen verboden.
inclusive | inclusief | Gebruik inclusieve taal.
inclusion | de inclusie | Diversiteit en inclusie horen bij elkaar.
marginalized | gemarginaliseerd | Luister naar gemarginaliseerde stemmen.
minority | de minderheid | Ze zijn een minderheid in dit land.
Indigenous | inheems | Taiwan heeft zestien officieel erkende inheemse volken.
ethnicity | de etniciteit | Raad niet naar iemands etniciteit.
heritage | het erfgoed; de afkomst | Ze is trots op haar afkomst.
assimilate | assimileren | Sommige immigranten voelen druk om te assimileren.
integrate | integreren | Het kostte tijd om in de gemeenschap te integreren.
interfaith | interreligieus | Ze organiseerden een interreligieus diner.
secular | seculier | De school is seculier.
devout | vroom | Zijn ouders zijn vrome katholieken.
observant | praktiserend; streng in de leer | Ze is erg praktiserend, dus ze houdt de sabbat.
practicing | praktiserend | Ben je een praktiserend moslim?
convert | zich bekeren | Hij bekeerde zich tot het boeddhisme.
denomination | het kerkgenootschap | Tot welk kerkgenootschap behoort je kerk?
pilgrimage | de pelgrimstocht | Miljoenen moslims maken een pelgrimstocht naar Mekka.
sacred | heilig | Deze berg is heilig voor de plaatselijke bevolking.
holy | heilig | Jeruzalem is een heilige stad voor drie religies.
ritual | het ritueel | Het ritueel heeft een diepe betekenis.
worship | aanbidden; eredienst houden | Mensen aanbidden op veel verschillende manieren.
place of worship | het gebedshuis | Kleed je bescheiden in elk gebedshuis.
modest | bescheiden; zedig | Binnen wordt bedekkende kleding verwacht.
dietary law | de spijswet | Koosjer eten volgt de joodse spijswetten.
abstain | zich onthouden | Veel moslims onthouden zich van alcohol.
vow | de gelofte | Hij legde de gelofte af geen vlees te eten.
offering | het offer | Eet de offers op het altaar niet op.
blasphemous | godslasterlijk | Die grap kan als godslasterlijk worden gezien.
proselytize | bekeren; zieltjes winnen | Ga op het werk alsjeblieft niet aan zieltjeswinnerij doen.
agree to disagree | het erover eens zijn dat je het oneens bent | Laten we het erover eens zijn dat we het oneens zijn.
common ground | de gemeenschappelijke basis | Laten we een gemeenschappelijke basis zoeken.
tolerance | de tolerantie | Tolerantie is het minimum; respect is beter.
coexist | naast elkaar bestaan | Veel geloven bestaan hier vreedzaam naast elkaar.
pluralism | het pluralisme | Religieus pluralisme hoort bij de geschiedenis van de stad.
freedom of religion | de godsdienstvrijheid | Godsdienstvrijheid wordt beschermd door de grondwet.
reasonable accommodation | de redelijke aanpassing | Het bedrijf trof een redelijke aanpassing voor haar gebedstijden.
holy day | de religieuze feestdag | Hij neemt vrij op religieuze feestdagen.
Lent | de vastentijd | Ze laat snoep staan tijdens de vastentijd.
Yom Kippur | Jom Kipoer | Jom Kipoer is een vastendag.
lunar calendar | de maankalender | Veel feesten volgen de maankalender.
Ghost Month | de Spokenmaand | Sommige mensen verhuizen liever niet tijdens de Spokenmaand.
filial piety | de kinderlijke plicht | Kinderlijke plicht is een belangrijke waarde in de Chinese cultuur.
hierarchy | de hiërarchie | Respect voor hiërarchie is sterk in sommige kantoren.
seniority | de anciënniteit | Anciënniteit is belangrijk in veel Aziatische bedrijven.
punctuality | de stiptheid | Opvattingen over stiptheid verschillen per cultuur.
small talk | de smalltalk | Smalltalk is hier belangrijk voordat je over zaken praat.
icebreaker | de ijsbreker | Eten is een prima ijsbreker.
touchy subject | het gevoelige onderwerp | Politiek is een gevoelig onderwerp.
steer clear | vermijden; wegblijven van | Vermijd religie en politiek tijdens het eten.
change the subject | van onderwerp veranderen | Laten we van onderwerp veranderen.
deflect | afwenden; ontwijken | Hij ontweek de vraag met een grap.
benefit of the doubt | het voordeel van de twijfel | Geef ze het voordeel van de twijfel.
good intentions | de goede bedoelingen | Hij had goede bedoelingen.
well-meaning | goedbedoeld | Het was een goedbedoelde vraag.
come across | overkomen | Ik wilde niet onbeleefd overkomen.
tone-deaf | ongevoelig; wereldvreemd | De advertentie was ongevoelig.
faux pas | de blunder; de faux pas | Schoenen aanhouden binnen was een faux pas.
condescending | neerbuigend | Probeer niet neerbuigend te klinken.
patronizing | betuttelend | Dat was een beetje betuttelend.
empathy | de empathie | Toon empathie, geen medelijden.
humility | de bescheidenheid | Benader andere culturen met bescheidenheid.
reservation | het voorbehoud; de bedenking | Ik heb wat bedenkingen.
regretfully | tot mijn spijt | Tot mijn spijt moet ik afslaan.
with all due respect | met alle respect | Met alle respect, ik ben het er niet mee eens.
take it personally | het persoonlijk opvatten | Vat het alsjeblieft niet persoonlijk op.
no hard feelings | geen wrok | Geen wrok, hoop ik.
burn bridges | schepen achter je verbranden | Je kunt nee zeggen zonder je schepen achter je te verbranden.
leave the door open | de deur openhouden | Ik wil de deur openhouden voor de toekomst.
`,
  phrases: `
I'm honored that you thought of me, but I'll have to decline. | Ik voel me vereerd dat je aan me dacht, maar ik moet het afslaan.
Regretfully, I must decline your kind invitation. | Tot mijn spijt moet ik uw vriendelijke uitnodiging afslaan.
I'm going to have to say no, but thank you for considering me. | Ik moet helaas nee zeggen, maar bedankt dat je aan me dacht.
I'd hate to commit to something I can't do well. | Ik zou me niet graag vastleggen op iets wat ik niet goed kan doen.
I'm stretched too thin to give this the attention it deserves. | Ik doe te veel tegelijk om dit de aandacht te geven die het verdient.
I don't have the bandwidth to take this on right now. | Ik heb op dit moment geen ruimte om dit op me te nemen.
If I say yes, I'll be letting someone else down. | Als ik ja zeg, laat ik iemand anders in de steek.
Could we revisit this next quarter? | Kunnen we hier volgend kwartaal op terugkomen?
I'd like to leave the door open for the future. | Ik wil de deur openhouden voor de toekomst.
I can't lead the project, but I'd be happy to review the final draft. | Ik kan het project niet leiden, maar ik wil de definitieve versie graag nalezen.
Let me suggest someone who'd be a better fit. | Laat me iemand voorstellen die beter geschikt is.
That's not something I'm able to do, but here's what I can offer. | Dat kan ik niet doen, maar dit kan ik wel aanbieden.
I'm not in a position to agree to that. | Ik ben niet in een positie om daarmee in te stemmen.
That's a hard no for me, I'm afraid. | Voor mij is dat helaas een duidelijk nee.
I've thought it over, and my answer is still no. | Ik heb erover nagedacht, en mijn antwoord is nog steeds nee.
I know this isn't what you wanted to hear. | Ik weet dat dit niet is wat je wilde horen.
I hope you understand. No hard feelings. | Ik hoop dat je het begrijpt. Geen wrok.
Please don't take it personally. | Vat het alsjeblieft niet persoonlijk op.
I want to be upfront with you rather than make excuses. | Ik wil liever eerlijk tegen je zijn dan smoesjes verzinnen.
A clear no is kinder than a vague maybe. | Een duidelijk nee is vriendelijker dan een vaag misschien.
Saying no to this lets me say yes to what matters. | Door hier nee tegen te zeggen, kan ik ja zeggen tegen wat ertoe doet.
As a people-pleaser, I've had to learn to say no. | Als pleaser heb ik moeten leren nee te zeggen.
Being assertive doesn't mean being aggressive. | Assertief zijn betekent niet agressief zijn.
You can be firm and still be kind. | Je kunt stellig en toch vriendelijk zijn.
Start with appreciation, give a brief reason, then offer an alternative. | Begin met waardering, geef een korte reden en bied dan een alternatief.
You don't owe anyone a long explanation. | Je bent niemand een lange uitleg verschuldigd.
In many East Asian cultures, people rarely say "no" directly. | In veel Oost-Aziatische culturen zeggen mensen zelden direct nee.
"That might be difficult" often means "no." | "Dat wordt misschien lastig" betekent vaak nee.
"I'll think about it" can be a polite refusal. | "Ik denk erover na" kan een beleefde weigering zijn.
In a high-context culture, you have to read between the lines. | In een hoge-contextcultuur moet je tussen de regels door lezen.
In a low-context culture, people expect you to say what you mean. | In een lage-contextcultuur verwachten mensen dat je zegt wat je bedoelt.
What sounds polite in one language can sound rude in another. | Wat in de ene taal beleefd klinkt, kan in een andere onbeleefd klinken.
A direct answer isn't always a rude one. | Een direct antwoord is niet altijd een onbeleefd antwoord.
Give people a way to save face. | Geef mensen een manier om gezichtsverlies te voorkomen.
Avoid correcting a senior colleague in front of others. | Verbeter een oudere collega niet waar anderen bij zijn.
Raise it privately so no one loses face. | Breng het onder vier ogen ter sprake, zodat niemand gezichtsverlies lijdt.
Seniority still matters a lot in some workplaces. | Anciënniteit telt op sommige werkplekken nog steeds zwaar.
Small talk comes first; business comes later. | Eerst smalltalk, daarna zaken.
Attitudes toward punctuality vary from culture to culture. | Opvattingen over stiptheid verschillen van cultuur tot cultuur.
Silence in a meeting doesn't always mean agreement. | Stilte in een vergadering betekent niet altijd instemming.
Ask open questions rather than making assumptions. | Stel open vragen in plaats van aannames te doen.
Avoid judging other cultures by your own standards. | Beoordeel andere culturen niet naar je eigen maatstaven.
We all have unconscious biases, so check yours. | We hebben allemaal onbewuste vooroordelen, dus controleer de jouwe.
"Where are you really from?" can feel like a microaggression. | "Waar kom je echt vandaan?" kan als een microagressie voelen.
Treat people as individuals, not as representatives of a whole country. | Behandel mensen als individuen, niet als vertegenwoordigers van een heel land.
No one can speak for an entire culture. | Niemand kan namens een hele cultuur spreken.
Taiwan is home to sixteen officially recognized Indigenous peoples. | Taiwan telt zestien officieel erkende inheemse volken.
Learn to pronounce people's names correctly. | Leer de namen van mensen correct uit te spreken.
Respect the traditions of the places you visit. | Respecteer de tradities van de plaatsen die je bezoekt.
I'd love to learn more, if you're happy to share. | Ik zou er graag meer over leren, als je het wilt delen.
Let's agree to disagree and move on. | Laten we het erover eens zijn dat we het oneens zijn, en verdergaan.
We may not share the same faith, but we share the same values. | We delen misschien niet hetzelfde geloof, maar wel dezelfde waarden.
Let's focus on our common ground. | Laten we ons richten op wat we gemeen hebben.
Tolerance is a start, but real respect goes further. | Tolerantie is een begin, maar echt respect gaat verder.
Freedom of religion includes the freedom not to believe. | Godsdienstvrijheid omvat ook de vrijheid om niet te geloven.
Please don't try to convert your coworkers. | Probeer alsjeblieft niet je collega's te bekeren.
Religious holidays should be respected, even if they aren't public holidays. | Religieuze feestdagen moeten worden gerespecteerd, ook als het geen officiële feestdagen zijn.
Let's avoid scheduling meetings at midday on Fridays, when some colleagues attend prayers. | Laten we op vrijdagmiddag geen vergaderingen plannen, want dan gaan sommige collega's naar het gebed.
During Ramadan, let's hold the team dinner after sunset. | Laten we tijdens de ramadan het teamdiner na zonsondergang houden.
We should offer halal and vegetarian options at the event. | We moeten op het evenement halal en vegetarische opties aanbieden.
Label the dishes so people know what's in them. | Zet etiketten bij de gerechten, zodat mensen weten wat erin zit.
Not everyone drinks, so don't make alcohol the center of the event. | Niet iedereen drinkt, dus maak alcohol niet het middelpunt van het evenement.
The company provided a prayer room as a reasonable accommodation. | Het bedrijf richtte als redelijke aanpassing een gebedsruimte in.
He's a devout Hindu, so he doesn't eat beef. | Hij is een vrome hindoe, dus hij eet geen rundvlees.
Many observant Jews rest from work on the Sabbath. | Veel praktiserende joden werken niet op de sabbat.
Many Sikhs keep their hair uncut as part of their faith. | Veel sikhs knippen hun haar niet als onderdeel van hun geloof.
Wearing a headscarf is a personal choice for many women. | Voor veel vrouwen is het dragen van een hoofddoek een persoonlijke keuze.
Ask before you touch someone's religious items. | Vraag het voordat je iemands religieuze voorwerpen aanraakt.
Don't take or eat the offerings on the altar. | Pak of eet de offers op het altaar niet.
In Taiwan, some people avoid swimming or moving house during Ghost Month. | In Taiwan gaan sommige mensen tijdens de Spokenmaand niet zwemmen of verhuizen.
Filial piety shapes many family decisions here. | Kinderlijke plicht bepaalt hier veel familiebeslissingen.
I'm spiritual, but I don't follow any particular religion. | Ik ben spiritueel, maar ik volg geen bepaalde religie.
I was raised Catholic, but I'm not practicing anymore. | Ik ben katholiek opgevoed, maar ik praktiseer niet meer.
I don't share your beliefs, but I respect your right to them. | Ik deel je overtuigingen niet, maar ik respecteer je recht erop.
That comment came across as condescending, even if you didn't mean it. | Die opmerking kwam neerbuigend over, ook al bedoelde je het niet zo.
I'm sure it was well-meaning, but it felt a bit patronizing. | Het was vast goedbedoeld, maar het voelde een beetje betuttelend.
Let's give him the benefit of the doubt. | Laten we hem het voordeel van de twijfel geven.
Intent matters, but impact matters too. | De bedoeling telt, maar het effect ook.
If you make a faux pas, apologize sincerely and learn from it. | Als je een blunder maakt, bied dan oprecht je excuses aan en leer ervan.
A sincere apology goes a long way. | Een oprechte verontschuldiging doet veel.
Approach unfamiliar customs with curiosity and humility. | Benader onbekende gebruiken met nieuwsgierigheid en bescheidenheid.
Culture shock usually fades after a few months. | Een cultuurschok verdwijnt meestal na een paar maanden.
Integration is a two-way street. | Integratie is tweerichtingsverkeer.
No one should have to give up their heritage to fit in. | Niemand zou zijn afkomst moeten opgeven om erbij te horen.
Diversity is a fact; inclusion is a choice. | Diversiteit is een feit; inclusie is een keuze.
Use inclusive language, like "holiday party" instead of "Christmas party." | Gebruik inclusieve taal, zoals "eindejaarsfeest" in plaats van "kerstfeest".
Religious discrimination at work is against the law in many countries. | Religieuze discriminatie op het werk is in veel landen verboden.
Treat every faith, and no faith, with equal respect. | Behandel elk geloof, en ook ongeloof, met evenveel respect.
Politics and religion are touchy subjects at the dinner table. | Politiek en religie zijn gevoelige onderwerpen aan tafel.
Steer clear of sensitive topics until you know people well. | Vermijd gevoelige onderwerpen tot je mensen goed kent.
If a conversation gets heated, change the subject gracefully. | Als een gesprek verhit raakt, verander dan elegant van onderwerp.
He deflected the question with a joke, which was very diplomatic. | Hij ontweek de vraag met een grap, wat heel diplomatiek was.
With all due respect, I see it differently. | Met alle respect, ik zie het anders.
I hear you, and I'd like to share another view. | Ik hoor wat je zegt, en ik wil graag een andere kijk delen.
Let's find a solution that works for everyone. | Laten we een oplossing zoeken die voor iedereen werkt.
Empathy means trying to see the world through someone else's eyes. | Empathie betekent proberen de wereld door de ogen van een ander te zien.
Respect costs nothing. | Respect kost niets.
Saying no is a complete sentence. | Nee is een volledige zin.
I'd rather disappoint you now than make a promise I can't keep. | Ik stel je liever nu teleur dan dat ik een belofte doe die ik niet kan nakomen.
Thank you for your understanding and your grace. | Bedankt voor je begrip en je hoffelijkheid.
`,
});
