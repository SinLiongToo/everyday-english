// 荷蘭文對照（Nederlands）：科技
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
addDutch("tech", {
  words: `
computer | de computer | Ik gebruik op school een computer.
laptop | de laptop | Mijn laptop is erg licht.
phone | de telefoon | Mijn telefoon is leeg.
tablet | de tablet | Mijn zusje speelt spelletjes op een tablet.
screen | het scherm | Het scherm is te fel.
keyboard | het toetsenbord | Ik heb een nieuw toetsenbord nodig.
mouse | de muis | Klik op de linkermuisknop.
camera | de camera | De telefoon heeft een geweldige camera.
battery | de batterij; de accu | De batterij is bijna leeg.
charger | de oplader | Mag ik je oplader lenen?
cable | de kabel | Deze kabel is te kort.
internet | het internet | Het internet is vandaag traag.
Wi-Fi | de wifi | Is hier gratis wifi?
password | het wachtwoord | Deel je wachtwoord niet.
email | de e-mail | Ik heb je een e-mail gestuurd.
app | de app | Download de app.
game | het spel; de game | Dit spel is leuk.
video | de video | Kijk deze video!
photo | de foto | Stuur me de foto.
music | de muziek | Ik luister muziek op mijn telefoon.
click | klikken | Klik hier.
type | typen | Ik kan snel typen.
search | zoeken | Zoek het online op.
download | downloaden | Download het bestand.
upload | uploaden | Upload je foto.
save | opslaan | Vergeet niet je werk op te slaan.
delete | verwijderen | Verwijder de oude berichten.
print | printen | Print twee exemplaren.
printer | de printer | De printer heeft geen papier meer.
turn on | aanzetten | Zet de computer aan.
turn off | uitzetten | Zet je telefoon uit in de les.
charge | opladen | Ik moet mijn telefoon opladen.
online | online | Ben je online?
offline | offline | Ik ben nu offline.
website | de website | Bezoek onze website.
link | de link | Klik op de link.
message | het bericht | Ik heb je bericht ontvangen.
call | bellen | Kan ik je later bellen?
text | appen; sms'en | App me als je aankomt.
selfie | de selfie | Laten we een selfie maken!
robot | de robot | De robot kan praten.
smartwatch | de smartwatch | Mijn smartwatch telt mijn stappen.
headphones | de koptelefoon | Deze koptelefoon zit heel comfortabel.
speaker | de luidspreker; de speaker | Zet de speaker harder.
microphone | de microfoon | Spreek in de microfoon.
USB | de USB-stick | Steek de USB-stick erin.
button | de knop | Druk op de rode knop.
icon | het pictogram | Tik op het pictogram om de app te openen.
tap | tikken | Tik op het scherm.
swipe | vegen | Veeg naar links.
scroll | scrollen | Scrol naar beneden om meer te lezen.
log in | inloggen | Log in met je e-mailadres.
log out | uitloggen | Log uit als je klaar bent.
account | het account | Maak een nieuw account aan.
user | de gebruiker | De app heeft een miljoen gebruikers.
slow | traag | Mijn computer is zo traag.
fast | snel | Deze telefoon is erg snel.
new | nieuw | Ik heb een nieuwe telefoon.
broken | kapot | Mijn scherm is kapot.
fix | repareren | Kun je mijn laptop repareren?
update | bijwerken; updaten | Werk de app bij.
file | het bestand | Open het bestand.
folder | de map | Zet het bestand in deze map.
copy | kopiëren | Kopieer de tekst.
paste | plakken | Plak het hier.
share | delen | Deel de foto met mij.
like | liken | Like en deel dit bericht.
post | het bericht; de post | Ik heb je bericht gelezen.
TV | de tv | We kijken tv na het eten.
remote control | de afstandsbediening | Waar is de afstandsbediening?
plug | de stekker | Trek de stekker eruit.
game console | de spelcomputer | Ik kreeg een spelcomputer voor mijn verjaardag.
joystick | de joystick | Beweeg de joystick naar links.
power | de aan-uitknop; de stroom | Druk op de aan-uitknop.
volume | het volume | Zet het volume zachter.
sound | het geluid | Er is geen geluid.
picture | de foto; de afbeelding | Stuur me de foto.
page | de pagina | Ga naar de volgende pagina.
home page | de startpagina | Klik op de startpagina.
alarm | de wekker | Zet de wekker op zeven uur.
calculator | de rekenmachine | Gebruik de rekenmachine op je telefoon.
radio | de radio | Zet de radio aan.
watch | het horloge | Mijn horloge laat mijn berichten zien.
earphones | de oortjes | Doe je oortjes in.
memory card | de geheugenkaart | De geheugenkaart is vol.
flash drive | de USB-stick | Sla het bestand op een USB-stick op.
chat | chatten | Laten we online chatten.
send | sturen | Stuur me een bericht.
open | openen | Open de app.
close | sluiten | Sluit het venster.
start | starten | Druk op start om te spelen.
stop | stoppen | Stop de video.
play | afspelen | Speel het liedje nog eens af.
pause | pauzeren | Zet de film alsjeblieft op pauze.
zoom in | inzoomen | Zoom in op de foto.
silent | stil | Zet je telefoon op stil.
mute | dempen | Zet je microfoon uit.
loud | hard | De speaker staat te hard.
easy | makkelijk | Deze app is makkelijk te gebruiken.
smart | slim | Het is een smart-tv.
`,
  phrases: `
What's the Wi-Fi password? | Wat is het wifi-wachtwoord?
My phone is dead. | Mijn telefoon is leeg.
Can you send me the link? | Kun je me de link sturen?
Can I charge my phone here? | Kan ik hier mijn telefoon opladen?
Do you have a charger? | Heb je een oplader?
The Wi-Fi is slow. | De wifi is traag.
I can't connect to the Wi-Fi. | Ik krijg geen verbinding met de wifi.
The internet is down. | Het internet ligt eruit.
My computer is slow. | Mijn computer is traag.
My computer froze. | Mijn computer is vastgelopen.
Turn it off and on again. | Zet hem uit en weer aan.
Restart your phone. | Start je telefoon opnieuw op.
I forgot my password. | Ik ben mijn wachtwoord vergeten.
Type your password. | Typ je wachtwoord.
Click here. | Klik hier.
Click the button. | Klik op de knop.
Scroll down. | Scrol naar beneden.
Swipe left. | Veeg naar links.
Tap the screen. | Tik op het scherm.
Open the app. | Open de app.
Close the window. | Sluit het venster.
Save the file. | Sla het bestand op.
I lost my file. | Ik ben mijn bestand kwijt.
Download the app. | Download de app.
Upload the photo. | Upload de foto.
Send me the link. | Stuur me de link.
Did you get my message? | Heb je mijn bericht ontvangen?
I'll text you. | Ik app je.
Call me later. | Bel me later.
I can't hear you. | Ik kan je niet horen.
You're breaking up. | Je valt weg.
Can you hear me now? | Kun je me nu horen?
Turn on your camera. | Zet je camera aan.
Turn off your microphone. | Zet je microfoon uit.
Let's have a video call. | Laten we videobellen.
My screen is broken. | Mijn scherm is kapot.
I dropped my phone. | Ik heb mijn telefoon laten vallen.
I need a new phone. | Ik heb een nieuwe telefoon nodig.
This phone is expensive. | Deze telefoon is duur.
I use my phone every day. | Ik gebruik mijn telefoon elke dag.
I play games on my tablet. | Ik speel spelletjes op mijn tablet.
I watch videos on my phone. | Ik kijk video's op mijn telefoon.
Take a screenshot. | Maak een screenshot.
Can you print this? | Kun je dit printen?
The printer is out of paper. | De printer heeft geen papier meer.
Plug in the cable. | Steek de kabel erin.
Where is the USB port? | Waar zit de USB-poort?
My battery is low. | Mijn batterij is bijna leeg.
Put your phone on silent. | Zet je telefoon op stil.
Turn up the volume. | Zet het volume harder.
Turn down the volume. | Zet het volume zachter.
Log in to your account. | Log in op je account.
Log out when you're done. | Log uit als je klaar bent.
Sign up for free. | Meld je gratis aan.
What's your email address? | Wat is je e-mailadres?
Check your email. | Kijk in je e-mail.
I sent you an email. | Ik heb je een e-mail gestuurd.
Search for it online. | Zoek het online op.
Google it. | Google het.
Let's look it up. | Laten we het opzoeken.
This website is useful. | Deze website is nuttig.
The page won't load. | De pagina laadt niet.
Refresh the page. | Ververs de pagina.
Go back to the home page. | Ga terug naar de startpagina.
Update your app. | Werk je app bij.
My phone is updating. | Mijn telefoon is aan het updaten.
Is there an app for that? | Is daar een app voor?
I pay with my phone. | Ik betaal met mijn telefoon.
Scan the QR code. | Scan de QR-code.
I use social media every day. | Ik gebruik elke dag sociale media.
Follow me on Instagram. | Volg me op Instagram.
Like and share! | Liken en delen!
I posted a photo. | Ik heb een foto gepost.
Delete that photo. | Verwijder die foto.
Copy and paste it. | Kopieer en plak het.
Press Enter. | Druk op Enter.
Use the mouse. | Gebruik de muis.
The keyboard doesn't work. | Het toetsenbord werkt niet.
My headphones are broken. | Mijn koptelefoon is kapot.
Connect to Bluetooth. | Maak verbinding via bluetooth.
Turn on Bluetooth. | Zet bluetooth aan.
Can I borrow your laptop? | Mag ik je laptop lenen?
I'm good with computers. | Ik ben handig met computers.
I'm not good with technology. | Ik ben niet zo technisch.
Can you show me how? | Kun je me laten zien hoe het moet?
It's easy. Look. | Het is makkelijk. Kijk.
Robots are cool. | Robots zijn gaaf.
I like new gadgets. | Ik hou van nieuwe gadgets.
Put your phone away. | Leg je telefoon weg.
Don't use your phone in class. | Gebruik je telefoon niet in de les.
I spend too much time online. | Ik zit te veel online.
My smartwatch counts my steps. | Mijn smartwatch telt mijn stappen.
Ask the AI. | Vraag het aan de AI.
The robot can talk. | De robot kan praten.
Technology makes life easy. | Technologie maakt het leven makkelijk.
I love my new phone! | Ik ben dol op mijn nieuwe telefoon!
Is your phone on? | Staat je telefoon aan?
Plug in your laptop. | Steek de stekker van je laptop erin.
The mouse isn't working. | De muis werkt niet.
Can you send it again? | Kun je het nog een keer sturen?
I didn't get the verification code. | Ik heb de verificatiecode niet ontvangen.
I need to restart the router. | Ik moet de router opnieuw opstarten.
`,
});

