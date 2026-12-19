// 荷蘭文對照（Nederlands）：勵志激勵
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
addDutch("inspire", {
  words: `
dream | de droom | Volg je droom.
goal | het doel | Stel een doel voor dit jaar.
hope | de hoop | Verlies nooit de hoop.
try | proberen | Doe gewoon je best.
believe | geloven | Ik geloof in je.
brave | dapper | Wees dapper en zeg wat je denkt.
strong | sterk | Je bent sterker dan je denkt.
smile | glimlachen | Lach, morgen is een nieuwe dag.
happy | blij; gelukkig | Doe wat je gelukkig maakt.
proud | trots | Ik ben zo trots op je.
best | het best | Doe je best en vergeet de rest.
start | beginnen | Begin klein, maar begin vandaag.
begin | beginnen | Elke reis begint met één stap.
step | de stap | Zet één stap tegelijk.
work hard | hard werken | Als je hard werkt, word je beter.
practice | oefenen | Oefening baart vooruitgang.
learn | leren | We leren van fouten.
grow | groeien | Elke dag groei je een beetje.
change | veranderen | Je kunt je leven veranderen.
chance | de kans | Geef jezelf een kans.
win | winnen | Soms win je, soms leer je.
lose | verliezen | Het is oké om soms te verliezen.
fail | falen | Het is oké om te falen.
again | opnieuw | Val en sta weer op.
keep going | doorgaan | Ga door, je bent er bijna.
don't give up | geef niet op | Geef je droom niet op.
give up | opgeven | Geef nooit op.
you can do it | je kunt het | Kom op, je kunt het!
good job | goed gedaan | Goed gedaan! Ik wist dat je het kon.
well done | goed gedaan | Goed gedaan, dat was geweldig.
great | geweldig | Je hebt het geweldig gedaan.
wonderful | prachtig; geweldig | Wat een geweldig idee!
amazing | geweldig; verbluffend | Je bent geweldig.
awesome | geweldig | Dat is geweldig!
nice | mooi; fijn | Mooi werk vandaag.
kind | lief; vriendelijk | Wees lief voor jezelf.
help | de hulp | Vraag om hulp als je die nodig hebt.
friend | de vriend | Een goede vriend tilt je op.
love | houden van | Doe waar je van houdt.
heart | het hart | Volg je hart.
light | het licht | Wees een licht voor anderen.
shine | stralen | Het is jouw tijd om te stralen.
star | de ster | Je bent een ster.
sun | de zon | De zon komt weer op.
rain | de regen | Na regen komt een regenboog.
rainbow | de regenboog | Zoek de regenboog.
tomorrow | morgen | Morgen is een nieuw begin.
today | vandaag | Vandaag is een goede dag om te beginnen.
now | nu | De tijd is nu.
future | de toekomst | Je toekomst is rooskleurig.
bright | stralend; rooskleurig | Je hebt een stralende toekomst.
better | beter | Elke dag een beetje beter.
easy | makkelijk | Het is niet makkelijk, maar het is het waard.
hard | moeilijk; zwaar | Moeilijke dingen maken ons sterk.
difficult | moeilijk | Moeilijke wegen leiden naar mooie plekken.
problem | het probleem | Voor elk probleem is een oplossing.
answer | het antwoord | Je vindt het antwoord wel.
idea | het idee | Dat is een geweldig idee!
think | denken | Denk groot.
mind | de geest; het hoofd | Zet je ervoor in.
yes | ja | Zeg ja tegen nieuwe dingen.
no | nee | Het is oké om nee te zeggen.
energy | de energie | Ik heb vandaag veel energie.
fun | het plezier | Heb er plezier in.
enjoy | genieten | Geniet van de reis.
thank you | dank je | Dank je dat je in me gelooft.
cheer | aanmoedigen | Laten we haar aanmoedigen.
cheer up | kop op | Kop op! Het is niet het einde.
team | het team | We zijn een team.
together | samen | Samen kunnen we het.
alone | alleen | Je bent niet alleen.
safe | veilig | Je bent hier veilig.
ready | klaar | Ben je klaar? Kom op!
fast | snel | Langzaam is prima; je hoeft niet snel te zijn.
slow | langzaam | Langzaam maar zeker wint de race.
far | ver | Kijk hoe ver je bent gekomen.
near | dichtbij | De finish is dichtbij.
top | de top | Tot op de top!
climb | klimmen | Beklim nog één heuvel.
fly | vliegen | Spreid je vleugels en vlieg.
free | vrij | Voel je vrij om jezelf te zijn.
yourself | jezelf | Wees gewoon jezelf.
special | bijzonder | Je bent bijzonder.
gift | het geschenk | Je stem is een geschenk.
talent | het talent | Je hebt echt talent.
skill | de vaardigheid | Oefening bouwt vaardigheid op.
power | de kracht | Je hebt de kracht om te veranderen.
courage | de moed | Er is moed voor nodig om het te proberen.
fear | de angst | Kijk je angst in de ogen.
afraid | bang | Wees niet bang om iets te vragen.
worry | zich zorgen maken | Maak je geen zorgen, wees blij.
relax | ontspannen | Ontspan, je kunt dit.
rest | rusten | Rust als het moet, maar stop niet.
quit | stoppen; opgeven | Winnaars geven nooit op.
finish | afmaken | Maak af waar je aan begint.
done | klaar | Af is beter dan perfect.
success | het succes | Succes kost tijd.
happy ending | het happy end | Jouw verhaal kan een happy end hebben.
wish | de wens | Doe een wens en werk ervoor.
lucky | gelukkig; geboft | Ik bof met jou.
work out | goed aflopen | Maak je geen zorgen, het loopt wel goed af.
beat yourself up | jezelf iets kwalijk nemen | Neem het jezelf niet kwalijk na één fout.
figure it out | uitzoeken | Geef me een minuutje. Ik zoek het uit.
`,
  phrases: `
You can do it! | Je kunt het!
I believe in you. | Ik geloof in je.
Don't give up. | Geef niet op.
Never give up. | Geef nooit op.
Keep going. | Ga door.
Keep trying. | Blijf het proberen.
Try again. | Probeer het opnieuw.
Just try your best. | Doe gewoon je best.
Do your best. | Doe je best.
You did it! | Het is je gelukt!
Good job! | Goed gedaan!
Well done! | Knap gedaan!
Great work! | Geweldig werk!
I'm proud of you. | Ik ben trots op je.
You're doing great. | Je doet het geweldig.
You're getting better. | Je wordt steeds beter.
Look how far you've come. | Kijk eens hoe ver je bent gekomen.
You're almost there. | Je bent er bijna.
One more time! | Nog één keer!
Don't worry. | Maak je geen zorgen.
It's okay. | Het is oké.
It's okay to make mistakes. | Het is oké om fouten te maken.
Everyone makes mistakes. | Iedereen maakt fouten.
It's not the end of the world. | Het is het einde van de wereld niet.
Tomorrow is a new day. | Morgen is een nieuwe dag.
Cheer up! | Kop op!
Chin up! | Kin omhoog!
Smile! | Lach eens!
Be brave. | Wees dapper.
Be strong. | Wees sterk.
Be yourself. | Wees jezelf.
Be kind to yourself. | Wees lief voor jezelf.
You are not alone. | Je bent niet alleen.
I'm here for you. | Ik ben er voor je.
I'm on your side. | Ik sta aan jouw kant.
We're in this together. | We staan hier samen voor.
Let's do it together. | Laten we het samen doen.
You are stronger than you think. | Je bent sterker dan je denkt.
You are smarter than you think. | Je bent slimmer dan je denkt.
You can do anything. | Je kunt alles.
Anything is possible. | Alles is mogelijk.
Dreams come true. | Dromen komen uit.
Follow your dream. | Volg je droom.
Follow your heart. | Volg je hart.
Do what you love. | Doe waar je van houdt.
Start today. | Begin vandaag.
Start small. | Begin klein.
Take it one step at a time. | Zet één stap tegelijk.
Take your time. | Neem de tijd.
There's no rush. | Er is geen haast.
Slow and steady wins the race. | Langzaam maar zeker wint de race.
Practice makes progress. | Oefening baart vooruitgang.
Every day is a chance to learn. | Elke dag is een kans om te leren.
Learn from your mistakes. | Leer van je fouten.
Fall down, get up. | Val en sta weer op.
Get back up. | Sta weer op.
Shake it off. | Schud het van je af.
Let it go. | Laat het los.
Forget about it. | Vergeet het.
You got this. | Je kunt dit.
Go for it! | Ga ervoor!
Why not try? | Waarom zou je het niet proberen?
What do you have to lose? | Wat heb je te verliezen?
Give it a try. | Probeer het eens.
You won't know until you try. | Je weet het pas als je het probeert.
It's worth a try. | Het is het proberen waard.
Believe in yourself. | Geloof in jezelf.
Trust yourself. | Vertrouw op jezelf.
Be proud of yourself. | Wees trots op jezelf.
You should be proud. | Je mag trots zijn.
You make me proud. | Je maakt me trots.
That's the spirit! | Zo mag ik het horen!
Way to go! | Goed zo!
Keep it up! | Ga zo door!
Keep up the good work. | Ga zo door met het goede werk.
You're a star. | Je bent een ster.
You're amazing. | Je bent geweldig.
You inspire me. | Je inspireert me.
Thank you for helping me. | Dank je voor je hulp.
Thanks for believing in me. | Dank je dat je in me gelooft.
Don't be afraid. | Wees niet bang.
Don't be shy. | Wees niet verlegen.
Speak up. | Zeg wat je denkt.
Ask for help. | Vraag om hulp.
It's okay to ask for help. | Het is oké om hulp te vragen.
Take a break. | Neem even pauze.
Rest, then try again. | Rust uit en probeer het dan opnieuw.
Have fun! | Veel plezier!
Enjoy every moment. | Geniet van elk moment.
Good luck! | Succes!
Fingers crossed! | Duimen maar!
Break a leg! | Toi toi toi!
Hope for the best. | Hoop op het beste.
Every little bit helps. | Alle beetjes helpen.
Today is your day. | Vandaag is jouw dag.
Make today count. | Maak er een mooie dag van.
Never stop learning. | Stop nooit met leren.
Never stop dreaming. | Stop nooit met dromen.
You can do hard things. | Je kunt moeilijke dingen.
The best is yet to come. | Het beste moet nog komen.
Things will work out. | Het komt wel goed.
It'll work out. | Het loopt wel goed af.
Don't beat yourself up. | Neem het jezelf niet kwalijk.
It happens. | Dat gebeurt.
You did your best. | Je hebt je best gedaan.
Take it easy. | Rustig aan.
You'll figure it out. | Je komt er wel uit.
You got this! I believe in you. | Je kunt dit! Ik geloof in je.
Just do it! Don't be afraid. | Gewoon doen! Wees niet bang.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("inspire", {
  words: `
sell yourself short | jezelf tekortdoen | Doe jezelf niet tekort; je bent beter gekwalificeerd dan je denkt.
believe in yourself | in jezelf geloven | Je moet eerst in jezelf geloven.
you've got this | je kunt dit | Haal diep adem. Je kunt dit.
hang in there | hou vol | Hou vol, het wordt beter.
keep your chin up | kop op | Kop op; morgen is er weer een dag.
go for it | ga ervoor | Als je het wilt, ga ervoor!
give it a shot | het eens proberen | Waarom probeer je het niet eens?
step out of your comfort zone | buiten je comfortzone stappen | Groei begint als je buiten je comfortzone stapt.
comfort zone | de comfortzone | Het leven begint aan het einde van je comfortzone.
push yourself | jezelf pushen | Push jezelf, want niemand anders doet het voor je.
challenge | de uitdaging | Elke uitdaging is een kans om te groeien.
motivation | de motivatie | Motivatie zet je in gang; gewoonte houdt je gaande.
motivate | motiveren | Haar verhaal motiveerde me om het opnieuw te proberen.
inspire | inspireren | Je moed inspireert me.
inspiration | de inspiratie | Jij bent mijn inspiratie.
inspiring | inspirerend | Dat was een inspirerende speech.
encourage | aanmoedigen | Mijn leraar moedigde me aan om te solliciteren.
encouragement | de aanmoediging | Een beetje aanmoediging doet veel.
confidence | het zelfvertrouwen | Zelfvertrouwen komt door oefening.
confident | zelfverzekerd | Loop naar binnen alsof je zelfverzekerd bent.
self-esteem | het gevoel van eigenwaarde | Vriendelijke woorden kunnen het gevoel van eigenwaarde versterken.
self-doubt | de twijfel aan jezelf | Laat twijfel aan jezelf je niet tegenhouden.
potential | het potentieel | Je hebt zoveel potentieel.
progress | de vooruitgang | Vooruitgang, geen perfectie.
improve | verbeteren | Je wordt elke dag een beetje beter.
effort | de inspanning; de moeite | Je inspanning zal lonen.
pay off | lonen | Al je harde werk zal lonen.
determined | vastberaden | Ze is vastberaden om de race uit te lopen.
determination | de vastberadenheid | Vastberadenheid wint het van talent als talent niet hard werkt.
persistent | volhardend | Wees volhardend, dan kom je er wel.
patience | het geduld | Grote dromen vragen geduld.
patient | geduldig | Wees geduldig met jezelf.
positive | positief | Blijf positief.
optimistic | optimistisch | Ik ben optimistisch over de toekomst.
attitude | de houding | Je houding bepaalt hoe hoog je komt.
mindset | de mindset; de denkwijze | Verander je denkwijze, verander je leven.
growth mindset | de groeimindset | Met een groeimindset worden fouten lessen.
mistake | de fout | Een fout is het bewijs dat je het probeert.
setback | de tegenslag | Een tegenslag is de opmaat naar een comeback.
comeback | de comeback | Maak je klaar voor een geweldige comeback.
bounce back | terugveren; herstellen | Je kunt altijd herstellen van een mislukking.
failure | de mislukking | Mislukking is niet het tegenovergestelde van succes.
achieve | bereiken | Je kunt alles bereiken waarvoor je werkt.
achievement | de prestatie | Vier elke prestatie, groot of klein.
accomplish | volbrengen; bereiken | Kijk eens wat je dit jaar hebt bereikt.
milestone | de mijlpaal | Slagen voor de toets was een grote mijlpaal.
celebrate | vieren | Vier kleine overwinningen.
small wins | de kleine overwinningen | Kleine overwinningen tellen op tot grote resultaten.
habit | de gewoonte | Goede gewoonten bouwen een goed leven.
discipline | de discipline | Discipline is kiezen voor wat je het liefst wilt.
focus | zich richten op | Richt je op wat je kunt beïnvloeden.
priority | de prioriteit | Maak van je gezondheid een prioriteit.
purpose | het doel; de zingeving | Vind je levensdoel.
passion | de passie | Maak van je passie je beroep.
passionate | gepassioneerd | Wees gepassioneerd over wat je doet.
dedication | de toewijding | Haar toewijding maakte het team beter.
commitment | de inzet; de toewijding | Succes vraagt inzet.
strength | de kracht; de sterke kant | Ken je sterke kanten.
weakness | de zwakte | Maak van je zwakte een kracht.
overcome | overwinnen | Je kunt dit overwinnen.
struggle | de strijd | Je strijd van vandaag is je kracht van morgen.
tough | zwaar; taai | Zware tijden duren niet, taaie mensen wel.
obstacle | het obstakel | Elk obstakel leert je iets.
opportunity | de kans | Een kans lijkt vaak op hard werken.
make it | het redden | Ik weet dat je het gaat redden.
make a difference | het verschil maken | Eén persoon kan het verschil maken.
believe it or not | geloof het of niet | Geloof het of niet, ik ben gezakt voor mijn eerste rijexamen.
it's never too late | het is nooit te laat | Het is nooit te laat om iets nieuws te leren.
one day at a time | dag voor dag | Herstel gaat dag voor dag.
step by step | stap voor stap | Stap voor stap bereik je je doel.
little by little | beetje bij beetje | Beetje bij beetje wordt een beetje veel.
the sky's the limit | de hemel is de grens | Met jouw talent is de hemel de grens.
dream big | groot dromen | Droom groot en werk hard.
aim high | hoog mikken | Mik hoog, ook als je mist.
stand out | opvallen | Wees niet bang om op te vallen.
fit in | erbij passen | Je hoeft er niet in te passen om erbij te horen.
unique | uniek | Iedereen is uniek.
worth it | de moeite waard | Het uitzicht vanaf de top is de moeite waard.
deserve | verdienen | Je verdient het om gelukkig te zijn.
gratitude | de dankbaarheid | Dankbaarheid maakt van wat we hebben genoeg.
grateful | dankbaar | Ik ben dankbaar voor elke kans.
hopeful | hoopvol | Blijf hoopvol.
cheerful | vrolijk | Ze is 's ochtends altijd vrolijk.
role model | het rolmodel | Mijn moeder is mijn rolmodel.
mentor | de mentor | Een goede mentor ziet je potentieel.
support | de steun | Dank je voor je steun.
count on | rekenen op | Je kunt altijd op me rekenen.
look up to | opkijken naar | Ik kijk op naar mijn oudere zus.
proud of | trots op | Ik ben trots op hoe hard je hebt gewerkt.
recharge | opladen | Neem een weekend om op te laden.
burnout | de burn-out | Rust is hoe je een burn-out voorkomt.
balance | de balans | Vind een balans tussen werk en privé.
calm down | rustig worden | Word rustig en zet één stap tegelijk.
take a deep breath | diep ademhalen | Haal diep adem voordat je begint.
fresh start | de frisse start | Elke ochtend is een frisse start.
turning point | het keerpunt | Die mislukking was mijn keerpunt.
on the right track | op de goede weg | Ga door, je bent op de goede weg.
almost there | er bijna | Stop nu niet, je bent er bijna.
keep at it | volhouden | Hou vol, dan zie je resultaat.
willpower | de wilskracht | Er is wilskracht voor nodig om vroeg op te staan.
no guts, no glory | wie niet waagt, die niet wint | Wie niet waagt, die niet wint — vraag haar gewoon mee uit!
no pain, no gain | zonder moeite geen resultaat | Mijn benen doen pijn, maar zonder moeite geen resultaat.
no risk, no reward | geen risico, geen beloning | Geen risico, geen beloning — ik neem de baan aan.
nothing ventured, nothing gained | wie niet waagt, die niet wint | Solliciteer toch. Wie niet waagt, die niet wint.
go big or go home | alles of niets | Het is de finale, dus alles of niets!
now or never | nu of nooit | Het is nu of nooit, dus laten we het doen.
do or die | erop of eronder | Dit is een wedstrijd erop of eronder voor ons team.
sink or swim | zwemmen of verzuipen | Op mijn eerste dag was het zwemmen of verzuipen.
all in | er volledig voor gaan | Ik ga er volledig voor bij dit project.
give it 110% | er 110% voor gaan | Ga er in de laatste ronde 110% voor!
dig deep | diep gaan | Je bent moe, maar ga diep en eindig sterk.
bring it on | kom maar op | Een moeilijkere toets? Kom maar op!
game on | laat het spel beginnen | Denk je dat je me kunt verslaan? Laat het spel beginnen!
no excuses | geen excuses | Geen excuses — we trainen vandaag.
mind over matter | geest boven materie | Een marathon lopen is geest boven materie.
where there's a will, there's a way | waar een wil is, is een weg | Geen zorgen; waar een wil is, is een weg.
practice makes perfect | oefening baart kunst | Blijf piano spelen. Oefening baart kunst.
actions speak louder than words | daden zeggen meer dan woorden | Daden zeggen meer dan woorden, dus laat het ze zien.
the early bird catches the worm | de morgenstond heeft goud in de mond | Ik sta om zes uur op. De morgenstond heeft goud in de mond.
it ain't over till it's over | het is pas voorbij als het voorbij is | We staan tien punten achter, maar het is pas voorbij als het voorbij is.
sweat now, shine later | nu zweten, later stralen | Nu zweten, later stralen — nog één set!
leave it all on the field | alles geven | Het is de laatste wedstrijd. Geef alles.
the ball is in your court | de bal ligt bij jou | Ik heb mijn deel gedaan. De bal ligt bij jou.
reach for the stars | naar de sterren reiken | Reik altijd naar de sterren.
rise and shine | opstaan en stralen | Opstaan! Het is een nieuwe dag.
turn over a new leaf | een nieuwe bladzijde omslaan | Dit jaar sla ik een nieuwe bladzijde om.
take the plunge | de sprong wagen | Het is tijd om de sprong te wagen en ontslag te nemen.
keep your eyes on the prize | je doel voor ogen houden | Houd je doel voor ogen.
Rome wasn't built in a day | Rome is niet in één dag gebouwd | Wees geduldig; Rome is niet in één dag gebouwd.
every cloud has a silver lining | elk nadeel heeft zijn voordeel | Elk nadeel heeft zijn voordeel.
from rags to riches | van krantenjongen tot miljonair | Zijn verhaal is er een van krantenjongen tot miljonair.
make your mark | je stempel drukken | Ga erop uit en druk je stempel.
on top of the world | op de top van de wereld | Ik voel me op de top van de wereld.
the world is your oyster | de wereld ligt aan je voeten | Je bent jong; de wereld ligt aan je voeten.
back on your feet | er weer bovenop | Je bent er snel weer bovenop.
move mountains | bergen verzetten | Geloof kan bergen verzetten.
serve a purpose | een doel dienen | Zelfs een moeilijke ervaring kan een doel dienen.
come at a cost | een prijs hebben | Elk groot succes heeft zijn prijs.
reason for being | de bestaansreden | Iedereen verdient het te voelen dat zijn leven een bestaansreden heeft.
every coin has two sides | elke medaille heeft twee kanten | Elke medaille heeft twee kanten, dus probeer het grotere geheel te zien.
swing for the fences | voluit gaan | Speel niet op veilig. Ga voluit!
do it scared | doe het ondanks je angst | Je hoeft je niet klaar te voelen. Doe het ondanks je angst.
step up to the plate | je verantwoordelijkheid nemen | Als de leider weg is, moet iemand zijn verantwoordelijkheid nemen.
own it | ervoor uitkomen | Je hebt een fout gemaakt, dus kom ervoor uit en ga verder.
play to win | spelen om te winnen | Probeer niet alleen niet te verliezen. Speel om te winnen.
raise the bar | de lat hoger leggen | Laten we dit jaar de lat nog hoger leggen.
bring your A game | je beste beentje voorzetten | Het is de grote presentatie. Zet je beste beentje voor.
make waves | ophef maken; de boel opschudden | Wees niet bang om de boel op te schudden.
leave your mark | je stempel drukken | Zoek een manier om je stempel op de wereld te drukken.
check your ego at the door | je ego thuislaten | Laat in dit team je ego thuis.
go for broke | alles op alles zetten | We hebben nog één kans, dus laten we alles op alles zetten.
hit the ground running | meteen vliegend van start gaan | Ze ging in haar nieuwe baan meteen vliegend van start.
keep your eye on the prize | je doel voor ogen houden | Negeer het lawaai en houd je doel voor ogen.
finish strong | sterk eindigen | We zijn er bijna, dus laten we sterk eindigen.
get after it | ervoor gaan | Nieuwe week, nieuwe doelen. Laten we ervoor gaan!
make it happen | het laten gebeuren | Je hebt het plan. Zorg nu dat het gebeurt.
put yourself out there | jezelf laten zien | Je krijgt de baan nooit als je jezelf niet laat zien.
no effort, no progress | zonder inzet geen vooruitgang | Zonder inzet geen vooruitgang, dus blijf oefenen.
down-to-earth | nuchter | Hij is praktisch en nuchter.
strive for excellence | streven naar uitmuntendheid | We streven altijd naar uitmuntendheid in ons werk.
persist in what you do | volharden in wat je doet | Je moet volharden in wat je doet.
hold on to your goals | vasthouden aan je doelen | Houd vast aan je doelen, ook als het moeilijk wordt.
lenient | mild; toegeeflijk | Probeer milder te zijn voor anderen.
tell right from wrong | goed van kwaad onderscheiden | Kinderen moeten leren goed van kwaad te onderscheiden.
`,
  phrases: `
Don't sell yourself short. | Doe jezelf niet tekort.
You're selling yourself short. | Je doet jezelf tekort.
Hang in there. | Hou vol.
Keep your chin up. | Kop op.
Keep your head up. | Houd je hoofd omhoog.
You've got what it takes. | Je hebt wat ervoor nodig is.
You were born to do this. | Je bent hiervoor geboren.
Give it your all. | Geef alles wat je hebt.
Give it a shot. | Probeer het eens.
Take a chance on yourself. | Geef jezelf een kans.
Bet on yourself. | Zet in op jezelf.
It's now or never. | Het is nu of nooit.
There's no time like the present. | Er is geen beter moment dan nu.
What are you waiting for? | Waar wacht je nog op?
The first step is always the hardest. | De eerste stap is altijd het moeilijkst.
Rome wasn't built in a day. | Rome is niet in één dag gebouwd.
Good things take time. | Goede dingen hebben tijd nodig.
Progress, not perfection. | Vooruitgang, geen perfectie.
Done is better than perfect. | Af is beter dan perfect.
Focus on what you can control. | Richt je op wat je kunt beïnvloeden.
Don't compare yourself to others. | Vergelijk jezelf niet met anderen.
Everyone grows at their own pace. | Iedereen groeit in zijn eigen tempo.
Your only competition is who you were yesterday. | Je enige concurrent is wie je gisteren was.
Be better than you were yesterday. | Wees beter dan je gisteren was.
Failure is part of the process. | Mislukken hoort bij het proces.
Every failure is a lesson. | Elke mislukking is een les.
Mistakes are proof that you are trying. | Fouten zijn het bewijs dat je het probeert.
It's not about how many times you fall. | Het gaat er niet om hoe vaak je valt.
What matters is that you get back up. | Waar het om gaat, is dat je weer opstaat.
You learn more from failure than from success. | Je leert meer van mislukking dan van succes.
Turn your setbacks into comebacks. | Maak van je tegenslagen comebacks.
This too shall pass. | Ook dit gaat voorbij.
Tough times don't last, but tough people do. | Zware tijden duren niet, taaie mensen wel.
Things will get better. | Het wordt beter.
It gets easier. | Het wordt makkelijker.
You've come so far. | Je bent zo ver gekomen.
Don't quit now. | Stop nu niet.
Don't stop until you're proud. | Stop pas als je trots bent.
Believe you can and you're halfway there. | Geloof dat je het kunt, en je bent al halverwege.
If you can dream it, you can do it. | Als je het kunt dromen, kun je het doen.
Dream big, start small. | Droom groot, begin klein.
Aim high. | Mik hoog.
Shoot for the moon. | Mik op de maan.
The sky's the limit. | De hemel is de grens.
Step out of your comfort zone. | Stap buiten je comfortzone.
Growth happens outside your comfort zone. | Groei gebeurt buiten je comfortzone.
Feel the fear and do it anyway. | Voel de angst en doe het toch.
Courage isn't the absence of fear. | Moed is niet de afwezigheid van angst.
Be the change you want to see. | Wees de verandering die je wilt zien.
Small steps every day add up. | Elke dag kleine stappen tellen op.
Consistency beats intensity. | Regelmaat wint het van intensiteit.
Hard work pays off. | Hard werken loont.
Your hard work will pay off. | Je harde werk zal lonen.
All that effort was worth it. | Al die moeite was het waard.
You deserve this. | Je verdient dit.
You earned it. | Je hebt het verdiend.
Celebrate the small wins. | Vier de kleine overwinningen.
Give yourself some credit. | Geef jezelf wat erkenning.
Cut yourself some slack. | Wees wat milder voor jezelf.
Be patient with yourself. | Wees geduldig met jezelf.
You're doing better than you think. | Je doet het beter dan je denkt.
Don't be so hard on yourself. | Wees niet zo streng voor jezelf.
Stop doubting yourself. | Stop met twijfelen aan jezelf.
You're more capable than you realize. | Je kunt meer dan je beseft.
You have so much potential. | Je hebt zoveel potentieel.
Your future is bright. | Je toekomst ziet er rooskleurig uit.
Stay positive. | Blijf positief.
Look on the bright side. | Kijk naar de zonnige kant.
Every cloud has a silver lining. | Elk nadeel heeft zijn voordeel.
When one door closes, another one opens. | Als de ene deur dichtgaat, gaat er een andere open.
Everything happens for a reason. | Alles gebeurt met een reden.
It's never too late to start. | Het is nooit te laat om te beginnen.
It's never too late to change. | Het is nooit te laat om te veranderen.
You only live once. | Je leeft maar één keer.
Life is short; make it count. | Het leven is kort; maak er iets van.
Make every day count. | Laat elke dag tellen.
Find what you love and go for it. | Vind wat je leuk vindt en ga ervoor.
Stay true to yourself. | Blijf trouw aan jezelf.
Don't let anyone tell you that you can't. | Laat niemand je vertellen dat je het niet kunt.
Prove them wrong. | Bewijs dat ze ongelijk hebben.
Let your work speak for itself. | Laat je werk voor zich spreken.
Keep pushing. | Blijf doorzetten.
Push through. | Zet door.
Stick with it. | Hou vol.
Stay focused. | Blijf gefocust.
Eyes on the prize. | Houd je doel voor ogen.
You're on the right track. | Je bent op de goede weg.
Trust the process. | Vertrouw op het proces.
One day at a time. | Dag voor dag.
Take a deep breath and start again. | Haal diep adem en begin opnieuw.
It's okay not to be okay. | Het is oké om je niet oké te voelen.
Rest is part of the work. | Rust hoort bij het werk.
You can't pour from an empty cup. | Uit een lege kan kun je niet schenken.
I've got your back. | Ik sta achter je.
You can count on me. | Je kunt op me rekenen.
I knew you could do it. | Ik wist dat je het kon.
That was a huge step forward. | Dat was een enorme stap vooruit.
Look at how much you've grown. | Kijk eens hoeveel je gegroeid bent.
You make a difference. | Jij maakt het verschil.
Keep shining. | Blijf stralen.
No guts, no glory. | Wie niet waagt, die niet wint.
No pain, no gain. | Zonder moeite geen resultaat.
No risk, no reward. | Geen risico, geen beloning.
Nothing ventured, nothing gained. | Wie niet waagt, die niet wint.
Go big or go home. | Alles of niets.
It's do or die. | Het is erop of eronder.
I'm all in. | Ik ga er volledig voor.
Dig deep! | Ga diep!
Bring it on! | Kom maar op!
Game on! | Laat het spel beginnen!
No excuses. | Geen excuses.
It's mind over matter. | Het is geest boven materie.
Where there's a will, there's a way. | Waar een wil is, is een weg.
Practice makes perfect. | Oefening baart kunst.
Actions speak louder than words. | Daden zeggen meer dan woorden.
The early bird catches the worm. | De morgenstond heeft goud in de mond.
It ain't over till it's over. | Het is pas voorbij als het voorbij is.
Sweat now, shine later. | Nu zweten, later stralen.
Leave it all on the field. | Geef alles.
No effort, no progress. | Zonder inzet geen vooruitgang.
He is practical and down-to-earth. | Hij is praktisch en nuchter.
We always strive for excellence in our work. | We streven altijd naar uitmuntendheid in ons werk.
You need to persist in what you do. | Je moet volharden in wat je doet.
She is working hard to make progress. | Ze werkt hard om vooruitgang te boeken.
It's always wise to prepare for a rainy day. | Het is altijd verstandig een appeltje voor de dorst te bewaren.
Stay modest and calm, even when things go well. | Blijf bescheiden en kalm, ook als het goed gaat.
Try to be more lenient toward others. | Probeer milder te zijn voor anderen.
We should be grateful for the kindness others show us. | We moeten dankbaar zijn voor de vriendelijkheid die anderen ons tonen.
She is always ready to help others. | Ze staat altijd klaar om anderen te helpen.
We need to fix the mistakes before things get worse. | We moeten de fouten herstellen voordat het erger wordt.
Children should learn to tell right from wrong. | Kinderen moeten leren goed van kwaad te onderscheiden.
Be open-minded and follow good advice. | Sta open voor goed advies en volg het op.
A peaceful mind helps you stay focused on your goals. | Een rustige geest helpt je gefocust te blijven op je doelen.
Everything serves a purpose. | Alles dient een doel.
Sometimes, even a difficult experience serves a purpose. | Soms dient zelfs een moeilijke ervaring een doel.
Everything comes at a cost. | Alles heeft zijn prijs.
Success comes at a cost. | Succes heeft zijn prijs.
Everything has its reason for being. | Alles heeft zijn bestaansreden.
Nothing stays the same. Everything is constantly changing. | Niets blijft hetzelfde. Alles verandert voortdurend.
Not everything goes as we hope, but we can always learn something. | Niet alles gaat zoals we hopen, maar we kunnen altijd iets leren.
Everything matters. | Alles doet ertoe.
Even the smallest details matter. | Zelfs de kleinste details doen ertoe.
There is balance in everything. | Er is balans in alles.
There should be balance in everything we do. | Er moet balans zijn in alles wat we doen.
`,
});

// ---------- 高級 Advanced ----------
addDutch("inspire", {
  words: `
resilience | de veerkracht | Veerkracht wordt opgebouwd in moeilijke tijden.
resilient | veerkrachtig | Kinderen zijn veerkrachtiger dan we denken.
perseverance | het doorzettingsvermogen | Doorzettingsvermogen maakt van dromen werkelijkheid.
persevere | volharden | Als je volhardt, zul je slagen.
tenacity | de vasthoudendheid | Haar vasthoudendheid maakte indruk op het hele team.
tenacious | vasthoudend | Wees vasthoudend als je je doelen najaagt.
grit | het doorzettingsvermogen; de grit | Op de lange termijn is doorzettingsvermogen belangrijker dan talent.
fortitude | de geestkracht | Hij droeg de ziekte met grote geestkracht.
adversity | de tegenspoed | Tegenspoed laat zien wie we echt zijn.
hardship | de ontbering | Ontbering bereidt gewone mensen vaak voor op een buitengewoon lot.
triumph | de triomf | Haar herstel was een triomf van de menselijke geest.
prevail | zegevieren | Waarheid en vriendelijkheid zullen zegevieren.
undaunted | onverschrokken | Onverschrokken door de afwijzing solliciteerde ze opnieuw.
unwavering | onwankelbaar | Dank je voor je onwankelbare steun.
steadfast | standvastig | Blijf standvastig in je waarden.
relentless | onvermoeibaar | Succes kwam door onvermoeibaar oefenen.
indomitable | ontembaar | Ze heeft een ontembare geest.
unstoppable | niet te stoppen | Zodra je in jezelf gelooft, ben je niet te stoppen.
audacious | gedurfd | Stel een gedurfd doel.
ambition | de ambitie | Ambitie zonder actie is slechts een wens.
ambitious | ambitieus | Ze is jong, slim en ambitieus.
aspire | streven naar | Ik streef ernaar ooit arts te worden.
aspiration | de aspiratie; het streven | Schrijf je ambities op.
visionary | de visionair | Elke visionair werd ooit een dromer genoemd.
vision | de visie | Houd vast aan je visie.
self-belief | het geloof in jezelf | Geloof in jezelf is de eerste stap naar succes.
self-worth | de eigenwaarde | Je eigenwaarde wordt niet gemeten aan je cijfers.
self-compassion | de zelfcompassie | Zelfcompassie helpt je herstellen van fouten.
self-discipline | de zelfdiscipline | Zelfdiscipline is een vorm van zelfrespect.
self-improvement | de zelfverbetering | Lezen is een prima middel voor zelfontplooiing.
self-made | selfmade | Hij is een selfmade ondernemer.
imposter syndrome | het oplichterssyndroom | Veel hoogpresteerders lijden aan het oplichterssyndroom.
underestimate | onderschatten | Onderschat nooit de kracht van een kleine stap.
undervalue | onderwaarderen | Onderwaardeer je ervaring niet.
overthink | te veel nadenken | Denk er niet te veel over na; begin gewoon.
procrastinate | uitstellen | Stel het niet uit; begin nu.
procrastination | het uitstelgedrag | Uitstelgedrag is de dief van de tijd.
complacency | de zelfgenoegzaamheid | Zelfgenoegzaamheid is de vijand van vooruitgang.
complacent | zelfgenoegzaam | Word niet zelfgenoegzaam na één succes.
momentum | het momentum | Houd het momentum vast.
breakthrough | de doorbraak | Na maanden werk hadden we eindelijk een doorbraak.
epiphany | de openbaring; het inzicht | Ik kreeg een plotseling inzicht tijdens mijn ochtendloop.
transformation | de transformatie | Echte transformatie kost tijd.
transform | transformeren | Pijn kan je transformeren tot iemand die sterker is.
reinvent | opnieuw uitvinden | Het is nooit te laat om jezelf opnieuw uit te vinden.
flourish | floreren | Met de juiste steun floreren mensen.
thrive | gedijen; floreren | Overleef niet alleen; floreer.
excel | uitblinken | Ze blinkt uit in alles wat ze probeert.
excellence | de uitmuntendheid | Uitmuntendheid is een gewoonte, geen daad.
distinction | de onderscheiding | Hij studeerde af met onderscheiding.
legacy | de nalatenschap | Welke nalatenschap wil je achterlaten?
fulfillment | de voldoening | Echte voldoening komt van anderen helpen.
fulfilling | bevredigend | Lesgeven is een bevredigend beroep.
meaningful | betekenisvol | Leid een betekenisvol leven.
authentic | authentiek | Wees authentiek; de wereld heeft de echte jij nodig.
integrity | de integriteit | Integriteit is het juiste doen als niemand kijkt.
humility | de nederigheid | Nederigheid maakt grote mensen nog groter.
humble | bescheiden | Blijf bescheiden en blijf leren.
gracious | hoffelijk; sportief | Wees sportief in winst en in verlies.
magnanimous | grootmoedig | Hij was grootmoedig tegenover zijn rivalen.
empower | in staat stellen; versterken | Onderwijs kan jonge vrouwen sterker maken.
empowering | versterkend | Het was een versterkende ervaring.
uplifting | opbeurend | Wat een opbeurend verhaal!
invigorating | verkwikkend | Een ochtendzwempartij is verkwikkend.
exhilarating | opwindend | Over de finish komen was opwindend.
galvanize | in beweging brengen | Haar speech bracht de menigte in actie.
rally | zich herpakken | Laten we ons herpakken en sterk eindigen.
spur | aansporen | Kritiek spoorde hem aan om harder te werken.
instill | bijbrengen; inprenten | Goede coaches brengen zelfvertrouwen bij.
cultivate | ontwikkelen; cultiveren | Ontwikkel een leesgewoonte.
nurture | koesteren; voeden | Koester je talenten.
embrace | omarmen | Omarm de uitdaging.
seize | grijpen | Pluk de dag.
seize the moment | het moment grijpen | Grijp het moment voordat het voorbij is.
carpe diem | pluk de dag | Pluk de dag, vrienden.
rise to the occasion | zich van zijn beste kant laten zien | Toen het er het meest toe deed, wist ze zich van haar beste kant te laten zien.
go the extra mile | een stapje extra zetten | Geweldige werknemers zetten een stapje extra.
against all odds | tegen alle verwachtingen in | Tegen alle verwachtingen in wonnen ze het kampioenschap.
odds | de kansen | Laat je niet afschrikken door de kansen.
underdog | de underdog | Iedereen houdt van een underdogverhaal.
long shot | de gok; de kleine kans | Het is een gok, maar het proberen waard.
leap of faith | de sprong in het diepe | Een bedrijf beginnen is een sprong in het diepe.
calculated risk | het berekende risico | Neem berekende risico's.
uncharted | onbekend; onontgonnen | Wees niet bang voor onbekende wateren.
trailblazer | de pionier; de wegbereider | Ze was een wegbereider voor vrouwen in de wetenschap.
pioneer | de pionier | Hij was een pionier op het gebied van groene energie.
defy | tarten; trotseren | Overtref de verwachtingen.
transcend | overstijgen | Grote kunst kan taal overstijgen.
limitless | grenzeloos | Je potentieel is grenzeloos.
boundless | onbegrensd | Ze heeft onbegrensde energie.
silver lining | het lichtpuntje | Elk nadeel heeft zijn voordeel.
blessing in disguise | een geluk bij een ongeluk | Die baan kwijtraken was een geluk bij een ongeluk.
light at the end of the tunnel | het licht aan het einde van de tunnel | Ik zie eindelijk het licht aan het einde van de tunnel.
weather the storm | de storm doorstaan | Samen kunnen we de storm doorstaan.
stay the course | koers houden | Het is moeilijk, maar houd koers.
never say die | nooit opgeven | Hij heeft een houding van nooit opgeven.
the best is yet to come | het beste moet nog komen | Kop op — het beste moet nog komen.
fall seven times, stand up eight | val zeven keer, sta acht keer op | Onthoud: val zeven keer, sta acht keer op.
what doesn't kill you makes you stronger | wat je niet doodt, maakt je sterker | Ze zeggen: wat je niet doodt, maakt je sterker.
conviction | de overtuiging | Ze sprak met stille overtuiging.
fortune favors the brave | het geluk is met de dapperen | Het geluk is met de dapperen, dus zet je stap.
when the going gets tough, the tough get going | als het moeilijk wordt, gaan de sterken door | Als het moeilijk wordt, gaan de sterken door.
who dares wins | wie durft, wint | Wie durft, wint — dat is mijn motto.
fake it till you make it | doe alsof tot het lukt | Zenuwachtig? Doe alsof tot het lukt.
no man is an island | niemand is een eiland | Vraag om hulp; niemand is een eiland.
the harder you work, the luckier you get | hoe harder je werkt, hoe meer geluk je hebt | Hoe harder je werkt, hoe meer geluk je hebt.
champions are made, not born | kampioenen worden gemaakt, niet geboren | Onthoud: kampioenen worden gemaakt, niet geboren.
hustle | het harde werken; de inzet | Talent is niets zonder inzet.
grind | de dagelijkse sleur; het harde werk | Succes komt van het dagelijkse harde werk.
when life gives you lemons, make lemonade | maak van de nood een deugd | Maak van de nood een deugd.
the darkest hour is just before the dawn | het donkerste uur is vlak voor de dageraad | Het donkerste uur is vlak voor de dageraad.
a diamond in the rough | een ongeslepen diamant | Ze is een ongeslepen diamant.
burn the boats | de schepen achter je verbranden | Hij besloot zijn schepen achter zich te verbranden en zijn eigen bedrijf te beginnen.
cross the Rubicon | de Rubicon oversteken | Zodra je tekent, steek je de Rubicon over.
a long road ahead | een lange weg te gaan | Er is nog een lange weg te gaan, maar we komen er wel.
pull yourself up by your bootstraps | jezelf aan je eigen haren uit het moeras trekken | Trek jezelf aan je eigen haren uit het moeras.
rise from the ashes | uit de as herrijzen | Het bedrijf zal uit de as herrijzen.
shoot for the moon | naar de maan mikken | Mik op de maan.
strike while the iron is hot | het ijzer smeden als het heet is | Smeed het ijzer als het heet is.
the sky is not the limit | zelfs de hemel is niet de grens | Voor jou is zelfs de hemel niet de grens.
think big | groot denken | Denk groot en begin klein.
the journey is the reward | de reis is de beloning | Onthoud: de reis is de beloning.
a new lease on life | een nieuw leven | De operatie gaf hem een nieuw leven.
rise above | boven iets uitstijgen | Stijg boven de kritiek uit.
punch above your weight | boven je gewicht boksen | Met hard werken kun je boven je gewicht boksen.
moonshot | het megaproject; de maanlanding | De ziekte genezen is een megaproject, maar het proberen waard.
push the envelope | grenzen verleggen | Grote kunstenaars verleggen grenzen.
play the long game | op de lange termijn spelen | Om vertrouwen op te bouwen, moet je op de lange termijn denken.
embrace the suck | het zware omarmen | De training is meedogenloos, dus omarm het zware.
all or nothing | alles of niets | Het was alles of niets in de laatste ronde.
back yourself | op jezelf vertrouwen | Niemand kent je idee beter dan jij, dus vertrouw op jezelf.
`,
  phrases: `
Don't underestimate yourself; others certainly won't make that mistake twice. | Onderschat jezelf niet; anderen zullen die fout zeker geen twee keer maken.
You're far more qualified than you give yourself credit for. | Je bent veel geschikter dan je jezelf toedicht.
Don't let imposter syndrome talk you out of applying. | Laat het oplichterssyndroom je er niet van weerhouden te solliciteren.
The only person standing in your way is you. | De enige die je in de weg staat, ben jij zelf.
Success is not final, and failure is not fatal. | Succes is niet definitief en mislukking is niet fataal.
It's the courage to continue that counts. | Het gaat om de moed om door te gaan.
Fall seven times, stand up eight. | Val zeven keer, sta acht keer op.
What doesn't kill you makes you stronger. | Wat je niet doodt, maakt je sterker.
Adversity doesn't build character; it reveals it. | Tegenspoed vormt geen karakter; het onthult het.
Smooth seas never made a skilled sailor. | Een kalme zee heeft nooit een bekwame zeeman gemaakt.
The comeback is always stronger than the setback. | De comeback is altijd sterker dan de tegenslag.
Every setback is a setup for a comeback. | Elke tegenslag is de opmaat naar een comeback.
Pressure is a privilege. | Druk is een voorrecht.
Discomfort is the price of growth. | Ongemak is de prijs van groei.
Embrace the struggle; that's where the growth is. | Omarm de strijd; daar zit de groei.
The obstacle is the way. | Het obstakel is de weg.
Every expert was once a beginner. | Elke expert was ooit een beginner.
Comparison is the thief of joy. | Vergelijken is de dief van vreugde.
Run your own race. | Loop je eigen race.
Your pace is your own; don't let anyone rush you. | Je tempo is van jou; laat niemand je opjagen.
Talent gets you in the door, but character keeps you in the room. | Talent brengt je binnen, maar karakter houdt je binnen.
Hard work beats talent when talent doesn't work hard. | Hard werken verslaat talent als talent niet hard werkt.
Discipline will take you places motivation can't. | Discipline brengt je waar motivatie je niet kan brengen.
Motivation gets you started; habit keeps you going. | Motivatie zet je in gang; gewoonte houdt je gaande.
You don't have to be great to start, but you have to start to be great. | Je hoeft niet geweldig te zijn om te beginnen, maar je moet beginnen om geweldig te worden.
The best time to plant a tree was twenty years ago; the second best time is now. | Het beste moment om een boom te planten was twintig jaar geleden; het op één na beste moment is nu.
A journey of a thousand miles begins with a single step. | Een reis van duizend mijl begint met één stap.
Don't wait for the perfect moment; take the moment and make it perfect. | Wacht niet op het perfecte moment; grijp het moment en maak het perfect.
Opportunities don't happen; you create them. | Kansen gebeuren niet; je creëert ze.
Luck is what happens when preparation meets opportunity. | Geluk is wat er gebeurt als voorbereiding en kans elkaar ontmoeten.
Fortune favors the bold. | Het geluk is met de stoutmoedigen.
Seize the day. | Pluk de dag.
Take the leap; the net will appear. | Waag de sprong; het vangnet verschijnt vanzelf.
If it scares you, it might be worth doing. | Als het je bang maakt, is het misschien de moeite waard.
A ship in harbor is safe, but that's not what ships are built for. | Een schip in de haven is veilig, maar daarvoor worden schepen niet gebouwd.
Courage is grace under pressure. | Moed is gratie onder druk.
You miss one hundred percent of the shots you don't take. | Je mist honderd procent van de schoten die je niet neemt.
The greatest risk is not taking one. | Het grootste risico is er geen nemen.
Aim for the moon; even if you miss, you'll land among the stars. | Mik op de maan; ook als je mist, land je tussen de sterren.
Set goals that scare you a little and excite you a lot. | Stel doelen die je een beetje bang maken en heel enthousiast.
Ambition is the path to success; persistence is the vehicle you arrive in. | Ambitie is de weg naar succes; volharding is het voertuig waarmee je aankomt.
Rise to the occasion. | Laat je van je beste kant zien.
Go the extra mile; it's never crowded. | Zet een stapje extra; daar is het nooit druk.
Stay hungry, stay humble. | Blijf hongerig, blijf bescheiden.
Be humble in victory and gracious in defeat. | Wees bescheiden in de overwinning en sportief in de nederlaag.
Excellence is not an act but a habit. | Uitmuntendheid is geen daad maar een gewoonte.
We are what we repeatedly do. | We zijn wat we herhaaldelijk doen.
Small daily improvements lead to stunning results over time. | Kleine dagelijkse verbeteringen leiden na verloop van tijd tot verbluffende resultaten.
Success is the sum of small efforts repeated day in and day out. | Succes is de som van kleine inspanningen, dag in dag uit herhaald.
Don't count the days; make the days count. | Tel de dagen niet; laat de dagen tellen.
The pain you feel today will be the strength you feel tomorrow. | De pijn die je vandaag voelt, is de kracht die je morgen voelt.
Out of difficulty comes opportunity. | Uit moeilijkheden ontstaan kansen.
Every cloud has a silver lining, if you're willing to look for it. | Elk nadeel heeft zijn voordeel, als je bereid bent ernaar te zoeken.
That rejection may turn out to be a blessing in disguise. | Die afwijzing kan een geluk bij een ongeluk blijken te zijn.
There's light at the end of the tunnel. | Er is licht aan het einde van de tunnel.
We will weather this storm together. | We doorstaan deze storm samen.
Stay the course, even when progress feels invisible. | Houd koers, ook als de vooruitgang onzichtbaar lijkt.
Trust the timing of your life. | Vertrouw op de timing van je leven.
Your story isn't over yet. | Je verhaal is nog niet voorbij.
The chapter you're in isn't the whole book. | Het hoofdstuk waarin je zit, is niet het hele boek.
Don't judge your life by one bad day. | Beoordeel je leven niet op één slechte dag.
Be gentle with yourself; you're doing the best you can. | Wees mild voor jezelf; je doet je best.
Your worth isn't defined by your productivity. | Je waarde wordt niet bepaald door je productiviteit.
Self-compassion is not self-indulgence. | Zelfcompassie is geen zelfverwennerij.
Rest when you must, but don't you quit. | Rust als het moet, maar geef niet op.
Burnout isn't a badge of honor. | Een burn-out is geen erebewijs.
Protect your peace. | Bescherm je innerlijke rust.
Surround yourself with people who lift you higher. | Omring je met mensen die je hoger tillen.
Iron sharpens iron. | IJzer scherpt ijzer.
Be the kind of person you needed when you were younger. | Wees het soort persoon dat je nodig had toen je jonger was.
Lead by example. | Geef het goede voorbeeld.
Kindness is never wasted. | Vriendelijkheid is nooit verspild.
Live the life you'd be proud to tell your children about. | Leid het leven waarover je trots aan je kinderen zou vertellen.
Leave the world a little better than you found it. | Laat de wereld een beetje beter achter dan je haar aantrof.
What you do today can improve all your tomorrows. | Wat je vandaag doet, kan al je morgens verbeteren.
Don't let what you cannot do interfere with what you can do. | Laat wat je niet kunt niet in de weg staan van wat je wel kunt.
Focus on progress, not on how far you still have to go. | Richt je op vooruitgang, niet op hoe ver je nog moet.
Celebrate how far you've come, not just how far you have to go. | Vier hoe ver je gekomen bent, niet alleen hoe ver je nog moet.
Defy the odds. | Tart de verwachtingen.
Everyone loves an underdog story; make yours one worth telling. | Iedereen houdt van een underdogverhaal; maak van het jouwe er een dat het vertellen waard is.
It always seems impossible until it's done. | Het lijkt altijd onmogelijk tot het gedaan is.
The harder the battle, the sweeter the victory. | Hoe zwaarder de strijd, hoe zoeter de overwinning.
Great things never come from comfort zones. | Grote dingen komen nooit uit comfortzones.
Growth is uncomfortable because you've never been here before. | Groei is ongemakkelijk omdat je hier nog nooit bent geweest.
Reinvent yourself as many times as you need to. | Vind jezelf zo vaak opnieuw uit als nodig is.
It's never too late to be what you might have been. | Het is nooit te laat om te worden wie je had kunnen zijn.
Change is hard at first, messy in the middle and gorgeous at the end. | Verandering is eerst moeilijk, halverwege rommelig en aan het eind prachtig.
Don't just survive; thrive. | Overleef niet alleen; floreer.
Bloom where you are planted. | Bloei waar je geplant bent.
Be relentless in pursuit of what sets your soul on fire. | Wees onvermoeibaar in het najagen van wat je ziel in vuur en vlam zet.
Your potential is limitless if you're willing to put in the work. | Je potentieel is grenzeloos als je bereid bent het werk te doen.
Doubt kills more dreams than failure ever will. | Twijfel doodt meer dromen dan mislukking ooit zal doen.
Believe in yourself even when no one else does. | Geloof in jezelf, ook als niemand anders dat doet.
You were given this life because you're strong enough to live it. | Je hebt dit leven gekregen omdat je sterk genoeg bent om het te leven.
Keep your eyes on the stars and your feet on the ground. | Houd je ogen op de sterren en je voeten op de grond.
Stay patient and trust your journey. | Blijf geduldig en vertrouw op je reis.
One day, you'll thank yourself for not giving up. | Op een dag zul je jezelf bedanken dat je niet hebt opgegeven.
The view from the top is worth every step of the climb. | Het uitzicht vanaf de top is elke stap van de klim waard.
Never mistake a single defeat for a final defeat. | Verwar een enkele nederlaag nooit met een definitieve nederlaag.
The best is yet to come, and it's closer than you think. | Het beste moet nog komen, en het is dichterbij dan je denkt.
Fortune favors the brave. | Het geluk is met de dapperen.
When the going gets tough, the tough get going. | Als het moeilijk wordt, gaan de sterken door.
Who dares wins. | Wie durft, wint.
Fake it till you make it. | Doe alsof tot het lukt.
No man is an island. | Niemand is een eiland.
The harder you work, the luckier you get. | Hoe harder je werkt, hoe meer geluk je hebt.
Champions are made, not born. | Kampioenen worden gemaakt, niet geboren.
Hard work beats talent, but only if you hustle. | Hard werken verslaat talent, maar alleen als je echt aanpakt.
Fall in love with the grind. | Word verliefd op het harde werk.
Cease to struggle and you cease to live. | Wie ophoudt te strijden, houdt op te leven.
You can't please everyone. | Je kunt het niet iedereen naar de zin maken.
Sow nothing, reap nothing. | Wie niet zaait, zal niet oogsten.
Keep on going and never give up. | Ga door en geef nooit op.
Time and tide wait for no man. | Tijd en tij wachten op niemand.
After all, tomorrow is another day. | Morgen is tenslotte weer een dag.
An idle youth, a needy age. | Een luie jeugd, een behoeftige ouderdom.
A single spark can start a prairie fire. | Eén vonk kan een prairiebrand veroorzaken.
What pains us trains us. | Wat ons pijn doet, maakt ons sterker.
The only way out is through. | De enige weg naar buiten is erdoorheen.
Every single day counts. | Elke dag telt.
It's okay to not be okay. | Het is oké om je niet oké te voelen.
Things change, roll with them. | Dingen veranderen; beweeg mee.
While there's life, there's hope. | Zolang er leven is, is er hoop.
Give it time, let it pass. | Geef het tijd, laat het voorbijgaan.
Wander where the WiFi is weak. | Dwaal rond waar de wifi zwak is.
`,
});
