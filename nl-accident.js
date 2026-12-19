// 荷蘭文對照（Nederlands）：交通事故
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
addDutch("accident", {
  words: `
accident | het ongeluk | Er is een ongeluk gebeurd.
car accident | het auto-ongeluk | Ik zag een auto-ongeluk.
crash | botsen | De twee auto's botsten.
hit | aanrijden | Een auto heeft mijn scooter aangereden.
scooter | de scooter | Ik ga met de scooter naar mijn werk.
motorcycle | de motor | Zijn motor viel om.
bike | de fiets | Ze viel van haar fiets.
car | de auto | Mijn auto is beschadigd.
truck | de vrachtwagen | Een vrachtwagen sloeg rechtsaf.
bus | de bus | De bus stopte plotseling.
taxi | de taxi | De taxi reed tegen een paal.
driver | de bestuurder | De bestuurder is in orde.
rider | de berijder | De berijder raakte gewond.
pedestrian | de voetganger | Er stak een voetganger over.
hurt | gewond; pijn hebben | Ben je gewond?
injured | gewond | Twee mensen raakten gewond.
bleeding | bloeden | Hij bloedt.
pain | de pijn | Ik heb pijn in mijn nek.
broken arm | de gebroken arm | Ze heeft een gebroken arm.
scratch | de schram | Het is maar een schrammetje.
bruise | de blauwe plek | Ik heb een grote blauwe plek.
ambulance | de ambulance | Bel een ambulance!
police | de politie | Bel de politie.
police officer | de agent | De agent stelde vragen.
110 | 110 (politie in Taiwan) | Bel 110 voor de politie.
119 | 119 (ambulance in Taiwan) | Bel 119 voor een ambulance.
hospital | het ziekenhuis | Breng hem naar het ziekenhuis.
help | de hulp | Help!
okay | in orde; oké | Gaat het?
stop | stoppen | Stop de auto!
brake | remmen; de rem | Ik trapte op de rem.
slow down | afremmen; langzamer gaan | Rustig aan!
fast | snel; hard | Hij reed te hard.
speed | de snelheid | Hoe hard reed u?
red light | het rode licht | Rijd nooit door rood.
green light | het groene licht | Ik had groen licht.
traffic light | het verkeerslicht | Het verkeerslicht was kapot.
crosswalk | het zebrapad | Ze liep op het zebrapad.
intersection | het kruispunt | Het gebeurde op het kruispunt.
corner | de hoek; de bocht | De auto kwam de hoek om.
lane | de rijstrook | Hij wisselde plotseling van rijstrook.
road | de weg | De weg was druk.
rain | regenen | Het regende hard.
wet | nat | De weg was nat.
slippery | glad | De weg is glad.
night | de nacht | Het was laat in de nacht.
dark | donker | De straat was donker.
helmet | de helm | Draag altijd een helm.
seat belt | de veiligheidsgordel | Doe je veiligheidsgordel om.
license | het rijbewijs | Laat me uw rijbewijs zien.
ID | het identiteitsbewijs | Heeft u een identiteitsbewijs?
phone number | het telefoonnummer | Laten we telefoonnummers uitwisselen.
name | de naam | Hoe heet u?
photo | de foto | Maak een foto.
picture | de foto | Maak foto's van beide auto's.
witness | de getuige | Was er een getuige?
see | zien | Heeft u gezien wat er gebeurde?
fault | de schuld | Het was niet mijn schuld.
sorry | sorry; het spijt me | Het spijt me heel erg.
careful | voorzichtig | Wees voorzichtig als je oversteekt.
cross | oversteken | Kijk naar beide kanten voordat je oversteekt.
side | de kant | Ga aan de kant.
move | bewegen; verplaatsen | Verplaats hem niet.
damage | de schade | Is er schade?
dent | de deuk | Er zit een deuk in het portier.
bumper | de bumper | De bumper is eraf gevallen.
mirror | de spiegel | De spiegel is kapot.
window | het raam; de ruit | De ruit is versplinterd.
tire | de band | De band is lek.
fix | repareren | Hoeveel kost het om het te repareren?
pay | betalen | Wie gaat er betalen?
money | het geld | Hij wil geld.
insurance | de verzekering | Bent u verzekerd?
garage | de garage | Breng de auto naar een garage.
tow truck | de takelwagen | We hebben een takelwagen nodig.
traffic jam | de file | Het ongeluk veroorzaakte een file.
horn | de claxon | Hij gebruikte zijn claxon.
honk | toeteren | Niet toeteren.
turn left | linksaf slaan | De auto probeerde linksaf te slaan.
turn right | rechtsaf slaan | Kijk goed voordat je rechtsaf slaat.
back up | achteruitrijden | Rijd niet zo snel achteruit.
park | parkeren | Parkeer hier niet.
door | het portier | Hij deed zijn portier open zonder te kijken.
drunk | dronken | De bestuurder was dronken.
phone | de telefoon | Gebruik je telefoon niet tijdens het rijden.
tired | moe | Rijd niet als je moe bent.
dangerous | gevaarlijk | Die bocht is gevaarlijk.
scared | bang | Ik was zo bang.
shock | de shock | Ze is in shock.
calm down | rustig worden | Rustig, allemaal.
blood | het bloed | Er zit bloed op zijn gezicht.
first aid | de EHBO; de eerste hulp | Kun je EHBO verlenen?
fall | vallen | Pas op dat je niet valt.
slip | uitglijden | Glij niet uit op de natte weg.
knee | de knie | Mijn knie doet pijn.
head | het hoofd | Heb je je hoofd gestoten?
lucky | gelukkig; geluk hebben | Je hebt geluk dat je nog leeft.
wait | wachten | Wacht op de politie.
stay | blijven | Blijf hier, alstublieft.
safe | veilig | Ga naar een veilige plek.
`,
  phrases: `
Are you okay? | Gaat het?
Are you hurt? | Ben je gewond?
I'm okay. | Het gaat wel.
I think I'm fine. | Ik denk dat het goed met me gaat.
My leg hurts. | Mijn been doet pijn.
I can't move my arm. | Ik kan mijn arm niet bewegen.
I hit my head. | Ik heb mijn hoofd gestoten.
He's bleeding! | Hij bloedt!
Don't move. | Niet bewegen.
Stay still. | Blijf stil liggen.
Don't move him. | Verplaats hem niet.
Call an ambulance! | Bel een ambulance!
Call 119! | Bel 119!
Call the police! | Bel de politie!
I'll call 110. | Ik bel 110.
Help is on the way. | Er is hulp onderweg.
The ambulance is coming. | De ambulance komt eraan.
Stay with me. | Blijf bij me.
Can you hear me? | Kun je me horen?
What's your name? | Hoe heet je?
Is anyone else hurt? | Is er nog iemand gewond?
Everyone, stay calm. | Blijf allemaal kalm.
Turn off the engine. | Zet de motor uit.
Get off the road. | Ga van de weg af.
Move to the sidewalk. | Ga op de stoep staan.
Watch out for cars! | Pas op voor auto's!
What happened? | Wat is er gebeurd?
A car hit me. | Een auto heeft me aangereden.
He hit me from behind. | Hij reed achter op me in.
I didn't see him. | Ik zag hem niet.
He came out of nowhere. | Hij kwam uit het niets.
He ran the red light. | Hij reed door rood.
I had a green light. | Ik had groen licht.
He was going too fast. | Hij reed te hard.
She turned without looking. | Ze sloeg af zonder te kijken.
It happened so fast. | Het ging zo snel.
It wasn't my fault. | Het was niet mijn schuld.
It was my fault. | Het was mijn schuld.
I'm so sorry. | Het spijt me heel erg.
Did you see what happened? | Heeft u gezien wat er gebeurde?
I saw everything. | Ik heb alles gezien.
Can you be a witness? | Wilt u getuige zijn?
Can I have your phone number? | Mag ik uw telefoonnummer?
Take pictures of everything. | Maak van alles foto's.
Take a photo of his license plate. | Maak een foto van zijn kenteken.
Don't leave yet. | Ga nog niet weg.
Wait for the police. | Wacht op de politie.
He drove away! | Hij is doorgereden!
Did you get the plate number? | Heeft u het kenteken gezien?
My scooter is damaged. | Mijn scooter is beschadigd.
My car has a big dent. | Mijn auto heeft een grote deuk.
The mirror is broken. | De spiegel is kapot.
The bumper fell off. | De bumper is eraf gevallen.
My helmet saved me. | Mijn helm heeft me gered.
Always wear your helmet. | Draag altijd je helm.
Wear your seat belt. | Doe je gordel om.
Look both ways. | Kijk naar links en naar rechts.
Wait for the green light. | Wacht op het groene licht.
Use the crosswalk. | Gebruik het zebrapad.
Slow down! | Rustig aan!
Don't drive so fast. | Rijd niet zo hard.
Don't use your phone while driving. | Gebruik je telefoon niet tijdens het rijden.
Don't drink and drive. | Drink niet als je moet rijden.
The road is slippery. | De weg is glad.
Be careful in the rain. | Wees voorzichtig in de regen.
It's dark. Turn on your lights. | Het is donker. Doe je lichten aan.
There's a lot of traffic today. | Er is veel verkeer vandaag.
There's an accident ahead. | Er is verderop een ongeluk.
That's why there's a traffic jam. | Daarom staat er file.
We need a tow truck. | We hebben een takelwagen nodig.
Can you still ride it? | Kun je er nog op rijden?
It won't start. | Hij wil niet starten.
I need to go to the hospital. | Ik moet naar het ziekenhuis.
I'll take you to the hospital. | Ik breng je naar het ziekenhuis.
Do you have insurance? | Bent u verzekerd?
Here's my driver's license. | Hier is mijn rijbewijs.
Who's going to pay? | Wie gaat er betalen?
Let's wait for the police to decide. | Laten we de politie laten beslissen.
I'm shaking. | Ik sta te trillen.
I was so scared. | Ik was zo bang.
You're lucky you weren't hurt. | Je hebt geluk dat je niet gewond bent.
It could have been much worse. | Het had veel erger kunnen zijn.
Take a deep breath. | Haal diep adem.
Sit down for a minute. | Ga even zitten.
Drink some water. | Drink wat water.
Call your family. | Bel je familie.
I'll stay with you. | Ik blijf bij je.
Thank you for stopping. | Bedankt dat u bent gestopt.
Thank you for your help. | Bedankt voor uw hulp.
Get well soon. | Beterschap.
I'm not going to ride a scooter for a while. | Ik ga voorlopig niet op een scooter.
Drive safely. | Rijd voorzichtig.
Ride safely. | Rijd veilig.
Get home safe. | Kom veilig thuis.
Safety first. | Veiligheid voorop.
Don't rush. | Haast je niet.
It's better to be late than sorry. | Beter te laat dan nooit thuis.
Accidents happen in a second. | Een ongeluk zit in een klein hoekje.
Be careful out there. | Wees voorzichtig onderweg.
Text me when you get home. | Stuur me een berichtje als je thuis bent.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("accident", {
  words: `
fender bender | de blikschade | Het was maar blikschade.
rear-end | achterop rijden | Een taxi reed achterop me in.
sideswipe | schampen | Een bus schampte mijn scooter.
head-on collision | de frontale botsing | Een frontale botsing is heel gevaarlijk.
collision | de botsing | De botsing gebeurde rond het middaguur.
hit-and-run | het doorrijden na een ongeval | Het was een geval van doorrijden na een ongeval.
flee the scene | doorrijden; vluchten | Rijd nooit door na een ongeval.
accident scene | de plaats van het ongeval | Verlaat de plaats van het ongeval niet.
warning triangle | de gevarendriehoek | Zet een gevarendriehoek achter de auto.
hazard lights | de alarmlichten | Zet je alarmlichten aan.
mark the position | de positie markeren | Markeer de positie van elk wiel voordat je de auto verplaatst.
move the vehicles | de voertuigen verplaatsen | Als niemand gewond is, maak dan foto's en zet de voertuigen aan de kant.
dashcam | de dashcam | Mijn dashcam heeft alles opgenomen.
footage | de beelden | Mag ik de beelden van je dashcam zien?
security camera | de beveiligingscamera | Een beveiligingscamera heeft de botsing vastgelegd.
license plate | het kenteken | Schrijf het kenteken op.
vehicle registration | het kentekenbewijs | Laat uw kentekenbewijs zien.
driver's license | het rijbewijs | Hij heeft geen rijbewijs.
statement | de verklaring | De politie nam mijn verklaring op.
police report | het proces-verbaal | Vraag een kopie van het proces-verbaal.
accident report | het ongevallenrapport | Het ongevallenrapport duurt een paar weken.
sketch | de schets | De politie maakte een schets van de situatie.
liability | de aansprakelijkheid | Wie is aansprakelijk?
at fault | schuldig; in fout | De andere bestuurder was schuldig.
right of way | de voorrang | Voetgangers hebben voorrang.
yield | voorrang verlenen | Auto's moeten voorrang verlenen aan voetgangers.
run a red light | door rood rijden | Rijd nooit door rood.
speeding | het te hard rijden | Te hard rijden veroorzaakt veel ongelukken.
speed camera | de flitspaal | Er staat verderop een flitspaal.
tailgate | bumperkleven | Niet bumperkleven.
blind spot | de dode hoek | De scooter zat in mijn dode hoek.
rearview mirror | de binnenspiegel | Kijk in je binnenspiegel.
signal | richting aangeven | Geef richting aan voordat je afslaat.
turn signal | de richtingaanwijzer | Hij gebruikte zijn richtingaanwijzer niet.
U-turn | de U-bocht; keren | Illegaal keren veroorzaakt ongelukken.
lane change | het van rijstrook wisselen | Plotseling van rijstrook wisselen veroorzaakte de botsing.
scooter lane | de scooterstrook | Blijf op de scooterstrook.
two-stage left turn | indirect linksaf | Scooters moeten hier indirect linksaf slaan.
waiting zone | het opstelvak | Wacht in het opstelvak.
traffic police | de verkeerspolitie | De verkeerspolitie was er snel.
traffic ticket | de verkeersboete | Hij kreeg een verkeersboete.
fine | de boete | De boete was hoog.
penalty points | de strafpunten | Voor ernstige overtredingen krijg je strafpunten.
drunk driving | het rijden onder invloed | Rijden onder invloed is een misdrijf.
breathalyzer | de blaastest | De politie gebruikte een blaastest.
sobriety test | de alcoholtest | Hij weigerde de alcoholtest.
distracted driving | het afgeleid rijden | Afgeleid rijden is dodelijk.
fatigue | de vermoeidheid | Vermoeidheid vertraagt je reacties.
whiplash | de whiplash | Ik heb een whiplash opgelopen.
concussion | de hersenschudding | Hij heeft misschien een hersenschudding.
fracture | de breuk | De röntgenfoto toonde een breuk.
emergency room | de spoedeisende hulp | Ze brachten haar naar de spoedeisende hulp.
paramedic | de ambulancemedewerker | De ambulancemedewerkers onderzochten hem.
stretcher | de brancard | Ze droegen hem op een brancard.
medical certificate | de medische verklaring | Vraag een medische verklaring aan de dokter.
medical bills | de medische rekeningen | Bewaar al je medische rekeningen.
compulsory insurance | de verplichte verzekering | De verplichte verzekering dekt letsel.
third-party liability insurance | de WA-verzekering | Een WA-verzekering betaalt voor schade aan anderen.
comprehensive insurance | de allriskverzekering | Een allriskverzekering dekt ook je eigen auto.
insurance company | de verzekeringsmaatschappij | Bel je verzekeringsmaatschappij.
claim | de schadeclaim | Ik heb een schadeclaim ingediend.
adjuster | de schade-expert | De schade-expert komt de schade bekijken.
deductible | het eigen risico | Het eigen risico is 3.000 dollar.
repair estimate | de reparatieofferte | Vraag een reparatieofferte.
body shop | het schadeherstelbedrijf | Het schadeherstelbedrijf maakt de deuk.
paint job | het spuitwerk | Het spuitwerk kost extra.
total loss | de total loss | De auto is total loss.
rental car | de huurauto | De verzekering betaalde een huurauto.
towing fee | de sleepkosten | De sleepkosten waren hoog.
settlement | de schikking | We hebben een schikking getroffen.
settle | schikken; regelen | Laten we dit regelen.
compensation | de schadevergoeding | Hij vroeg om schadevergoeding.
negotiate | onderhandelen | We onderhandelden met zijn verzekeraar.
apologize | zich verontschuldigen | Hij verontschuldigde zich ter plekke.
admit fault | schuld bekennen | Beken ter plekke geen schuld.
exchange information | gegevens uitwisselen | Wissel gegevens uit met de andere bestuurder.
contact information | de contactgegevens | Vraag hun contactgegevens.
skid marks | de remsporen | De remsporen waren lang.
debris | de brokstukken | De weg lag bezaaid met brokstukken.
pothole | het gat in de weg | Een gat in de weg veroorzaakte de val.
road conditions | de toestand van de weg | De toestand van de weg was slecht.
visibility | het zicht | Het zicht was slecht.
oncoming traffic | het tegemoetkomende verkeer | Hij zwenkte in het tegemoetkomende verkeer.
swerve | uitwijken | Ik week uit voor een hond.
skid | slippen | De auto slipte op de natte weg.
lose control | de macht over het stuur verliezen | Door te hard rijden kun je de macht over het stuur verliezen.
roll over | over de kop slaan | De vrachtwagen kan in die bocht over de kop slaan.
airbag | de airbag | De airbag ging af.
child seat | het kinderzitje | Gebruik een kinderzitje.
jaywalk | door rood lopen; oversteken waar het niet mag | Steek niet over waar het niet mag.
pedestrian crossing | de voetgangersoversteekplaats | Stop bij de voetgangersoversteekplaats.
school zone | de schoolzone | Rijd langzaam in een schoolzone.
reckless driving | het roekeloos rijden | Roekeloos rijden wordt zwaar bestraft.
road rage | de verkeersagressie | Verkeersagressie leidt tot vechtpartijen.
witness statement | de getuigenverklaring | We hebben een getuigenverklaring.
traffic accident | het verkeersongeluk | Er gebeuren elke dag verkeersongelukken.
uninsured | onverzekerd | De andere bestuurder was onverzekerd.
traffic cone | de pion | Zet pionnen rond de plaats van het ongeval.
tow-away zone | de wegsleepzone | Dit is een wegsleepzone.
police station | het politiebureau | Ga naar het politiebureau om het rapport te halen.
accidents happen | ongelukken gebeuren | Maak je geen zorgen, ongelukken gebeuren.
a close call | op het nippertje | Dat was op het nippertje met die vrachtwagen.
a near miss | een bijna-ongeluk | We hadden een bijna-ongeluk bij de oversteekplaats.
better safe than sorry | beter voorkomen dan genezen | Doe je gordel om. Beter voorkomen dan genezen.
in one piece | heelhuids | Gelukkig ben je heelhuids thuis.
shaken up | geschrokken; van slag | Ze was niet gewond, maar wel erg geschrokken.
out of the blue | uit het niets | De scooter kwam uit het niets.
in the nick of time | net op tijd | Hij remde net op tijd.
an accident waiting to happen | een ongeluk dat staat te gebeuren | Die bocht is een ongeluk dat staat te gebeuren.
slip of the tongue | de verspreking | Sorry, dat was een verspreking.
by accident | per ongeluk | Ik heb de auto per ongeluk bekrast.
`,
  phrases: `
It was just a fender bender. | Het was maar blikschade.
A taxi rear-ended me at the light. | Een taxi reed bij het stoplicht achterop me in.
A bus sideswiped my scooter. | Een bus schampte mijn scooter.
Turn on your hazard lights. | Zet je alarmlichten aan.
Put the warning triangle behind the car. | Zet de gevarendriehoek achter de auto.
On the freeway, put it farther back. | Zet hem op de snelweg verder naar achteren.
Is anyone injured? | Is er iemand gewond?
If no one is hurt, we should move the cars. | Als niemand gewond is, moeten we de auto's aan de kant zetten.
Take photos first, then move to the side. | Maak eerst foto's en ga dan aan de kant.
Mark where the wheels are. | Markeer waar de wielen staan.
Photograph the scene from several angles. | Fotografeer de situatie vanuit verschillende hoeken.
Get the license plates in the pictures. | Zorg dat de kentekens op de foto's staan.
Does your dashcam work? | Werkt je dashcam?
Save the dashcam footage right away. | Sla de dashcambeelden meteen op.
Footage gets overwritten quickly. | Beelden worden snel overschreven.
Ask the shop if their security camera caught it. | Vraag de winkel of hun beveiligingscamera het heeft vastgelegd.
Let's exchange information. | Laten we gegevens uitwisselen.
Can I see your license and registration? | Mag ik uw rijbewijs en kentekenbewijs zien?
What insurance company are you with? | Bij welke verzekeraar bent u verzekerd?
Don't admit fault at the scene. | Beken ter plekke geen schuld.
Let the police handle it. | Laat de politie het afhandelen.
The police will take statements from both of us. | De politie neemt van ons allebei een verklaring op.
Tell them exactly what happened. | Vertel precies wat er gebeurd is.
Don't guess. Say only what you know. | Ga niet gissen. Zeg alleen wat je weet.
Ask the officer for the case number. | Vraag de agent om het zaaknummer.
You can get the accident report later. | Je kunt het ongevallenrapport later ophalen.
He was changing lanes without signaling. | Hij wisselde van rijstrook zonder richting aan te geven.
I was in his blind spot. | Ik zat in zijn dode hoek.
The truck turned right and nearly hit me. | De vrachtwagen sloeg rechtsaf en raakte me bijna.
Stay away from big trucks when they turn. | Blijf uit de buurt van grote vrachtwagens als ze afslaan.
The car door opened right in front of me. | Het portier ging vlak voor me open.
Check behind you before opening the door. | Kijk achterom voordat je het portier opendoet.
Scooters must make a two-stage left turn here. | Scooters moeten hier indirect linksaf slaan.
Pedestrians have the right of way. | Voetgangers hebben voorrang.
Cars must stop for pedestrians in the crosswalk. | Auto's moeten stoppen voor voetgangers op het zebrapad.
He got a ticket for not yielding. | Hij kreeg een bon omdat hij geen voorrang verleende.
He was speeding in a school zone. | Hij reed te hard in een schoolzone.
The police gave him a breathalyzer test. | De politie liet hem een blaastest doen.
He was over the limit. | Hij zat boven de limiet.
Drunk driving is a criminal offense. | Rijden onder invloed is een strafbaar feit.
He refused the test, so the penalty is even heavier. | Hij weigerde de test, dus de straf is nog zwaarder.
Distracted driving is just as dangerous. | Afgeleid rijden is net zo gevaarlijk.
I think I have whiplash. | Ik denk dat ik een whiplash heb.
My neck is stiff. | Mijn nek is stijf.
The pain started the next day. | De pijn begon de volgende dag.
Go to the ER and get checked. | Ga naar de spoedeisende hulp en laat je nakijken.
Ask for a medical certificate. | Vraag om een medische verklaring.
Keep all the receipts for your medical bills. | Bewaar alle bonnen van je medische kosten.
Compulsory insurance covers your medical costs. | De verplichte verzekering dekt je medische kosten.
Call your insurance company as soon as possible. | Bel zo snel mogelijk je verzekeraar.
Report the accident within the deadline. | Meld het ongeluk binnen de termijn.
An adjuster will contact you. | Een schade-expert neemt contact met je op.
Get a repair estimate from the body shop. | Vraag een reparatieofferte bij het schadeherstelbedrijf.
Is the car a total loss? | Is de auto total loss?
My insurance doesn't cover my own car. | Mijn verzekering dekt mijn eigen auto niet.
I only have third-party liability. | Ik heb alleen een WA-verzekering.
There's a deductible of 5,000 dollars. | Er is een eigen risico van 5.000 dollar.
Can my insurance cover a rental car? | Kan mijn verzekering een huurauto vergoeden?
The towing fee is on me. | De sleepkosten zijn voor mij.
He wants to settle privately. | Hij wil het onderling regelen.
Be careful with private settlements. | Wees voorzichtig met onderlinge schikkingen.
Get everything in writing. | Leg alles schriftelijk vast.
How much compensation are you asking for? | Hoeveel schadevergoeding vraagt u?
That's way too much. | Dat is veel te veel.
Let's let the insurance companies negotiate. | Laten we de verzekeraars laten onderhandelen.
He apologized and offered to pay for the repair. | Hij verontschuldigde zich en bood aan de reparatie te betalen.
We exchanged LINE accounts. | We hebben LINE-accounts uitgewisseld.
He stopped answering my messages. | Hij reageert niet meer op mijn berichten.
I'll file a report at the police station. | Ik doe aangifte op het politiebureau.
It was a hit-and-run. | Hij is doorgereden na het ongeluk.
Hit-and-run is a serious crime. | Doorrijden na een ongeval is een ernstig misdrijf.
The police found him through the security cameras. | De politie vond hem via de beveiligingscamera's.
He didn't have insurance. | Hij was niet verzekerd.
The skid marks show he was going fast. | De remsporen laten zien dat hij hard reed.
The road was full of potholes. | De weg zat vol gaten.
You can report dangerous roads to 1999. | Gevaarlijke wegen kun je melden bij 1999.
Visibility was terrible in the heavy rain. | Het zicht was verschrikkelijk in de zware regen.
He swerved to avoid a dog. | Hij week uit voor een hond.
The car skidded and rolled over. | De auto slipte en sloeg over de kop.
The airbags went off. | De airbags gingen af.
Keep a safe distance. | Houd voldoende afstand.
Don't tailgate. | Niet bumperkleven.
Check your mirrors before you change lanes. | Kijk in je spiegels voordat je van rijstrook wisselt.
Use your turn signal every time. | Gebruik altijd je richtingaanwijzer.
Never make a U-turn here. | Keer hier nooit.
There's a speed camera ahead. | Er staat verderop een flitspaal.
Speed cameras are everywhere now. | Er staan nu overal flitspalen.
Road rage never helps. | Verkeersagressie helpt nooit.
Don't get out and argue. | Stap niet uit om ruzie te maken.
Lock your doors and call the police. | Doe je deuren op slot en bel de politie.
Delivery riders are always in a hurry. | Bezorgers hebben altijd haast.
The rush hour is the most dangerous time. | De spits is de gevaarlijkste tijd.
Fatigue is as dangerous as drinking. | Vermoeidheid is net zo gevaarlijk als drinken.
Pull over and rest if you're sleepy. | Stop langs de kant en rust uit als je slaperig bent.
Take a break every two hours. | Neem elke twee uur pauze.
Make sure your kids are in child seats. | Zorg dat je kinderen in een kinderzitje zitten.
Back-seat passengers must wear seat belts too. | Passagiers achterin moeten ook hun gordel dragen.
I'll never forget that day. | Die dag vergeet ik nooit.
It was a wake-up call for me. | Het was voor mij een wake-upcall.
Now I always ride more carefully. | Nu rijd ik altijd voorzichtiger.
`,
});

// ---------- 高級 Advanced ----------
addDutch("accident", {
  words: `
preliminary analysis report | het voorlopige analyserapport | Na dertig dagen kun je het voorlopige analyserapport aanvragen.
accident appraisal | de ongevallenexpertise | Vraag een ongevallenexpertise aan als je het er niet mee eens bent.
appraisal committee | de expertisecommissie | De expertisecommissie heeft de beelden bekeken.
reappraisal | de herbeoordeling | Je kunt een herbeoordeling aanvragen.
mediation committee | de bemiddelingscommissie | De bemiddelingscommissie van het district behandelt verkeerszaken gratis.
mediation | de bemiddeling | Bemiddeling is sneller dan naar de rechter gaan.
civil claim | de civiele vordering | Hij stelde een civiele vordering tot schadevergoeding in.
criminal complaint | de strafklacht; de aangifte | Ze deed aangifte.
negligent injury | het letsel door schuld | Hij werd aangeklaagd voor letsel door schuld.
negligent homicide | de dood door schuld | Dood door schuld kan tot gevangenisstraf leiden.
statute of limitations | de verjaringstermijn | Let op de verjaringstermijn.
contributory negligence | de eigen schuld | De rechter stelde eigen schuld van het slachtoffer vast.
apportionment of fault | de schuldverdeling | De schuldverdeling was 70 tegen 30.
pain and suffering | het smartengeld | Hij eiste smartengeld.
loss of income | het inkomensverlies | Je kunt inkomensverlies claimen.
lost earning capacity | het verlies van verdienvermogen | Verlies van verdienvermogen is moeilijk te berekenen.
disability rating | het invaliditeitspercentage | Het invaliditeitspercentage beïnvloedt de schadevergoeding.
rehabilitation | de revalidatie | De revalidatie duurde zes maanden.
physical therapy | de fysiotherapie | Ze heeft twee keer per week fysiotherapie nodig.
diminished value | de waardevermindering | Waardevermindering wordt vaak over het hoofd gezien.
subrogation | het verhaal (door verzekeraar) | De verzekeraar nam verhaal op de tegenpartij.
indemnity | de schadeloosstelling | De polis biedt schadeloosstelling tot een bepaald maximum.
coverage limit | het verzekerd bedrag | Controleer je verzekerd bedrag.
policyholder | de verzekeringnemer | De verzekeringnemer moet het ongeluk snel melden.
lawyer | de advocaat | Praat met een advocaat voordat je tekent.
legal aid | de rechtsbijstand | Slachtoffers met een laag inkomen kunnen rechtsbijstand krijgen.
waiver | de afstandsverklaring | Teken niet te vroeg een afstandsverklaring.
settlement agreement | de vaststellingsovereenkomst | Lees de vaststellingsovereenkomst zorgvuldig.
installment payment | de betaling in termijnen | We spraken betaling in termijnen af.
forensic reconstruction | de forensische reconstructie | Een forensische reconstructie toonde zijn snelheid aan.
event data recorder | de ongevallendatarecorder | De ongevallendatarecorder sloeg de snelheid vóór de botsing op.
impact | de klap; de botsing | Door de klap werd hij van de scooter geslingerd.
point of impact | het botsingspunt | Markeer het botsingspunt.
braking distance | de remweg | De remweg is op natte wegen veel langer.
reaction time | de reactietijd | Door vermoeidheid wordt je reactietijd langer.
inner wheel difference | de binnenbochtafsnijding | Blijf uit de buurt van afslaande vrachtwagens vanwege de binnenbochtafsnijding.
blind spot detection | de dodehoekdetectie | Dodehoekdetectie waarschuwt voor scooters.
ADAS | de rijhulpsystemen (ADAS) | ADAS kan automatisch remmen.
automatic emergency braking | het automatische noodremsysteem | Een automatisch noodremsysteem voorkomt veel kop-staartbotsingen.
lane departure warning | de rijstrookwaarschuwing | De rijstrookwaarschuwing piept als je afdwaalt.
autonomous driving | het autonoom rijden | Wie is aansprakelijk als autonoom rijden faalt?
pedestrian hell | de hel voor voetgangers | Buitenlandse media noemden Taiwan ooit een hel voor voetgangers.
pedestrian safety | de veiligheid van voetgangers | De veiligheid van voetgangers werd een nationaal thema.
road safety | de verkeersveiligheid | Verkeersveiligheid vraagt om een beter ontwerp.
traffic fatalities | de verkeersdoden | Het aantal verkeersdoden in Taiwan is hoog voor een ontwikkeld land.
road design | het wegontwerp | Slecht wegontwerp veroorzaakt ongelukken.
traffic calming | de verkeersremming | Verkeersremming laat auto's langzamer rijden bij scholen.
speed bump | de verkeersdrempel | Leg een verkeersdrempel aan.
sidewalk | de stoep | Veel straten hebben geen stoep.
arcade | de galerij; de overdekte stoep | Scooters versperren vaak de overdekte stoepen.
curb extension | de trottoiruitstulping | Een trottoiruitstulping maakt de oversteek korter.
pedestrian refuge island | de middengeleider | Een middengeleider helpt ouderen bij het oversteken.
leading pedestrian interval | de voorstart voor voetgangers | Een voorstart voor voetgangers geeft lopers een voorsprong.
Vision Zero | Vision Zero (nul verkeersdoden) | Vision Zero streeft naar nul verkeersdoden.
traffic enforcement | de verkeershandhaving | Strengere verkeershandhaving redt levens.
citizen reporting | het melden door burgers | Overtredingen melden door burgers komt veel voor in Taiwan.
traffic violation | de verkeersovertreding | Hij heeft veel verkeersovertredingen.
license suspension | de rijbewijsschorsing | Rijden onder invloed leidt tot schorsing van het rijbewijs.
license revocation | de intrekking van het rijbewijs | Recidivisten riskeren intrekking van hun rijbewijs.
ignition interlock | het alcoholslot | Sommige dronken bestuurders moeten een alcoholslot laten inbouwen.
blood alcohol | het bloedalcoholgehalte | Zelfs een laag bloedalcoholgehalte vertraagt je reacties.
zero tolerance | de nultolerantie | De regering beloofde nultolerantie voor rijden onder invloed.
driver education | de rijopleiding | Een betere rijopleiding vermindert ongelukken.
driving test | het rijexamen | Veel mensen vinden het rijexamen te makkelijk.
elderly driver | de oudere bestuurder | Oudere bestuurders van 75 jaar en ouder moeten hun rijbewijs regelmatig vernieuwen.
heavy vehicle | het zware voertuig | Zware voertuigen hebben grote dode hoeken.
delivery rider | de bezorger | Bezorgers staan onder tijdsdruk.
occupational accident | het bedrijfsongeval | Een ongeluk tijdens het werk geldt als bedrijfsongeval.
commuting accident | het ongeval op weg naar het werk | De arbeidsverzekering dekt ongevallen op weg naar het werk.
trauma | het trauma | Het trauma duurde nog lang na het ongeluk.
PTSD | de PTSS | Sommige slachtoffers ontwikkelen PTSS.
victim support | de slachtofferhulp | Slachtofferhulpgroepen bieden begeleiding.
fatal accident | het dodelijke ongeluk | Een dodelijk ongeluk legde de snelweg plat.
mass casualty | het ongeval met veel slachtoffers | Het busongeluk was een ongeval met veel slachtoffers.
pile-up | de kettingbotsing | Mist veroorzaakte een kettingbotsing met twintig auto's.
black spot | de black spot; de gevaarlijke plek | Dit kruispunt is een black spot voor ongevallen.
near miss | het bijna-ongeluk | Het was een bijna-ongeluk.
defensive driving | het defensief rijden | Bij defensief rijden ga je ervan uit dat anderen fouten maken.
following distance | de volgafstand | Houd een veilige volgafstand.
three-second rule | de driesecondenregel | Gebruik de driesecondenregel.
hydroplaning | het aquaplaning | Versleten banden vergroten het risico op aquaplaning.
tread depth | de profieldiepte | Controleer je profieldiepte.
recall | de terugroepactie | De airbags vielen onder een terugroepactie.
manufacturer defect | de fabricagefout | Een fabricagefout veroorzaakte het falen van de remmen.
product liability | de productaansprakelijkheid | Claims op grond van productaansprakelijkheid richten zich op de fabrikant.
insurance fraud | de verzekeringsfraude | Geënsceneerde ongelukken zijn verzekeringsfraude.
staged accident | het geënsceneerde ongeluk | De politie rolde een bende op die ongelukken ensceneerde.
vulnerable road users | de kwetsbare verkeersdeelnemers | Voetgangers en fietsers zijn kwetsbare verkeersdeelnemers.
helmet law | de helmplicht | De helmplicht in Taiwan geldt voor alle scooterrijders.
seat belt law | de gordelplicht | De gordelplicht geldt ook voor passagiers achterin.
dashcam evidence | het dashcambewijs | Het dashcambewijs gaf de doorslag in de zaak.
burden of proof | de bewijslast | De bewijslast ligt bij de eiser.
plaintiff | de eiser | De eiser vroeg twee miljoen dollar.
defendant | de gedaagde; de verdachte | De gedaagde erkende zijn schuld.
court ruling | de uitspraak | Volgens de uitspraak lag de schuld bij beide partijen.
appeal | in hoger beroep gaan | Hij wil in hoger beroep gaan.
suspended sentence | de voorwaardelijke straf | Hij kreeg een voorwaardelijke straf.
community service | de taakstraf | De rechter legde een taakstraf op.
punitive damages | de punitieve schadevergoeding | Punitieve schadevergoeding is zeldzaam in verkeerszaken.
expert witness | de deskundige getuige | De deskundige getuige legde de remsporen uit.
a wake-up call | een wake-upcall | Het ongeluk was een wake-upcall voor mij.
dodge a bullet | de dans ontspringen | Wauw, jij bent de dans ontsprongen.
add insult to injury | als klap op de vuurpijl | Als klap op de vuurpijl kreeg ik ook nog een bon.
the blame game | het zwartepieten | Laten we stoppen met zwartepieten.
pass the buck | de schuld afschuiven | Schuif de schuld niet af op de andere bestuurder.
own up | eerlijk toegeven | Je moet eerlijk toegeven dat je de auto hebt geraakt.
cool your heels | moeten wachten | Je moet wachten tot de politie komt.
rubbernecking | het ramptoerisme | Ramptoerisme veroorzaakte een lange file.
wreak havoc | grote schade aanrichten | Stormen kunnen grote schade aanrichten op de wegen.
by the skin of your teeth | op het nippertje | Je bent op het nippertje ontsnapt.
throw caution to the wind | alle voorzichtigheid laten varen | Laat op een scooter niet alle voorzichtigheid varen.
come to a head | op de spits gedreven worden | Op de vergadering wordt het op de spits gedreven.
a recipe for disaster | vragen om moeilijkheden | Appen tijdens het rijden is vragen om moeilijkheden.
in the blink of an eye | in een oogwenk | Het gebeurde in een oogwenk.
lucky escape | de gelukkige ontsnapping | Het was een gelukkige ontsnapping voor de passagiers.
`,
  phrases: `
Wait for the preliminary analysis report before you settle. | Wacht op het voorlopige analyserapport voordat je een schikking treft.
You can apply for it thirty days after the accident. | Je kunt het dertig dagen na het ongeluk aanvragen.
If you disagree, apply for an accident appraisal. | Als je het er niet mee eens bent, vraag dan een ongevallenexpertise aan.
The appraisal committee will review the evidence. | De expertisecommissie beoordeelt het bewijs.
You can request a reappraisal if you still disagree. | Je kunt een herbeoordeling aanvragen als je het er nog steeds niet mee eens bent.
The district office offers free mediation. | Het districtskantoor biedt gratis bemiddeling.
A mediation agreement approved by the court is legally binding. | Een door de rechter bekrachtigde bemiddelingsovereenkomst is juridisch bindend.
If mediation fails, you can go to court. | Als de bemiddeling mislukt, kun je naar de rechter.
Negligent injury is only prosecuted if the victim files a complaint. | Letsel door schuld wordt alleen vervolgd als het slachtoffer een klacht indient.
You have six months to file a criminal complaint. | Je hebt zes maanden om een strafklacht in te dienen.
The civil claim has a two-year limit from when you knew the damage. | Voor de civiele vordering geldt een termijn van twee jaar vanaf het moment dat je de schade kende.
Don't miss the deadlines. | Mis de termijnen niet.
Talk to a lawyer before you sign anything. | Praat met een advocaat voordat je iets tekent.
Legal aid is available if you can't afford a lawyer. | Als je geen advocaat kunt betalen, kun je rechtsbijstand krijgen.
Read the settlement agreement carefully. | Lees de vaststellingsovereenkomst zorgvuldig.
Once you sign, you usually can't claim more. | Als je eenmaal getekend hebt, kun je meestal niet meer claimen.
Make sure it covers future medical costs. | Zorg dat toekomstige medische kosten ook gedekt zijn.
Some injuries show up weeks later. | Sommige verwondingen komen pas weken later aan het licht.
Claim for medical costs, lost income and pain and suffering. | Claim medische kosten, inkomensverlies en smartengeld.
Lost income needs proof from your employer. | Voor inkomensverlies heb je bewijs van je werkgever nodig.
A disability rating affects the compensation. | Het invaliditeitspercentage beïnvloedt de schadevergoeding.
Rehabilitation can take months. | Revalidatie kan maanden duren.
Keep a diary of your symptoms. | Houd een dagboek bij van je klachten.
The court found contributory negligence. | De rechter stelde eigen schuld vast.
The fault was split seventy-thirty. | De schuld werd zeventig-dertig verdeeld.
Even if he ran the light, you were speeding. | Ook al reed hij door rood, jij reed te hard.
That reduces your compensation. | Dat verlaagt je schadevergoeding.
Dashcam evidence often decides the case. | Dashcambeelden geven vaak de doorslag.
Event data recorders store the speed before impact. | Ongevallendatarecorders slaan de snelheid vóór de botsing op.
Accident reconstruction can estimate the speed. | Met een ongevalsreconstructie kun je de snelheid schatten.
Braking distance increases sharply on wet roads. | Op natte wegen wordt de remweg veel langer.
At high speed, reaction time matters even more. | Bij hoge snelheid telt de reactietijd nog zwaarder.
The insurer will pursue subrogation against the other driver. | De verzekeraar zal verhaal halen op de andere bestuurder.
Diminished value is rarely compensated in full. | Waardevermindering wordt zelden volledig vergoed.
Staged accidents are a known insurance scam. | Geënsceneerde ongelukken zijn een bekende vorm van verzekeringsfraude.
Be careful if a driver suddenly brakes in front of you. | Wees op je hoede als een bestuurder plotseling voor je remt.
Foreign media once called Taiwan a pedestrian hell. | Buitenlandse media noemden Taiwan ooit een hel voor voetgangers.
It became a national debate. | Het werd een nationaal debat.
The government promised to improve pedestrian safety. | De regering beloofde de veiligheid van voetgangers te verbeteren.
Many streets still have no proper sidewalks. | Veel straten hebben nog steeds geen fatsoenlijke stoep.
Pedestrians have to walk in the road. | Voetgangers moeten op de rijbaan lopen.
Scooters parked in arcades block the way. | Geparkeerde scooters op de overdekte stoepen versperren de weg.
Road design matters more than slogans. | Wegontwerp is belangrijker dan slogans.
Curb extensions shorten the distance to cross. | Trottoiruitstulpingen verkorten de oversteekafstand.
Refuge islands help elderly pedestrians. | Middengeleiders helpen oudere voetgangers.
A leading pedestrian interval gives walkers a head start. | Een voorstart voor voetgangers geeft lopers een voorsprong.
Traffic calming slows cars in neighborhoods. | Verkeersremming laat auto's in woonwijken langzamer rijden.
Vision Zero says no traffic death is acceptable. | Vision Zero stelt dat geen enkele verkeersdode aanvaardbaar is.
Traffic deaths in Taiwan are high for a rich country. | Het aantal verkeersdoden in Taiwan is hoog voor een rijk land.
Most victims are scooter riders. | De meeste slachtoffers zijn scooterrijders.
Elderly pedestrians are especially vulnerable. | Oudere voetgangers zijn bijzonder kwetsbaar.
Heavy vehicles are involved in many fatal crashes. | Zware voertuigen zijn bij veel dodelijke ongelukken betrokken.
The inner wheel difference of a turning truck is deadly. | De binnenbochtafsnijding van een afslaande vrachtwagen is dodelijk.
Blind spot detection should be standard on trucks. | Dodehoekdetectie zou standaard moeten zijn op vrachtwagens.
Automatic emergency braking prevents many crashes. | Automatische noodremsystemen voorkomen veel ongelukken.
Driver assistance isn't the same as self-driving. | Rijhulpsystemen zijn niet hetzelfde als zelfrijden.
Who is liable when autonomous driving fails? | Wie is aansprakelijk als autonoom rijden faalt?
The law hasn't caught up with technology. | De wet loopt achter op de technologie.
Penalties for drunk driving have been raised several times. | De straffen voor rijden onder invloed zijn meerdere keren verhoogd.
Repeat offenders may have to install an ignition interlock. | Recidivisten moeten misschien een alcoholslot laten inbouwen.
Passengers can be fined for riding with a drunk driver. | Passagiers kunnen een boete krijgen als ze meerijden met een dronken bestuurder.
Elderly drivers must renew their license more often. | Oudere bestuurders moeten hun rijbewijs vaker vernieuwen.
Driving tests used to be far too easy. | Rijexamens waren vroeger veel te makkelijk.
Driver education should focus on real road risks. | De rijopleiding moet zich richten op echte risico's op de weg.
Citizen reporting has changed driver behavior. | Meldingen door burgers hebben het rijgedrag veranderd.
Some say it's turned into a reporting frenzy. | Sommigen zeggen dat het is uitgegroeid tot een ware meldingsrage.
Enforcement works best when it's consistent. | Handhaving werkt het best als ze consequent is.
Delivery platforms push riders to rush. | Bezorgplatforms zetten bezorgers onder druk om te haasten.
Who's responsible when a delivery rider crashes? | Wie is verantwoordelijk als een bezorger verongelukt?
A crash on the way to work may count as an occupational accident. | Een ongeluk op weg naar het werk kan als bedrijfsongeval gelden.
Labor insurance covers commuting accidents. | De arbeidsverzekering dekt ongevallen op weg naar het werk.
Keep your route reasonable and direct. | Houd je route redelijk en direct.
Victims often suffer from trauma long after the crash. | Slachtoffers lijden vaak nog lang na het ongeluk aan een trauma.
Some develop PTSD and fear riding again. | Sommigen ontwikkelen PTSS en durven niet meer te rijden.
Counseling should be part of recovery. | Psychologische begeleiding hoort bij het herstel.
Victim support centers can help with legal steps. | Slachtofferhulp kan helpen bij juridische stappen.
A fatal accident changes families forever. | Een dodelijk ongeluk verandert gezinnen voorgoed.
The driver was charged with negligent homicide. | De bestuurder werd aangeklaagd voor dood door schuld.
He received a suspended sentence and paid compensation. | Hij kreeg een voorwaardelijke straf en betaalde schadevergoeding.
The family felt justice wasn't served. | De familie vond dat er geen recht was gedaan.
Punishment alone won't make roads safer. | Straffen alleen maakt de wegen niet veiliger.
Safer design saves more lives than harsher laws. | Een veiliger ontwerp redt meer levens dan strengere wetten.
Defensive driving assumes others will make mistakes. | Bij defensief rijden ga je ervan uit dat anderen fouten maken.
Keep a three-second following distance. | Houd drie seconden afstand.
Worn tires increase the risk of hydroplaning. | Versleten banden vergroten het risico op aquaplaning.
Check your tread depth before typhoon season. | Controleer je profieldiepte vóór het tyfoonseizoen.
Check whether your car is part of a recall. | Controleer of je auto onder een terugroepactie valt.
A manufacturer defect may shift liability to the maker. | Bij een fabricagefout kan de aansprakelijkheid naar de fabrikant verschuiven.
This intersection is an accident black spot. | Dit kruispunt is een black spot voor ongevallen.
Residents have petitioned for a traffic light for years. | Bewoners vragen al jaren om een verkeerslicht.
Near misses are warnings we should take seriously. | Bijna-ongelukken zijn waarschuwingen die we serieus moeten nemen.
Road safety is everyone's responsibility. | Verkeersveiligheid is ieders verantwoordelijkheid.
Slow down; nothing is that urgent. | Rustig aan; niets is zo dringend.
Every life lost is one too many. | Elk verloren leven is er één te veel.
Arrive alive. | Kom levend aan.
The best accident is the one that never happens. | Het beste ongeluk is het ongeluk dat nooit gebeurt.
Ride as if everyone else can't see you. | Rijd alsof niemand anders je kan zien.
Drive as if your family is in the crosswalk. | Rijd alsof je familie op het zebrapad loopt.
Speed limits exist for a reason. | Snelheidslimieten bestaan niet voor niets.
A few seconds saved is never worth a life. | Een paar seconden winst is nooit een leven waard.
`,
});