// ---------- 中級 Intermediate ----------
addDutch("tech", {
  words: `
software | de software | Installeer de nieuwe software.
hardware | de hardware | Het probleem zit in de hardware.
operating system | het besturingssysteem | Werk je besturingssysteem bij.
install | installeren | Installeer de app op je telefoon.
uninstall | verwijderen; de-installeren | Verwijder apps die je niet gebruikt.
storage | de opslag | Mijn telefoon heeft bijna geen opslag meer.
memory | het geheugen | Deze laptop heeft 16 GB geheugen.
backup | de back-up | Bewaar altijd een back-up van je foto's.
cloud | de cloud | Ik bewaar mijn bestanden in de cloud.
sync | synchroniseren | Mijn telefoon en laptop synchroniseren automatisch.
settings | de instellingen | Verander het in de instellingen.
notification | de melding | Zet meldingen 's nachts uit.
browser | de browser | Welke browser gebruik je?
search engine | de zoekmachine | Google is de populairste zoekmachine.
bookmark | een bladwijzer maken | Maak een bladwijzer voor deze pagina.
tab | het tabblad | Ik heb te veel tabbladen open.
attachment | de bijlage | Ik stuur het als bijlage.
spam | de spam | Deze e-mail is in de spam beland.
virus | het virus | Mijn computer heeft een virus.
antivirus | de antivirussoftware | Installeer antivirussoftware.
hacker | de hacker | Een hacker heeft hun gegevens gestolen.
privacy | de privacy | Controleer je privacyinstellingen.
username | de gebruikersnaam | Kies een gebruikersnaam.
two-factor authentication | de tweestapsverificatie | Zet tweestapsverificatie aan.
verification code | de verificatiecode | Voer de verificatiecode in.
screenshot | de screenshot | Maak een screenshot en stuur hem naar me.
Bluetooth | de bluetooth | Verbind je koptelefoon via bluetooth.
wireless | draadloos | Ik heb een draadloze muis gekocht.
touchscreen | het aanraakscherm | Het aanraakscherm werkt niet.
resolution | de resolutie | Het scherm heeft een hoge resolutie.
smartphone | de smartphone | Bijna iedereen heeft een smartphone.
social media | de sociale media | Ik zit te veel op sociale media.
platform | het platform | YouTube is een videoplatform.
streaming | het streamen | Streamen gebruikt veel data.
data | de mobiele data | Mijn mobiele data is op.
signal | het bereik; het signaal | In de lift is geen bereik.
router | de router | Start de router opnieuw op.
hotspot | de hotspot | Ik zet mijn hotspot aan.
crash | crashen | Mijn laptop is weer gecrasht.
freeze | vastlopen | Apps lopen op oude telefoons soms vast.
restart | opnieuw opstarten | Start je computer opnieuw op.
bug | de bug | Er zit een bug in de app.
version | de versie | Gebruik je de nieuwste versie?
user-friendly | gebruiksvriendelijk | De app is erg gebruiksvriendelijk.
device | het apparaat | Je kunt het op elk apparaat gebruiken.
gadget | de gadget | Hij is dol op nieuwe gadgets.
e-commerce | de e-commerce | E-commerce groeit snel.
online shopping | het online winkelen | Online winkelen is zo handig.
mobile payment | de mobiele betaling | Veel winkels accepteren mobiel betalen.
QR code | de QR-code | Scan de QR-code.
scan | scannen | Scan het document en mail het naar me.
coding | het programmeren | Programmeren is een nuttige vaardigheid.
programmer | de programmeur | Mijn broer is programmeur.
engineer | de ingenieur | Ze is software-ingenieur.
tech support | de technische ondersteuning | Bel de technische ondersteuning.
tutorial | de tutorial; de handleiding | Bekijk een tutorial op YouTube.
subscribe | abonneren | Abonneer je op mijn kanaal.
influencer | de influencer | De influencer plaatste een review.
emoji | de emoji | Voeg een emoji toe aan je bericht.
hashtag | de hashtag | Gebruik een hashtag om berichten te vinden.
filter | het filter | Ik gebruik geen filters op mijn foto's.
video call | het videogesprek | We hebben om drie uur een videogesprek.
webcam | de webcam | Zet je webcam aan.
drone | de drone | Hij filmt video's met een drone.
3D printer | de 3D-printer | De school heeft een 3D-printer.
smart home | het slimme huis | Apparaten voor het slimme huis worden goedkoper.
pop-up | de pop-up | Sluit de pop-up om verder te gaan.
ad blocker | de adblocker | Ik gebruik een adblocker in mijn browser.
cache | de cache | Wis de cache en laad de pagina opnieuw.
browser history | de browsergeschiedenis | Wis je browsergeschiedenis.
incognito mode | de incognitomodus | Ik zocht cadeaus in de incognitomodus.
dark mode | de donkere modus | De donkere modus is prettiger voor de ogen.
airplane mode | de vliegtuigmodus | Zet je telefoon voor het opstijgen in vliegtuigmodus.
screen time | de schermtijd | Mijn schermtijd was gisteren acht uur.
app store | de appwinkel | Download het uit de appwinkel.
free trial | de gratis proefperiode | De gratis proefperiode duurt dertig dagen.
in-app purchase | de in-app-aankoop | Het spel zit vol in-app-aankopen.
subscription | het abonnement | Ik heb mijn muziekabonnement opgezegd.
password manager | de wachtwoordmanager | Een wachtwoordmanager onthoudt al mijn wachtwoorden.
fingerprint sensor | de vingerafdrukscanner | De vingerafdrukscanner zit onder het scherm.
face ID | de gezichtsherkenning | Ik ontgrendel mijn telefoon met gezichtsherkenning.
wallpaper | de achtergrond | Ik heb de achtergrond van mijn telefoon veranderd.
ringtone | de beltoon | Ik vind deze beltoon niet leuk.
voicemail | de voicemail | Spreek een bericht in op mijn voicemail.
group call | het groepsgesprek | Laten we vanavond een groepsgesprek houden.
screen sharing | het scherm delen | Zet scherm delen aan zodat we kunnen meekijken.
smart speaker | de slimme speaker | De slimme speaker speelt muziek als ik erom vraag.
voice assistant | de spraakassistent | Vraag de spraakassistent naar het weer.
e-reader | de e-reader | Ik lees romans op mijn e-reader.
fitness tracker | de activiteitentracker | Mijn activiteitentracker telt mijn stappen.
power bank | de powerbank | Neem op lange reizen een powerbank mee.
fast charging | het snelladen | Deze telefoon ondersteunt snelladen.
wireless charger | de draadloze oplader | Leg de telefoon gewoon op de draadloze oplader.
earbuds | de oordopjes | Ik ben een van mijn oordopjes kwijt.
noise-canceling | ruisonderdrukkend | Ruisonderdrukkende koptelefoons zijn geweldig in het vliegtuig.
VR headset | de VR-bril | Ik heb in het winkelcentrum een VR-bril geprobeerd.
electric car | de elektrische auto | Mijn buurman heeft een elektrische auto gekocht.
self-checkout | de zelfscankassa | Ik gebruikte de zelfscankassa in de supermarkt.
food delivery app | de bezorgapp | Ik bestelde lunch via een bezorgapp.
ride-hailing app | de taxiapp | Ik boekte een auto via een taxiapp.
reboot | herstarten | Probeer de computer te herstarten.
plug and play | plug-and-play | Deze printer is plug-and-play.
go viral | viraal gaan | Haar video zou viraal kunnen gaan.
cutting-edge | geavanceerd; baanbrekend | Het is baanbrekende technologie.
state-of-the-art | ultramodern | We hebben ultramoderne apparatuur.
on the same wavelength | op dezelfde golflengte | We zitten op dezelfde golflengte.
glitch | de storing | Er is een storing in het systeem.
the cloud | de cloud | Bewaar je bestanden in de cloud.
early adopter | de vroege gebruiker | Hij is een vroege gebruiker van nieuwe gadgets.
plugged in | goed op de hoogte | Ze is goed op de hoogte van de techwereld.
`,
  phrases: `
Have you tried restarting it? | Heb je geprobeerd hem opnieuw op te starten?
My phone keeps freezing. | Mijn telefoon blijft vastlopen.
Can you send me a screenshot of the error? | Kun je me een screenshot van de foutmelding sturen?
I think it's a software problem. | Ik denk dat het een softwareprobleem is.
The app keeps crashing. | De app blijft crashen.
My laptop is overheating. | Mijn laptop raakt oververhit.
I accidentally deleted an important file. | Ik heb per ongeluk een belangrijk bestand verwijderd.
Do you have a backup? | Heb je een back-up?
Always back up your data. | Maak altijd een back-up van je gegevens.
I store everything in the cloud. | Ik bewaar alles in de cloud.
I'm running out of storage space. | Mijn opslagruimte raakt op.
Clear your cache and try again. | Wis je cache en probeer het opnieuw.
Make sure your software is up to date. | Zorg dat je software up-to-date is.
The update fixed a lot of bugs. | De update loste veel bugs op.
The new update drains my battery. | De nieuwe update trekt mijn batterij leeg.
Turn on two-factor authentication. | Zet tweestapsverificatie aan.
I got a verification code by text. | Ik kreeg een verificatiecode per sms.
Use a strong password for each account. | Gebruik voor elk account een sterk wachtwoord.
I use a password manager. | Ik gebruik een wachtwoordmanager.
Don't click on suspicious links. | Klik niet op verdachte links.
I think I got a phishing email. | Ik denk dat ik een phishingmail heb gekregen.
My account was hacked. | Mijn account is gehackt.
Change your password right away. | Wijzig meteen je wachtwoord.
Is this website secure? | Is deze website veilig?
Look for the padlock in the address bar. | Let op het slotje in de adresbalk.
Don't use public Wi-Fi for banking. | Gebruik geen openbare wifi om te bankieren.
You should use a VPN. | Je zou een VPN moeten gebruiken.
I'll share my screen with you. | Ik deel mijn scherm met je.
Could you send me the meeting link? | Kun je me de link van de vergadering sturen?
I'm having trouble with my audio. | Ik heb problemen met mijn geluid.
There's an echo on the line. | Er is een echo op de lijn.
I'll drop off and rejoin. | Ik ga eruit en doe opnieuw mee.
My internet connection is unstable. | Mijn internetverbinding is instabiel.
Could you turn on your hotspot? | Kun je je hotspot aanzetten?
My data plan has unlimited data. | Mijn abonnement heeft onbeperkt data.
I've used up all my mobile data. | Mijn mobiele data is helemaal op.
I need a faster internet plan. | Ik heb een sneller internetabonnement nodig.
The router needs to be reset. | De router moet worden gereset.
Which phone would you recommend? | Welke telefoon zou je aanraden?
Is it worth upgrading to the new model? | Is het de moeite waard om naar het nieuwe model over te stappen?
The camera on this phone is amazing. | De camera van deze telefoon is geweldig.
The battery lasts all day. | De batterij gaat de hele dag mee.
It supports fast charging. | Hij ondersteunt snelladen.
Does it come with a warranty? | Zit er garantie op?
I'm switching from Android to iPhone. | Ik stap over van Android naar iPhone.
How do I transfer my data to the new phone? | Hoe zet ik mijn gegevens over naar de nieuwe telefoon?
I set up face recognition to unlock my phone. | Ik heb gezichtsherkenning ingesteld om mijn telefoon te ontgrendelen.
I mostly pay with mobile payment now. | Ik betaal nu meestal mobiel.
Online shopping is so convenient. | Online winkelen is zo handig.
I track my package with the app. | Ik volg mijn pakket met de app.
I stream music on my phone. | Ik stream muziek op mijn telefoon.
I've cancelled some of my subscriptions. | Ik heb een paar abonnementen opgezegd.
There are too many streaming services. | Er zijn te veel streamingdiensten.
I use AI to help me write emails. | Ik gebruik AI om me te helpen e-mails te schrijven.
I asked ChatGPT to explain it. | Ik vroeg ChatGPT het uit te leggen.
AI can make mistakes, so double-check. | AI kan fouten maken, dus controleer het nog eens.
The translation app was really helpful. | De vertaalapp was erg handig.
I learn languages with an app. | Ik leer talen met een app.
My smart speaker plays music when I ask. | Mijn slimme speaker speelt muziek als ik erom vraag.
I control the lights with my phone. | Ik bedien de lampen met mijn telefoon.
My watch tracks my sleep. | Mijn horloge houdt mijn slaap bij.
I check my screen time every week. | Ik controleer elke week mijn schermtijd.
I'm trying to spend less time on social media. | Ik probeer minder tijd op sociale media door te brengen.
I turned off my notifications. | Ik heb mijn meldingen uitgezet.
I'm taking a break from social media. | Ik neem even pauze van sociale media.
This video went viral. | Deze video ging viraal.
Did you see that post? | Heb je dat bericht gezien?
I don't believe everything I read online. | Ik geloof niet alles wat ik online lees.
Check the source before you share it. | Controleer de bron voordat je het deelt.
I'm learning to code. | Ik leer programmeren.
I'm taking an online course in Python. | Ik volg een onlinecursus Python.
I work in IT. | Ik werk in de IT.
I'm a software engineer. | Ik ben software-ingenieur.
Our company is going digital. | Ons bedrijf gaat digitaal.
We're moving everything to the cloud. | We zetten alles over naar de cloud.
The system is down for maintenance. | Het systeem ligt plat voor onderhoud.
Please contact IT support. | Neem contact op met de IT-ondersteuning.
I've submitted a ticket to the help desk. | Ik heb een melding ingediend bij de helpdesk.
Tech moves so fast these days. | Technologie gaat tegenwoordig zo snel.
It's hard to keep up with new technology. | Het is moeilijk om bij te blijven met nieuwe technologie.
My parents need help with their smartphones. | Mijn ouders hebben hulp nodig met hun smartphones.
I set up video calls for my grandmother. | Ik heb videobellen ingesteld voor mijn oma.
Electric cars are becoming more common. | Elektrische auto's worden steeds gewoner.
Taiwan is famous for making computer chips. | Taiwan staat bekend om het maken van computerchips.
Semiconductors are in almost every device. | Halfgeleiders zitten in bijna elk apparaat.
Self-driving cars are being tested on the roads. | Zelfrijdende auto's worden op de weg getest.
I'm excited about virtual reality. | Ik ben enthousiast over virtual reality.
I tried a VR headset for the first time. | Ik heb voor het eerst een VR-bril geprobeerd.
Drones are used for deliveries now. | Drones worden nu gebruikt voor bezorging.
3D printers can make almost anything. | 3D-printers kunnen bijna alles maken.
Robots are doing more work in factories. | Robots doen steeds meer werk in fabrieken.
My data was leaked in a hack. | Mijn gegevens zijn bij een hack gelekt.
Be careful what you share online. | Let op wat je online deelt.
Read the privacy settings carefully. | Lees de privacyinstellingen zorgvuldig.
Is this app safe for kids? | Is deze app veilig voor kinderen?
I recycled my old phone. | Ik heb mijn oude telefoon laten recyclen.
How did we live without smartphones? | Hoe leefden we zonder smartphones?
Could you help me set up my new laptop? | Kun je me helpen mijn nieuwe laptop in te stellen?
The file is too big to send by email. | Het bestand is te groot om per e-mail te versturen.
I'll put it in a shared folder. | Ik zet het in een gedeelde map.
`,
});

