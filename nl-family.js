// 荷蘭文對照（Nederlands）：家庭生活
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
addDutch("family", {
  words: `
family | het gezin; de familie | Ik heb een grote familie.
parents | de ouders | Mijn ouders wonen in Tainan.
brother | de broer | Mijn broer is tien jaar oud.
cook | koken | Mijn vader kookt op zondag het avondeten.
together | samen | We eten elke avond samen.
love | houden van | Ik hou van mijn familie.
mother | de moeder | Mijn moeder is verpleegkundige.
father | de vader | Mijn vader werkt bij een bank.
sister | de zus | Mijn zus zit op de middelbare school.
grandmother | de grootmoeder | Mijn grootmoeder maakt heerlijke dumplings.
grandfather | de grootvader | Mijn grootvader is tachtig jaar oud.
baby | de baby | De baby slaapt.
son | de zoon | Ze hebben één zoon.
daughter | de dochter | Hun dochter is heel slim.
husband | de man; de echtgenoot | Haar man is leraar.
wife | de vrouw; de echtgenote | Zijn vrouw komt uit Japan.
uncle | de oom | Mijn oom woont in Amerika.
aunt | de tante | Mijn tante gaf me een cadeau.
cousin | de neef; de nicht | Mijn neef en ik zijn even oud.
pet | het huisdier | Heb je een huisdier?
dog | de hond | We laten elke avond de hond uit.
cat | de kat | Onze kat slaapt de hele dag.
kid | het kind | Ze hebben drie kinderen.
twins | de tweeling | Mijn zussen zijn een tweeling.
help | helpen | Kun je me helpen, papa?
busy | druk | Mama heeft het nu druk.
tired | moe | Papa is moe na het werk.
young | jong | Mijn broer is te jong om auto te rijden.
tall | lang | Mijn vader is heel lang.
visit | bezoeken | We gaan elke zondag bij oma op bezoek.
hug | de knuffel | Geef me een knuffel!
shopping | het winkelen | Mama en ik gaan op zaterdag winkelen.
share | delen | Deel je speelgoed alsjeblieft met je zus.
kind | lief; aardig | Mijn oma is heel lief.
mom | mama | Mama, ik ben thuis!
dad | papa | Papa leest de krant.
grandma | oma | Oma vertelt geweldige verhalen.
grandpa | opa | Opa kweekt groenten.
child | het kind | Ze hebben één kind.
children | de kinderen | De kinderen spelen buiten.
boy | de jongen | De jongen is mijn broer.
girl | het meisje | Dat meisje is mijn nichtje.
man | de man | De man hiernaast is dokter.
woman | de vrouw | De vrouw in het rood is mijn tante.
old | oud | Mijn opa is oud maar sterk.
bath | het bad | De baby gaat elke avond in bad.
teeth | de tanden | Poets je tanden voor het slapengaan.
bedtime | de bedtijd | Het is al na je bedtijd!
clean up | opruimen | Ruim je speelgoed op, alsjeblieft.
dishes | de afwas | Ik doe de afwas na het eten.
make | maken | Mama maakt elke dag het ontbijt.
cry | huilen | De baby begon te huilen.
nap | het dutje | Opa doet na de lunch een dutje.
playground | de speeltuin | Laten we naar de speeltuin gaan.
proud | trots | Mijn ouders zijn trots op me.
worry | zich zorgen maken | Maak je geen zorgen, mama.
careful | voorzichtig | Wees voorzichtig op de trap.
older | ouder | Mijn oudere zus studeert.
younger | jonger | Mijn jongere broertje is vijf.
only | enig | Ik ben het enige meisje in mijn gezin.
family name | de achternaam | Wat is je achternaam?
look like | lijken op | Je lijkt op je moeder.
kiss | de kus | Geef oma een kusje.
Sunday | de zondag | Elke zondag hebben we een familielunch.
smile | de glimlach | Oma heeft een warme glimlach.
baby sister | het zusje | Ik heb een babyzusje.
dinner table | de eettafel | We praten aan de eettafel.
toys | het speelgoed | Ruim je speelgoed op.
grandson | de kleinzoon | Oma is dol op haar kleinzoon.
granddaughter | de kleindochter | Haar kleindochter is drie.
home | thuis | Ik ga om vijf uur naar huis.
house | het huis | We wonen in een klein huis.
birthday | de verjaardag | Vandaag is mijn moeder jarig.
cake | de taart | Papa heeft een verjaardagstaart gekocht.
party | het feest | We hadden een familiefeest.
photo | de foto | Laten we een familiefoto maken.
breakfast | het ontbijt | We ontbijten samen.
lunch | de lunch | Opa maakt op zondag de lunch.
dinner | het avondeten | Het avondeten is om zeven uur.
wake up | wakker worden | Word wakker! Het is tijd voor school.
happy | blij; gelukkig | Mijn gezin is gelukkig.
sad | verdrietig | De baby is verdrietig.
angry | boos | Mama is boos op me.
sorry | sorry | Sorry, papa.
thanks | bedankt | Bedankt voor het eten, mama!
good night | welterusten | Welterusten, lieverd.
bedroom | de slaapkamer | Mijn zus en ik delen een slaapkamer.
bed | het bed | Het is bedtijd.
story | het verhaal | Lees me een verhaaltje voor, papa.
read | lezen | Oma leest graag de krant.
game | het spel | Na het eten doen we een spelletje.
garden | de tuin | Opa werkt in de tuin.
walk | wandelen; uitlaten | We laten elke avond de hond uit.
park | het park | Laten we naar het park gaan.
car | de auto | Papa rijdt de auto.
trip | de reis; het uitstapje | We maakten een gezinsreis naar Hualien.
holiday | de feestdag; de vakantie | We gaan op elke feestdag bij oma langs.
goldfish | de goudvis | Mijn broer heeft een goudvis.
hamster | de hamster | Onze hamster slaapt de hele dag.
rabbit | het konijn | Mijn zus wil een konijn.
booger | het snotje | Er zit een snotje op je gezicht. Gebruik een zakdoekje!
earwax | het oorsmeer | Maak oorsmeer niet schoon met je vinger.
snot | het snot | Veeg het snot van je gezicht met een zakdoekje.
runny nose | de loopneus | De baby heeft een loopneus.
sweat | het zweet | Je bent helemaal bezweet. Ga douchen.
oversleep | zich verslapen | Zet twee wekkers zodat je je niet verslaapt.
miss my alarm | mijn wekker niet horen | Op maandag hoor ik mijn wekker altijd niet.
sleep in | uitslapen | Op zondag slaap ik graag uit.
catch up on sleep | slaap inhalen | Tijdens de zakenreis sliep ik nauwelijks. Dit weekend moet ik slaap inhalen.
get some extra sleep | wat langer slapen | Morgenochtend heb ik niets gepland. Ik ga wat langer slapen.
trouble sleeping | moeite met slapen | Ik heb de laatste tijd moeite met slapen.
fall asleep | in slaap vallen | Ik val altijd in slaap op de bank.
awake | wakker | De baby was de hele nacht wakker.
`,
  phrases: `
How many people are in your family? | Hoeveel mensen zijn er in je gezin?
I'm the oldest child. | Ik ben het oudste kind.
Good night, Mom. | Welterusten, mama.
This is my family. | Dit is mijn gezin.
I have one brother and one sister. | Ik heb één broer en één zus.
I'm an only child. | Ik ben enig kind.
There are four people in my family. | Ons gezin bestaat uit vier personen.
This is my mom. | Dit is mijn moeder.
This is my dad. | Dit is mijn vader.
My grandma lives with us. | Mijn oma woont bij ons.
My grandpa is eighty years old. | Mijn opa is tachtig jaar oud.
My brother is older than me. | Mijn broer is ouder dan ik.
My sister is two years younger. | Mijn zus is twee jaar jonger.
I love my family. | Ik hou van mijn familie.
I miss my mom. | Ik mis mijn moeder.
Call your mother. | Bel je moeder.
Mom, I'm home! | Mama, ik ben thuis!
Dad is at work. | Papa is aan het werk.
Mom is cooking dinner. | Mama kookt het avondeten.
Dinner's ready! Come and eat. | Het eten is klaar! Kom eten.
Let's eat together. | Laten we samen eten.
Wash your hands first. | Was eerst je handen.
Help your mother, please. | Help je moeder even, alsjeblieft.
Set the table. | Dek de tafel.
Clear the table. | Ruim de tafel af.
Who's doing the dishes tonight? | Wie doet er vanavond de afwas?
It's your turn. | Jij bent aan de beurt.
Go to bed. It's late. | Ga naar bed. Het is laat.
Brush your teeth. | Poets je tanden.
Time to wake up! | Tijd om op te staan!
Get dressed for school. | Kleed je aan voor school.
Don't forget your lunch. | Vergeet je lunch niet.
Have a good day at school. | Fijne dag op school.
How was school today? | Hoe was het vandaag op school?
Did you finish your homework? | Heb je je huiswerk af?
Turn off the TV and do your homework. | Zet de tv uit en maak je huiswerk.
Be nice to your sister. | Wees lief voor je zus.
Say sorry to your brother. | Zeg sorry tegen je broer.
Share your toys. | Deel je speelgoed.
Stop fighting! | Hou op met ruziemaken!
Clean your room. | Ruim je kamer op.
Don't shout. | Niet schreeuwen.
Listen to your mother. | Luister naar je moeder.
Be careful! | Pas op!
Hold my hand. | Geef me een hand.
I'm proud of you. | Ik ben trots op je.
Good night. I love you. | Welterusten. Ik hou van je.
Sweet dreams. | Slaap lekker.
We're having a baby. | We krijgen een baby.
The baby is crying. | De baby huilt.
The baby is sleeping. | De baby slaapt.
Can you hold the baby? | Kun jij de baby even vasthouden?
My son is five. | Mijn zoon is vijf.
My daughter is in high school. | Mijn dochter zit op de middelbare school.
I have two children. | Ik heb twee kinderen.
We visit my grandparents every weekend. | We gaan elk weekend bij mijn grootouders langs.
My aunt lives in Tainan. | Mijn tante woont in Tainan.
My uncle is a doctor. | Mijn oom is dokter.
My cousin is my best friend. | Mijn neef is mijn beste vriend.
We have a family dinner on Sunday. | Op zondag eten we met de hele familie.
Happy Mother's Day! | Fijne Moederdag!
Happy Father's Day! | Fijne Vaderdag!
Thank you, Mom. | Dank je, mama.
I'm married. | Ik ben getrouwd.
This is my husband. | Dit is mijn man.
This is my wife. | Dit is mijn vrouw.
We got married last year. | We zijn vorig jaar getrouwd.
We have a dog. | We hebben een hond.
Walk the dog, please. | Laat de hond even uit, alsjeblieft.
Feed the cat. | Geef de kat eten.
Whose turn is it to cook? | Wie is er aan de beurt om te koken?
Let's go out as a family. | Laten we met het hele gezin uitgaan.
We're going to the park. | We gaan naar het park.
Put on your shoes. | Doe je schoenen aan.
Are you ready? Let's go. | Ben je klaar? Kom op.
Where's Dad? | Waar is papa?
He's in the garden. | Hij is in de tuin.
Can I go to my friend's house? | Mag ik naar mijn vriend?
Be home by six. | Wees om zes uur thuis.
Call me when you get there. | Bel me als je er bent.
I'm sorry, Mom. | Het spijt me, mama.
It's okay. | Het is goed.
Give me a hug. | Geef me een knuffel.
You look like your father. | Je lijkt op je vader.
She has her mother's eyes. | Ze heeft de ogen van haar moeder.
We're a big family. | We zijn een grote familie.
My parents are very kind. | Mijn ouders zijn heel lief.
My mom works at a hospital. | Mijn moeder werkt in een ziekenhuis.
My dad likes fishing. | Mijn vader vist graag.
My brother plays basketball. | Mijn broer speelt basketbal.
My sister is a student. | Mijn zus is student.
Grandma tells us stories. | Oma vertelt ons verhalen.
Can we have pizza tonight? | Mogen we vanavond pizza?
Ask your father. | Vraag het aan je vader.
Not today. Maybe tomorrow. | Vandaag niet. Misschien morgen.
Please be quiet. Grandpa is sleeping. | Doe alsjeblieft zacht. Opa slaapt.
My family is very important to me. | Mijn familie is heel belangrijk voor me.
Do you have any brothers or sisters? | Heb je broers of zussen?
My parents are at home. | Mijn ouders zijn thuis.
Let's take a family photo. | Laten we een familiefoto maken.
I overslept and was late for work. | Ik had me verslapen en kwam te laat op mijn werk.
She overslept because she went to bed too late. | Ze had zich verslapen omdat ze te laat naar bed was gegaan.
I missed my alarm, so I woke up an hour later than usual. | Ik had mijn wekker niet gehoord, dus werd ik een uur later wakker dan normaal.
I was so tired that I missed my alarm this morning. | Ik was zo moe dat ik vanochtend mijn wekker niet hoorde.
I slept in on Sunday and felt really relaxed. | Ik heb zondag uitgeslapen en voelde me echt ontspannen.
I love sleeping in on weekends. | Ik vind het heerlijk om in het weekend uit te slapen.
I really need to catch up on sleep. | Ik moet echt slaap inhalen.
I have a headache. I'm going to take a short nap. | Ik heb hoofdpijn. Ik ga even een dutje doen.
I usually take a nap after lunch. | Meestal doe ik na de lunch een dutje.
I don't have to work tomorrow, so I can sleep in. | Ik hoef morgen niet te werken, dus ik kan uitslapen.
I had trouble sleeping last night because it was too hot. | Ik kon vannacht moeilijk slapen omdat het te warm was.
I couldn't fall asleep. | Ik kon niet in slaap vallen.
I was exhausted, but I couldn't fall asleep. | Ik was uitgeput, maar ik kon niet in slaap vallen.
I was awake all night worrying about the exam. | Ik lag de hele nacht wakker van zorgen over het examen.
I didn't get any sleep. | Ik heb geen oog dichtgedaan.
I didn't get any sleep before my flight. | Ik heb voor mijn vlucht geen oog dichtgedaan.
I suffer from insomnia. | Ik lijd aan slapeloosheid.
He suffers from insomnia and often wakes up during the night. | Hij lijdt aan slapeloosheid en wordt 's nachts vaak wakker.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("family", {
  words: `
chores | de huishoudelijke klusjes | We verdelen de klusjes in huis.
relatives | de familieleden | Met Chinees Nieuwjaar gaan we bij familie op bezoek.
raise | opvoeden | Mijn grootouders hebben me mee opgevoed.
get along | goed met elkaar overweg kunnen | Ik kan goed met mijn zus overweg.
argue | ruziemaken | Mijn broers maken vaak ruzie over kleinigheden.
reunion | de reünie | Elke zomer hebben we een familiereünie.
household | het huishouden | Ons huishouden telt vijf leden.
sibling | de broer of zus | Heb je broers of zussen?
only child | het enig kind | Als enig kind was ik vaak eenzaam.
nephew | de neef | Mijn neefje is net naar de kleuterschool gegaan.
niece | de nicht | Mijn nichtje tekent heel graag.
in-laws | de schoonfamilie | Oudejaarsavond vieren we met mijn schoonfamilie.
stepmother | de stiefmoeder | Mijn stiefmoeder heeft me altijd goed behandeld.
newborn | de pasgeborene | Pasgeboren baby's slapen tot zeventien uur per dag.
toddler | de peuter | Peuters hebben voortdurend aandacht nodig.
teenager | de tiener | Tiener zijn is niet makkelijk.
babysitter | de oppas | We hebben een oppas geregeld voor vrijdagavond.
allowance | het zakgeld | Ik krijg wekelijks zakgeld voor de klusjes.
curfew | de avondklok; de tijd dat je thuis moet zijn | Ik moet om tien uur thuis zijn.
grounded | huisarrest hebben | Ik kreeg huisarrest omdat ik had gelogen.
spoil | verwennen | Grootouders verwennen hun kleinkinderen graag.
discipline | straffen; disciplineren | Ouders zijn het oneens over hoe ze kinderen moeten straffen.
respect | respecteren | We moeten ouderen respecteren.
responsible | verantwoordelijk | Mijn zoon is heel verantwoordelijk voor zijn leeftijd.
independent | zelfstandig | Ze werd al jong zelfstandig.
divorce | de scheiding | Een scheiding is zwaar voor kinderen.
single parent | de alleenstaande ouder | Alleenstaande ouder zijn is veel werk.
adopt | adopteren | Ze besloten een kind te adopteren.
anniversary | de trouwdag | Mijn ouders zijn dertig jaar getrouwd.
wedding | de bruiloft | De bruiloft van mijn nicht is in mei.
engaged | verloofd | Mijn zus heeft zich net verloofd!
pregnant | zwanger | Mijn tante is zwanger van haar tweede kind.
routine | de routine | Onze ochtendroutine is chaotisch.
stepfather | de stiefvader | Mijn stiefvader heeft me leren autorijden.
half-brother | de halfbroer | Mijn halfbroer is tien jaar jonger.
grandchild | het kleinkind | Ze hebben vijf kleinkinderen.
great-grandmother | de overgrootmoeder | Mijn overgrootmoeder is vijfennegentig.
father-in-law | de schoonvader | Mijn schoonvader vist graag.
ancestor | de voorouder | Tijdens het Qingmingfeest eren we onze voorouders.
generation | de generatie | In dit huis wonen drie generaties.
take after | aarden naar | Lijk je meer op je moeder of op je vader?
bring up | opvoeden | Het is moeilijk om in een grote stad kinderen op te voeden.
look after | zorgen voor; passen op | Kun jij dit weekend op mijn kat passen?
pick up | ophalen | Ik haal mijn zoon om vijf uur op.
drop off | afzetten; brengen | Ik breng de kinderen naar school.
housework | het huishoudelijk werk | We verdelen het huishoudelijk werk eerlijk.
family gathering | de familiebijeenkomst | Elke zondag komt de familie bij elkaar.
quality time | de quality time | Ik probeer echt tijd door te brengen met mijn kinderen.
close-knit | hecht | We zijn een hechte familie.
quarrel | ruziemaken | Mijn ouders maken zelden ruzie.
house rules | de huisregels | Onze huisregel: geen telefoons aan tafel.
screen time | de schermtijd | We beperken de schermtijd van onze kinderen.
praise | prijzen; complimenteren | Geef je kinderen een compliment als ze hun best doen.
punish | straffen | Moeten ouders kinderen straffen voor liegen?
tantrum | de driftbui | Mijn peuter kreeg een driftbui in de winkel.
diaper | de luier | Ik heb vanochtend drie luiers verschoond.
stroller | de kinderwagen; de buggy | We nemen de buggy mee in de metro.
daycare | het kinderdagverblijf | Onze zoon gaat naar het kinderdagverblijf.
retired | gepensioneerd | Mijn gepensioneerde grootouders reizen veel.
widow | de weduwe | Ze werd op haar zestigste weduwe.
elderly | bejaard | We gaan bij onze bejaarde buren langs.
family tree | de stamboom | We hebben in de klas onze stamboom getekend.
marriage | het huwelijk | Ze hebben een gelukkig huwelijk.
propose | een aanzoek doen | Hij deed haar een aanzoek op het strand.
honeymoon | de huwelijksreis | Ze gingen op huwelijksreis naar Bali.
newlyweds | het pasgetrouwde stel | Het pasgetrouwde stel trok in een klein appartement.
brother-in-law | de zwager | Mijn zwager is kok.
sister-in-law | de schoonzus | Mijn schoonzus woont in Tainan.
mother-in-law | de schoonmoeder | Mijn schoonmoeder kookt geweldig.
son-in-law | de schoonzoon | Hun schoonzoon komt uit Canada.
daughter-in-law | de schoondochter | Hun schoondochter is arts.
stepdaughter | de stiefdochter | Hij kan goed overweg met zijn stiefdochter.
godmother | de peettante | Mijn peettante stuurt me elk jaar een kaart.
great-grandfather | de overgrootvader | Mijn overgrootvader kwam uit Fujian.
nanny | de nanny; de kinderoppas | De nanny haalt de kinderen van school.
pocket money | het zakgeld | Hoeveel zakgeld krijg jij?
bedtime story | het verhaaltje voor het slapengaan | Papa leest elke avond een verhaaltje voor.
sleepover | de logeerpartij | Mag ik bij Amy logeren?
lullaby | het slaapliedje | Mama zong een slaapliedje voor de baby.
nursery | de babykamer | We hebben de babykamer geel geverfd.
pacifier | de speen | De baby wil niet slapen zonder speen.
baby bottle | het zuigflesje | Was het zuigflesje in heet water.
high chair | de kinderstoel | Zet de baby in de kinderstoel.
car seat | het autostoeltje | Kinderen moeten in een autostoeltje.
playdate | de speelafspraak | Mijn zoon heeft vanmiddag een speelafspraak.
school run | het halen en brengen naar school | Ik breng elke ochtend de kinderen naar school.
parenting | het ouderschap; de opvoeding | Opvoeden is moeilijker dan ik had verwacht.
mood swings | de stemmingswisselingen | Tieners hebben vaak stemmingswisselingen.
adolescence | de adolescentie; de puberteit | De puberteit kan een moeilijke tijd zijn.
puberty | de puberteit | Kinderen komen op verschillende leeftijden in de puberteit.
rebellious | opstandig | Hij was als tiener erg opstandig.
obedient | gehoorzaam | Ze was een gehoorzaam kind.
naughty | stout | Het stoute jongetje verstopte de schoenen van zijn zus.
well-behaved | braaf; welgemanierd | Jullie kinderen zijn zo braaf.
family business | het familiebedrijf | Hij nam het familiebedrijf over.
family trip | de gezinsreis | We plannen een gezinsreis naar Japan.
budget | het budget | We hebben een gezinsbudget nodig.
savings | het spaargeld | We hebben ons spaargeld voor het huis gebruikt.
nursing home | het verpleeghuis | Opa is naar een verpleeghuis verhuisd.
funeral | de begrafenis | De hele familie was bij de begrafenis.
eye discharge | het oogvuil | Veeg het oogvuil weg met een schone, natte doek.
dandruff | de roos | Deze shampoo helpt tegen roos.
like father, like son | zo vader, zo zoon | Hij vist ook graag. Zo vader, zo zoon.
like mother, like daughter | zo moeder, zo dochter | Ze zingen allebei graag. Zo moeder, zo dochter.
the apple doesn't fall far from the tree | de appel valt niet ver van de boom | De appel valt niet ver van de boom.
run in the family | in de familie zitten | Snelheid lijkt in de familie te zitten.
black sheep | het zwarte schaap | Hij is het zwarte schaap van de familie.
spitting image | het evenbeeld | Ze is het evenbeeld van haar moeder.
blood is thicker than water | bloed kruipt waar het niet gaan kan | Bloed kruipt waar het niet gaan kan.
flesh and blood | vlees en bloed | Hij is mijn eigen vlees en bloed.
the man of the house | de man des huizes | Hij is nu de man des huizes.
family man | de huisvader | Mijn man is een echte huisvader.
wear the pants | de broek aanhebben | Bij ons hebben mama en papa allebei de broek aan.
tie the knot | in het huwelijksbootje stappen | Ze stappen volgend voorjaar in het huwelijksbootje.
right as rain | zo fit als een hoentje | Mama maakte kippensoep voor me, en nu ben ik weer zo fit als een hoentje.
dilly-dally | treuzelen | Hou op met treuzelen en maak je huiswerk af.
wakey-wakey | opstaan, slaapkop | Opstaan, slaapkop, tijd voor school!
`,
  phrases: `
Whose turn is it to do the dishes? | Wie is er aan de beurt om af te wassen?
We're having a family reunion this weekend. | Dit weekend hebben we een familiereünie.
My mom is always nagging me to clean my room. | Mijn moeder zeurt altijd dat ik mijn kamer moet opruimen.
We're a pretty close family. | We zijn een behoorlijk hechte familie.
I get along well with my siblings. | Ik kan goed overweg met mijn broers en zussen.
My brother and I used to fight all the time. | Mijn broer en ik maakten vroeger constant ruzie.
I take after my mother. | Ik aard naar mijn moeder.
I'm the middle child. | Ik ben het middelste kind.
My parents divorced when I was ten. | Mijn ouders zijn gescheiden toen ik tien was.
I grew up in a single-parent family. | Ik ben opgegroeid in een eenoudergezin.
My grandparents raised me. | Mijn grootouders hebben me opgevoed.
We have a family reunion every Lunar New Year. | Elk Chinees Nieuwjaar komt de hele familie bij elkaar.
My relatives always ask when I'm getting married. | Mijn familieleden vragen altijd wanneer ik ga trouwen.
They keep asking about my salary. | Ze blijven vragen naar mijn salaris.
I'm visiting my in-laws this weekend. | Dit weekend ga ik bij mijn schoonfamilie op bezoek.
I get along fine with my mother-in-law. | Ik kan prima overweg met mijn schoonmoeder.
My parents are getting older, and I worry about them. | Mijn ouders worden ouder en ik maak me zorgen om ze.
I call my parents every Sunday. | Ik bel mijn ouders elke zondag.
We're expecting our first child in May. | We verwachten in mei ons eerste kind.
I'm on parental leave. | Ik heb ouderschapsverlof.
We've been up all night with the baby. | We zijn de hele nacht op geweest met de baby.
Who's picking up the kids today? | Wie haalt de kinderen vandaag op?
Could you drop the kids off at school? | Kun jij de kinderen naar school brengen?
We share the housework equally. | We verdelen het huishouden eerlijk.
He never helps around the house. | Hij helpt nooit in het huishouden.
We need to talk about the chores. | We moeten het over de klusjes hebben.
My kids spend too much time on their phones. | Mijn kinderen zitten te veel op hun telefoon.
We have a no-phones rule at dinner. | Bij ons geldt: geen telefoons aan tafel.
My teenager won't talk to me. | Mijn tiener wil niet met me praten.
She's going through a difficult phase. | Ze zit in een moeilijke fase.
He's grounded for a week. | Hij heeft een week huisarrest.
We set a curfew of ten o'clock. | We hebben afgesproken dat hij om tien uur thuis moet zijn.
I try not to compare my kids. | Ik probeer mijn kinderen niet met elkaar te vergelijken.
Every child is different. | Elk kind is anders.
We want to spend more quality time together. | We willen meer echte tijd samen doorbrengen.
Family comes first. | Familie gaat voor.
We're having a small family gathering. | We houden een kleine familiebijeenkomst.
My cousin is getting married next month. | Mijn neef gaat volgende maand trouwen.
We're going to my grandmother's birthday party. | We gaan naar het verjaardagsfeest van mijn oma.
My grandfather passed away last year. | Mijn opa is vorig jaar overleden.
I'm sorry for your loss. | Gecondoleerd met je verlies.
We're moving closer to my parents. | We gaan dichter bij mijn ouders wonen.
My parents help out with childcare. | Mijn ouders helpen met de kinderopvang.
We can't afford daycare. | We kunnen het kinderdagverblijf niet betalen.
It's hard to balance work and family. | Het is moeilijk om werk en gezin te combineren.
I feel guilty about working late. | Ik voel me schuldig als ik laat doorwerk.
We're thinking of having another baby. | We denken erover nog een kind te nemen.
Raising kids is expensive. | Kinderen opvoeden is duur.
We're saving for the kids' education. | We sparen voor de opleiding van de kinderen.
My parents were very strict. | Mijn ouders waren erg streng.
My parents gave me a lot of freedom. | Mijn ouders gaven me veel vrijheid.
I want to raise my kids differently. | Ik wil mijn kinderen anders opvoeden.
We're trying positive parenting. | We proberen positief op te voeden.
Don't spoil the kids too much. | Verwen de kinderen niet te veel.
Grandparents tend to spoil their grandchildren. | Grootouders verwennen hun kleinkinderen vaak.
We had a big argument last night. | We hadden gisteravond flinke ruzie.
We made up the next morning. | De volgende ochtend hebben we het bijgelegd.
We need to talk about our budget. | We moeten het over ons budget hebben.
I'll handle the bills this month. | Ik regel deze maand de rekeningen.
My husband does most of the cooking. | Mijn man doet het meeste kookwerk.
My wife is better at fixing things. | Mijn vrouw is beter in dingen repareren.
We've been married for ten years. | We zijn tien jaar getrouwd.
Happy anniversary! | Fijne trouwdag!
We're going away for our anniversary. | We gaan weg voor onze trouwdag.
Could you babysit for us on Saturday? | Kun je zaterdag bij ons oppassen?
The kids are at their grandparents' house. | De kinderen zijn bij hun grootouders.
We have the house to ourselves tonight. | Vanavond hebben we het huis voor onszelf.
My son just started kindergarten. | Mijn zoon is net naar de kleuterschool gegaan.
She cried on her first day of school. | Ze huilde op haar eerste schooldag.
He's going through a growth spurt. | Hij heeft een groeispurt.
They grow up so fast. | Ze worden zo snel groot.
My daughter wants a pet. | Mijn dochter wil een huisdier.
Who's going to take care of it? | Wie gaat ervoor zorgen?
I moved out when I was eighteen. | Ik ging op mijn achttiende het huis uit.
I still live with my parents. | Ik woon nog bij mijn ouders.
I visit my hometown during the holidays. | Tijdens de feestdagen ga ik naar mijn geboorteplaats.
My parents want me to come home more often. | Mijn ouders willen dat ik vaker thuiskom.
We're planning a family trip to Japan. | We plannen een gezinsreis naar Japan.
Traveling with kids is exhausting. | Reizen met kinderen is uitputtend.
I'm the one who keeps the family together. | Ik ben degene die de familie bij elkaar houdt.
My sister and I are very close. | Mijn zus en ik zijn heel close.
We don't see each other very often. | We zien elkaar niet zo vaak.
We have a family group chat. | We hebben een familiegroepsapp.
My mom sends us messages every morning. | Mijn moeder stuurt ons elke ochtend berichtjes.
I have a big extended family. | Ik heb een grote familie.
I don't really know my distant relatives. | Mijn verre familie ken ik niet echt.
We're adopting a child. | We gaan een kind adopteren.
We're a blended family. | We zijn een samengesteld gezin.
My stepfather is very kind to me. | Mijn stiefvader is heel lief voor me.
I'm looking after my elderly father. | Ik zorg voor mijn bejaarde vader.
He needs help with daily activities. | Hij heeft hulp nodig bij dagelijkse bezigheden.
We hired a caregiver for my grandmother. | We hebben een verzorger ingehuurd voor mijn oma.
It's tiring, but I want to be there for him. | Het is vermoeiend, maar ik wil er voor hem zijn.
Family isn't always easy. | Familie is niet altijd makkelijk.
We have our ups and downs. | We hebben onze ups en downs.
At the end of the day, we're family. | Uiteindelijk zijn we familie.
Blood is thicker than water. | Bloed kruipt waar het niet gaan kan.
I learned a lot from my parents. | Ik heb veel van mijn ouders geleerd.
I want to make my parents proud. | Ik wil mijn ouders trots maken.
Home is wherever my family is. | Thuis is waar mijn familie is.
Stop dilly-dallying and finish your homework. | Hou op met treuzelen en maak je huiswerk af.
Wakey-wakey, it's time for school! | Opstaan, slaapkop, tijd voor school!
`,
});

// ---------- 高級 Advanced ----------
addDutch("family", {
  words: `
generation gap | de generatiekloof | Er is een generatiekloof tussen mijn grootouders en mij.
work-life balance | de balans tussen werk en privé | Een gezonde balans tussen werk en privé vinden is moeilijk voor jonge ouders.
upbringing | de opvoeding | Haar strenge opvoeding heeft haar arbeidsethos gevormd.
elderly care | de ouderenzorg | Ouderenzorg is een groeiende zorg in een vergrijzende samenleving.
filial piety | de kinderlijke plicht; de ouderverering | Respect en zorg voor ouders is een kernwaarde in veel Aziatische culturen.
dynamics | de dynamiek | De gezinsdynamiek verandert als er een baby komt.
nuclear family | het kerngezin | Het kerngezin is nu de norm in de stad.
extended family | de uitgebreide familie | Mijn uitgebreide familie komt elk Chinees Nieuwjaar bij elkaar.
breadwinner | de kostwinner | Ze werd de kostwinner nadat haar man ziek werd.
homemaker | de huisvrouw; de huisman | Huisvrouw zijn is een fulltimebaan.
parenting style | de opvoedstijl | Hun opvoedstijl is ontspannen maar duidelijk.
helicopter parent | de helikopterouder | Helikopterouders laten hun kinderen zelden falen.
empty nest | het lege nest | Ze voelden zich eenzaam in hun lege nest.
sandwich generation | de sandwichgeneratie | De sandwichgeneratie zorgt zowel voor kinderen als voor ouder wordende ouders.
caregiver | de mantelzorger | Zij is de belangrijkste mantelzorger van haar moeder.
inheritance | de erfenis | De broers en zussen kregen ruzie over de erfenis.
estranged | vervreemd | Hij is van zijn vader vervreemd.
reconcile | zich verzoenen | Na tien jaar hebben ze zich eindelijk verzoend.
sibling rivalry | de rivaliteit tussen broers en zussen | Rivaliteit tussen broers en zussen komt veel voor in grote gezinnen.
birth rate | het geboortecijfer | Taiwan heeft een van de laagste geboortecijfers ter wereld.
aging population | de vergrijzing | De vergrijzing zet de gezondheidszorg onder druk.
paternity leave | het vaderschapsverlof | Steeds meer vaders nemen vaderschapsverlof.
maternity leave | het zwangerschapsverlof | Ze heeft tot maart zwangerschapsverlof.
childcare | de kinderopvang | Betaalbare kinderopvang helpt ouders weer aan het werk te gaan.
custody | de voogdij; het ouderlijk gezag | De moeder kreeg de voogdij over de kinderen.
dysfunctional | disfunctioneel | Hij groeide op in een disfunctioneel gezin.
nurture | koesteren; stimuleren | Ouders moeten de nieuwsgierigheid van hun kinderen stimuleren.
resilience | de veerkracht | Kinderen tonen enorme veerkracht na moeilijke tijden.
intergenerational | intergenerationeel | Met meerdere generaties samenwonen is gebruikelijk in Taiwan.
domestic | huiselijk | Huiselijk geweld is een ernstig probleem.
foster | als pleegouder opvangen | Ze vangen als pleegouders kinderen op die een veilig thuis nodig hebben.
heirloom | het familiestuk | Deze ring is een familiestuk.
lineage | de afstamming | De familie kan haar afstamming terugvoeren tot Fujian.
patriarchal | patriarchaal | Traditionele gezinnen waren vaak patriarchaal.
matriarch | de matriarch | Mijn oma is de matriarch van onze familie.
kinship | de verwantschap | Familiebanden zijn sterk op het platteland.
dowry | de bruidsschat | Haar familie betaalde een grote bruidsschat.
arranged marriage | het gearrangeerde huwelijk | Mijn grootouders hadden een gearrangeerd huwelijk.
cohabitation | het samenwonen | Samenwonen voor het huwelijk is nu gebruikelijk.
same-sex marriage | het huwelijk tussen personen van hetzelfde geslacht | Taiwan legaliseerde in 2019 het homohuwelijk.
blended family | het samengesteld gezin | Ze zijn een samengesteld gezin met vier kinderen.
alimony | de partneralimentatie | Hij betaalt elke maand partneralimentatie.
child support | de kinderalimentatie | De rechter verplichtte hem kinderalimentatie te betalen.
guardianship | de voogdij | Haar tante kreeg de voogdij over haar.
surrogacy | het draagmoederschap | Draagmoederschap is in Taiwan niet legaal.
fertility | de vruchtbaarheid | Vruchtbaarheidsbehandelingen zijn duur.
IVF | de ivf | Ze kregen een tweeling via ivf.
postpartum | postnataal; na de bevalling | Een postnatale depressie komt vaker voor dan mensen denken.
confinement center | het kraamhotel | Veel Taiwanese moeders verblijven na de bevalling in een kraamhotel.
dual-income | tweeverdieners- | De meeste gezinnen hier zijn tweeverdieners.
latchkey kid | het sleutelkind | Als sleutelkind maakte ik mijn eigen avondeten.
boomerang kids | de boemerangkinderen | Boemerangkinderen trekken weer in bij hun ouders.
eldest | de oudste | Traditioneel erft de oudste zoon het huis.
favoritism | het voortrekken | Als ouders een kind voortrekken, kan dat de band tussen broers en zussen beschadigen.
emotional labor | de emotionele arbeid | Moeders dragen vaak de emotionele arbeid van het huishouden.
mental load | de mentale belasting | Zij draagt de mentale belasting van alles plannen.
gender roles | de genderrollen | De rolverdeling thuis verandert.
ancestor worship | de voorouderverering | Voorouderverering staat centraal tijdens Chinees Nieuwjaar.
obligation | de verplichting | Ze voelde zich verplicht om voor haar ouders te zorgen.
guilt | het schuldgevoel | Werkende ouders hebben vaak een schuldgevoel.
estrangement | de vervreemding | Vervreemding van je familie is pijnlijk.
reconciliation | de verzoening | Hun verzoening duurde jaren.
legacy | de nalatenschap | Hij wil iets nalaten voor zijn kleinkinderen.
will | het testament | Opa heeft vorig jaar zijn testament opgesteld.
estate | de nalatenschap | De nalatenschap werd onder de kinderen verdeeld.
next of kin | de naaste familie | Het ziekenhuis belde haar naaste familie.
primogeniture | het eerstgeboorterecht | Door het eerstgeboorterecht kreeg de oudste zoon alles.
patrilineal | patrilineair | Veel traditionele samenlevingen zijn patrilineair.
clan | de clan | De clan komt elk jaar bijeen in de voorouderhal.
genealogy | de genealogie | Ze heeft haar genealogie tien generaties terug uitgezocht.
family register | het familieregister | Ons familieregister gaat terug tot de Qing-dynastie.
household registration | de gezinsregistratie | De gezinsregistratie bepaalt naar welke school je kunt.
succession | de opvolging | Opvolging in familiebedrijven leidt vaak tot conflicten.
probate | de afwikkeling van de nalatenschap | Het testament wordt momenteel afgewikkeld.
power of attorney | de volmacht | Zij heeft een volmacht voor haar vader.
advance directive | de wilsverklaring | Iedereen zou een wilsverklaring moeten opstellen.
end-of-life care | de zorg rond het levenseinde | We bespraken als familie de zorg rond het levenseinde.
palliative care | de palliatieve zorg | Palliatieve zorg richt zich op comfort.
bereavement | de rouw; het sterfgeval | Het bedrijf biedt rouwverlof.
grief | het verdriet; de rouw | Rouw raakt iedereen op een andere manier.
mourning | de rouw | De familie is nog in de rouw.
domestic violence | het huiselijk geweld | Huiselijk geweld wordt vaak niet gemeld.
child abuse | de kindermishandeling | Leraren worden getraind om kindermishandeling te herkennen.
neglect | de verwaarlozing | Verwaarlozing kan net zo schadelijk zijn als mishandeling.
protective order | het contactverbod | Ze kreeg een contactverbod.
family court | de familierechter | De zaak werd behandeld door de familierechter.
mediation | de mediation; de bemiddeling | Bemiddeling hielp hen afspraken over de voogdij te maken.
co-parenting | het co-ouderschap | Co-ouderschap werkt het best met duidelijke communicatie.
visitation rights | de omgangsregeling | De vader heeft een omgangsregeling voor elk weekend.
prenuptial agreement | de huwelijkse voorwaarden | Ze tekenden huwelijkse voorwaarden.
egg freezing | het invriezen van eicellen | Eicellen invriezen geeft vrouwen meer mogelijkheden.
adoption agency | het adoptiebureau | Ze hebben zich aangemeld via een adoptiebureau.
DINK | de tweeverdieners zonder kinderen | Ze zijn tweeverdieners zonder kinderen en reizen graag.
childfree | bewust kinderloos | Ze hebben ervoor gekozen bewust kinderloos te blijven.
singlehood | het singlebestaan | Single zijn wordt steeds vaker gezien als een keuze.
living alone | het alleen wonen | Alleen wonen komt veel voor onder ouderen.
multigenerational household | het meergeneratiehuishouden | Ze wonen in een huishouden met meerdere generaties.
intergenerational trauma | het intergenerationeel trauma | Intergenerationeel trauma kan gezinspatronen vormen.
attachment | de hechting | Veilige hechting als baby is van levenslang belang.
authoritative | autoritatief | Autoritatief opvoeden combineert warmte en regels.
born with a silver spoon in his mouth | met een gouden lepel in de mond geboren | Hij is met een gouden lepel in de mond geboren.
a chip off the old block | precies zijn vader | Tom is precies zijn vader.
rule the roost | de lakens uitdelen | Oma's delen vaak de lakens uit.
tied to your mother's apron strings | aan moeders rokken hangen | Op je dertigste moet je niet meer aan moeders rokken hangen.
bun in the oven | in verwachting zijn | Ze is in verwachting!
in the family way | in blijde verwachting | Mijn zus is in blijde verwachting.
make ends meet | de eindjes aan elkaar knopen | Met drie kinderen is het moeilijk de eindjes aan elkaar te knopen.
the patter of tiny feet | het getrippel van kleine voetjes | We wachten op het getrippel van kleine voetjes.
spare the rod and spoil the child | wie de roede spaart, bederft het kind | Sommigen geloven dat wie de roede spaart, het kind bederft.
your nearest and dearest | je naasten; je dierbaren | Vier het met je dierbaren.
to have and to hold | in voor- en tegenspoed | In voor- en tegenspoed, vanaf vandaag.
see eye to eye | het met elkaar eens zijn | Mijn ouders zijn het niet altijd met elkaar eens.
bury the hatchet | de strijdbijl begraven | Het is tijd om de strijdbijl met je broer te begraven.
`,
  phrases: `
We don't always see eye to eye, but we respect each other. | We zijn het niet altijd met elkaar eens, maar we respecteren elkaar.
Juggling a career and raising kids is exhausting. | Een carrière combineren met kinderen opvoeden is uitputtend.
Blood is thicker than water. | Bloed kruipt waar het niet gaan kan.
Family structures have changed dramatically over the past few decades. | Gezinsstructuren zijn de afgelopen decennia drastisch veranderd.
The nuclear family is no longer the norm. | Het kerngezin is niet langer de norm.
Many couples are choosing not to have children. | Veel stellen kiezen ervoor geen kinderen te krijgen.
The declining birth rate is a national crisis. | Het dalende geboortecijfer is een nationale crisis.
Financial insecurity is a major reason people delay having kids. | Financiële onzekerheid is een belangrijke reden waarom mensen het krijgen van kinderen uitstellen.
Childcare costs are prohibitive for many families. | De kosten van kinderopvang zijn voor veel gezinnen onbetaalbaar.
Generous parental leave encourages higher birth rates. | Royaal ouderschapsverlof stimuleert hogere geboortecijfers.
Fathers are increasingly taking an active role in parenting. | Vaders nemen steeds vaker een actieve rol in de opvoeding.
The burden of caregiving still falls disproportionately on women. | De zorglast valt nog steeds onevenredig op vrouwen.
The sandwich generation cares for both children and aging parents. | De sandwichgeneratie zorgt zowel voor kinderen als voor ouder wordende ouders.
Filial piety remains a deeply held value. | De plicht om voor je ouders te zorgen blijft een diepgewortelde waarde.
Expectations around filial duty can create enormous pressure. | Verwachtingen rond die kinderplicht kunnen enorme druk veroorzaken.
Elder care is becoming a pressing social issue. | Ouderenzorg wordt een urgent maatschappelijk vraagstuk.
Long-term care insurance is still underdeveloped. | De verzekering voor langdurige zorg is nog onderontwikkeld.
Many families rely on migrant caregivers. | Veel gezinnen zijn afhankelijk van buitenlandse zorgverleners.
Intergenerational conflict often stems from different values. | Conflicten tussen generaties komen vaak voort uit verschillende waarden.
Our parents grew up in a very different world. | Onze ouders groeiden op in een heel andere wereld.
I've had to set boundaries with my parents. | Ik heb grenzen moeten stellen bij mijn ouders.
Setting boundaries isn't the same as being disrespectful. | Grenzen stellen is niet hetzelfde als respectloos zijn.
Unresolved childhood issues tend to resurface in adulthood. | Onverwerkte kwesties uit de kindertijd komen op volwassen leeftijd vaak weer boven.
Family therapy helped us communicate more openly. | Gezinstherapie hielp ons opener te communiceren.
Some family wounds take years to heal. | Sommige familiewonden hebben jaren nodig om te helen.
We've drifted apart since our parents passed away. | Sinds onze ouders zijn overleden, zijn we uit elkaar gegroeid.
Inheritance disputes can tear families apart. | Ruzies over een erfenis kunnen families verscheuren.
It's wise to have a will drawn up. | Het is verstandig een testament te laten opstellen.
We had a frank conversation about end-of-life care. | We hadden een openhartig gesprek over de zorg rond het levenseinde.
Advance directives spare families agonizing decisions. | Een wilsverklaring bespaart families pijnlijke beslissingen.
Helicopter parenting can stunt a child's independence. | Helikopterouderschap kan de zelfstandigheid van een kind belemmeren.
Children need room to fail and learn from it. | Kinderen hebben ruimte nodig om te falen en ervan te leren.
Overscheduling leaves kids with no time to just play. | Door overvolle agenda's hebben kinderen geen tijd meer om gewoon te spelen.
Tiger parenting is a controversial approach. | Tijgerouderschap is een omstreden aanpak.
Academic pressure starts at a frighteningly young age. | Prestatiedruk op school begint op een angstaanjagend jonge leeftijd.
Parents often project their own ambitions onto their children. | Ouders projecteren vaak hun eigen ambities op hun kinderen.
Unconditional love is the foundation of a secure childhood. | Onvoorwaardelijke liefde is de basis van een veilige jeugd.
Consistency matters more than strictness. | Consequent zijn is belangrijker dan streng zijn.
Children learn far more from what we do than what we say. | Kinderen leren veel meer van wat we doen dan van wat we zeggen.
Screen time has become a constant source of family tension. | Schermtijd is een voortdurende bron van spanning in het gezin geworden.
Parents struggle to keep up with their kids' online lives. | Ouders kunnen het online leven van hun kinderen moeilijk bijhouden.
Sharing children's photos online raises consent issues. | Foto's van kinderen online delen roept vragen op over toestemming.
Same-sex couples are now able to marry and adopt. | Paren van hetzelfde geslacht kunnen nu trouwen en adopteren.
Legal recognition has given many families security. | Wettelijke erkenning heeft veel gezinnen zekerheid gegeven.
Single parents face disproportionate financial strain. | Alleenstaande ouders hebben te maken met onevenredige financiële druk.
Divorce is less stigmatized than it used to be. | Op scheiden rust minder stigma dan vroeger.
Co-parenting after a divorce requires a lot of goodwill. | Co-ouderschap na een scheiding vraagt veel goede wil.
Children should never be caught in the middle. | Kinderen mogen nooit klem komen te zitten.
Blended families face unique challenges. | Samengestelde gezinnen staan voor unieke uitdagingen.
Adoption should be about the child's best interests. | Bij adoptie moet het belang van het kind voorop staan.
Fertility treatment can be emotionally and financially draining. | Vruchtbaarheidsbehandelingen kunnen emotioneel en financieel uitputtend zijn.
Egg freezing is giving women more options. | Eicellen invriezen geeft vrouwen meer mogelijkheden.
Marriage is increasingly seen as a choice rather than an obligation. | Het huwelijk wordt steeds meer gezien als een keuze in plaats van een verplichting.
People are marrying later than ever before. | Mensen trouwen later dan ooit.
Living alone is on the rise, especially in cities. | Alleen wonen neemt toe, vooral in steden.
Chosen family can be just as meaningful as blood relatives. | Een zelfgekozen familie kan net zo betekenisvol zijn als bloedverwanten.
Pets have become full members of the family. | Huisdieren zijn volwaardige gezinsleden geworden.
Dual-income households are now the norm. | Tweeverdienershuishoudens zijn nu de norm.
The division of household labor is still far from equal. | De verdeling van het huishoudelijk werk is nog lang niet gelijk.
Mental load refers to the invisible work of running a household. | Mentale belasting verwijst naar het onzichtbare werk van een huishouden runnen.
Couples who share chores tend to report higher satisfaction. | Stellen die de klusjes delen, zijn doorgaans meer tevreden.
Communication is the bedrock of any lasting relationship. | Communicatie is het fundament van elke duurzame relatie.
Arguments about money are a leading cause of divorce. | Ruzies over geld zijn een belangrijke oorzaak van scheidingen.
We pool our income but keep some money separate. | We leggen ons inkomen samen, maar houden een deel apart.
Prenuptial agreements are becoming more common. | Huwelijkse voorwaarden worden steeds gebruikelijker.
Multigenerational households have their pros and cons. | Huishoudens met meerdere generaties hebben hun voor- en nadelen.
Living with grandparents can enrich a child's upbringing. | Samenwonen met grootouders kan de opvoeding van een kind verrijken.
Grandparents are an invaluable source of childcare. | Grootouders zijn een onschatbare bron van kinderopvang.
Cultural traditions are passed down through families. | Culturele tradities worden binnen families doorgegeven.
Many young people no longer speak their grandparents' language. | Veel jongeren spreken de taal van hun grootouders niet meer.
Losing a heritage language severs a link to the past. | Als je je erfgoedtaal verliest, verbreek je een band met het verleden.
Family stories are worth recording before they're lost. | Familieverhalen zijn het waard om vast te leggen voordat ze verloren gaan.
Ancestor worship is still an important part of family life here. | Voorouderverering is hier nog steeds een belangrijk deel van het gezinsleven.
Tomb Sweeping Day brings scattered families together. | Het Qingmingfeest brengt verspreid wonende families samen.
The Lunar New Year can be both joyful and stressful. | Chinees Nieuwjaar kan zowel vreugdevol als stressvol zijn.
Relatives' well-meaning questions can feel intrusive. | Goedbedoelde vragen van familie kunnen opdringerig aanvoelen.
Family expectations can clash with personal ambitions. | Verwachtingen van de familie kunnen botsen met persoonlijke ambities.
I've learned to accept my parents for who they are. | Ik heb geleerd mijn ouders te accepteren zoals ze zijn.
As you get older, you see your parents as people. | Naarmate je ouder wordt, zie je je ouders als mensen.
Becoming a parent changes your perspective on your own childhood. | Ouder worden verandert je kijk op je eigen jeugd.
Parenthood is the hardest and most rewarding job there is. | Ouderschap is de zwaarste en mooiste baan die er is.
Sibling rivalry often eases with age. | Rivaliteit tussen broers en zussen neemt vaak af met de jaren.
Birth order may shape personality, but the evidence is mixed. | De geboortevolgorde vormt misschien de persoonlijkheid, maar het bewijs is wisselend.
Only children are often unfairly stereotyped. | Enig kinderen worden vaak onterecht in een hokje gestopt.
Family dinners are linked to better outcomes for children. | Samen eten als gezin hangt samen met betere uitkomsten voor kinderen.
Rituals and routines give children a sense of security. | Rituelen en routines geven kinderen een gevoel van veiligheid.
Quality matters more than quantity when it comes to family time. | Bij tijd met het gezin gaat kwaliteit boven kwantiteit.
Work culture makes it hard to be a present parent. | De werkcultuur maakt het moeilijk om een aanwezige ouder te zijn.
Flexible working arrangements are a lifeline for parents. | Flexibele werkregelingen zijn een reddingslijn voor ouders.
Domestic violence often goes unreported. | Huiselijk geweld wordt vaak niet gemeld.
Abuse can happen in any family, regardless of background. | Mishandeling kan in elk gezin voorkomen, ongeacht de achtergrond.
Support services need to be easier to access. | Hulpverlening moet toegankelijker worden.
Family policy needs to reflect how people actually live. | Gezinsbeleid moet aansluiten bij hoe mensen echt leven.
Housing costs are delaying household formation. | Door de woonlasten stellen mensen het vormen van een huishouden uit.
Young adults are living with their parents for longer. | Jongvolwassenen wonen langer bij hun ouders.
Boomerang kids return home after college. | Boemerangkinderen keren na hun studie terug naar huis.
Empty nesters often rediscover their own interests. | Ouders met een leeg nest ontdekken vaak hun eigen interesses opnieuw.
Family is not defined by a single model. | Familie laat zich niet in één model vangen.
What matters most is love, respect and support. | Waar het om draait, zijn liefde, respect en steun.
Caring for a sick parent can take a heavy emotional toll. | Zorgen voor een zieke ouder kan emotioneel zwaar wegen.
`,
});