// ---------- 高級 Advanced ----------
addDutch("tech", {
  words: `
artificial intelligence | de kunstmatige intelligentie | Kunstmatige intelligentie verandert elke sector.
machine learning | het machinaal leren | Machinaal leren vindt patronen in data.
large language model | het groot taalmodel | Een groot taalmodel kan essays schrijven.
generative AI | de generatieve AI | Generatieve AI kan afbeeldingen maken op basis van tekst.
algorithm | het algoritme | Het algoritme bepaalt wat je ziet.
neural network | het neuraal netwerk | Een neuraal netwerk leert van voorbeelden.
training data | de trainingsdata | Bevooroordeelde trainingsdata leiden tot bevooroordeelde resultaten.
automation | de automatisering | Automatisering vervangt repetitieve taken.
semiconductor | de halfgeleider | Taiwan is een leider in halfgeleiders.
chip | de chip | Deze chip is gemaakt in Taiwan.
wafer | de wafer | TSMC produceert siliciumwafers.
foundry | de chipgieterij | De chipgieterij maakt chips voor Apple.
supply chain | de toeleveringsketen | De toeleveringsketen voor chips is wereldwijd.
cybersecurity | de cyberbeveiliging | Cyberbeveiliging heeft voor banken de hoogste prioriteit.
encryption | de versleuteling | End-to-endversleuteling beschermt je berichten.
data breach | het datalek | Het datalek legde miljoenen e-mailadressen bloot.
phishing | de phishing | Klik niet op links in phishingmails.
ransomware | de ransomware | Ransomware blokkeerde de computers van het ziekenhuis.
malware | de malware | De app bevatte malware.
firewall | de firewall | De firewall blokkeerde de aanval.
cloud computing | de cloudcomputing | Met cloudcomputing kunnen kleine bedrijven snel groeien.
data center | het datacenter | Datacenters verbruiken enorme hoeveelheden elektriciteit.
bandwidth | de bandbreedte | Videogesprekken hebben meer bandbreedte nodig.
latency | de latentie | Gamers hebben een lage latentie nodig.
5G | 5G | 5G-netwerken zijn veel sneller.
Internet of Things | het internet der dingen | Het internet der dingen verbindt alledaagse apparaten.
blockchain | de blockchain | Blockchain registreert elke transactie.
cryptocurrency | de cryptovaluta | Bitcoin is de bekendste cryptovaluta.
virtual reality | de virtual reality | VR-brillen worden steeds lichter.
augmented reality | de augmented reality | Augmented reality voegt digitale objecten toe aan de echte wereld.
open source | open source | Linux is open source.
user interface | de gebruikersinterface | De gebruikersinterface is overzichtelijk en eenvoudig.
user experience | de gebruikerservaring | Een goede gebruikerservaring zorgt dat klanten terugkomen.
beta | de bètaversie | De bètaversie heeft een paar bugs.
launch | lanceren | Het bedrijf lanceert in september een nieuwe telefoon.
startup | de start-up | Ze heeft een techstart-up opgericht.
venture capital | het durfkapitaal | De start-up haalde durfkapitaal op.
scalability | de schaalbaarheid | Schaalbaarheid is belangrijk als het aantal gebruikers groeit.
innovation | de innovatie | Innovatie stuwt de economische groei.
disruptive | ontwrichtend | Smartphones waren een ontwrichtende technologie.
obsolete | verouderd | Diskettes zijn verouderd.
big data | de big data | Big data helpt bedrijven trends te voorspellen.
analytics | de analyse | Webanalyse laat zien waar bezoekers vandaan komen.
data privacy | de gegevensbescherming | Wetten voor gegevensbescherming worden strenger.
surveillance | de surveillance; het toezicht | Massasurveillance roept privacyzorgen op.
facial recognition | de gezichtsherkenning | Gezichtsherkenning ontgrendelt mijn telefoon.
biometrics | de biometrie | Banken gebruiken biometrie voor beveiliging.
digital divide | de digitale kloof | Door de digitale kloof raken plattelandsgebieden achterop.
screen addiction | de schermverslaving | Schermverslaving komt veel voor bij tieners.
tech giant | de techgigant | Techgiganten krijgen te maken met nieuwe regels.
antitrust | de mededinging | Mededingingsautoriteiten onderzoeken het bedrijf.
net neutrality | de netneutraliteit | Netneutraliteit betekent dat al het verkeer gelijk wordt behandeld.
quantum computing | de kwantumcomputing | Kwantumcomputers zouden de huidige versleuteling kunnen kraken.
robotics | de robotica | Robotica verandert de maakindustrie.
autonomous vehicle | het zelfrijdende voertuig | Zelfrijdende voertuigen worden in verschillende steden getest.
wearable | de wearable | Wearables kunnen je hartslag bijhouden.
firmware | de firmware | Werk de firmware van de router bij.
API | de API | De app maakt verbinding met een weer-API.
debug | debuggen | Het kostte uren om de code te debuggen.
source code | de broncode | De broncode staat op GitHub.
deploy | uitrollen | We rollen elke vrijdag updates uit.
server | de server | De server lag gisteravond plat.
database | de database | Klantgegevens worden opgeslagen in een database.
cookie | de cookie | Deze website gebruikt cookies.
tech-savvy | technisch onderlegd | Mijn oma is verrassend technisch onderlegd.
digital transformation | de digitale transformatie | Digitale transformatie heeft prioriteit voor banken.
prompt | de prompt | Een duidelijke prompt levert betere antwoorden van AI op.
hallucination | de hallucinatie | De hallucinatie van de chatbot bevatte een verzonnen bron.
fine-tuning | het finetunen | Finetunen past een model aan voor een specifieke taak.
inference | de inferentie | De kosten van inferentie dalen naarmate chips beter worden.
parameter | de parameter | Het model heeft miljarden parameters.
GPU | de GPU | AI-training draait op duizenden GPU's.
compute | de rekenkracht | Toegang tot rekenkracht is een groot knelpunt.
edge computing | de edgecomputing | Bij edgecomputing worden gegevens op het apparaat zelf verwerkt.
lithography | de lithografie | EUV-lithografie drukt piepkleine circuits op chips.
transistor | de transistor | Een moderne chip heeft miljarden transistors.
Moore's Law | de wet van Moore | De wet van Moore vertraagt.
advanced packaging | de geavanceerde verpakking | Bij geavanceerde verpakking worden chips op elkaar gestapeld.
yield rate | de opbrengst; de yield | Een hogere opbrengst verlaagt de kosten.
export controls | de exportbeperkingen | Exportbeperkingen beperken de verkoop van geavanceerde chips.
zero trust | de zero-trustaanpak | Zero trust betekent elke gebruiker verifiëren.
social engineering | de social engineering | Met social engineering worden mensen verleid hun wachtwoord prijs te geven.
penetration test | de penetratietest | De bank huurde experts in voor een penetratietest.
patch | de patch | Installeer de beveiligingspatch meteen.
zero-day | de zero-day | Hackers misbruikten een zero-daylek.
botnet | het botnet | Het botnet bestuurde duizenden apparaten.
DDoS attack | de DDoS-aanval | Een DDoS-aanval haalde de website offline.
spyware | de spyware | Er werd spyware gevonden op de telefoon van de journalist.
end-to-end encryption | de end-to-endversleuteling | De app gebruikt end-to-endversleuteling.
metadata | de metadata | Metadata kunnen onthullen waar een foto is genomen.
content moderation | de contentmoderatie | Contentmoderatie is op grote schaal moeilijk.
recommendation algorithm | het aanbevelingsalgoritme | Het aanbevelingsalgoritme houdt je aan het kijken.
attention economy | de aandachtseconomie | Apps concurreren in de aandachtseconomie.
dark pattern | het misleidend ontwerp | De knop om op te zeggen verstoppen is een misleidend ontwerp.
right to repair | het recht op reparatie | Wetten over het recht op reparatie helpen consumenten apparaten te repareren.
e-waste | het e-afval | Oude telefoons dragen bij aan e-afval.
technical debt | de technische schuld | Technische schuld vertraagt nieuwe functies.
legacy system | het verouderde systeem | De bank draait nog op een verouderd systeem.
interoperability | de interoperabiliteit | Interoperabiliteit laat verschillende apps samenwerken.
AI ethics | de AI-ethiek | AI-ethiek zou het productontwerp moeten sturen.
garbage in, garbage out | rommel erin, rommel eruit | Rommel erin, rommel eruit.
reinvent the wheel | het wiel opnieuw uitvinden | Vind het wiel niet opnieuw uit.
push the envelope | grenzen verleggen | Apple verlegt graag grenzen.
game changer | de gamechanger | AI is een gamechanger.
a steep learning curve | een steile leercurve | Programmeren heeft een steile leercurve.
under the hood | onder de motorkap | Laten we onder de motorkap kijken.
bleeding edge | de allernieuwste | Dat is de allernieuwste technologie.
digital detox | de digitale detox | Ik heb een digitale detox nodig.
a blast from the past | een stukje nostalgie | Deze oude telefoon is een stukje nostalgie.
move fast and break things | snel bewegen en dingen kapotmaken | Start-ups bewegen snel en maken dingen kapot.
low-tech | low-tech | Soms is een low-techoplossing het best.
going dark | van de radar verdwijnen | Het bedrijf verdwijnt na de hack van de radar.
the next big thing | het volgende grote ding | Is VR het volgende grote ding?
ghost in the machine | de geest in de machine | Er zit een geest in de machine.
`,
  phrases: `
The update patched a critical security vulnerability. | De update dichtte een kritiek beveiligingslek.
We need to scale our infrastructure before the launch. | We moeten onze infrastructuur opschalen vóór de lancering.
AI should augment human judgment, not replace it. | AI moet het menselijk oordeel versterken, niet vervangen.
Generative AI is transforming knowledge work. | Generatieve AI verandert kenniswerk ingrijpend.
Large language models can produce convincing but false answers. | Grote taalmodellen kunnen overtuigende maar onjuiste antwoorden geven.
AI hallucinations make human oversight essential. | Door AI-hallucinaties is menselijk toezicht onmisbaar.
Training data can embed bias into AI systems. | Trainingsdata kunnen vooroordelen in AI-systemen inbouwen.
Algorithmic decisions need to be explainable. | Algoritmische beslissingen moeten uitlegbaar zijn.
Who is accountable when an AI system causes harm? | Wie is aansprakelijk als een AI-systeem schade veroorzaakt?
Regulators are struggling to keep pace with AI. | Toezichthouders hebben moeite AI bij te benen.
The EU's AI Act takes a risk-based approach. | De AI-verordening van de EU hanteert een risicogebaseerde aanpak.
Deepfakes are eroding trust in video evidence. | Deepfakes ondermijnen het vertrouwen in videobewijs.
Synthetic media could be weaponized during elections. | Synthetische media kunnen tijdens verkiezingen als wapen worden ingezet.
Watermarking AI-generated content is one proposed safeguard. | Een watermerk op door AI gegenereerde content is een van de voorgestelde waarborgen.
Copyright law hasn't caught up with generative AI. | Het auteursrecht heeft generatieve AI nog niet ingehaald.
Artists argue their work was used without consent. | Kunstenaars stellen dat hun werk zonder toestemming is gebruikt.
AI is likely to augment rather than replace most jobs. | AI zal de meeste banen waarschijnlijk eerder aanvullen dan vervangen.
Prompt engineering has become a skill in its own right. | Prompt engineering is een vaardigheid op zich geworden.
The compute required to train frontier models is staggering. | De rekenkracht die nodig is om de meest geavanceerde modellen te trainen is duizelingwekkend.
Data centers consume enormous amounts of electricity and water. | Datacenters verbruiken enorme hoeveelheden elektriciteit en water.
The AI boom has driven unprecedented demand for chips. | De AI-hausse heeft een ongekende vraag naar chips veroorzaakt.
Taiwan sits at the heart of the global semiconductor supply chain. | Taiwan staat in het hart van de wereldwijde toeleveringsketen voor halfgeleiders.
Advanced chip manufacturing is concentrated in very few places. | Geavanceerde chipproductie is geconcentreerd op heel weinig plaatsen.
This concentration creates a geopolitical vulnerability. | Deze concentratie zorgt voor een geopolitieke kwetsbaarheid.
Export controls have reshaped the chip industry. | Exportbeperkingen hebben de chipindustrie veranderd.
Countries are pouring subsidies into domestic chip production. | Landen pompen subsidies in hun eigen chipproductie.
Building a new fab takes years and billions of dollars. | Een nieuwe chipfabriek bouwen kost jaren en miljarden dollars.
Moore's Law is slowing as transistors approach physical limits. | De wet van Moore vertraagt nu transistors fysieke grenzen naderen.
Advanced packaging is the new frontier in chip performance. | Geavanceerde verpakking is de nieuwe grens in chipprestaties.
Yield rates determine whether a process is profitable. | De opbrengst bepaalt of een proces winstgevend is.
The talent shortage is a bottleneck for the industry. | Het tekort aan talent is een knelpunt voor de sector.
Quantum computing could break today's encryption. | Kwantumcomputers zouden de huidige versleuteling kunnen kraken.
Post-quantum cryptography is being standardized now. | Post-kwantumcryptografie wordt nu gestandaardiseerd.
Practical quantum computers are still years away. | Bruikbare kwantumcomputers zijn nog jaren verwijderd.
Ransomware attacks have crippled hospitals and city services. | Ransomware-aanvallen hebben ziekenhuizen en gemeentelijke diensten lamgelegd.
Critical infrastructure is a prime target for cyberattacks. | Vitale infrastructuur is een belangrijk doelwit voor cyberaanvallen.
State-sponsored hackers are increasingly sophisticated. | Door staten gesteunde hackers worden steeds geavanceerder.
Most breaches start with a simple human error. | De meeste inbraken beginnen met een simpele menselijke fout.
Zero-trust security assumes no user is trustworthy by default. | Zero-trustbeveiliging gaat ervan uit dat geen enkele gebruiker standaard te vertrouwen is.
Social engineering exploits trust rather than technology. | Social engineering misbruikt vertrouwen in plaats van technologie.
Security is only as strong as its weakest link. | Beveiliging is zo sterk als de zwakste schakel.
Companies often pay ransoms, which fuels further attacks. | Bedrijven betalen vaak losgeld, wat verdere aanvallen aanwakkert.
Data has been called the new oil. | Data worden wel de nieuwe olie genoemd.
Surveillance capitalism monetizes our personal data. | Surveillancekapitalisme verdient geld aan onze persoonsgegevens.
If the product is free, you are the product. | Als het product gratis is, ben jij het product.
Most people click "agree" without reading the terms. | De meeste mensen klikken op "akkoord" zonder de voorwaarden te lezen.
Privacy regulations like the GDPR have had a global impact. | Privacywetgeving zoals de AVG heeft wereldwijd effect gehad.
Facial recognition in public spaces raises civil liberties concerns. | Gezichtsherkenning in de openbare ruimte roept zorgen op over burgerrechten.
Recommendation algorithms optimize for engagement, not well-being. | Aanbevelingsalgoritmen optimaliseren voor betrokkenheid, niet voor welzijn.
Outrage spreads faster online than nuanced views. | Verontwaardiging verspreidt zich online sneller dan genuanceerde standpunten.
Content moderation at scale is an unsolved problem. | Contentmoderatie op grote schaal is een onopgelost probleem.
Platforms walk a fine line between free speech and harm. | Platforms balanceren op een dunne lijn tussen vrije meningsuiting en schade.
Tech giants wield unprecedented economic and political power. | Techgiganten hebben ongekende economische en politieke macht.
Antitrust regulators are scrutinizing big tech. | Mededingingsautoriteiten nemen big tech onder de loep.
Network effects create natural monopolies. | Netwerkeffecten creëren natuurlijke monopolies.
Interoperability would give users more choice. | Interoperabiliteit zou gebruikers meer keuze geven.
Open-source software underpins much of the internet. | Opensourcesoftware vormt de basis van een groot deel van het internet.
Critical open-source projects are often maintained by volunteers. | Cruciale opensourceprojecten worden vaak door vrijwilligers onderhouden.
Technical debt slows development over time. | Technische schuld vertraagt de ontwikkeling na verloop van tijd.
Legacy systems are expensive to maintain and risky to replace. | Verouderde systemen zijn duur in onderhoud en riskant om te vervangen.
Digital transformation is as much about culture as technology. | Digitale transformatie draait net zo goed om cultuur als om technologie.
Cloud computing has lowered barriers for startups. | Cloudcomputing heeft de drempels voor start-ups verlaagd.
Vendor lock-in makes switching providers costly. | Leveranciersafhankelijkheid maakt overstappen naar een andere aanbieder duur.
Edge computing processes data closer to where it's generated. | Edgecomputing verwerkt gegevens dichter bij de plek waar ze ontstaan.
5G enables low-latency applications like remote surgery. | 5G maakt toepassingen met lage latentie mogelijk, zoals chirurgie op afstand.
The Internet of Things connects billions of devices. | Het internet der dingen verbindt miljarden apparaten.
Many smart devices ship with weak security. | Veel slimme apparaten worden met zwakke beveiliging geleverd.
Batteries are the key to the energy transition. | Batterijen zijn de sleutel tot de energietransitie.
Solid-state batteries promise greater range and safety. | Vastestofbatterijen beloven een groter bereik en meer veiligheid.
Critical minerals have become a geopolitical flashpoint. | Kritieke grondstoffen zijn een geopolitiek brandpunt geworden.
E-waste is the fastest-growing waste stream in the world. | E-afval is de snelst groeiende afvalstroom ter wereld.
Planned obsolescence shortens the life of devices. | Geplande veroudering verkort de levensduur van apparaten.
Right-to-repair laws are gaining ground. | Wetten over het recht op reparatie winnen terrein.
The digital divide leaves many people behind. | Door de digitale kloof blijven veel mensen achter.
Older people risk being excluded as services move online. | Ouderen dreigen buitengesloten te worden nu diensten online gaan.
Digital literacy is now a basic life skill. | Digitale vaardigheid is nu een basisvaardigheid.
Children are growing up as digital natives. | Kinderen groeien op als digital natives.
Excessive screen time is linked to poor sleep and anxiety. | Overmatige schermtijd wordt in verband gebracht met slecht slapen en angst.
Persuasive design keeps us hooked on our phones. | Overtuigend ontwerp houdt ons verslaafd aan onze telefoons.
Tech companies hire psychologists to maximize engagement. | Techbedrijven nemen psychologen aan om de betrokkenheid te maximaliseren.
Digital minimalism is a response to information overload. | Digitaal minimalisme is een reactie op informatie-overload.
Autonomous vehicles face as many legal hurdles as technical ones. | Zelfrijdende voertuigen stuiten op evenveel juridische als technische obstakels.
Robotics is transforming logistics and manufacturing. | Robotica verandert de logistiek en de maakindustrie.
Humanoid robots are attracting huge investment. | Mensachtige robots trekken enorme investeringen aan.
Biotechnology and AI are converging rapidly. | Biotechnologie en AI groeien snel naar elkaar toe.
AI is accelerating drug discovery. | AI versnelt de ontdekking van geneesmiddelen.
Gene editing raises profound ethical questions. | Genbewerking roept diepgaande ethische vragen op.
Brain-computer interfaces are moving from science fiction to reality. | Brein-computerinterfaces verschuiven van sciencefiction naar werkelijkheid.
Space technology is becoming increasingly commercial. | Ruimtevaarttechnologie wordt steeds commerciëler.
Satellite internet is connecting remote regions. | Satellietinternet verbindt afgelegen gebieden.
Space debris poses a growing risk to satellites. | Ruimtepuin vormt een groeiend risico voor satellieten.
Crypto remains highly speculative and volatile. | Crypto blijft zeer speculatief en volatiel.
Blockchain has found few uses beyond cryptocurrency. | Blockchain heeft buiten cryptovaluta weinig toepassingen gevonden.
Central banks are exploring digital currencies. | Centrale banken verkennen digitale munten.
Fintech has made banking more accessible. | Fintech heeft bankieren toegankelijker gemaakt.
Venture capital fuels innovation but also bubbles. | Durfkapitaal voedt innovatie, maar ook zeepbellen.
Most startups fail, but a few reshape entire industries. | De meeste start-ups mislukken, maar enkele veranderen hele sectoren.
Technology is neither good nor bad; it depends on how we use it. | Technologie is goed noch slecht; het hangt ervan af hoe we haar gebruiken.
The real question is who benefits from new technology. | De echte vraag is wie er profiteert van nieuwe technologie.
We need to design technology with people in mind. | We moeten technologie ontwerpen met de mens voor ogen.
`,
});

addDutch("tech", {
  words: `
hacked | gehackt | Iemand heeft mijn e-mailaccount gehackt.
reset | opnieuw instellen | Klik hier om je wachtwoord opnieuw in te stellen.
compatible | compatibel | Deze oplader is niet compatibel met mijn telefoon.
recover | herstellen | Kun je de foto's van mijn oude telefoon herstellen?
`,
  phrases: `
The screen went black. | Het scherm werd zwart.
I can't open the file. | Ik krijg het bestand niet open.
I need to update the software. | Ik moet de software bijwerken.
It's taking forever to load. | Het laden duurt eindeloos.
My computer is running slowly. | Mijn computer is traag.
I forgot to save my work. | Ik ben vergeten mijn werk op te slaan.
The file is too large to upload. | Het bestand is te groot om te uploaden.
I can't access the website. | Ik kan de website niet openen.
I think my account got hacked. | Ik denk dat mijn account is gehackt.
I need to reset my password. | Ik moet mijn wachtwoord opnieuw instellen.
I figured out how to fix it. | Ik heb ontdekt hoe ik het kan oplossen.
It's working fine now. | Het werkt nu prima.
Is there a way to recover it? | Is er een manier om het te herstellen?
It's compatible with my device. | Het is compatibel met mijn apparaat.
`,
});
